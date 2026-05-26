
import React from "react";
import AppLayout from "@/components/layout/AppLayout";
import AddPlantForm from "./components/AddPlantForm";

const AddPlant = () => {
  // Ensure page loads at top on mount and prevent any auto-scroll
  React.useEffect(() => {
    // Force scroll to top immediately
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    // Prevent any auto-focus that might cause scrolling
    const activeElement = document.activeElement as HTMLElement;
    if (activeElement && activeElement.blur) {
      activeElement.blur();
    }
  }, []);

  return (
    <AppLayout title="Add Plant" backgroundColor="bg-sky-50">
      <div className="w-full pt-2 pb-32 space-y-6">
        <AddPlantForm />
      </div>
    </AppLayout>
  );
};

export default AddPlant;
