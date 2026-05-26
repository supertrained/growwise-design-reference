
import { Check } from "lucide-react";

interface ReviewHeaderProps {
  isEditMode: boolean;
}

const ReviewHeader = ({ isEditMode }: ReviewHeaderProps) => {
  return (
    <div className="text-center mb-6">
      <div className="mx-auto w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
        <Check className="h-6 w-6 text-emerald-600" />
      </div>
      <h2 className="text-xl font-semibold">
        {isEditMode ? "Ready to update your space" : "Ready to create your space"}
      </h2>
      <p className="text-gray-500 text-sm">
        Review the details below before {isEditMode ? "updating" : "adding to"} your garden
      </p>
    </div>
  );
};

export default ReviewHeader;
