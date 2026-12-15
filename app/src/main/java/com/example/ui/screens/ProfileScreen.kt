package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.Chat
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.CloudSync
import androidx.compose.material.icons.rounded.Notifications
import androidx.compose.material.icons.rounded.PersonOutline
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material.icons.rounded.Storefront
import androidx.compose.material.icons.rounded.SystemUpdate
import androidx.compose.material.icons.rounded.Translate
import androidx.compose.material.icons.rounded.UploadFile
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import com.example.BuildConfig
import com.example.data.model.ExploreLocation
import com.example.data.model.LocalBusiness
import com.example.data.remote.AppReleaseChecker
import com.example.data.remote.AppUpdateCheckState
import com.example.ui.components.CategoryChipBadge
import com.example.ui.components.CityIntents
import com.example.ui.components.DigitalQuettaEmblem
import com.example.ui.components.EmptyDirectoryState
import com.example.ui.theme.EmeraldSoft
import com.example.ui.theme.EmeraldVerified
import com.example.ui.theme.IceBlueSurface
import com.example.ui.theme.NavyDeep
import com.example.ui.theme.SaffronAccent
import com.example.ui.theme.SaffronSoft

private const val FOUNDER_WHATSAPP_URL = "https://wa.me/923161034858"

@Composable
fun ProfileScreen(
    savedLocations: List<ExploreLocation>,
    savedBusinesses: List<LocalBusiness>,
    dataSourceMode: String,
    lastSyncedAt: String,
    isUrdu: Boolean,
    updateState: AppUpdateCheckState,
    onSelectLanguage: (String) -> Unit,
    onCheckForUpdate: () -> Unit,
    onOpenLocationDetail: (String) -> Unit,
    onOpenBusinessDetail: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Surface(color = MaterialTheme.colorScheme.surface, tonalElevation = 1.dp) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .widthIn(max = 840.dp)
                    .padding(horizontal = 20.dp, vertical = 18.dp),
                horizontalArrangement = Arrangement.spacedBy(14.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                DigitalQuettaEmblem(size = 52.dp)
                Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                    Text(
                        text = if (isUrdu) "شہری پروفائل اور ترتیبات" else "Citizen Profile & Settings",
                        style = MaterialTheme.typography.headlineSmall,
                        color = MaterialTheme.colorScheme.onSurface
                    )
                    Text(
                        text = "$dataSourceMode · Last synced: $lastSyncedAt",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
        }

        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 840.dp),
            contentPadding = PaddingValues(20.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // Bilingual English / Urdu RTL Switcher Card
            item {
                Surface(
                    shape = RoundedCornerShape(16.dp),
                    color = MaterialTheme.colorScheme.surface,
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                    modifier = Modifier
                        .fillMaxWidth()
                        .testTag("language_toggle_card")
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Row(
                            horizontalArrangement = Arrangement.spacedBy(10.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.Translate,
                                contentDescription = null,
                                tint = MaterialTheme.colorScheme.primary
                            )
                            Column {
                                Text(
                                    text = if (isUrdu) "ایپ کی زبان (English / اردو)" else "App Language (English / اردو)",
                                    style = MaterialTheme.typography.titleSmall,
                                    color = MaterialTheme.colorScheme.onSurface
                                )
                                Text(
                                    text = if (isUrdu) "اردو (دائیں سے بائیں RTL) فعال ہے" else "Switch between English (LTR) and Urdu (RTL layout)",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                        }
                        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            FilterChip(
                                selected = !isUrdu,
                                onClick = { onSelectLanguage("en") },
                                label = { Text("English (LTR)") },
                                modifier = Modifier.testTag("lang_en_chip")
                            )
                            FilterChip(
                                selected = isUrdu,
                                onClick = { onSelectLanguage("ur") },
                                label = { Text("اردو (RTL)") },
                                modifier = Modifier.testTag("lang_ur_chip")
                            )
                        }
                    }
                }
            }

            // Official App Update & Version Card (Google Play Compliant)
            item {
                Surface(
                    shape = RoundedCornerShape(16.dp),
                    color = MaterialTheme.colorScheme.surface,
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                    modifier = Modifier
                        .fillMaxWidth()
                        .testTag("app_update_card")
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Row(
                                horizontalArrangement = Arrangement.spacedBy(10.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Icon(
                                    imageVector = Icons.Rounded.SystemUpdate,
                                    contentDescription = null,
                                    tint = MaterialTheme.colorScheme.secondary
                                )
                                Column {
                                    Text(
                                        text = if (isUrdu) "ایپ ورژن اور اپڈیٹس" else "App Version & Updates",
                                        style = MaterialTheme.typography.titleSmall,
                                        color = MaterialTheme.colorScheme.onSurface
                                    )
                                    Text(
                                        text = "Installed: v${BuildConfig.VERSION_NAME} (Build ${BuildConfig.VERSION_CODE})",
                                        style = MaterialTheme.typography.bodySmall,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant
                                    )
                                }
                            }
                            if (updateState is AppUpdateCheckState.UpdateAvailable) {
                                CategoryChipBadge(
                                    text = "v${updateState.manifest.latestVersion} Ready",
                                    containerColor = EmeraldSoft,
                                    contentColor = EmeraldVerified
                                )
                            } else if (updateState is AppUpdateCheckState.UpToDate) {
                                CategoryChipBadge(
                                    text = "Up to date",
                                    containerColor = IceBlueSurface,
                                    contentColor = NavyDeep
                                )
                            }
                        }

                        when (updateState) {
                            is AppUpdateCheckState.Checking -> {
                                Row(
                                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    CircularProgressIndicator(modifier = Modifier.size(16.dp), strokeWidth = 2.dp)
                                    Text(
                                        text = "Checking https://digital-quetta.pages.dev/app-release.json…",
                                        style = MaterialTheme.typography.bodySmall,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant
                                    )
                                }
                            }
                            is AppUpdateCheckState.UpdateAvailable -> {
                                Text(
                                    text = "Version ${updateState.manifest.latestVersion} is published. ${updateState.manifest.releaseNotes.firstOrNull() ?: ""}",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = EmeraldVerified
                                )
                            }
                            is AppUpdateCheckState.UpToDate -> {
                                Text(
                                    text = "Official release v${updateState.manifest.latestVersion} (${updateState.manifest.releaseDate}) matches your installed build.",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                            is AppUpdateCheckState.Error -> {
                                Text(
                                    text = "Unable to reach release manifest right now (${updateState.message}).",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                            AppUpdateCheckState.Idle -> Unit
                        }

                        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            OutlinedButton(
                                onClick = onCheckForUpdate,
                                shape = RoundedCornerShape(12.dp),
                                modifier = Modifier.weight(1f)
                            ) {
                                Icon(Icons.Rounded.Refresh, contentDescription = null, modifier = Modifier.size(16.dp))
                                Spacer(modifier = Modifier.size(6.dp))
                                Text("Check Updates")
                            }
                            Button(
                                onClick = {
                                    CityIntents.openUrl(context, AppReleaseChecker.OFFICIAL_GET_APP_URL)
                                },
                                shape = RoundedCornerShape(12.dp),
                                modifier = Modifier.weight(1f)
                            ) {
                                Text("Release Page")
                            }
                        }
                    }
                }
            }

            item {
                Text(
                    text = if (isUrdu) "محفوظ مقامات (${savedLocations.size})" else "Saved Places (${savedLocations.size})",
                    style = MaterialTheme.typography.titleMedium,
                    color = MaterialTheme.colorScheme.onBackground
                )
            }

            if (savedLocations.isEmpty()) {
                item {
                    EmptyDirectoryState(
                        title = "No saved places yet",
                        message = "Tap the bookmark icon on any Explore Quetta location to save it on your device.",
                        icon = Icons.Rounded.Bookmark
                    )
                }
            } else {
                items(savedLocations, key = { it.id }) { loc ->
                    SavedRowCard(
                        title = loc.name,
                        subtitle = "${loc.category.label} · ${loc.area}",
                        onClick = { onOpenLocationDetail(loc.id) }
                    )
                }
            }

            item {
                Text(
                    text = if (isUrdu) "پسندیدہ کاروبار (${savedBusinesses.size})" else "Favorite Businesses (${savedBusinesses.size})",
                    style = MaterialTheme.typography.titleMedium,
                    color = MaterialTheme.colorScheme.onBackground
                )
            }

            if (savedBusinesses.isEmpty()) {
                item {
                    EmptyDirectoryState(
                        title = "No favorite businesses yet",
                        message = "Save trusted hotels, restaurants, or local enterprises from the Local Business directory.",
                        icon = Icons.Rounded.Storefront
                    )
                }
            } else {
                items(savedBusinesses, key = { it.id }) { biz ->
                    SavedRowCard(
                        title = biz.name,
                        subtitle = "${biz.category.label} · ${biz.openingHours}",
                        onClick = { onOpenBusinessDetail(biz.id) }
                    )
                }
            }

            item {
                Text(
                    text = "Have News, Ideas or Suggestions?",
                    style = MaterialTheme.typography.titleMedium,
                    color = MaterialTheme.colorScheme.onBackground
                )
            }

            item {
                Surface(
                    shape = RoundedCornerShape(18.dp),
                    color = NavyDeep,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Text(
                            text = "Harsh Sanam — Founder & Creator of Digital Quetta",
                            style = MaterialTheme.typography.titleSmall,
                            color = Color(0xFFFDE68A)
                        )
                        Text(
                            text = "Have something important to share about Quetta? Help us keep our city connected. Send us breaking news, job announcements, education updates, business information, suggestions or partnership inquiries.",
                            style = MaterialTheme.typography.bodySmall,
                            color = Color.White.copy(alpha = 0.88f)
                        )
                        Button(
                            onClick = { CityIntents.openUrl(context, FOUNDER_WHATSAPP_URL) },
                            colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF16A34A)),
                            shape = RoundedCornerShape(12.dp),
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(48.dp)
                                .testTag("profile_whatsapp_button")
                        ) {
                            Icon(
                                imageVector = Icons.AutoMirrored.Rounded.Chat,
                                contentDescription = null,
                                tint = Color.White
                            )
                            Spacer(modifier = Modifier.size(8.dp))
                            Text(
                                text = "Chat with Founder on WhatsApp (+923161034858)",
                                color = Color.White,
                                style = MaterialTheme.typography.labelLarge
                            )
                        }
                    }
                }
            }

            item {
                Text(
                    text = "About Digital Quetta & Ecosystem",
                    style = MaterialTheme.typography.titleMedium,
                    color = MaterialTheme.colorScheme.onBackground
                )
            }

            item {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    EcosystemInfoRow(
                        icon = Icons.Rounded.PersonOutline,
                        title = "Harsh Sanam — Founder & Creator of Digital Quetta",
                        badgeText = "Founder",
                        description = "\"Building a Connected Digital Future for Quetta.\" Born in Quetta. Built for Quetta. Designed for the Future."
                    )
                    EcosystemInfoRow(
                        icon = Icons.Rounded.CloudSync,
                        title = "Shared Supabase & AI Engine",
                        badgeText = if (dataSourceMode.contains("Live", ignoreCase = true)) "Live Sync" else "Ready",
                        description = "Connected to the shared Supabase backend with server-side pg_cron + Gemini AI collection. Current mode: $dataSourceMode."
                    )
                    EcosystemInfoRow(
                        icon = Icons.Rounded.Notifications,
                        title = "Push Notifications & Citizen Accounts",
                        badgeText = "Planned",
                        description = "Cross-device citizen sign-in, job deadline alerts, and community submissions are planned in upcoming releases."
                    )
                    EcosystemInfoRow(
                        icon = Icons.Rounded.UploadFile,
                        title = "Web Admin & AI Control Room",
                        badgeText = "Web /admin",
                        description = "Manage updates, trusted sources, and AI review queues securely from the /admin portal on the Digital Quetta website."
                    )
                }
            }
        }
    }
}

