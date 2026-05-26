
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Sun, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { PlantingSpace } from "@/types";
import LightEnvironmentSection from "./LightEnvironmentSection";
import PhysicalCharacteristicsSection from "./PhysicalCharacteristicsSection";
import SoilGrowingSection from "./SoilGrowingSection";
import WaterManagementSection from "./WaterManagementSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { H2, H3, Muted } from "@/components/ui/typography";

interface SpaceDetailsCardProps {
  space: PlantingSpace;
}

const SpaceDetailsCard = ({ space }: SpaceDetailsCardProps) => {
  // Filter sections based on indoor/outdoor and available data
  const getSections = () => {
    const allSections = [
      { name: "Light & Environment", component: <LightEnvironmentSection space={space} />, showFor: 'both' },
      { name: "Physical Characteristics", component: <PhysicalCharacteristicsSection space={space} />, showFor: 'both' },
      { name: "Soil & Growing Medium", component: <SoilGrowingSection space={space} />, showFor: 'outdoor' },
      { name: "Water Management", component: <WaterManagementSection space={space} />, showFor: 'outdoor' },
    ];

    if (space.is_indoor) {
      // For indoor: only show Light & Environment, and Physical only if pot data exists
      return allSections.filter(section => {
        if (section.name === "Light & Environment") return true;
        if (section.name === "Physical Characteristics") {
          return space.pot_type || space.size || space.size_dimensions;
        }
        return false;
      });
    }
    
    return allSections;
  };

  const sections = getSections();

  return (
    <Accordion type="single" collapsible className="w-full max-w-4xl mx-auto">
      <AccordionItem value="space-details" className="-mt-2 border rounded-xl bg-gradient-to-br from-white to-gray-50/50 shadow-lg transition-all duration-150 overflow-hidden active:shadow-md">
        <AccordionTrigger className="px-6 py-5 hover:no-underline">
          <div className="flex items-center space-x-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-150 ${
              space.is_indoor 
                ? 'bg-gradient-to-br from-blue-100 to-blue-200' 
                : 'bg-gradient-to-br from-emerald-100 to-emerald-200'
            }`}>
              {space.is_indoor ? (
                <Home className="h-6 w-6 text-blue-600" />
              ) : (
                <Sun className="h-6 w-6 text-emerald-600" />
              )}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-2 mb-1">
                <H2 className="font-semibold">Space Details</H2>
              </div>
              <Muted className="text-sm font-medium">
                {space.is_indoor ? 'Indoor Environment' : 'Outdoor Environment'}
              </Muted>
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent className="px-6 pb-6">
          <Carousel 
            className="w-full max-w-3xl mx-auto"
            opts={{
              align: "start",
              loop: true,
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CarouselPrevious className="relative static translate-y-0 h-8 w-8" />
                <span className="text-sm text-muted-foreground">Swipe to browse sections</span>
                <CarouselNext className="relative static translate-y-0 h-8 w-8" />
              </div>
            </div>
            <CarouselContent>
              {sections.map((section, index) => (
                <CarouselItem key={index} className="basis-full">
                  <div className="space-y-4">
                    <H3 className="border-b pb-2">
                      {section.name}
                    </H3>
                    <div>
                      {section.component}
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default SpaceDetailsCard;
