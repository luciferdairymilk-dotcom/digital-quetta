import { useCallback, useEffect, useState } from 'react';
import { CityDirectoryBundle, fetchCityDirectory, getBaselineBundle } from '../services/cityRepository';
import { getSupabaseClient, SUPABASE_TABLES } from '../services/supabaseClient';

export function useCityDirectory() {
  const [bundle, setBundle] = useState<CityDirectoryBundle>(() => getBaselineBundle());
  const [loading, setLoading] = useState<boolean>(false);

  const reload = useCallback(async () => {
    setLoading(true);
    const data = await fetchCityDirectory();
    setBundle(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    void reload();

    const supabase = getSupabaseClient();
    if (!supabase) return;

    const channel = supabase
      .channel('digital-quetta-live-sync')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: SUPABASE_TABLES.CITY_UPDATES },
        () => void reload(),
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: SUPABASE_TABLES.LOCATIONS },
        () => void reload(),
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: SUPABASE_TABLES.EMERGENCY_SERVICES },
        () => void reload(),
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: SUPABASE_TABLES.EDUCATIONAL_INSTITUTIONS },
        () => void reload(),
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: SUPABASE_TABLES.BUSINESSES },
        () => void reload(),
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [reload]);

  return { bundle, loading, reload };
}
