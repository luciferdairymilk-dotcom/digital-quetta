package com.example.data.model

import androidx.annotation.DrawableRes

/**
 * Shared Supabase-aligned domain models for Digital Quetta.
 * Matches PostgreSQL schema in /supabase/migrations/202612130001_digital_quetta_schema.sql.
 */

enum class ExploreCategory(val label: String) {
    ALL("All"),
    TOURIST_ATTRACTIONS("Tourist Attractions"),
    PARKS("Parks"),
    MARKETS("Markets"),
    SHOPPING_AREAS("Shopping Areas"),
    RESTAURANTS("Restaurants"),
    HOTELS("Hotels"),
    PUBLIC_PLACES("Public Places"),
    HISTORICAL_PLACES("Historical Places"),
    IMPORTANT_LANDMARKS("Landmarks")
}

enum class EmergencyCategory(val label: String) {
    ALL("All"),
    HOSPITALS("Hospitals"),
    CLINICS("Clinics"),
    PHARMACIES("Pharmacies"),
    EMERGENCY_SERVICES("Emergency Services"),
    POLICE_STATIONS("Police Stations"),
    RESCUE_SERVICES("Rescue Services"),
    PUBLIC_FACILITIES("Public Facilities")
}

enum class NewsCategory(val label: String) {
    ALL("All"),
    CIVIC("Civic Updates"),
    INFRASTRUCTURE("Infrastructure"),
    WEATHER("Weather & Roads"),
    EDUCATION("Education"),
    CULTURE("Culture"),
    ECONOMY("Economy")
}

enum class EducationCategory(val label: String) {
    ALL("All"),
    UNIVERSITIES("Universities"),
    COLLEGES("Colleges"),
    SCHOOLS("Schools"),
    TECHNICAL_INSTITUTES("Technical Institutes"),
    EDUCATIONAL_CENTERS("Educational Centers")
}

enum class JobCategory(val label: String) {
    ALL("All"),
    GOVERNMENT("Government Jobs"),
    FEDERAL_FORCES("Federal / Forces"),
    PRIVATE("Private Jobs"),
    EDUCATION("Educational"),
    INTERNSHIPS("Internships"),
    LOCAL_VACANCIES("Local Vacancies")
}

enum class BusinessCategory(val label: String) {
    ALL("All"),
    RESTAURANTS("Restaurants"),
    SHOPS("Shops"),
    HOTELS("Hotels"),
    TECHNOLOGY("Tech Services"),
    REPAIR("Repair Services"),
    CLOTHING("Clothing"),
    GROCERY("Grocery"),
    OTHER("Other")
}

enum class VerificationStatus(val dbValue: String, val label: String) {
    VERIFIED("verified", "Verified Source"),
    PENDING_REVIEW("pending_review", "Pending Review"),
    UNCONFIRMED_DATE("unconfirmed_date", "Date Unconfirmed"),
    EXPIRED("expired", "Expired"),
    REJECTED("rejected", "Rejected");

    companion object {
        fun fromDb(raw: String?): VerificationStatus =
            entries.firstOrNull { it.dbValue == raw } ?: VERIFIED
    }
}

enum class UpdateKind(val dbValue: String, val label: String) {
    NEWS("news", "News"),
    JOB("job", "Job"),
    EDUCATION("education", "Education"),
    SCHOLARSHIP("scholarship", "Scholarship"),
    ANNOUNCEMENT("announcement", "Announcement");

    companion object {
        fun fromDb(raw: String?): UpdateKind =
            entries.firstOrNull { it.dbValue == raw } ?: NEWS
    }
}

data class CityUpdate(
    val id: String,
    val kind: UpdateKind,
    val title: String,
    val summary: String,
    val body: String,
    val category: String,
    val organization: String?,
    val location: String,
    val qualification: String?,
    val eligibility: String?,
    val ageLimit: String? = null,
    val applicationProcedure: String? = null,
    val publishedAt: String?,
    val deadline: String?,
    val lastCheckedAt: String,
    val sourceName: String,
    val sourceUrl: String,
    val verificationStatus: VerificationStatus,
    val isFeatured: Boolean = false,
    val isTrending: Boolean = false,
    val isBreaking: Boolean = false,
    val createdByAi: Boolean = false,
    @DrawableRes val imageRes: Int
)

