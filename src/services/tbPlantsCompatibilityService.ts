import { PlantingSpace } from '@/types';

export interface TBPlantForCompatibility {
  plant_id: number;
  common_name: string | null;
  scientific_name: string | null;
  indoor_outdoor_suitability: string | null;
  container_suitable: string | null;
  light_preferred: string | null;
  light_tolerable: string | null;
  light_avoid: string | null;
  soil_type: string | null;
  soil_drainage: string | null;
  soil_ph: string | null;
  wind_tolerance: string | null;
  humidity_ideal_range: string | null;
  temperature_min_celsius: string | null;
  temperature_max_celsius: string | null;
  drought_tolerance: string | null;
  hardiness_zone_min: number | null;
  hardiness_zone_max: number | null;
  mature_height_cm: string | null;
  mature_width_cm: string | null;
}

export interface CompatibilityResult {
  overallScore: number;
  factors: CompatibilityFactor[];
  recommendation: string;
  level: 'excellent' | 'good' | 'fair' | 'poor';
}

export interface CompatibilityFactor {
  name: string;
  score: number;
  weight: number;
  explanation: string;
  status: 'excellent' | 'good' | 'fair' | 'poor';
}

class TBPlantsCompatibilityService {
  
  /**
   * Main compatibility calculation function
   */
  calculateCompatibility(plant: TBPlantForCompatibility, space: PlantingSpace): CompatibilityResult {
    const factors: CompatibilityFactor[] = [
      this.calculateIndoorOutdoorCompatibility(plant, space),
      this.calculatePlantSizeCompatibility(plant, space),
      this.calculateContainerCompatibility(plant, space),
      this.calculateLightCompatibility(plant, space),
      this.calculateSoilCompatibility(plant, space),
      this.calculateHumidityCompatibility(plant, space),
      this.calculateWindCompatibility(plant, space),
    ];

    // Calculate weighted overall score
    const totalWeight = factors.reduce((sum, factor) => sum + factor.weight, 0);
    let overallScore = Math.round(
      factors.reduce((sum, factor) => sum + (factor.score * factor.weight), 0) / totalWeight
    );

    // Versatility bonus: reward small, container-suitable, both indoor/outdoor plants
    const suitability = this.parseIndoorOutdoorSuitability(plant.indoor_outdoor_suitability);
    const isVersatile = (suitability.indoor === 'good' || suitability.indoor === 'excellent') &&
      (suitability.outdoor === 'good' || suitability.outdoor === 'excellent');
    const containerSuitability = this.parseContainerSuitability(plant.container_suitable);
    const height = this.parseSize(plant.mature_height_cm);
    let bonus = 0;
    if (isVersatile) bonus += 3;
    if (containerSuitability === 'excellent' || containerSuitability === 'good') bonus += 2;
    if (height !== null && height <= 30) bonus += 2;
    overallScore = Math.min(100, overallScore + bonus);

    const level = this.getCompatibilityLevel(overallScore);
    const recommendation = this.generateRecommendation(plant, space, overallScore, factors);

    return {
      overallScore,
      factors,
      recommendation,
      level
    };
  }

  /**
   * Indoor/Outdoor suitability (25% weight)
   */
  private calculateIndoorOutdoorCompatibility(plant: TBPlantForCompatibility, space: PlantingSpace): CompatibilityFactor {
    const suitability = this.parseIndoorOutdoorSuitability(plant.indoor_outdoor_suitability);
    let score = 50; // Default neutral score
    let explanation = '';

    // Check for versatile plants that suit both indoor and outdoor
    const isVersatile = suitability.indoor === 'good' && suitability.outdoor === 'good';

    if (space.is_indoor) {
      if (suitability.indoor === 'excellent') {
        score = 95;
        explanation = 'Perfect for indoor growing';
      } else if (suitability.indoor === 'good') {
        score = isVersatile ? 94 : 82; // Boost versatile plants
        explanation = isVersatile ? 'Versatile plant, excellent for indoor growing' : 'Well-suited for indoor conditions';
      } else if (suitability.indoor === 'fair') {
        score = 60;
        explanation = 'Can adapt to indoor conditions with care';
      } else {
        score = 25;
        explanation = 'Not suitable for indoor growing';
      }
    } else {
      if (suitability.outdoor === 'excellent') {
        score = 95;
        explanation = 'Perfect for outdoor growing';
      } else if (suitability.outdoor === 'good') {
        score = isVersatile ? 94 : 82; // Boost versatile plants
        explanation = isVersatile ? 'Versatile plant, excellent for outdoor growing' : 'Well-suited for outdoor conditions';
      } else if (suitability.outdoor === 'fair') {
        score = 60;
        explanation = 'Can adapt to outdoor conditions with care';
      } else {
        score = 25;
        explanation = 'Not suitable for outdoor growing';
      }
    }

    return {
      name: 'Indoor/Outdoor Suitability',
      score,
      weight: 25,
      explanation,
      status: this.getFactorStatus(score)
    };
  }

