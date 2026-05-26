
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Bell } from "lucide-react";

interface NotificationSettingsProps {
  notifications: {
    watering_reminders: boolean;
    pest_alerts: boolean;
    weather_updates: boolean;
    harvest_time: boolean;
  };
  onNotificationChange: (key: string, value: boolean) => void;
}

const NotificationSettings = ({ notifications, onNotificationChange }: NotificationSettingsProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Bell className="h-5 w-5" />
          <span>Notifications</span>
        </CardTitle>
        <CardDescription>
          Manage how you receive updates about your garden
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="watering">Watering Reminders</Label>
              <p className="text-sm text-muted-foreground">
                Get notified when your plants need watering
              </p>
            </div>
            <Switch
              id="watering"
              checked={notifications.watering_reminders}
              onCheckedChange={(value) => onNotificationChange('watering_reminders', value)}
            />
          </div>
          
          <Separator />
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="pest">Pest Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Receive alerts about potential pest issues
              </p>
            </div>
            <Switch
              id="pest"
              checked={notifications.pest_alerts}
              onCheckedChange={(value) => onNotificationChange('pest_alerts', value)}
            />
          </div>
          
          <Separator />
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="weather">Weather Updates</Label>
              <p className="text-sm text-muted-foreground">
                Get notified about weather changes affecting your garden
              </p>
            </div>
            <Switch
              id="weather"
              checked={notifications.weather_updates}
              onCheckedChange={(value) => onNotificationChange('weather_updates', value)}
            />
          </div>
          
          <Separator />
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="harvest">Harvest Time</Label>
              <p className="text-sm text-muted-foreground">
                Receive notifications when plants are ready to harvest
              </p>
            </div>
            <Switch
              id="harvest"
              checked={notifications.harvest_time}
              onCheckedChange={(value) => onNotificationChange('harvest_time', value)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NotificationSettings;
