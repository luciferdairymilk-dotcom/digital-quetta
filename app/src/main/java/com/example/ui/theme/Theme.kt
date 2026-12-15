package com.example.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp

private val LightColorScheme = lightColorScheme(
    primary = NavyDeep,
    onPrimary = PureWhite,
    primaryContainer = IceBlueSurface,
    onPrimaryContainer = NavyDeep,
    secondary = MountainBlue,
    onSecondary = PureWhite,
    secondaryContainer = MistSurface,
    onSecondaryContainer = NavyPrimary,
    tertiary = SaffronAccent,
    onTertiary = PureWhite,
    tertiaryContainer = SaffronSoft,
    onTertiaryContainer = NavyDeep,
    error = CrimsonEmergency,
    onError = PureWhite,
    errorContainer = CrimsonSoft,
    onErrorContainer = CrimsonEmergency,
    background = WarmSlate,
    onBackground = InkPrimary,
    surface = PureWhite,
    onSurface = InkPrimary,
    surfaceVariant = MistSurface,
    onSurfaceVariant = InkSecondary,
    outline = BorderSubtle,
    outlineVariant = BorderSubtle
)

private val ColorErrorDark = androidx.compose.ui.graphics.Color(0xFFF87171)

private val DarkColorScheme = darkColorScheme(
    primary = DarkSkyPrimary,
    onPrimary = NavyDeep,
    primaryContainer = DarkSurfaceVariant,
    onPrimaryContainer = DarkInkPrimary,
    secondary = MountainBlue,
    onSecondary = PureWhite,
    secondaryContainer = DarkSurface,
    onSecondaryContainer = DarkInkSecondary,
    tertiary = SaffronAccent,
    onTertiary = PureWhite,
    tertiaryContainer = DarkSurfaceVariant,
    onTertiaryContainer = SaffronSoft,
    error = ColorErrorDark,
    onError = PureWhite,
    errorContainer = CrimsonEmergency,
    onErrorContainer = CrimsonSoft,
    background = DarkBackground,
    onBackground = DarkInkPrimary,
    surface = DarkSurface,
    onSurface = DarkInkPrimary,
    surfaceVariant = DarkSurfaceVariant,
    onSurfaceVariant = DarkInkSecondary,
    outline = DarkBorder,
    outlineVariant = DarkBorder
)

val DigitalQuettaShapes = Shapes(
    small = RoundedCornerShape(6.dp),
    medium = RoundedCornerShape(10.dp),
    large = RoundedCornerShape(12.dp),
    extraLarge = RoundedCornerShape(16.dp)
)

@Composable
fun DigitalQuettaTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    isUrdu: Boolean = false,
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkTheme) DarkColorScheme else LightColorScheme
    val layoutDirection = if (isUrdu) LayoutDirection.Rtl else LayoutDirection.Ltr

    CompositionLocalProvider(LocalLayoutDirection provides layoutDirection) {
        MaterialTheme(
            colorScheme = colorScheme,
            typography = digitalQuettaTypography(isUrdu = isUrdu),
            shapes = DigitalQuettaShapes,
            content = content
        )
    }
}
