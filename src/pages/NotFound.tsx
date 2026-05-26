import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Leaf, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-sky-50">
      <div className="text-center px-4">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
          <Leaf className="h-10 w-10 text-emerald-600" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight text-foreground mb-2">
          404
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-7 mb-6">
          Oops! This page doesn't exist.
        </p>
        <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
          <Link to="/">
            <Home className="mr-2 h-4 w-4" />
            Return to Home
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
