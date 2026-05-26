
import { useLocation } from "react-router-dom";
import HeaderLogo from "./HeaderLogo";
import HeaderUserMenu from "./HeaderUserMenu";
import HeaderActions from "./HeaderActions";
import HeaderNavigation from "./HeaderNavigation";

// Safe hook to use garden context only when available
const useSafeGarden = () => {
  try {
    const { useGarden } = require("@/context/GardenContext");
    return useGarden();
  } catch (error) {
    console.log("GardenProvider not available, using default values");
    return { gardenLocation: null };
  }
};

interface HeaderProps {
  title?: string;
}

const Header = ({ title }: HeaderProps) => {
  const { gardenLocation } = useSafeGarden();
  const location = useLocation();

  // Only show title if explicitly passed as prop, not based on route
  const pageTitle = title || null;

  return (
    <header className="bg-white shadow-sm header-mobile-safe safe-x">
      <div className="w-full px-4 md:px-6">
        {/* Top row with logo and user menu - responsive spacing */}
        <div className="flex items-center justify-between pb-2 md:pb-3 min-h-[44px] md:min-h-[48px]">
          <HeaderLogo pageTitle={pageTitle} />
          
          <div className="flex items-center space-x-2 md:space-x-4">
            <HeaderActions />
            <HeaderUserMenu />
          </div>
        </div>

        {/* Navigation Menu */}
        <HeaderNavigation />
      </div>
    </header>
  );
};

export default Header;
