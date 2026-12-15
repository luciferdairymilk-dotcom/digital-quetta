package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.BookmarkBorder
import androidx.compose.material.icons.rounded.CalendarMonth
import androidx.compose.material.icons.rounded.Directions
import androidx.compose.material.icons.rounded.Language
import androidx.compose.material.icons.rounded.LocationOn
import androidx.compose.material.icons.rounded.Phone
import androidx.compose.material.icons.rounded.Schedule
import androidx.compose.material.icons.rounded.School
import androidx.compose.material.icons.rounded.Share
import androidx.compose.material.icons.rounded.VerifiedUser
import androidx.compose.material.icons.rounded.WorkOutline
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.dp
import com.example.data.model.CityUpdate
import com.example.data.model.EducationInstitution
import com.example.data.model.ExploreLocation
import com.example.data.model.JobListing
import com.example.data.model.LocalBusiness
import com.example.data.model.NewsArticle
import com.example.ui.components.CategoryChipBadge
import com.example.ui.components.CityIntents
import com.example.ui.components.DisclaimerBanner
import com.example.ui.components.TrendingBadgePill
import com.example.ui.components.VerificationStatusPill
import com.example.ui.theme.EmeraldSoft
import com.example.ui.theme.EmeraldVerified

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun DetailTopBar(
    title: String,
    onBack: () -> Unit,
    actions: @Composable () -> Unit = {}
) {
    TopAppBar(
        title = { Text(text = title, style = MaterialTheme.typography.titleMedium) },
        navigationIcon = {
            IconButton(
                onClick = onBack,
                modifier = Modifier.testTag("detail_back_button")
            ) {
                Icon(
                    imageVector = Icons.AutoMirrored.Rounded.ArrowBack,
                    contentDescription = "Navigate back"
                )
            }
        },
        actions = { actions() },
        colors = TopAppBarDefaults.topAppBarColors(containerColor = MaterialTheme.colorScheme.surface)
    )
}

@Composable
private fun InfoRowCard(
    icon: ImageVector,
    label: String,
    value: String
) {
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = MaterialTheme.colorScheme.surface,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier.padding(14.dp),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(
                imageVector = icon,
                contentDescription = null,
                tint = MaterialTheme.colorScheme.primary,
                modifier = Modifier.size(20.dp)
            )
            Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                Text(
                    text = label,
                    style = MaterialTheme.typography.labelSmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Text(
                    text = value,
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurface
                )
            }
        }
    }
}

