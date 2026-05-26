/**
 * UnifiedSelect Template - Single Source of Truth Dropdown Component
 * 
 * This is the UnifiedSelect Template that provides a consistent, reusable dropdown
 * interface across the entire application. It supports multiple modes (profile, space, generic)
 * with portal-based positioning and extensible architecture.
 * 
 * Features:
 * - Mode-based behavior (profile, space, generic)
 * - Portal-based positioning for proper z-index handling
 * - Dynamic width calculation based on content length
 * - Viewport constraint handling to prevent edge bleeding
 * - Multi-select support for applicable modes
 * - Responsive design with keyboard navigation
 * - Extensible for future dropdown needs
 */

import React, { useState, useRef, useEffect, useCallback, createContext, useContext } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';
import { Check, ChevronDown } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

// ============== Core Types ==============
interface SelectOption {
  id: string;
  label: string;
  icon?: string;
  value?: any;
}

interface SelectGroup {
  label: string;
  options: SelectOption[];
}

interface UnifiedSelectProps {
  mode: 'profile' | 'space' | 'generic';
  value?: string | string[];
  onValueChange: (value: string | string[]) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  
  // Profile mode specific
  curatedProfiles?: any[];
  userProfiles?: any[];
  onOpenSettings?: () => void;
  
  // Space mode specific
  spaces?: any[];
  allowMultiple?: boolean;
  
  // Generic mode
  options?: SelectOption[];
  groups?: SelectGroup[];
}

// ============== Context ==============
interface SelectContextType {
  value?: string | string[];
  mode: 'profile' | 'space' | 'generic';
  onValueChange: (value: string | string[]) => void;
  onClose: () => void;
  allowMultiple?: boolean;
}

const UnifiedSelectContext = createContext<SelectContextType | null>(null);

// ============== Hooks ==============
const useSelectContext = () => {
  const context = useContext(UnifiedSelectContext);
  if (!context) {
    throw new Error('Select components must be used within UnifiedSelect Template');
  }
  return context;
};

// ============== Helper Functions ==============
const getDisplayValue = (
  value: string | string[] | undefined,
  mode: string,
  spaces?: any[],
  curatedProfiles?: any[],
  userProfiles?: any[],
  options?: SelectOption[]
): string => {
  if (!value) return '';
  
  switch (mode) {
    case 'profile': {
      const allProfiles = [
        ...(curatedProfiles || []),
        ...(userProfiles || [])
      ];
      const profile = allProfiles.find(p => p.id === value);
      return profile?.name || '';
    }
    
    case 'space': {
      if (Array.isArray(value)) {
        if (value.length === 0) return 'All Spaces';
        if (value.length === 1) {
          const space = spaces?.find(s => s.id === value[0]);
          return space?.name || '';
        }
        return `${value.length} spaces selected`;
      } else {
        if (value === 'all') return 'All Spaces';
        const space = spaces?.find(s => s.id === value);
        return space?.name || '';
      }
    }
    
    case 'generic': {
      if (Array.isArray(value)) {
        if (value.length === 0) return 'None selected';
        if (value.length === 1) {
          const option = options?.find(o => o.id === value[0]);
          return option?.label || '';
        }
        return `${value.length} selected`;
      } else {
        const option = options?.find(o => o.id === value);
        return option?.label || '';
      }
    }
    
    default:
      return '';
  }
};

