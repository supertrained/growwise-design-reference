import React from 'react';
import { formatPropertyValue } from "@/utils/plantDataOrganizer";

interface PropertyDisplayProps {
  property: any;
  showIcon?: boolean;
  className?: string;
}

export const PropertyDisplay: React.FC<PropertyDisplayProps> = ({ 
  property, 
  showIcon = true,
  className = ""
}) => {
  return (
    <div className={`flex items-center justify-between gap-4 py-2 ${className}`}>
      <div className="flex items-center gap-2 flex-shrink-0">
        {showIcon && <span className="text-sm">{property.icon}</span>}
        <span className="text-sm text-muted-foreground">{property.label}</span>
      </div>
      <div className="text-right ml-auto">
        {property.type === 'array' && Array.isArray(property.value) ? (
          <span className="text-sm text-foreground">
            {property.value.join(', ')}
          </span>
        ) : (
          <span className="text-sm text-foreground">
            {formatPropertyValue(property)}
          </span>
        )}
      </div>
    </div>
  );
};

interface PropertyListProps {
  properties: any[];
  title?: string;
  showIcons?: boolean;
  className?: string;
}

export const PropertyList: React.FC<PropertyListProps> = ({ 
  properties, 
  title,
  showIcons = true,
  className = ""
}) => {
  if (properties.length === 0) return null;

  return (
    <div className={`space-y-3 ${className}`}>
      {title && (
        <h4 className="text-sm text-muted-foreground">{title}</h4>
      )}
      {properties.map((property) => (
        <PropertyDisplay 
          key={property.key} 
          property={property} 
          showIcon={showIcons}
        />
      ))}
    </div>
  );
};