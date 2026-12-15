package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.basicMarquee
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.rounded.Apartment
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.BookmarkBorder
import androidx.compose.material.icons.rounded.CardMembership
import androidx.compose.material.icons.rounded.Explore
import androidx.compose.material.icons.rounded.LocalHospital
import androidx.compose.material.icons.rounded.LocationOn
import androidx.compose.material.icons.rounded.Newspaper
import androidx.compose.material.icons.rounded.Phone
import androidx.compose.material.icons.rounded.School
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.Storefront
import androidx.compose.material.icons.rounded.WorkOutline
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.minimumInteractiveComponentSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.R
import com.example.data.model.CityQuickFact
import com.example.data.model.CityUpdate
import com.example.data.model.EducationInstitution
import com.example.data.model.EmergencyFacility
import com.example.data.model.ExploreLocation
import com.example.data.model.JobListing
import com.example.data.model.LocalBusiness
import com.example.data.model.NewsArticle
import com.example.data.model.UpdateKind
import com.example.data.model.VerificationStatus
import com.example.data.remote.CityDirectoryBundle
import com.example.ui.components.CategoryChipBadge
import com.example.ui.components.DigitalQuettaHeader
import com.example.ui.components.LatestBadgePill
import com.example.ui.components.SectionHeader
import com.example.ui.components.TrendingBadgePill
import com.example.ui.components.VerificationStatusPill
import com.example.ui.theme.CrimsonEmergency
import com.example.ui.theme.CrimsonSoft
import com.example.ui.theme.EmeraldSoft
import com.example.ui.theme.EmeraldVerified
import com.example.ui.theme.IceBlueSurface
import com.example.ui.theme.NavyDeep
import com.example.ui.theme.PureWhite
import com.example.ui.theme.SaffronAccent

private data class QuickShortcut(
    val title: String,
    val subtitle: String,
    val icon: ImageVector,
    val accentColor: Color,
    val testTag: String,
    val onClick: () -> Unit
)

