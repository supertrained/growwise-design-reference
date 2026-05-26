
import { PlantPreferences } from "@/types";
import { getPruningTableData, getPruningSensitivities } from "./utils/enhancedNutritionUtils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface PruningTableProps {
  preferences: PlantPreferences;
}

const PruningTable = ({ preferences }: PruningTableProps) => {
  const pruningData = getPruningTableData(
    preferences.pruning_vegetative_growth,
    preferences.pruning_flowering_fruiting,
    preferences.pruning_dormancy
  );
  const sensitivities = getPruningSensitivities(preferences.pruning_avoid);

  return (
    <div className="space-y-6">
      {/* How to Give Me a Trim Table */}
      <div>
        <h4 className="font-semibold text-gray-800 mb-3">How to Give Me a Trim</h4>
        <div className="overflow-x-auto">
          <Table className="table-fixed min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[30%] min-w-[120px]">When</TableHead>
                <TableHead className="w-[30%] min-w-[120px]">How</TableHead>
                <TableHead className="w-[40%] min-w-[140px]">Visual Cues</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pruningData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium break-words">{item.when}</TableCell>
                  <TableCell className="break-words">{item.how}</TableCell>
                  <TableCell className="text-sm text-muted-foreground break-words">{item.visualCues}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* What I'm Fussy About */}
      <div>
        <h4 className="font-semibold text-gray-800 mb-3">What I'm Fussy About (Pruning)</h4>
        <div className="bg-green-50 rounded-lg p-4">
          <ul className="space-y-2">
            {sensitivities.map((sensitivity, index) => (
              <li key={index} className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-sm text-gray-700">{sensitivity}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PruningTable;
