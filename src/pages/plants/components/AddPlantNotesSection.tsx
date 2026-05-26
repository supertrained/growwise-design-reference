import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { FileText, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { TempNote } from '@/types/tempNote';
import TempNoteEntry from './TempNoteEntry';

interface AddPlantNotesSectionProps {
  notes: TempNote[];
  onAddNote: (content: string) => void;
  onUpdateNote: (id: string, content: string) => void;
  onDeleteNote: (id: string) => void;
}

const MAX_NOTE_LENGTH = 2000;
const VISIBLE_COUNT = 3;

const AddPlantNotesSection = ({ 
  notes, 
  onAddNote, 
  onUpdateNote, 
  onDeleteNote 
}: AddPlantNotesSectionProps) => {
  const [newNoteContent, setNewNoteContent] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const visibleNotes = isExpanded ? notes : notes.slice(0, VISIBLE_COUNT);
  const hasMoreNotes = notes.length > VISIBLE_COUNT;
  const hiddenCount = notes.length - VISIBLE_COUNT;

  const handleSaveNote = () => {
    if (!newNoteContent.trim()) return;
    onAddNote(newNoteContent);
    setNewNoteContent('');
  };

  const remainingChars = MAX_NOTE_LENGTH - newNoteContent.length;
  const isNearLimit = remainingChars < 100;
  const hasContent = newNoteContent.trim().length > 0;

  return (
    <Card className="shadow-sm border-border/40 transition-all duration-300 hover:shadow-md hover:border-border/60 animate-fade-in [animation-delay:500ms] mb-6">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <FileText className="h-5 w-5 text-purple-600" />
          Personal Notes
          <span className="text-xs font-normal text-muted-foreground">(optional)</span>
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
              >
                Save Note
              </Button>
            )}
          </div>
        </div>

        {/* Separator */}
        {notes.length > 0 && (
          <div className="border-t border-border pt-4">
            <p className="text-xs text-muted-foreground mb-3">
              Your Notes ({notes.length})
            </p>
          </div>
        )}

        {/* Notes list */}
        {notes.length === 0 ? (
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground">
              No notes yet. Add your first observation above!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {visibleNotes.map((note) => (
              <TempNoteEntry
                key={note.id}
                note={note}
                onUpdate={onUpdateNote}
                onDelete={onDeleteNote}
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

export default AddPlantNotesSection;
