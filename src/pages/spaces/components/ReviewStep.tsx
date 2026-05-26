
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import ReviewHeader from "./review/ReviewHeader";
import ChangesSummary from "./review/ChangesSummary";
import BasicInfoSection from "./review/BasicInfoSection";
import IndoorEnvironmentSection from "./review/IndoorEnvironmentSection";
import OutdoorEnvironmentSection from "./review/OutdoorEnvironmentSection";

interface ReviewStepProps {
  formData: any;
  originalSpaceData?: any;
  changes?: any;
  onCreateSpace: () => void;
  onBack: () => void;
  isEditMode?: boolean;
}

const ReviewStep = ({ formData, originalSpaceData, changes = {}, onCreateSpace, onBack, isEditMode = false }: ReviewStepProps) => {
  return (
    <Card className="border-none shadow-md">
      <CardContent className="pt-6 space-y-6">
        <ReviewHeader isEditMode={isEditMode} />
        
        <ChangesSummary changes={changes} isEditMode={isEditMode} />
        
        <div className="space-y-6">
          <BasicInfoSection formData={formData} changes={changes} />
          <IndoorEnvironmentSection formData={formData} changes={changes} />
          <OutdoorEnvironmentSection formData={formData} changes={changes} />
        </div>
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-4">
        <Button
          type="button"
          variant="ghost"
          onClick={onBack}
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button 
          onClick={onCreateSpace}
          className="bg-emerald-600 hover:bg-emerald-700"
        >
          {isEditMode ? "Update Space" : "Create Space"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ReviewStep;
