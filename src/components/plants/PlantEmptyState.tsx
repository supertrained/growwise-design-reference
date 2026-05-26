
import React from 'react';
import { Plus, Sprout, Search, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';

interface PlantEmptyStateProps {
  context?: 'all' | 'space' | 'search' | 'filtered';
  spaceName?: string;
  searchQuery?: string;
  filterCount?: number;
  spacesCount?: number;
  onAddPlant?: () => void;
  onClearFilters?: () => void;
}

const PlantEmptyState = ({ 
  context = 'all', 
  spaceName, 
  searchQuery, 
  filterCount = 0,
  spacesCount = 0,
  onAddPlant,
  onClearFilters 
}: PlantEmptyStateProps) => {
  const navigate = useNavigate();

  const getEmptyStateContent = () => {
    switch (context) {
      case 'space':
        return {
          icon: <Sprout className="w-12 h-12 text-emerald-500" />,
          title: `No plants in ${spaceName || 'this space'}`,
          description: `Start your garden by adding your first plant to ${spaceName || 'this space'}.`,
          actionText: 'Add Plant',
          action: onAddPlant || (() => navigate('/plants/add'))
        };
      
      case 'search':
        return {
          icon: <Search className="w-12 h-12 text-gray-400" />,
          title: `No plants found for "${searchQuery}"`,
          description: 'Try adjusting your search terms or browse all plants.',
          actionText: 'Clear Search',
          action: onClearFilters
        };
      
      case 'filtered':
        return {
          icon: <Search className="w-12 h-12 text-gray-400" />,
          title: 'No plants match your filters',
          description: `${filterCount} filter${filterCount !== 1 ? 's' : ''} applied. Try adjusting your criteria.`,
          actionText: 'Clear Filters',
          action: onClearFilters
        };
      
      default:
        // Check if there are no spaces - redirect to add space first
        if (spacesCount === 0) {
          return {
            icon: <Building className="w-8 h-8 text-sky-500" />,
            title: "Before you add plants, create your first space",
            description: "Plants need a growing space! Start by adding your first garden space, then you can add plants to it.",
            actionText: 'Add Your First Space',
            action: () => navigate('/spaces/add?source=add-plant')
          };
        }
        
        // Has spaces but no plants
        return {
          icon: <Sprout className="w-8 h-8 text-emerald-500" />,
          title: "You haven't added any plants yet",
          description: "Ready to start growing? Add your first plant to begin your garden journey.",
          actionText: 'Add Your First Plant',
          action: onAddPlant || (() => navigate('/plants/add'))
        };
    }
  };

  const { icon, title, description, actionText, action } = getEmptyStateContent();

  return (
    <Card className="max-w-sm mx-auto mt-8 mb-4">
      <CardContent className="pt-6 pb-6">
        <div className="text-center space-y-4">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${spacesCount === 0 ? 'bg-sky-50' : 'bg-emerald-50'}`}>
            {icon}
          </div>
          
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">
              {title}
            </h3>
          </div>
          
          {action && (
            <Button onClick={action} className="w-full" size="lg">
              <Plus className="w-4 h-4 mr-2" />
              {actionText}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default PlantEmptyState;
