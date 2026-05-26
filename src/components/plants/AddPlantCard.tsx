
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Leaf } from 'lucide-react';
import { useNavigation } from '@/context/NavigationContext';

interface AddPlantCardProps {
  spaceId?: string;
  spaceName?: string;
  sourcePage?: string;
}

const AddPlantCard = ({ spaceId, spaceName, sourcePage }: AddPlantCardProps) => {
  const navigate = useNavigate();
  const { setPreSelectedSpace, setSourcePage } = useNavigation();

  const handleClick = () => {
    if (spaceId && spaceName) {
      setPreSelectedSpace(spaceId, spaceName);
    }
    
    if (sourcePage) {
      setSourcePage(sourcePage);
    }
    
    navigate('/plants/add');
  };

  return (
    <Card 
      className="group cursor-pointer border-2 border-dashed border-emerald-300 hover:border-emerald-400 bg-gradient-to-br from-emerald-50/30 to-emerald-100/20 hover:from-emerald-50/50 hover:to-emerald-100/40 transition-all duration-150 shadow-sm hover:shadow-lg backdrop-blur-sm w-full overflow-hidden"
      onClick={handleClick}
    >
      <CardContent className="p-4">
        <div className="flex items-center h-20">
          <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-emerald-200 to-emerald-300 group-hover:from-emerald-300 group-hover:to-emerald-400 flex items-center justify-center mr-6 transition-all duration-300 flex-shrink-0 group-hover:scale-110 shadow-lg">
            <Leaf className="w-8 h-8 text-emerald-700 group-hover:text-emerald-800 transition-colors duration-300" />
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md border border-emerald-200 group-hover:scale-110 transition-transform duration-300">
              <Plus className="w-4 h-4 text-emerald-600" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="mb-2">
              <h3 className="font-bold text-foreground group-hover:text-emerald-800 transition-colors duration-300 text-lg">
                Add New Plant
              </h3>
            </div>
            <p className="text-sm text-muted-foreground group-hover:text-emerald-700 transition-colors duration-300 font-medium">
              {spaceName ? `Add to ${spaceName}` : 'Add another plant to your garden'}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AddPlantCard;