@Composable
fun HomeScreen(
    bundle: CityDirectoryBundle,
    savedLocationIds: Set<String>,
    isRefreshing: Boolean,
    onRefreshClick: () -> Unit,
    onToggleSaveLocation: (String) -> Unit,
    onOpenSearch: () -> Unit,
    onOpenExplore: () -> Unit,
    onOpenNews: () -> Unit,
    onOpenEmergency: () -> Unit,
    onOpenEducation: () -> Unit,
    onOpenJobs: () -> Unit,
    onOpenScholarships: () -> Unit,
    onOpenBusinesses: () -> Unit,
    onOpenLocationDetail: (String) -> Unit,
    onOpenNewsDetail: (String) -> Unit,
    onOpenEducationDetail: (String) -> Unit,
    onOpenJobDetail: (String) -> Unit,
    onOpenScholarshipDetail: (String) -> Unit,
    onOpenBusinessDetail: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val shortcuts = listOf(
        QuickShortcut("Explore", "Places & parks", Icons.Rounded.Explore, NavyDeep, "shortcut_explore", onOpenExplore),
        QuickShortcut("Emergency", "1122 & hospitals", Icons.Rounded.LocalHospital, CrimsonEmergency, "shortcut_emergency", onOpenEmergency),
        QuickShortcut("Education", "BUITEMS & UoB", Icons.Rounded.School, Color(0xFF1E6091), "shortcut_education", onOpenEducation),
        QuickShortcut("Jobs", "BPSC & portals", Icons.Rounded.WorkOutline, SaffronAccent, "shortcut_jobs", onOpenJobs),
        QuickShortcut("Scholarships", "BEEF & HEC", Icons.Rounded.CardMembership, Color(0xFF0F766E), "shortcut_scholarships", onOpenScholarships),
        QuickShortcut("Businesses", "Local spots", Icons.Rounded.Storefront, EmeraldVerified, "shortcut_businesses", onOpenBusinesses)
    )

    val activeUpdates = remember(bundle.updates) {
        bundle.updates.filter { it.verificationStatus != VerificationStatus.EXPIRED }
    }
    val breakingUpdates = remember(activeUpdates) {
        val flagged = activeUpdates.filter { it.isBreaking || it.isTrending }
        (if (flagged.isNotEmpty()) flagged else activeUpdates).take(6)
    }
    val activeJobs = remember(bundle.jobs) {
        bundle.jobs.filter { it.verificationStatus != VerificationStatus.EXPIRED }
    }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        DigitalQuettaHeader(
            syncStatusLabel = "${bundle.dataSourceMode} · ${bundle.lastSyncedAt}",
            isRefreshing = isRefreshing,
            onRefreshClick = onRefreshClick,
            onSearchClick = onOpenSearch
        )

        if (breakingUpdates.isNotEmpty()) {
            BreakingNewsTickerBanner(
                breakingUpdates = breakingUpdates,
                onHeadlineClick = { upd ->
                    when (upd.kind) {
                        UpdateKind.JOB -> onOpenJobDetail(upd.id)
                        UpdateKind.SCHOLARSHIP -> onOpenScholarshipDetail(upd.id)
                        UpdateKind.EDUCATION -> onOpenEducation()
                        UpdateKind.NEWS, UpdateKind.ANNOUNCEMENT -> onOpenNewsDetail(upd.id)
                    }
                }
            )
        }

        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 840.dp),
            contentPadding = PaddingValues(bottom = 28.dp),
            verticalArrangement = Arrangement.spacedBy(24.dp)
        ) {
            item {
                HeroSection(onSearchClick = onOpenSearch)
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    SectionHeader(
                        title = "Quick Access",
                        subtitle = "Essential Quetta & Balochistan portals"
                    )
                    QuickShortcutGrid(shortcuts = shortcuts)
                }
            }

            if (activeUpdates.isNotEmpty()) {
                item {
                    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                        SectionHeader(
                            title = "Latest City Updates",
                            subtitle = "Synced across Web, Android & AI feeds",
                            actionLabel = "All News",
                            actionTestTag = "home_updates_see_all",
                            onActionClick = onOpenNews
                        )
                        Column(
                            modifier = Modifier.padding(horizontal = 20.dp),
                            verticalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            activeUpdates.take(4).forEach { upd ->
                                HomeUnifiedUpdateRow(
                                    update = upd,
                                    onClick = {
                                        when (upd.kind) {
                                            UpdateKind.JOB -> onOpenJobDetail(upd.id)
                                            UpdateKind.SCHOLARSHIP -> onOpenScholarshipDetail(upd.id)
                                            UpdateKind.EDUCATION -> onOpenEducation()
                                            UpdateKind.NEWS, UpdateKind.ANNOUNCEMENT -> onOpenNewsDetail(upd.id)
                                        }
                                    }
                                )
                            }
                        }
                    }
                }
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    SectionHeader(
                        title = "Explore Quetta",
                        subtitle = "Lakes, national parks, bazaars & landmarks",
                        actionLabel = "See All",
                        actionTestTag = "home_explore_see_all",
                        onActionClick = onOpenExplore
                    )
                    LazyRow(
                        contentPadding = PaddingValues(horizontal = 20.dp),
                        horizontalArrangement = Arrangement.spacedBy(14.dp)
                    ) {
                        items(bundle.locations.take(5), key = { it.id }) { location ->
                            ExploreHighlightCard(
                                location = location,
                                isSaved = location.id in savedLocationIds,
                                onToggleSave = { onToggleSaveLocation(location.id) },
                                onClick = { onOpenLocationDetail(location.id) }
                            )
                        }
                    }
                }
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    SectionHeader(
                        title = "Emergency & Healthcare",
                        subtitle = "Official 1122 rescue, hospitals & police 15",
                        actionLabel = "Directory",
                        actionTestTag = "home_emergency_see_all",
                        onActionClick = onOpenEmergency
                    )
                    Column(
                        modifier = Modifier.padding(horizontal = 20.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        bundle.emergencyFacilities.take(3).forEach { facility ->
                            HomeEmergencyRow(
                                facility = facility,
                                onClick = onOpenEmergency
                            )
                        }
                    }
                }
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    SectionHeader(
                        title = "Education & Scholarships",
                        subtitle = "Universities, BEEF & HEC grant portals",
                        actionLabel = "Scholarships",
                        actionTestTag = "home_scholarships_see_all",
                        onActionClick = onOpenScholarships
                    )
                    LazyRow(
                        contentPadding = PaddingValues(horizontal = 20.dp),
                        horizontalArrangement = Arrangement.spacedBy(14.dp)
                    ) {
                        items(bundle.institutions.take(4), key = { it.id }) { institution ->
                            HomeEducationCard(
                                institution = institution,
                                onClick = { onOpenEducationDetail(institution.id) }
                            )
                        }
                    }
                }
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    SectionHeader(
                        title = "Jobs & Recruitment Portals",
                        subtitle = "BPSC, Federal Forces & Balochistan boards",
                        actionLabel = "Job Portal",
                        actionTestTag = "home_jobs_see_all",
                        onActionClick = onOpenJobs
                    )
                    Column(
                        modifier = Modifier.padding(horizontal = 20.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        activeJobs.take(3).forEach { job ->
                            HomeJobRow(
                                job = job,
                                onClick = { onOpenJobDetail(job.id) }
                            )
                        }
                    }
                }
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    SectionHeader(
                        title = "Featured Local Businesses",
                        subtitle = "Hotels & iconic Quetta dining",
                        actionLabel = "Browse",
                        actionTestTag = "home_businesses_see_all",
                        onActionClick = onOpenBusinesses
                    )
                    LazyRow(
                        contentPadding = PaddingValues(horizontal = 20.dp),
                        horizontalArrangement = Arrangement.spacedBy(14.dp)
                    ) {
                        items(bundle.businesses.take(4), key = { it.id }) { business ->
                            HomeBusinessCard(
                                business = business,
                                onClick = { onOpenBusinessDetail(business.id) }
                            )
                        }
                    }
                }
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    SectionHeader(
                        title = "Quetta at a Glance",
                        subtitle = "Geographic & civic context"
                    )
                    CityFactsGrid(facts = bundle.cityFacts)
                }
            }

            item {
                HomePlatformFooter(
                    dataSourceMode = bundle.dataSourceMode,
                    lastSyncedAt = bundle.lastSyncedAt
                )
            }
        }
    }
}

