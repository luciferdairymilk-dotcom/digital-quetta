package com.example.data.remote

import com.example.BuildConfig
import com.example.R
import com.example.data.local.SampleCityDataSource
import com.example.data.model.BusinessCategory
import com.example.data.model.CityUpdate
import com.example.data.model.EducationCategory
import com.example.data.model.EducationInstitution
import com.example.data.model.EmergencyCategory
import com.example.data.model.EmergencyFacility
import com.example.data.model.ExploreCategory
import com.example.data.model.ExploreLocation
import com.example.data.model.JobCategory
import com.example.data.model.JobListing
import com.example.data.model.LocalBusiness
import com.example.data.model.NewsArticle
import com.example.data.model.NewsCategory
import com.example.data.model.UpdateKind
import com.example.data.model.VerificationStatus
import okhttp3.OkHttpClient
import okhttp3.Request
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.concurrent.TimeUnit

/**
 * Lightweight Postgrest REST client connecting Android to the exact same Supabase PostgreSQL
 * backend used by the Digital Quetta Website (/web).
 *
 * Only public SUPABASE_URL and SUPABASE_ANON_KEY are read via BuildConfig — never secret keys.
 */
class SupabaseRestClient {

    private val client = OkHttpClient.Builder()
        .connectTimeout(10, TimeUnit.SECONDS)
        .readTimeout(15, TimeUnit.SECONDS)
        .build()

    fun isConfigured(): Boolean {
        val url = BuildConfig.SUPABASE_URL.trim()
        val key = BuildConfig.SUPABASE_ANON_KEY.trim()
        return url.startsWith("https://") && key.length > 20
    }

    fun fetchBundleOrNull(): CityDirectoryBundle? {
        if (!isConfigured()) return null
        val baseUrl = BuildConfig.SUPABASE_URL.trim().trimEnd('/')
        val anonKey = BuildConfig.SUPABASE_ANON_KEY.trim()
        val baseline = SampleCityDataSource.getBundle()

        val updatesArr = fetchTable(
            baseUrl = baseUrl,
            anonKey = anonKey,
            path = "${SupabaseSchema.TABLE_CITY_UPDATES}?is_published=eq.true&order=created_at.desc"
        ) ?: return null

        val locArr = fetchTable(
            baseUrl = baseUrl,
            anonKey = anonKey,
            path = "${SupabaseSchema.TABLE_LOCATIONS}?is_published=eq.true"
        )
        val emgArr = fetchTable(
            baseUrl = baseUrl,
            anonKey = anonKey,
            path = "${SupabaseSchema.TABLE_EMERGENCY_SERVICES}?is_published=eq.true"
        )
        val eduArr = fetchTable(
            baseUrl = baseUrl,
            anonKey = anonKey,
            path = "${SupabaseSchema.TABLE_EDUCATIONAL_INSTITUTIONS}?is_published=eq.true"
        )
        val bizArr = fetchTable(
            baseUrl = baseUrl,
            anonKey = anonKey,
            path = "${SupabaseSchema.TABLE_BUSINESSES}?is_published=eq.true"
        )

        val updates = if (updatesArr.length() > 0) mapUpdates(updatesArr) else baseline.updates
        val locations = if (locArr != null && locArr.length() > 0) mapLocations(locArr) else baseline.locations
        val emergency = if (emgArr != null && emgArr.length() > 0) mapEmergency(emgArr) else baseline.emergencyFacilities
        val institutions = if (eduArr != null && eduArr.length() > 0) mapEducation(eduArr) else baseline.institutions
        val businesses = if (bizArr != null && bizArr.length() > 0) mapBusinesses(bizArr) else baseline.businesses

        val newsList = updates
            .filter { it.kind == UpdateKind.NEWS || it.kind == UpdateKind.ANNOUNCEMENT }
            .map { u ->
                NewsArticle(
                    id = u.id,
                    title = u.title,
                    summary = u.summary,
                    body = u.body,
                    category = when (u.category) {
                        "Infrastructure" -> NewsCategory.INFRASTRUCTURE
                        "Weather & Roads" -> NewsCategory.WEATHER
                        "Education" -> NewsCategory.EDUCATION
                        "Culture" -> NewsCategory.CULTURE
                        "Economy" -> NewsCategory.ECONOMY
                        else -> NewsCategory.CIVIC
                    },
                    publishedDate = u.publishedAt,
                    lastCheckedAt = u.lastCheckedAt,
                    sourceLabel = u.sourceName,
                    sourceUrl = u.sourceUrl,
                    verificationStatus = u.verificationStatus,
                    imageRes = u.imageRes,
                    isFeatured = u.isFeatured,
                    isTrending = u.isTrending
                )
            }

        val jobsList = updates
            .filter { it.kind == UpdateKind.JOB }
            .map { u ->
                JobListing(
                    id = u.id,
                    title = u.title,
                    organization = u.organization ?: u.sourceName,
                    category = when (u.category) {
                        "Federal / Forces" -> JobCategory.FEDERAL_FORCES
                        "Private Jobs" -> JobCategory.PRIVATE
                        "Educational" -> JobCategory.EDUCATION
                        "Internships" -> JobCategory.INTERNSHIPS
                        "Local Vacancies" -> JobCategory.LOCAL_VACANCIES
                        else -> JobCategory.GOVERNMENT
                    },
                    location = u.location,
                    qualification = u.qualification ?: "Check official advertisement",
                    eligibility = u.eligibility,
                    ageLimit = u.ageLimit,
                    applicationProcedure = u.applicationProcedure,
                    deadline = u.deadline,
                    lastCheckedAt = u.lastCheckedAt,
                    description = u.body,
                    sourceName = u.sourceName,
                    applicationUrl = u.sourceUrl,
                    employmentType = if (u.verificationStatus == VerificationStatus.EXPIRED) {
                        "Archived / Closed"
                    } else {
                        "Official Portal"
                    },
                    verificationStatus = u.verificationStatus,
                    isTrending = u.isTrending
                )
            }

        val nowStamp = SimpleDateFormat("yyyy-MM-dd HH:mm", Locale.US).format(Date())

        return CityDirectoryBundle(
            updates = updates,
            locations = locations,
            emergencyFacilities = emergency,
            news = newsList,
            institutions = institutions,
            jobs = jobsList,
            scholarships = updates.filter { it.kind == UpdateKind.SCHOLARSHIP },
            businesses = businesses,
            cityFacts = baseline.cityFacts,
            dataSourceMode = "Live Supabase (Connected)",
            lastSyncedAt = nowStamp
        )
    }

