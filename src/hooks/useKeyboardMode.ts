import { useEffect } from 'react';
import { Capacitor } from '@capacitor/core';

type KeyboardMode = 'resize' | 'overlap' | 'pan';

declare global {
  interface Window {
    AndroidKeyboard?: {
      setMode: (mode: string) => void;
      getMode: () => string;
    };
  }
}

/**
 * Hook to control Android keyboard behavior on specific pages.
 * 
 * @param mode - The desired keyboard mode:
 *   - 'resize': Default. Content resizes when keyboard appears (adjustResize)
 *   - 'overlap': Keyboard overlaps content, no resize (adjustNothing)
 *   - 'pan': Content pans/scrolls up (adjustPan)
 */
export function useKeyboardMode(mode: KeyboardMode = 'resize') {
  useEffect(() => {
    if (Capacitor.getPlatform() !== 'android') {
      return;
    }
    
    if (!window.AndroidKeyboard) {
      console.warn('[useKeyboardMode] AndroidKeyboard interface not available');
      return;
    }
    
    const previousMode = window.AndroidKeyboard.getMode();
    
    console.log(`[useKeyboardMode] Setting keyboard mode to: ${mode}`);
    window.AndroidKeyboard.setMode(mode);
    
    return () => {
      if (window.AndroidKeyboard) {
        console.log(`[useKeyboardMode] Restoring keyboard mode to: ${previousMode}`);
        window.AndroidKeyboard.setMode(previousMode);
      }
    };
  }, [mode]);
}