  /**
   * Plant size compatibility (25% weight)
   */
  private calculatePlantSizeCompatibility(plant: TBPlantForCompatibility, space: PlantingSpace): CompatibilityFactor {
    const height = this.parseSize(plant.mature_height_cm);
    const width = this.parseSize(plant.mature_width_cm);
    let score = 75; // Default good score
    let explanation = 'Appropriate size for space';

    // Bonus for very small, versatile plants (under 10cm)
    if (height && height <= 10) {
      score = 95;
      explanation = `Perfect compact size (${height}cm tall) - fits anywhere`;
    } else if (height && height <= 30) {
      score = 90;
      explanation = `Excellent small size (${height}cm tall) - very versatile`;
    } else if (height && height <= 50) {
      score = 85;
      explanation = `Good compact size (${height}cm tall) - versatile placement`;
    }

    // Large plants penalty for indoor spaces
    if (space.is_indoor && height && height > 200) {
      score = 15;
      explanation = `Too large for indoor space (${height}cm tall)`;
    } else if (space.is_indoor && height && height > 150) {
      score = 35;
      explanation = `Very large for indoor space (${height}cm tall)`;
    } else if (space.is_indoor && height && height > 100) {
      score = 60;
      explanation = `Large for indoor space (${height}cm tall)`;
    }

    // Container size considerations
    const isContainer = space.pot_type || space.container_material;
    if (isContainer && height && height > 300) {
      score = Math.min(score, 20);
      explanation = `Too large for container growing (${height}cm tall)`;
    } else if (isContainer && height && height > 200) {
      score = Math.min(score, 40);
      explanation = `Very large for container (${height}cm tall)`;
    }

    // Width considerations for containers
    if (isContainer && width && width > 200) {
      score = Math.min(score, 30);
      explanation += ` and wide (${width}cm)`;
    }

    return {
      name: 'Plant Size Compatibility',
      score,
      weight: 25,
      explanation,
      status: this.getFactorStatus(score)
    };
  }

  /**
   * Container suitability (15% weight)
   */
  private calculateContainerCompatibility(plant: TBPlantForCompatibility, space: PlantingSpace): CompatibilityFactor {
    const isContainer = space.pot_type || space.container_material || space.container_height;
    let score = 50;
    let explanation = '';

    if (!isContainer) {
      // Ground planting - check if plant is container suitable for bonus
      const containerSuitability = this.parseContainerSuitability(plant.container_suitable);
      if (containerSuitability === 'excellent' || containerSuitability === 'good') {
        score = 90; // Bonus for versatile plants that work in ground too
        explanation = 'Versatile plant, excellent for ground planting';
      } else {
        score = 80;
        explanation = 'Good for ground planting';
      }
    } else {
      // Container planting
      const containerSuitability = this.parseContainerSuitability(plant.container_suitable);
      
      if (containerSuitability === 'excellent') {
        score = 98; // Boost excellent container plants
        explanation = 'Excellent for container growing';
      } else if (containerSuitability === 'good') {
        score = 88; // Boost good container plants
        explanation = 'Well-suited for containers';
      } else if (containerSuitability === 'fair') {
        score = 60;
        explanation = 'Can grow in containers with proper care';
      } else {
        score = 25;
        explanation = 'Not suitable for container growing';
      }
    }

    return {
      name: 'Container Suitability',
      score,
      weight: 15,
      explanation,
      status: this.getFactorStatus(score)
    };
  }

