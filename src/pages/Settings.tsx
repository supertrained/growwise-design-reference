import AppLayout from "@/components/layout/AppLayout";
import NotificationSettings from "@/components/settings/NotificationSettings";
import NotificationMethods from "@/components/settings/NotificationMethods";
import AccountManagement from "@/components/settings/AccountManagement";
import { useSettingsData } from "@/hooks/useSettingsData";

const Settings = () => {
  const { 
    notifications, 
    handleNotificationChange
  } = useSettingsData();

  return (
    <AppLayout title="Settings">
      <div className="max-w-4xl mx-auto px-4 md:px-6 pt-6 md:pt-8 space-y-6 md:space-y-8">
        <NotificationSettings 
          notifications={notifications}
          onNotificationChange={handleNotificationChange}
        />

        <NotificationMethods 
          notifications={notifications}
          onNotificationChange={handleNotificationChange}
        />

        <AccountManagement />
      </div>
    </AppLayout>
  );
};

export default Settings;
