
import { useState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';

interface QueuedMutation {
  id: string;
  operation: string;
  data: any;
  timestamp: number;
}

export const useOfflineQueue = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [queue, setQueue] = useState<QueuedMutation[]>([]);
  const queryClient = useQueryClient();

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      // Process queued mutations when back online
      processQueue();
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const addToQueue = (operation: string, data: any) => {
    const mutation: QueuedMutation = {
      id: `${Date.now()}-${Math.random()}`,
      operation,
      data,
      timestamp: Date.now(),
    };

    setQueue(prev => [...prev, mutation]);
    
    // Store in localStorage for persistence
    const storedQueue = JSON.parse(localStorage.getItem('offline-queue') || '[]');
    localStorage.setItem('offline-queue', JSON.stringify([...storedQueue, mutation]));
  };

  const processQueue = async () => {
    const storedQueue = JSON.parse(localStorage.getItem('offline-queue') || '[]');
    
    for (const mutation of storedQueue) {
      try {
        // Process each mutation based on operation type
        console.log('Processing queued mutation:', mutation);
        
        // Here you would implement the actual mutation processing
        // For now, we'll just invalidate relevant queries
        queryClient.invalidateQueries();
        
      } catch (error) {
        console.error('Failed to process queued mutation:', error);
      }
    }
    
    // Clear queue after processing
    localStorage.removeItem('offline-queue');
    setQueue([]);
  };

  return {
    isOnline,
    queueSize: queue.length,
    addToQueue,
    processQueue,
  };
};
