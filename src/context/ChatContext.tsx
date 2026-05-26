
import { createContext, useContext, useState, ReactNode } from 'react';
import { ChatMessage, ChatSession } from '@/types';
import { useAuth } from './AuthContext';
import { useUserStats } from '@/hooks/useUserStats';

interface ChatContextType {
  currentSession: ChatSession | null;
  isLoading: boolean;
  createSession: () => Promise<ChatSession>;
  sendMessage: (content: string) => Promise<ChatMessage>;
  fetchSessions: () => Promise<ChatSession[]>;
  setCurrentSession: (session: ChatSession) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const { incrementSageInteractions } = useUserStats();
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Create a new chat session
  const createSession = async () => {
    setIsLoading(true);
    try {
      // Mock creating a session - in a real app, insert into Supabase
      const newSession: ChatSession = {
        id: `session-${Date.now()}`,
        user_id: user?.id || '',
        messages: [{
          role: 'system',
          content: 'I am Lilly AI, your personal gardening assistant. I can help with plant selection, garden care advice, and troubleshooting for your specific spaces and plants.',
          timestamp: new Date().toISOString()
        }],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      
      setCurrentSession(newSession);
      return newSession;
    } catch (error) {
      console.error('Error creating chat session:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Send a message in the current session
  const sendMessage = async (content: string) => {
    if (!currentSession) {
      throw new Error('No active chat session');
    }
    
    setIsLoading(true);
    try {
      // Increment Sage interactions counter
      await incrementSageInteractions();
      
      // Create user message
      const userMessage: ChatMessage = {
        role: 'user',
        content,
        timestamp: new Date().toISOString()
      };
      
      // Add to current session
      setCurrentSession(prev => {
        if (!prev) return null;
        
        return {
          ...prev,
          messages: [...prev.messages, userMessage],
          updated_at: new Date().toISOString()
        };
      });
      
      // In a real app, you would call OpenAI API here
      // For the MVP, we'll simulate a response
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          role: 'assistant',
          content: generateMockResponse(content),
          timestamp: new Date().toISOString()
        };
        
        setCurrentSession(prev => {
          if (!prev) return null;
          
          return {
            ...prev,
            messages: [...prev.messages, assistantMessage],
            updated_at: new Date().toISOString()
          };
        });
        
        setIsLoading(false);
      }, 1500); // Simulate API delay
      
      return userMessage;
    } catch (error) {
      console.error('Error sending message:', error);
      setIsLoading(false);
      throw error;
    }
  };

  // Mock response generator
  const generateMockResponse = (userMessage: string): string => {
    const lowercaseMsg = userMessage.toLowerCase();
    
    if (lowercaseMsg.includes('plant') && (lowercaseMsg.includes('recommend') || lowercaseMsg.includes('suggestion'))) {
      return "Based on your garden spaces, I'd recommend growing basil in your Kitchen Windowsill. It thrives in partial sun conditions, and the ceramic pot with drainage is perfect. For your Backyard Garden Bed which gets full sun, I'd suggest tomatoes or peppers - they'll love that loamy soil!";
    }
    
    if (lowercaseMsg.includes('water') || lowercaseMsg.includes('watering')) {
      return "For your basil plant, water when the top inch of soil feels dry. Usually this means watering every 3-4 days. Since your kitchen windowsill gets moderate light and has low draft, watch for the leaves to slightly droop as an indicator it needs water. Don't overwater though - the drainage holes in your ceramic pot help, but basil prefers to dry out between waterings.";
    }
    
    if (lowercaseMsg.includes('sunlight') || lowercaseMsg.includes('light')) {
      return "Your kitchen windowsill is getting partial shade according to your setup, which is around 3-6 hours of direct sunlight daily. This is good for herbs like basil and mint, but if you're noticing leggy growth (long stems with few leaves), the plant might need more light. You could rotate it regularly or consider supplementing with a small grow light during winter months.";
    }
    
    return "I'd be happy to help you with your garden! Based on your spaces, I can provide personalized recommendations for plant choices, care routines, or troubleshooting. What specific aspect of your garden would you like assistance with today?";
  };

  // Fetch all chat sessions
  const fetchSessions = async () => {
    setIsLoading(true);
    try {
      // Mock fetching sessions - in a real app, get from Supabase
      const mockSessions: ChatSession[] = [
        {
          id: 'session-1',
          user_id: user?.id || '',
          messages: [
            {
              role: 'system',
              content: 'I am Lilly AI, your personal gardening assistant.',
              timestamp: new Date(Date.now() - 86400000).toISOString()
            },
            {
              role: 'user',
              content: 'What should I plant in my kitchen windowsill?',
              timestamp: new Date(Date.now() - 86400000 + 60000).toISOString()
            },
            {
              role: 'assistant',
              content: 'Your kitchen windowsill with partial shade would be perfect for herbs like basil, mint, or chives! These herbs do well in 3-6 hours of sunlight.',
              timestamp: new Date(Date.now() - 86400000 + 120000).toISOString()
            }
          ],
          created_at: new Date(Date.now() - 86400000).toISOString(),
          updated_at: new Date(Date.now() - 86400000 + 120000).toISOString()
        }
      ];
      
      return mockSessions;
    } catch (error) {
      console.error('Error fetching chat sessions:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ChatContext.Provider value={{
      currentSession,
      isLoading,
      createSession,
      sendMessage,
      fetchSessions,
      setCurrentSession
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
