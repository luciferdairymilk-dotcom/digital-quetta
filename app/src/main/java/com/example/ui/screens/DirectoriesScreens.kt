package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.BookmarkBorder
import androidx.compose.material.icons.rounded.Directions
import androidx.compose.material.icons.rounded.Language
import androidx.compose.material.icons.rounded.LocalHospital
import androidx.compose.material.icons.rounded.LocationOn
import androidx.compose.material.icons.rounded.Phone
import androidx.compose.material.icons.rounded.Schedule
import androidx.compose.material.icons.rounded.School
import androidx.compose.material.icons.rounded.Storefront
import androidx.compose.material.icons.rounded.WorkOutline
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.data.model.BusinessCategory
import com.example.data.model.EducationCategory
import com.example.data.model.EducationInstitution
import com.example.data.model.EmergencyCategory
import com.example.data.model.EmergencyFacility
import com.example.data.model.JobCategory
import com.example.data.model.JobListing
import com.example.data.model.LocalBusiness
import com.example.data.model.VerificationStatus
import com.example.ui.components.CategoryChipBadge
import com.example.ui.components.CategoryFilterBar
import com.example.ui.components.CityIntents
import com.example.ui.components.DisclaimerBanner
import com.example.ui.components.EmptyDirectoryState
import com.example.ui.components.SearchInputField
import com.example.ui.components.TrendingBadgePill
import com.example.ui.components.VerificationStatusPill
import com.example.ui.theme.CrimsonEmergency
import com.example.ui.theme.CrimsonSoft
import com.example.ui.theme.EmeraldSoft
import com.example.ui.theme.EmeraldVerified
import com.example.ui.theme.NavyDeep
import com.example.ui.theme.PureWhite

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun DirectoryTopBar(
    title: String,
    subtitle: String,
    onBack: () -> Unit
) {
    TopAppBar(
        title = {
            Column {
                Text(text = title, style = MaterialTheme.typography.titleLarge)
                Text(
                    text = subtitle,
                    style = MaterialTheme.typography.labelSmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        },
        navigationIcon = {
            IconButton(
                onClick = onBack,
                modifier = Modifier.testTag("directory_back_button")
            ) {
                Icon(
                    imageVector = Icons.AutoMirrored.Rounded.ArrowBack,
                    contentDescription = "Navigate back"
                )
            }
        },
        colors = TopAppBarDefaults.topAppBarColors(
            containerColor = MaterialTheme.colorScheme.surface
        )
    )
}

@Composable
fun EmergencyDirectoryScreen(
    facilities: List<EmergencyFacility>,
    selectedCategory: EmergencyCategory,
    onSelectCategory: (EmergencyCategory) -> Unit,
    onBack: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val filtered = remember(facilities, selectedCategory) {
        facilities.filter { selectedCategory == EmergencyCategory.ALL || it.category == selectedCategory }
    }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        DirectoryTopBar(
            title = "Emergency & Healthcare",
            subtitle = "MERC 1122, hospitals, trauma care & police 15",
            onBack = onBack
        )

        Surface(color = MaterialTheme.colorScheme.surface, tonalElevation = 1.dp) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .widthIn(max = 840.dp)
                    .padding(bottom = 12.dp)
            ) {
                CategoryFilterBar(
                    items = EmergencyCategory.entries,
                    selectedItem = selectedCategory,
                    labelOf = { it.label },
                    onSelect = onSelectCategory
                )
            }
        }

        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 840.dp),
            contentPadding = PaddingValues(20.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            item {
                DisclaimerBanner(
                    title = "Official Quetta Emergency Helplines",
                    message = "In an immediate life-threatening emergency in Balochistan, dial 1122 (Rescue / MERC) or 15 (Balochistan Police). Always verify hospital extensions via linked official sources.",
                    isUrgent = true
                )
            }

            if (filtered.isEmpty()) {
                item {
                    EmptyDirectoryState(
                        title = "No facilities in this category",
                        message = "Switch to All to review available verified emergency and hospital listings.",
                        icon = Icons.Rounded.LocalHospital,
                        actionLabel = "Show All",
                        onActionClick = { onSelectCategory(EmergencyCategory.ALL) }
                    )
                }
            } else {
                items(filtered, key = { it.id }) { facility ->
                    Surface(
                        shape = RoundedCornerShape(18.dp),
                        color = MaterialTheme.colorScheme.surface,
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier.padding(16.dp),
                            verticalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            Row(
                                horizontalArrangement = Arrangement.spacedBy(8.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                CategoryChipBadge(
                                    text = facility.category.label,
                                    containerColor = CrimsonSoft,
                                    contentColor = CrimsonEmergency
                                )
                                if (facility.is24Hours) {
                                    CategoryChipBadge(
                                        text = "24/7",
                                        containerColor = EmeraldSoft,
                                        contentColor = EmeraldVerified
                                    )
                                }
                                VerificationStatusPill(status = facility.verificationStatus)
                            }

                            Text(
                                text = facility.name,
                                style = MaterialTheme.typography.titleMedium,
                                color = MaterialTheme.colorScheme.onSurface
                            )
                            Text(
                                text = facility.description,
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                            Row(
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                Icon(
                                    imageVector = Icons.Rounded.LocationOn,
                                    contentDescription = null,
                                    tint = MaterialTheme.colorScheme.primary,
                                    modifier = Modifier.size(16.dp)
                                )
                                Text(
                                    text = facility.address,
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                            Text(
                                text = "Source: ${facility.sourceName} · Checked ${facility.lastCheckedAt}",
                                style = MaterialTheme.typography.labelSmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                OutlinedButton(
                                    onClick = { CityIntents.openUrl(context, facility.sourceUrl) },
                                    shape = RoundedCornerShape(12.dp)
                                ) {
                                    Icon(
                                        imageVector = Icons.Rounded.Language,
                                        contentDescription = null,
                                        modifier = Modifier.size(16.dp)
                                    )
                                    Text(
                                        text = "Source",
                                        modifier = Modifier.padding(start = 6.dp),
                                        style = MaterialTheme.typography.labelMedium
                                    )
                                }
                                Button(
                                    onClick = { CityIntents.openDialer(context, facility.phone) },
                                    colors = ButtonDefaults.buttonColors(containerColor = CrimsonEmergency),
                                    shape = RoundedCornerShape(12.dp)
                                ) {
                                    Icon(
                                        imageVector = Icons.Rounded.Phone,
                                        contentDescription = null,
                                        modifier = Modifier.size(16.dp)
                                    )
                                    Text(
                                        text = facility.phone,
                                        modifier = Modifier.padding(start = 6.dp),
                                        style = MaterialTheme.typography.labelMedium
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

@Composable
fun EducationDirectoryScreen(
    institutions: List<EducationInstitution>,
    selectedCategory: EducationCategory,
    onSelectCategory: (EducationCategory) -> Unit,
    onOpenInstitutionDetail: (String) -> Unit,
    onBack: () -> Unit,
    modifier: Modifier = Modifier
) {
    val filtered = remember(institutions, selectedCategory) {
        institutions.filter { selectedCategory == EducationCategory.ALL || it.category == selectedCategory }
    }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        DirectoryTopBar(
            title = "Education Directory",
            subtitle = "BUITEMS, UoB, SBKWU, BUMHS & regional institutes",
            onBack = onBack
        )

        Surface(color = MaterialTheme.colorScheme.surface, tonalElevation = 1.dp) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .widthIn(max = 840.dp)
                    .padding(bottom = 12.dp)
            ) {
                CategoryFilterBar(
                    items = EducationCategory.entries,
                    selectedItem = selectedCategory,
                    labelOf = { it.label },
                    onSelect = onSelectCategory
                )
            }
        }

        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 840.dp),
            contentPadding = PaddingValues(20.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            if (filtered.isEmpty()) {
                item {
                    EmptyDirectoryState(
                        title = "No institutions listed",
                        message = "Switch categories to explore Quetta academic listings.",
                        icon = Icons.Rounded.School,
                        actionLabel = "View All",
                        onActionClick = { onSelectCategory(EducationCategory.ALL) }
                    )
                }
            } else {
                items(filtered, key = { it.id }) { inst ->
                    Card(
                        shape = RoundedCornerShape(20.dp),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(20.dp))
                            .clickable { onOpenInstitutionDetail(inst.id) }
                    ) {
                        Column {
                            Image(
                                painter = painterResource(id = inst.imageRes),
                                contentDescription = inst.name,
                                contentScale = ContentScale.Crop,
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(132.dp)
                            )
                            Column(
                                modifier = Modifier.padding(16.dp),
                                verticalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                Row(
                                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    CategoryChipBadge(text = inst.category.label)
                                    CategoryChipBadge(
                                        text = inst.admissionsStatus,
                                        containerColor = EmeraldSoft,
                                        contentColor = EmeraldVerified
                                    )
                                    VerificationStatusPill(status = inst.verificationStatus)
                                }
                                Text(
                                    text = inst.name,
                                    style = MaterialTheme.typography.titleLarge,
                                    color = MaterialTheme.colorScheme.onSurface
                                )
                                Text(
                                    text = inst.admissionsAnnouncement,
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                                    maxLines = 2,
                                    overflow = TextOverflow.Ellipsis
                                )
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween
                                ) {
                                    Text(
                                        text = inst.address,
                                        style = MaterialTheme.typography.labelMedium,
                                        color = MaterialTheme.colorScheme.primary,
                                        modifier = Modifier.weight(1f),
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis
                                    )
                                    Text(
                                        text = "Checked ${inst.lastCheckedAt}",
                                        style = MaterialTheme.typography.labelSmall,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant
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

@Composable
fun JobsPortalScreen(
    jobs: List<JobListing>,
    selectedCategory: JobCategory,
    onSelectCategory: (JobCategory) -> Unit,
    onOpenJobDetail: (String) -> Unit,
    onBack: () -> Unit,
    modifier: Modifier = Modifier
) {
    var query by remember { mutableStateOf("") }
    var showExpiredArchive by remember { mutableStateOf(false) }
    val expiredCount = remember(jobs) {
        jobs.count { it.verificationStatus == VerificationStatus.EXPIRED }
    }
    val filtered = remember(jobs, selectedCategory, query, showExpiredArchive) {
        jobs.filter { job ->
            val archiveMatch = if (showExpiredArchive) {
                job.verificationStatus == VerificationStatus.EXPIRED
            } else {
                job.verificationStatus != VerificationStatus.EXPIRED
            }
            val matchesCat = selectedCategory == JobCategory.ALL || job.category == selectedCategory
            val q = query.trim().lowercase()
            val matchesQ = q.isEmpty() ||
                job.title.lowercase().contains(q) ||
                job.organization.lowercase().contains(q) ||
                job.qualification.lowercase().contains(q)
            archiveMatch && matchesCat && matchesQ
        }
    }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        DirectoryTopBar(
            title = "Jobs & Careers",
            subtitle = "BPSC, Federal Forces, Education & Quetta vacancies",
            onBack = onBack
        )

        Surface(color = MaterialTheme.colorScheme.surface, tonalElevation = 1.dp) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .widthIn(max = 840.dp)
                    .padding(bottom = 12.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                SearchInputField(
                    query = query,
                    onQueryChange = { query = it },
                    placeholder = "Search job title, BPSC, ASF, or degree…",
                    testTag = "jobs_search_input",
                    modifier = Modifier.padding(horizontal = 20.dp)
                )
                CategoryFilterBar(
                    items = JobCategory.entries,
                    selectedItem = selectedCategory,
                    labelOf = { it.label },
                    onSelect = onSelectCategory
                )
            }
        }

        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 840.dp),
            contentPadding = PaddingValues(20.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            item {
                DisclaimerBanner(
                    title = "Verified Official Portals & Automated Alerts",
                    message = "All vacancies link directly to official portals (BPSC, FPSC, NJP, Join ASF, BUITEMS). Expired listings are archived separately."
                )
            }

            if (expiredCount > 0) {
                item {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        FilterChip(
                            selected = !showExpiredArchive,
                            onClick = { showExpiredArchive = false },
                            label = { Text("Active Opportunities") }
                        )
                        FilterChip(
                            selected = showExpiredArchive,
                            onClick = { showExpiredArchive = true },
                            label = { Text("Expired Archive ($expiredCount)") }
                        )
                    }
                }
            }

            if (filtered.isEmpty()) {
                item {
                    EmptyDirectoryState(
                        title = "No matching vacancies",
                        message = "Try adjusting your search keywords or selecting All job categories.",
                        icon = Icons.Rounded.WorkOutline,
                        actionLabel = "Reset",
                        onActionClick = {
                            query = ""
                            onSelectCategory(JobCategory.ALL)
                        }
                    )
                }
            } else {
                items(filtered, key = { it.id }) { job ->
                    Surface(
                        shape = RoundedCornerShape(18.dp),
                        color = MaterialTheme.colorScheme.surface,
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(18.dp))
                            .clickable { onOpenJobDetail(job.id) }
                    ) {
                        Column(
                            modifier = Modifier.padding(16.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Row(
                                horizontalArrangement = Arrangement.spacedBy(6.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                CategoryChipBadge(text = job.category.label)
                                VerificationStatusPill(status = job.verificationStatus)
                                if (job.isTrending) TrendingBadgePill()
                            }
                            Text(
                                text = job.title,
                                style = MaterialTheme.typography.titleMedium,
                                color = MaterialTheme.colorScheme.onSurface
                            )
                            Text(
                                text = "${job.organization} · ${job.location}",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                            if (job.ageLimit != null) {
                                Text(
                                    text = "Age Limit: ${job.ageLimit}",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = job.qualification,
                                    style = MaterialTheme.typography.labelMedium,
                                    color = MaterialTheme.colorScheme.primary,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                    modifier = Modifier.weight(1f)
                                )
                                Spacer(modifier = Modifier.size(8.dp))
                                Text(
                                    text = job.deadline ?: "Check official portal",
                                    style = MaterialTheme.typography.labelMedium,
                                    color = if (job.deadline != null) CrimsonEmergency else MaterialTheme.colorScheme.onSurfaceVariant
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
fun BusinessesDirectoryScreen(
    businesses: List<LocalBusiness>,
    selectedCategory: BusinessCategory,
    savedBusinessIds: Set<String>,
    onSelectCategory: (BusinessCategory) -> Unit,
    onToggleSaveBusiness: (String) -> Unit,
    onOpenBusinessDetail: (String) -> Unit,
    onBack: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    var query by remember { mutableStateOf("") }
    val filtered = remember(businesses, selectedCategory, query) {
        businesses.filter { biz ->
            val matchesCat = selectedCategory == BusinessCategory.ALL || biz.category == selectedCategory
            val q = query.trim().lowercase()
            val matchesQ = q.isEmpty() ||
                biz.name.lowercase().contains(q) ||
                biz.address.lowercase().contains(q) ||
                biz.category.label.lowercase().contains(q)
            matchesCat && matchesQ
        }
    }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        DirectoryTopBar(
            title = "Local Businesses",
            subtitle = "Quetta hospitality, sajji houses & verified enterprises",
            onBack = onBack
        )

        Surface(color = MaterialTheme.colorScheme.surface, tonalElevation = 1.dp) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .widthIn(max = 840.dp)
                    .padding(bottom = 12.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                SearchInputField(
                    query = query,
                    onQueryChange = { query = it },
                    placeholder = "Search local shops, restaurants, hotels…",
                    testTag = "businesses_search_input",
                    modifier = Modifier.padding(horizontal = 20.dp)
                )
                CategoryFilterBar(
                    items = BusinessCategory.entries,
                    selectedItem = selectedCategory,
                    labelOf = { it.label },
                    onSelect = onSelectCategory
                )
            }
        }

        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 840.dp),
            contentPadding = PaddingValues(20.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            if (filtered.isEmpty()) {
                item {
                    EmptyDirectoryState(
                        title = "No matching businesses",
                        message = "Try another category or clear your filter.",
                        icon = Icons.Rounded.Storefront,
                        actionLabel = "Show All",
                        onActionClick = {
                            query = ""
                            onSelectCategory(BusinessCategory.ALL)
                        }
                    )
                }
            } else {
                items(filtered, key = { it.id }) { biz ->
                    val isSaved = biz.id in savedBusinessIds
                    Card(
                        shape = RoundedCornerShape(20.dp),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(20.dp))
                            .clickable { onOpenBusinessDetail(biz.id) }
                    ) {
                        Column {
                            Box(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(140.dp)
                            ) {
                                Image(
                                    painter = painterResource(id = biz.imageRes),
                                    contentDescription = biz.name,
                                    contentScale = ContentScale.Crop,
                                    modifier = Modifier.fillMaxSize()
                                )
                                IconButton(
                                    onClick = { onToggleSaveBusiness(biz.id) },
                                    modifier = Modifier
                                        .align(Alignment.TopEnd)
                                        .padding(8.dp)
                                        .size(38.dp)
                                        .clip(CircleShape)
                                        .background(NavyDeep.copy(alpha = 0.7f))
                                ) {
                                    Icon(
                                        imageVector = if (isSaved) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                                        contentDescription = if (isSaved) "Remove favorite" else "Favorite business",
                                        tint = PureWhite
                                    )
                                }
                            }
                            Column(
                                modifier = Modifier.padding(16.dp),
                                verticalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                Row(
                                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    CategoryChipBadge(text = biz.category.label)
                                    VerificationStatusPill(status = biz.verificationStatus)
                                }
                                Text(
                                    text = biz.name,
                                    style = MaterialTheme.typography.titleMedium,
                                    color = MaterialTheme.colorScheme.onSurface
                                )
                                Text(
                                    text = biz.description,
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                                    maxLines = 2,
                                    overflow = TextOverflow.Ellipsis
                                )
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Row(
                                        verticalAlignment = Alignment.CenterVertically,
                                        horizontalArrangement = Arrangement.spacedBy(5.dp),
                                        modifier = Modifier.weight(1f)
                                    ) {
                                        Icon(
                                            imageVector = Icons.Rounded.Schedule,
                                            contentDescription = null,
                                            tint = MaterialTheme.colorScheme.onSurfaceVariant,
                                            modifier = Modifier.size(15.dp)
                                        )
                                        Text(
                                            text = "${biz.openingHours} · Checked ${biz.lastCheckedAt}",
                                            style = MaterialTheme.typography.labelMedium,
                                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                                            maxLines = 1,
                                            overflow = TextOverflow.Ellipsis
                                        )
                                    }
                                    OutlinedButton(
                                        onClick = {
                                            CityIntents.openDirections(
                                                context,
                                                biz.name,
                                                biz.latitude,
                                                biz.longitude
                                            )
                                        },
                                        shape = RoundedCornerShape(12.dp)
                                    ) {
                                        Icon(
                                            imageVector = Icons.Rounded.Directions,
                                            contentDescription = null,
                                            modifier = Modifier.size(16.dp)
                                        )
                                        Text(
                                            text = "Map",
                                            modifier = Modifier.padding(start = 5.dp),
                                            style = MaterialTheme.typography.labelMedium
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
}