    private fun fetchTable(baseUrl: String, anonKey: String, path: String): JSONArray? {
        val req = Request.Builder()
            .url("$baseUrl/rest/v1/$path")
            .header("apikey", anonKey)
            .header("Authorization", "Bearer $anonKey")
            .header("Accept", "application/json")
            .build()

        return try {
            client.newCall(req).execute().use { res ->
                if (!res.isSuccessful) return null
                val body = res.body?.string() ?: return null
                JSONArray(body)
            }
        } catch (_: Exception) {
            null
        }
    }

    private fun inferUpdatePoster(kind: UpdateKind, category: String, title: String): Int {
        val cat = category.lowercase()
        val txt = "$cat ${title.lowercase()}"
        if (txt.contains("emergency") || txt.contains("1122") || txt.contains("gas leakage") || txt.contains("explosion")) {
            return R.drawable.poster_emergency
        }
        if (kind == UpdateKind.JOB || cat.contains("job")) return R.drawable.editorial_civic_secretariat
        if (kind == UpdateKind.EDUCATION || kind == UpdateKind.SCHOLARSHIP || cat.contains("educat")) {
            return R.drawable.img_education_civic_1797176511812
        }
        if (txt.contains("polio") || txt.contains("hospital") || txt.contains("health")) {
            return R.drawable.editorial_health_clinic
        }
        if (txt.contains("cricket") || txt.contains("stadium") || txt.contains("sport")) {
            return R.drawable.editorial_cricket_quetta
        }
        if (txt.contains("qesco") || txt.contains("220kv") || txt.contains("electric") || txt.contains("power")) {
            return R.drawable.editorial_qesco_grid
        }
        if (txt.contains("water") || txt.contains("wasa")) return R.drawable.img_explore_hanna_1797176512452
        if (txt.contains("traffic") || txt.contains("flyover") || txt.contains("n-25") || txt.contains("road")) {
            return R.drawable.editorial_infra_flyover
        }
        if (txt.contains("weather") || txt.contains("rain") || txt.contains("snow") || txt.contains("pmd")) {
            return R.drawable.img_quetta_hero_1797176511643
        }
        if (txt.contains("business") || txt.contains("market") || txt.contains("economy")) {
            return R.drawable.img_explore_heritage_1797176512050
        }
        if (kind == UpdateKind.ANNOUNCEMENT || cat.contains("gov") || txt.contains("reko diq")) {
            return R.drawable.editorial_civic_secretariat
        }
        return R.drawable.img_quetta_hero_1797176511643
    }

