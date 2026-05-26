
import { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, Sparkles } from "lucide-react";
import { useChat } from "@/context/ChatContext";

interface GardenCompanionModalProps {
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const GardenCompanionModal = ({ trigger, open: controlledOpen, onOpenChange }: GardenCompanionModalProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [message, setMessage] = useState("");
  const { currentSession, createSession, sendMessage, isLoading } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Use controlled open state if provided, otherwise use internal state
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = onOpenChange || setInternalOpen;

  useEffect(() => {
    if (open && !currentSession) {
      createSession();
    }
  }, [open, currentSession, createSession]);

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
    <Dialog open={open} onOpenChange={setOpen}>
      {trigger && (
        <DialogTrigger asChild>
          {trigger}
        </DialogTrigger>
      )}
      <DialogContent className="max-w-2xl h-[80vh] flex flex-col p-0 gap-0">
        <DialogHeader className="p-6 pb-4 border-b bg-gradient-to-r from-emerald-50 to-sky-50">
          <DialogTitle className="flex items-center space-x-3">
            <div className="relative">
              <div className="bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full p-2">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <Sparkles className="h-3 w-3 text-emerald-500 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-semibold bg-gradient-to-r from-emerald-700 to-sky-700 bg-clip-text text-transparent">
                Garden Companion
              </h2>
              <p className="text-sm text-muted-foreground font-normal">
                Your AI gardening assistant
              </p>
            </div>
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="flex-grow px-6 py-4">
          <div className="space-y-4">
            {/* Initial AI greeting or empty state */}
            {currentSession?.messages.length <= 1 && (
              <div className="mb-8">
                <div className="flex justify-center mb-4">
                  <div className="bg-gradient-to-br from-emerald-100 to-sky-100 rounded-full p-4">
                    <Bot className="h-8 w-8 text-emerald-600" />
                  </div>
                </div>
                <p className="text-center text-gray-600 mb-6">
                  Hi there! I'm your Garden Companion. Ask me anything about your plants and spaces, and I'll help you grow the perfect garden!
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {suggestions.map((suggestion, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="justify-start text-left h-auto py-3 px-4 border-dashed hover:border-emerald-300 hover:bg-emerald-50"
                      onClick={() => handleSuggestedQuestion(suggestion)}
                    >
                      <Sparkles className="h-3 w-3 text-emerald-500 mr-2 flex-shrink-0" />
                      <span className="text-sm">{suggestion}</span>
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
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      chat.role === "user"
                        ? "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white"
                        : "bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 border border-gray-200"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{chat.content}</p>
                  </div>
                </div>
              );
            })}

            {/* Loading indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-2xl px-4 py-3">
                  <div className="flex space-x-2 items-center">
                    <div className="h-2 w-2 bg-emerald-400 rounded-full animate-bounce"></div>
                    <div className="h-2 w-2 bg-emerald-400 rounded-full animate-bounce delay-75"></div>
                    <div className="h-2 w-2 bg-emerald-400 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        <div className="p-6 pt-4 border-t bg-white">
          <form onSubmit={handleSendMessage} className="relative">
            <Input
              placeholder="Ask your Garden Companion..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="pr-12 py-6 bg-gray-50 border-2 border-gray-200 focus:border-emerald-500 rounded-xl"
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-br from-emerald-500 to-sky-500 hover:from-emerald-600 hover:to-sky-600 rounded-lg"
              disabled={!message.trim() || isLoading}
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GardenCompanionModal;
