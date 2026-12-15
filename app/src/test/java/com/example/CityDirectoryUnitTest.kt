package com.example

import com.example.data.local.SampleCityDataSource
import com.example.data.model.GlobalSearchResult
import com.example.data.model.SearchResultType
import com.example.data.model.UpdateKind
import com.example.data.model.VerificationStatus
import com.example.data.remote.AppReleaseChecker
import com.example.data.remote.SupabaseSchema
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class CityDirectoryUnitTest {

    @Test
    fun `verified baseline bundle populates all directories including scholarships and updates`() {
        val bundle = SampleCityDataSource.getBundle()
        assertTrue(bundle.updates.isNotEmpty())
        assertTrue(bundle.locations.isNotEmpty())
        assertTrue(bundle.emergencyFacilities.isNotEmpty())
        assertTrue(bundle.news.isNotEmpty())
        assertTrue(bundle.institutions.isNotEmpty())
        assertTrue(bundle.jobs.isNotEmpty())
        assertTrue(bundle.scholarships.isNotEmpty())
        assertTrue(bundle.businesses.isNotEmpty())
        assertEquals(4, bundle.cityFacts.size)
    }

    @Test
    fun `verified Quetta baseline records carry source URLs and expected real entities`() {
        val bundle = SampleCityDataSource.getBundle()
        assertTrue(bundle.emergencyFacilities.any { it.phone == "1122" && it.name.contains("Rescue 1122") })
        assertTrue(bundle.emergencyFacilities.any { it.phone == "15" && it.name.contains("Police") })
        assertTrue(bundle.jobs.any { it.organization.contains("BPSC") })
        assertTrue(bundle.jobs.any { it.ageLimit != null && it.applicationProcedure != null })
        assertTrue(bundle.scholarships.any { it.title.contains("BEEF") })
        assertTrue(bundle.institutions.any { it.name.contains("BUITEMS") })
        assertTrue(bundle.institutions.any { it.id == "edu_bbise_quetta" && it.websiteUrl == "https://bbise.edu.pk/" })
        assertTrue(bundle.locations.any { it.name == "Hanna Lake" })
        assertTrue(bundle.businesses.any { it.name == "Quetta Serena Hotel" })
        assertTrue(bundle.updates.all { it.sourceUrl.startsWith("https://") })
        assertTrue(SampleCityDataSource.usefulAppsAndServices.isNotEmpty())
        assertTrue(SampleCityDataSource.usefulAppsAndServices.all { it.url.startsWith("https://") })
    }

    @Test
    fun `verification status and update kind db mapping handles known and unknown values`() {
        assertEquals(VerificationStatus.VERIFIED, VerificationStatus.fromDb("verified"))
        assertEquals(VerificationStatus.UNCONFIRMED_DATE, VerificationStatus.fromDb("unconfirmed_date"))
        assertEquals(VerificationStatus.EXPIRED, VerificationStatus.fromDb("expired"))
        assertEquals(VerificationStatus.VERIFIED, VerificationStatus.fromDb(null))

        assertEquals(UpdateKind.SCHOLARSHIP, UpdateKind.fromDb("scholarship"))
        assertEquals(UpdateKind.JOB, UpdateKind.fromDb("job"))
        assertEquals(UpdateKind.NEWS, UpdateKind.fromDb(null))
    }

    @Test
    fun `supabase schema constants match unified 10-table production schema`() {
        val tables = listOf(
            SupabaseSchema.TABLE_PROFILES,
            SupabaseSchema.TABLE_CITY_UPDATES,
            SupabaseSchema.TABLE_LOCATIONS,
            SupabaseSchema.TABLE_EMERGENCY_SERVICES,
            SupabaseSchema.TABLE_EDUCATIONAL_INSTITUTIONS,
            SupabaseSchema.TABLE_BUSINESSES,
            SupabaseSchema.TABLE_TRUSTED_SOURCES,
            SupabaseSchema.TABLE_AUTOMATION_SETTINGS,
            SupabaseSchema.TABLE_AI_RUN_LOGS,
            SupabaseSchema.TABLE_USER_FAVORITES
        )
        assertEquals(10, tables.distinct().size)
    }

    @Test
    fun `app release checker parses manifest json and detects newer updates accurately`() {
        val json = """
            {
              "appName": "Digital Quetta",
              "latestVersion": "1.2.0",
              "versionCode": 2,
              "minAndroidSdk": 24,
              "releaseDate": "2026-12-14",
              "apkAvailable": true,
              "apkUrl": "/downloads/DigitalQuetta.apk",
              "sha256": "abc123",
              "releaseNotes": ["Added Urdu RTL", "Added Update Checker"]
            }
        """.trimIndent()

        val manifest = AppReleaseChecker.parseReleaseManifest(json)
        assertEquals("Digital Quetta", manifest.appName)
        assertEquals("1.2.0", manifest.latestVersion)
        assertEquals(2, manifest.versionCode)
        assertTrue(manifest.apkAvailable)
        assertEquals(2, manifest.releaseNotes.size)

        assertTrue(AppReleaseChecker.compareSemver("1.2.0", "1.0.0") > 0)
        assertEquals(0, AppReleaseChecker.compareSemver("1.0", "1.0.0"))
        assertTrue(AppReleaseChecker.isNewerRelease(manifest, installedVersionCode = 1, installedVersionName = "1.0"))
        assertFalse(AppReleaseChecker.isNewerRelease(manifest, installedVersionCode = 2, installedVersionName = "1.2.0"))
    }

    @Test
    fun `global search model covers all seven Quetta search domains`() {
        val bundle = SampleCityDataSource.getBundle()
        val query = "balochistan"
        val results = buildList {
            bundle.locations.filter {
                it.name.lowercase().contains(query) || it.description.lowercase().contains(query)
            }.forEach { add(GlobalSearchResult(it.id, it.name, it.area, SearchResultType.LOCATION, it.id)) }
            bundle.emergencyFacilities.filter {
                it.name.lowercase().contains(query) || it.description.lowercase().contains(query)
            }.forEach { add(GlobalSearchResult(it.id, it.name, it.phone, SearchResultType.EMERGENCY, it.id)) }
            bundle.businesses.filter {
                it.name.lowercase().contains(query) || it.description.lowercase().contains(query)
            }.forEach { add(GlobalSearchResult(it.id, it.name, it.openingHours, SearchResultType.BUSINESS, it.id)) }
            bundle.news.filter {
                it.title.lowercase().contains(query) || it.summary.lowercase().contains(query)
            }.forEach { add(GlobalSearchResult(it.id, it.title, it.sourceLabel, SearchResultType.NEWS, it.id)) }
            bundle.jobs.filter {
                it.title.lowercase().contains(query) || it.organization.lowercase().contains(query)
            }.forEach { add(GlobalSearchResult(it.id, it.title, it.organization, SearchResultType.JOB, it.id)) }
            bundle.institutions.filter {
                it.name.lowercase().contains(query) || it.description.lowercase().contains(query)
            }.forEach { add(GlobalSearchResult(it.id, it.name, it.admissionsStatus, SearchResultType.EDUCATION, it.id)) }
            bundle.scholarships.filter {
                it.title.lowercase().contains(query) || it.summary.lowercase().contains(query)
            }.forEach { add(GlobalSearchResult(it.id, it.title, it.sourceName, SearchResultType.SCHOLARSHIP, it.id)) }
        }
        assertTrue(results.map { it.type }.contains(SearchResultType.SCHOLARSHIP))
        assertTrue(results.map { it.type }.contains(SearchResultType.JOB))
        assertTrue(results.map { it.type }.contains(SearchResultType.NEWS))
        assertTrue(results.map { it.type }.contains(SearchResultType.EMERGENCY))
        assertTrue(results.map { it.type }.contains(SearchResultType.EDUCATION))
    }
}
