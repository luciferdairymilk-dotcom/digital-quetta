package com.example.data.local

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.core.stringSetPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.digitalQuettaDataStore: DataStore<Preferences> by preferencesDataStore(
    name = "digital_quetta_prefs"
)

/**
 * Local DataStore persistence for user-saved places, favorite businesses, and language preference.
 * Prepared to sync with Supabase `user_favorites` once authentication is enabled.
 */
class FavoritesStore(private val context: Context) {

    private object Keys {
        val SAVED_LOCATIONS = stringSetPreferencesKey("saved_location_ids")
        val SAVED_BUSINESSES = stringSetPreferencesKey("saved_business_ids")
        val APP_LANGUAGE = stringPreferencesKey("app_language")
    }

    val savedLocationIds: Flow<Set<String>> = context.digitalQuettaDataStore.data
        .map { prefs -> prefs[Keys.SAVED_LOCATIONS] ?: emptySet() }

    val savedBusinessIds: Flow<Set<String>> = context.digitalQuettaDataStore.data
        .map { prefs -> prefs[Keys.SAVED_BUSINESSES] ?: emptySet() }

    val appLanguage: Flow<String> = context.digitalQuettaDataStore.data
        .map { prefs -> if (prefs[Keys.APP_LANGUAGE] == "ur") "ur" else "en" }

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

    suspend fun setLanguage(languageCode: String) {
        context.digitalQuettaDataStore.edit { prefs ->
            prefs[Keys.APP_LANGUAGE] = if (languageCode == "ur") "ur" else "en"
        }
    }
}
