import React, { useRef, useEffect, useState, useCallback } from 'react';

// Global sage image URL
const sageImageUrl = "/lovable-uploads/3659acd6-5b3e-47f8-87da-42e526de3eaa.png";

// Global blob cache
let globalBlobUrl: string | null = null;
let globalImageElement: HTMLImageElement | null = null;

const createImageBlob = async (): Promise<string> => {
  if (globalBlobUrl) return globalBlobUrl;
  
  try {
    const response = await fetch(sageImageUrl);
    const blob = await response.blob();
    globalBlobUrl = URL.createObjectURL(blob);
    return globalBlobUrl;
  } catch (error) {
    console.warn('Failed to create blob URL, falling back to original:', error);
    return sageImageUrl;
  }
};

interface PersistentSageImageProps {
  className?: string;
  alt?: string;
}

const PersistentSageImage = React.memo(({ 
  className = "h-[78px] w-[78px] object-contain transition-transform duration-300 hover:scale-105",
  alt = "Ask Lilly"
}: PersistentSageImageProps) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [imageSrc, setImageSrc] = useState<string>(sageImageUrl);
  const [isLoaded, setIsLoaded] = useState(false);

  // Create persistent image element that survives re-renders
  const getOrCreateImageElement = useCallback(() => {
    if (!globalImageElement) {
      globalImageElement = new Image();
      globalImageElement.src = sageImageUrl;
      globalImageElement.loading = 'eager';
      globalImageElement.decoding = 'async';
      globalImageElement.style.cssText = `
        height: 78px;
        width: 78px;
        object-fit: contain;
        transition: transform 0.3s ease;
        image-rendering: crisp-edges;
        backface-visibility: hidden;
        transform: translateZ(0);
      `;
      globalImageElement.className = className;
      
      globalImageElement.onload = () => {
        setIsLoaded(true);
        console.log('Lilly image loaded successfully');
      };
      
      globalImageElement.onerror = () => {
        console.warn('Lilly image failed to load');
      };
    }
    return globalImageElement;
  }, [className]);

  // Initialize blob URL
  useEffect(() => {
    const initializeBlob = async () => {
      try {
        const blobUrl = await createImageBlob();
        setImageSrc(blobUrl);
        
        // Update global image element with blob URL
        const imgElement = getOrCreateImageElement();
        if (imgElement.src !== blobUrl) {
          imgElement.src = blobUrl;
        }
      } catch (error) {
        console.warn('Failed to initialize blob URL:', error);
      }
    };

    initializeBlob();
  }, [getOrCreateImageElement]);

  // Use the persistent image element
  useEffect(() => {
    const imgElement = getOrCreateImageElement();
    
    if (imgRef.current && imgRef.current !== imgElement) {
      // Replace the React-created img with our persistent one
      const parent = imgRef.current.parentNode;
      if (parent) {
        parent.replaceChild(imgElement, imgRef.current);
        (imgRef as any).current = imgElement;
      }
    }
  }, [getOrCreateImageElement]);

  const handleMouseEnter = useCallback(() => {
    if (globalImageElement) {
      globalImageElement.style.transform = 'scale(1.05) translateZ(0)';
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (globalImageElement) {
      globalImageElement.style.transform = 'scale(1) translateZ(0)';
    }
  }, []);

  return (
    <img
      ref={imgRef}
      src={imageSrc}
      alt={alt}
      className={className}
      loading="eager"
      decoding="async"
      fetchPriority="high"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        imageRendering: 'crisp-edges',
        backfaceVisibility: 'hidden',
        transform: 'translateZ(0)',
        opacity: isLoaded ? 1 : 0.8,
        transition: 'opacity 0.1s ease, transform 0.3s ease'
      }}
      onLoad={() => setIsLoaded(true)}
    />
  );
});

PersistentSageImage.displayName = 'PersistentSageImage';

export default PersistentSageImage;