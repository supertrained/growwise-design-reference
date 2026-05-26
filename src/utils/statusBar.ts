import { StatusBar, Style } from '@capacitor/status-bar';
import { Capacitor } from '@capacitor/core';

export const configureStatusBar = async (isDark = false) => {
  if (!Capacitor.isNativePlatform()) {
    return; // Web platform doesn't need status bar configuration
  }

  try {
    // Set status bar style based on app theme
    await StatusBar.setStyle({
      style: isDark ? Style.Dark : Style.Light,
    });

    // Set status bar background color to match header
    await StatusBar.setBackgroundColor({
      color: '#ffffff', // White background to match header
    });

    // Disable overlay so content respects system UI
    await StatusBar.setOverlaysWebView({
      overlay: false,
    });
  } catch (error) {
    // Status bar configuration failed
  }
};

export const hideStatusBar = async () => {
  if (!Capacitor.isNativePlatform()) return;
  
  try {
    await StatusBar.hide();
  } catch (error) {
    // Failed to hide status bar
  }
};

export const showStatusBar = async () => {
  if (!Capacitor.isNativePlatform()) return;
  
  try {
    await StatusBar.show();
  } catch (error) {
    // Failed to show status bar
  }
};

export const configureSystemUI = async () => {
  if (!Capacitor.isNativePlatform()) return;
  
  try {
    // Disable overlay mode to respect system UI
    await StatusBar.setOverlaysWebView({ overlay: false });
    
    // Set status bar style (light content on dark background)
    await StatusBar.setStyle({ style: Style.Light });
    
    // Set status bar background to match app header
    await StatusBar.setBackgroundColor({ color: '#ffffff' });
    
    // Ensure status bar is visible
    await StatusBar.show();
    
    console.log('System UI configured successfully');
  } catch (error) {
    console.error('Failed to configure system UI:', error);
  }
};