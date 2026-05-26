import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import SwipeableGardenView from '@/components/garden/SwipeableGardenView';
import { useGardenToggle } from '@/context/GardenToggleContext';

const Garden = () => {
  const { activeView } = useGardenToggle();

  return (
    <AppLayout title="My Garden" backgroundColor={activeView === 'plants' ? 'bg-emerald-50' : 'bg-sky-50'}>
      <SwipeableGardenView />
    </AppLayout>
  );
};

export default Garden;