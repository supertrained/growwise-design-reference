import { Check } from "lucide-react";

interface ProgressBarProps {
  step: number;
  isIndoor: boolean;
}

const ProgressBar = ({ step, isIndoor }: ProgressBarProps) => {
  const steps = [
    { label: "Basic Info", number: 1 },
    { label: "Environment Info", number: 2 },
    { label: "Review", number: 3 }
  ];

  return (
    <div className="mb-6 px-4">
      <div className="relative flex items-start justify-between max-w-md mx-auto">
        {/* Background line */}
        <div className="absolute top-4 left-4 right-4 h-0.5 bg-gray-300" />
        
        {/* Progress line */}
        <div 
          className="absolute top-4 left-4 h-0.5 bg-blue-600 transition-all duration-300" 
          style={{
            width: `calc(${((step - 1) / (steps.length - 1)) * 100}% - 0px)`
          }} 
        />

        {steps.map((stepData) => {
          const isCompleted = stepData.number < step;
          const isCurrent = stepData.number === step;
          
          return (
            <div key={stepData.number} className="flex flex-col items-center relative z-10">
              {/* Step circle */}
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-200 border-2
                ${isCompleted 
                  ? 'bg-blue-600 text-white border-blue-600' 
                  : isCurrent 
                    ? 'bg-blue-600 text-white border-blue-600' 
                    : 'bg-white border-gray-300 text-gray-500'
                }
              `}>
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  stepData.number
                )}
              </div>
              
              {/* Step label */}
              <span className={`
                text-xs mt-2 text-center max-w-16 leading-tight font-medium
                ${isCompleted || isCurrent 
                  ? "text-gray-900" 
                  : "text-gray-600"
                }
              `}>
                {stepData.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default ProgressBar;