// ============== Main UnifiedSelect Template Component ==============
export const UnifiedSelect = ({
  mode,
  value,
  onValueChange,
  placeholder = 'Select...',
  className,
  disabled,
  curatedProfiles = [],
  userProfiles = [],
  onOpenSettings,
  spaces = [],
  allowMultiple = false,
  options = [],
  groups = []
}: UnifiedSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Helper function to measure content width
  const measureContentWidth = useCallback(() => {
    if (!measureRef.current) return 0;
    
    // Get all text content from the dropdown items
    const allTexts: string[] = [];
    
    switch (mode) {
      case 'profile':
        [...curatedProfiles, ...userProfiles].forEach(profile => {
          allTexts.push(profile.name || '');
        });
        break;
      case 'space':
        allTexts.push('All Spaces');
        spaces.forEach(space => {
          allTexts.push(space.name || '');
        });
        break;
      case 'generic':
        options.forEach(option => {
          allTexts.push(option.label || '');
        });
        groups.forEach(group => {
          allTexts.push(group.label || '');
          group.options.forEach(option => {
            allTexts.push(option.label || '');
          });
        });
        break;
    }
    
    // Create temporary element to measure text
    const tempDiv = document.createElement('div');
    tempDiv.style.position = 'absolute';
    tempDiv.style.visibility = 'hidden';
    tempDiv.style.whiteSpace = 'nowrap';
    tempDiv.style.fontSize = '14px'; // text-sm
    tempDiv.style.fontFamily = getComputedStyle(document.body).fontFamily;
    tempDiv.style.padding = '6px 32px 6px 8px'; // Account for check icon and padding
    document.body.appendChild(tempDiv);
    
    let maxWidth = 0;
    allTexts.forEach(text => {
      tempDiv.textContent = text;
      maxWidth = Math.max(maxWidth, tempDiv.offsetWidth);
    });
    
    document.body.removeChild(tempDiv);
    
    // Add extra padding for icons and margins (minimum 200px, maximum 400px)
    return Math.min(Math.max(maxWidth + 40, 200), 400);
  }, [mode, curatedProfiles, userProfiles, spaces, options, groups]);

  // Enhanced position calculation with dynamic width and viewport constraints
  const calculatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    
    const rect = triggerRef.current.getBoundingClientRect();
    const scrollY = window.scrollY;
    const scrollX = window.scrollX;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Calculate dynamic width based on content
    const contentWidth = measureContentWidth();
    const minWidth = Math.max(rect.width, 200); // Minimum width should be button width or 200px
    const optimalWidth = Math.max(contentWidth, minWidth);
    
    // Calculate initial position
    let left = rect.left + scrollX;
    let top = rect.bottom + scrollY + 4;
    let finalWidth = optimalWidth;
    
    // Viewport constraint for horizontal position
    const rightEdge = left + finalWidth;
    if (rightEdge > viewportWidth - 16) { // 16px margin from edge
      // Try to fit by moving left
      left = Math.max(16, viewportWidth - finalWidth - 16);
      
      // If still doesn't fit, reduce width
      if (finalWidth > viewportWidth - 32) {
        finalWidth = viewportWidth - 32;
        left = 16;
      }
    }
    
    // Viewport constraint for vertical position
    const dropdownHeight = 384; // max-height: 24rem = 384px
    const bottomEdge = top + dropdownHeight;
    if (bottomEdge > viewportHeight + scrollY - 16) {
      // Try to position above the trigger
      const abovePosition = rect.top + scrollY - dropdownHeight - 4;
      if (abovePosition > scrollY + 16) {
        top = abovePosition;
      }
    }
    
    setDropdownPosition({
      top,
      left,
      width: finalWidth
    });
  }, [measureContentWidth]);

  // Handle clicks outside the UnifiedSelect Template
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        triggerRef.current &&
        contentRef.current &&
        !triggerRef.current.contains(event.target as Node) &&
        !contentRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (isOpen && event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
      window.addEventListener('scroll', calculatePosition, true);
      window.addEventListener('resize', calculatePosition);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      window.removeEventListener('scroll', calculatePosition, true);
      window.removeEventListener('resize', calculatePosition);
    };
  }, [isOpen, calculatePosition]);

  const handleTriggerClick = () => {
    if (disabled) return;
    
    if (!isOpen) {
      calculatePosition();
    }
    setIsOpen(!isOpen);
  };

  // Handle empty state for profiles in UnifiedSelect Template
  const isEmpty = mode === 'profile' && curatedProfiles.length === 0 && userProfiles.length === 0;
  
  if (isEmpty && onOpenSettings) {
    return (
      <div 
        onClick={onOpenSettings}
        className={cn(
          "flex items-center justify-between w-full px-3 py-2 text-sm border border-border rounded-md",
          "bg-muted text-muted-foreground cursor-pointer hover:bg-muted/80 transition-colors",
          className
        )}
      >
        <span className="whitespace-nowrap">Create your first profile</span>
        <ChevronDown className="h-4 w-4 flex-shrink-0" />
      </div>
    );
  }

  const displayValue = getDisplayValue(value, mode, spaces, curatedProfiles, userProfiles, options);
  const hasValue = Boolean(displayValue);

  const contextValue = {
    value,
    mode,
    onValueChange,
    onClose: handleClose,
    allowMultiple
  };

  return (
    <UnifiedSelectContext.Provider value={contextValue}>
      <div className={cn("relative w-full", className)}>
        <button
          ref={triggerRef}
          type="button"
          className={cn(
            "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm",
            "ring-offset-background placeholder:text-muted-foreground",
            "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
            "disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
            isOpen && "ring-2 ring-ring ring-offset-2",
            // Profile mode specific styling for UnifiedSelect Template
            mode === 'profile' && hasValue && "bg-emerald-50 border-emerald-300 hover:bg-emerald-100",
            mode === 'profile' && !hasValue && "hover:bg-accent"
          )}
          onClick={handleTriggerClick}
          disabled={disabled}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        >
          <span className={cn("truncate", !hasValue && "text-muted-foreground")}>
            {hasValue ? displayValue : placeholder}
          </span>
          <ChevronDown className={cn("h-4 w-4 opacity-50 transition-transform", isOpen && "rotate-180")} />
        </button>

        {isOpen && createPortal(
          <div
            ref={contentRef}
            className={cn(
              "fixed z-50 min-w-[8rem] overflow-auto rounded-md border bg-popover text-popover-foreground shadow-md",
              "animate-in fade-in-0 zoom-in-95 transition-all duration-200"
            )}
            style={{
              top: dropdownPosition.top,
              left: dropdownPosition.left,
              width: dropdownPosition.width,
              maxHeight: '24rem'
            }}
            role="listbox"
            onScroll={(e) => e.stopPropagation()}
          >
            <SelectContent 
              mode={mode}
              curatedProfiles={curatedProfiles}
              userProfiles={userProfiles}
              spaces={spaces}
              options={options}
              groups={groups}
            />
          </div>,
          document.body
        )}
      </div>
    </UnifiedSelectContext.Provider>
  );
};

