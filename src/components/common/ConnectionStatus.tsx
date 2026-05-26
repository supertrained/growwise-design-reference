
import React from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { useOfflineQueue } from '@/hooks/useOfflineQueue';
import { Badge } from '@/components/ui/badge';

export const ConnectionStatus = () => {
  const { isOnline, queueSize } = useOfflineQueue();

  if (isOnline && queueSize === 0) {
    return null; // Don't show anything when online with no queued items
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Badge 
        variant={isOnline ? "default" : "destructive"}
        className="flex items-center gap-2 px-3 py-2"
      >
        {isOnline ? (
          <>
            <Wifi className="h-4 w-4" />
            Online
            {queueSize > 0 && (
              <span className="ml-1 bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded text-xs">
                {queueSize} pending
              </span>
            )}
          </>
        ) : (
          <>
            <WifiOff className="h-4 w-4" />
            Offline
          </>
        )}
      </Badge>
    </div>
  );
};
