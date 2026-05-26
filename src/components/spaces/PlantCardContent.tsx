
import { Plant } from "@/types";

interface PlantCardContentProps {
  plant: Plant;
  onClick: () => void;
  showSpaceInfo?: boolean;
  spaceName?: string;
}

const PlantCardContent = ({ plant, onClick, showSpaceInfo = false, spaceName }: PlantCardContentProps) => {
  const handleClick = (e: React.MouseEvent) => {
    // Prevent event bubbling to avoid double navigation
    e.stopPropagation();
    onClick();
  };

  return (
    <div className="p-4 cursor-pointer h-full flex flex-col justify-center bg-background" onClick={handleClick}>
      <div className="font-medium truncate text-lg mb-2">{plant.plant_name}</div>
      <div className="text-base text-gray-500 italic truncate mb-2">
        {plant.scientific_name}
      </div>
      <div className="text-base text-gray-600 truncate mb-2">
        Planted: {new Date(plant.planting_date).toLocaleDateString()}
      </div>
      {showSpaceInfo && spaceName && (
        <div className="text-base text-emerald-600 truncate">
          In {spaceName}
        </div>
      )}
    </div>
  );
};

export default PlantCardContent;
