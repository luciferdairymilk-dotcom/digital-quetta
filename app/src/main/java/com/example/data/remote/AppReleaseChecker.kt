package com.example.data.remote

import com.example.BuildConfig
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import okhttp3.OkHttpClient
import okhttp3.Request
import java.util.concurrent.TimeUnit

data class AppReleaseManifest(
    val appName: String,
    val latestVersion: String,
    val versionCode: Int,
    val minAndroidSdk: Int,
    val releaseDate: String,
    val apkAvailable: Boolean,
    val apkUrl: String,
    val sha256: String,
    val releaseNotes: List<String>
)

sealed interface AppUpdateCheckState {
    data object Idle : AppUpdateCheckState
    data object Checking : AppUpdateCheckState
    data class UpToDate(val manifest: AppReleaseManifest) : AppUpdateCheckState
    data class UpdateAvailable(val manifest: AppReleaseManifest) : AppUpdateCheckState
    data class Error(val message: String) : AppUpdateCheckState
}

/**
 * Fetches the official release manifest from https://digital-quetta.pages.dev/app-release.json
 * and compares versionCode / semantic version against the installed app build.
 *
 * Google Play Policy compliant: displays status & directs users to the official web release
 * page via ACTION_VIEW without requesting restricted package-install permissions.
 */
object AppReleaseChecker {

    const val RELEASE_MANIFEST_URL = "https://digital-quetta.pages.dev/app-release.json"
    const val OFFICIAL_GET_APP_URL = "https://digital-quetta.pages.dev/get-app"

    private val client = OkHttpClient.Builder()
        .connectTimeout(8, TimeUnit.SECONDS)
        .readTimeout(12, TimeUnit.SECONDS)
        .build()

    fun compareSemver(remote: String, local: String): Int {
        val aParts = remote.trim().removePrefix("v").split('.').map { it.toIntOrNull() ?: 0 }
        val bParts = local.trim().removePrefix("v").split('.').map { it.toIntOrNull() ?: 0 }
        val maxLen = maxOf(aParts.size, bParts.size)
        for (i in 0 until maxLen) {
            val av = aParts.getOrElse(i) { 0 }
            val bv = bParts.getOrElse(i) { 0 }
            if (av != bv) return av.compareTo(bv)
        }
        return 0
    }

    fun isNewerRelease(
        manifest: AppReleaseManifest,
        installedVersionCode: Int = BuildConfig.VERSION_CODE,
        installedVersionName: String = BuildConfig.VERSION_NAME
    ): Boolean {
        if (manifest.versionCode > installedVersionCode) return true
        return compareSemver(manifest.latestVersion, installedVersionName) > 0
    }

    @Suppress("UNCHECKED_CAST")
    fun parseReleaseManifest(rawJson: String): AppReleaseManifest {
        val parsed = MiniJsonParser(rawJson).parseValue() as? Map<String, Any?>
            ?: error("Invalid release manifest JSON")

        val notesRaw = parsed["releaseNotes"] as? List<*> ?: emptyList<Any?>()
        val notes = notesRaw.mapNotNull { (it as? String)?.trim()?.takeIf(String::isNotEmpty) }

        return AppReleaseManifest(
            appName = (parsed["appName"] as? String)?.takeIf { it.isNotBlank() } ?: "Digital Quetta",
            latestVersion = (parsed["latestVersion"] as? String)?.takeIf { it.isNotBlank() } ?: BuildConfig.VERSION_NAME,
            versionCode = (parsed["versionCode"] as? Number)?.toInt() ?: BuildConfig.VERSION_CODE,
            minAndroidSdk = (parsed["minAndroidSdk"] as? Number)?.toInt() ?: 24,
            releaseDate = (parsed["releaseDate"] as? String).orEmpty(),
            apkAvailable = (parsed["apkAvailable"] as? Boolean) ?: false,
            apkUrl = (parsed["apkUrl"] as? String)?.takeIf { it.isNotBlank() } ?: OFFICIAL_GET_APP_URL,
            sha256 = (parsed["sha256"] as? String).orEmpty(),
            releaseNotes = notes
        )
    }

    private class MiniJsonParser(private val src: String) {
        private var pos = 0

