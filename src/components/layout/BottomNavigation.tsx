import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Heart, Sprout, MapPin } from "lucide-react";
import PersistentSageImage from "./PersistentSageImage";
import { useUserStats } from "@/hooks/useUserStats";

const BottomNavigation = () => {
  const location = useLocation();
  const { stats } = useUserStats();
  const [lastWishlistCount, setLastWishlistCount] = useState<number | null>(null);
  const [showWishlistPulse, setShowWishlistPulse] = useState(false);

  // Handle wishlist count changes for pulse animation
  useEffect(() => {
    if (stats?.wishlist_plants !== undefined) {
      if (lastWishlistCount !== null && stats.wishlist_plants > lastWishlistCount) {
        setShowWishlistPulse(true);
        setTimeout(() => setShowWishlistPulse(false), 2000);
      }
      setLastWishlistCount(stats.wishlist_plants);
    }
  }, [stats?.wishlist_plants, lastWishlistCount]);

  const navItems = [
    {
      path: "/",
      icon: Home,
      label: "Home",
      isActive: location.pathname === "/",
    },
    {
      path: "/plants",
      icon: Sprout,
      label: "Plants",
      isActive: location.pathname.startsWith("/plants"),
      badge: stats?.total_plants > 0 ? stats.total_plants : undefined,
    },
    {
      path: "/ai-companion",
      icon: null,
      isSage: true,
      label: "Ask Lilly",
      isActive: location.pathname === "/ai-companion",
      badge: stats?.sage_interactions > 0 ? stats.sage_interactions : undefined,
    },
    {
      path: "/wishlist",
      icon: Heart,
      label: "Wishlist",
      isActive: location.pathname === "/wishlist",
      badge: stats?.wishlist_plants > 0 ? stats.wishlist_plants : undefined,
      showPulse: showWishlistPulse,
    },
    {
      path: "/spaces",
      icon: MapPin,
      label: "Spaces",
      isActive: location.pathname.startsWith("/spaces"),
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <nav className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center flex-1 py-2 px-1 rounded-lg transition-all duration-200 relative ${
              item.isActive
                ? "text-emerald-600 bg-emerald-50"
                : "text-gray-600 hover:text-emerald-600 hover:bg-gray-50"
            }`}
          >
            {item.isSage ? (
              <div className="relative">
                <PersistentSageImage className="h-6 w-6 object-contain" />
                {item.badge && (
                  <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[11px] rounded-full h-4 w-4 flex items-center justify-center font-medium">
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                )}
              </div>
            ) : (
              <div className="relative">
                {item.icon && (
                  <item.icon
                    className={`h-6 w-6 ${
                      item.showPulse ? "animate-pulse text-pink-500" : ""
                    }`}
                  />
                )}
                {item.badge && (
                  <span
                    className={`absolute -top-1 -right-1 text-white text-[11px] rounded-full h-4 w-4 flex items-center justify-center font-medium ${
                      item.showPulse
                        ? "bg-pink-500 animate-pulse"
                        : item.isActive
                        ? "bg-emerald-500"
                        : "bg-gray-500"
                    }`}
                  >
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                )}
              </div>
            )}
            <span
              className={`text-sm mt-1 font-medium ${
                item.showPulse ? "text-pink-500" : ""
              }`}
            >
              {item.label}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default BottomNavigation;
