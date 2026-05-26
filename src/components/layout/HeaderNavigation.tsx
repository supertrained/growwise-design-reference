
import { Link, useLocation } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

const HeaderNavigation = () => {
  const location = useLocation();

  // Helper function to determine if a route is active
  const isActiveRoute = (path: string) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard";
    }
    return location.pathname.startsWith(path);
  };

  // Helper function to get navigation link classes
  const getNavLinkClasses = (path: string) => {
    const isActive = isActiveRoute(path);
    return cn(
      navigationMenuTriggerStyle(),
      "relative transition-all duration-200 font-medium",
      isActive
        ? "bg-emerald-100 text-emerald-700 border-b-2 border-emerald-600 hover:bg-emerald-150"
        : "bg-gray-50 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 border-b-2 border-transparent"
    );
  };

  return (
    <NavigationMenu className="hidden md:flex">
      <NavigationMenuList className="space-x-1">
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link
              to="/dashboard"
              className={getNavLinkClasses("/dashboard")}
            >
              Dashboard
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link
              to="/spaces"
              className={getNavLinkClasses("/spaces")}
            >
              My Spaces
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link
              to="/plants"
              className={getNavLinkClasses("/plants")}
            >
              My Plants
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};

export default HeaderNavigation;