@Composable
private fun HeroSection(onSearchClick: () -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 20.dp, vertical = 12.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(220.dp)
                .clip(RoundedCornerShape(16.dp))
        ) {
            Image(
                painter = painterResource(id = R.drawable.img_quetta_hero_1797176511643),
                contentDescription = "Quetta valley framed by Chiltan and Zarghoon mountains at golden hour",
                contentScale = ContentScale.Crop,
                modifier = Modifier.fillMaxSize()
            )
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(
                        Brush.verticalGradient(
                            colors = listOf(
                                NavyDeep.copy(alpha = 0.18f),
                                NavyDeep.copy(alpha = 0.88f)
                            )
                        )
                    )
            )
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(20.dp),
                verticalArrangement = Arrangement.SpaceBetween
            ) {
                Surface(
                    shape = RoundedCornerShape(20.dp),
                    color = PureWhite.copy(alpha = 0.18f),
                    border = BorderStroke(1.dp, PureWhite.copy(alpha = 0.3f))
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(5.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.LocationOn,
                            contentDescription = null,
                            tint = PureWhite,
                            modifier = Modifier.size(14.dp)
                        )
                        Text(
                            text = "Quetta, Balochistan, Pakistan",
                            style = MaterialTheme.typography.labelMedium,
                            color = PureWhite
                        )
                    }
                }

                Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                    Text(
                        text = "Quetta, Connected.",
                        style = MaterialTheme.typography.headlineMedium,
                        color = PureWhite
                    )
                    Text(
                        text = "Your City. One Digital Platform. Verified civic updates, jobs, scholarships, healthcare & local life.",
                        style = MaterialTheme.typography.bodySmall,
                        color = PureWhite.copy(alpha = 0.9f),
                        maxLines = 2,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }
        }

        Surface(
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surface,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
            tonalElevation = 1.dp,
            modifier = Modifier
                .fillMaxWidth()
                .minimumInteractiveComponentSize()
                .testTag("home_search_bar")
                .clip(RoundedCornerShape(16.dp))
                .clickable(onClick = onSearchClick)
        ) {
            Row(
                modifier = Modifier.padding(horizontal = 16.dp, vertical = 14.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Icon(
                    imageVector = Icons.Rounded.Search,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.primary
                )
                Text(
                    text = "Search BPSC, BEEF, hospitals, places, news…",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.weight(1f),
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Surface(
                    shape = RoundedCornerShape(8.dp),
                    color = MaterialTheme.colorScheme.primaryContainer
                ) {
                    Text(
                        text = "Global",
                        style = MaterialTheme.typography.labelSmall,
                        color = MaterialTheme.colorScheme.primary,
                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
                    )
                }
            }
        }
    }
}

