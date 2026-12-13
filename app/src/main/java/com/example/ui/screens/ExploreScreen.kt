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
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.BookmarkBorder
import androidx.compose.material.icons.rounded.Directions
import androidx.compose.material.icons.rounded.LocationOn
import androidx.compose.material.icons.rounded.Schedule
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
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
import com.example.data.model.ExploreCategory
import com.example.data.model.ExploreLocation
import com.example.ui.components.CategoryChipBadge
import com.example.ui.components.CategoryFilterBar
import com.example.ui.components.CityIntents
import com.example.ui.components.EmptyDirectoryState
import com.example.ui.components.SampleDataNoticePill
import com.example.ui.components.SearchInputField
import com.example.ui.theme.NavyDeep
import com.example.ui.theme.PureWhite

@Composable
fun ExploreScreen(
    locations: List<ExploreLocation>,
    selectedCategory: ExploreCategory,
    savedLocationIds: Set<String>,
    onSelectCategory: (ExploreCategory) -> Unit,
    onToggleSaveLocation: (String) -> Unit,
    onOpenLocationDetail: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    var localQuery by remember { mutableStateOf("") }
    val context = LocalContext.current

    val filteredLocations = remember(locations, selectedCategory, localQuery) {
        locations.filter { loc ->
            val matchesCat = selectedCategory == ExploreCategory.ALL || loc.category == selectedCategory
            val q = localQuery.trim().lowercase()
            val matchesQuery = q.isEmpty() ||
                loc.name.lowercase().contains(q) ||
                loc.area.lowercase().contains(q) ||
                loc.category.label.lowercase().contains(q)
            matchesCat && matchesQuery
        }
    }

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
                    .padding(top = 16.dp, bottom = 12.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Column(modifier = Modifier.padding(horizontal = 20.dp)) {
                    Text(
                        text = "Explore Quetta",
                        style = MaterialTheme.typography.headlineMedium,
                        color = MaterialTheme.colorScheme.onSurface
                    )
                    Text(
                        text = "Tourist attractions, parks, bazaars, dining & heritage landmarks",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }

                SearchInputField(
                    query = localQuery,
                    onQueryChange = { localQuery = it },
                    placeholder = "Filter places by name or area…",
                    testTag = "explore_search_input",
                    modifier = Modifier.padding(horizontal = 20.dp)
                )

                CategoryFilterBar(
                    items = ExploreCategory.entries,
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
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            if (filteredLocations.isEmpty()) {
                item {
                    EmptyDirectoryState(
                        title = "No matching places found",
                        message = "Try switching categories or clearing your search filter.",
                        actionLabel = "Reset Filters",
                        onActionClick = {
                            localQuery = ""
                            onSelectCategory(ExploreCategory.ALL)
                        }
                    )
                }
            } else {
                items(filteredLocations, key = { it.id }) { location ->
                    ExploreDirectoryCard(
                        location = location,
                        isSaved = location.id in savedLocationIds,
                        onToggleSave = { onToggleSaveLocation(location.id) },
                        onDirectionsClick = {
                            CityIntents.openDirections(
                                context = context,
                                name = location.name,
                                latitude = location.latitude,
                                longitude = location.longitude
                            )
                        },
                        onClick = { onOpenLocationDetail(location.id) }
                    )
                }
            }
        }
    }
}

@Composable
private fun ExploreDirectoryCard(
    location: ExploreLocation,
    isSaved: Boolean,
    onToggleSave: () -> Unit,
    onDirectionsClick: () -> Unit,
    onClick: () -> Unit
) {
    Card(
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        modifier = Modifier
            .fillMaxWidth()
            .testTag("explore_card_${location.id}")
            .clip(RoundedCornerShape(20.dp))
            .clickable(onClick = onClick)
    ) {
        Column {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(170.dp)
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
                        .padding(10.dp)
                        .size(40.dp)
                        .clip(CircleShape)
                        .background(NavyDeep.copy(alpha = 0.7f))
                ) {
                    Icon(
                        imageVector = if (isSaved) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                        contentDescription = if (isSaved) "Remove from saved places" else "Save place",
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
                    CategoryChipBadge(text = location.category.label)
                    com.example.ui.components.VerificationStatusPill(status = location.verificationStatus)
                }

                Text(
                    text = location.name,
                    style = MaterialTheme.typography.titleLarge,
                    color = MaterialTheme.colorScheme.onSurface
                )

                Text(
                    text = location.description,
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis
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
                        text = location.address,
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Schedule,
                            contentDescription = null,
                            tint = MaterialTheme.colorScheme.onSurfaceVariant,
                            modifier = Modifier.size(15.dp)
                        )
                        Text(
                            text = location.openingHours,
                            style = MaterialTheme.typography.labelMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }

                    OutlinedButton(
                        onClick = onDirectionsClick,
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Directions,
                            contentDescription = null,
                            modifier = Modifier.size(16.dp)
                        )
                        Text(
                            text = "Directions",
                            modifier = Modifier.padding(start = 6.dp),
                            style = MaterialTheme.typography.labelMedium
                        )
                    }
                }
            }
        }
    }
}
