import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  EnhancedSelect,
  EnhancedSelectContent,
  EnhancedSelectItem,
  EnhancedSelectTrigger,
  EnhancedSelectValue,
} from "@/components/ui/enhanced-select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useIsMobile } from "@/hooks/use-mobile";
import { MessageSquare, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeedbackModalProps {
  trigger?: React.ReactNode;
}

const FeedbackModal = ({ trigger }: FeedbackModalProps) => {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();
  const isMobile = useIsMobile();
  
  const [formData, setFormData] = useState({
    type: 'improvement',
    title: 'New Lilly Feedback',
    description: '',
    email: user?.email || ''
  });

  const resetForm = () => {
    setFormData({
      type: 'improvement',
      title: 'New Lilly Feedback',
      description: '',
      email: user?.email || '' // Pre-populate with user's email if logged in
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.description) {
      console.log("Missing Information: Please provide your feedback description.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Save to database first
      const { error: dbError } = await supabase
        .from('feedback')
        .insert({
          user_id: user?.id || null,
          type: formData.type,
          title: formData.title,
          description: formData.description,
          email: formData.email || null
        });

      if (dbError) throw dbError;

      // Send email notification
      try {
        const { error: emailError } = await supabase.functions.invoke('send-feedback-email', {
          body: {
            type: formData.type,
            title: formData.title,
            description: formData.description,
            email: formData.email || user?.email,
            userId: user?.id,
            timestamp: new Date().toISOString()
          }
        });

        if (emailError) {
          console.warn('Email notification failed:', emailError);
          // Don't fail the entire submission if email fails
        }
      } catch (emailError) {
        console.warn('Email notification failed:', emailError);
        // Don't fail the entire submission if email fails
      }

      console.log("Feedback Submitted! Thank you for your feedback. We'll review it soon.");

      resetForm();
      setOpen(false);
    } catch (error) {
      console.error('Error submitting feedback:', error);
    } finally {
      setIsSubmitting(false);
    }
  };


  const defaultTrigger = (
    <Button
      variant="outline"
      size="sm"
      className="border-blue-500 text-blue-600 hover:bg-blue-50"
    >
      <MessageSquare className="h-4 w-4 mr-2" />
      Feedback
    </Button>
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || defaultTrigger}
      </DialogTrigger>
      <DialogContent className={cn(
        "sm:max-w-[500px]",
        // Mobile-specific positioning to avoid bottom navigation
        isMobile && [
          "max-h-[75vh]", // Limit height on mobile to ensure it fits
          "fixed", // Use fixed positioning for precise control
          "left-1/2", // Center horizontally
          "top-[5vh]", // Position from top
          "transform", // Re-enable transform for centering
          "-translate-x-1/2", // Center horizontally
          "translate-y-0", // No vertical centering
          "w-[90vw]", // 90% of viewport width
          "max-w-[450px]", // But don't exceed 450px
          "m-0", // Remove all margins
          "bottom-auto" // Override any bottom positioning
        ]
      )}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-blue-600" />
            Send Feedback
          </DialogTitle>
          <DialogDescription>
            Help us improve Lilly. Share your thoughts, ideas, or report any issues.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="description">Your Feedback *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Share your thoughts, ideas, or report any issues..."
              className={cn(
                "min-h-[150px]",
                isMobile && "min-h-[120px]"
              )}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email (optional)</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder={user ? user.email || "your@email.com" : "your@email.com"}
            />
            {user && (
              <p className="text-xs text-muted-foreground">
                Leave blank to use your account email: {user.email}
              </p>
            )}
          </div>

          <div className={cn(
            "flex justify-end gap-3 pt-4",
            isMobile && "sticky bottom-0 bg-background border-t pt-3 -mx-6 px-6"
          )}>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Submit Feedback
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default FeedbackModal;