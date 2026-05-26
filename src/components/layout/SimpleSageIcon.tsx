import React, { useState, useCallback, useEffect } from 'react';

interface SimpleSageIconProps {
  className?: string;
  alt?: string;
}

const SimpleSageIcon = ({ 
  className = "h-20 w-20 object-contain", // Increased to h-20 w-20 for maximum container fill
  alt = "Ask Lilly"
}: SimpleSageIconProps) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const handleImageError = useCallback(() => {
    console.log('🚨 SimpleSageIcon: Image failed to load, using fallback');
    setImageError(true);
  }, []);

  const handleImageLoad = useCallback(() => {
    console.log('✅ SimpleSageIcon: Image loaded successfully');
    setImageLoaded(true);
  }, []);

  // Enhanced fallback icon component with larger size to match new dimensions
  const FallbackIcon = () => {
    console.log('🔄 SimpleSageIcon: Rendering fallback icon');
    return (
      <div className={`${className} bg-emerald-500 rounded-full flex items-center justify-center min-w-[80px] min-h-[80px]`}>
        <span className="text-3xl font-bold text-white select-none">S</span>
      </div>
    );
  };

  // Pre-emptively check if we should use fallback
  useEffect(() => {
    console.log('🔍 SimpleSageIcon: Component mounted/updated', { imageError, imageLoaded });
  }, [imageError, imageLoaded]);

  // Always use fallback if there was an error
  if (imageError) {
    return <FallbackIcon />;
  }

  return (
    <>
      <img
        src="/lovable-uploads/3659acd6-5b3e-47f8-87da-42e526de3eaa.png"
        alt={alt}
        className={className}
        loading="eager"
        decoding="async"
        onError={handleImageError}
        onLoad={handleImageLoad}
        style={{
          imageRendering: 'crisp-edges',
          backfaceVisibility: 'hidden'
        }}
      />
      {/* Invisible fallback that's ready to go */}
      {!imageLoaded && (
        <div className="hidden">
          <FallbackIcon />
        </div>
      )}
    </>
  );
};

export default SimpleSageIcon;
