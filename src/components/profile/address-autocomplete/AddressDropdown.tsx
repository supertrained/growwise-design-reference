
import { forwardRef } from 'react';
import { MapPin } from 'lucide-react';
import { PlacePrediction } from './types';

interface AddressDropdownProps {
  predictions: PlacePrediction[];
  selectedIndex: number;
  onSelectPrediction: (prediction: PlacePrediction) => void;
  onMouseEnter: (index: number) => void;
}

const AddressDropdown = forwardRef<HTMLDivElement, AddressDropdownProps>(
  ({ predictions, selectedIndex, onSelectPrediction, onMouseEnter }, ref) => {
    if (predictions.length === 0) return null;

    return (
      <div
        ref={ref}
        className="absolute z-50 w-full mt-1 bg-white rounded-md shadow-lg border border-gray-200 max-h-60 overflow-auto autocomplete-dropdown"
      >
        {predictions.map((prediction, index) => {
          const place = prediction.placePrediction;
          if (!place) return null;

          return (
            <div
              key={place.placeId}
              className={`px-4 py-3 cursor-pointer active:bg-gray-100 border-b border-gray-100 last:border-b-0 transition-colors duration-100 ${
                index === selectedIndex ? 'bg-gray-100' : ''
              }`}
              onClick={() => onSelectPrediction(prediction)}
              onMouseEnter={() => onMouseEnter(index)}
            >
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="font-medium text-gray-900">
                    {place.structuredFormat?.mainText.text || place.text.text}
                  </div>
                  {place.structuredFormat?.secondaryText && (
                    <div className="text-sm text-gray-500">
                      {place.structuredFormat.secondaryText.text}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
);

AddressDropdown.displayName = 'AddressDropdown';

export default AddressDropdown;
