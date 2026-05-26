import { RotateCcw, Settings, FileText, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { useUIStore } from "@/store/useUIStore";

interface MobileHeaderDropdownProps {
  onStartNewConversation: () => void;
}

export const MobileHeaderDropdown = ({ onStartNewConversation }: MobileHeaderDropdownProps) => {
  const { answerMode, setAnswerMode, chatTextSize, setChatTextSize } = useUIStore();
  
  const handleAnswerModeToggle = (checked: boolean) => {
    const newMode = checked ? 'complete' : 'concise';
    setAnswerMode(newMode);
  };

  const handleTextSizeChange = (newSize: 'small' | 'normal' | 'large') => {
    setChatTextSize(newSize);
  };

  const isComplete = answerMode === 'complete';
  const answerModeLabel = isComplete ? 'Detailed' : 'Concise';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="icon"
          className="bg-white shadow-md hover:shadow-lg border-gray-200 rounded-full h-10 w-10 transition-shadow"
          aria-label="Open settings menu"
        >
          <Settings className="h-5 w-5 text-gray-600" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end" 
        className="w-52 bg-white border rounded-lg shadow-lg animate-in fade-in-0 zoom-in-95 z-50"
        sideOffset={8}
      >
        <DropdownMenuItem 
          onClick={onStartNewConversation}
          className="flex items-center space-x-2 px-3 py-2 cursor-pointer hover:bg-muted/50"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset Chat</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem 
          className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-muted/50"
          onSelect={(e) => e.preventDefault()}
        >
          <div className="flex items-center space-x-2">
            <FileText className="h-4 w-4" />
            <span className="text-sm font-medium">{answerModeLabel}</span>
          </div>
          <Switch
            checked={isComplete}
            onCheckedChange={handleAnswerModeToggle}
            className="data-[state=checked]:bg-primary scale-90"
            onClick={(e) => e.stopPropagation()}
          />
        </DropdownMenuItem>

        <DropdownMenuItem 
          className="flex flex-col px-3 py-2 cursor-pointer hover:bg-muted/50 space-y-2"
          onSelect={(e) => e.preventDefault()}
        >
          <div className="flex items-center space-x-2 w-full">
            <Type className="h-4 w-4" />
            <span className="text-sm font-medium">Text Size</span>
          </div>
          <div className="flex w-full bg-slate-100 rounded-md p-1">
            {(['small', 'normal', 'large'] as const).map((size) => (
              <button
                key={size}
                onClick={(e) => {
                  e.stopPropagation();
                  handleTextSizeChange(size);
                }}
                className={`flex-1 px-2 py-1 text-xs rounded transition-colors ${
                  chatTextSize === size
                    ? 'bg-white text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {size.charAt(0).toUpperCase() + size.slice(1)}
              </button>
            ))}
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