@Composable
fun LocationDetailScreen(
    location: ExploreLocation,
    isSaved: Boolean,
    onToggleSave: () -> Unit,
    onBack: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        DetailTopBar(
            title = "Location Details",
            onBack = onBack,
            actions = {
                IconButton(
                    onClick = {
                        CityIntents.shareText(
                            context,
                            location.name,
                            "${location.description}\n${location.address}\nSource: ${location.sourceUrl}"
                        )
                    }
                ) {
                    Icon(
                        imageVector = Icons.Rounded.Share,
                        contentDescription = "Share location"
                    )
                }
                IconButton(onClick = onToggleSave) {
                    Icon(
                        imageVector = if (isSaved) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                        contentDescription = if (isSaved) "Remove bookmark" else "Save place",
                        tint = MaterialTheme.colorScheme.primary
                    )
                }
            }
        )

        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 840.dp),
            contentPadding = PaddingValues(20.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            item {
                Image(
                    painter = painterResource(id = location.imageRes),
                    contentDescription = location.name,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(220.dp)
                        .clip(RoundedCornerShape(16.dp))
                )
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        CategoryChipBadge(text = location.category.label)
                        VerificationStatusPill(status = location.verificationStatus)
                    }
                    Text(
                        text = location.name,
                        style = MaterialTheme.typography.headlineMedium,
                        color = MaterialTheme.colorScheme.onBackground
                    )
                    Text(
                        text = location.description,
                        style = MaterialTheme.typography.bodyLarge,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    InfoRowCard(Icons.Rounded.LocationOn, "Address", location.address)
                    InfoRowCard(
                        Icons.Rounded.LocationOn,
                        "Area & Coordinates",
                        "${location.area} · ${location.latitude}° N, ${location.longitude}° E"
                    )
                    InfoRowCard(Icons.Rounded.Schedule, "Hours", location.openingHours)
                    InfoRowCard(
                        Icons.Rounded.VerifiedUser,
                        "Verification Source",
                        "${location.sourceName} · Checked ${location.lastCheckedAt}"
                    )
                    if (location.contactNumber != null) {
                        InfoRowCard(Icons.Rounded.Phone, "Contact", location.contactNumber)
                    }
                }
            }

            item {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Button(
                        onClick = {
                            CityIntents.openDirections(
                                context,
                                location.name,
                                location.latitude,
                                location.longitude
                            )
                        },
                        shape = RoundedCornerShape(14.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = MaterialTheme.colorScheme.primary),
                        modifier = Modifier
                            .weight(1f)
                            .height(50.dp)
                    ) {
                        Icon(Icons.Rounded.Directions, contentDescription = null)
                        Spacer(modifier = Modifier.size(8.dp))
                        Text("Directions")
                    }

                    OutlinedButton(
                        onClick = { CityIntents.openUrl(context, location.sourceUrl) },
                        shape = RoundedCornerShape(14.dp),
                        modifier = Modifier.height(50.dp)
                    ) {
                        Icon(Icons.Rounded.Language, contentDescription = null)
                        Spacer(modifier = Modifier.size(6.dp))
                        Text("Source")
                    }

                    if (location.contactNumber != null) {
                        OutlinedButton(
                            onClick = { CityIntents.openDialer(context, location.contactNumber) },
                            shape = RoundedCornerShape(14.dp),
                            modifier = Modifier.height(50.dp)
                        ) {
                            Icon(Icons.Rounded.Phone, contentDescription = null)
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun NewsDetailScreen(
    article: NewsArticle,
    onBack: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        DetailTopBar(
            title = "City News",
            onBack = onBack,
            actions = {
                IconButton(onClick = { CityIntents.shareText(context, article.title, "${article.summary}\n\nSource: ${article.sourceUrl}") }) {
                    Icon(
                        imageVector = Icons.Rounded.Share,
                        contentDescription = "Share news story"
                    )
                }
            }
        )

        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 840.dp),
            contentPadding = PaddingValues(20.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            item {
                Image(
                    painter = painterResource(id = article.imageRes),
                    contentDescription = article.title,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(210.dp)
                        .clip(RoundedCornerShape(16.dp))
                )
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        CategoryChipBadge(text = article.category.label)
                        VerificationStatusPill(status = article.verificationStatus)
                        if (article.isTrending) TrendingBadgePill()
                    }
                    Text(
                        text = article.title,
                        style = MaterialTheme.typography.headlineMedium,
                        color = MaterialTheme.colorScheme.onBackground
                    )
                    Text(
                        text = buildString {
                            append(article.sourceLabel)
                            if (article.publishedDate != null) {
                                append(" · Published ${article.publishedDate}")
                            } else {
                                append(" · Date Unconfirmed")
                            }
                            append(" · Checked ${article.lastCheckedAt}")
                        },
                        style = MaterialTheme.typography.labelMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = MaterialTheme.colorScheme.surface,
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier.padding(16.dp),
                            verticalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            Text(
                                text = article.summary,
                                style = MaterialTheme.typography.titleSmall,
                                color = MaterialTheme.colorScheme.primary
                            )
                            Text(
                                text = article.body,
                                style = MaterialTheme.typography.bodyLarge,
                                color = MaterialTheme.colorScheme.onSurface
                            )
                        }
                    }
                    Button(
                        onClick = { CityIntents.openUrl(context, article.sourceUrl) },
                        shape = RoundedCornerShape(14.dp),
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(50.dp)
                    ) {
                        Icon(Icons.Rounded.Language, contentDescription = null)
                        Spacer(modifier = Modifier.size(8.dp))
                        Text("Open Original Source")
                    }
                }
            }
        }
    }
}

@Composable
fun EducationDetailScreen(
    institution: EducationInstitution,
    onBack: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        DetailTopBar(
            title = "Institution Details",
            onBack = onBack,
            actions = {
                IconButton(
                    onClick = {
                        CityIntents.shareText(
                            context,
                            institution.name,
                            "${institution.admissionsStatus} — ${institution.websiteUrl}"
                        )
                    }
                ) {
                    Icon(Icons.Rounded.Share, contentDescription = "Share institution")
                }
            }
        )

        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 840.dp),
            contentPadding = PaddingValues(20.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            item {
                Image(
                    painter = painterResource(id = institution.imageRes),
                    contentDescription = institution.name,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(200.dp)
                        .clip(RoundedCornerShape(16.dp))
                )
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        CategoryChipBadge(text = institution.category.label)
                        CategoryChipBadge(
                            text = institution.admissionsStatus,
                            containerColor = EmeraldSoft,
                            contentColor = EmeraldVerified
                        )
                        VerificationStatusPill(status = institution.verificationStatus)
                    }
                    Text(
                        text = institution.name,
                        style = MaterialTheme.typography.headlineMedium,
                        color = MaterialTheme.colorScheme.onBackground
                    )
                    Text(
                        text = institution.description,
                        style = MaterialTheme.typography.bodyLarge,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }

            item {
                DisclaimerBanner(
                    title = "Admissions & Notices",
                    message = institution.admissionsAnnouncement
                )
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    InfoRowCard(Icons.Rounded.LocationOn, "Campus Address", institution.address)
                    InfoRowCard(Icons.Rounded.Phone, "Portal / Contact", institution.contactInfo)
                    InfoRowCard(Icons.Rounded.School, "Official Website", institution.websiteUrl)
                    InfoRowCard(
                        Icons.Rounded.VerifiedUser,
                        "Source Verified",
                        "${institution.sourceName} · Checked ${institution.lastCheckedAt}"
                    )
                }
            }

            item {
                Button(
                    onClick = { CityIntents.openUrl(context, institution.websiteUrl) },
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(50.dp)
                ) {
                    Icon(Icons.Rounded.Language, contentDescription = null)
                    Spacer(modifier = Modifier.size(8.dp))
                    Text("Visit Official Institution Portal")
                }
            }
        }
    }
}

