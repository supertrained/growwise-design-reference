import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CuratedProfile } from "@/data/curatedProfiles";

interface ExplorerProfile {
  id: string;
  name: string;
  settings: any;
}

interface ProfileChipsProps {
  curatedProfiles: CuratedProfile[];
  userProfiles: ExplorerProfile[];
  activeProfileId: string | null;
  onProfileSelect: (profile: CuratedProfile | ExplorerProfile) => void;
  className?: string;
}

const ProfileChips = ({
  curatedProfiles,
  userProfiles,
  activeProfileId,
  onProfileSelect,
  className = ""
}: ProfileChipsProps) => {
  const allProfiles = [
    ...curatedProfiles.map(p => ({ ...p, isUserCreated: false })),
    ...userProfiles.map(p => ({ 
      ...p, 
      isUserCreated: true, 
      category: 'user' as const, 
      icon: '👤',
      isSeasonBased: false
    }))
  ];

  return (
    <div className={`w-full ${className}`}>
      <ScrollArea className="w-full">
        <div className="flex gap-2 pb-2 px-1">
          {allProfiles.map((profile) => {
            const isActive = activeProfileId === profile.id;
            
            return (
              <Button
                key={profile.id}
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => onProfileSelect(profile)}
                className={`
                  flex-shrink-0 h-8 px-3 text-xs font-medium transition-all duration-200
                  ${isActive 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'bg-background hover:bg-accent hover:text-accent-foreground border-border'
                  }
                  ${profile.isUserCreated ? 'border-dashed' : ''}
                `}
              >
                <span className="mr-1.5 text-sm">{profile.icon}</span>
                <span className="truncate max-w-24">{profile.name}</span>
                {profile.isSeasonBased && (
                  <Badge 
                    variant="secondary" 
                    className="ml-1.5 h-4 px-1 text-[10px] bg-accent/50"
                  >
                    seasonal
                  </Badge>
                )}
              </Button>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
};

export default ProfileChips;