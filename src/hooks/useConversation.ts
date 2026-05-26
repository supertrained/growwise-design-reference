
import { useState, useEffect } from 'react';
import { conversationService, type Conversation, type Message } from '@/services/conversationService';
import { useAuth } from '@/context/AuthContext';
import { contextDataService } from '@/services/contextDataService';
import { MessageContext } from '@/types/context';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  error?: boolean;
}

export const useConversation = () => {
  const { user } = useAuth();
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Convert database message to chat message format
  const convertMessage = (msg: Message): ChatMessage => ({
    id: msg.id,
    role: msg.sender === 'user' ? 'user' : 'assistant',
    content: msg.content,
    timestamp: msg.created_at
  });

  // Load conversation and messages
  const loadConversation = async () => {
    if (!user?.id) return;

    setIsLoading(true);
    
    try {
      const conv = await conversationService.getOrCreateConversation(user.id);
      if (conv) {
        setConversation(conv);
        const msgs = await conversationService.getMessages(conv.id);
        const chatMessages = msgs.map(convertMessage);
        setMessages(chatMessages);
      }
    } catch (error) {
      console.error('Error loading conversation:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Add a message to the conversation
  const addMessage = async (role: 'user' | 'assistant', content: string, error?: boolean): Promise<ChatMessage> => {
    if (!conversation || !user?.id) {
      throw new Error('No active conversation');
    }

    // Use a stable ID that won't change - prevents React key flickering
    const stableId = `msg-${Date.now()}-${Math.random().toString(36).slice(2)}`;

    // Create optimistic message immediately for instant UI update
    const optimisticMessage: ChatMessage = {
      id: stableId,
      role,
      content,
      timestamp: new Date().toISOString(),
      error
    };

    // Update local state immediately for instant feedback
    setMessages(prev => [...prev, optimisticMessage]);

    const sender = role === 'user' ? 'user' : 'ai';
    
    // Gather context data for user messages (async, doesn't block UI)
    let contextData: MessageContext | undefined;
    if (role === 'user') {
      try {
        contextData = await contextDataService.gatherContextData(user.id);
      } catch (error) {
        console.error('Failed to gather context data:', error);
      }
    }
    
    try {
      // Add to database - we don't replace the ID to avoid key change and re-render
      await conversationService.addMessage(conversation.id, sender, content, contextData);
      
      // Return the message with stable ID (no state update needed - already in place)
      return optimisticMessage;
    } catch (error) {
      // If database save fails, remove the optimistic message
      setMessages(prev => prev.filter(msg => msg.id !== stableId));
      throw error;
    }
  };

  // Start a new conversation
  const startNewConversation = async () => {
    if (!user?.id) return;

    try {
      const newConv = await conversationService.createConversation(user.id);
      if (newConv) {
        setConversation(newConv);
        setMessages([]);
      }
    } catch (error) {
      console.error('Error starting new conversation:', error);
    }
  };

  useEffect(() => {
    if (user?.id) {
      loadConversation();
    }
  }, [user?.id]);

  return {
    conversation,
    messages,
    isLoading,
    addMessage,
    startNewConversation
  };
};
