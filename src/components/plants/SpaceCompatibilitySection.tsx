
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  ArrowRight
} from "lucide-react";
import { PlantPreferences, PlantingSpace } from "@/types";

interface SpaceCompatibilitySectionProps {
  preferences: PlantPreferences;
  space: PlantingSpace;
  plantName: string;
}

interface CompatibilityScore {
  factor: string;
  score: number;
  status: 'excellent' | 'good' | 'poor';
  recommendation?: string;
}

const SpaceCompatibilitySection = ({ preferences, space, plantName }: SpaceCompatibilitySectionProps) => {
  
  const calculateCompatibility = (): CompatibilityScore[] => {
    const scores: CompatibilityScore[] = [];

    // Light compatibility
    const lightScore = calculateLightScore();
    scores.push({
      factor: 'Light Exposure',
      score: lightScore,
      status: lightScore >= 80 ? 'excellent' : lightScore >= 60 ? 'good' : 'poor',
      recommendation: lightScore < 60 ? 'Consider moving to a brighter location' : undefined
    });

    // Space type compatibility (indoor/outdoor)
    const spaceTypeScore = (space.is_indoor && preferences.indoor_suitable) || 
                          (!space.is_indoor && preferences.outdoor_suitable) ? 100 : 30;
    scores.push({
      factor: 'Space Type',
      score: spaceTypeScore,
      status: spaceTypeScore >= 80 ? 'excellent' : spaceTypeScore >= 60 ? 'good' : 'poor',
      recommendation: spaceTypeScore < 60 ? `${plantName} prefers ${preferences.indoor_suitable ? 'indoor' : 'outdoor'} spaces` : undefined
    });

    // Soil compatibility (if applicable)
    if (!space.is_indoor && space.soil_type) {
      const soilScore = preferences.soil_types.includes(space.soil_type) ? 90 : 60;
      scores.push({
        factor: 'Soil Type',
        score: soilScore,
        status: soilScore >= 80 ? 'excellent' : soilScore >= 60 ? 'good' : 'poor',
        recommendation: soilScore < 80 ? 'Consider soil amendments for optimal growth' : undefined
      });
    }

    // Drainage compatibility
    const drainageScore = calculateDrainageScore();
    scores.push({
      factor: 'Drainage',
      score: drainageScore,
      status: drainageScore >= 80 ? 'excellent' : drainageScore >= 60 ? 'good' : 'poor',
      recommendation: drainageScore < 60 ? 'Improve drainage to prevent root rot' : undefined
    });

    // Wind exposure (outdoor only)
    if (!space.is_indoor && space.wind_level) {
      const windScore = calculateWindScore();
      scores.push({
        factor: 'Wind Exposure',
        score: windScore,
        status: windScore >= 80 ? 'excellent' : windScore >= 60 ? 'good' : 'poor',
        recommendation: windScore < 60 ? 'Consider wind protection for this plant' : undefined
      });
    }

    return scores;
  };

  const calculateLightScore = (): number => {
    if (!space.light_type) return 50;
    
    const lightMapping: Record<string, number> = {
      'full_sun': 90,
      'partial_shade': 70,
      'full_shade': 40
    };

    const spaceLight = lightMapping[space.light_type] || 50;
    
    // Check if plant's preferred light types match
    const hasMatchingLight = preferences.light_requirements.types.some(type => {
      if (type.toLowerCase().includes('full sun') && space.light_type === 'full_sun') return true;
      if (type.toLowerCase().includes('part') && space.light_type === 'partial_shade') return true;
      if (type.toLowerCase().includes('shade') && space.light_type === 'full_shade') return true;
      return false;
    });

    return hasMatchingLight ? spaceLight : Math.max(spaceLight - 30, 20);
  };

  const calculateDrainageScore = (): number => {
    if (space.is_indoor) {
      return space.has_drainage ? 85 : 40;
    }
    
    // For outdoor spaces, assume good drainage unless specified otherwise
    return 75;
  };

  const calculateWindScore = (): number => {
    if (!space.wind_level) return 75;
    
    const windTolerance = preferences.wind_tolerance;
    const spaceWind = space.wind_level;
    
    if (windTolerance === 'high') return 90;
    if (windTolerance === 'medium' && spaceWind !== 'high') return 85;
    if (windTolerance === 'low' && spaceWind === 'low') return 90;
    if (windTolerance === 'low' && spaceWind === 'medium') return 60;
    if (windTolerance === 'low' && spaceWind === 'high') return 30;
    
    return 75;
  };

  const compatibilityScores = calculateCompatibility();
  const overallScore = Math.round(
    compatibilityScores.reduce((sum, score) => sum + score.score, 0) / compatibilityScores.length
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'excellent':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'good':
        return <AlertTriangle className="h-5 w-5 text-amber-600" />;
      case 'poor':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'text-green-600';
      case 'good':
        return 'text-amber-600';
      case 'poor':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-xl flex items-center justify-between">
          <span>How I'm Doing in "{space.name}"</span>
          <div className="flex items-center space-x-2">
            <span className={`text-2xl font-bold ${
              overallScore >= 80 ? 'text-green-600' : 
              overallScore >= 60 ? 'text-amber-600' : 
              'text-red-600'
            }`}>
              {overallScore}%
            </span>
            <Badge className={
              overallScore >= 80 ? 'bg-green-100 text-green-800' : 
              overallScore >= 60 ? 'bg-amber-100 text-amber-800' : 
              'bg-red-100 text-red-800'
            }>
              {overallScore >= 80 ? 'Thriving' : overallScore >= 60 ? 'Adapting' : 'Struggling'}
            </Badge>
          </div>
        </CardTitle>
        <p className="text-sm text-gray-600">
          How well this space matches my needs and preferences
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {compatibilityScores.map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(item.status)}
                  <span className="font-medium">{item.factor}</span>
                </div>
                <span className={`font-semibold ${getStatusColor(item.status)}`}>
                  {item.score}%
                </span>
              </div>
              <Progress value={item.score} className="h-2" />
              {item.recommendation && (
                <div className="flex items-center space-x-2 text-sm text-gray-600 p-2">
                  <ArrowRight className="h-4 w-4 text-blue-500" />
                  <span>{item.recommendation}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {overallScore < 70 && (
          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="font-medium text-amber-800 mb-2">
              💡 Consider These Improvements:
            </div>
            <ul className="text-sm text-amber-700 space-y-1">
              <li>• Move to a location that better matches light requirements</li>
              <li>• Improve soil drainage or amend soil composition</li>
              <li>• Provide protection from harsh environmental conditions</li>
              <li>• Consider container gardening for better control</li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SpaceCompatibilitySection;
