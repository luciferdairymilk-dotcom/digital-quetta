package com.example.ui.navigation

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.width
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Explore
import androidx.compose.material.icons.outlined.GridView
import androidx.compose.material.icons.outlined.Home
import androidx.compose.material.icons.outlined.Newspaper
import androidx.compose.material.icons.outlined.Person
import androidx.compose.material.icons.rounded.Explore
import androidx.compose.material.icons.rounded.GridView
import androidx.compose.material.icons.rounded.Home
import androidx.compose.material.icons.rounded.Newspaper
import androidx.compose.material.icons.rounded.Person
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.NavigationRail
import androidx.compose.material3.NavigationRailItem
import androidx.compose.material3.NavigationRailItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavDestination.Companion.hierarchy
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.example.data.model.CityUiState
import com.example.data.model.SearchResultType
import com.example.data.remote.CityDirectoryBundle
import com.example.ui.components.DigitalQuettaEmblem
import com.example.ui.components.EmptyDirectoryState
import com.example.ui.components.LoadingDirectoryState
import com.example.ui.screens.BusinessDetailScreen
import com.example.ui.screens.BusinessesDirectoryScreen
import com.example.ui.screens.EducationDetailScreen
import com.example.ui.screens.EducationDirectoryScreen
import com.example.ui.screens.EmergencyDirectoryScreen
import com.example.ui.screens.ExploreScreen
import com.example.ui.screens.GlobalSearchScreen
import com.example.ui.screens.HomeScreen
import com.example.ui.screens.JobDetailScreen
import com.example.ui.screens.JobsPortalScreen
import com.example.ui.screens.LocationDetailScreen
import com.example.ui.screens.NewsDetailScreen
import com.example.ui.screens.NewsScreen
import com.example.ui.screens.ProfileScreen
import com.example.ui.screens.ScholarshipDetailScreen
import com.example.ui.screens.ScholarshipsScreen
import com.example.ui.screens.ServicesHubScreen
import com.example.ui.theme.DigitalQuettaTheme
import com.example.ui.theme.MountainBlue
import com.example.ui.theme.NavyDeep
import com.example.ui.theme.SaffronAccent
import com.example.ui.viewmodel.CityViewModel
import kotlinx.coroutines.delay

object Routes {
    const val HOME = "home"
    const val EXPLORE = "explore"
    const val NEWS = "news"
    const val SERVICES = "services"
    const val PROFILE = "profile"

    const val SEARCH = "search"
    const val EMERGENCY = "emergency"
    const val EDUCATION = "education"
    const val JOBS = "jobs"
    const val SCHOLARSHIPS = "scholarships"
    const val BUSINESSES = "businesses"

    const val LOCATION_DETAIL = "location_detail/{id}"
    const val NEWS_DETAIL = "news_detail/{id}"
    const val EDUCATION_DETAIL = "education_detail/{id}"
    const val JOB_DETAIL = "job_detail/{id}"
    const val SCHOLARSHIP_DETAIL = "scholarship_detail/{id}"
    const val BUSINESS_DETAIL = "business_detail/{id}"

    fun locationDetail(id: String) = "location_detail/$id"
    fun newsDetail(id: String) = "news_detail/$id"
    fun educationDetail(id: String) = "education_detail/$id"
    fun jobDetail(id: String) = "job_detail/$id"
    fun scholarshipDetail(id: String) = "scholarship_detail/$id"
    fun businessDetail(id: String) = "business_detail/$id"
}

private data class TopLevelTab(
    val route: String,
    val labelEn: String,
    val labelUr: String,
    val selectedIcon: ImageVector,
    val unselectedIcon: ImageVector,
    val testTag: String
) {
    fun label(isUrdu: Boolean): String = if (isUrdu) labelUr else labelEn
}

private val TopLevelTabs = listOf(
    TopLevelTab(Routes.HOME, "Home", "صفحہ اول", Icons.Rounded.Home, Icons.Outlined.Home, "nav_home"),
    TopLevelTab(Routes.EXPLORE, "Explore", "سیر", Icons.Rounded.Explore, Icons.Outlined.Explore, "nav_explore"),
    TopLevelTab(Routes.NEWS, "News", "خبریں", Icons.Rounded.Newspaper, Icons.Outlined.Newspaper, "nav_news"),
    TopLevelTab(Routes.SERVICES, "Services", "سہولیات", Icons.Rounded.GridView, Icons.Outlined.GridView, "nav_services"),
    TopLevelTab(Routes.PROFILE, "Profile", "پروفائل", Icons.Rounded.Person, Icons.Outlined.Person, "nav_profile")
)