    private fun resolveDrawable(imageKey: String?, imageUrl: String? = null, updateFallback: Int? = null): Int {
        val url = imageUrl?.lowercase().orEmpty()
        if (url.contains("infra-flyover")) return R.drawable.editorial_infra_flyover
        if (url.contains("qesco-grid")) return R.drawable.editorial_qesco_grid
        if (url.contains("health-clinic")) return R.drawable.editorial_health_clinic
        if (url.contains("cricket-quetta")) return R.drawable.editorial_cricket_quetta
        if (url.contains("civic-secretariat")) return R.drawable.editorial_civic_secretariat
        if (url.contains("education-civic")) return R.drawable.img_education_civic_1797176511812
        if (url.contains("explore-hanna")) return R.drawable.img_explore_hanna_1797176512452
        if (url.contains("explore-bazaar") || url.contains("explore-heritage")) return R.drawable.img_explore_heritage_1797176512050
        if (url.contains("emergency")) return R.drawable.poster_emergency

        return when (imageKey) {
            "hanna" -> R.drawable.img_explore_hanna_1797176512452
            "hero" -> updateFallback ?: R.drawable.img_quetta_hero_1797176511643
            "education", "education-civic", "education-campus" -> R.drawable.img_education_civic_1797176511812
            "jobs", "gov", "civic-secretariat" -> R.drawable.editorial_civic_secretariat
            "health", "health-clinic" -> R.drawable.editorial_health_clinic
            "emergency" -> R.drawable.poster_emergency
            "electricity", "qesco-grid" -> R.drawable.editorial_qesco_grid
            "traffic", "infra-flyover" -> R.drawable.editorial_infra_flyover
            "weather" -> R.drawable.img_quetta_hero_1797176511643
            "water" -> R.drawable.img_explore_hanna_1797176512452
            "sports", "cricket-quetta" -> R.drawable.editorial_cricket_quetta
            "business" -> R.drawable.img_explore_heritage_1797176512050
            "technology", "tech" -> R.drawable.poster_tech
            "news" -> updateFallback ?: R.drawable.img_quetta_hero_1797176511643
            else -> updateFallback ?: R.drawable.img_explore_heritage_1797176512050
        }
    }

    private fun JSONObject.optStringOrNull(key: String): String? =
        if (isNull(key)) null else optString(key).takeIf { it.isNotBlank() && it != "null" }

    private fun mapUpdates(arr: JSONArray): List<CityUpdate> = buildList {
        for (i in 0 until arr.length()) {
            val obj = arr.getJSONObject(i)
            val kind = UpdateKind.fromDb(obj.optString("kind"))
            val category = obj.optString("category", "Civic Updates")
            val title = obj.optString("title")
            val fallbackPoster = inferUpdatePoster(kind, category, title)
            add(
                CityUpdate(
                    id = obj.optString("id"),
                    kind = kind,
                    title = title,
                    summary = obj.optString("summary"),
                    body = obj.optString("body"),
                    category = category,
                    organization = obj.optStringOrNull("organization"),
                    location = obj.optString("location", "Quetta, Balochistan"),
                    qualification = obj.optStringOrNull("qualification"),
                    eligibility = obj.optStringOrNull("eligibility"),
                    ageLimit = obj.optStringOrNull("age_limit"),
                    applicationProcedure = obj.optStringOrNull("application_procedure"),
                    publishedAt = obj.optStringOrNull("published_at"),
                    deadline = obj.optStringOrNull("deadline"),
                    lastCheckedAt = obj.optString("last_checked_at").take(10).ifBlank { "2026-12-14" },
                    sourceName = obj.optString("source_name", "Official Source"),
                    sourceUrl = obj.optString("source_url"),
                    verificationStatus = VerificationStatus.fromDb(obj.optString("verification_status")),
                    isFeatured = obj.optBoolean("is_featured", false),
                    isTrending = obj.optBoolean("is_trending", false),
                    isBreaking = obj.optBoolean("is_breaking", obj.optBoolean("is_trending", false)),
                    createdByAi = obj.optBoolean("created_by_ai", false),
                    imageRes = resolveDrawable(
                        imageKey = obj.optStringOrNull("image_key"),
                        imageUrl = obj.optStringOrNull("image_url"),
                        updateFallback = fallbackPoster
                    )
                )
            )
        }
    }

