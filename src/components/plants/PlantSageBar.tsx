
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plant } from "@/types";
import PersistentSageImage from "@/components/layout/PersistentSageImage";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Stethoscope,
  TrendingUp,
  Calendar,
  Lightbulb,
  Microscope,
  ScrollText,
  BookOpen,
  CheckSquare
} from "lucide-react";

interface PlantSageBarProps {
  plant: Plant;
  className?: string;
}

const PlantSageBar = ({ plant, className }: PlantSageBarProps) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownMenuRef = useRef<HTMLDivElement>(null);

  const handleQuestionSelect = (question: string) => {
    // Navigate to AI companion page with plant-specific context
    const encodedQuestion = encodeURIComponent(question);
    navigate(`/ai-companion?question=${encodedQuestion}&source=plant&plantId=${plant.id}&tag=plant`);
    setIsOpen(false);
  };

  const handleDropdownToggle = () => {
    const newIsOpen = !isOpen;
    setIsOpen(newIsOpen);

    // Ensure dropdown is fully visible, accounting for fixed bottom nav on mobile
    if (newIsOpen) {
      setTimeout(() => {
        if (!dropdownMenuRef.current) return;

        const getBottomNavHeight = () => {
          const nav = document.querySelector("div.fixed.bottom-0") as HTMLElement | null;
          return nav?.offsetHeight ?? 0;
        };

        const rect = dropdownMenuRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const bottomFixedHeight = getBottomNavHeight();
        const availableHeight = viewportHeight - bottomFixedHeight;
        const buffer = 16;

        const top = rect.top;
        const bottom = rect.bottom;
        const height = rect.height;

        if (height + 2 * buffer > availableHeight) {
          const viewportCenter = availableHeight / 2;
          const dropdownCenter = top + height / 2;
          const scrollAmount = dropdownCenter - viewportCenter;
          window.scrollBy({ top: scrollAmount, behavior: "smooth" });
        } else {
          const overflowBottom = bottom + buffer - availableHeight;
          if (overflowBottom > 0) {
            window.scrollBy({ top: overflowBottom, behavior: "smooth" });
          } else if (top < buffer) {
            const scrollAmount = top - buffer;
            window.scrollBy({ top: scrollAmount, behavior: "smooth" });
          }
        }
      }, 80);
    }
  };

  // Close on outside click / Esc
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener("mousedown", onDocClick);
      document.addEventListener("keydown", onEsc);
    }
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [isOpen]);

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
    <Card className={`border-emerald-200 ${className || ""}`}>
      <CardContent className="px-4 py-4">
        <div className="grid grid-cols-3 items-start gap-6">
        {/* Create Guide Button - Disabled */}
        <div className="flex flex-col items-center cursor-not-allowed group opacity-60">
          <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500 shadow-lg border-2 border-gray-200/50">
            <div className="absolute inset-1 rounded-full bg-gradient-to-br from-gray-200/30 to-transparent"></div>
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <BookOpen className="h-5 w-5 text-gray-600 filter drop-shadow-sm" />
            </div>
            <div className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white/10 blur-sm"></div>
            <div className="absolute inset-0 flex items-end justify-center pb-1">
              <span className="text-[10px] font-medium text-gray-700 bg-white/80 px-1 py-0.5 rounded transform rotate-12 shadow-sm">Soon</span>
            </div>
          </div>
          <span className="mt-2 text-sm font-medium text-gray-500 text-center max-w-xs">Create Guide</span>
        </div>

        {/* Ask Lilly Button */}
        <div className="flex flex-col items-center group relative" ref={dropdownRef}>
          <button onClick={handleDropdownToggle} className="flex flex-col items-center cursor-pointer group focus:outline-none">
            <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group-hover:from-emerald-500 group-hover:via-emerald-600 group-hover:to-emerald-700 border-2" style={{ animation: "borderShimmer 3s ease-in-out infinite" }}>
              <div className="absolute inset-1 rounded-full bg-gradient-to-br from-emerald-300/30 to-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <PersistentSageImage className="h-9 w-9 object-contain filter drop-shadow-sm" />
              </div>
              <div className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white/20 blur-sm"></div>
            </div>
            <span className="mt-2 text-sm font-medium text-gray-700 group-hover:text-emerald-700 transition-colors duration-200 text-center max-w-xs">Ask Lilly</span>
          </button>

          {isOpen && (
            <div
              ref={dropdownMenuRef}
              className="absolute top-full mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 z-50"
              style={{ boxShadow: "0 10px 25px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
              onScroll={(e) => e.stopPropagation()}
            >
              <div className="p-1.5">
                {/* Care Section - First 3 items */}
                {predefinedQuestions.slice(0, 3).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleQuestionSelect(item.question)}
                    className="w-full flex items-center space-x-2.5 p-2.5 rounded-md hover:bg-emerald-50 cursor-pointer transition-colors duration-150 ease-in-out text-left"
                  >
                    <item.icon className={`h-3.5 w-3.5 flex-shrink-0 ${
                      item.color === 'emerald' ? 'text-emerald-600' : 'text-blue-600'
                    }`} />
                    <span className="text-sm sm:text-base font-medium text-gray-900">{item.label}</span>
                  </button>
                ))}

                <div className="my-1.5 border-t border-gray-100"></div>

                {/* Education Section - Last 3 items */}
                {predefinedQuestions.slice(3).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleQuestionSelect(item.question)}
                    className="w-full flex items-center space-x-2.5 p-2.5 rounded-md hover:bg-blue-50 cursor-pointer transition-colors duration-150 ease-in-out text-left"
                  >
                    <item.icon className={`h-3.5 w-3.5 flex-shrink-0 ${
                      item.color === 'emerald' ? 'text-emerald-600' : 'text-blue-600'
                    }`} />
                    <span className="text-sm sm:text-base font-medium text-gray-900">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Tasks Button - Disabled */}
        <div className="flex flex-col items-center cursor-not-allowed group opacity-60">
          <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500 shadow-lg border-2 border-gray-200/50">
            <div className="absolute inset-1 rounded-full bg-gradient-to-br from-gray-200/30 to-transparent"></div>
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <CheckSquare className="h-5 w-5 text-gray-600 filter drop-shadow-sm" />
            </div>
            <div className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white/10 blur-sm"></div>
            <div className="absolute inset-0 flex items-end justify-center pb-1">
              <span className="text-[10px] font-medium text-gray-700 bg-white/80 px-1 py-0.5 rounded transform -rotate-12 shadow-sm">Soon</span>
            </div>
          </div>
          <span className="mt-2 text-sm font-medium text-gray-500 text-center max-w-xs">Tasks</span>
        </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PlantSageBar;
