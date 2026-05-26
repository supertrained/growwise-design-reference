
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Sparkles, 
  ChevronDown, 
  Stethoscope, 
  TrendingUp,
  Calendar,
  Lightbulb,
  Microscope,
  ScrollText
} from "lucide-react";

interface LearnMoreActionProps {
  onLearnMore: () => void;
  onClose: () => void;
  plantName?: string;
  scientificName?: string;
}

const LearnMoreAction = ({ onLearnMore, onClose, plantName = "this plant", scientificName }: LearnMoreActionProps) => {
  const navigate = useNavigate();
  const [showAIOptions, setShowAIOptions] = useState(false);

  const handleQuestionSelect = (e: React.MouseEvent, question: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Close the actions menu first
    onClose();
    
    // Navigate to AI companion page with plant-specific context - using the same pattern as PlantAIDropdown
    const encodedQuestion = encodeURIComponent(question);
    navigate(`/ai-companion?question=${encodedQuestion}&source=plant&plantName=${encodeURIComponent(plantName)}&tag=plant`);
  };

  const handleToggleAIOptions = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowAIOptions(!showAIOptions);
  };

  const predefinedQuestions = [
    // Green icons - care & maintenance
    {
      id: 'diagnose',
      icon: Stethoscope,
      label: 'Diagnose a problem',
      color: 'emerald',
      question: `I'm having issues with my ${plantName}${scientificName ? ` (${scientificName})` : ''} that's planted in my garden space. Can you help me diagnose what might be wrong? Please ask me about the symptoms I'm seeing and provide guidance based on this plant's specific needs and growing conditions.`
    },
    {
      id: 'growth-enhancement',
      icon: TrendingUp,
      label: 'Enhance growth',
      color: 'emerald',
      question: `How can I encourage better growth and development for my ${plantName}${scientificName ? ` (${scientificName})` : ''}? Please provide specific tips to maximize its health and productivity in its current growing conditions.`
    },
    {
      id: 'growth-stages',
      icon: Calendar,
      label: 'Growth stages',
      color: 'emerald',
      question: `Can you explain the growth stages and seasonal lifecycle of my ${plantName}${scientificName ? ` (${scientificName})` : ''}? I'd like to understand when it grows most actively, when to expect flowering, fruiting, and how its growth patterns change throughout the seasons in my climate. What should I expect during each stage of its development?`
    },
    // Blue icons - educational & fun
    {
      id: 'plant-facts',
      icon: Lightbulb,
      label: 'Plant facts',
      color: 'blue',
      question: `Give me some interesting and fascinating facts about ${plantName}${scientificName ? ` (${scientificName})` : ''}. I want to learn surprising, fun, and amazing things about this plant that most people don't know!`
    },
    {
      id: 'how-it-works',
      icon: Microscope,
      label: 'How does it work?',
      color: 'blue',
      question: `Can you explain the science behind how ${plantName}${scientificName ? ` (${scientificName})` : ''} works? I'm curious about its unique biological processes, what makes it special compared to other plants, and the fascinating mechanisms that allow it to grow and thrive. Please explain it in an engaging, easy-to-understand way!`
    },
    {
      id: 'plant-history',
      icon: ScrollText,
      label: 'Plant history',
      color: 'blue',
      question: `Tell me about the fascinating history and mythology of ${plantName}${scientificName ? ` (${scientificName})` : ''}. I want to learn about its origins, how it's been used throughout history, any cultural significance, mentions in ancient literature or folklore, and its journey from ancient times to modern cultivation. Give me the complete origin story!`
    }
  ];

  return (
    <div>
      {/* Main AI Button */}
      <Button
        variant="ghost"
        size="sm"
        className="w-full justify-start text-left h-auto p-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:from-emerald-600 hover:to-emerald-700 active:from-emerald-600 active:to-emerald-700 focus:from-emerald-600 focus:to-emerald-700 transition-colors duration-200 active:text-white focus:text-white"
        onClick={handleToggleAIOptions}
      >
        <span className="text-sm font-medium text-white">Ask Lilly about this plant</span>
        <ChevronDown className={`h-4 w-4 ml-auto transition-transform duration-200 text-white ${showAIOptions ? 'rotate-180' : ''}`} />
      </Button>

      {/* Expanded AI Options - Inline within modal */}
      {showAIOptions && (
        <div className="mt-2 space-y-2 bg-gray-50 rounded-lg p-3 border border-gray-200">
          {/* Care & Maintenance Section (Green icons) */}
          <div className="space-y-2">
            {predefinedQuestions.slice(0, 3).map((item) => (
              <button
                key={item.id}
                onClick={(e) => handleQuestionSelect(e, item.question)}
                className="w-full flex items-center space-x-3 p-3 rounded-md hover:bg-emerald-50 cursor-pointer transition-colors duration-150 ease-in-out text-left bg-white border border-emerald-100 hover:border-emerald-200"
              >
                <item.icon className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                <span className="text-sm font-medium text-gray-900">{item.label}</span>
              </button>
            ))}
          </div>
          
          <div className="my-2 border-t border-gray-200" />
          
          {/* Educational & Fun Section (Blue icons) */}
          <div className="space-y-2">
            {predefinedQuestions.slice(3).map((item) => (
              <button
                key={item.id}
                onClick={(e) => handleQuestionSelect(e, item.question)}
                className="w-full flex items-center space-x-3 p-3 rounded-md hover:bg-blue-50 cursor-pointer transition-colors duration-150 ease-in-out text-left bg-white border border-blue-100 hover:border-blue-200"
              >
                <item.icon className="h-4 w-4 text-blue-600 flex-shrink-0" />
                <span className="text-sm font-medium text-gray-900">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LearnMoreAction;
