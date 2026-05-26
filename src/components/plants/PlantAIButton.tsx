
import { Plant } from "@/types";
import PlantAIDropdown from "./PlantAIDropdown";

interface PlantAIButtonProps {
  plant: Plant;
  className?: string;
}

const PlantAIButton = ({ plant, className }: PlantAIButtonProps) => {
  return <PlantAIDropdown plant={plant} className={className} />;
};

export default PlantAIButton;
