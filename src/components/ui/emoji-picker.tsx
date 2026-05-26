import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";

interface EmojiPickerProps {
  onEmojiSelect: (emoji: string) => void;
  selectedEmoji?: string;
  placeholder?: string;
}

const EMOJI_CATEGORIES = {
  plants: ['🌱', '🌿', '🌾', '🍀', '🌵', '🌳', '🌲', '🎋', '🎍', '🌴', '🌻', '🌺', '🌸', '🌼', '🌷', '🌹', '🥀', '🏵️', '💐', '🌗'],
  nature: ['☀️', '🌙', '⭐', '🌟', '💫', '✨', '🌈', '☁️', '⛅', '🌤️', '🌦️', '🌧️', '⛈️', '🌩️', '❄️', '☃️', '⛄', '🌊', '💧', '🔥'],
  food: ['🍎', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🫐', '🍈', '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅', '🥕', '🌽', '🌶️', '🫑'],
  symbols: ['💚', '🌍', '🏡', '🎯', '⚡', '🔮', '💎', '🎪', '🎨', '🧩', '🎭', '🎪', '🎨', '🌟', '⭐', '🎯', '🔥', '💫', '✨', '🌈'],
  faces: ['😊', '😍', '🤗', '😎', '🥰', '😋', '🤩', '😌', '🙂', '😉', '😇', '🥳', '🤠', '🥸', '😴', '🤓', '🧐', '🤔', '😮', '😲']
};

const EmojiPicker: React.FC<EmojiPickerProps> = ({ 
  onEmojiSelect, 
  selectedEmoji, 
  placeholder = "🌱" 
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleEmojiClick = (emoji: string) => {
    onEmojiSelect(emoji);
    setIsOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-9 w-12 p-0 text-lg hover:bg-accent"
        >
          {selectedEmoji || placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-2" align="start">
        <ScrollArea className="h-64">
          <div className="space-y-3">
            {Object.entries(EMOJI_CATEGORIES).map(([category, emojis]) => (
              <div key={category}>
                <h4 className="text-xs font-medium text-muted-foreground mb-1 capitalize">
                  {category}
                </h4>
                <div className="grid grid-cols-8 gap-1">
                  {emojis.map((emoji) => (
                    <Button
                      key={emoji}
                      variant="ghost"
                      size="sm"
                      className={`h-8 w-8 p-0 text-sm hover:bg-accent ${
                        selectedEmoji === emoji ? 'bg-accent' : ''
                      }`}
                      onClick={() => handleEmojiClick(emoji)}
                    >
                      {emoji}
                    </Button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
};

export default EmojiPicker;