
import React from 'react';
import { Flower2, Building, ArrowLeftRight } from 'lucide-react';
import { useGardenToggle } from '@/context/GardenToggleContext';
import { useNavigate } from 'react-router-dom';

const PersistentGardenToggle = () => {
  const { activeView, setActiveView, isVisible } = useGardenToggle();
  const navigate = useNavigate();

  if (!isVisible) return null;

  return (
    <div className="w-full bg-white border-b border-gray-300 shadow-md">
      <div className="relative flex w-full p-1.5 gap-2">
        {/* My Plants Button */}
        <button
          onClick={() => {
            setActiveView('plants', 'right');
            navigate('/garden');
          }}
          className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 text-lg transition-all duration-200 rounded-lg ${
            activeView === 'plants'
              ? 'text-emerald-900 bg-emerald-100 border-2 border-emerald-500 shadow-md font-bold'
              : 'text-gray-500 bg-gray-100 border-2 border-transparent hover:text-emerald-800 hover:bg-emerald-50 hover:border-emerald-300 active:scale-[0.98]'
          }`}
        >
          <Flower2 className={`h-5 w-5 transition-all duration-200 ${
            activeView === 'plants' 
              ? 'fill-emerald-300 text-emerald-700' 
              : 'text-gray-400'
          }`} />
          My Plants
        </button>

        {/* Toggle Arrow Indicator */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-1.5 shadow-md border border-gray-200">
          <ArrowLeftRight className="h-4 w-4 text-gray-400" />
        </div>
        
        {/* My Spaces Button */}
        <button
          onClick={() => {
            setActiveView('spaces', 'left');
            navigate('/garden');
          }}
          className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 text-lg transition-all duration-200 rounded-lg ${
            activeView === 'spaces'
              ? 'text-sky-900 bg-sky-100 border-2 border-sky-500 shadow-md font-bold'
              : 'text-gray-500 bg-gray-100 border-2 border-transparent hover:text-sky-800 hover:bg-sky-50 hover:border-sky-300 active:scale-[0.98]'
          }`}
        >
          <Building className={`h-5 w-5 transition-all duration-200 ${
            activeView === 'spaces' 
              ? 'fill-sky-300 text-sky-700' 
              : 'text-gray-400'
          }`} />
          My Spaces
        </button>
      </div>
    </div>
  );
};

export default PersistentGardenToggle;
