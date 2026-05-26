import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight, Info } from "lucide-react";

interface MissingField {
  name: string;
  explanation: string;
}

interface IncompleteFieldsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  missingFields: MissingField[];
  onContinue: () => void;
  onGoBack: () => void;
}

export const IncompleteFieldsDialog: React.FC<IncompleteFieldsDialogProps> = ({
  open,
  onOpenChange,
  missingFields,
  onContinue,
  onGoBack,
}) => {
  const [expandedField, setExpandedField] = useState<string | null>(null);

  const toggleExpanded = (fieldName: string) => {
    setExpandedField(expandedField === fieldName ? null : fieldName);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg md:text-xl font-semibold leading-snug">
            Complete your space details
          </DialogTitle>
          <DialogDescription className="text-sm leading-5 text-muted-foreground">
            For the best experience with Lilly and accurate guidance from Lilly, our garden companion, complete these fields:
          </DialogDescription>
        </DialogHeader>
        
        <div className="py-4 space-y-3 max-h-60 overflow-y-auto">
          {missingFields.map((field, index) => (
            <div key={index} className="border rounded-lg">
              <button
                onClick={() => toggleExpanded(field.name)}
                className="w-full p-3 text-left flex items-center justify-between hover:bg-muted/50 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                  <span className="text-sm font-medium text-foreground">{field.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Info className="h-3 w-3 text-muted-foreground" />
                  {expandedField === field.name ? (
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
              </button>
              
              {expandedField === field.name && (
                <div className="px-3 pb-3">
                  <div className="bg-muted/30 rounded p-3 border-l-2 border-amber-500">
                    <p className="text-xs leading-5 text-muted-foreground">
                      {field.explanation}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <DialogFooter className="gap-2 flex-col sm:flex-row">
          <Button variant="outline" onClick={onGoBack} className="w-full sm:w-auto">
            Go Back & Complete
          </Button>
          <Button onClick={onContinue} className="w-full sm:w-auto">
            Continue Anyway
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};