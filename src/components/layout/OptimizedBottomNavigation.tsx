import React, { useMemo, useCallback, useState, createContext, useContext, useEffect } from "react";
import { Home, Trees, Search, Flower } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import EnhancedAddButton from "./EnhancedAddButton";
import SimpleSageIcon from "./SimpleSageIcon";
import PersistentGardenToggle from "./PersistentGardenToggle";

// Custom Search Plant Icon Component
const SearchPlantIcon = ({ className }: { className?: string }) => (
  <Flower className={className} />
);

// Context for managing modal state across navigation
const NavigationContext = createContext<{
  closeModal: () => void;
} | null>(null);

export const useNavigationContext = () => {
  const context = useContext(NavigationContext);
  return context;
};

// Memoized navigation item component
const NavigationItem = React.memo(({ 
  to, 
  icon: Icon, 
  label, 
  isActive, 
  onClick,
  colorScheme = "emerald"
}: {
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  isActive: boolean;
  onClick: (e: React.MouseEvent, path: string) => void;
  colorScheme?: "emerald" | "sky" | "purple";
}) => {
  const handleClick = useCallback((e: React.MouseEvent) => {
    onClick(e, to);
  }, [onClick, to]);

  const colorClasses = useMemo(() => {
    const colors = {
      emerald: {
        active: "text-emerald-600 bg-emerald-50/90 shadow-sm scale-105",
        activeIcon: "bg-emerald-100/80 shadow-sm",
        activeFill: "fill-emerald-100/60 drop-shadow-sm",
        activeText: "text-emerald-700",
        inactive: "text-gray-500 active:text-emerald-600 active:bg-emerald-50/60 active:scale-95",
        inactiveIcon: "active:bg-emerald-100/50"
      },
      sky: {
        active: "text-sky-600 bg-sky-50/90 shadow-sm scale-105",
        activeIcon: "bg-sky-100/80 shadow-sm",
        activeFill: "fill-sky-100/60 drop-shadow-sm",
        activeText: "text-sky-700",
        inactive: "text-gray-500 active:text-sky-600 active:bg-sky-50/60 active:scale-95",
        inactiveIcon: "active:bg-sky-100/50"
      },
      purple: {
        active: "text-purple-600 bg-purple-50/90 shadow-sm scale-105",
        activeIcon: "bg-purple-100/80 shadow-sm",
        activeFill: "fill-purple-100/60 drop-shadow-sm",
        activeText: "text-purple-700",
        inactive: "text-gray-500 active:text-purple-600 active:bg-purple-50/60 active:scale-95",
        inactiveIcon: "active:bg-purple-100/50"
      }
    };
    return colors[colorScheme];
  }, [colorScheme]);

  return (
    <Link 
      to={to}
      onClick={handleClick}
      className={`flex flex-col items-center justify-center space-y-1 transition-all duration-150 px-2 py-2 rounded-2xl mx-1 ${
        isActive ? colorClasses.active : colorClasses.inactive
      }`}
    >
      <div className={`p-3 rounded-xl transition-all duration-150 flex items-center justify-center ${
        isActive ? colorClasses.activeIcon : colorClasses.inactiveIcon
      }`}>
        <Icon className={`h-7 w-7 transition-all duration-150 ${
          isActive ? colorClasses.activeFill : ""
        }`} />
      </div>
      <span className={`text-sm font-semibold transition-all duration-150 ${
        isActive ? colorClasses.activeText : ""
      } ${label === "My Garden" ? "whitespace-nowrap" : ""}`}>
        {label}
      </span>
    </Link>
  );
});

NavigationItem.displayName = 'NavigationItem';

// Sage Navigation Item without text label and maximized icon size
const SageNavigationItem = React.memo(({ 
  to, 
  isActive, 
  onClick 
}: {
  to: string;
  isActive: boolean;
  onClick: (e: React.MouseEvent, path: string) => void;
}) => {
  const handleClick = useCallback((e: React.MouseEvent) => {
    onClick(e, to);
  }, [onClick, to]);

  return (
    <Link 
      to={to} 
      onClick={handleClick}
      className={`flex flex-col items-center justify-center transition-all duration-150 rounded-2xl mx-1 min-h-[68px] ${
        isActive ? "bg-emerald-50/90 shadow-sm scale-105" : "active:bg-emerald-50/60 active:scale-95"
      }`}
    >
      <div className={`rounded-xl transition-all duration-150 flex items-center justify-center ${
        isActive ? "bg-emerald-100/80 shadow-sm" : "active:bg-emerald-100/50"
      }`}>
        <SimpleSageIcon className="h-20 w-20 object-contain transition-all duration-150" />
      </div>
    </Link>
  );
});

SageNavigationItem.displayName = 'SageNavigationItem';

