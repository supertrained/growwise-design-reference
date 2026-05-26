
export interface AddressAutocompleteProps {
  value: string;
  onChange: (address: string, coordinates?: { lat: number; lng: number }, timezone?: string, autoSave?: boolean) => void;
  placeholder?: string;
  disabled?: boolean;
}

export interface PlacePrediction {
  placePrediction?: {
    place: string;
    placeId: string;
    text: {
      text: string;
      matches?: Array<{ startOffset: number; endOffset: number }>;
    };
    structuredFormat?: {
      mainText: { text: string };
      secondaryText: { text: string };
    };
    types: string[];
  };
}

export interface PlaceDetails {
  formattedAddress: string;
  location: {
    latitude: number;
    longitude: number;
  };
  addressComponents: Array<{
    longText: string;
    shortText: string;
    types: string[];
  }>;
}
