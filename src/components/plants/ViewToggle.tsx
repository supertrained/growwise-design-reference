
import { Button } from "@/components/ui/button";
import { Grid3X3, Table } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

interface ViewToggleProps {
  view: 'card' | 'table';
  onViewChange: (view: 'card' | 'table') => void;
}

const ViewToggle = ({ view, onViewChange }: ViewToggleProps) => {
  const isMobile = useIsMobile();

  // On mobile, force card view and show a simplified toggle
  if (isMobile) {
    // Automatically switch to card view on mobile if currently on table
    if (view === 'table') {
      onViewChange('card');
    }
    // Still show the toggle but only with card option active
    return (
      <div className="flex items-center bg-gray-100 rounded-lg p-1">
        <Button
          variant="default"
          size="sm"
          className="px-3 py-1.5 text-xs font-medium bg-white shadow-sm text-gray-900"
        >
          <Grid3X3 className="h-4 w-4 mr-1.5" />
          Cards
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center bg-gray-100 rounded-lg p-1">
      <Button
        variant={view === 'card' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => onViewChange('card')}
        className={`px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
          view === 'card' 
            ? 'bg-white shadow-sm text-gray-900' 
            : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
        }`}
      >
        <Grid3X3 className="h-4 w-4 mr-1.5" />
        Cards
      </Button>
      
      <Button
        variant={view === 'table' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => onViewChange('table')}
        className={`px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
          view === 'table' 
            ? 'bg-white shadow-sm text-gray-900' 
            : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
        }`}
      >
        <Table className="h-4 w-4 mr-1.5" />
        Table
      </Button>
    </div>
  );
};

export default ViewToggle;
