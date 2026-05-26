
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
  MessageCircleQuestion,
  Lightbulb,
  Sprout,
  MapPin,
  TrendingUp,
  Calendar,
  Droplets
} from "lucide-react";
import { PlantingSpace } from "@/types";
import { useNavigate } from "react-router-dom";

interface SpaceAIDropdownProps {
  space: PlantingSpace;
  className?: string;
}

const SpaceAIDropdown = ({ space, className }: SpaceAIDropdownProps) => {
  const navigate = useNavigate();

  const handleQuestionSelect = (question: string) => {
    const params = new URLSearchParams({
      source: 'space',
      spaceId: space.id,
      tag: 'space',
      question: question
    });
    
    navigate(`/ai-companion?${params.toString()}`);
  };

  const spaceType = space.is_indoor ? 'indoor' : 'outdoor';
  const spaceDescription = `${space.name} (${spaceType} ${space.is_indoor ? 'space' : 'area'})`;

  const predefinedQuestions = [
    {
      id: 'diagnose',
      icon: Stethoscope,
      label: 'Diagnose space problems',
      question: `I'm having issues with my ${spaceDescription}. Can you help me diagnose potential problems with lighting, drainage, soil conditions, or other environmental factors? Please ask me about the symptoms I'm observing and provide guidance based on this space's characteristics.`
    },
    {
      id: 'general',
      icon: MessageCircleQuestion,
      label: 'Ask a general question',
      question: `I have a question about my ${spaceDescription}. Please provide detailed advice considering its current setup and environmental conditions.`
    },
    {
      id: 'optimize',
      icon: TrendingUp,
      label: 'Optimize growing conditions',
      question: `How can I optimize the growing conditions in my ${spaceDescription}? Please evaluate the current setup and suggest improvements for lighting, soil, drainage, and other environmental factors.`
    },
    {
      id: 'plant-recommendations',
      icon: Sprout,
      label: 'Plant recommendations',
      question: `What plants would grow well in my ${spaceDescription}? Please recommend suitable plants based on the space's lighting conditions, size, and environmental characteristics.`
    },
    {
      id: 'layout-planning',
      icon: MapPin,
      label: 'Space layout & planning',
      question: `Help me plan and optimize the layout of my ${spaceDescription}. How should I arrange plants and utilize the available space most effectively?`
    },
    {
      id: 'seasonal-care',
      icon: Calendar,
      label: 'Seasonal care guide',
      question: `What seasonal care and maintenance does my ${spaceDescription} need throughout the year? Please provide guidance on seasonal adjustments and preparations.`
    },
    {
      id: 'watering-system',
      icon: Droplets,
      label: 'Watering & irrigation',
      question: `How should I set up watering and irrigation for my ${spaceDescription}? Please advise on watering schedules, drainage, and irrigation systems suitable for this space.`
    },
    {
      id: 'lighting-advice',
      icon: Lightbulb,
      label: 'Lighting optimization',
      question: `Help me optimize the lighting conditions in my ${spaceDescription}. ${space.is_indoor ? 'Should I add grow lights or adjust window placement?' : 'How can I manage sun exposure and shade?'}`
    }
  ];

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            className={`relative bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-600 text-white border-0 hover:from-violet-600 hover:via-purple-600 hover:to-indigo-700 shadow-lg hover:shadow-xl group ${className || ''}`}
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Ask AI about this space
            <ChevronDown className="h-4 w-4 ml-2" />
          </Button>
        </DropdownMenuTrigger>
        
        <DropdownMenuContent 
          className="w-72 bg-white border border-gray-200 shadow-xl rounded-lg p-2 z-[70]"
          align="end"
        >
          {predefinedQuestions.slice(0, 2).map((item) => (
            <DropdownMenuItem
              key={item.id}
              onClick={() => handleQuestionSelect(item.question)}
              className="flex items-center space-x-3 p-3 rounded-md hover:bg-violet-50 cursor-pointer"
            >
              <item.icon className="h-4 w-4 text-violet-600 flex-shrink-0" />
              <span className="text-sm font-medium text-gray-900">{item.label}</span>
            </DropdownMenuItem>
          ))}
          
          <DropdownMenuSeparator className="my-2 bg-gray-100" />
          
          {predefinedQuestions.slice(2).map((item) => (
            <DropdownMenuItem
              key={item.id}
              onClick={() => handleQuestionSelect(item.question)}
              className="flex items-center space-x-3 p-3 rounded-md hover:bg-violet-50 cursor-pointer"
            >
              <item.icon className="h-4 w-4 text-violet-600 flex-shrink-0" />
              <span className="text-sm font-medium text-gray-900">{item.label}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

export default SpaceAIDropdown;
