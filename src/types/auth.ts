
import { MeasurementPreferences, GardenLocation } from '@/types';

export interface Profile {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  timezone: string;
  avatar_url?: string;  // Ensure this is marked as optional with ?
  created_at: string;
  accessibility_mode?: boolean;
  answer_mode?: string;
  text_size?: string;
  garden_location?: GardenLocation;
  onboarding_completed: boolean;
  measurement_preferences?: MeasurementPreferences;
}

export interface SignupData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  timezone: string;
  address?: string;
  hardiness_zone?: string;
  measurement_preferences?: MeasurementPreferences;
}

export interface AuthContextType {
  user: Profile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  authError: string | null;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  signup: (signupData: SignupData) => Promise<{ requiresEmailConfirmation: boolean } | void>;
  logout: () => Promise<void>;
  updateProfile: (profileData: Partial<Profile>) => Promise<void>;
}