    private fun mapLocations(arr: JSONArray): List<ExploreLocation> = buildList {
        for (i in 0 until arr.length()) {
            val obj = arr.getJSONObject(i)
            val catStr = obj.optString("category")
            val cat = ExploreCategory.entries.firstOrNull { it.label == catStr }
                ?: ExploreCategory.TOURIST_ATTRACTIONS
            add(
                ExploreLocation(
                    id = obj.optString("id"),
                    name = obj.optString("name"),
                    category = cat,
                    description = obj.optString("description"),
                    address = obj.optString("address"),
                    area = obj.optString("area"),
                    latitude = obj.optDouble("latitude", 30.1798),
                    longitude = obj.optDouble("longitude", 66.9750),
                    openingHours = obj.optString("opening_hours"),
                    contactNumber = obj.optStringOrNull("contact_number"),
                    sourceName = obj.optString("source_name"),
                    sourceUrl = obj.optString("source_url"),
                    verificationStatus = VerificationStatus.fromDb(obj.optString("verification_status")),
                    lastCheckedAt = obj.optString("last_checked_at").take(10),
                    imageRes = resolveDrawable(obj.optStringOrNull("image_key")),
                    isFeatured = obj.optBoolean("is_featured", false)
                )
            )
        }
    }

    private fun mapEmergency(arr: JSONArray): List<EmergencyFacility> = buildList {
        for (i in 0 until arr.length()) {
            val obj = arr.getJSONObject(i)
            val catStr = obj.optString("category")
            val cat = EmergencyCategory.entries.firstOrNull { it.label == catStr }
                ?: EmergencyCategory.HOSPITALS
            add(
                EmergencyFacility(
                    id = obj.optString("id"),
                    name = obj.optString("name"),
                    category = cat,
                    description = obj.optString("description"),
                    address = obj.optString("address"),
                    phone = obj.optString("phone"),
                    availability = obj.optString("availability"),
                    is24Hours = obj.optBoolean("is_24_hours", false),
                    sourceName = obj.optString("source_name"),
                    sourceUrl = obj.optString("source_url"),
                    verificationStatus = VerificationStatus.fromDb(obj.optString("verification_status")),
                    lastCheckedAt = obj.optString("last_checked_at").take(10)
                )
            )
        }
    }

    private fun mapEducation(arr: JSONArray): List<EducationInstitution> = buildList {
        for (i in 0 until arr.length()) {
            val obj = arr.getJSONObject(i)
            val catStr = obj.optString("category")
            val cat = EducationCategory.entries.firstOrNull { it.label == catStr }
                ?: EducationCategory.UNIVERSITIES
            add(
                EducationInstitution(
                    id = obj.optString("id"),
                    name = obj.optString("name"),
                    category = cat,
                    description = obj.optString("description"),
                    address = obj.optString("address"),
                    contactInfo = obj.optString("contact_info"),
                    websiteUrl = obj.optString("website_url"),
                    admissionsStatus = obj.optString("admissions_status"),
                    admissionsAnnouncement = obj.optString("admissions_announcement"),
                    sourceName = obj.optString("source_name"),
                    sourceUrl = obj.optString("source_url"),
                    verificationStatus = VerificationStatus.fromDb(obj.optString("verification_status")),
                    lastCheckedAt = obj.optString("last_checked_at").take(10),
                    imageRes = resolveDrawable(obj.optStringOrNull("image_key"))
                )
            )
        }
    }

    private fun mapBusinesses(arr: JSONArray): List<LocalBusiness> = buildList {
        for (i in 0 until arr.length()) {
            val obj = arr.getJSONObject(i)
            val catStr = obj.optString("category")
            val cat = BusinessCategory.entries.firstOrNull { it.label == catStr }
                ?: BusinessCategory.OTHER
            add(
                LocalBusiness(
                    id = obj.optString("id"),
                    name = obj.optString("name"),
                    category = cat,
                    description = obj.optString("description"),
                    address = obj.optString("address"),
                    contactNumber = obj.optString("contact_number"),
                    openingHours = obj.optString("opening_hours"),
                    websiteOrSocial = obj.optString("website_or_social"),
                    latitude = obj.optDouble("latitude", 30.1897),
                    longitude = obj.optDouble("longitude", 67.0011),
                    sourceName = obj.optString("source_name"),
                    sourceUrl = obj.optString("source_url"),
                    verificationStatus = VerificationStatus.fromDb(obj.optString("verification_status")),
                    lastCheckedAt = obj.optString("last_checked_at").take(10),
                    imageRes = resolveDrawable(obj.optStringOrNull("image_key")),
                    isFeatured = obj.optBoolean("is_featured", false)
                )
            )
        }
    }
}
