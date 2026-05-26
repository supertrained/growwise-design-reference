
import { useAccessibility } from '@/context/AccessibilityContext';
import { useAuth } from '@/context/AuthContext';

export const useAccessibilityMode = () => {
  const { accessibilityMode, setAccessibilityMode } = useAccessibility();
  const { updateProfile } = useAuth();

  const toggleAccessibilityMode = async (value: boolean) => {
    try {
      // Optimistically update the UI immediately
      setAccessibilityMode(value);
      
      // Update the profile in the database
      await updateProfile({ accessibility_mode: value });
      console.log(`Accessibility mode ${value ? 'enabled' : 'disabled'}`);
      
    } catch (error) {
      // Revert the optimistic update on error
      setAccessibilityMode(!value);
      console.error('Error updating accessibility mode:', error);
    }
  };

  return {
    accessibilityMode,
    toggleAccessibilityMode
  };
};
