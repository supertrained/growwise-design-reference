
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Smartphone, Mail, Bell } from "lucide-react";

interface NotificationMethodsProps {
  notifications: {
    email_notifications: boolean;
    push_notifications: boolean;
  };
  onNotificationChange: (key: string, value: boolean) => void;
}

const NotificationMethods = ({ notifications, onNotificationChange }: NotificationMethodsProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Smartphone className="h-5 w-5" />
          <span>Notification Methods</span>
        </CardTitle>
        <CardDescription>
          Choose how you want to receive notifications
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5 flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <div>
                <Label htmlFor="email">Email Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive notifications via email
                </p>
              </div>
            </div>
            <Switch
              id="email"
              checked={notifications.email_notifications}
              onCheckedChange={(value) => onNotificationChange('email_notifications', value)}
            />
          </div>
          
          <Separator />
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5 flex items-center space-x-2">
              <Bell className="h-4 w-4" />
              <div>
                <Label htmlFor="push">Push Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive push notifications in your browser
                </p>
              </div>
            </div>
            <Switch
              id="push"
              checked={notifications.push_notifications}
              onCheckedChange={(value) => onNotificationChange('push_notifications', value)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NotificationMethods;
