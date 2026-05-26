
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Loader2, Trash2 } from 'lucide-react';
import { useUserStatsStore } from '@/store/useUserStatsStore';

const ResetDatabase = () => {
  const { user } = useAuth();
  const [isResetting, setIsResetting] = useState(false);
  const { clearStats } = useUserStatsStore();

  const handleResetData = async () => {
    if (!user) return;
    
    setIsResetting(true);
    
    try {
      console.log("Starting full account reset for user:", user.id);
      
      // Delete in order respecting foreign key constraints
      
      // 1. Delete plant notes (depends on user_plants)
      const { error: notesError } = await supabase
        .from('plant_notes')
        .delete()
        .eq('user_id', user.id);

      if (notesError) {
        console.error('Error deleting plant notes:', notesError);
        throw notesError;
      }
      console.log("Plant notes deleted successfully");

      // 2. Delete all plants (depends on planting_spaces)
      const { error: plantsError } = await supabase
        .from('user_plants')
        .delete()
        .eq('user_id', user.id);

      if (plantsError) {
        console.error('Error deleting plants:', plantsError);
        throw plantsError;
      }
      console.log("Plants deleted successfully");

      // 3. Delete all spaces
      const { error: spacesError } = await supabase
        .from('planting_spaces')
        .delete()
        .eq('user_id', user.id);

      if (spacesError) {
        console.error('Error deleting spaces:', spacesError);
        throw spacesError;
      }
      console.log("Spaces deleted successfully");

      // 4. Delete all favorites/wishlist
      const { error: favoritesError } = await supabase
        .from('user_favorites')
        .delete()
        .eq('user_id', user.id);

      if (favoritesError) {
        console.error('Error deleting favorites:', favoritesError);
        throw favoritesError;
      }
      console.log("Favorites/wishlist deleted successfully");

      // 5. Delete all conversations (messages cascade automatically)
      const { error: conversationsError } = await supabase
        .from('conversations')
        .delete()
        .eq('user_id', user.id);

      if (conversationsError) {
        console.error('Error deleting conversations:', conversationsError);
        throw conversationsError;
      }
      console.log("Conversations deleted successfully");

      // 6. Delete user stats
      const { error: statsError } = await supabase
        .from('user_stats')
        .delete()
        .eq('user_id', user.id);

      if (statsError) {
        console.error('Error deleting user stats:', statsError);
        throw statsError;
      }
      console.log("User stats deleted successfully");

      // 7. Delete explorer profiles
      const { error: profilesError } = await supabase
        .from('user_explorer_profiles')
        .delete()
        .eq('user_id', user.id);

      if (profilesError) {
        console.error('Error deleting explorer profiles:', profilesError);
        throw profilesError;
      }
      console.log("Explorer profiles deleted successfully");

      // Clear the Zustand store for immediate UI update
      clearStats();
      
      console.log("Account Reset Complete - All your data has been cleared.");
      console.log("Reset completed successfully, reloading page...");
      
      // Force reload the page immediately after successful deletion
      window.location.reload();
      
    } catch (error) {
      console.error('Error in resetData:', error);
      setIsResetting(false);
    }
  };

  if (!user) return null;

  return (
    <Card className="mb-6 border-destructive/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-destructive">
          <Trash2 className="h-5 w-5" />
          Reset Your Account Data
        </CardTitle>
        <CardDescription>
          Remove all your data including plants, spaces, wishlist, and chat history
        </CardDescription>
      </CardHeader>
      <CardContent>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              disabled={isResetting}
              variant="destructive"
              className="w-full"
            >
              {isResetting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="mr-2 h-4 w-4" />
              )}
              Clear All Account Data
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription className="space-y-2">
                <p>This action cannot be undone. This will permanently delete:</p>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>All your plants and their notes</li>
                  <li>All your garden spaces</li>
                  <li>Your entire wishlist</li>
                  <li>All chat history with Lilly</li>
                  <li>Saved search profiles</li>
                  <li>All dashboard counters will reset to 0</li>
                </ul>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleResetData}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Yes, delete everything
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        
        <p className="text-sm text-muted-foreground mt-4">
          This will permanently delete all your account data. Your profile settings will be preserved.
        </p>
      </CardContent>
    </Card>
  );
};

export default ResetDatabase;
