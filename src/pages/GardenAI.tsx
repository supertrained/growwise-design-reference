
import { useState, useEffect, useRef } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Leaf, Send } from "lucide-react";
import { useChat } from "@/context/ChatContext";

const GardenAI = () => {
  const [message, setMessage] = useState("");
  const { currentSession, createSession, sendMessage, isLoading } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!currentSession) {
      createSession();
    }
  }, [currentSession, createSession]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentSession?.messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isLoading) return;

    sendMessage(message);
    setMessage("");
  };

  const handleSuggestedQuestion = (question: string) => {
    sendMessage(question);
  };

  const suggestions = [
    "What plants would thrive on my kitchen windowsill?",
    "Why is my basil plant's growth stunted?",
    "Which plants are compatible with my tomatoes?",
    "When should I harvest my herbs?",
  ];

  return (
    <AppLayout title="Garden AI">
      <div className="flex flex-col h-[calc(100vh-10rem)]">
        <ScrollArea className="flex-grow mb-4 bg-white rounded-lg shadow-sm p-4">
          <div className="space-y-4">
            {/* Initial AI greeting or empty state */}
            {currentSession?.messages.length <= 1 && (
              <div className="mb-8">
                <div className="flex justify-center mb-4">
                  <div className="bg-emerald-100 rounded-full p-4">
                    <Leaf className="h-8 w-8 text-emerald-600" />
                  </div>
                </div>
                <h2 className="text-lg font-medium text-center mb-2">
                  Lilly AI Assistant
                </h2>
                <p className="text-center text-gray-600 mb-6">
                  I'm here to help you with your garden! Ask me anything about your plants and spaces.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {suggestions.map((suggestion, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="justify-start text-left h-auto py-3 px-4 border-dashed"
                      onClick={() => handleSuggestedQuestion(suggestion)}
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Chat messages */}
            {currentSession?.messages.map((chat, index) => {
              if (chat.role === "system") return null;
              
              return (
                <div
                  key={index}
                  className={`flex ${
                    chat.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] md:max-w-[70%] rounded-lg px-4 py-2 ${
                      chat.role === "user"
                        ? "bg-emerald-100 text-emerald-900"
                        : "bg-gray-100 text-gray-900"
                    }`}
                  >
                    {chat.content}
                  </div>
                </div>
              );
            })}

            {/* Loading indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[70%] rounded-lg px-4 py-2 bg-gray-100">
                  <div className="flex space-x-2 items-center">
                    <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                    <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        <form onSubmit={handleSendMessage} className="relative">
          <Input
            placeholder="Ask your Garden AI assistant..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="pr-12 py-6 bg-white border-2 border-gray-200 focus:border-emerald-500"
          />
          <Button
            type="submit"
            size="icon"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-emerald-600 hover:bg-emerald-700"
            disabled={!message.trim() || isLoading}
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </AppLayout>
  );
};

export default GardenAI;
