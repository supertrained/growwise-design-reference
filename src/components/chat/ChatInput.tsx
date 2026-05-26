import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { useIsMobile } from "@/hooks/use-mobile";
interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}
export const ChatInput = ({
  onSend,
  disabled = false,
  placeholder = "Type your message..."
}: ChatInputProps) => {
  const [message, setMessage] = useState("");
  const { chatTextSize } = useUIStore();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isMobile = useIsMobile();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMessage = message.trim();
    if (trimmedMessage && !disabled) {
      onSend(trimmedMessage);
      setMessage("");
    }
  };
  // Zoom-based scaling: 90% / 100% / 125%
  const getZoom = () => {
    switch (chatTextSize) {
      case 'small': return 0.9;
      case 'large': return 1.25;
      default: return 1;
    }
  };

  return <div className="bg-white border-t border-gray-200 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
      <div className="px-3 py-3">
        <div className="flex items-center gap-2 max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="relative flex-1">
            <div className="relative">
              <Textarea 
                ref={textareaRef} 
                placeholder={placeholder} 
                value={message} 
                onChange={e => setMessage(e.target.value)} 
                style={{ zoom: getZoom() }}
                className="pr-14 py-2 min-h-[44px] bg-gray-50 border-2 border-gray-200 focus:border-emerald-500 rounded-xl resize-none text-sm" 
                disabled={disabled} 
                maxLength={500} 
                rows={1} 
                aria-label="Type your message to the Garden Companion" 
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }} 
              />
              <Button type="submit" size="icon" className="absolute right-2 top-2 bottom-2 w-10 h-auto bg-gradient-to-br from-emerald-500 to-sky-500 hover:from-emerald-600 hover:to-sky-600 rounded-lg disabled:opacity-50 transition-all duration-200" disabled={!message.trim() || disabled} aria-label="Send message">
                <Send className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </form>
        </div>
      </div>
      {/* Safe area padding - matches OptimizedBottomNavigation pattern */}
      <div className="safe-bottom-nav bg-white"></div>
    </div>;
};