// ============== Content Components for UnifiedSelect Template ==============
const SelectContent = ({ 
  mode, 
  curatedProfiles = [], 
  userProfiles = [], 
  spaces = [], 
  options = [], 
  groups = [] 
}: {
  mode: string;
  curatedProfiles?: any[];
  userProfiles?: any[];
  spaces?: any[];
  options?: SelectOption[];
  groups?: SelectGroup[];
}) => {
  switch (mode) {
    case 'profile':
      return <ProfileContent curatedProfiles={curatedProfiles} userProfiles={userProfiles} />;
    case 'space':
      return <SpaceContent spaces={spaces} />;
    case 'generic':
      return <GenericContent options={options} groups={groups} />;
    default:
      return null;
  }
};

const ProfileContent = ({ curatedProfiles, userProfiles }: { curatedProfiles: any[]; userProfiles: any[] }) => {
  const { value: activeProfileId } = useSelectContext();

  return (
    <div role="group">
      {/* User Profiles Section */}
      {userProfiles.length > 0 && (
        <>
          <SelectLabel className="px-2 py-1 text-xs font-medium text-muted-foreground">
            User Profiles
          </SelectLabel>
          {userProfiles.map((profile) => (
            <SelectItem 
              key={profile.id} 
              value={profile.id}
              className={cn(
                "cursor-pointer py-2",
                activeProfileId === profile.id 
                  ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200' 
                  : 'hover:bg-accent focus:bg-accent'
              )}
            >
              <div className="flex items-center gap-2 w-full min-w-0">
                <span className="text-base flex-shrink-0">{profile.icon || '👤'}</span>
                <span className="text-sm font-medium truncate">{profile.name}</span>
              </div>
            </SelectItem>
          ))}
        </>
      )}
      
      {/* Quick Profiles Section */}
      {curatedProfiles.length > 0 && (
        <>
          {userProfiles.length > 0 && <SelectSeparator />}
          <SelectLabel className="px-2 py-1 text-xs font-medium text-muted-foreground">
            Quick Profiles
          </SelectLabel>
          {curatedProfiles.map((profile) => (
            <SelectItem 
              key={profile.id} 
              value={profile.id}
              className={cn(
                "cursor-pointer py-2",
                activeProfileId === profile.id 
                  ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200' 
                  : 'hover:bg-accent focus:bg-accent'
              )}
            >
              <div className="flex items-center gap-2 w-full min-w-0">
                <span className="text-base flex-shrink-0">{profile.icon}</span>
                <span className="text-sm font-medium truncate">{profile.name}</span>
              </div>
            </SelectItem>
          ))}
        </>
      )}
    </div>
  );
};

