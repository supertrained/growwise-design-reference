
import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";

interface HeaderLogoProps {
  pageTitle?: string | null;
}

const HeaderLogo = ({ pageTitle }: HeaderLogoProps) => {
  return (
    <div className="flex items-center">
      <Link to="/dashboard" className="flex items-center space-x-2 md:space-x-3">
        <div className="bg-emerald-700 rounded-full p-1.5 md:p-2">
          <Leaf className="h-5 w-5 md:h-6 md:w-6 text-white" />
        </div>
        <span className="font-bold text-lg md:text-xl text-emerald-800">
          Lilly
        </span>
      </Link>
      {pageTitle && (
        <div className="ml-4 md:ml-6 pl-4 md:pl-6 border-l border-gray-200">
        </div>
      )}
    </div>
  );
};

export default HeaderLogo;
