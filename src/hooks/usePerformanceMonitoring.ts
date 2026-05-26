
import { useEffect, useRef } from 'react';

interface PerformanceMetrics {
  componentName: string;
  renderTime?: number;
  mountTime?: number;
}

export const usePerformanceMonitoring = (componentName: string) => {
  const renderStartTime = useRef<number>();
  const mountTime = useRef<number>();

  // Track render performance
  useEffect(() => {
    renderStartTime.current = performance.now();
  });

  // Track mount performance
  useEffect(() => {
    mountTime.current = performance.now();
    
    return () => {
      // Log performance metrics on unmount (if needed for debugging)
      if (process.env.NODE_ENV === 'development') {
        console.log(`${componentName} performance:`, {
          mountTime: mountTime.current,
          renderTime: renderStartTime.current ? performance.now() - renderStartTime.current : 0
        });
      }
    };
  }, [componentName]);

  // Function to manually log performance
  const logPerformance = (additionalMetrics?: Record<string, any>) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`${componentName} metrics:`, {
        renderTime: renderStartTime.current ? performance.now() - renderStartTime.current : 0,
        mountTime: mountTime.current,
        ...additionalMetrics
      });
    }
  };

  return { logPerformance };
};