const SpaceContent = ({ spaces }: { spaces: any[] }) => {
  return (
    <div role="group">
      <SelectItem value="all">All Spaces</SelectItem>
      {spaces.map(space => (
        <SelectItem key={space.id} value={space.id}>
          <div className="flex items-center gap-2 w-full min-w-0">
            <span className="flex-shrink-0">{space.is_indoor ? '🏠' : '🌱'}</span>
            <span className="truncate">{space.name}</span>
          </div>
        </SelectItem>
      ))}
    </div>
  );
};

const GenericContent = ({ options, groups }: { options: SelectOption[]; groups: SelectGroup[] }) => {
  return (
    <div role="group">
      {options.map(option => (
        <SelectItem key={option.id} value={option.id}>
          <div className="flex items-center gap-2 w-full min-w-0">
            {option.icon && <span className="flex-shrink-0">{option.icon}</span>}
            <span className="truncate">{option.label}</span>
          </div>
        </SelectItem>
      ))}
      
      {groups.map(group => (
        <div key={group.label}>
          <SelectLabel>{group.label}</SelectLabel>
          {group.options.map(option => (
            <SelectItem key={option.id} value={option.id}>
              <div className="flex items-center gap-2 w-full min-w-0">
                {option.icon && <span className="flex-shrink-0">{option.icon}</span>}
                <span className="truncate">{option.label}</span>
              </div>
            </SelectItem>
          ))}
        </div>
      ))}
    </div>
  );
};

// ============== Sub Components for UnifiedSelect Template ==============
interface SelectItemProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

const SelectItem = ({ value, children, className }: SelectItemProps) => {
  const { value: selectedValue, onValueChange, onClose, allowMultiple, mode } = useSelectContext();
  
  const isSelected = Array.isArray(selectedValue) 
    ? selectedValue.includes(value)
    : selectedValue === value;

  const handleClick = () => {
    if (allowMultiple && Array.isArray(selectedValue)) {
      const newValue = isSelected 
        ? selectedValue.filter(v => v !== value)
        : [...selectedValue, value];
      onValueChange(newValue);
    } else {
      onValueChange(value);
      onClose();
    }
  };

  return (
    <div
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none",
        "hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      role="option"
      aria-selected={isSelected}
      onClick={handleClick}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        {isSelected && <Check className="h-4 w-4" />}
      </span>
      {children}
    </div>
  );
};

interface SelectLabelProps {
  children: React.ReactNode;
  className?: string;
}

const SelectLabel = ({ children, className }: SelectLabelProps) => {
  return (
    <div className={cn("py-1.5 pl-8 pr-2 text-sm font-semibold", className)}>
      {children}
    </div>
  );
};

const SelectSeparator = ({ className }: { className?: string }) => {
  return <div className={cn("-mx-1 my-1 h-px bg-muted", className)} />;
};

export default UnifiedSelect;