@Composable
fun JobDetailScreen(
    job: JobListing,
    onBack: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        DetailTopBar(
            title = "Job & Recruitment Notice",
            onBack = onBack,
            actions = {
                IconButton(
                    onClick = {
                        CityIntents.shareText(
                            context,
                            job.title,
                            "${job.organization} · ${job.qualification}\nApply: ${job.applicationUrl}"
                        )
                    }
                ) {
                    Icon(Icons.Rounded.Share, contentDescription = "Share job notice")
                }
            }
        )

        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 840.dp),
            contentPadding = PaddingValues(20.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            item {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        CategoryChipBadge(text = job.category.label)
                        VerificationStatusPill(status = job.verificationStatus)
                        if (job.isTrending) TrendingBadgePill()
                    }
                    Text(
                        text = job.title,
                        style = MaterialTheme.typography.headlineMedium,
                        color = MaterialTheme.colorScheme.onBackground
                    )
                    Text(
                        text = job.organization,
                        style = MaterialTheme.typography.titleMedium,
                        color = MaterialTheme.colorScheme.primary
                    )
                }
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    InfoRowCard(Icons.Rounded.LocationOn, "Location", job.location)
                    InfoRowCard(Icons.Rounded.WorkOutline, "Qualification", job.qualification)
                    if (job.eligibility != null) {
                        InfoRowCard(Icons.Rounded.VerifiedUser, "Eligibility", job.eligibility)
                    }
                    if (job.ageLimit != null) {
                        InfoRowCard(Icons.Rounded.Schedule, "Age Limit", job.ageLimit)
                    }
                    if (job.applicationProcedure != null) {
                        InfoRowCard(Icons.Rounded.Language, "Application Procedure", job.applicationProcedure)
                    }
                    InfoRowCard(
                        Icons.Rounded.CalendarMonth,
                        "Application Deadline",
                        job.deadline ?: "Date Unconfirmed — check official portal"
                    )
                    InfoRowCard(
                        Icons.Rounded.Language,
                        "Source & Last Checked",
                        "${job.sourceName} · Checked ${job.lastCheckedAt}"
                    )
                }
            }

            item {
                Surface(
                    shape = RoundedCornerShape(16.dp),
                    color = MaterialTheme.colorScheme.surface,
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Text(
                            text = "Official Details",
                            style = MaterialTheme.typography.titleSmall,
                            color = MaterialTheme.colorScheme.onSurface
                        )
                        Text(
                            text = job.description,
                            style = MaterialTheme.typography.bodyLarge,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }

            item {
                Button(
                    onClick = { CityIntents.openUrl(context, job.applicationUrl) },
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(50.dp)
                ) {
                    Icon(Icons.Rounded.Language, contentDescription = null)
                    Spacer(modifier = Modifier.size(8.dp))
                    Text("Open Official Application Portal")
                }
            }
        }
    }
}

