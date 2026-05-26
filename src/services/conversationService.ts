
import { supabase } from '@/integrations/supabase/client';
import { MessageContext } from '@/types/context';

export interface Conversation {
  id: string;
  user_id: string;
  created_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender: 'user' | 'ai';
  content: string;
  created_at: string;
  context_data?: MessageContext;
}

export const conversationService = {
  // Get the latest conversation for a user
  async getLatestConversation(userId: string): Promise<Conversation | null> {
    const { data, error } = await supabase
      .from('conversations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error('Error fetching latest conversation:', error);
      return null;
    }

    return data;
  },

  // Create a new conversation
  async createConversation(userId: string): Promise<Conversation | null> {
    const { data, error } = await supabase
      .from('conversations')
      .insert({ user_id: userId })
      .select()
      .single();

    if (error) {
      console.error('Error creating conversation:', error);
      return null;
    }

    return data;
  },

  // Get messages for a conversation
  async getMessages(conversationId: string): Promise<Message[]> {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching messages:', error);
      return [];
    }

    // Type assertion to ensure sender is properly typed
    return (data || []).map(msg => ({
      ...msg,
      sender: msg.sender as 'user' | 'ai',
      context_data: msg.context_data ? msg.context_data as unknown as MessageContext : undefined
    }));
  },

  // Add a message to a conversation
  async addMessage(conversationId: string, sender: 'user' | 'ai', content: string, contextData?: MessageContext): Promise<Message | null> {
    const { data, error } = await supabase
      .from('messages')
      .insert({
        conversation_id: conversationId,
        sender,
        content,
        context_data: contextData ? JSON.stringify(contextData) as any : null
      })
      .select()
      .single();

    if (error) {
      console.error('Error adding message:', error);
      return null;
    }

    // Type assertion to ensure sender is properly typed
    return {
      ...data,
      sender: data.sender as 'user' | 'ai',
      context_data: data.context_data ? data.context_data as unknown as MessageContext : undefined
    };
  },

  // Get or create a conversation for a user
  async getOrCreateConversation(userId: string): Promise<Conversation | null> {
    let conversation = await this.getLatestConversation(userId);
    
    if (!conversation) {
      conversation = await this.createConversation(userId);
    }

    return conversation;
  }
};
