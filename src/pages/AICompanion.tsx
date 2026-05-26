import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { logger } from "@/utils/logger";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Sparkles, AlertCircle, RefreshCw, Plus, MessageCircle } from "lucide-react";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { ChatInput } from "@/components/chat/ChatInput";
import { useConversation } from "@/hooks/useConversation";
import { contextDataService } from "@/services/contextDataService";
import { EnhancedWebhookPayload } from "@/types/context";
import { ResponseModeToggle } from "@/components/ui/ResponseModeToggle";
import { MobileHeaderDropdown } from "@/components/ui/MobileHeaderDropdown";
import { useUIStore } from "@/store/useUIStore";
import { useIsMobile } from "@/hooks/use-mobile";
import { useUserStats } from "@/hooks/useUserStats";

// Language detection utility
const detectLanguage = (text: string): 'pt' | 'en' => {
  const portugueseWords = ['são', 'como', 'quando', 'onde', 'porque', 'não', 'sim', 'que', 'para', 'com', 'uma', 'mais', 'muito', 'bem', 'já', 'também', 'ainda', 'só', 'até', 'aqui', 'então'];
  const words = text.toLowerCase().split(' ');
  const portugueseMatches = words.filter(word => portugueseWords.includes(word)).length;
  return portugueseMatches > 0 ? 'pt' : 'en';
};

// Error messages by language
const getErrorMessage = (errorType: string, language: 'pt' | 'en'): string => {
  const messages = {
    timeout: {
      pt: 'Desculpe, a resposta está demorando mais que o esperado. Tente novamente.',
      en: 'Sorry, the response is taking longer than expected. Please try again.'
    },
    network: {
      pt: 'Problema de conexão. Verifique sua internet e tente novamente.',
      en: 'Connection issue. Please check your internet and try again.'
    },
    parsing: {
      pt: 'Desculpe, não consegui processar sua pergunta. Pode reformular?',
      en: 'Sorry, I couldn\'t process your question. Could you rephrase it?'
    },
    gemini: {
      pt: 'O assistente está temporariamente indisponível. Tente novamente em instantes.',
      en: 'The assistant is temporarily unavailable. Please try again in a moment.'
    },
    fallback: {
      pt: 'Desculpe, não entendi. Pode reformular a pergunta sobre plantas?',
      en: 'Sorry, I didn\'t understand. Could you rephrase your plant-related question?'
    }
  };
  return messages[errorType as keyof typeof messages]?.[language] || messages.fallback[language];
};