const OptimizedBottomNavigation = React.memo(() => {
  const [modalOpen, setModalOpen] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // Visibility-on-ready pattern: wait for safe area to be injected
  useEffect(() => {
    // Fallback timeout - show navigation after 100ms regardless
    const fallbackTimer = setTimeout(() => {
      setIsReady(true);
    }, 100);
    
    const checkSafeArea = () => {
      const value = getComputedStyle(document.documentElement)
        .getPropertyValue('--safe-area-inset-bottom');
      // Accept any valid CSS value (including 0px for gesture nav)
      if (value !== undefined && value !== '') {
        setIsReady(true);
        clearTimeout(fallbackTimer);
      } else {
        // Check again on next frame
        requestAnimationFrame(checkSafeArea);
      }
    };
    
    // Start checking after a minimal delay
    setTimeout(checkSafeArea, 16);
    
    return () => clearTimeout(fallbackTimer);
  }, []);
  
  // Listen for safe-area-updated events from MainActivity.java
  // This handles runtime navigation mode changes (gesture <-> button)
  useEffect(() => {
    const handleSafeAreaUpdate = () => {
      // Force re-render to pick up new CSS variable value
      setIsReady(true);
    };
    
    window.addEventListener('safe-area-updated', handleSafeAreaUpdate);
    return () => window.removeEventListener('safe-area-updated', handleSafeAreaUpdate);
  }, []);
  
  // Fixed navigation visibility logic - only hide on actual auth/onboarding routes
  const shouldHideNavigation = useMemo(() => {
    const authRoutes = ['/auth', '/onboarding', '/ai-companion'];
    return authRoutes.some(route => location.pathname.startsWith(route));
  }, [location.pathname]);
  
  // Memoize active state calculations
  const activeStates = useMemo(() => ({
    dashboard: location.pathname === "/dashboard" || location.pathname === "/",
    garden: location.pathname === "/garden" || location.pathname === "/plants" || location.pathname === "/spaces", 
    plantExplorer: location.pathname === "/plant-explorer",
    aiCompanion: location.pathname === "/ai-companion"
  }), [location.pathname]);

  // Memoize navigation handler
  const handleNavigation = useCallback((e: React.MouseEvent, path: string) => {
    e.preventDefault();
    console.log('Navigation triggered:', path);
    setModalOpen(false);
    navigate(path);
  }, [navigate]);

  // Memoize navigation context value
  const navigationContextValue = useMemo(() => ({
    closeModal: () => setModalOpen(false)
  }), []);

  // Don't render navigation if it should be hidden
  if (shouldHideNavigation) {
    return null;
  }

  return (
    <NavigationContext.Provider value={navigationContextValue}>
      {/* Persistent Garden Toggle */}
      <PersistentGardenToggle />
      
      <div 
        className={`fixed bottom-0 left-0 right-0 z-[150] md:hidden transition-opacity duration-150 ${
          isReady ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ animationDelay: '50ms', animationFillMode: 'backwards' }}
      >
        <div className="bg-white backdrop-blur-xl border-t border-gray-200/80 shadow-[0_-8px_32px_rgba(0,0,0,0.12)]">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300/60 to-transparent"></div>
          
          <div className="relative grid grid-cols-5 h-20 w-full max-w-full px-1 py-1">
            {/* Home */}
            <NavigationItem
              to="/dashboard"
              icon={Home}
              label="Home"
              isActive={activeStates.dashboard}
              onClick={handleNavigation}
              colorScheme="emerald"
            />
            
            {/* Garden */}
            <NavigationItem
              to="/garden"
              icon={Trees}
              label="My Garden"
              isActive={activeStates.garden}
              onClick={handleNavigation}
            />
            
            {/* Enhanced Add Button Container */}
            <div className="flex flex-col items-center justify-center space-y-1 px-2 py-2 rounded-2xl mx-1">
              <EnhancedAddButton modalOpen={modalOpen} setModalOpen={setModalOpen} />
            </div>
            
            {/* Plant Explorer */}
            <NavigationItem
              to="/plant-explorer"
              icon={SearchPlantIcon}
              label="Explore"
              isActive={activeStates.plantExplorer}
              onClick={handleNavigation}
              colorScheme="emerald"
            />
            
            {/* Ask Sage - Icon Only */}
            <SageNavigationItem
              to="/ai-companion"
              isActive={activeStates.aiCompanion}
              onClick={handleNavigation}
            />
          </div>
          
          {/* Enhanced safe area padding with fallbacks */}
          <div className="safe-bottom-nav bg-white"></div>
        </div>
      </div>
    </NavigationContext.Provider>
  );
});

OptimizedBottomNavigation.displayName = 'OptimizedBottomNavigation';

export default OptimizedBottomNavigation;
