package com.example.data.repository

import com.example.data.local.FavoritesStore
import com.example.data.local.SampleCityDataSource
import com.example.data.model.GlobalSearchResult
import com.example.data.model.SearchResultType
import com.example.data.remote.CityDirectoryBundle
import com.example.data.remote.CityRepository
import com.example.data.remote.SupabaseRestClient
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.withContext

/**
 * Shared-backend repository connecting to live Supabase Postgrest REST when configured
 * and falling back cleanly to the verified Quetta baseline dataset.
 */
class CityRepositoryImpl(
    private val favoritesStore: FavoritesStore,
    private val remoteClient: SupabaseRestClient = SupabaseRestClient()
) : CityRepository {

    override val savedLocationIds: Flow<Set<String>> = favoritesStore.savedLocationIds
    override val savedBusinessIds: Flow<Set<String>> = favoritesStore.savedBusinessIds
    override val appLanguage: Flow<String> = favoritesStore.appLanguage

    override suspend fun loadCityDirectory(): Result<CityDirectoryBundle> =
        withContext(Dispatchers.IO) {
            runCatching {
                remoteClient.fetchBundleOrNull() ?: SampleCityDataSource.getBundle()
            }
        }

    override suspend fun toggleSavedLocation(locationId: String) {
        favoritesStore.toggleLocation(locationId)
    }

    override suspend fun toggleSavedBusiness(businessId: String) {
        favoritesStore.toggleBusiness(businessId)
    }

    override suspend fun setLanguage(languageCode: String) {
        favoritesStore.setLanguage(languageCode)
    }

    override suspend fun searchAll(
        query: String,
        bundle: CityDirectoryBundle
    ): List<GlobalSearchResult> = withContext(Dispatchers.Default) {
        val q = query.trim().lowercase()
        if (q.isEmpty()) return@withContext emptyList()

        buildList {
            bundle.locations.filter {
                it.name.lowercase().contains(q) ||
                    it.category.label.lowercase().contains(q) ||
                    it.area.lowercase().contains(q) ||
                    it.description.lowercase().contains(q)
            }.forEach {
                add(
                    GlobalSearchResult(
                        id = "sr_loc_${it.id}",
                        title = it.name,
                        subtitle = "${it.category.label} · ${it.area}",
                        type = SearchResultType.LOCATION,
                        targetId = it.id
                    )
                )
            }

            bundle.emergencyFacilities.filter {
                it.name.lowercase().contains(q) ||
                    it.category.label.lowercase().contains(q) ||
                    it.address.lowercase().contains(q) ||
                    it.phone.lowercase().contains(q)
            }.forEach {
                add(
                    GlobalSearchResult(
                        id = "sr_emg_${it.id}",
                        title = it.name,
                        subtitle = "${it.category.label} · ${it.phone}",
                        type = SearchResultType.EMERGENCY,
                        targetId = it.id
                    )
                )
            }

            bundle.businesses.filter {
                it.name.lowercase().contains(q) ||
                    it.category.label.lowercase().contains(q) ||
                    it.address.lowercase().contains(q) ||
                    it.description.lowercase().contains(q)
            }.forEach {
                add(
                    GlobalSearchResult(
                        id = "sr_biz_${it.id}",
                        title = it.name,
                        subtitle = "${it.category.label} · ${it.openingHours}",
                        type = SearchResultType.BUSINESS,
                        targetId = it.id
                    )
                )
            }

            bundle.news.filter {
                it.title.lowercase().contains(q) ||
                    it.category.label.lowercase().contains(q) ||
                    it.summary.lowercase().contains(q)
            }.forEach {
                add(
                    GlobalSearchResult(
                        id = "sr_news_${it.id}",
                        title = it.title,
                        subtitle = "${it.category.label} · ${it.sourceLabel}",
                        type = SearchResultType.NEWS,
                        targetId = it.id
                    )
                )
            }

            bundle.jobs.filter {
                it.title.lowercase().contains(q) ||
                    it.organization.lowercase().contains(q) ||
                    it.category.label.lowercase().contains(q) ||
                    it.qualification.lowercase().contains(q)
            }.forEach {
                add(
                    GlobalSearchResult(
                        id = "sr_job_${it.id}",
                        title = it.title,
                        subtitle = "${it.organization} · ${it.sourceName}",
                        type = SearchResultType.JOB,
                        targetId = it.id
                    )
                )
            }

            bundle.scholarships.filter {
                it.title.lowercase().contains(q) ||
                    it.summary.lowercase().contains(q) ||
                    (it.organization ?: "").lowercase().contains(q) ||
                    it.sourceName.lowercase().contains(q)
            }.forEach {
                add(
                    GlobalSearchResult(
                        id = "sr_sch_${it.id}",
                        title = it.title,
                        subtitle = "${it.category} · ${it.sourceName}",
                        type = SearchResultType.SCHOLARSHIP,
                        targetId = it.id
                    )
                )
            }

            bundle.institutions.filter {
                it.name.lowercase().contains(q) ||
                    it.category.label.lowercase().contains(q) ||
                    it.address.lowercase().contains(q) ||
                    it.admissionsAnnouncement.lowercase().contains(q)
            }.forEach {
                add(
                    GlobalSearchResult(
                        id = "sr_edu_${it.id}",
                        title = it.name,
                        subtitle = "${it.category.label} · ${it.admissionsStatus}",
                        type = SearchResultType.EDUCATION,
                        targetId = it.id
                    )
                )
            }
        }
    }
}
