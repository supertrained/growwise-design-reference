import { useNavigate } from "react-router-dom";
import { 
  Stethoscope, 
  TrendingUp,
  Calendar,
  Lightbulb,
  Microscope,
  ScrollText
} from "lucide-react";
import { Plant } from "@/types";

interface PlantAIDropdownProps {
  plant: Plant;
  className?: string;
}

const PlantAIDropdown = ({ plant, className }: PlantAIDropdownProps) => {
  const navigate = useNavigate();

  const handleQuestionSelect = (question: string) => {
    // Navigate to AI companion page with plant-specific context
    const encodedQuestion = encodeURIComponent(question);
    navigate(`/ai-companion?question=${encodedQuestion}&source=plant&plantId=${plant.id}&tag=plant`);
  };

  const predefinedQuestions = [
    // Green icons - Basic care
    {
      id: 'diagnose',
      icon: Stethoscope,
      label: 'Diagnose a problem',
      color: 'emerald',
      question: `I'm having issues with my ${plant.plant_name} (${plant.scientific_name}) that's planted in my ${plant.space_id ? 'designated space' : 'garden'}. Can you help me diagnose what might be wrong? Please ask me about the symptoms I'm seeing (yellowing leaves, spots, wilting, pests, etc.) and provide step-by-step guidance based on this plant's specific needs and growing conditions.`
    },
    {
      id: 'growth-enhancement',
      icon: TrendingUp,
      label: 'Enhance growth',
      color: 'emerald',
      question: `How can I encourage better growth and development for my ${plant.plant_name} (${plant.scientific_name})? Please provide specific, actionable tips to maximize its health, vigor, and productivity including optimal feeding, watering, pruning, and environmental conditions.`
    },
    {
      id: 'growth-stages',
      icon: Calendar,
      label: 'Growth stages',
      color: 'emerald',
      question: `Tell me about the growth stages and seasonal lifecycle of my ${plant.plant_name} (${plant.scientific_name}). When can I expect rapid growth? When does it typically flower, fruit, or go dormant? What are the key milestones throughout the year, and how should I adjust my care routine for each stage? Please tailor this to my specific climate and growing season.`
    },
    // Blue icons - Fun & educational
    {
      id: 'plant-facts',
      icon: Lightbulb,
      label: 'Plant facts',
      color: 'blue',
      question: `Give me some fascinating and surprising facts about ${plant.plant_name} (${plant.scientific_name})! I want to learn interesting trivia, amazing abilities, unique characteristics, and fun details that make this plant special. Make it engaging and educational - surprise me with things I probably didn't know!`
    },
    {
      id: 'how-it-works',
      icon: Microscope,
      label: 'How does it work?',
      color: 'blue',
      question: `Explain the fascinating science behind how my ${plant.plant_name} (${plant.scientific_name}) works! What makes it unique? How does it photosynthesize, reproduce, defend itself, or adapt to its environment? What are its special mechanisms and behaviors that differentiate it from other plants? Make it easy to understand but scientifically accurate and engaging.`
    },
    {
      id: 'plant-history',
      icon: ScrollText,
      label: 'Plant history',
      color: 'blue',
      question: `Tell me the fascinating history and mythology of ${plant.plant_name} (${plant.scientific_name})! Where did it originate? How has it been used throughout history? Are there any legends, folklore, or cultural significance associated with it? What role has it played in ancient civilizations, literature, or traditional medicine? Give me an engaging journey through its historical importance and cultural impact.`
    }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
      <div className="grid grid-cols-2 gap-3">
        {predefinedQuestions.map((item) => (
          <button
            key={item.id}
            onClick={() => handleQuestionSelect(item.question)}
            className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-150 active:scale-[0.98] active:shadow-sm border-2 ${
              item.color === 'emerald' 
                ? 'bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200 active:from-emerald-100 active:to-emerald-200 text-emerald-800' 
                : 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 active:from-blue-100 active:to-blue-200 text-blue-800'
            }`}
          >
            <item.icon className={`h-5 w-5 flex-shrink-0 ${
              item.color === 'emerald' ? 'text-emerald-600' : 'text-blue-600'
            }`} />
            <span className="text-sm font-medium text-left">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PlantAIDropdown;