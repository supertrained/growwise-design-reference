import { ConnectionStatus } from "@/components/common/ConnectionStatus";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Building } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PlantingSpace } from "@/types";
import DebouncedSearchInput from "@/components/common/DebouncedSearchInput";
import { H1 } from "@/components/ui/typography";

interface SpacesHeaderProps {
  spacesCount: number;
  spaces: PlantingSpace[];
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

const SpacesHeader = ({
  spacesCount,
  spaces,
  searchQuery = '',
  onSearchChange
}: SpacesHeaderProps) => {
  const navigate = useNavigate();

  const handleBack = () => {
    // Check if there's browser history to go back to
    if (window.history.length > 1) {
      console.log('Using browser history to go back');
      navigate(-1);
    } else {
      // Fallback: if no history (e.g., direct URL access), go to dashboard
      console.log('No browser history available, falling back to dashboard');
      navigate('/dashboard');
    }
  };

  return (
    <div className="px-4 py-2 space-y-3">
      {/* Title and Count */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-100 to-sky-200 flex items-center justify-center">
          <Building className="h-5 w-5 text-sky-600" />
        </div>

        <div className="flex items-center gap-3">
          <H1 className="font-semibold">My Spaces</H1>
        </div>
      </div>

    </div>
  );
};

export default SpacesHeader;
