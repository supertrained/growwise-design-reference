import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, AlertTriangle, Heart, Users } from "lucide-react";
import { organizePlantData, formatPropertyValue } from "@/utils/plantDataOrganizer";

interface EnhancedPlantSafetyTabProps {
  plantDetails: any;
  hasRealData: boolean;
}

const EnhancedPlantSafetyTab = ({ plantDetails, hasRealData }: EnhancedPlantSafetyTabProps) => {
  if (!plantDetails?.raw_data) {
    return (
      <div className="text-center text-muted-foreground py-8">
        <Shield className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
        <p className="text-base leading-6 text-foreground">Safety information not available</p>
        <p className="text-sm leading-5 text-muted-foreground">Plant data not found</p>
      </div>
    );
  }

  // Get organized plant data
  const organizedData = organizePlantData(plantDetails.raw_data);
  const safetySection = organizedData.find(section => section.sectionName === 'Safety Information');

  if (!safetySection || safetySection.properties.length === 0) {
    return (
      <div className="text-center py-8">
        <Shield className="h-12 w-12 mx-auto mb-4 text-green-500" />
        <p className="text-base leading-6 text-foreground">No specific safety concerns noted</p>
        <p className="text-sm leading-5 text-muted-foreground">This plant appears to be generally safe</p>
      </div>
    );
  }

  // Organize safety properties
  const petSafety = safetySection.properties.find(prop => prop.key === 'toxicity_pets');
  const humanSafety = safetySection.properties.find(prop => prop.key === 'toxicity_humans');
  const safetyNotes = safetySection.properties.find(prop => prop.key === 'toxicity_notes');

  const getSafetyInfo = (toxicity: string) => {
    if (!toxicity) return { color: 'text-green-600', icon: '✅', level: 'safe' };
    
    const lowercaseToxicity = toxicity.toLowerCase();
    
    // Check for non-toxic first
    if (lowercaseToxicity.includes('non-toxic') || lowercaseToxicity.includes('safe')) {
      return { color: 'text-green-600', icon: '✅', level: 'safe' };
    }
    
    // Check for partial toxicity (specific parts only)
    if (lowercaseToxicity.includes('foliage') || 
        lowercaseToxicity.includes('leaves') ||
        lowercaseToxicity.includes('unripe') ||
        lowercaseToxicity.includes('stems') ||
        lowercaseToxicity.match(/\(.*?\)/)) { // Has parenthetical specifics
      return { color: 'text-orange-600', icon: '⚠️', level: 'partial' };
    }
    
    // Check for mild toxicity
    if (lowercaseToxicity.includes('mild') || lowercaseToxicity.includes('low')) {
      return { color: 'text-yellow-600', icon: '⚠️', level: 'mild' };
    }
    
    // Full toxicity
    if (lowercaseToxicity.includes('toxic') || lowercaseToxicity.includes('poisonous')) {
      return { color: 'text-red-600', icon: '🚫', level: 'toxic' };
    }
    
    return { color: 'text-gray-600', icon: '❓', level: 'unknown' };
  };

  // Determine overall toxicity levels
  const getPetToxicityLevel = () => {
    if (!petSafety?.value) return 'unknown';
    const val = petSafety.value.toLowerCase();
    if (val.includes('non-toxic') || val.includes('safe')) return 'safe';
    
    // Check for partial toxicity
    if (val.includes('foliage') || val.includes('unripe') || val.includes('leaves') || val.includes('stems') || val.match(/\(.*?\)/)) {
      return 'partial';
    }
    
    if (val.includes('mild') || val.includes('low')) return 'mild';
    if (val.includes('toxic') || val.includes('poisonous')) return 'toxic';
    return 'unknown';
  };

  const getHumanToxicityLevel = () => {
    if (!humanSafety?.value) return 'unknown';
    const val = humanSafety.value.toLowerCase();
    if (val.includes('non-toxic') || val.includes('safe')) return 'safe';
    
    // Check for partial toxicity
    if (val.includes('foliage') || val.includes('unripe') || val.includes('leaves') || val.includes('stems') || val.match(/\(.*?\)/)) {
      return 'partial';
    }
    
    if (val.includes('mild') || val.includes('low')) return 'mild';
    if (val.includes('toxic') || val.includes('poisonous')) return 'toxic';
    return 'unknown';
  };

  const getEmergencyGuidance = (toxicityLevel: string, audienceType: 'pet' | 'human') => {
    const isPet = audienceType === 'pet';
    
    switch(toxicityLevel) {
      case 'safe':
        return {
          title: isPet ? 'If Pet Ingestion Occurs:' : 'If Human Ingestion Occurs:',
          message: isPet 
            ? 'Generally safe. Monitor your pet for any unusual reactions. Consult your veterinarian if you notice any digestive upset or unusual behavior.'
            : 'Generally safe. Monitor for any unusual reactions. Consult a healthcare provider if you experience any symptoms or concerns.',
          severity: 'low'
        };
      
      case 'partial':
        return {
          title: isPet ? 'If Pet Ingests Toxic Parts:' : 'If Toxic Parts Are Ingested:',
          message: isPet
            ? 'Specific parts (foliage, unripe fruits, stems) are toxic. If your pet ingests these parts, contact your veterinarian. The edible parts are generally safe when ripe.'
            : 'Specific parts (foliage, unripe fruits, stems) are toxic. If ingestion of these parts occurs, contact poison control. Ripe edible parts are generally safe.',
          severity: 'medium'
        };
      
      case 'mild':
        return {
          title: isPet ? 'If Pet Ingestion Occurs:' : 'If Human Ingestion Occurs:',
          message: isPet
            ? 'May cause mild symptoms. Contact your veterinarian for guidance. Monitor your pet and have plant information ready.'
            : 'May cause mild symptoms. Contact poison control or your healthcare provider for guidance. Monitor symptoms and have plant identification ready.',
          severity: 'medium'
        };
      
      case 'toxic':
        return {
          title: isPet ? 'If Pet Ingestion Occurs:' : 'If Human Ingestion Occurs:',
          message: isPet
            ? 'Contact your veterinarian or pet poison control immediately. Have plant information ready and note the amount ingested.'
            : 'Contact poison control or emergency services immediately. Have plant identification ready and note the amount ingested.',
          severity: 'high'
        };
      
      default:
        return {
          title: isPet ? 'If Pet Ingestion Occurs:' : 'If Human Ingestion Occurs:',
          message: isPet
            ? 'Contact your veterinarian for guidance. Have plant information ready.'
            : 'Contact poison control or a healthcare provider for guidance. Have plant identification ready.',
          severity: 'medium'
        };
    }
  };

  const petToxicity = getPetToxicityLevel();
  const humanToxicity = getHumanToxicityLevel();

  const SafetyCard = ({ title, icon, property, audienceIcon }: {
    title: string;
    icon: React.ReactNode;
    property: any;
    audienceIcon: string;
  }) => {
    if (!property) return null;

    const safetyInfo = getSafetyInfo(property.value);
    const isPartiallyToxic = safetyInfo.level === 'partial';
    const isFullyToxic = safetyInfo.level === 'toxic';
    const isUnsafe = isPartiallyToxic || isFullyToxic;

    return (
      <Card className={
        isFullyToxic ? 'border-red-200 bg-red-50' :
        isPartiallyToxic ? 'border-orange-200 bg-orange-50' :
        'border-green-200 bg-green-50'
      }>
        <CardHeader className="pb-3">
          <CardTitle className={`text-lg font-semibold flex items-center gap-2 ${safetyInfo.color}`}>
            {icon}
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="flex items-center justify-between gap-4 py-2">
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-lg">{audienceIcon}</span>
                <span className="text-sm text-muted-foreground">Safety Level</span>
              </div>
              <span className="text-sm text-foreground flex items-center gap-1 ml-auto">
                <span>{safetyInfo.icon}</span>
                {formatPropertyValue(property)}
              </span>
            </div>
          
          {isUnsafe && (
            <div className={`mt-4 p-3 border rounded-lg ${
              isFullyToxic ? 'bg-red-100 border-red-200' : 'bg-orange-100 border-orange-200'
            }`}>
              <div className="flex items-start gap-2">
                <AlertTriangle className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                  isFullyToxic ? 'text-red-600' : 'text-orange-600'
                }`} />
                <div>
                  <p className={`text-sm font-medium ${
                    isFullyToxic ? 'text-red-800' : 'text-orange-800'
                  }`}>
                    {isPartiallyToxic ? 'Partial Toxicity Warning' : 'Important Safety Warning'}
                  </p>
                  <p className={`text-xs mt-1 ${
                    isFullyToxic ? 'text-red-700' : 'text-orange-700'
                  }`}>
                    {isPartiallyToxic 
                      ? `Some parts of this plant are toxic. ${formatPropertyValue(property)}. Keep away from ${title.toLowerCase().includes('pet') ? 'pets' : 'children'}. Contact a medical professional if ingestion occurs.`
                      : `Keep this plant away from ${title.toLowerCase().includes('pet') ? 'pets' : 'children and adults'}. Contact a medical professional if ingestion occurs.`
                    }
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Safety Overview */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold flex items-center gap-2 text-blue-800">
            <Shield className="h-5 w-5" />
            Plant Safety Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-5 text-blue-700">
            Always research plant safety before bringing new plants into your home, especially around children and pets. 
            When in doubt, consult with a healthcare professional or veterinarian.
          </p>
        </CardContent>
      </Card>

      {/* Important Context - Prominent for partial toxicity */}
      {safetyNotes && (petToxicity === 'partial' || humanToxicity === 'partial') && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2 text-blue-800">
              <span className="text-lg">ℹ️</span>
              Important Context
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-5 text-blue-700 whitespace-pre-wrap">
              {formatPropertyValue(safetyNotes)}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Pet Safety */}
      <SafetyCard
        title="Pet Safety"
        icon={<Heart className="h-5 w-5" />}
        property={petSafety}
        audienceIcon="🐕"
      />

      {/* Human Safety */}
      <SafetyCard
        title="Human Safety"
        icon={<Users className="h-5 w-5" />}
        property={humanSafety}
        audienceIcon="👤"
      />

      {/* Additional Safety Notes - Only show if not already shown at top */}
      {safetyNotes && !(petToxicity === 'partial' || humanToxicity === 'partial') && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              Additional Safety Notes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-base leading-6 text-foreground whitespace-pre-wrap">
                {formatPropertyValue(safetyNotes)}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Emergency Information - Dynamic based on toxicity */}
      {(petSafety || humanSafety) && (
        <Card className={`${
          (petToxicity === 'toxic' || humanToxicity === 'toxic') 
            ? 'bg-red-50 border-red-200' 
            : (petToxicity === 'partial' || humanToxicity === 'partial')
            ? 'bg-orange-50 border-orange-200'
            : (petToxicity === 'safe' && humanToxicity === 'safe')
            ? 'bg-blue-50 border-blue-200'
            : 'bg-purple-50 border-purple-200'
        }`}>
          <CardHeader className="pb-3">
            <CardTitle className={`text-lg font-semibold flex items-center gap-2 ${
              (petToxicity === 'toxic' || humanToxicity === 'toxic') ? 'text-red-800' :
              (petToxicity === 'partial' || humanToxicity === 'partial') ? 'text-orange-800' :
              'text-purple-800'
            }`}>
              {(petToxicity === 'toxic' || humanToxicity === 'toxic') ? (
                <><AlertTriangle className="h-5 w-5 text-red-600" />Emergency Information</>
              ) : (petToxicity === 'partial' || humanToxicity === 'partial') ? (
                <><AlertTriangle className="h-5 w-5 text-orange-600" />If Toxic Parts Are Ingested</>
              ) : (
                <><span className="text-lg">ℹ️</span>If Ingestion Occurs</>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {petSafety && (
                <div className="space-y-2">
                  <p className={`text-sm font-medium ${
                    petToxicity === 'toxic' ? 'text-red-800' :
                    petToxicity === 'partial' ? 'text-orange-800' :
                    'text-purple-800'
                  }`}>
                    {getEmergencyGuidance(petToxicity, 'pet').title}
                  </p>
                  <p className={`text-xs ${
                    petToxicity === 'toxic' ? 'text-red-700' :
                    petToxicity === 'partial' ? 'text-orange-700' :
                    'text-purple-700'
                  }`}>
                    {getEmergencyGuidance(petToxicity, 'pet').message}
                  </p>
                </div>
              )}
              {humanSafety && (
                <div className="space-y-2">
                  <p className={`text-sm font-medium ${
                    humanToxicity === 'toxic' ? 'text-red-800' :
                    humanToxicity === 'partial' ? 'text-orange-800' :
                    'text-purple-800'
                  }`}>
                    {getEmergencyGuidance(humanToxicity, 'human').title}
                  </p>
                  <p className={`text-xs ${
                    humanToxicity === 'toxic' ? 'text-red-700' :
                    humanToxicity === 'partial' ? 'text-orange-700' :
                    'text-purple-700'
                  }`}>
                    {getEmergencyGuidance(humanToxicity, 'human').message}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default EnhancedPlantSafetyTab;