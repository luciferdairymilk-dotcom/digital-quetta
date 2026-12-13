export interface QuettaWeatherSnapshot {
  isLive: boolean;
  temperatureC: number | null;
  minC: number | null;
  maxC: number | null;
  humidityPct: number | null;
  windKmh: number | null;
  conditionLabel: string;
  observedAt: string | null;
  sourceLabel: string;
  sourceUrl: string;
}

function describeWeatherCode(code: number): string {
  if (code === 0) return 'Clear Mountain Sky';
  if (code <= 3) return 'Partly Cloudy';
  if (code === 45 || code === 48) return 'Valley Mist / Fog';
  if (code >= 51 && code <= 67) return 'Light Rain';
  if (code >= 71 && code <= 77) return 'Snowfall Advisory';
  if (code >= 80 && code <= 82) return 'Passing Showers';
  if (code >= 95) return 'Thunderstorm Watch';
  return 'Crisp Valley Conditions';
}

export const BASELINE_WEATHER_FALLBACK: QuettaWeatherSnapshot = {
  isLive: false,
  temperatureC: null,
  minC: null,
  maxC: null,
  humidityPct: null,
  windKmh: null,
  conditionLabel: 'Semi-Arid Highland Climate (1,680 m)',
  observedAt: null,
  sourceLabel: 'Pakistan Meteorological Department (PMD)',
  sourceUrl: 'https://www.pmd.gov.pk/',
};

export async function fetchQuettaLiveWeather(): Promise<QuettaWeatherSnapshot> {
  try {
    const url =
      'https://api.open-meteo.com/v1/forecast?latitude=30.1798&longitude=66.9750&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FKarachi&forecast_days=1';
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return BASELINE_WEATHER_FALLBACK;

    const json = (await res.json()) as {
      current?: {
        temperature_2m?: number;
        relative_humidity_2m?: number;
        wind_speed_10m?: number;
        weather_code?: number;
        time?: string;
      };
      daily?: {
        temperature_2m_max?: number[];
        temperature_2m_min?: number[];
      };
    };

    if (!json.current || typeof json.current.temperature_2m !== 'number') {
      return BASELINE_WEATHER_FALLBACK;
    }

    return {
      isLive: true,
      temperatureC: Math.round(json.current.temperature_2m),
      minC:
        typeof json.daily?.temperature_2m_min?.[0] === 'number'
          ? Math.round(json.daily.temperature_2m_min[0])
          : null,
      maxC:
        typeof json.daily?.temperature_2m_max?.[0] === 'number'
          ? Math.round(json.daily.temperature_2m_max[0])
          : null,
      humidityPct:
        typeof json.current.relative_humidity_2m === 'number'
          ? Math.round(json.current.relative_humidity_2m)
          : null,
      windKmh:
        typeof json.current.wind_speed_10m === 'number'
          ? Math.round(json.current.wind_speed_10m)
          : null,
      conditionLabel: describeWeatherCode(json.current.weather_code ?? 0),
      observedAt: json.current.time ?? null,
      sourceLabel: 'Live Open-Meteo · Quetta (30.18°N, 66.97°E)',
      sourceUrl: 'https://www.pmd.gov.pk/',
    };
  } catch {
    return BASELINE_WEATHER_FALLBACK;
  }
}
