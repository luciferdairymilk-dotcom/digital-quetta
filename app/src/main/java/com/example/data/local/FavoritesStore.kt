package com.example.data.local

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringSetPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.digitalQuettaDataStore: DataStore<Preferences> by preferencesDataStore(
    name = "digital_quetta_prefs"
)

/**
 * Local DataStore persistence for user-saved places & favorite businesses in v1.0.
 * Prepared to sync with Supabase `user_favorites` once authentication is enabled.
 */
class FavoritesStore(private val context: Context) {

    private object Keys {
        val SAVED_LOCATIONS = stringSetPreferencesKey("saved_location_ids")
        val SAVED_BUSINESSES = stringSetPreferencesKey("saved_business_ids")
    }

    val savedLocationIds: Flow<Set<String>> = context.digitalQuettaDataStore.data
        .map { prefs -> prefs[Keys.SAVED_LOCATIONS] ?: emptySet() }

    val savedBusinessIds: Flow<Set<String>> = context.digitalQuettaDataStore.data
        .map { prefs -> prefs[Keys.SAVED_BUSINESSES] ?: emptySet() }

    suspend fun toggleLocation(id: String) {
        context.digitalQuettaDataStore.edit { prefs ->
            val current = prefs[Keys.SAVED_LOCATIONS] ?: emptySet()
            prefs[Keys.SAVED_LOCATIONS] = if (id in current) current - id else current + id
        }
    }

    suspend fun toggleBusiness(id: String) {
        context.digitalQuettaDataStore.edit { prefs ->
            val current = prefs[Keys.SAVED_BUSINESSES] ?: emptySet()
            prefs[Keys.SAVED_BUSINESSES] = if (id in current) current - id else current + id
        }
    }
}
