import { supabase } from "@/integrations/supabase/client";
import { PlantNote } from "@/types/plantNotes";

export const plantNotesService = {
  async fetchNotes(userPlantId: string): Promise<PlantNote[]> {
    const { data, error } = await supabase
      .from('plant_notes')
      .select('*')
      .eq('user_plant_id', userPlantId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching plant notes:', error);
      throw error;
    }

    return (data || []) as PlantNote[];
  },

  async addNote(userId: string, userPlantId: string, content: string): Promise<PlantNote> {
    const { data, error } = await supabase
      .from('plant_notes')
      .insert({
        user_id: userId,
        user_plant_id: userPlantId,
        content: content.trim()
      })
      .select()
      .single();

    if (error) {
      console.error('Error adding plant note:', error);
      throw error;
    }

    return data as PlantNote;
  },

  async updateNote(noteId: string, content: string): Promise<PlantNote> {
    const { data, error } = await supabase
      .from('plant_notes')
      .update({ 
        content: content.trim(),
        updated_at: new Date().toISOString()
      })
      .eq('id', noteId)
      .select()
      .single();

    if (error) {
      console.error('Error updating plant note:', error);
      throw error;
    }

    return data as PlantNote;
  },

  async deleteNote(noteId: string): Promise<void> {
    const { error } = await supabase
      .from('plant_notes')
      .delete()
      .eq('id', noteId);

    if (error) {
      console.error('Error deleting plant note:', error);
      throw error;
    }
  }
};
