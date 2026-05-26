
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, MapPin, Plus } from 'lucide-react';
import { PlantingSpace } from '@/types';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useNavigation } from '@/context/NavigationContext';
import type { TBPlant } from '@/services/hybridPlantService';

interface SpaceDropdownProps {
  spaces: PlantingSpace[];
  selectedSpaceId: string;
  onSpaceSelect: (spaceId: string) => void;
  selectedPlant: TBPlant | null;
  isDisabled?: boolean;
}

const SpaceDropdown = ({ 
  spaces, 
  selectedSpaceId, 
  onSpaceSelect, 
  selectedPlant,
  isDisabled = false 
}: SpaceDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { setPendingPlant } = useNavigation();
  
  // Scroll tracking state
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScroll, setCanScroll] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const { scrollTop, scrollHeight, clientHeight } = el;
    const maxScroll = scrollHeight - clientHeight;
    
    if (maxScroll <= 0) {
      setScrollProgress(0);
      setCanScroll(false);
      return;
    }

    const progress = (scrollTop / maxScroll) * 100;
    setScrollProgress(progress);
    setCanScroll(true);
  }, []);

  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + 4,
        left: rect.left,
        width: rect.width
      });
    }
  }, [isOpen]);

  // Update scroll state when dropdown opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(updateScrollState, 50);
    }
  }, [isOpen, updateScrollState]);

  const selectedSpace = spaces.find(space => space.id === selectedSpaceId);

  const handleCreateNewSpace = () => {
    setIsOpen(false);
    // Save the current plant context before navigating
    if (selectedPlant) {
      setPendingPlant(selectedPlant);
    }
    navigate('/spaces/add?source=add-plant');
  };

  const handleSpaceSelect = (spaceId: string) => {
    onSpaceSelect(spaceId);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <Button
        ref={buttonRef}
        type="button"
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        disabled={isDisabled}
        className="w-full justify-between text-left font-normal h-auto py-3 px-4"
      >
        <div className="flex items-center gap-3">
          <MapPin className="h-4 w-4 text-blue-600 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            {selectedSpace ? (
              <div>
                <span className="block text-sm font-medium text-foreground truncate">
                  {selectedSpace.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {selectedSpace.is_indoor ? 'Indoor' : 'Outdoor'} • {selectedSpace.light_type?.replace('_', ' ')}
                </span>
              </div>
            ) : (
              <span className="text-muted-foreground">Choose a growing space...</span>
            )}
          </div>
        </div>
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </Button>

      {isOpen && createPortal(
        <>
          {/* Overlay to close dropdown when clicking outside */}
          <div 
            className="fixed inset-0 z-[9998]" 
            onClick={() => setIsOpen(false)}
          />
          <div 
            className="fixed bg-card border border-border rounded-lg shadow-xl ring-1 ring-black/5 z-[9999] overflow-hidden"
            style={{
              top: dropdownPosition.top,
              left: dropdownPosition.left,
              width: dropdownPosition.width
            }}
          >
            {/* Scroll progress indicator on left side */}
            {canScroll && (
              <div className="absolute left-1.5 top-2 bottom-2 w-1 rounded-full bg-border/40 z-10">
                <div
                  className="absolute left-0 w-full rounded-full bg-primary/50 transition-all duration-150 ease-out"
                  style={{
                    height: `${Math.max(20, 100 - scrollProgress)}%`,
                    top: `${scrollProgress}%`,
                    maxHeight: '30%',
                  }}
                />
              </div>
            )}
            
            {/* Scrollable content */}
            <div 
              ref={scrollRef}
              onScroll={updateScrollState}
              className="max-h-64 overflow-y-auto"
            >
              {spaces.length === 0 ? (
                <div className="p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-3">No spaces available</p>
                  <button
                    type="button"
                    onClick={handleCreateNewSpace}
                    className="w-full px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md transition-colors font-medium text-sm flex items-center justify-center gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Add your first space
                  </button>
                </div>
              ) : (
                <>
                  {spaces.map((space) => {
                    const isSelected = selectedSpaceId === space.id;
                    
                    return (
                      <button
                        key={space.id}
                        type="button"
                        onClick={() => handleSpaceSelect(space.id)}
                        className={`w-full pl-5 pr-4 py-3 text-left hover:bg-accent transition-colors border-b border-border last:border-b-0 ${
                          isSelected ? 'bg-primary/10 border-primary/20' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-foreground truncate">
                              {space.name}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {space.is_indoor ? 'Indoor' : 'Outdoor'} • {space.light_type?.replace('_', ' ')}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                  
                  {/* Separator */}
                  <div className="border-t border-border my-1"></div>
                  
                  {/* Create New Space Option */}
                  <button
                    type="button"
                    onClick={handleCreateNewSpace}
                    className="w-full pl-5 pr-4 py-3 text-left hover:bg-accent transition-colors text-primary font-medium"
                  >
                    <div className="flex items-center gap-3">
                      <Plus className="h-4 w-4 flex-shrink-0" />
                      <span className="text-sm">Create New Space</span>
                    </div>
                  </button>
                </>
              )}
            </div>
          </div>
        </>,
        document.body
      )}
    </div>
  );
};

export default SpaceDropdown;
