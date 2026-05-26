
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Building } from 'lucide-react';

const AddSpaceCard = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/spaces/add');
  };

  return (
    <Card 
      className="group cursor-pointer border-2 border-dashed border-sky-300 hover:border-sky-400 bg-gradient-to-br from-sky-50/30 to-sky-100/20 hover:from-sky-50/50 hover:to-sky-100/40 transition-all duration-300 shadow-sm hover:shadow-lg backdrop-blur-sm overflow-hidden"
      onClick={handleClick}
    >
      <CardContent className="p-4">
        <div className="flex items-center h-20">
          <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-sky-200 to-sky-300 group-hover:from-sky-300 group-hover:to-sky-400 flex items-center justify-center mr-6 transition-all duration-300 flex-shrink-0 group-hover:scale-110 shadow-lg">
            <Building className="w-8 h-8 text-sky-700 group-hover:text-sky-800 transition-colors duration-300" />
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300 border border-sky-200">
              <Plus className="w-4 h-4 text-sky-600" />
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="mb-2">
              <h3 className="font-bold text-gray-800 group-hover:text-sky-800 transition-colors duration-300 text-lg">
                Add New Space
              </h3>
            </div>
            <p className="text-sm text-gray-600 group-hover:text-sky-700 transition-colors duration-300 font-medium">
              Create another growing space for your garden
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AddSpaceCard;
