import { SeasonOption, Hemisphere, getHemisphereFromLatitude, getSeasonalMonths } from './seasonUtils';

export interface SeasonTransition {
  season: string;
  date: Date;
  dayOfYear: number;
}

export interface CurrentSeasonInfo {
  currentSeason: SeasonOption;
  progressPercent: number;
  daysIntoSeason: number;
  totalSeasonDays: number;
  nextSeason: SeasonOption;
  daysUntilNextSeason: number;
  hemisphere: Hemisphere;
  phase: 'early' | 'mid' | 'late';
}

/**
 * Get season transition dates for a given year and hemisphere
 */
export const getSeasonTransitions = (year: number, hemisphere: Hemisphere): SeasonTransition[] => {
  if (hemisphere === 'southern') {
    // Southern hemisphere: Summer starts Dec 1 (spans year boundary)
    return [
      { season: 'spring', date: new Date(year, 8, 1), dayOfYear: 244 }, // Sep 1
      { season: 'summer', date: new Date(year, 11, 1), dayOfYear: 335 }, // Dec 1 (wrap-around season)
      { season: 'fall', date: new Date(year, 2, 1), dayOfYear: 60 },    // Mar 1
      { season: 'winter', date: new Date(year, 5, 1), dayOfYear: 152 }, // Jun 1
    ];
  }
  
  // Northern hemisphere: Winter starts Dec 1 (spans year boundary)
  return [
    { season: 'spring', date: new Date(year, 2, 1), dayOfYear: 60 },   // Mar 1
    { season: 'summer', date: new Date(year, 5, 1), dayOfYear: 152 },  // Jun 1
    { season: 'fall', date: new Date(year, 8, 1), dayOfYear: 244 },    // Sep 1
    { season: 'winter', date: new Date(year, 11, 1), dayOfYear: 335 }, // Dec 1 (wrap-around season)
  ];
};

/**
 * Get the day of year (1-365/366)
 */
export const getDayOfYear = (date: Date): number => {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
};

/**
 * Calculate current season information based on user's location and timezone
 */
export const getCurrentSeasonInfo = (
  userTimezone: string,
  latitude: number,
  currentDate: Date = new Date()
): CurrentSeasonInfo => {
  const hemisphere = getHemisphereFromLatitude(latitude);
  const seasons = getSeasonalMonths(hemisphere);
  const year = currentDate.getFullYear();
  const transitions = getSeasonTransitions(year, hemisphere);
  const currentDayOfYear = getDayOfYear(currentDate);
  
  // Find current season - handle both hemispheres correctly
  let currentSeasonIndex = 0;
  let nextSeasonIndex = 1;
  
  // Determine which season is the wrap-around season based on hemisphere
  const wrapAroundSeasonIndex = hemisphere === 'southern' ? 1 : 3; // Summer for Southern, Winter for Northern
  
  for (let i = 0; i < transitions.length; i++) {
    const nextIndex = (i + 1) % transitions.length;
    const transition = transitions[i];
    const nextTransition = transitions[nextIndex];
    
    if (i === wrapAroundSeasonIndex) {
      // Handle year wrap-around season (Summer for Southern, Winter for Northern)
      if (currentDayOfYear >= transition.dayOfYear || currentDayOfYear < nextTransition.dayOfYear) {
        currentSeasonIndex = i;
        nextSeasonIndex = nextIndex;
        break;
      }
    } else {
      if (currentDayOfYear >= transition.dayOfYear && currentDayOfYear < nextTransition.dayOfYear) {
        currentSeasonIndex = i;
        nextSeasonIndex = nextIndex;
        break;
      }
    }
  }
  
  const currentSeason = seasons.find(s => s.id === transitions[currentSeasonIndex].season)!;
  const nextSeason = seasons.find(s => s.id === transitions[nextSeasonIndex].season)!;
  const currentTransition = transitions[currentSeasonIndex];
  const nextTransition = transitions[nextSeasonIndex];
  
  // Calculate progress within current season
  let daysIntoSeason: number;
  let totalSeasonDays: number;
  
  if (currentSeasonIndex === wrapAroundSeasonIndex) {
    // Handle wrap-around season (Summer for Southern, Winter for Northern)
    if (currentDayOfYear >= currentTransition.dayOfYear) {
      // We're in the first part of the wrap-around season (Dec onwards)
      daysIntoSeason = currentDayOfYear - currentTransition.dayOfYear;
      totalSeasonDays = (365 - currentTransition.dayOfYear) + nextTransition.dayOfYear;
    } else {
      // We're in the second part of the wrap-around season (Jan-Feb/Mar)
      daysIntoSeason = (365 - currentTransition.dayOfYear) + currentDayOfYear;
      totalSeasonDays = (365 - currentTransition.dayOfYear) + nextTransition.dayOfYear;
    }
  } else {
    // Regular season calculation
    daysIntoSeason = currentDayOfYear - currentTransition.dayOfYear;
    totalSeasonDays = nextTransition.dayOfYear - currentTransition.dayOfYear;
  }
  
  const progressPercent = Math.min(100, (daysIntoSeason / totalSeasonDays) * 100);
  const daysUntilNextSeason = totalSeasonDays - daysIntoSeason;
  const phase = getSeasonPhase(progressPercent);
  
  return {
    currentSeason,
    progressPercent,
    daysIntoSeason,
    totalSeasonDays,
    nextSeason,
    daysUntilNextSeason,
    hemisphere,
    phase,
  };
};

/**
 * Determine the phase of the current season (early, mid, late)
 */
export const getSeasonPhase = (progressPercent: number): 'early' | 'mid' | 'late' => {
  if (progressPercent < 33.33) return 'early';
  if (progressPercent < 66.67) return 'mid';
  return 'late';
};

/**
 * Format season label with phase (e.g., "Early Winter", "Mid Summer")
 */
export const formatSeasonWithPhase = (season: SeasonOption, phase: 'early' | 'mid' | 'late'): string => {
  const phaseLabel = phase.charAt(0).toUpperCase() + phase.slice(1);
  return `${phaseLabel} ${season.label}`;
};

/**
 * Get the position percentage for the season marker on the timeline (0-100)
 */
export const getSeasonTimelinePosition = (seasonInfo: CurrentSeasonInfo): number => {
  const seasons = getSeasonalMonths(seasonInfo.hemisphere);
  const currentSeasonIndex = seasons.findIndex(s => s.id === seasonInfo.currentSeason.id);
  
  // Each season takes up 25% of the timeline
  const seasonStartPercent = currentSeasonIndex * 25;
  const seasonProgressPercent = (seasonInfo.progressPercent / 100) * 25;
  
  return seasonStartPercent + seasonProgressPercent;
};