
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

interface CompatibilityIconProps {
  isGood: boolean;
  isOk?: boolean;
}

const CompatibilityIcon = ({ isGood, isOk }: CompatibilityIconProps) => {
  if (isGood) return <CheckCircle className="h-4 w-4 text-green-500" />;
  if (isOk) return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
  return <XCircle className="h-4 w-4 text-red-500" />;
};

export default CompatibilityIcon;