@Composable
fun DigitalQuettaApp(
    viewModel: CityViewModel = viewModel()
) {
    val uiState by viewModel.uiState.collectAsStateWithLifecycle()
    val isUrdu = uiState.appLanguage == "ur"
    var showSplash by remember { mutableStateOf(true) }

    LaunchedEffect(Unit) {
        delay(850L)
        showSplash = false
    }

    DigitalQuettaTheme(isUrdu = isUrdu) {
        val navController = rememberNavController()
        val backStackEntry by navController.currentBackStackEntryAsState()
        val currentDestination = backStackEntry?.destination
        val topLevelRoutes = TopLevelTabs.map { it.route }.toSet()
        val showTopLevelNav = currentDestination?.route in topLevelRoutes

        val navigateToTab: (String) -> Unit = { route ->
            navController.navigate(route) {
                popUpTo(navController.graph.findStartDestination().id) {
                    saveState = true
                }
                launchSingleTop = true
                restoreState = true
            }
        }

        Box(modifier = Modifier.fillMaxSize()) {
            BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
                val useNavigationRail = maxWidth >= 600.dp

                Scaffold(
                    contentWindowInsets = WindowInsets.safeDrawing,
                    bottomBar = {
                        if (showTopLevelNav && !useNavigationRail) {
                            NavigationBar(
                                containerColor = MaterialTheme.colorScheme.surface,
                                tonalElevation = 4.dp
                            ) {
                                TopLevelTabs.forEach { tab ->
                                    val selected =
                                        currentDestination?.hierarchy?.any { it.route == tab.route } == true
                                    val tabLabel = tab.label(isUrdu)
                                    NavigationBarItem(
                                        selected = selected,
                                        onClick = { navigateToTab(tab.route) },
                                        icon = {
                                            Icon(
                                                imageVector = if (selected) tab.selectedIcon else tab.unselectedIcon,
                                                contentDescription = tabLabel
                                            )
                                        },
                                        label = {
                                            Text(
                                                text = tabLabel,
                                                style = MaterialTheme.typography.labelSmall
                                            )
                                        },
                                        colors = NavigationBarItemDefaults.colors(
                                            selectedIconColor = MaterialTheme.colorScheme.primary,
                                            selectedTextColor = MaterialTheme.colorScheme.primary,
                                            indicatorColor = MaterialTheme.colorScheme.primaryContainer,
                                            unselectedIconColor = MaterialTheme.colorScheme.onSurfaceVariant,
                                            unselectedTextColor = MaterialTheme.colorScheme.onSurfaceVariant
                                        ),
                                        modifier = Modifier.testTag(tab.testTag)
                                    )
                                }
                            }
                        }
                    }
                ) { innerPadding ->
                    Row(
                        modifier = Modifier
                            .fillMaxSize()
                            .padding(innerPadding)
                    ) {
                        if (showTopLevelNav && useNavigationRail) {
                            NavigationRail(
                                containerColor = MaterialTheme.colorScheme.surface,
                                modifier = Modifier.fillMaxHeight()
                            ) {
                                TopLevelTabs.forEach { tab ->
                                    val selected =
                                        currentDestination?.hierarchy?.any { it.route == tab.route } == true
                                    val tabLabel = tab.label(isUrdu)
                                    NavigationRailItem(
                                        selected = selected,
                                        onClick = { navigateToTab(tab.route) },
                                        icon = {
                                            Icon(
                                                imageVector = if (selected) tab.selectedIcon else tab.unselectedIcon,
                                                contentDescription = tabLabel
                                            )
                                        },
                                        label = {
                                            Text(
                                                tabLabel,
                                                style = MaterialTheme.typography.labelSmall
                                            )
                                        },
                                        colors = NavigationRailItemDefaults.colors(
                                            selectedIconColor = MaterialTheme.colorScheme.primary,
                                            selectedTextColor = MaterialTheme.colorScheme.primary,
                                            indicatorColor = MaterialTheme.colorScheme.primaryContainer
                                        ),
                                        modifier = Modifier.testTag(tab.testTag)
                                    )
                                }
                            }
                        }

                        Box(modifier = Modifier.fillMaxSize()) {
                            when (val dirState = uiState.directoryState) {
                                is CityUiState.Loading -> {
                                    LoadingDirectoryState()
                                }

                                is CityUiState.Error -> {
                                    Box(modifier = Modifier.padding(20.dp)) {
                                        EmptyDirectoryState(
                                            title = "Unable to load city directory",
                                            message = dirState.message,
                                            actionLabel = "Retry",
                                            onActionClick = { viewModel.loadDirectory() }
                                        )
                                    }
                                }

                                is CityUiState.Success<CityDirectoryBundle> -> {
                                    val bundle = dirState.data
                                    NavHost(
                                        navController = navController,
                                        startDestination = Routes.HOME,
                                        enterTransition = { fadeIn() },
                                        exitTransition = { fadeOut() }
                                    ) {
                                        composable(Routes.HOME) {
                                            HomeScreen(
                                                bundle = bundle,
                                                savedLocationIds = uiState.savedLocationIds,
                                                isRefreshing = uiState.isRefreshing,
                                                onRefreshClick = { viewModel.refreshDirectory() },
                                                onToggleSaveLocation = viewModel::toggleSavedLocation,
                                                onOpenSearch = { navController.navigate(Routes.SEARCH) },
                                                onOpenExplore = { navigateToTab(Routes.EXPLORE) },
                                                onOpenNews = { navigateToTab(Routes.NEWS) },
                                                onOpenEmergency = { navController.navigate(Routes.EMERGENCY) },
                                                onOpenEducation = { navController.navigate(Routes.EDUCATION) },
                                                onOpenJobs = { navController.navigate(Routes.JOBS) },
                                                onOpenScholarships = { navController.navigate(Routes.SCHOLARSHIPS) },
                                                onOpenBusinesses = { navController.navigate(Routes.BUSINESSES) },
                                                onOpenLocationDetail = { navController.navigate(Routes.locationDetail(it)) },
                                                onOpenNewsDetail = { navController.navigate(Routes.newsDetail(it)) },
                                                onOpenEducationDetail = { navController.navigate(Routes.educationDetail(it)) },
                                                onOpenJobDetail = { navController.navigate(Routes.jobDetail(it)) },
                                                onOpenScholarshipDetail = { navController.navigate(Routes.scholarshipDetail(it)) },
                                                onOpenBusinessDetail = { navController.navigate(Routes.businessDetail(it)) }
                                            )
                                        }

                                        composable(Routes.EXPLORE) {
                                            ExploreScreen(
                                                locations = bundle.locations,
                                                selectedCategory = uiState.filters.exploreCategory,
                                                savedLocationIds = uiState.savedLocationIds,
                                                onSelectCategory = viewModel::selectExploreCategory,
                                                onToggleSaveLocation = viewModel::toggleSavedLocation,
                                                onOpenLocationDetail = { navController.navigate(Routes.locationDetail(it)) }
                                            )
                                        }

                                        composable(Routes.NEWS) {
                                            NewsScreen(
                                                articles = bundle.news,
                                                selectedCategory = uiState.filters.newsCategory,
                                                searchQuery = uiState.filters.newsQuery,
                                                onSelectCategory = viewModel::selectNewsCategory,
                                                onQueryChange = viewModel::updateNewsQuery,
                                                onOpenArticle = { navController.navigate(Routes.newsDetail(it)) }
                                            )
                                        }

                                        composable(Routes.SERVICES) {
                                            ServicesHubScreen(
                                                bundle = bundle,
                                                onOpenEmergency = { navController.navigate(Routes.EMERGENCY) },
                                                onOpenEducation = { navController.navigate(Routes.EDUCATION) },
                                                onOpenJobs = { navController.navigate(Routes.JOBS) },
                                                onOpenScholarships = { navController.navigate(Routes.SCHOLARSHIPS) },
                                                onOpenBusinesses = { navController.navigate(Routes.BUSINESSES) }
                                            )
                                        }

                                        composable(Routes.PROFILE) {
                                            val savedLocations =
                                                bundle.locations.filter { it.id in uiState.savedLocationIds }
                                            val savedBusinesses =
                                                bundle.businesses.filter { it.id in uiState.savedBusinessIds }
                                            ProfileScreen(
                                                savedLocations = savedLocations,
                                                savedBusinesses = savedBusinesses,
                                                dataSourceMode = bundle.dataSourceMode,
                                                lastSyncedAt = bundle.lastSyncedAt,
                                                isUrdu = isUrdu,
                                                updateState = uiState.updateState,
                                                onSelectLanguage = viewModel::setLanguage,
                                                onCheckForUpdate = viewModel::checkForAppUpdate,
                                                onOpenLocationDetail = { navController.navigate(Routes.locationDetail(it)) },
                                                onOpenBusinessDetail = { navController.navigate(Routes.businessDetail(it)) }
                                            )
                                        }

                                        composable(Routes.SEARCH) {
                                            GlobalSearchScreen(
                                                searchState = uiState.searchState,
                                                onQueryChange = viewModel::updateGlobalSearchQuery,
                                                onSelectTypeFilter = viewModel::selectSearchTypeFilter,
                                                onResultClick = { result ->
                                                    when (result.type) {
                                                        SearchResultType.LOCATION ->
                                                            navController.navigate(Routes.locationDetail(result.targetId))
                                                        SearchResultType.EMERGENCY ->
                                                            navController.navigate(Routes.EMERGENCY)
                                                        SearchResultType.BUSINESS ->
                                                            navController.navigate(Routes.businessDetail(result.targetId))
                                                        SearchResultType.NEWS ->
                                                            navController.navigate(Routes.newsDetail(result.targetId))
                                                        SearchResultType.JOB ->
                                                            navController.navigate(Routes.jobDetail(result.targetId))
                                                        SearchResultType.EDUCATION ->
                                                            navController.navigate(Routes.educationDetail(result.targetId))
                                                        SearchResultType.SCHOLARSHIP ->
                                                            navController.navigate(Routes.scholarshipDetail(result.targetId))
                                                    }
                                                },
                                                onBack = { navController.popBackStack() }
                                            )
                                        }

                                        composable(Routes.EMERGENCY) {
                                            EmergencyDirectoryScreen(
                                                facilities = bundle.emergencyFacilities,
                                                selectedCategory = uiState.filters.emergencyCategory,
                                                onSelectCategory = viewModel::selectEmergencyCategory,
                                                onBack = { navController.popBackStack() }
                                            )
                                        }

                                        composable(Routes.EDUCATION) {
                                            EducationDirectoryScreen(
                                                institutions = bundle.institutions,
                                                selectedCategory = uiState.filters.educationCategory,
                                                onSelectCategory = viewModel::selectEducationCategory,
                                                onOpenInstitutionDetail = { navController.navigate(Routes.educationDetail(it)) },
                                                onBack = { navController.popBackStack() }
                                            )
                                        }

                                        composable(Routes.JOBS) {
                                            JobsPortalScreen(
                                                jobs = bundle.jobs,
                                                selectedCategory = uiState.filters.jobCategory,
                                                onSelectCategory = viewModel::selectJobCategory,
                                                onOpenJobDetail = { navController.navigate(Routes.jobDetail(it)) },
                                                onBack = { navController.popBackStack() }
                                            )
                                        }

                                        composable(Routes.SCHOLARSHIPS) {
                                            ScholarshipsScreen(
                                                scholarships = bundle.scholarships,
                                                onOpenScholarshipDetail = { navController.navigate(Routes.scholarshipDetail(it)) },
                                                onBack = { navController.popBackStack() }
                                            )
                                        }

                                        composable(Routes.BUSINESSES) {
                                            BusinessesDirectoryScreen(
                                                businesses = bundle.businesses,
                                                selectedCategory = uiState.filters.businessCategory,
                                                savedBusinessIds = uiState.savedBusinessIds,
                                                onSelectCategory = viewModel::selectBusinessCategory,
                                                onToggleSaveBusiness = viewModel::toggleSavedBusiness,
                                                onOpenBusinessDetail = { navController.navigate(Routes.businessDetail(it)) },
                                                onBack = { navController.popBackStack() }
                                            )
                                        }

                                        composable(
                                            route = Routes.LOCATION_DETAIL,
                                            arguments = listOf(navArgument("id") { type = NavType.StringType })
                                        ) { entry ->
                                            val id = entry.arguments?.getString("id")
                                            val location = bundle.locations.find { it.id == id }
                                            if (location != null) {
                                                LocationDetailScreen(
                                                    location = location,
                                                    isSaved = location.id in uiState.savedLocationIds,
                                                    onToggleSave = { viewModel.toggleSavedLocation(location.id) },
                                                    onBack = { navController.popBackStack() }
                                                )
                                            }
                                        }

                                        composable(
                                            route = Routes.NEWS_DETAIL,
                                            arguments = listOf(navArgument("id") { type = NavType.StringType })
                                        ) { entry ->
                                            val id = entry.arguments?.getString("id")
                                            val article = bundle.news.find { it.id == id }
                                            if (article != null) {
                                                NewsDetailScreen(
                                                    article = article,
                                                    onBack = { navController.popBackStack() }
                                                )
                                            }
                                        }

                                        composable(
                                            route = Routes.EDUCATION_DETAIL,
                                            arguments = listOf(navArgument("id") { type = NavType.StringType })
                                        ) { entry ->
                                            val id = entry.arguments?.getString("id")
                                            val institution = bundle.institutions.find { it.id == id }
                                            if (institution != null) {
                                                EducationDetailScreen(
                                                    institution = institution,
                                                    onBack = { navController.popBackStack() }
                                                )
                                            }
                                        }

                                        composable(
                                            route = Routes.JOB_DETAIL,
                                            arguments = listOf(navArgument("id") { type = NavType.StringType })
                                        ) { entry ->
                                            val id = entry.arguments?.getString("id")
                                            val job = bundle.jobs.find { it.id == id }
                                            if (job != null) {
                                                JobDetailScreen(
                                                    job = job,
                                                    onBack = { navController.popBackStack() }
                                                )
                                            }
                                        }

                                        composable(
                                            route = Routes.SCHOLARSHIP_DETAIL,
                                            arguments = listOf(navArgument("id") { type = NavType.StringType })
                                        ) { entry ->
                                            val id = entry.arguments?.getString("id")
                                            val scholarship = bundle.scholarships.find { it.id == id }
                                            if (scholarship != null) {
                                                ScholarshipDetailScreen(
                                                    update = scholarship,
                                                    onBack = { navController.popBackStack() }
                                                )
                                            }
                                        }

                                        composable(
                                            route = Routes.BUSINESS_DETAIL,
                                            arguments = listOf(navArgument("id") { type = NavType.StringType })
                                        ) { entry ->
                                            val id = entry.arguments?.getString("id")
                                            val business = bundle.businesses.find { it.id == id }
                                            if (business != null) {
                                                BusinessDetailScreen(
                                                    business = business,
                                                    isSaved = business.id in uiState.savedBusinessIds,
                                                    onToggleSave = { viewModel.toggleSavedBusiness(business.id) },
                                                    onBack = { navController.popBackStack() }
                                                )
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }

            // Branded Splash Overlay on startup (tap to skip cleanly)
            AnimatedVisibility(
                visible = showSplash,
                exit = fadeOut()
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(NavyDeep)
                        .clickable(
                            interactionSource = remember { MutableInteractionSource() },
                            indication = null,
                            onClick = { showSplash = false }
                        )
                        .testTag("branded_splash_overlay"),
                    contentAlignment = Alignment.Center
                ) {
                    Column(
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(12.dp),
                        modifier = Modifier.padding(32.dp)
                    ) {
                        DigitalQuettaEmblem(size = 96.dp)
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = "DIGITAL QUETTA",
                            style = MaterialTheme.typography.headlineMedium,
                            fontWeight = FontWeight.ExtraBold,
                            color = Color.White
                        )
                        Text(
                            text = "QUETTA, CONNECTED.",
                            style = MaterialTheme.typography.labelLarge,
                            color = SaffronAccent
                        )
                        Text(
                            text = "کوئٹہ، منسلک۔",
                            style = MaterialTheme.typography.titleMedium,
                            color = Color.White.copy(alpha = 0.85f)
                        )
                        Spacer(modifier = Modifier.height(12.dp))
                        LinearProgressIndicator(
                            color = MountainBlue,
                            trackColor = Color.White.copy(alpha = 0.16f),
                            modifier = Modifier.width(140.dp)
                        )
                    }
                }
            }
        }
    }
}
