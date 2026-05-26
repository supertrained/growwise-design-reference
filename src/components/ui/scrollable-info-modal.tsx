import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ChevronUp, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScrollableInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  description?: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

const ScrollableInfoModal = ({
  open,
  onOpenChange,
  title,
  description,
  children,
  icon,
}: ScrollableInfoModalProps) => {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = React.useState(0);
  const [canScrollUp, setCanScrollUp] = React.useState(false);
  const [canScrollDown, setCanScrollDown] = React.useState(false);

  const updateScrollState = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const { scrollTop, scrollHeight, clientHeight } = el;
    const maxScroll = scrollHeight - clientHeight;
    
    if (maxScroll <= 0) {
      setScrollProgress(0);
      setCanScrollUp(false);
      setCanScrollDown(false);
      return;
    }

    const progress = (scrollTop / maxScroll) * 100;
    setScrollProgress(progress);
    setCanScrollUp(scrollTop > 10);
    setCanScrollDown(scrollTop < maxScroll - 10);
  }, []);

  React.useEffect(() => {
    if (open) {
      // Reset and recalculate on open
      setTimeout(updateScrollState, 50);
    }
  }, [open, updateScrollState]);

  const scrollBy = (direction: "up" | "down") => {
    const el = scrollRef.current;
    if (!el) return;
    
    const amount = direction === "up" ? -200 : 200;
    el.scrollBy({ top: amount, behavior: "smooth" });
  };

  const hasScrollableContent = canScrollUp || canScrollDown || scrollProgress > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 gap-0 rounded-2xl overflow-hidden border-border/50 shadow-xl">
        {/* Header */}
        <DialogHeader className="px-5 pt-5 pb-4 border-b border-border/30 bg-muted/30">
          <DialogTitle className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
            {icon}
            {title}
          </DialogTitle>
          {description && (
            <DialogDescription className="text-sm text-muted-foreground mt-1">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>

        {/* Scrollable Content Area */}
        <div className="relative">
          {/* Scroll Progress Bar */}
          {hasScrollableContent && (
            <div className="absolute right-1.5 top-2 bottom-2 w-1 rounded-full bg-border/40 z-10">
              <div
                className="absolute top-0 left-0 w-full rounded-full bg-primary/50 transition-all duration-150 ease-out"
                style={{
                  height: `${Math.max(20, 100 - scrollProgress)}%`,
                  top: `${scrollProgress}%`,
                  maxHeight: "30%",
                }}
              />
            </div>
          )}

          {/* Up Arrow */}
          <button
            onClick={() => scrollBy("up")}
            className={cn(
              "absolute top-2 right-5 z-20 w-7 h-7 rounded-full",
              "bg-background/90 border border-border/60 shadow-sm",
              "flex items-center justify-center",
              "transition-all duration-200",
              canScrollUp
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-2 pointer-events-none"
            )}
            aria-label="Scroll up"
          >
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          </button>

          {/* Down Arrow */}
          <button
            onClick={() => scrollBy("down")}
            className={cn(
              "absolute bottom-2 right-5 z-20 w-7 h-7 rounded-full",
              "bg-background/90 border border-border/60 shadow-sm",
              "flex items-center justify-center",
              "transition-all duration-200",
              canScrollDown
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-2 pointer-events-none"
            )}
            aria-label="Scroll down"
          >
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </button>

          {/* Scrollable Content */}
          <div
            ref={scrollRef}
            onScroll={updateScrollState}
            className="max-h-[60vh] overflow-y-auto px-5 py-4 scroll-smooth"
          >
            {children}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export { ScrollableInfoModal };
