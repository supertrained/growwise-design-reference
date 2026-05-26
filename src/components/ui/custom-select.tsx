import React, { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { Check, ChevronDown } from 'lucide-react';

interface CustomSelectProps {
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

interface CustomSelectContextType {
  value?: string;
  onValueChange?: (value: string) => void;
  onClose: () => void;
}

const CustomSelectContext = React.createContext<CustomSelectContextType | null>(null);

export const CustomSelect = ({
  value,
  onValueChange,
  placeholder,
  children,
  className,
  disabled
}: CustomSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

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

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleTriggerClick = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const contextValue = {
    value,
    onValueChange,
    onClose: handleClose
  };

  return (
    <CustomSelectContext.Provider value={contextValue}>
      <div className={cn("relative", className)}>
        <button
          ref={triggerRef}
          type="button"
          className={cn(
            "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm",
            "ring-offset-background placeholder:text-muted-foreground",
            "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
            "disabled:cursor-not-allowed disabled:opacity-50",
            isOpen && "ring-2 ring-ring ring-offset-2"
          )}
          onClick={handleTriggerClick}
          disabled={disabled}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        >
          <span className={cn("truncate", !value && "text-muted-foreground")}>
            {value ? (
              <CustomSelectValue value={value}>{children}</CustomSelectValue>
            ) : (
              placeholder
            )}
          </span>
          <ChevronDown className={cn("h-4 w-4 opacity-50 transition-transform", isOpen && "rotate-180")} />
        </button>

        {isOpen && (
          <div
            ref={contentRef}
            className={cn(
              "absolute z-50 mt-1 w-full min-w-[8rem] overflow-auto rounded-md border bg-popover text-popover-foreground shadow-md",
              "animate-in fade-in-0 zoom-in-95"
            )}
            style={{
              maxHeight: '24rem'
            }}
            role="listbox"
            onScroll={(e) => e.stopPropagation()}
          >
            {children}
          </div>
        )}
      </div>
    </CustomSelectContext.Provider>
  );
};

const CustomSelectValue = ({ value, children }: { value: string; children: React.ReactNode }) => {
  const findSelectedLabel = (children: React.ReactNode): React.ReactNode => {
    let selectedLabel: React.ReactNode = value;
    
    const searchInChildren = (childNodes: React.ReactNode): React.ReactNode => {
      let found: React.ReactNode = null;
      
      React.Children.forEach(childNodes, (child) => {
        if (found) return; // Already found, skip
        
        if (React.isValidElement(child)) {
          // Check if this is a CustomSelectItem with matching value
          if (child.type === CustomSelectItem && child.props.value === value) {
            found = child.props.children;
          } 
          // Check CustomSelectGroup children
          else if (child.props.children) {
            const nested = searchInChildren(child.props.children);
            if (nested && nested !== value) {
              found = nested;
            }
          }
        }
      });
      
      return found;
    };
    
    const result = searchInChildren(children);
    return result || value;
  };

  return <>{findSelectedLabel(children)}</>;
};

interface CustomSelectItemProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export const CustomSelectItem = ({ value, children, className }: CustomSelectItemProps) => {
  const context = React.useContext(CustomSelectContext);
  
  if (!context) {
    throw new Error('CustomSelectItem must be used within CustomSelect');
  }

  const { value: selectedValue, onValueChange, onClose } = context;
  const isSelected = selectedValue === value;

  const handleClick = () => {
    onValueChange?.(value);
    onClose();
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

interface CustomSelectGroupProps {
  children: React.ReactNode;
}

export const CustomSelectGroup = ({ children }: CustomSelectGroupProps) => {
  return <div role="group">{children}</div>;
};

interface CustomSelectLabelProps {
  children: React.ReactNode;
  className?: string;
}

export const CustomSelectLabel = ({ children, className }: CustomSelectLabelProps) => {
  return (
    <div className={cn("py-1.5 pl-8 pr-2 text-sm font-semibold", className)}>
      {children}
    </div>
  );
};

interface CustomSelectSeparatorProps {
  className?: string;
}

export const CustomSelectSeparator = ({ className }: CustomSelectSeparatorProps) => {
  return <div className={cn("-mx-1 my-1 h-px bg-muted", className)} />;
};