import React from 'react';
import { Card } from '@/components/ui/card';
import { SeasonalData } from '@/hooks/useSeasonalData';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { formatSeasonWithPhase } from '@/utils/enhancedSeasonUtils';

interface SeasonalTimelineProps {
  seasonalData: SeasonalData;
}

const SeasonalTimeline = ({ seasonalData }: SeasonalTimelineProps) => {
  const { seasonInfo, timelinePosition, seasons, isLoading, error } = seasonalData;

  if (isLoading) {
    return (
      <Card className="p-4">
        <div className="space-y-3">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-16 w-full" />
        </div>
      </Card>
    );
  }

  if (error || !seasonInfo) {
    return (
      <Card className="p-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <AlertCircle className="h-4 w-4" />
          <span className="text-sm">
            {error || 'Seasonal timeline unavailable'}
          </span>
        </div>
      </Card>
    );
  }

  const getSeasonColor = (seasonId: string) => {
    switch (seasonId) {
      case 'spring':
        return 'from-emerald-200 to-green-300';
      case 'summer':
        return 'from-yellow-200 to-orange-300';
      case 'fall':
        return 'from-orange-200 to-red-300';
      case 'winter':
        return 'from-blue-200 to-indigo-300';
      default:
        return 'from-gray-200 to-gray-300';
    }
  };

  const getSeasonTextColor = (seasonId: string) => {
    switch (seasonId) {
      case 'spring':
        return 'text-emerald-700';
      case 'summer':
        return 'text-yellow-700';
      case 'fall':
        return 'text-orange-700';
      case 'winter':
        return 'text-blue-700';
      default:
        return 'text-gray-700';
    }
  };

  return (
    <Card className="p-4">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium text-foreground">Seasonal Timeline</h3>
          </div>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-6 px-2 text-xs"
                  onClick={(e) => {
                    // Prevent event bubbling and trigger tooltip on mobile
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onTouchStart={(e) => {
                    // Trigger tooltip on touch for mobile
                    e.preventDefault();
                  }}
                >
                  {seasonInfo.hemisphere === 'southern' ? 'Southern' : 'Northern'} Hemisphere
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="text-xs">
                <p>Based on your garden location</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Background timeline */}
          <div className="flex h-12 rounded-lg overflow-hidden">
            {seasons.map((season, index) => (
              <div
                key={season.id}
                className={`flex-1 bg-gradient-to-r ${getSeasonColor(season.id)} relative`}
              >
                {/* Season content */}
                <div className="flex flex-col items-center justify-center h-full p-1">
                  <div className="text-lg leading-none">{season.icon}</div>
                  <div className={`text-xs font-medium ${getSeasonTextColor(season.id)} hidden sm:block`}>
                    {season.label}
                  </div>
                </div>
                
                {/* Season divider */}
                {index < seasons.length - 1 && (
                  <div className="absolute right-0 top-0 bottom-0 w-px bg-white/30" />
                )}
              </div>
            ))}
          </div>

          {/* Current position marker */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-primary shadow-lg rounded-full transition-all duration-500 ease-out"
            style={{ left: `${timelinePosition}%`, transform: 'translateX(-50%)' }}
          >
            {/* Marker top indicator */}
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
              <div className="w-3 h-3 bg-primary rounded-full border-2 border-background shadow-sm" />
            </div>
          </div>
        </div>

        {/* Season information */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span>
              <span className="font-medium">{formatSeasonWithPhase(seasonInfo.currentSeason, seasonInfo.phase)}</span>
              <span className="hidden sm:inline"> • {seasonInfo.currentSeason.months}</span>
            </span>
            <span className="hidden md:inline">
              Day {seasonInfo.daysIntoSeason} of {seasonInfo.totalSeasonDays}
            </span>
          </div>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <span 
                  className="cursor-help"
                  onClick={(e) => {
                    // Prevent event bubbling and trigger tooltip on mobile
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onTouchStart={(e) => {
                    // Trigger tooltip on touch for mobile
                    e.preventDefault();
                  }}
                >
                  {seasonInfo.daysUntilNextSeason} days until {seasonInfo.nextSeason.label}
                </span>
              </TooltipTrigger>
              <TooltipContent>
                <div className="text-center">
                  <p className="font-medium">{Math.round(seasonInfo.progressPercent)}% through {seasonInfo.currentSeason.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Currently in {seasonInfo.phase} {seasonInfo.currentSeason.label.toLowerCase()}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {seasonInfo.nextSeason.label} starts {seasonInfo.nextSeason.months}
                  </p>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
    </Card>
  );
};

export default SeasonalTimeline;