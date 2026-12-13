package com.example.ui.components

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.Toast

object CityIntents {

    fun openDirections(context: Context, name: String, latitude: Double, longitude: Double) {
        val label = Uri.encode(name)
        val geoUri = Uri.parse("geo:$latitude,$longitude?q=$latitude,$longitude($label)")
        val mapIntent = Intent(Intent.ACTION_VIEW, geoUri)
        runCatching {
            context.startActivity(mapIntent)
        }.onFailure {
            val webUri = Uri.parse("https://www.google.com/maps/search/?api=1&query=$latitude,$longitude")
            openUrl(context, webUri.toString())
        }
    }

    fun openDialer(context: Context, phoneDisplay: String) {
        val sanitized = phoneDisplay.replace(Regex("[^0-9+]"), "")
        if (sanitized.isEmpty()) {
            Toast.makeText(context, "Phone number unavailable", Toast.LENGTH_SHORT).show()
            return
        }
        val dialIntent = Intent(Intent.ACTION_DIAL, Uri.parse("tel:$sanitized"))
        runCatching { context.startActivity(dialIntent) }
            .onFailure {
                Toast.makeText(context, "No dialer app available", Toast.LENGTH_SHORT).show()
            }
    }

    fun openUrl(context: Context, url: String) {
        runCatching {
            val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url))
            context.startActivity(intent)
        }.onFailure {
            Toast.makeText(context, "Unable to open link", Toast.LENGTH_SHORT).show()
        }
    }

    fun shareText(context: Context, title: String, summary: String) {
        val sendIntent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_SUBJECT, title)
            putExtra(Intent.EXTRA_TEXT, "$title\n\n$summary\n\nShared via Digital Quetta")
        }
        runCatching {
            context.startActivity(Intent.createChooser(sendIntent, "Share via"))
        }
    }
}
