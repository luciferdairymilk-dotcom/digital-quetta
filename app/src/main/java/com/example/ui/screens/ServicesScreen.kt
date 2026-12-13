package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.rounded.CardMembership
import androidx.compose.material.icons.rounded.LocalHospital
import androidx.compose.material.icons.rounded.School
import androidx.compose.material.icons.rounded.Storefront
import androidx.compose.material.icons.rounded.WorkOutline
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import com.example.data.remote.CityDirectoryBundle
import com.example.ui.components.DisclaimerBanner
import com.example.ui.theme.CrimsonEmergency
import com.example.ui.theme.CrimsonSoft
import com.example.ui.theme.EmeraldSoft
import com.example.ui.theme.EmeraldVerified
import com.example.ui.theme.IceBlueSurface
import com.example.ui.theme.NavyDeep
import com.example.ui.theme.SaffronAccent
import com.example.ui.theme.SaffronSoft

@Composable
fun ServicesHubScreen(
    bundle: CityDirectoryBundle,
    onOpenEmergency: () -> Unit,
    onOpenEducation: () -> Unit,
    onOpenJobs: () -> Unit,
    onOpenScholarships: () -> Unit,
    onOpenBusinesses: () -> Unit,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Surface(color = MaterialTheme.colorScheme.surface, tonalElevation = 1.dp) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .widthIn(max = 840.dp)
                    .padding(horizontal = 20.dp, vertical = 16.dp)
            ) {
                Text(
                    text = "City Services & Directories",
                    style = MaterialTheme.typography.headlineMedium,
                    color = MaterialTheme.colorScheme.onSurface
                )
                Text(
                    text = "Healthcare, Education, Scholarships, Careers & Local Enterprise",
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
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
                ServicePortalCard(
                    title = "Emergency & Healthcare",
                    subtitle = "MERC 1122, Sandeman Hospital, BMCH, Trauma Center & Police 15",
                    countLabel = "${bundle.emergencyFacilities.size} verified listings",
                    icon = Icons.Rounded.LocalHospital,
                    iconBg = CrimsonSoft,
                    iconTint = CrimsonEmergency,
                    testTag = "services_emergency_card",
                    onClick = onOpenEmergency
                )
            }

            item {
                ServicePortalCard(
                    title = "Education Directory",
                    subtitle = "BUITEMS, University of Balochistan, SBKWU & BUMHS admissions portals",
                    countLabel = "${bundle.institutions.size} universities",
                    icon = Icons.Rounded.School,
                    iconBg = IceBlueSurface,
                    iconTint = NavyDeep,
                    testTag = "services_education_card",
                    onClick = onOpenEducation
                )
            }

            item {
                ServicePortalCard(
                    title = "Scholarships & Grants",
                    subtitle = "Balochistan Education Endowment Fund (BEEF) & HEC portals",
                    countLabel = "${bundle.scholarships.size} official portals",
                    icon = Icons.Rounded.CardMembership,
                    iconBg = Color(0xFFCCFBF1),
                    iconTint = Color(0xFF0F766E),
                    testTag = "services_scholarships_card",
                    onClick = onOpenScholarships
                )
            }

            item {
                ServicePortalCard(
                    title = "Jobs & Careers Portal",
                    subtitle = "BPSC, Join ASF, departmental boards & provincial vacancies",
                    countLabel = "${bundle.jobs.size} official listings",
                    icon = Icons.Rounded.WorkOutline,
                    iconBg = SaffronSoft,
                    iconTint = SaffronAccent,
                    testTag = "services_jobs_card",
                    onClick = onOpenJobs
                )
            }

            item {
                ServicePortalCard(
                    title = "Local Businesses",
                    subtitle = "Quetta hospitality, Balochi sajji houses & verified city enterprise",
                    countLabel = "${bundle.businesses.size} listed places",
                    icon = Icons.Rounded.Storefront,
                    iconBg = EmeraldSoft,
                    iconTint = EmeraldVerified,
                    testTag = "services_businesses_card",
                    onClick = onOpenBusinesses
                )
            }

            item {
                DisclaimerBanner(
                    title = "Shared Sync Status: ${bundle.dataSourceMode}",
                    message = "All directories carry source attribution and verification status. Last synced: ${bundle.lastSyncedAt}."
                )
            }
        }
    }
}

@Composable
private fun ServicePortalCard(
    title: String,
    subtitle: String,
    countLabel: String,
    icon: ImageVector,
    iconBg: Color,
    iconTint: Color,
    testTag: String,
    onClick: () -> Unit
) {
    Surface(
        shape = RoundedCornerShape(20.dp),
        color = MaterialTheme.colorScheme.surface,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        modifier = Modifier
            .fillMaxWidth()
            .testTag(testTag)
            .clip(RoundedCornerShape(20.dp))
            .clickable(onClick = onClick)
    ) {
        Row(
            modifier = Modifier.padding(18.dp),
            horizontalArrangement = Arrangement.spacedBy(16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(54.dp)
                    .clip(RoundedCornerShape(16.dp))
                    .background(iconBg),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = icon,
                    contentDescription = title,
                    tint = iconTint,
                    modifier = Modifier.size(28.dp)
                )
            }

            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Text(
                    text = title,
                    style = MaterialTheme.typography.titleMedium,
                    color = MaterialTheme.colorScheme.onSurface
                )
                Text(
                    text = subtitle,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Text(
                    text = countLabel,
                    style = MaterialTheme.typography.labelMedium,
                    color = iconTint
                )
            }

            Icon(
                imageVector = Icons.AutoMirrored.Rounded.ArrowForward,
                contentDescription = "Open $title",
                tint = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
    }
}
