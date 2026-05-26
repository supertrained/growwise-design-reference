import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { FileText, Loader2, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { usePlantNotes } from '@/hooks/usePlantNotes';
import PlantNoteEntry from './PlantNoteEntry';

interface PlantNotesSectionProps {
  userPlantId: string;
}

const MAX_NOTE_LENGTH = 2000;
const VISIBLE_COUNT = 3;

const PlantNotesSection = ({ userPlantId }: PlantNotesSectionProps) => {
  const [newNoteContent, setNewNoteContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const { notes, isLoading, addNote, updateNote, deleteNote } = usePlantNotes(userPlantId);

  const visibleNotes = isExpanded ? notes : notes.slice(0, VISIBLE_COUNT);
  const hasMoreNotes = notes.length > VISIBLE_COUNT;
  const hiddenCount = notes.length - VISIBLE_COUNT;

  const handleSaveNote = async () => {
    if (!newNoteContent.trim()) return;
    
    setIsSubmitting(true);
    const success = await addNote(newNoteContent);
    setIsSubmitting(false);
    
    if (success) {
      setNewNoteContent('');
    }
  };

  const remainingChars = MAX_NOTE_LENGTH - newNoteContent.length;
  const isNearLimit = remainingChars < 100;
  const hasContent = newNoteContent.trim().length > 0;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <FileText className="h-5 w-5 text-purple-600" />
          Personal Notes
        </CardTitle>
        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
          <Sparkles className="h-3 w-3" />
          Lilly can reference your notes when chatting about this plant
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Inline note input */}
        <div className="space-y-2">
          <Textarea
            value={newNoteContent}
            onChange={(e) => setNewNoteContent(e.target.value.slice(0, MAX_NOTE_LENGTH))}
            placeholder="Write an observation, care note, or reminder..."
            className="min-h-[80px] resize-none bg-white dark:bg-card border-muted"
          />
          
          <div className="flex items-center justify-between">
            {newNoteContent.length > 0 && remainingChars < 200 ? (
              <span className={`text-xs ${isNearLimit ? 'text-amber-600 font-medium' : 'text-muted-foreground'}`}>
                {remainingChars} characters remaining
              </span>
            ) : (
              <span />
            )}
            
            {hasContent && (
              <Button
                size="sm"
                onClick={handleSaveNote}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : 'Save Note'}
              </Button>
            )}
          </div>
        </div>

        {/* Separator */}
        {(notes.length > 0 || isLoading) && (
          <div className="border-t border-border pt-4">
            <p className="text-xs text-muted-foreground mb-3">
              Your Notes {notes.length > 0 && `(${notes.length})`}
            </p>
          </div>
        )}

        {/* Notes list */}
        {isLoading ? (
          <div className="flex items-center justify-center py-6">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : notes.length === 0 ? (
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground">
              No notes yet. Add your first observation above!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {visibleNotes.map((note) => (
              <PlantNoteEntry
                key={note.id}
                note={note}
                onUpdate={updateNote}
                onDelete={deleteNote}
              />
            ))}
            
            {/* Expand/Collapse buttons */}
            {hasMoreNotes && (
              <div className="flex justify-center pt-2">
                {!isExpanded ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsExpanded(true)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <ChevronDown className="h-4 w-4 mr-1" />
                    Show {hiddenCount} more {hiddenCount === 1 ? 'note' : 'notes'}
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsExpanded(false)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <ChevronUp className="h-4 w-4 mr-1" />
                    Show less
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PlantNotesSection;
