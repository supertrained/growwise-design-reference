import React from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormInfoIconProps {
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}

/**
 * A standardized info icon for forms across the app.
 * Use this to provide additional context or explanations for form fields.
 */
const FormInfoIcon = ({ 
  onClick, 
  className,
  ariaLabel = "Learn more about this field"
}: FormInfoIconProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center",
        "h-5 w-5 rounded-full",
        "bg-primary/15 hover:bg-primary/25",
        "text-primary",
        "ring-1 ring-primary/30",
        "transition-all duration-200",
        "cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1",
        className
      )}
      aria-label={ariaLabel}
    >
      <Info className="h-3.5 w-3.5" />
    </button>
  );
};

export { FormInfoIcon };