        fun parseValue(): Any? {
            skipWhitespace()
            if (pos >= src.length) error("Unexpected end of JSON")
            return when (val c = src[pos]) {
                '{' -> parseObject()
                '[' -> parseArray()
                '"' -> parseString()
                't', 'f' -> parseBoolean()
                'n' -> parseNull()
                '-', in '0'..'9' -> parseNumber()
                else -> error("Unexpected token '$c' at $pos")
            }
        }

        private fun parseObject(): Map<String, Any?> {
            pos++ // '{'
            val map = linkedMapOf<String, Any?>()
            skipWhitespace()
            if (peek('}')) {
                pos++
                return map
            }
            while (true) {
                skipWhitespace()
                val key = parseString()
                skipWhitespace()
                expect(':')
                val value = parseValue()
                map[key] = value
                skipWhitespace()
                if (peek('}')) {
                    pos++
                    return map
                }
                expect(',')
            }
        }

        private fun parseArray(): List<Any?> {
            pos++ // '['
            val list = mutableListOf<Any?>()
            skipWhitespace()
            if (peek(']')) {
                pos++
                return list
            }
            while (true) {
                list.add(parseValue())
                skipWhitespace()
                if (peek(']')) {
                    pos++
                    return list
                }
                expect(',')
            }
        }

        private fun parseString(): String {
            expect('"')
            val sb = StringBuilder()
            while (pos < src.length) {
                val c = src[pos++]
                when (c) {
                    '"' -> return sb.toString()
                    '\\' -> {
                        if (pos >= src.length) error("Unterminated escape")
                        when (val esc = src[pos++]) {
                            '"', '\\', '/' -> sb.append(esc)
                            'b' -> sb.append('\b')
                            'f' -> sb.append('\u000C')
                            'n' -> sb.append('\n')
                            'r' -> sb.append('\r')
                            't' -> sb.append('\t')
                            'u' -> {
                                val hex = src.substring(pos, pos + 4)
                                sb.append(hex.toInt(16).toChar())
                                pos += 4
                            }
                            else -> sb.append(esc)
                        }
                    }
                    else -> sb.append(c)
                }
            }
            error("Unterminated string")
        }

        private fun parseBoolean(): Boolean {
            return if (src.startsWith("true", pos)) {
                pos += 4
                true
            } else if (src.startsWith("false", pos)) {
                pos += 5
                false
            } else {
                error("Invalid boolean at $pos")
            }
        }

        private fun parseNull(): Any? {
            if (!src.startsWith("null", pos)) error("Invalid null at $pos")
            pos += 4
            return null
        }

        private fun parseNumber(): Number {
            val start = pos
            while (pos < src.length && src[pos] in "-0123456789.eE+") pos++
            val token = src.substring(start, pos)
            return if (token.contains('.') || token.contains('e', ignoreCase = true)) {
                token.toDouble()
            } else {
                token.toLong()
            }
        }

        private fun skipWhitespace() {
            while (pos < src.length && src[pos].isWhitespace()) pos++
        }

        private fun peek(expected: Char): Boolean = pos < src.length && src[pos] == expected

        private fun expect(expected: Char) {
            if (pos >= src.length || src[pos] != expected) {
                error("Expected '$expected' at $pos")
            }
            pos++
        }
    }

    suspend fun checkForUpdates(): AppUpdateCheckState = withContext(Dispatchers.IO) {
        runCatching {
            val request = Request.Builder()
                .url(RELEASE_MANIFEST_URL)
                .header("Accept", "application/json")
                .build()
            client.newCall(request).execute().use { response ->
                if (!response.isSuccessful) {
                    error("HTTP ${response.code}")
                }
                val body = response.body?.string()?.takeIf { it.isNotBlank() }
                    ?: error("Empty release manifest")
                parseReleaseManifest(body)
            }
        }.fold(
            onSuccess = { manifest ->
                if (isNewerRelease(manifest)) {
                    AppUpdateCheckState.UpdateAvailable(manifest)
                } else {
                    AppUpdateCheckState.UpToDate(manifest)
                }
            },
            onFailure = { err ->
                AppUpdateCheckState.Error(err.message ?: "Unable to check for updates")
            }
        )
    }
}
