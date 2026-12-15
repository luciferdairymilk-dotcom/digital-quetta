package com.example.data.remote

import com.example.data.model.CityQuickFact
import com.example.data.model.CityUpdate
import com.example.data.model.EducationInstitution
import com.example.data.model.EmergencyFacility
import com.example.data.model.ExploreLocation
import com.example.data.model.GlobalSearchResult
import com.example.data.model.JobListing
import com.example.data.model.LocalBusiness
import com.example.data.model.NewsArticle
import kotlinx.coroutines.flow.Flow

/**
 * Unified Supabase schema contract shared identically between Android and Web (/web).
 *
 * PostgreSQL tables with Row Level Security (RLS):
 * - public.profiles
 * - public.city_updates (unified news, jobs, education notices, scholarships, announcements)
 * - public.locations
 * - public.emergency_services
 * - public.educational_institutions
 * - public.businesses
 * - public.trusted_sources
 * - public.automation_settings
 * - public.ai_run_logs
 * - public.user_favorites
 */
object SupabaseSchema {
    const val TABLE_PROFILES = "profiles"
    const val TABLE_CITY_UPDATES = "city_updates"
    const val TABLE_LOCATIONS = "locations"
    const val TABLE_EMERGENCY_SERVICES = "emergency_services"
    const val TABLE_EDUCATIONAL_INSTITUTIONS = "educational_institutions"
    const val TABLE_BUSINESSES = "businesses"
    const val TABLE_TRUSTED_SOURCES = "trusted_sources"
    const val TABLE_AUTOMATION_SETTINGS = "automation_settings"
    const val TABLE_AI_RUN_LOGS = "ai_run_logs"
    const val TABLE_USER_FAVORITES = "user_favorites"
}

data class CityDirectoryBundle(
    val updates: List<CityUpdate>,
    val locations: List<ExploreLocation>,
    val emergencyFacilities: List<EmergencyFacility>,
    val news: List<NewsArticle>,
    val institutions: List<EducationInstitution>,
    val jobs: List<JobListing>,
    val scholarships: List<CityUpdate>,
    val businesses: List<LocalBusiness>,
    val cityFacts: List<CityQuickFact>,
    val dataSourceMode: String,
    val lastSyncedAt: String
)

interface CityRepository {
    val savedLocationIds: Flow<Set<String>>
    val savedBusinessIds: Flow<Set<String>>
    val appLanguage: Flow<String>

    suspend fun loadCityDirectory(): Result<CityDirectoryBundle>
    suspend fun toggleSavedLocation(locationId: String)
    suspend fun toggleSavedBusiness(businessId: String)
    suspend fun setLanguage(languageCode: String)
    suspend fun searchAll(query: String, bundle: CityDirectoryBundle): List<GlobalSearchResult>
}