@Composable
private fun QuickShortcutGrid(shortcuts: List<QuickShortcut>) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 20.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        shortcuts.chunked(3).forEach { rowItems ->
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                rowItems.forEach { item ->
                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = MaterialTheme.colorScheme.surface,
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                        modifier = Modifier
                            .weight(1f)
                            .minimumInteractiveComponentSize()
                            .testTag(item.testTag)
                            .clip(RoundedCornerShape(16.dp))
                            .clickable(onClick = item.onClick)
                    ) {
                        Column(
                            modifier = Modifier.padding(12.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(36.dp)
                                    .clip(RoundedCornerShape(10.dp))
                                    .background(item.accentColor.copy(alpha = 0.12f)),
                                contentAlignment = Alignment.Center
                            ) {
                                Icon(
                                    imageVector = item.icon,
                                    contentDescription = item.title,
                                    tint = item.accentColor,
                                    modifier = Modifier.size(20.dp)
                                )
                            }
                            Column {
                                Text(
                                    text = item.title,
                                    style = MaterialTheme.typography.titleSmall,
                                    color = MaterialTheme.colorScheme.onSurface,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                                Text(
                                    text = item.subtitle,
                                    style = MaterialTheme.typography.labelSmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun HomeUnifiedUpdateRow(
    update: CityUpdate,
    onClick: () -> Unit
) {
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = MaterialTheme.colorScheme.surface,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .clickable(onClick = onClick)
    ) {
        Row(
            modifier = Modifier.padding(12.dp),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Image(
                painter = painterResource(id = update.imageRes),
                contentDescription = update.title,
                contentScale = ContentScale.Crop,
                modifier = Modifier
                    .size(72.dp)
                    .clip(RoundedCornerShape(10.dp))
            )
            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(5.dp)
            ) {
                Row(
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    CategoryChipBadge(text = update.kind.label)
                    VerificationStatusPill(status = update.verificationStatus)
                    if (update.isTrending) TrendingBadgePill() else LatestBadgePill()
                    if (update.createdByAi) {
                        Icon(
                            imageVector = Icons.Rounded.AutoAwesome,
                            contentDescription = "Automated AI summary",
                            tint = MaterialTheme.colorScheme.primary,
                            modifier = Modifier.size(16.dp)
                        )
                    }
                }
                Text(
                    text = update.title,
                    style = MaterialTheme.typography.titleSmall,
                    color = MaterialTheme.colorScheme.onSurface,
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = "${update.sourceName} · Checked ${update.lastCheckedAt}",
                    style = MaterialTheme.typography.labelSmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}

@Composable
private fun ExploreHighlightCard(
    location: ExploreLocation,
    isSaved: Boolean,
    onToggleSave: () -> Unit,
    onClick: () -> Unit
) {
    Card(
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        modifier = Modifier
            .width(248.dp)
            .clip(RoundedCornerShape(16.dp))
            .clickable(onClick = onClick)
    ) {
        Column {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(132.dp)
            ) {
                Image(
                    painter = painterResource(id = location.imageRes),
                    contentDescription = location.name,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier.fillMaxSize()
                )
                IconButton(
                    onClick = onToggleSave,
                    modifier = Modifier
                        .align(Alignment.TopEnd)
                        .padding(6.dp)
                        .size(38.dp)
                        .clip(CircleShape)
                        .background(NavyDeep.copy(alpha = 0.65f))
                ) {
                    Icon(
                        imageVector = if (isSaved) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                        contentDescription = if (isSaved) "Remove saved place" else "Save place",
                        tint = PureWhite,
                        modifier = Modifier.size(18.dp)
                    )
                }
            }
            Column(
                modifier = Modifier.padding(14.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                CategoryChipBadge(text = location.category.label)
                Text(
                    text = location.name,
                    style = MaterialTheme.typography.titleMedium,
                    color = MaterialTheme.colorScheme.onSurface,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = location.area,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }
        }
    }
}

@Composable
private fun HomeEmergencyRow(
    facility: EmergencyFacility,
    onClick: () -> Unit
) {
    Surface(
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.surface,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .clickable(onClick = onClick)
    ) {
        Row(
            modifier = Modifier.padding(14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(44.dp)
                    .clip(RoundedCornerShape(12.dp))
                    .background(CrimsonSoft),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = Icons.Rounded.LocalHospital,
                    contentDescription = null,
                    tint = CrimsonEmergency
                )
            }
            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                Row(
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = facility.name,
                        style = MaterialTheme.typography.titleSmall,
                        color = MaterialTheme.colorScheme.onSurface,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f, fill = false)
                    )
                    VerificationStatusPill(status = facility.verificationStatus)
                }
                Text(
                    text = "${facility.category.label} · ${facility.availability}",
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    Icon(
                        imageVector = Icons.Rounded.Phone,
                        contentDescription = null,
                        tint = CrimsonEmergency,
                        modifier = Modifier.size(13.dp)
                    )
                    Text(
                        text = facility.phone,
                        style = MaterialTheme.typography.labelMedium,
                        color = CrimsonEmergency
                    )
                }
            }
        }
    }
}

@Composable
private fun HomeEducationCard(
    institution: EducationInstitution,
    onClick: () -> Unit
) {
    Card(
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        modifier = Modifier
            .width(240.dp)
            .clip(RoundedCornerShape(16.dp))
            .clickable(onClick = onClick)
    ) {
        Column(
            modifier = Modifier.padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Row(
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier.fillMaxWidth()
            ) {
                CategoryChipBadge(text = institution.category.label)
                VerificationStatusPill(status = institution.verificationStatus)
            }
            Text(
                text = institution.name,
                style = MaterialTheme.typography.titleMedium,
                color = MaterialTheme.colorScheme.onSurface,
                maxLines = 2,
                overflow = TextOverflow.Ellipsis
            )
            Surface(
                shape = RoundedCornerShape(8.dp),
                color = EmeraldSoft
            ) {
                Text(
                    text = institution.admissionsStatus,
                    style = MaterialTheme.typography.labelSmall,
                    color = EmeraldVerified,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
                )
            }
        }
    }
}

@Composable
private fun HomeJobRow(
    job: JobListing,
    onClick: () -> Unit
) {
    Surface(
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.surface,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .clickable(onClick = onClick)
    ) {
        Row(
            modifier = Modifier.padding(14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(42.dp)
                    .clip(RoundedCornerShape(12.dp))
                    .background(IceBlueSurface),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = Icons.Rounded.WorkOutline,
                    contentDescription = null,
                    tint = NavyDeep
                )
            }
            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                Text(
                    text = job.title,
                    style = MaterialTheme.typography.titleSmall,
                    color = MaterialTheme.colorScheme.onSurface,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = "${job.organization} · ${job.deadline ?: "Check official portal"}",
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }
            Icon(
                imageVector = Icons.AutoMirrored.Rounded.ArrowForward,
                contentDescription = "Open job details",
                tint = MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier.size(18.dp)
            )
        }
    }
}

@Composable
private fun HomeBusinessCard(
    business: LocalBusiness,
    onClick: () -> Unit
) {
    Card(
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        modifier = Modifier
            .width(236.dp)
            .clip(RoundedCornerShape(16.dp))
            .clickable(onClick = onClick)
    ) {
        Column {
            Image(
                painter = painterResource(id = business.imageRes),
                contentDescription = business.name,
                contentScale = ContentScale.Crop,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(104.dp)
            )
            Column(
                modifier = Modifier.padding(14.dp),
                verticalArrangement = Arrangement.spacedBy(5.dp)
            ) {
                CategoryChipBadge(text = business.category.label)
                Text(
                    text = business.name,
                    style = MaterialTheme.typography.titleSmall,
                    color = MaterialTheme.colorScheme.onSurface,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = business.openingHours,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }
        }
    }
}

@Composable
private fun CityFactsGrid(facts: List<CityQuickFact>) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 20.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        facts.chunked(2).forEach { rowFacts ->
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                rowFacts.forEach { fact ->
                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = MaterialTheme.colorScheme.surface,
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                        modifier = Modifier.weight(1f)
                    ) {
                        Column(
                            modifier = Modifier.padding(14.dp),
                            verticalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            Text(
                                text = fact.title.uppercase(),
                                style = MaterialTheme.typography.labelSmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                            Text(
                                text = fact.value,
                                style = MaterialTheme.typography.titleLarge,
                                fontWeight = FontWeight.Bold,
                                color = MaterialTheme.colorScheme.primary
                            )
                            Text(
                                text = fact.subtitle,
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                                maxLines = 2,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun HomePlatformFooter(
    dataSourceMode: String,
    lastSyncedAt: String
) {
    Surface(
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.55f),
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 20.dp)
    ) {
        Row(
            modifier = Modifier.padding(16.dp),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(
                imageVector = Icons.Rounded.Apartment,
                contentDescription = null,
                tint = MaterialTheme.colorScheme.primary
            )
            Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                Text(
                    text = "Harsh Sanam — Founder & Creator of Digital Quetta",
                    style = MaterialTheme.typography.titleSmall,
                    color = MaterialTheme.colorScheme.onPrimaryContainer
                )
                Text(
                    text = "Building a Connected Digital Future for Quetta. Source mode: $dataSourceMode (Last synced: $lastSyncedAt).",
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onPrimaryContainer.copy(alpha = 0.85f)
                )
            }
        }
    }
}

@Composable
private fun BreakingNewsTickerBanner(
    breakingUpdates: List<CityUpdate>,
    onHeadlineClick: (CityUpdate) -> Unit
) {
    val lead = breakingUpdates.first()
    val marqueeLine = remember(breakingUpdates) {
        breakingUpdates.joinToString(separator = "   •   ") { item ->
            "${item.category.uppercase()}: ${item.title} (${item.sourceName})"
        }
    }
    Surface(
        color = NavyDeep,
        modifier = Modifier
            .fillMaxWidth()
            .testTag("home_breaking_ticker")
            .clickable { onHeadlineClick(lead) }
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .widthIn(max = 840.dp)
                .padding(horizontal = 16.dp, vertical = 9.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Surface(
                shape = RoundedCornerShape(999.dp),
                color = CrimsonEmergency
            ) {
                Text(
                    text = "BREAKING",
                    style = MaterialTheme.typography.labelSmall,
                    fontWeight = FontWeight.ExtraBold,
                    color = PureWhite,
                    modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
                )
            }
            Text(
                text = marqueeLine,
                style = MaterialTheme.typography.bodySmall,
                color = PureWhite,
                maxLines = 1,
                modifier = Modifier
                    .weight(1f)
                    .basicMarquee(iterations = Int.MAX_VALUE)
            )
            Icon(
                imageVector = Icons.AutoMirrored.Rounded.ArrowForward,
                contentDescription = "Open breaking bulletin",
                tint = Color(0xFFFDE68A),
                modifier = Modifier.size(16.dp)
            )
        }
    }
}
