import { useAddPlant } from "../hooks/useAddPlant";
import PlantSearchStep from "./PlantSearchStep";
import PlantConfigurationStep from "./PlantConfigurationStep";
import PlantSuccessStep from "./PlantSuccessStep";

import { Button } from "@/components/ui/button";
const AddPlantForm = () => {
  const {
    step,
    searchQuery,
    setSearchQuery,
    searchResults,
    selectedPlant,
    maturityStage,
    setMaturityStage,
    selectedSpaceId,
    setSelectedSpaceId,
    plantingDate,
    setPlantingDate,
    notes,
    handleAddNote,
    handleUpdateNote,
    handleDeleteNote,
    isLoading,
    isSpaceLocked,
    currentPage,
    lastPage,
    total,
    perPage,
    spaces,
    createdPlantId,
    filters,
    setFilters,
    handleSearch,
    handleSelectPlant,
    handlePageChange,
    handleCreatePlant,
    handleAddAnother,
    handleBack,
  } = useAddPlant();
  return <div className="w-full px-4 pt-2 space-y-4 md:space-y-6">
      {/* Page Title */}
      <div className="text-center space-y-1">
        <div className="inline-block">
          <div className="bg-gradient-to-r from-emerald-100 to-sky-100 border border-emerald-200/70 rounded-full px-4 py-2 shadow-sm">
            <h1 className="text-3xl font-semibold text-emerald-700 tracking-tight">Add a Plant</h1>
          </div>
        </div>
      </div>


      {step === 1 && <PlantSearchStep 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        searchResults={searchResults} 
        isLoading={isLoading} 
        filters={filters} 
        setFilters={setFilters} 
        onSearch={handleSearch} 
        onSelectPlant={handleSelectPlant}
        currentPage={currentPage}
        lastPage={lastPage}
        total={total}
        perPage={perPage}
        onPageChange={handlePageChange}
      />}

      {step === 3 && <div className="space-y-6 animate-fade-in">
          <PlantConfigurationStep 
            selectedPlant={selectedPlant} 
            spaces={spaces} 
            selectedSpaceId={selectedSpaceId} 
            setSelectedSpaceId={setSelectedSpaceId} 
            maturityStage={maturityStage} 
            setMaturityStage={setMaturityStage} 
            plantingDate={plantingDate} 
            setPlantingDate={setPlantingDate} 
            notes={notes} 
            onAddNote={handleAddNote}
            onUpdateNote={handleUpdateNote}
            onDeleteNote={handleDeleteNote}
            isSpaceLocked={isSpaceLocked} 
            onBack={() => handleBack(3)} 
          />
          
          <div className="pt-4 pb-8">
            <div className="flex justify-center px-4">
              <Button 
                onClick={handleCreatePlant} 
                disabled={!selectedPlant || !selectedSpaceId || !maturityStage || !plantingDate} 
                size="lg" 
                className="w-full max-w-md h-12 text-base font-semibold"
              >
                Add Plant to Garden
              </Button>
            </div>
          </div>
        </div>}

      {step === 4 && (() => {
          const selectedSpace = spaces.find(s => s.id === selectedSpaceId);
          return (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-xl font-semibold">Success!</h2>
                <p className="text-muted-foreground">
                  Your plant has been added to your garden
                </p>
              </div>

              <PlantSuccessStep 
                selectedPlant={selectedPlant} 
                createdPlantId={createdPlantId} 
                onAddAnother={handleAddAnother}
                spaceId={selectedSpaceId}
                spaceName={selectedSpace?.name}
              />
            </div>
          );
        })()}
    </div>;
};
export default AddPlantForm;