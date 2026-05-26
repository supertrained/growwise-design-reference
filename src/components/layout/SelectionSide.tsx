
interface SelectionSideProps {
  type: 'space' | 'plant';
  isSelected: boolean;
  isHovered: boolean;
  onHover: (hovered: boolean) => void;
  onClick: () => void;
}

const SelectionSide = ({ type, isSelected, isHovered, onHover, onClick }: SelectionSideProps) => {
  const isPlant = type === 'plant';
  const baseColor = isPlant ? 'emerald' : 'sky';
  const label = isPlant ? 'PLANT' : 'SPACE';
  
  return (
    <div 
      className={`absolute top-0 bottom-0 w-1/2 flex items-center justify-center cursor-pointer transition-all duration-200 ${
        isPlant ? 'left-0 rounded-tl-full' : 'right-0 rounded-tr-full'
      } ${
        isHovered || isSelected 
          ? `bg-${baseColor}-50 scale-105 shadow-md` 
          : 'hover:bg-gray-50'
      }`}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onClick={onClick}
    >
      <div className="flex items-center justify-center">
        <span className={`text-sm font-semibold tracking-wide transition-colors duration-200 ${
          isSelected 
            ? `text-${baseColor}-700` 
            : isHovered
            ? `text-${baseColor}-600`
            : `text-${baseColor}-500`
        }`}>
          {label}
        </span>
      </div>
    </div>
  );
};

export default SelectionSide;
