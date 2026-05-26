
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const HeaderUserMenu = () => {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // Perform logout operation
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
      // Even if logout throws (shouldn't happen anymore), continue
    } finally {
      // ALWAYS close menu and navigate, regardless of errors
      setIsMenuOpen(false);
      
      // Small delay to ensure state cleanup completes
      setTimeout(() => {
        navigate("/auth", { replace: true });
      }, 50);
    }
  };

  // Get user initials with proper fallbacks
  const getUserInitials = () => {
    const firstName = user?.first_name?.trim();
    const lastName = user?.last_name?.trim();
    
    if (firstName && lastName) {
      return `${firstName[0]}${lastName[0]}`.toUpperCase();
    }
    if (firstName) {
      return firstName.slice(0, 2).toUpperCase();
    }
    // Only use "GW" if no user data exists at all
    return user ? 'U' : 'GW';
  };

  return (
    <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          className="relative rounded-full h-8 w-8 md:h-10 md:w-10 p-0 flex-shrink-0 touch-manipulation"
        >
          <Avatar className="h-7 w-7 md:h-9 md:w-9 border border-emerald-200">
            <AvatarFallback className="bg-emerald-100 text-emerald-800 text-xs md:text-sm font-medium">
              {getUserInitials()}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 bg-white border shadow-lg z-50">
        <DropdownMenuItem onClick={() => navigate("/profile")} className="text-base py-3">
          My Profile
        </DropdownMenuItem>
        <DropdownMenuItem 
          onSelect={(event) => {
            event.preventDefault(); // Prevent automatic menu close
            handleLogout();
          }}
          className="text-base py-3"
        >
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default HeaderUserMenu;
