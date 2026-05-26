import { useEffect, useState } from 'react';

/**
 * Hook that triggers a re-render when the date changes (at midnight)
 * This ensures the seasonal timeline updates daily without needing a page refresh
 */
export const useDailyRefresh = () => {
  const [currentDate, setCurrentDate] = useState(() => new Date().toDateString());

  useEffect(() => {
    const updateDate = () => {
      setCurrentDate(new Date().toDateString());
    };

    // Calculate time until next midnight
    const getTimeUntilMidnight = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0); // Next midnight
      return midnight.getTime() - now.getTime();
    };

    // Set initial timeout to next midnight
    const timeoutId = setTimeout(() => {
      updateDate();
      
      // After first midnight, update every 24 hours
      const intervalId = setInterval(updateDate, 24 * 60 * 60 * 1000);
      
      return () => clearInterval(intervalId);
    }, getTimeUntilMidnight());

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  return currentDate;
};