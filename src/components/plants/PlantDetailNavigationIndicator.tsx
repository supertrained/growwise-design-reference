interface PlantDetailNavigationIndicatorProps {
  navigationSource: string | null;
  totalCount: number;
  currentIndex: number;
  spaceName?: string | null;
}
const PlantDetailNavigationIndicator = ({
  navigationSource,
  totalCount,
  currentIndex,
  spaceName
}: PlantDetailNavigationIndicatorProps) => {
  if (!navigationSource || totalCount <= 1 || currentIndex === -1) {
    return null;
  }
  const getNavigationText = () => {
    const plantNumber = currentIndex + 1;
    if (navigationSource === 'space' && spaceName) {
      return `Plant ${plantNumber} of ${totalCount} in ${spaceName}`;
    }
    return `Plant ${plantNumber} of ${totalCount}`;
  };
  return <div className="text-center mb-4">
      
    </div>;
};
export default PlantDetailNavigationIndicator;