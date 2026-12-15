package com.example.ui.viewmodel

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.data.local.FavoritesStore
import com.example.data.model.BusinessCategory
import com.example.data.model.CityUiState
import com.example.data.model.EducationCategory
import com.example.data.model.EmergencyCategory
import com.example.data.model.ExploreCategory
import com.example.data.model.GlobalSearchResult
import com.example.data.model.JobCategory
import com.example.data.model.NewsCategory
import com.example.data.model.SearchResultType
import com.example.data.remote.AppReleaseChecker
import com.example.data.remote.AppUpdateCheckState
import com.example.data.remote.CityDirectoryBundle
import com.example.data.remote.CityRepository
import com.example.data.repository.CityRepositoryImpl
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch

data class CityFilters(
    val exploreCategory: ExploreCategory = ExploreCategory.ALL,
    val emergencyCategory: EmergencyCategory = EmergencyCategory.ALL,
    val newsCategory: NewsCategory = NewsCategory.ALL,
    val newsQuery: String = "",
    val educationCategory: EducationCategory = EducationCategory.ALL,
    val jobCategory: JobCategory = JobCategory.ALL,
    val businessCategory: BusinessCategory = BusinessCategory.ALL
)

data class SearchState(
    val query: String = "",
    val selectedType: SearchResultType? = null,
    val results: List<GlobalSearchResult> = emptyList()
)

data class CityAppUiState(
    val directoryState: CityUiState<CityDirectoryBundle> = CityUiState.Loading,
    val savedLocationIds: Set<String> = emptySet(),
    val savedBusinessIds: Set<String> = emptySet(),
    val filters: CityFilters = CityFilters(),
    val searchState: SearchState = SearchState(),
    val isRefreshing: Boolean = false,
    val appLanguage: String = "en",
    val updateState: AppUpdateCheckState = AppUpdateCheckState.Idle
)

class CityViewModel(application: Application) : AndroidViewModel(application) {

    private val repository: CityRepository = CityRepositoryImpl(
        favoritesStore = FavoritesStore(application.applicationContext)
    )

    private val _directoryState = MutableStateFlow<CityUiState<CityDirectoryBundle>>(CityUiState.Loading)
    private val _filters = MutableStateFlow(CityFilters())
    private val _searchState = MutableStateFlow(SearchState())
    private val _isRefreshing = MutableStateFlow(false)
    private val _updateState = MutableStateFlow<AppUpdateCheckState>(AppUpdateCheckState.Idle)

    val uiState: StateFlow<CityAppUiState> = combine(
        _directoryState,
        repository.savedLocationIds,
        repository.savedBusinessIds,
        _filters,
        _searchState,
        _isRefreshing,
        repository.appLanguage,
        _updateState
    ) { values ->
        @Suppress("UNCHECKED_CAST")
        CityAppUiState(
            directoryState = values[0] as CityUiState<CityDirectoryBundle>,
            savedLocationIds = values[1] as Set<String>,
            savedBusinessIds = values[2] as Set<String>,
            filters = values[3] as CityFilters,
            searchState = values[4] as SearchState,
            isRefreshing = values[5] as Boolean,
            appLanguage = values[6] as String,
            updateState = values[7] as AppUpdateCheckState
        )
    }.stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        initialValue = CityAppUiState()
    )

    init {
        loadDirectory()
        startAutoSyncLoop()
        checkForAppUpdate()
    }

    private fun startAutoSyncLoop() {
        viewModelScope.launch {
            while (isActive) {
                delay(45_000L)
                refreshDirectory(silent = true)
            }
        }
    }

    fun loadDirectory() {
        viewModelScope.launch {
            _directoryState.value = CityUiState.Loading
            repository.loadCityDirectory()
                .onSuccess { bundle ->
                    _directoryState.value = CityUiState.Success(bundle)
                    refreshSearchResults()
                }
                .onFailure { error ->
                    _directoryState.value = CityUiState.Error(
                        error.message ?: "Unable to load city directory."
                    )
                }
        }
    }

    fun refreshDirectory(silent: Boolean = false) {
        viewModelScope.launch {
            if (!silent) _isRefreshing.value = true
            repository.loadCityDirectory()
                .onSuccess { bundle ->
                    _directoryState.value = CityUiState.Success(bundle)
                    refreshSearchResults()
                }
            if (!silent) _isRefreshing.value = false
        }
    }

    fun checkForAppUpdate() {
        viewModelScope.launch {
            _updateState.value = AppUpdateCheckState.Checking
            _updateState.value = AppReleaseChecker.checkForUpdates()
        }
    }

    fun setLanguage(languageCode: String) {
        viewModelScope.launch {
            repository.setLanguage(languageCode)
        }
    }

    fun selectExploreCategory(category: ExploreCategory) {
        _filters.value = _filters.value.copy(exploreCategory = category)
    }

    fun selectEmergencyCategory(category: EmergencyCategory) {
        _filters.value = _filters.value.copy(emergencyCategory = category)
    }

    fun selectNewsCategory(category: NewsCategory) {
        _filters.value = _filters.value.copy(newsCategory = category)
    }

    fun updateNewsQuery(query: String) {
        _filters.value = _filters.value.copy(newsQuery = query)
    }

    fun selectEducationCategory(category: EducationCategory) {
        _filters.value = _filters.value.copy(educationCategory = category)
    }

    fun selectJobCategory(category: JobCategory) {
        _filters.value = _filters.value.copy(jobCategory = category)
    }

    fun selectBusinessCategory(category: BusinessCategory) {
        _filters.value = _filters.value.copy(businessCategory = category)
    }

    fun updateGlobalSearchQuery(query: String) {
        _searchState.value = _searchState.value.copy(query = query)
        refreshSearchResults()
    }

    fun selectSearchTypeFilter(type: SearchResultType?) {
        _searchState.value = _searchState.value.copy(selectedType = type)
    }

    private fun refreshSearchResults() {
        val bundle = (_directoryState.value as? CityUiState.Success)?.data ?: return
        val currentQuery = _searchState.value.query
        viewModelScope.launch {
            val matches = repository.searchAll(currentQuery, bundle)
            _searchState.value = _searchState.value.copy(results = matches)
        }
    }

    fun toggleSavedLocation(locationId: String) {
        viewModelScope.launch {
            repository.toggleSavedLocation(locationId)
        }
    }

    fun toggleSavedBusiness(businessId: String) {
        viewModelScope.launch {
            repository.toggleSavedBusiness(businessId)
        }
    }
}
