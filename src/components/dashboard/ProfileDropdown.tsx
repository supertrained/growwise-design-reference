import React from 'react';
import { CustomSelect, CustomSelectItem, CustomSelectGroup, CustomSelectLabel, CustomSelectSeparator } from "@/components/ui/custom-select";
import { Badge } from "@/components/ui/badge";
import { CuratedProfile } from "@/data/curatedProfiles";
import { Settings2, User, ChevronDown } from "lucide-react";

interface ExplorerProfile {
  id: string;
  name: string;
  icon?: string;
  settings: any;
}

interface ProfileDropdownProps {
  curatedProfiles: CuratedProfile[];
  userProfiles: ExplorerProfile[];
  activeProfileId: string | null;
  onProfileSelect: (profile: CuratedProfile | ExplorerProfile) => void;
  onOpenSettings?: () => void;
  isOtherCategoryActive?: boolean;
  className?: string;
}

const ProfileDropdown = ({
  curatedProfiles,
  userProfiles,
  activeProfileId,
  onProfileSelect,
  onOpenSettings,
  isOtherCategoryActive = false,
  className = ""
}: ProfileDropdownProps) => {
  const allProfiles = [
    ...curatedProfiles.map(p => ({ ...p, isUserCreated: false })),
    ...userProfiles.map(p => ({ 
      ...p, 
      isUserCreated: true, 
      category: 'user' as const, 
      icon: p.icon || '👤',
      isSeasonBased: false,
      description: 'Custom profile'
    }))
  ];

  const activeProfile = allProfiles.find(p => p.id === activeProfileId);
  const isEmpty = curatedProfiles.length === 0 && userProfiles.length === 0;
  const isUserProfilesEmpty = userProfiles.length === 0 && curatedProfiles.length === 0;
  
  // Check if this category has the active profile
  const hasActiveProfile = activeProfile && (
    (curatedProfiles.length > 0 && curatedProfiles.some(p => p.id === activeProfileId)) ||
    (userProfiles.length > 0 && userProfiles.some(p => p.id === activeProfileId))
  );

  const handleValueChange = (profileId: string) => {
    const profile = allProfiles.find(p => p.id === profileId);
    if (profile) {
      onProfileSelect(profile);
    }
  };

  const handleEmptyClick = () => {
    if (userProfiles.length === 0 && curatedProfiles.length === 0 && onOpenSettings) {
      onOpenSettings();
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {userProfiles.length === 0 && curatedProfiles.length === 0 ? (
        // Empty state - clickable to open settings
        <div 
          onClick={handleEmptyClick}
          className="flex items-center justify-between w-full px-3 py-2 text-sm border border-border rounded-md bg-muted text-muted-foreground cursor-pointer hover:bg-muted/80 transition-colors"
        >
          <span className="whitespace-nowrap">Create your first profile</span>
          <ChevronDown className="h-4 w-4 flex-shrink-0" />
        </div>
      ) : (
        <CustomSelect 
          value={activeProfileId || ''} 
          onValueChange={handleValueChange}
          placeholder={hasActiveProfile ? activeProfile?.name : 'Select Profile'}
          className={`w-full transition-colors ${
            hasActiveProfile
              ? 'bg-emerald-50 border-emerald-300 hover:bg-emerald-100' 
              : 'bg-background border-border hover:bg-accent'
          }`}
        >
          <CustomSelectGroup>
            {/* User Profiles Section */}
            {userProfiles.length > 0 && (
              <>
                <CustomSelectLabel className="px-2 py-1 text-xs font-medium text-muted-foreground">
                  User Profiles
                </CustomSelectLabel>
                {userProfiles.map((profile) => (
                  <CustomSelectItem 
                    key={profile.id} 
                    value={profile.id}
                    className={`cursor-pointer py-2 ${
                      activeProfileId === profile.id 
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200' 
                        : 'hover:bg-accent focus:bg-accent'
                    }`}
                  >
                    <div className="flex items-center gap-2 w-full min-w-0">
                      <span className="text-base flex-shrink-0">{profile.icon || '👤'}</span>
                      <span className="text-sm font-medium truncate">{profile.name}</span>
                    </div>
                  </CustomSelectItem>
                ))}
              </>
            )}
            
            {/* Quick Profiles Section */}
            {curatedProfiles.length > 0 && (
              <>
                {userProfiles.length > 0 && <CustomSelectSeparator />}
                <CustomSelectLabel className="px-2 py-1 text-xs font-medium text-muted-foreground">
                  Quick Profiles
                </CustomSelectLabel>
                {curatedProfiles.map((profile) => (
                  <CustomSelectItem 
                    key={profile.id} 
                    value={profile.id}
                    className={`cursor-pointer py-2 ${
                      activeProfileId === profile.id 
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200' 
                        : 'hover:bg-accent focus:bg-accent'
                    }`}
                  >
                    <div className="flex items-center gap-2 w-full min-w-0">
                      <span className="text-base flex-shrink-0">{profile.icon}</span>
                      <span className="text-sm font-medium truncate">{profile.name}</span>
                    </div>
                  </CustomSelectItem>
                ))}
              </>
            )}
          </CustomSelectGroup>
        </CustomSelect>
      )}
    </div>
  );
};

export default ProfileDropdown;