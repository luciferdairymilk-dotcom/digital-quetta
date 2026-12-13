import { useEffect, useState } from 'react';
import { fetchActiveCampaigns } from '../services/adCampaignService';
import { getSupabaseClient, SUPABASE_TABLES } from '../services/supabaseClient';
import { AdPlacement, SponsoredCampaign } from '../types/city';

export function useSponsoredCampaigns() {
  const [campaigns, setCampaigns] = useState<SponsoredCampaign[]>([]);

  useEffect(() => {
    let active = true;

    const load = () => {
      void fetchActiveCampaigns().then((list) => {
        if (active) setCampaigns(list);
      });
    };

    load();

    const supabase = getSupabaseClient();
    if (!supabase) {
      return () => {
        active = false;
      };
    }

    const channel = supabase
      .channel('dq-campaigns-live')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: SUPABASE_TABLES.SPONSORED_CAMPAIGNS },
        load,
      )
      .subscribe();

    return () => {
      active = false;
      void supabase.removeChannel(channel);
    };
  }, []);

  const getByPlacement = (placement: AdPlacement): SponsoredCampaign[] =>
    campaigns.filter((c) => c.placement === placement);

  return { campaigns, getByPlacement };
}
