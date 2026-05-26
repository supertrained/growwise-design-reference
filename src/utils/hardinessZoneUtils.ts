export type HardinessCompatibility = 'match' | 'mismatch' | 'unknown';

export interface HardinessZoneResult {
  status: HardinessCompatibility;
  plantZoneRange: string | null;
  userZone: string | null;
}

/**
 * Extracts the numeric part from a hardiness zone string
 * Examples: "4a" -> 4, "11b" -> 11, "9" -> 9
 */
export const extractZoneNumber = (zone: string): number | null => {
  if (!zone) return null;
  const match = zone.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : null;
};

/**
 * Formats the plant hardiness zone range for display
 */
export const formatPlantZoneRange = (minZone: number | null, maxZone: number | null): string | null => {
  if (minZone === null || maxZone === null) return null;
  if (minZone === maxZone) return `Zone ${minZone}`;
  return `Zones ${minZone}-${maxZone}`;
};

/**
 * Compares user's hardiness zone with plant's zone requirements
 */
export const checkHardinessCompatibility = (
  userHardinessZone: string | null | undefined,
  plantMinZone: number | null | undefined,
  plantMaxZone: number | null | undefined
): HardinessZoneResult => {
  console.log('🌡️ Checking hardiness compatibility:', {
    userZone: userHardinessZone,
    plantMinZone,
    plantMaxZone
  });

  // Handle missing user zone
  if (!userHardinessZone || userHardinessZone.trim() === '') {
    console.log('❓ No user zone provided - returning unknown');
    return {
      status: 'unknown',
      plantZoneRange: formatPlantZoneRange(plantMinZone || null, plantMaxZone || null),
      userZone: null
    };
  }

  // Handle missing or invalid plant zone data
  if (plantMinZone === null || plantMinZone === undefined || 
      plantMaxZone === null || plantMaxZone === undefined ||
      typeof plantMinZone !== 'number' || typeof plantMaxZone !== 'number') {
    console.log('❓ Invalid plant zone data - returning unknown');
    return {
      status: 'unknown',
      plantZoneRange: null,
      userZone: userHardinessZone
    };
  }

  const userZoneNumber = extractZoneNumber(userHardinessZone);
  console.log('🔍 Extracted user zone number:', userZoneNumber);
  
  if (userZoneNumber === null || isNaN(userZoneNumber)) {
    console.log('❓ Could not extract valid zone number - returning unknown');
    return {
      status: 'unknown',
      plantZoneRange: formatPlantZoneRange(plantMinZone, plantMaxZone),
      userZone: userHardinessZone
    };
  }

  // Ensure plant zones are valid numbers
  if (plantMinZone > plantMaxZone) {
    console.warn('⚠️ Plant min zone greater than max zone - swapping');
    [plantMinZone, plantMaxZone] = [plantMaxZone, plantMinZone];
  }

  const isCompatible = userZoneNumber >= plantMinZone && userZoneNumber <= plantMaxZone;
  const finalStatus = isCompatible ? 'match' : 'mismatch';
  
  console.log('🎯 Compatibility result:', {
    userZoneNumber,
    plantRange: `${plantMinZone}-${plantMaxZone}`,
    isCompatible,
    finalStatus
  });

  // Defensive check: verify the logic is mathematically correct
  if (finalStatus === 'match' && (userZoneNumber < plantMinZone || userZoneNumber > plantMaxZone)) {
    console.error('❌ LOGIC ERROR: Match status but zone is outside range!', {
      userZoneNumber,
      plantMinZone,
      plantMaxZone,
      calculatedStatus: finalStatus
    });
    // Force correct status
    return {
      status: 'mismatch',
      plantZoneRange: formatPlantZoneRange(plantMinZone, plantMaxZone),
      userZone: userHardinessZone
    };
  }

  if (finalStatus === 'mismatch' && (userZoneNumber >= plantMinZone && userZoneNumber <= plantMaxZone)) {
    console.error('❌ LOGIC ERROR: Mismatch status but zone is inside range!', {
      userZoneNumber,
      plantMinZone,
      plantMaxZone,
      calculatedStatus: finalStatus
    });
    // Force correct status
    return {
      status: 'match',
      plantZoneRange: formatPlantZoneRange(plantMinZone, plantMaxZone),
      userZone: userHardinessZone
    };
  }

  return {
    status: finalStatus,
    plantZoneRange: formatPlantZoneRange(plantMinZone, plantMaxZone),
    userZone: userHardinessZone
  };
};