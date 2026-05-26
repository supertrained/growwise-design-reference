
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building, Plus } from 'lucide-react';

const SpacesEmptyState = () => {
  const navigate = useNavigate();

  const handleCreateSpace = () => {
    navigate('/spaces/add');
  };

  return (
    <Card className="max-w-sm mx-auto mt-8 mb-4">
      <CardContent className="pt-6 pb-6">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-sky-50 rounded-full flex items-center justify-center mx-auto">
            <Building className="w-8 h-8 text-sky-500" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">
              You haven't created any spaces yet
            </h3>
          </div>
          
          <Button onClick={handleCreateSpace} className="w-full" size="lg">
            <Plus className="w-4 h-4 mr-2" />
            Create Your First Space
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SpacesEmptyState;
