import { useState, useEffect, useCallback } from 'react';
import { PlantNote } from '@/types/plantNotes';
import { plantNotesService } from '@/services/plantNotesService';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';

export const usePlantNotes = (userPlantId: string | undefined) => {
  const [notes, setNotes] = useState<PlantNote[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchNotes = useCallback(async () => {
    if (!userPlantId) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const data = await plantNotesService.fetchNotes(userPlantId);
      setNotes(data);
    } catch (err) {
      setError(err as Error);
      console.error('Failed to fetch notes:', err);
    } finally {
      setIsLoading(false);
    }
  }, [userPlantId]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const addNote = async (content: string): Promise<boolean> => {
    if (!user?.id || !userPlantId) {
      toast({ variant: "destructive", title: "Unable to add note" });
      return false;
    }

    try {
      const newNote = await plantNotesService.addNote(user.id, userPlantId, content);
      setNotes(prev => [newNote, ...prev]);
      toast({ title: "Note added" });
      return true;
    } catch (err) {
      toast({ variant: "destructive", title: "Failed to add note" });
      return false;
    }
  };

  const updateNote = async (noteId: string, content: string): Promise<boolean> => {
    try {
      const updatedNote = await plantNotesService.updateNote(noteId, content);
      setNotes(prev => prev.map(note => 
        note.id === noteId ? updatedNote : note
      ));
      toast({ title: "Note updated" });
      return true;
    } catch (err) {
      toast({ variant: "destructive", title: "Failed to update note" });
      return false;
    }
  };

  const deleteNote = async (noteId: string): Promise<boolean> => {
    try {
      await plantNotesService.deleteNote(noteId);
      setNotes(prev => prev.filter(note => note.id !== noteId));
      toast({ title: "Note deleted" });
      return true;
    } catch (err) {
      toast({ variant: "destructive", title: "Failed to delete note" });
      return false;
    }
  };

  return {
    notes,
    isLoading,
    error,
    addNote,
    updateNote,
    deleteNote,
    refreshNotes: fetchNotes
  };
};
