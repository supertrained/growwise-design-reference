import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useUIStore } from "@/store/useUIStore";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";

export const ResponseModeToggle = () => {
  const { answerMode, setAnswerMode } = useUIStore();
  const { user } = useAuth();
  
  const handleToggle = async (checked: boolean) => {
    const newMode = checked ? 'complete' : 'concise';
    setAnswerMode(newMode);
    
    // Save to database if user is authenticated
    if (user?.id) {
      await supabase
        .from('profiles')
        .update({ answer_mode: newMode })
        .eq('id', user.id);
    }
  };

  const isComplete = answerMode === 'complete';
  const displayLabel = isComplete ? 'Detailed' : 'Concise';

  return (
    <div className="flex items-center space-x-3">
      <Label 
        htmlFor="answer-mode" 
        className="text-sm font-medium text-muted-foreground cursor-pointer select-none"
      >
        {displayLabel}
      </Label>
      <Switch
        id="answer-mode"
        checked={isComplete}
        onCheckedChange={handleToggle}
        aria-label={`Toggle response mode. Currently set to ${answerMode}`}
        className="data-[state=checked]:bg-primary"
      />
    </div>
  );
};