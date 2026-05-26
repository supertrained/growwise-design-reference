import { Button } from "@/components/ui/button";
import { Flower2, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { H1 } from "@/components/ui/typography";

interface PlantsHeaderProps {
  isConnected: boolean;
  showLoadingSkeleton: boolean;
  filteredPlantsCount: number;
  totalPlantsCount: number;
}

const PlantsHeader = ({
  isConnected,
  showLoadingSkeleton,
  filteredPlantsCount,
  totalPlantsCount
}: PlantsHeaderProps) => {
  const navigate = useNavigate();

  const handleBack = () => {
    console.log('Back button clicked - navigating to dashboard');
    navigate('/dashboard');
  };

  return (
    <div className="px-4 py-2">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
          <Flower2 className="h-5 w-5 text-emerald-600" />
        </div>
        <div className="flex items-center gap-3">
          <H1 className="font-semibold">My Plants</H1>
          {!showLoadingSkeleton && (
            <span className="text-sm text-muted-foreground bg-gray-100 px-2 py-1 rounded-full">
              {filteredPlantsCount} growing
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlantsHeader;
