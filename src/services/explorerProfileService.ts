import { supabase } from '@/integrations/supabase/client';
import { apiClient } from '@/lib/api-client';

export interface ExplorerSettings {
  plantNowOnly: boolean;
  plantTypes: string[];
  selectedSeasons: string[];
  profileName?: string;
  [key: string]: any; // Allow for additional properties
}

export interface UserExplorerProfile {
  id: string;
  user_id: string;
  name: string;
  icon?: string;
  settings: ExplorerSettings;
  created_at: string;
  updated_at: string;
}

export const explorerProfileService = {
  async getUserProfiles(userId: string): Promise<UserExplorerProfile[]> {
    apiClient.logRequest('getUserProfiles', { userId });
    
    const data = await apiClient.handleResponse(
      supabase
        .from('user_explorer_profiles')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
    );

    apiClient.logResponse('getUserProfiles', data);
    return (data as UserExplorerProfile[]) || [];
  },

  async createProfile(userId: string, name: string, icon: string, settings: ExplorerSettings): Promise<UserExplorerProfile> {
    apiClient.logRequest('createProfile', { userId, name, icon, settings });
    
    const data = await apiClient.handleResponse(
      supabase
        .from('user_explorer_profiles')
        .insert({
          user_id: userId,
          name,
          icon,
          settings
        })
        .select()
        .single()
    );

    apiClient.logResponse('createProfile', data);
    return data as UserExplorerProfile;
  },

  async updateProfile(profileId: string, updates: Partial<Pick<UserExplorerProfile, 'name' | 'icon' | 'settings'>>): Promise<UserExplorerProfile> {
    apiClient.logRequest('updateProfile', { profileId, updates });
    
    const data = await apiClient.handleResponse(
      supabase
        .from('user_explorer_profiles')
        .update(updates)
        .eq('id', profileId)
        .select()
        .single()
    );

    apiClient.logResponse('updateProfile', data);
    return data as UserExplorerProfile;
  },

  async deleteProfile(profileId: string): Promise<void> {
    apiClient.logRequest('deleteProfile', { profileId });
    
    await apiClient.handleResponse(
      supabase
        .from('user_explorer_profiles')
        .delete()
        .eq('id', profileId)
    );

    apiClient.logResponse('deleteProfile', 'Profile deleted successfully');
  }
};