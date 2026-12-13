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
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.rounded.Explore
import androidx.compose.material.icons.rounded.LocalHospital
import androidx.compose.material.icons.rounded.Newspaper
import androidx.compose.material.icons.rounded.School
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.Storefront
import androidx.compose.material.icons.rounded.WorkOutline
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import com.example.data.model.GlobalSearchResult
import com.example.data.model.SearchResultType
import com.example.ui.components.CategoryChipBadge
import com.example.ui.components.CategoryFilterBar
import com.example.ui.components.EmptyDirectoryState
import com.example.ui.components.SearchInputField
import com.example.ui.viewmodel.SearchState

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun GlobalSearchScreen(
    searchState: SearchState,
    onQueryChange: (String) -> Unit,
    onSelectTypeFilter: (SearchResultType?) -> Unit,
    onResultClick: (GlobalSearchResult) -> Unit,
    onBack: () -> Unit,
    modifier: Modifier = Modifier
) {
    val filterOptions: List<SearchResultType?> = remember {
        listOf(null) + SearchResultType.entries
    }

    val filteredResults = remember(searchState.results, searchState.selectedType) {
        if (searchState.selectedType == null) {
            searchState.results
        } else {
            searchState.results.filter { it.type == searchState.selectedType }
        }
    }

    val suggestions = remember {
        listOf("Hanna", "1122", "BPSC", "BEEF", "BUITEMS", "Sajji")
    }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        TopAppBar(
            title = { Text("Search Digital Quetta", style = MaterialTheme.typography.titleLarge) },
            navigationIcon = {
                IconButton(
                    onClick = onBack,
                    modifier = Modifier.testTag("search_back_button")
                ) {
                    Icon(
                        imageVector = Icons.AutoMirrored.Rounded.ArrowBack,
                        contentDescription = "Navigate back"
                    )
                }
            },
            colors = TopAppBarDefaults.topAppBarColors(containerColor = MaterialTheme.colorScheme.surface)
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
                    query = searchState.query,
                    onQueryChange = onQueryChange,
                    placeholder = "Search places, hospitals, scholarships, news, jobs…",
                    testTag = "global_search_input",
                    modifier = Modifier.padding(horizontal = 20.dp)
                )

                CategoryFilterBar(
                    items = filterOptions,
                    selectedItem = searchState.selectedType,
                    labelOf = { it?.label ?: "All Types" },
                    onSelect = onSelectTypeFilter
                )
            }
        }

        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 840.dp),
            contentPadding = PaddingValues(20.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            if (searchState.query.isBlank()) {
                item {
                    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                        Text(
                            text = "Popular Quetta Searches",
                            style = MaterialTheme.typography.titleSmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            suggestions.take(3).forEach { keyword ->
                                Surface(
                                    shape = RoundedCornerShape(12.dp),
                                    color = MaterialTheme.colorScheme.surface,
                                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                                    modifier = Modifier
                                        .clip(RoundedCornerShape(12.dp))
                                        .clickable { onQueryChange(keyword) }
                                ) {
                                    Text(
                                        text = keyword,
                                        style = MaterialTheme.typography.labelLarge,
                                        color = MaterialTheme.colorScheme.primary,
                                        modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp)
                                    )
                                }
                            }
                        }
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            suggestions.drop(3).forEach { keyword ->
                                Surface(
                                    shape = RoundedCornerShape(12.dp),
                                    color = MaterialTheme.colorScheme.surface,
                                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                                    modifier = Modifier
                                        .clip(RoundedCornerShape(12.dp))
                                        .clickable { onQueryChange(keyword) }
                                ) {
                                    Text(
                                        text = keyword,
                                        style = MaterialTheme.typography.labelLarge,
                                        color = MaterialTheme.colorScheme.primary,
                                        modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp)
                                    )
                                }
                            }
                        }
                        EmptyDirectoryState(
                            title = "Search across Quetta",
                            message = "Type a keyword above to find places, hospitals, scholarships, news stories, jobs, or universities.",
                            icon = Icons.Rounded.Search
                        )
                    }
                }
            } else if (filteredResults.isEmpty()) {
                item {
                    EmptyDirectoryState(
                        title = "No results for \"${searchState.query}\"",
                        message = "Try a shorter keyword or switch the directory filter to All Types.",
                        icon = Icons.Rounded.Search,
                        actionLabel = "Clear Search",
                        onActionClick = {
                            onQueryChange("")
                            onSelectTypeFilter(null)
                        }
                    )
                }
            } else {
                items(filteredResults, key = { it.id }) { result ->
                    val icon = when (result.type) {
                        SearchResultType.LOCATION -> Icons.Rounded.Explore
                        SearchResultType.EMERGENCY -> Icons.Rounded.LocalHospital
                        SearchResultType.BUSINESS -> Icons.Rounded.Storefront
                        SearchResultType.NEWS -> Icons.Rounded.Newspaper
                        SearchResultType.JOB -> Icons.Rounded.WorkOutline
                        SearchResultType.EDUCATION -> Icons.Rounded.School
                        SearchResultType.SCHOLARSHIP -> Icons.Rounded.School
                    }

                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = MaterialTheme.colorScheme.surface,
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .clickable { onResultClick(result) }
                    ) {
                        Row(
                            modifier = Modifier.padding(14.dp),
                            horizontalArrangement = Arrangement.spacedBy(12.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(42.dp)
                                    .clip(RoundedCornerShape(12.dp))
                                    .background(MaterialTheme.colorScheme.primaryContainer),
                                contentAlignment = Alignment.Center
                            ) {
                                Icon(
                                    imageVector = icon,
                                    contentDescription = null,
                                    tint = MaterialTheme.colorScheme.primary
                                )
                            }
                            Column(
                                modifier = Modifier.weight(1f),
                                verticalArrangement = Arrangement.spacedBy(4.dp)
                            ) {
                                CategoryChipBadge(text = result.type.label)
                                Text(
                                    text = result.title,
                                    style = MaterialTheme.typography.titleSmall,
                                    color = MaterialTheme.colorScheme.onSurface
                                )
                                Text(
                                    text = result.subtitle,
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                            Icon(
                                imageVector = Icons.AutoMirrored.Rounded.ArrowForward,
                                contentDescription = "Open result",
                                tint = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                }
            }
        }
    }
}
