
import { PlantPreferences } from "@/types";
import { getNutritionTableData, getNutritionSensitivities } from "./utils/enhancedNutritionUtils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface NutritionTableProps {
  preferences: PlantPreferences;
}

const NutritionTable = ({ preferences }: NutritionTableProps) => {
  const nutritionData = getNutritionTableData(
    preferences.fertilizer_vegetative_growth,
    preferences.fertilizer_frequency_vegetative_growth,
    preferences.fertilizer_flowering_fruiting,
    preferences.fertilizer_frequency_flowering_fruiting
  );
  const sensitivities = getNutritionSensitivities(preferences.fertilizer_avoid);

  return (
    <div className="space-y-6">
      {/* Fertilizer Information */}
      {nutritionData.length > 0 && (
        <div>
          <h4 className="font-semibold text-gray-800 mb-3">Fertilizer Requirements</h4>
          <div className="overflow-x-auto">
            <Table className="table-fixed min-w-full">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[30%] min-w-[120px]">Type</TableHead>
                  <TableHead className="w-[30%] min-w-[120px]">Frequency</TableHead>
                  <TableHead className="w-[40%] min-w-[140px]">Period</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {nutritionData.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium break-words">{item.what}</TableCell>
                    <TableCell className="break-words">{item.when}</TableCell>
                    <TableCell className="text-sm text-muted-foreground break-words">{item.visualCues}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

      {/* Fertilizer Sensitivities */}
      {sensitivities.length > 0 && (
        <div>
          <h4 className="font-semibold text-gray-800 mb-3">Fertilizer Precautions</h4>
          <div className="bg-red-50 rounded-lg p-4">
            <ul className="space-y-2">
              {sensitivities.map((sensitivity, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-gray-700">{sensitivity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Show message if no data */}
      {nutritionData.length === 0 && sensitivities.length === 0 && (
        <div className="text-sm text-muted-foreground italic">
          No specific fertilizer information available for this plant.
        </div>
      )}
    </div>
  );
};

export default NutritionTable;
