
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface WhenToPruneDropdownProps {
  pruningTimes: string[];
}

const WhenToPruneDropdown = ({ pruningTimes }: WhenToPruneDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-2">
      <div className="text-sm font-medium">When to Give Me a Trim</div>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <div className="flex items-center border border-gray-200">
          <div className="flex-1 p-3 pointer-events-none">
            <div className="text-sm font-medium text-gray-800">Best Pruning Times</div>
          </div>
          <CollapsibleTrigger asChild>
            <button className="p-2 hover:bg-gray-100 rounded-r-lg transition-colors w-8 h-8 flex items-center justify-center">
              {isOpen ? (
                <ChevronUp className="h-4 w-4 text-gray-600" />
              ) : (
                <ChevronDown className="h-4 w-4 text-gray-600" />
              )}
            </button>
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent className="bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="py-2">
            {pruningTimes.map((time, index) => (
              <div key={index} className="px-3 py-2 flex items-center space-x-2">
                <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                <span className="text-sm">{time}</span>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default WhenToPruneDropdown;
