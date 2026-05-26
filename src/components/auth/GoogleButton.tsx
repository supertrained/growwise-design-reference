import React from "react";
import { Loader2 } from "lucide-react";

interface GoogleButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  className?: string;
}

const GoogleButton = ({ onClick, disabled = false, isLoading = false, className }: GoogleButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`
        group relative w-full h-11 md:h-14
        bg-white hover:bg-gray-50/80 active:bg-gray-100/60
        border-2 border-gray-200/60 hover:border-gray-300/80
        rounded-xl
        text-gray-800 font-medium text-base
        shadow-lg hover:shadow-xl active:shadow-md
        transition-all duration-300 ease-out
        focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400
        disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-md
        overflow-hidden
        ${className}
      `}
    >
      
      {/* Button content */}
      <div className="relative flex items-center justify-center gap-3">
        {isLoading ? (
          <>
            <div className="relative">
              <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
              <div className="absolute inset-0 bg-blue-400/20 rounded-full animate-pulse" />
            </div>
            <span className="bg-gradient-to-r from-gray-700 to-gray-600 bg-clip-text text-transparent">
              Connecting to Google...
            </span>
          </>
        ) : (
          <>
            {/* Modern Google G logo */}
            <div className="relative">
              <svg 
                className="h-6 w-6 drop-shadow-sm" 
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
            </div>
            
            {/* Modern text with gradient effect */}
            <span className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent group-hover:from-gray-900 group-hover:via-gray-800 group-hover:to-gray-900 transition-all duration-300">
              Continue with Google
            </span>
          </>
        )}
      </div>
      
    </button>
  );
};

export default GoogleButton;