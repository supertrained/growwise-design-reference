
import { useState } from "react";

export const useSettingsData = () => {
  const [notifications, setNotifications] = useState({
    watering_reminders: true,
    pest_alerts: true,
    weather_updates: true,
    harvest_time: true,
    email_notifications: false,
    push_notifications: true,
  });

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
    console.log("Settings updated - Your notification preferences have been saved");
  };

  return {
    notifications,
    handleNotificationChange
  };
};