  /**
   * Light compatibility (20% weight)
   */
  private calculateLightCompatibility(plant: TBPlantForCompatibility, space: PlantingSpace): CompatibilityFactor {
    const preferred = this.parseLightRequirements(plant.light_preferred);
    const tolerable = this.parseLightRequirements(plant.light_tolerable);
    const avoid = this.parseLightRequirements(plant.light_avoid);
    
    const spaceLight = this.standardizeSpaceLightType(space.light_type);
    
    let score = 50;
    let explanation = '';

    if (avoid.includes(spaceLight)) {
      score = 25;
      explanation = `Avoid ${spaceLight} conditions`;
    } else if (preferred.includes(spaceLight)) {
      score = 95;
      explanation = `Prefers ${spaceLight} conditions`;
    } else if (tolerable.includes(spaceLight)) {
      score = 88; // Boost tolerable matches
      explanation = `Can tolerate ${spaceLight} conditions`;
    } else {
      // Enhanced logic for "Partial Sun" plants
      if (preferred.includes('partial_shade')) {
        if (spaceLight === 'full_sun') {
          score = 88; // Partial sun plants can handle full sun reasonably well
          explanation = 'Can adapt to full sun (prefers partial shade)';
        } else if (spaceLight === 'shade') {
          score = 90; // Good match for shade
          explanation = 'Good match for shaded conditions';
        }
      } else if (preferred.includes('full_sun') && spaceLight === 'partial_shade') {
        score = 75; // Full sun plants can adapt to partial shade
        explanation = 'Can adapt to partial shade (prefers full sun)';
      } else {
        score = 68; // Improved neutral compatibility
        explanation = `Adaptable to ${spaceLight} conditions`;
      }
    }

    return {
      name: 'Light Requirements',
      score,
      weight: 20,
      explanation,
      status: this.getFactorStatus(score)
    };
  }

  /**
   * Soil compatibility (15% weight)
   */
  private calculateSoilCompatibility(plant: TBPlantForCompatibility, space: PlantingSpace): CompatibilityFactor {
    // Start from a positive baseline; soil is often adjustable
    let score = space.is_indoor ? 75 : 65;
    let explanation = space.is_indoor ? 'Indoor/container mixes are flexible' : 'Soil compatibility assessment';

    // Soil type matching
    const plantSoilTypes = this.parseSoilTypes(plant.soil_type);
    const spaceSoilType = space.soil_type;

    if (spaceSoilType && plantSoilTypes.length > 0) {
      if (plantSoilTypes.includes(spaceSoilType)) {
        score += 20;
        explanation = `Good match: ${spaceSoilType} soil`;
      } else {
        score -= 5;
        explanation = `Soil type mismatch: prefers ${plantSoilTypes.join(', ')}`;
      }
    } else if (!spaceSoilType && space.is_indoor) {
      explanation = 'Soil unspecified; indoor potting mixes are usually fine';
    }

    // Drainage compatibility
    const drainageNeeds = this.parseDrainageNeeds(plant.soil_drainage);
    const spaceHasDrainage = space.has_drainage || space.container_has_drainage;

    if (drainageNeeds === 'well-drained' && spaceHasDrainage) {
      score += 15;
    } else if (drainageNeeds === 'well-drained' && !spaceHasDrainage) {
      score -= 15;
      explanation += '; needs better drainage';
    }

    // pH compatibility
    const phRange = this.parsePHRange(plant.soil_ph);
    if (space.soil_ph && phRange.min && phRange.max) {
      if (space.soil_ph >= phRange.min && space.soil_ph <= phRange.max) {
        score += 10;
      } else {
        score -= 10;
        explanation += `; pH mismatch (needs ${phRange.min}-${phRange.max})`;
      }
    }

    score = Math.max(20, Math.min(95, score));

    return {
      name: 'Soil Compatibility',
      score,
      weight: 15,
      explanation,
      status: this.getFactorStatus(score)
    };
  }

