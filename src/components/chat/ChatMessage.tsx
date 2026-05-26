import { useState } from "react";
import { useUIStore } from "@/store/useUIStore";
import { AlertCircle } from "lucide-react";
import ReactMarkdown from 'react-markdown';

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  error?: boolean;
  id?: string;
}

export const ChatMessage = ({ role, content, timestamp, error, id }: ChatMessageProps) => {
  const { chatTextSize } = useUIStore();

  // Zoom-based scaling: 90% / 100% / 125%
  const getZoom = () => {
    switch (chatTextSize) {
      case 'small': return 0.9;
      case 'large': return 1.25;
      default: return 1;
    }
  };

  return (
    <div 
      className={`chat-message flex items-start space-x-2 mb-4 animate-fade-in ${
        role === "user" ? "justify-end" : "justify-start"
      }`}
      role="article"
      aria-label={`${role === "user" ? "Your" : "Garden Companion"} message`}
      data-message-id={id}
    >
      {role === "assistant" && (
        <div className="h-8 w-8 mr-2 mt-1 flex-shrink-0 rounded-full overflow-hidden">
          <img
            src="/lovable-uploads/3659acd6-5b3e-47f8-87da-42e526de3eaa.png"
            alt="Garden Companion"
            className="h-full w-full object-cover"
            loading="eager"
          />
        </div>
      )}
      <div className="max-w-[80%] sm:max-w-[75%] space-y-1">
        <div 
          style={{ zoom: getZoom() }}
          className={`rounded-2xl px-3 py-2.5 leading-relaxed text-base ${
            role === "user" 
              ? "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-sm" 
              : "bg-gray-100 text-gray-900 shadow-sm"
          }`}
        >
          {error && (
            <div className="flex items-center space-x-2 mb-2">
              <AlertCircle className="h-4 w-4 text-red-500" aria-hidden="true" />
              <span className="font-medium text-red-600 text-sm">Uh oh</span>
            </div>
          )}
          {error ? (
            <p className="whitespace-pre-wrap break-words">Lilly was busy gardening, try again in a moment!</p>
          ) : (
            <div className={`prose prose-sm max-w-none break-words
              ${role === "user" 
                ? "prose-invert prose-p:text-white prose-strong:text-white prose-li:text-white" 
                : "prose-gray prose-p:text-gray-900 prose-strong:text-gray-900 prose-li:text-gray-900"
              }
              prose-p:my-1 prose-p:leading-relaxed
              prose-ul:my-2 prose-ul:pl-4 prose-li:my-0.5
              prose-ol:my-2 prose-ol:pl-4
              prose-headings:my-2 prose-headings:font-semibold
              prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:bg-black/10
              prose-a:underline prose-a:font-medium
            `}>
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          )}
        </div>
        <div className={`px-2 text-sm ${
          role === "user" 
            ? "text-emerald-600 text-right" 
            : "text-gray-500"
        }`}>
          {timestamp && (
            <time dateTime={timestamp}>
              {new Date(timestamp).toLocaleTimeString('en-US', { 
                hour: 'numeric', 
                minute: '2-digit',
                hour12: true 
              })}
            </time>
          )}
        </div>
      </div>
    </div>
  );
};
