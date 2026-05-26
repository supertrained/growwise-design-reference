
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Eye } from "lucide-react";

interface AccessibilitySettingsProps {
  accessibilityMode: boolean;
  onAccessibilityModeChange: (value: boolean) => void;
}

const AccessibilitySettings = ({ accessibilityMode, onAccessibilityModeChange }: AccessibilitySettingsProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Eye className="h-5 w-5" />
          <span>Accessibility</span>
        </CardTitle>
        <CardDescription>
          Configure accessibility options to make the app easier to use
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="accessibility-mode">Mobile Accessibility Mode</Label>
            <p className="text-sm text-muted-foreground">
              Enables larger buttons, increased text size, improved spacing, and enhanced touch targets for easier navigation
            </p>
          </div>
          <Switch
            id="accessibility-mode"
            checked={accessibilityMode}
            onCheckedChange={onAccessibilityModeChange}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default AccessibilitySettings;