@Composable
private fun SavedRowCard(
    title: String,
    subtitle: String,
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
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(40.dp)
                    .clip(RoundedCornerShape(10.dp))
                    .background(IceBlueSurface),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = Icons.Rounded.Bookmark,
                    contentDescription = null,
                    tint = NavyDeep,
                    modifier = Modifier.size(20.dp)
                )
            }
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = title,
                    style = MaterialTheme.typography.titleSmall,
                    color = MaterialTheme.colorScheme.onSurface
                )
                Text(
                    text = subtitle,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}

@Composable
private fun EcosystemInfoRow(
    icon: ImageVector,
    title: String,
    badgeText: String,
    description: String
) {
    Surface(
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.surface,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier.padding(14.dp),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalAlignment = Alignment.Top
        ) {
            Box(
                modifier = Modifier
                    .size(38.dp)
                    .clip(RoundedCornerShape(10.dp))
                    .background(MaterialTheme.colorScheme.surfaceVariant),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = icon,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.size(20.dp)
                )
            }
            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = title,
                        style = MaterialTheme.typography.titleSmall,
                        color = MaterialTheme.colorScheme.onSurface,
                        modifier = Modifier.weight(1f)
                    )
                    CategoryChipBadge(
                        text = badgeText,
                        containerColor = if (badgeText == "Planned") SaffronSoft else IceBlueSurface,
                        contentColor = if (badgeText == "Planned") SaffronAccent else NavyDeep
                    )
                }
                Text(
                    text = description,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}
