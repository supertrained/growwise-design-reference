import { Capacitor } from '@capacitor/core';

export const isNativeMobile = () => {
  return Capacitor.isNativePlatform();
};

export const getAuthRedirectUrl = () => {
  if (isNativeMobile()) {
    // Mobile: Use custom deep link
    return 'growwise://auth-callback';
  } else {
    // Web: Use the actual web URL
    return `${window.location.origin}/auth`;
  }
};
