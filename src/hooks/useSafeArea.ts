import { useEffect, useState } from 'react';

interface SafeAreaInsets {
  top: number;
  bottom: number;
  left: number;
  right: number;
  hasSupport: boolean;
}

export function useSafeArea(): SafeAreaInsets {
  const [safeArea, setSafeArea] = useState<SafeAreaInsets>({
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    hasSupport: false,
  });

  useEffect(() => {
    const updateSafeArea = () => {
      // Check if we're in a browser environment
      if (typeof window === 'undefined') return;

      // Get CSS env() values for safe area insets with fallbacks
      const computedStyle = getComputedStyle(document.documentElement);
      
      // Try to get safe area values, with fallbacks for mobile
      const topValue = computedStyle.getPropertyValue('--safe-area-inset-top');
      const bottomValue = computedStyle.getPropertyValue('--safe-area-inset-bottom');
      const leftValue = computedStyle.getPropertyValue('--safe-area-inset-left');
      const rightValue = computedStyle.getPropertyValue('--safe-area-inset-right');
      
      const top = parseInt(topValue.replace('px', '')) || 0;
      const bottom = parseInt(bottomValue.replace('px', '')) || 0;
      const left = parseInt(leftValue.replace('px', '')) || 0;
      const right = parseInt(rightValue.replace('px', '')) || 0;

      // Debug logging for Android safe area detection
      if (bottom > 0 || bottomValue) {
        console.log('Safe Area Debug:', {
          bottomValue,
          bottomParsed: bottom,
          hasSupport: topValue !== '' || hasSafeAreaSupport(),
          platform: window.navigator.userAgent.includes('Android') ? 'Android' : 'Other'
        });
      }

      // Detect if we have safe area support
      const hasSupport = topValue !== '' || hasSafeAreaSupport();
      
      // Apply mobile-specific fallbacks if no safe area detected
      const mobileTop = top > 0 ? top : (window.innerHeight < 700 ? 16 : 12);
      const mobileBottom = bottom > 0 ? bottom : 0;

      setSafeArea({ 
        top: mobileTop, 
        bottom: mobileBottom, 
        left, 
        right, 
        hasSupport 
      });
    };

    // Update on mount and when viewport changes
    updateSafeArea();
    window.addEventListener('resize', updateSafeArea);
    window.addEventListener('orientationchange', updateSafeArea);
    
    // Also listen for load event to catch late-loading safe area values
    window.addEventListener('load', updateSafeArea);

    // Watch for CSS variable changes from native code (MainActivity injection)
    const observer = new MutationObserver(() => {
      updateSafeArea();
    });
    
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['style']
    });
    
    // Listen for custom safe-area-updated event from MainActivity.java
    const handleSafeAreaEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ bottom: number }>;
      if (customEvent.detail?.bottom !== undefined) {
        setSafeArea(prev => ({
          ...prev,
          bottom: customEvent.detail.bottom,
          hasSupport: true
        }));
      }
    };
    
    window.addEventListener('safe-area-updated', handleSafeAreaEvent);

    return () => {
      window.removeEventListener('resize', updateSafeArea);
      window.removeEventListener('orientationchange', updateSafeArea);
      window.removeEventListener('load', updateSafeArea);
      window.removeEventListener('safe-area-updated', handleSafeAreaEvent);
      observer.disconnect();
    };
  }, []);

  return safeArea;
}

// Utility function to check if device has safe areas (notch, etc.)
export function hasSafeAreaSupport(): boolean {
  if (typeof window === 'undefined') return false;
  
  const testEl = document.createElement('div');
  testEl.style.paddingTop = 'env(safe-area-inset-top, 0px)';
  document.body.appendChild(testEl);
  
  const computedPadding = getComputedStyle(testEl).paddingTop;
  document.body.removeChild(testEl);
  
  return computedPadding !== '0px';
}