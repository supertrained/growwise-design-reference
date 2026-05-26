import React from 'react';
import { CheckCircle, XCircle, HelpCircle } from 'lucide-react';
import { HardinessZoneResult, extractZoneNumber } from '@/utils/hardinessZoneUtils';

interface HardinessZoneCompatibilityBadgeProps {
  compatibility: HardinessZoneResult;
  className?: string;
  locationName?: string | null;
}

const HardinessZoneCompatibilityBadge: React.FC<HardinessZoneCompatibilityBadgeProps> = ({ 
  compatibility, 
  className = '',
  locationName
}) => {
  // Add debugging to track what status we're receiving
  console.log('🏷️ Badge rendering with compatibility:', compatibility);

  // Validate the compatibility status is mathematically correct
  React.useEffect(() => {
    if (compatibility.status === 'match' && compatibility.userZone && compatibility.plantZoneRange) {
      const userNum = extractZoneNumber(compatibility.userZone);
      const rangeMatch = compatibility.plantZoneRange.match(/Zones?\s*(\d+)(?:-(\d+))?/);
      
      if (userNum && rangeMatch) {
        const minZone = parseInt(rangeMatch[1]);
        const maxZone = rangeMatch[2] ? parseInt(rangeMatch[2]) : minZone;
        
        const shouldBeMatch = userNum >= minZone && userNum <= maxZone;
        
        if (!shouldBeMatch) {
          console.error('🚨 BADGE VALIDATION ERROR: Match status is incorrect!', {
            displayedStatus: 'match',
            userZone: compatibility.userZone,
            userZoneNumber: userNum,
            plantZoneRange: compatibility.plantZoneRange,
            plantMinZone: minZone,
            plantMaxZone: maxZone,
            shouldActuallyBe: 'mismatch'
          });
        }
      }
    }
  }, [compatibility]);

  const getStatusConfig = () => {
    // Force mismatch status to always be red - no exceptions
    if (compatibility.status === 'mismatch') {
      console.log('🔴 Forcing red mismatch badge');
      return {
        icon: XCircle,
        bgColor: 'bg-red-500/75',
        textColor: 'text-white',
        borderColor: 'border-red-400/60',
        label: locationName ? `${locationName} Mismatch` : 'Zone Mismatch'
      };
    }

    switch (compatibility.status) {
      case 'match':
        return {
          icon: CheckCircle,
          bgColor: 'bg-green-500/75',
          textColor: 'text-white',
          borderColor: 'border-green-400/60',
          label: locationName ? `${locationName} Compatible` : 'Zone Compatible'
        };
      case 'unknown':
      default:
        return {
          icon: HelpCircle,
          bgColor: 'bg-gray-500/75',
          textColor: 'text-white',
          borderColor: 'border-gray-400/60',
          label: 'Zone Unknown'
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  const getDisplayText = () => {
    if (compatibility.status === 'unknown' && !compatibility.plantZoneRange) {
      return config.label;
    }
    if (compatibility.plantZoneRange) {
      return `${config.label} (${compatibility.plantZoneRange})`;
    }
    return config.label;
  };

  // Separate base classes from status-specific classes to prevent override
  const baseClasses = "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium shadow-sm";
  const statusClasses = `${config.bgColor} ${config.textColor} ${config.borderColor}`;
  
  // Filter custom className to only include safe classes (backdrop-blur effects, transforms, etc.)
  const safeCustomClasses = className
    .split(' ')
    .filter(cls => 
      cls.includes('backdrop-blur') || 
      cls.includes('transform') || 
      cls.includes('transition') ||
      cls.includes('duration') ||
      cls.includes('ease') ||
      cls.includes('scale') ||
      cls.includes('rotate') ||
      cls.includes('translate') ||
      cls.includes('opacity') ||
      cls.includes('drop-shadow') ||
      cls.includes('blur') ||
      cls === '' // Keep empty strings to avoid issues
    )
    .join(' ');

  return (
    <div className={`${baseClasses} ${statusClasses} ${safeCustomClasses}`.trim()}>
      <Icon className="h-3 w-3" />
      <span>{getDisplayText()}</span>
    </div>
  );
};

export default HardinessZoneCompatibilityBadge;