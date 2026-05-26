import { Type } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useUIStore } from "@/store/useUIStore";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";

const DisplaySettings = () => {
  const { textSize, setTextSize } = useUIStore();
  const { user } = useAuth();

  const handleTextSizeChange = async (newSize: 'small' | 'normal' | 'large') => {
    setTextSize(newSize);
    
    // Save to database if user is authenticated
    if (user?.id) {
      await supabase
        .from('profiles')
        .update({ text_size: newSize })
        .eq('id', user.id);
    }
  };

  const sizeOptions = [
    { value: 'small' as const, label: 'Small', description: 'Compact text' },
    { value: 'normal' as const, label: 'Normal', description: 'Default size' },
    { value: 'large' as const, label: 'Large', description: '25% larger' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Type className="h-5 w-5" />
          Display
        </CardTitle>
        <CardDescription>
          Customize the appearance of the app
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">App Text Size</label>
          <p className="text-xs text-muted-foreground mb-3">
            Adjust the text size throughout the app (navigation excluded)
          </p>
          <div className="flex gap-2">
            {sizeOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleTextSizeChange(option.value)}
                className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
                  textSize === option.value
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-muted bg-card text-foreground hover:border-muted-foreground/30'
                }`}
              >
                <div className="text-sm font-medium">{option.label}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{option.description}</div>
              </button>
            ))}
          </div>
        </div>

      </CardContent>
    </Card>
  );
};

export default DisplaySettings;
