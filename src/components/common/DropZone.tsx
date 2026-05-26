
interface DropZoneProps {
  index: number;
  isVisible: boolean;
  isActive: boolean;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDragEnter: (e: React.DragEvent) => void;
  onDragLeave: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, index: number) => void;
}

const DropZone = ({
  index,
  isVisible,
  isActive,
  onDragOver,
  onDragEnter,
  onDragLeave,
  onDrop,
}: DropZoneProps) => {
  return (
    <div
      className={`transition-all duration-200 flex justify-center items-center ${
        isVisible ? 'h-6 my-1' : 'h-0'
      }`}
      onDragOver={(e) => onDragOver(e, index)}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDrop={(e) => onDrop(e, index)}
    >
      {isVisible && (
        <div 
          className={`w-full transition-all duration-200 ${
            isActive 
              ? 'h-1 bg-emerald-500 rounded-full shadow-lg animate-pulse' 
              : 'h-0.5 bg-gray-300 rounded-full opacity-50'
          }`} 
        />
      )}
    </div>
  );
};

export default DropZone;
