
import { Badge } from "@/components/ui/badge";
import { Settings, Database, Beaker, Microscope } from "lucide-react";
import { PlantSpeciesDetails } from "@/services/plantDetailsService";
import { getColoredBadgeProps } from "../utils/tagColors";

interface PlantAdvancedTabProps {
  plantDetails: PlantSpeciesDetails | null;
  hasRealData: boolean;
}

const PlantAdvancedTab = ({ plantDetails, hasRealData }: PlantAdvancedTabProps) => {
  if (!plantDetails) {
    return (
      <div className="text-center text-gray-500 py-8">
        <Settings className="h-12 w-12 mx-auto mb-4 text-gray-300" />
        <p>Advanced information not available</p>
        <p className="text-sm">Plant data not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Scientific Classification */}
      <div className="space-y-3">
        <h3 className="flex items-center gap-2 text-xl font-semibold">
          <Microscope className="h-5 w-5 text-purple-600" />
          Scientific Classification
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {plantDetails.scientific_name && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Scientific Name:</span>
              <span className="text-sm font-medium italic">{plantDetails.scientific_name}</span>
            </div>
          )}
          {plantDetails.family && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Family:</span>
              <Badge {...getColoredBadgeProps(plantDetails.family, 'generic', 0)}>{plantDetails.family}</Badge>
            </div>
          )}
          {plantDetails.origin && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Origin:</span>
              <span className="text-sm font-medium">{plantDetails.origin}</span>
            </div>
          )}
        </div>
      </div>

      {/* Alternative Names */}
      {plantDetails.other_name && plantDetails.other_name.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xl font-semibold">Alternative Names</h3>
          <div className="flex flex-wrap gap-2">
            {plantDetails.other_name.map((name, index) => (
              <Badge key={index} {...getColoredBadgeProps(name, 'generic', index)} className="text-xs">
                {name}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Lifecycle Information */}
      {(plantDetails.cycle || plantDetails.raw_data?.germination_days || plantDetails.raw_data?.lifecycle_total_days) && (
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <span className="text-lg">🔄</span>
            Lifecycle Information
          </h3>
          
          {plantDetails.cycle && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Life Cycle:</span>
              <Badge {...getColoredBadgeProps(plantDetails.cycle, 'generic', 0)}>{plantDetails.cycle}</Badge>
            </div>
          )}
          
          {plantDetails.raw_data?.germination_days && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Germination Period:</span>
              <span className="text-sm font-medium">{plantDetails.raw_data.germination_days} days</span>
            </div>
          )}
          
          {plantDetails.raw_data?.lifecycle_total_days && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Lifecycle:</span>
              <span className="text-sm font-medium">{plantDetails.raw_data.lifecycle_total_days} days</span>
            </div>
          )}
          
          {plantDetails.raw_data?.maturity_days && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Days to Maturity:</span>
              <span className="text-sm font-medium">{plantDetails.raw_data.maturity_days} days</span>
            </div>
          )}
        </div>
      )}

      {/* Growing Conditions */}
      {plantDetails.soil && plantDetails.soil.length > 0 && (
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <Beaker className="h-5 w-5 text-orange-600" />
            Soil Requirements
          </h3>
          <div className="flex flex-wrap gap-2">
            {plantDetails.soil.map((soilType, index) => (
              <Badge key={index} {...getColoredBadgeProps(soilType, 'generic', index)} className="text-xs">
                {soilType}
              </Badge>
            ))}
          </div>
          
          {/* Additional soil information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(plantDetails.raw_data?.soil_ph_min || plantDetails.raw_data?.soil_ph_max) && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">pH Range:</span>
                <span className="text-sm font-medium">
                  {plantDetails.raw_data?.soil_ph_min && plantDetails.raw_data?.soil_ph_max 
                    ? `${plantDetails.raw_data.soil_ph_min} - ${plantDetails.raw_data.soil_ph_max}`
                    : plantDetails.raw_data?.soil_ph_min 
                      ? `Min: ${plantDetails.raw_data.soil_ph_min}`
                      : `Max: ${plantDetails.raw_data.soil_ph_max}`
                  }
                </span>
              </div>
            )}
            
            {plantDetails.raw_data?.soil_drainage && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Drainage:</span>
                <Badge {...getColoredBadgeProps(plantDetails.raw_data.soil_drainage, 'generic', 0)}>{plantDetails.raw_data.soil_drainage}</Badge>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Seasonal Information */}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold">Seasonal Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {plantDetails.flowering_season && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Flowering:</span>
              <Badge {...getColoredBadgeProps(Array.isArray(plantDetails.flowering_season) ? plantDetails.flowering_season[0] : plantDetails.flowering_season, 'generic', 0)}>
                {Array.isArray(plantDetails.flowering_season) ? plantDetails.flowering_season.join(', ') : plantDetails.flowering_season}
              </Badge>
            </div>
          )}
          {plantDetails.fruiting_season && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Fruiting:</span>
              <Badge {...getColoredBadgeProps(Array.isArray(plantDetails.fruiting_season) ? plantDetails.fruiting_season[0] : plantDetails.fruiting_season, 'generic', 1)}>
                {Array.isArray(plantDetails.fruiting_season) ? plantDetails.fruiting_season.join(', ') : plantDetails.fruiting_season}
              </Badge>
            </div>
          )}
          {plantDetails.harvest_season && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Harvest:</span>
              <Badge {...getColoredBadgeProps(Array.isArray(plantDetails.harvest_season) ? plantDetails.harvest_season[0] : plantDetails.harvest_season, 'generic', 2)}>
                {Array.isArray(plantDetails.harvest_season) ? plantDetails.harvest_season.join(', ') : plantDetails.harvest_season}
              </Badge>
            </div>
          )}
          {plantDetails.harvest_method && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Harvest Method:</span>
              <span className="text-sm font-medium">{plantDetails.harvest_method}</span>
            </div>
          )}
        </div>
      </div>

      {/* Propagation Methods */}
      {plantDetails.propagation && plantDetails.propagation.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xl font-semibold">Propagation Methods</h3>
          <div className="flex flex-wrap gap-2">
            {plantDetails.propagation.map((method, index) => (
              <Badge key={index} {...getColoredBadgeProps(method, 'generic', index)} className="text-xs">
                🌱 {method}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Pest & Disease Resistance */}
      {(plantDetails.pest_susceptibility || plantDetails.raw_data?.disease_resistance || plantDetails.raw_data?.common_pests || plantDetails.raw_data?.common_diseases) && (
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <span className="text-lg">🛡️</span>
            Pest &amp; Disease Information
          </h3>
          
          {plantDetails.pest_susceptibility && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Pest Susceptibility:</span>
              <Badge variant={Array.isArray(plantDetails.pest_susceptibility) ? 'default' : plantDetails.pest_susceptibility === 'Low' ? 'default' : plantDetails.pest_susceptibility === 'Medium' ? 'secondary' : 'destructive'}>
                {plantDetails.pest_susceptibility}
              </Badge>
            </div>
          )}
          
          {plantDetails.raw_data?.disease_resistance && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Disease Resistance:</span>
              <Badge {...getColoredBadgeProps(plantDetails.raw_data.disease_resistance, 'generic', 0)}>{plantDetails.raw_data.disease_resistance}</Badge>
            </div>
          )}
          
          {plantDetails.raw_data?.common_pests && (
            <div className="w-full p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="space-y-2">
                <span className="text-sm font-medium text-orange-700">Common Pests:</span>
                <p className="text-sm text-orange-700 leading-relaxed whitespace-pre-wrap">
                  {plantDetails.raw_data.common_pests}
                </p>
              </div>
            </div>
          )}
          
          {plantDetails.raw_data?.common_diseases && (
            <div className="w-full p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="space-y-2">
                <span className="text-sm font-medium text-red-700">Common Diseases:</span>
                <p className="text-sm text-red-700 leading-relaxed whitespace-pre-wrap">
                  {plantDetails.raw_data.common_diseases}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Technical Data */}
      <div className="space-y-3">
        <h3 className="flex items-center gap-2 text-xl font-semibold">
          <Database className="h-5 w-5 text-blue-600" />
          Technical Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {plantDetails.id && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Plant ID:</span>
              <span className="text-sm font-medium">{plantDetails.id}</span>
            </div>
          )}
          
          {plantDetails.raw_data?.chromosome_count && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Chromosome Count:</span>
              <span className="text-sm font-medium">{plantDetails.raw_data.chromosome_count}</span>
            </div>
          )}
          
          {plantDetails.raw_data?.genome_size && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Genome Size:</span>
              <span className="text-sm font-medium">{plantDetails.raw_data.genome_size}</span>
            </div>
          )}
          
          {plantDetails.raw_data?.photosynthesis_type && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Photosynthesis Type:</span>
              <Badge {...getColoredBadgeProps(plantDetails.raw_data.photosynthesis_type, 'generic', 0)}>{plantDetails.raw_data.photosynthesis_type}</Badge>
            </div>
          )}
          
          {plantDetails.description && (
            <div className="sm:col-span-2 w-full p-3">
              <div className="space-y-2">
                <span className="text-sm font-medium text-gray-700">Description:</span>
                <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
                  {plantDetails.description}
                </p>
              </div>
            </div>
          )}
          
          {plantDetails.raw_data?.research_notes && (
            <div className="sm:col-span-2 w-full p-3">
              <div className="space-y-2">
                <span className="text-sm font-medium text-gray-700">Research Notes:</span>
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {plantDetails.raw_data.research_notes}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Special Features */}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold">Special Features</h3>
        <div className="flex flex-wrap gap-2">
          {plantDetails.edible_fruit && (
            <Badge {...getColoredBadgeProps('Edible Fruit', 'generic', 0)} className="text-xs">Edible Fruit</Badge>
          )}
          {plantDetails.edible_leaf && (
            <Badge {...getColoredBadgeProps('Edible Leaves', 'generic', 1)} className="text-xs">Edible Leaves</Badge>
          )}
          {plantDetails.thorny && (
            <Badge {...getColoredBadgeProps('Thorny', 'generic', 2)} className="text-xs">Thorny</Badge>
          )}
          {plantDetails.cones && (
            <Badge {...getColoredBadgeProps('Produces Cones', 'generic', 3)} className="text-xs">Produces Cones</Badge>
          )}
          {plantDetails.cuisine && (
            <Badge {...getColoredBadgeProps('Culinary Use', 'generic', 4)} className="text-xs">Culinary Use</Badge>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlantAdvancedTab;