data class ExploreLocation(
    val id: String,
    val name: String,
    val category: ExploreCategory,
    val description: String,
    val address: String,
    val area: String,
    val latitude: Double,
    val longitude: Double,
    val openingHours: String,
    val contactNumber: String?,
    val sourceName: String,
    val sourceUrl: String,
    val verificationStatus: VerificationStatus,
    val lastCheckedAt: String,
    @DrawableRes val imageRes: Int,
    val isFeatured: Boolean = false
)

data class EmergencyFacility(
    val id: String,
    val name: String,
    val category: EmergencyCategory,
    val description: String,
    val address: String,
    val phone: String,
    val availability: String,
    val is24Hours: Boolean,
    val sourceName: String,
    val sourceUrl: String,
    val verificationStatus: VerificationStatus,
    val lastCheckedAt: String
)

data class NewsArticle(
    val id: String,
    val title: String,
    val summary: String,
    val body: String,
    val category: NewsCategory,
    val publishedDate: String?,
    val lastCheckedAt: String,
    val sourceLabel: String,
    val sourceUrl: String,
    val verificationStatus: VerificationStatus,
    @DrawableRes val imageRes: Int,
    val isFeatured: Boolean = false,
    val isTrending: Boolean = false
)

data class EducationInstitution(
    val id: String,
    val name: String,
    val category: EducationCategory,
    val description: String,
    val address: String,
    val contactInfo: String,
    val websiteUrl: String,
    val admissionsStatus: String,
    val admissionsAnnouncement: String,
    val sourceName: String,
    val sourceUrl: String,
    val verificationStatus: VerificationStatus,
    val lastCheckedAt: String,
    @DrawableRes val imageRes: Int
)

data class JobListing(
    val id: String,
    val title: String,
    val organization: String,
    val category: JobCategory,
    val location: String,
    val qualification: String,
    val eligibility: String?,
    val ageLimit: String? = null,
    val applicationProcedure: String? = null,
    val deadline: String?,
    val lastCheckedAt: String,
    val description: String,
    val sourceName: String,
    val applicationUrl: String,
    val employmentType: String,
    val verificationStatus: VerificationStatus,
    val isTrending: Boolean = false
)

enum class UsefulServiceChannelType(val label: String) {
    ANDROID_APP("Android App (Google Play)"),
    OFFICIAL_WEBSITE("Official Website")
}

data class UsefulAppService(
    val id: String,
    val name: String,
    val category: String,
    val channelType: UsefulServiceChannelType,
    val description: String,
    val url: String,
    val provider: String
)

data class LocalBusiness(
    val id: String,
    val name: String,
    val category: BusinessCategory,
    val description: String,
    val address: String,
    val contactNumber: String,
    val openingHours: String,
    val websiteOrSocial: String,
    val latitude: Double,
    val longitude: Double,
    val sourceName: String,
    val sourceUrl: String,
    val verificationStatus: VerificationStatus,
    val lastCheckedAt: String,
    @DrawableRes val imageRes: Int,
    val isFeatured: Boolean = false
)

data class CityQuickFact(
    val id: String,
    val title: String,
    val value: String,
    val subtitle: String
)

enum class SearchResultType(val label: String) {
    LOCATION("Explore Quetta"),
    EMERGENCY("Healthcare & Emergency"),
    BUSINESS("Local Business"),
    NEWS("City News"),
    JOB("Jobs & Careers"),
    EDUCATION("Education"),
    SCHOLARSHIP("Scholarships")
}

data class GlobalSearchResult(
    val id: String,
    val title: String,
    val subtitle: String,
    val type: SearchResultType,
    val targetId: String
)

sealed interface CityUiState<out T> {
    data object Loading : CityUiState<Nothing>
    data class Success<T>(val data: T) : CityUiState<T>
    data class Error(val message: String) : CityUiState<Nothing>
}