  /**
   * Humidity compatibility (5% weight)
   */
  private calculateHumidityCompatibility(plant: TBPlantForCompatibility, space: PlantingSpace): CompatibilityFactor {
    const humidityRange = this.parseHumidityRange(plant.humidity_ideal_range);
    let score = 70;
    let explanation = 'Humidity compatibility';

    if (space.is_indoor) {
      if (space.is_humid_room && humidityRange.min && humidityRange.min > 60) {
        score = 85;
        explanation = 'High humidity room matches plant needs';
      } else if (!space.is_humid_room && humidityRange.max && humidityRange.max < 60) {
        score = 80;
        explanation = 'Normal indoor humidity suitable';
      } else if (space.is_humid_room && humidityRange.max && humidityRange.max < 50) {
        score = 40;
        explanation = 'May be too humid for this plant';
      } else {
        score = 70;
        explanation = 'Moderate humidity compatibility';
      }
    }

    return {
      name: 'Humidity Requirements',
      score,
      weight: 5,
      explanation,
      status: this.getFactorStatus(score)
    };
  }

  /**
   * Wind tolerance (5% weight)
   */
  private calculateWindCompatibility(plant: TBPlantForCompatibility, space: PlantingSpace): CompatibilityFactor {
    const windTolerance = this.parseWindTolerance(plant.wind_tolerance);
    let score = 70;
    let explanation = 'Wind compatibility';

    if (space.is_indoor) {
      const draftLevel = space.draft_level;
      if (windTolerance === 'low' && draftLevel === 'low') {
        score = 85;
        explanation = 'Low draft environment suitable';
      } else if (windTolerance === 'high' && draftLevel === 'high') {
        score = 80;
        explanation = 'Can handle drafty conditions';
      } else if (windTolerance === 'low' && draftLevel === 'high') {
        score = 35;
        explanation = 'May struggle with drafts';
      }
    } else {
      const windLevel = space.wind_level;
      if (windTolerance === 'high' && windLevel === 'high') {
        score = 90;
        explanation = 'Excellent wind tolerance';
      } else if (windTolerance === 'low' && windLevel === 'low') {
        score = 85;
        explanation = 'Protected from strong winds';
      } else if (windTolerance === 'low' && windLevel === 'high') {
        score = 30;
        explanation = 'Needs wind protection';
      }
    }

    return {
      name: 'Wind Tolerance',
      score,
      weight: 5,
      explanation,
      status: this.getFactorStatus(score)
    };
  }

  // Parsing and standardization methods

  private parseIndoorOutdoorSuitability(suitability: string | null): { indoor: string; outdoor: string } {
    if (!suitability) return { indoor: 'fair', outdoor: 'fair' };
    
    const lower = suitability.toLowerCase();
    
    // Handle specific patterns found in tb_plants data
    if (lower.includes('outdoor preferred') || lower.includes('outdoor primarily')) {
      return { indoor: 'poor', outdoor: 'excellent' };
    }
    if (lower.includes('indoor preferred') || lower.includes('indoor primarily')) {
      return { indoor: 'excellent', outdoor: 'poor' };
    }
    if (lower === 'outdoor' || lower.includes('outdoor only') || lower.includes('garden only')) {
      return { indoor: 'poor', outdoor: 'excellent' };
    }
    if (lower === 'indoor' || lower.includes('indoor only') || lower.includes('houseplant')) {
      return { indoor: 'excellent', outdoor: 'poor' };
    }
    if (lower.includes('both') || lower.includes('versatile') || lower.includes('indoor and outdoor') || 
        lower.includes('both indoor/outdoor')) {
      return { indoor: 'good', outdoor: 'good' };
    }
    
    // Default
    return { indoor: 'fair', outdoor: 'fair' };
  }

  private parseContainerSuitability(suitable: string | null): string {
    if (!suitable) return 'fair';
    
    const lower = suitable.toLowerCase();
    if (lower.includes('excellent') || lower.includes('ideal')) return 'excellent';
    if (lower.includes('good') || lower.includes('suitable')) return 'good';
    if (lower.includes('poor') || lower.includes('not suitable')) return 'poor';
    
    return 'fair';
  }

  private parseLightRequirements(lightReq: string | null): string[] {
    if (!lightReq) return [];
    
    const lower = lightReq.toLowerCase();
    const types: string[] = [];
    
    if (lower.includes('full sun')) types.push('full_sun');
    if (lower.includes('partial sun') || lower.includes('partial shade')) types.push('partial_shade');
    if (lower.includes('shade') && !lower.includes('partial')) types.push('shade');
    if (lower.includes('indirect')) types.push('indirect');
    
    return types;
  }

  private standardizeSpaceLightType(lightType: string | null): string {
    if (!lightType) {
      // Default assumptions when light type is not specified
      return 'partial_shade'; // Conservative default
    }
    return lightType.toLowerCase().replace(' ', '_');
  }

