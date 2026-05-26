import { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useUIStore } from '@/store/useUIStore';

export const useUserSettings = () => {
  const { user } = useAuth();
  const { setAnswerMode, setTextSize } = useUIStore();

  useEffect(() => {
    if (user) {
      // Load settings from user profile
      if (user.answer_mode) {
        setAnswerMode(user.answer_mode as 'concise' | 'complete');
      }
      if (user.text_size) {
        setTextSize(user.text_size as 'small' | 'normal' | 'large');
      }
    }
  }, [user, setAnswerMode, setTextSize]);
};