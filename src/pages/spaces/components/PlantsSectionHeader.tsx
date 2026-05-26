import { Leaf } from "lucide-react";
import { PlantingSpace, Plant } from "@/types";
import { H2 } from "@/components/ui/typography";
interface PlantsSectionHeaderProps {
  space: PlantingSpace;
  spacePlants: Plant[];
}
const PlantsSectionHeader = ({
  space,
  spacePlants
}: PlantsSectionHeaderProps) => {
  return <div className="px-4 md:px-6 pt-3 pb-4 -mt-2">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
            <Leaf className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <H2 className="font-semibold">{spacePlants.length} plants in {space.name}</H2>
            
          </div>
        </div>
      </div>
    </div>;
};
export default PlantsSectionHeader;