  private parseSoilTypes(soilType: string | null): string[] {
    if (!soilType) return [];
    
    return soilType
      .toLowerCase()
      .split(/[,;]/)
      .map(type => type.trim())
      .filter(type => type.length > 0);
  }

  private parseDrainageNeeds(drainage: string | null): string {
    if (!drainage) return 'moderate';
    
    const lower = drainage.toLowerCase();
    if (lower.includes('well') || lower.includes('good')) return 'well-drained';
    if (lower.includes('poor') || lower.includes('slow')) return 'poor-drainage';
    
    return 'moderate';
  }

  private parsePHRange(ph: string | null): { min: number | null; max: number | null } {
    if (!ph) return { min: null, max: null };
    
    // Extract numbers from pH string (e.g., "6.0-7.5", "acidic (5.5-6.5)")
    const numbers = ph.match(/\d+\.?\d*/g);
    if (!numbers || numbers.length === 0) return { min: null, max: null };
    
    if (numbers.length === 1) {
      const value = parseFloat(numbers[0]);
      return { min: value - 0.5, max: value + 0.5 };
    }
    
    return {
      min: parseFloat(numbers[0]),
      max: parseFloat(numbers[numbers.length - 1])
    };
  }

  private parseHumidityRange(humidity: string | null): { min: number | null; max: number | null } {
    if (!humidity) return { min: null, max: null };
    
    // Extract percentages (e.g., "40-60%", "high (>70%)")
    const numbers = humidity.match(/\d+/g);
    if (!numbers) return { min: null, max: null };
    
    if (numbers.length === 1) {
      const value = parseInt(numbers[0]);
      return { min: value - 10, max: value + 10 };
    }
    
    return {
      min: parseInt(numbers[0]),
      max: parseInt(numbers[numbers.length - 1])
    };
  }

  private parseWindTolerance(tolerance: string | null): string {
    if (!tolerance) return 'moderate';
    
    const lower = tolerance.toLowerCase();
    if (lower.includes('high') || lower.includes('strong') || lower.includes('excellent')) return 'high';
    if (lower.includes('low') || lower.includes('weak') || lower.includes('sensitive') || lower.includes('poor')) return 'low';
    
    return 'moderate';
  }

  private parseSize(sizeStr: string | null): number | null {
    if (!sizeStr) return null;
    
    // Extract first number from string (e.g., "300-700" -> 300, "500cm" -> 500)
    const match = sizeStr.match(/\d+/);
    return match ? parseInt(match[0]) : null;
  }

  private getFactorStatus(score: number): 'excellent' | 'good' | 'fair' | 'poor' {
    if (score >= 80) return 'excellent';
    if (score >= 70) return 'good';
    if (score >= 50) return 'fair';
    return 'poor';
  }

  private getCompatibilityLevel(score: number): 'excellent' | 'good' | 'fair' | 'poor' {
    if (score >= 80) return 'excellent';
    if (score >= 70) return 'good';
    if (score >= 50) return 'fair';
    return 'poor';
  }

  private generateRecommendation(
    plant: TBPlantForCompatibility, 
    space: PlantingSpace, 
    score: number, 
    factors: CompatibilityFactor[]
  ): string {
    const plantName = plant.common_name || plant.scientific_name || 'This plant';
    const spaceName = space.name;
    
    if (score >= 80) {
      return `${plantName} is an excellent match for ${spaceName}. All key factors align well.`;
    } else if (score >= 70) {
      return `${plantName} is a good match for ${spaceName}. Minor adjustments may optimize growth.`;
    } else if (score >= 50) {
      const poorFactors = factors.filter(f => f.status === 'poor');
      const concerns = poorFactors.map(f => f.name.toLowerCase()).join(', ');
      return `${plantName} can work in ${spaceName} but may need extra attention with ${concerns}.`;
    } else {
      const majorIssues = factors.filter(f => f.status === 'poor').slice(0, 2);
      const issues = majorIssues.map(f => f.name.toLowerCase()).join(' and ');
      return `${plantName} is not ideal for ${spaceName} due to ${issues}. Consider a different space or plant.`;
    }
  }
}

export const tbPlantsCompatibilityService = new TBPlantsCompatibilityService();