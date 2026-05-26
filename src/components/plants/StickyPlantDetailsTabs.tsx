import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Leaf } from "lucide-react";

interface StickyPlantDetailsTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  stickyHeaderVisible?: boolean;
}

const TABS = [
  { value: "overview", label: "Overview" },
  { value: "care", label: "Care" },
  { value: "environment", label: "Environment" },
  { value: "growth", label: "Growth" },
  { value: "safety", label: "Safety" },
  { value: "advanced", label: "Advanced" },
];

const StickyPlantDetailsTabs = ({
  activeTab,
  onTabChange,
  stickyHeaderVisible = false,
}: StickyPlantDetailsTabsProps) => {
  const headerRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [isSticky, setIsSticky] = useState(false);
  const [placeholderHeight, setPlaceholderHeight] = useState(0);

  // Use IntersectionObserver for reliable sticky detection (works with any scroll container)
  useEffect(() => {
    if (!sentinelRef.current) return;

    // The offset from top where tabs should stick
    const stickyOffset = stickyHeaderVisible ? 80 : 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Only show sticky when element has scrolled ABOVE the viewport
        // (boundingClientRect.bottom < stickyOffset means it's above the sticky threshold)
        const isAboveViewport = entry.boundingClientRect.bottom < stickyOffset;
        setIsSticky(!entry.isIntersecting && isAboveViewport);
      },
      {
        rootMargin: `-${stickyOffset}px 0px 0px 0px`,
        threshold: 0,
      }
    );

    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [stickyHeaderVisible]);

  // Capture height for placeholder (kept for potential future use)
  useEffect(() => {
    if (headerRef.current) {
      setPlaceholderHeight(headerRef.current.offsetHeight);
    }
  }, []);

  const tabsContent = (
    <Card className="border-emerald-200">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg md:text-xl font-semibold leading-snug flex items-center gap-2">
          <Leaf className="h-5 w-5 text-emerald-600" />
          Plant Details
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 gap-1 h-auto p-1">
          {TABS.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="text-xs md:text-sm"
              onClick={() => onTabChange(tab.value)}
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </CardContent>
    </Card>
  );

  const stickyTabsContent = (
    <div
      className={`fixed inset-x-0 top-0 z-[9998] transition-all duration-300 ease-out ${
        isSticky
          ? "opacity-100"
          : "opacity-0 pointer-events-none"
      }`}
      style={{ 
        height: stickyHeaderVisible ? "150px" : "90px",
        background: "linear-gradient(to bottom, hsl(var(--background)) 0%, hsl(var(--background)) 80%, transparent 100%)"
      }}
    >
      {/* The actual sticky card */}
      <div
        className={`absolute left-2 right-2 bg-background border border-emerald-200 rounded-lg transition-all duration-300 ease-out ${
          isSticky
            ? "translate-y-0 shadow-lg shadow-black/10"
            : "-translate-y-full shadow-none"
        }`}
        style={{ top: stickyHeaderVisible ? "84px" : "6px" }}
      >
        <div className="px-2.5 py-1.5 space-y-1">
          {/* Compact header for sticky mode */}
          <div className="flex items-center gap-1.5">
            <Leaf className="h-3.5 w-3.5 text-emerald-600" />
            <span className="text-xs font-semibold text-foreground">Plant Details</span>
          </div>

          {/* Tabs Navigation */}
          <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 gap-0.5 h-auto p-0.5">
            {TABS.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="text-xs py-1.5"
                onClick={() => onTabChange(tab.value)}
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Original position element - ALWAYS visible */}
      <div ref={headerRef}>
        {tabsContent}
        {/* Sentinel at the BOTTOM - triggers sticky when tabs fully scroll out */}
        <div ref={sentinelRef} className="h-0 w-full" />
      </div>

      {/* Fixed sticky version via portal */}
      {createPortal(stickyTabsContent, document.body)}
    </>
  );
};

export default StickyPlantDetailsTabs;