@Composable
fun ScholarshipDetailScreen(
    update: CityUpdate,
    onBack: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        DetailTopBar(
            title = "Scholarship & Grant",
            onBack = onBack,
            actions = {
                IconButton(onClick = { CityIntents.shareText(context, update.title, "${update.summary}\n\nPortal: ${update.sourceUrl}") }) {
                    Icon(Icons.Rounded.Share, contentDescription = "Share scholarship")
                }
            }
        )

        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 840.dp),
            contentPadding = PaddingValues(20.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            item {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        CategoryChipBadge(text = update.category)
                        VerificationStatusPill(status = update.verificationStatus)
                        if (update.isTrending) TrendingBadgePill()
                    }
                    Text(
                        text = update.title,
                        style = MaterialTheme.typography.headlineMedium,
                        color = MaterialTheme.colorScheme.onBackground
                    )
                    Text(
                        text = update.organization ?: update.sourceName,
                        style = MaterialTheme.typography.titleMedium,
                        color = MaterialTheme.colorScheme.primary
                    )
                }
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    InfoRowCard(Icons.Rounded.LocationOn, "Coverage / Region", update.location)
                    if (update.qualification != null) {
                        InfoRowCard(Icons.Rounded.School, "Academic Level", update.qualification)
                    }
                    if (update.eligibility != null) {
                        InfoRowCard(Icons.Rounded.VerifiedUser, "Eligibility", update.eligibility)
                    }
                    if (update.applicationProcedure != null) {
                        InfoRowCard(Icons.Rounded.Language, "Application Procedure", update.applicationProcedure)
                    }
                    InfoRowCard(
                        Icons.Rounded.CalendarMonth,
                        "Window / Deadline",
                        update.deadline ?: "Check official portal"
                    )
                    InfoRowCard(
                        Icons.Rounded.Language,
                        "Source & Checked Date",
                        "${update.sourceName} · Checked ${update.lastCheckedAt}"
                    )
                }
            }

            item {
                Surface(
                    shape = RoundedCornerShape(16.dp),
                    color = MaterialTheme.colorScheme.surface,
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Text(
                            text = update.summary,
                            style = MaterialTheme.typography.titleSmall,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Text(
                            text = update.body,
                            style = MaterialTheme.typography.bodyLarge,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }

            item {
                Button(
                    onClick = { CityIntents.openUrl(context, update.sourceUrl) },
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(50.dp)
                ) {
                    Icon(Icons.Rounded.Language, contentDescription = null)
                    Spacer(modifier = Modifier.size(8.dp))
                    Text("Open Official Scholarship Portal")
                }
            }
        }
    }
}

@Composable
fun BusinessDetailScreen(
    business: LocalBusiness,
    isSaved: Boolean,
    onToggleSave: () -> Unit,
    onBack: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        DetailTopBar(
            title = "Business Profile",
            onBack = onBack,
            actions = {
                IconButton(
                    onClick = {
                        CityIntents.shareText(
                            context,
                            business.name,
                            "${business.description}\n${business.address}\n${business.websiteOrSocial}"
                        )
                    }
                ) {
                    Icon(Icons.Rounded.Share, contentDescription = "Share business")
                }
                IconButton(onClick = onToggleSave) {
                    Icon(
                        imageVector = if (isSaved) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                        contentDescription = if (isSaved) "Remove favorite" else "Save business",
                        tint = MaterialTheme.colorScheme.primary
                    )
                }
            }
        )

        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 840.dp),
            contentPadding = PaddingValues(20.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            item {
                Image(
                    painter = painterResource(id = business.imageRes),
                    contentDescription = business.name,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(210.dp)
                        .clip(RoundedCornerShape(16.dp))
                )
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        CategoryChipBadge(text = business.category.label)
                        VerificationStatusPill(status = business.verificationStatus)
                    }
                    Text(
                        text = business.name,
                        style = MaterialTheme.typography.headlineMedium,
                        color = MaterialTheme.colorScheme.onBackground
                    )
                    Text(
                        text = business.description,
                        style = MaterialTheme.typography.bodyLarge,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    InfoRowCard(Icons.Rounded.LocationOn, "Address", business.address)
                    InfoRowCard(Icons.Rounded.Schedule, "Opening Hours", business.openingHours)
                    InfoRowCard(Icons.Rounded.Phone, "Contact Number", business.contactNumber)
                    InfoRowCard(Icons.Rounded.Language, "Website / Listing", business.websiteOrSocial)
                    InfoRowCard(
                        Icons.Rounded.VerifiedUser,
                        "Verification Source",
                        "${business.sourceName} · Checked ${business.lastCheckedAt}"
                    )
                }
            }

            item {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Button(
                        onClick = {
                            CityIntents.openDirections(
                                context,
                                business.name,
                                business.latitude,
                                business.longitude
                            )
                        },
                        shape = RoundedCornerShape(14.dp),
                        modifier = Modifier
                            .weight(1f)
                            .height(50.dp)
                    ) {
                        Icon(Icons.Rounded.Directions, contentDescription = null)
                        Spacer(modifier = Modifier.size(6.dp))
                        Text("Directions")
                    }
                    OutlinedButton(
                        onClick = { CityIntents.openDialer(context, business.contactNumber) },
                        shape = RoundedCornerShape(14.dp),
                        modifier = Modifier
                            .weight(1f)
                            .height(50.dp)
                    ) {
                        Icon(Icons.Rounded.Phone, contentDescription = null)
                        Spacer(modifier = Modifier.size(6.dp))
                        Text("Call")
                    }
                }
            }

            item {
                OutlinedButton(
                    onClick = { CityIntents.openUrl(context, business.sourceUrl) },
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(48.dp)
                ) {
                    Icon(Icons.Rounded.Language, contentDescription = null)
                    Spacer(modifier = Modifier.size(8.dp))
                    Text("Visit Official Website / Source")
                }
            }
        }
    }
}
