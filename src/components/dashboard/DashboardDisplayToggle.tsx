import React from 'react';
import { Pin, Grid3X3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUIStore } from '@/store/useUIStore';

const DashboardDisplayToggle = () => {
  const { dashboardDisplayMode, setDashboardDisplayMode } = useUIStore();

  return (
    <div className="flex items-center justify-center mb-6">
      <div className="flex items-center bg-white rounded-lg p-1 border border-gray-200 shadow-sm">
        <Button
          variant="ghost"
          size="sm"
          className={`flex items-center gap-2 px-4 py-2 transition-all duration-200 ${
            dashboardDisplayMode === 'pinned' 
              ? 'bg-emerald-700 text-white shadow-sm hover:bg-emerald-800 hover:text-white' 
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
          onClick={() => setDashboardDisplayMode('pinned')}
        >
          <Pin className="h-4 w-4" />
          <span className="text-sm font-medium">Pinned</span>
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          className={`flex items-center gap-2 px-4 py-2 transition-all duration-200 ${
            dashboardDisplayMode === 'all' 
              ? 'bg-emerald-700 text-white shadow-sm hover:bg-emerald-800 hover:text-white' 
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
          onClick={() => setDashboardDisplayMode('all')}
        >
          <Grid3X3 className="h-4 w-4" />
          <span className="text-sm font-medium">Show All</span>
        </Button>
      </div>
    </div>
  );
};

export default DashboardDisplayToggle;