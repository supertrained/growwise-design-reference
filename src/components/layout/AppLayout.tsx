import { ReactNode, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { Navigate } from "react-router-dom";
import { AccessibilityProvider } from "@/context/AccessibilityContext";
import { useGardenToggle } from "@/context/GardenToggleContext";
import { usePlantPrefetch } from "@/hooks/usePlantPrefetch";
import { useUIStore } from "@/store/useUIStore";
import Header from "./Header";
import PersistentGardenToggle from "./PersistentGardenToggle";

interface AppLayoutProps {
  children: ReactNode;
  requireAuth?: boolean;
  title?: string;
  backgroundColor?: string;
  hideHeader?: boolean;
  skipSafeBottom?: boolean;
}

const AppLayout = ({
  children,
  requireAuth = true,
  title,
  backgroundColor = "bg-emerald-50",
  hideHeader = false,
  skipSafeBottom = false
}: AppLayoutProps) => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { isVisible } = useGardenToggle();
  const textSize = useUIStore(state => state.textSize);
  
  // Get text scale class based on app-wide text size setting
  const getTextScaleClass = () => {
    switch (textSize) {
      case 'small': return 'text-scale-small';
      case 'large': return 'text-scale-large';
      default: return 'text-scale-normal';
    }
  };


  // Only show loading for truly unauthenticated initial load
  // Skip this entirely if user is already authenticated
  if (isLoading && !user && !isAuthenticated) {
    return (
      <div className={`min-h-screen flex items-center justify-center bg-app-gradient ${backgroundColor}`}>
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-t-emerald-600 border-emerald-200 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-emerald-700 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect if not authenticated but auth is required (after delay)
  // TEMPORARILY DISABLED FOR PREVIEW - Re-enable for production
  // if (requireAuth && !isAuthenticated) {
  //   console.log("AppLayout - Redirecting to auth (not authenticated)");
  //   return <Navigate to="/auth" replace />;
  // }

  console.log("AppLayout - Rendering layout");

  // Render the layout with proper scrolling
  return (
    <AccessibilityProvider>
      <div className={`flex flex-col h-dvh ${backgroundColor}`}>
        {!hideHeader && <Header title={title} />}
        {isVisible && <PersistentGardenToggle />}
        <main
          className={`flex-grow ${getTextScaleClass()} ${skipSafeBottom ? 'flex flex-col overflow-hidden' : 'overflow-y-auto'} ${hideHeader ? 'p-0 safe-top' : 'p-2 md:p-3'} md:pb-6 ${hideHeader ? '' : 'px-0 py-0'}`}
        >
          {skipSafeBottom ? (
            children
          ) : (
            <div className={isVisible ? 'safe-bottom-content-expanded' : 'safe-bottom-content'}>
              {children}
            </div>
          )}
        </main>
      </div>
    </AccessibilityProvider>
  );
};

export default AppLayout;