const AICompanion = () => {
  const { user } = useAuth();
  const { answerMode } = useUIStore();
  const isMobile = useIsMobile();
  const { incrementSageInteractions } = useUserStats();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    conversation,
    messages,
    isLoading: conversationLoading,
    addMessage,
    startNewConversation
  } = useConversation();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const hasProcessedUrlQuestion = useRef(false);
  const lastMessageCountRef = useRef(0);
  const hasScrolledToLastAIMessage = useRef(false);

  const scrollToBottom = (smooth = true) => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: smooth ? 'smooth' : 'auto'
      });
    }
  };

  useEffect(() => {
    const currentMessageCount = messages.length;
    const previousMessageCount = lastMessageCountRef.current;
    
    if (currentMessageCount > previousMessageCount && previousMessageCount > 0) {
      // Small delay to ensure DOM is updated, then smooth scroll
      setTimeout(() => scrollToBottom(true), 50);
    }
    
    lastMessageCountRef.current = currentMessageCount;
  }, [messages.length]);

  useEffect(() => {
    if (!conversationLoading && messages.length > 0 && !hasScrolledToLastAIMessage.current) {
      setTimeout(() => {
        scrollToBottom(false); // Instant scroll on initial load
        hasScrolledToLastAIMessage.current = true;
      }, 100);
    }
  }, [conversationLoading, messages.length]);

  useEffect(() => {
    if (!conversationLoading && messages.length === 0 && conversation) {
      hasScrolledToLastAIMessage.current = false;
      const welcomeMessage = `Hi ${user?.first_name || 'there'}! 🌱 I'm Lilly, your Garden Companion. Ask me anything about your plants, spaces, or gardening in general. I'm here to help you grow the perfect garden!`;
      addMessage('assistant', welcomeMessage);
    }
  }, [conversationLoading, messages.length, conversation, user?.first_name, addMessage]);

  useEffect(() => {
    const urlQuestion = searchParams.get('question');
    if (urlQuestion && !hasProcessedUrlQuestion.current && messages.length > 0 && !isLoading) {
      hasProcessedUrlQuestion.current = true;
      setSearchParams({});
      setTimeout(() => {
        handleSendMessage(urlQuestion);
      }, 1000);
    }
  }, [messages.length, searchParams, setSearchParams, isLoading]);

  const sendToWebhook = async (messageContent: string, detectedLanguage: 'pt' | 'en'): Promise<string> => {
    const source = searchParams.get('source');
    const plantId = searchParams.get('plantId');
    const spaceId = searchParams.get('spaceId');
    const tag = searchParams.get('tag');
    
    const contextData = user?.id 
      ? (source === 'plant' && plantId 
          ? await contextDataService.gatherPlantSpecificContext(user.id, plantId)
          : source === 'space' && spaceId
          ? await contextDataService.gatherSpaceSpecificContext(user.id, spaceId)
          : await contextDataService.gatherContextData(user.id))
      : undefined;

    // Get the last 10 messages for conversation history
    const conversationHistory = messages
      .slice(-10)
      .map(msg => ({
        role: msg.role,
        content: msg.content,
        timestamp: msg.timestamp
      }));

    const payload: EnhancedWebhookPayload = {
      body: messageContent,
      conversation_id: conversation?.id,
      conversation_history: conversationHistory,
      user: {
        id: user?.id || 'anonymous',
        first_name: user?.first_name || 'Gardener',
        timezone: user?.timezone || 'UTC',
        tag: tag || 'question',
        language: detectedLanguage
      },
      user_preferences: {
        answer_mode: answerMode
      },
      context: contextData || {
        weather: {
          current: { temperature: 20, humidity: 50, description: 'No data', windSpeed: 0 },
          forecast: [],
          location: 'Unknown',
          timestamp: new Date().toISOString()
        },
        user: {
          location: { address: 'Unknown', latitude: 0, longitude: 0 },
          preferences: {},
          profile: {}
        },
        garden: { spaces: [], plants: [] }
      }
    };

    const startTime = performance.now();
    try {
      const response = await fetch('https://n8n-n8n.tcayev.easypanel.host/webhook/a7217c03-027c-40da-a745-1eec90c94621', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      const endTime = performance.now();
      console.log(`⏱️ Webhook response time: ${Math.round(endTime - startTime)}ms`);

      if (!response.ok) {
        logger.error(`Webhook HTTP error`, { status: response.status, statusText: response.statusText });
        throw new Error(`webhook_http_${response.status}`);
      }

      const data = await response.json();

      let aiResponse = '';
      if (Array.isArray(data) && data.length > 0) {
        const firstItem = data[0];
        aiResponse = firstItem.output || firstItem.text || firstItem.response || firstItem.message || '';
      } else if (typeof data === 'object') {
        aiResponse = data.output || data.text || data.response || data.message || data.body || '';
      } else if (typeof data === 'string') {
        aiResponse = data;
      }

      if (!aiResponse || aiResponse.trim().length === 0) {
        console.warn('⚠️ Empty response from AI Agent');
        throw new Error('empty_response');
      }

      return aiResponse.trim();
    } catch (err) {
      const endTime = performance.now();
      logger.error(`Webhook error`, { duration: Math.round(endTime - startTime), error: err });

      if (err instanceof TypeError && err.message.includes('fetch')) {
        throw new Error('network_error');
      } else if (err.message.includes('webhook_http_')) {
        throw new Error(err.message);
      } else if (err.message === 'empty_response') {
        throw new Error('parsing_error');
      } else {
        throw new Error('gemini_error');
      }
    }
  };

  const handleSendMessage = async (messageContent: string) => {
    if (!messageContent.trim() || isLoading || !conversation) return;

    const detectedLanguage = detectLanguage(messageContent);
    setIsLoading(true);
    setError(null);

    try {
      await addMessage('user', messageContent);
      await incrementSageInteractions();

      let retryCount = 0;
      const maxRetries = 2;

      const attemptRequest = async (): Promise<void> => {
        try {
          const timeoutPromise = new Promise<never>((_, reject) => {
            setTimeout(() => reject(new Error('timeout_error')), 45000);
          });

          const responseContent = await Promise.race([
            sendToWebhook(messageContent, detectedLanguage),
            timeoutPromise
          ]);

          await addMessage('assistant', responseContent);
        } catch (err) {
          logger.error(`Retry attempt failed`, { attempt: retryCount + 1, error: err });

          const currentErrorMessage = err instanceof Error ? err.message : 'unknown_error';
          const shouldRetry = retryCount < maxRetries && (
            currentErrorMessage.includes('network') || 
            currentErrorMessage.includes('timeout') || 
            currentErrorMessage.includes('500')
          );

          if (shouldRetry) {
            retryCount++;
            const delay = Math.pow(2, retryCount) * 1000;
            setTimeout(attemptRequest, delay);
            return;
          }

          let errorType = 'fallback';
          if (currentErrorMessage.includes('timeout')) {
            errorType = 'timeout';
          } else if (currentErrorMessage.includes('network')) {
            errorType = 'network';
          } else if (currentErrorMessage.includes('parsing') || currentErrorMessage.includes('empty')) {
            errorType = 'parsing';
          } else if (currentErrorMessage.includes('gemini') || currentErrorMessage.includes('500')) {
            errorType = 'gemini';
          }

          const errorResponse = getErrorMessage(errorType, detectedLanguage);
          await addMessage('assistant', errorResponse, true);
          setError(`${errorType}_${detectedLanguage}`);
        }
      };

      await attemptRequest();
    } catch (error) {
      logger.error('Error handling message', { error });
      setError('fallback_en');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    if (messages.length > 0) {
      const lastUserMessage = [...messages].reverse().find(msg => msg.role === 'user');
      if (lastUserMessage) {
        handleSendMessage(lastUserMessage.content);
      }
    }
    setError(null);
  };

  if (conversationLoading) {
    return (
      <AppLayout title="Garden Companion">
        <div className="flex items-center justify-center h-[calc(100vh-8rem)]">
          <LoadingSpinner />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout 
      title="Garden Companion"
      skipSafeBottom={true}
    >
      <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
        {/* Messages Area - Native scrolling */}
        <div 
          ref={messagesContainerRef}
          className="flex-1 overflow-y-auto relative"
        >
          {/* Floating Settings Button */}
          <div className="sticky top-2 z-10 flex justify-end px-2 sm:px-3">
            {isMobile ? (
              <MobileHeaderDropdown 
                onStartNewConversation={startNewConversation}
              />
            ) : (
              <div className="flex items-center gap-2">
                <ResponseModeToggle />
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={startNewConversation}
                  className="bg-white shadow-md hover:shadow-lg transition-shadow border-gray-200"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">New Chat</span>
                  <MessageCircle className="h-4 w-4 sm:hidden" />
                </Button>
              </div>
            )}
          </div>
          
          <div className="p-4 space-y-4 max-w-4xl mx-auto">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center animate-fade-in">
                <div className="bg-gradient-to-br from-emerald-100 to-sky-100 rounded-full p-6 mb-6 shadow-lg">
                  <Sparkles className="h-12 w-12 text-emerald-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-snug text-gray-800 mb-3">
                  Welcome to Lilly!
                </h2>
                <p className="text-base leading-6 text-muted-foreground max-w-md mb-6">
                  Your personal gardening companion is here to help. Ask me anything about plants, gardening tips, or your garden!
                </p>
              </div>
            )}

            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                role={message.role}
                content={message.content}
                timestamp={message.timestamp}
                error={message.error}
                id={message.id}
              />
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 p-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 animate-fade-in">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></div>
                </div>
                <span className="text-sm text-muted-foreground">
                  Lilly is thinking...
                </span>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4 shadow-sm animate-fade-in">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-red-800 mb-3">
                      {error.includes('timeout') && 'The response is taking too long. Please try again.'}
                      {error.includes('network') && 'Connection issue. Please check your internet.'}
                      {error.includes('parsing') && 'Could not process your question. Please rephrase.'}
                      {error.includes('gemini') && 'AI assistant is temporarily unavailable.'}
                      {!error.includes('timeout') && !error.includes('network') && !error.includes('parsing') && !error.includes('gemini') && 'Something went wrong. Please try again.'}
                    </p>
                    <Button 
                      onClick={handleRetry}
                      variant="outline"
                      size="sm"
                      className="border-red-300 text-red-700 hover:bg-red-100"
                    >
                      <RefreshCw className="mr-2 h-3 w-3" />
                      Try Again
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Chat Input - Natural flow position */}
        <div className="flex-shrink-0">
          <ChatInput 
            onSend={handleSendMessage}
            disabled={isLoading}
            placeholder="Ask me about your garden"
          />
        </div>
      </div>
    </AppLayout>
  );
};

export default AICompanion;
