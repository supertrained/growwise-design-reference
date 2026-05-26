
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PlantingSpace } from "@/types";
import PersistentSageImage from "@/components/layout/PersistentSageImage";
import { 
  Stethoscope,
  MessageCircleQuestion,
  TrendingUp,
  Sprout,
  MapPin,
  Calendar,
  Droplets,
  BookOpen,
  CheckSquare
} from "lucide-react";

interface SpaceSageBarProps {
  space: PlantingSpace;
  className?: string;
}

const SpaceSageBar = ({ space, className }: SpaceSageBarProps) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownMenuRef = useRef<HTMLDivElement>(null);

  const handleQuestionSelect = (question: string) => {
    const params = new URLSearchParams({
      source: "space",
      spaceId: space.id,
      tag: "space",
      question,
    });
    navigate(`/ai-companion?${params.toString()}`);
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

  const spaceType = space.is_indoor ? "indoor" : "outdoor";
  const spaceDescription = `${space.name} (${spaceType} ${space.is_indoor ? "space" : "area"})`;

  const predefinedQuestions = [
    {
      id: "diagnose",
      icon: Stethoscope,
      label: "Diagnose space problems",
      question: `I'm having issues with my ${spaceDescription}. Can you help me diagnose potential problems with lighting, drainage, soil conditions, or other environmental factors? Please ask me about the symptoms I'm observing and provide guidance based on this space's characteristics.`,
    },
    {
      id: "general",
      icon: MessageCircleQuestion,
      label: "Ask a general question",
      question: `I have a question about my ${spaceDescription}. Please provide detailed advice considering its current setup and environmental conditions.`,
    },
    {
      id: "optimize",
      icon: TrendingUp,
      label: "Optimize growing conditions",
      question: `How can I optimize the growing conditions in my ${spaceDescription}? Please evaluate the current setup and suggest improvements for lighting, soil, drainage, and other environmental factors.`,
    },
    {
      id: "plant-recommendations",
      icon: Sprout,
      label: "Plant recommendations",
      question: `What plants would grow well in my ${spaceDescription}? Please recommend suitable plants based on the space's lighting conditions, size, and environmental characteristics.`,
    },
    {
      id: "layout-planning",
      icon: MapPin,
      label: "Space layout & planning",
      question: `Help me plan and optimize the layout of my ${spaceDescription}. How should I arrange plants and utilize the available space most effectively?`,
    },
    {
      id: "seasonal-care",
      icon: Calendar,
      label: "Seasonal care guide",
      question: `What seasonal care and maintenance does my ${spaceDescription} need throughout the year? Please provide guidance on seasonal adjustments and preparations.`,
    },
    {
      id: "watering-system",
      icon: Droplets,
      label: "Watering & irrigation",
      question: `How should I set up watering and irrigation for my ${spaceDescription}? Please advise on watering schedules, drainage, and irrigation systems suitable for this space.`,
    },
  ];

  return (
    <div className={`bg-white rounded-lg border border-gray-200 shadow-sm px-4 py-3 ${className || ""}`}>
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
              {predefinedQuestions.slice(0, 2).map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleQuestionSelect(item.question)}
                  className="w-full flex items-center space-x-2.5 p-2.5 rounded-md hover:bg-emerald-50 cursor-pointer transition-colors duration-150 ease-in-out text-left"
                >
                  <item.icon className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                  <span className="text-sm sm:text-base font-medium text-gray-900">{item.label}</span>
                </button>
              ))}

              <div className="my-1.5 border-t border-gray-100"></div>

              {predefinedQuestions.slice(2).map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleQuestionSelect(item.question)}
                  className="w-full flex items-center space-x-2.5 p-2.5 rounded-md hover:bg-emerald-50 cursor-pointer transition-colors duration-150 ease-in-out text-left"
                >
                  <item.icon className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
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
    </div>
  );
};

export default SpaceSageBar;
