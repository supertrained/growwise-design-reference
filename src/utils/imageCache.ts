// Advanced image caching utilities
class ImageCacheManager {
  private cache = new Map<string, {
    blob: Blob;
    url: string;
    timestamp: number;
  }>();
  
  private preloadedImages = new Set<string>();
  
  // Cache duration: 1 hour
  private readonly CACHE_DURATION = 60 * 60 * 1000;

  async preloadAndCache(imageUrl: string): Promise<string> {
    // Check if already cached and valid
    const cached = this.cache.get(imageUrl);
    if (cached && (Date.now() - cached.timestamp) < this.CACHE_DURATION) {
      return cached.url;
    }

    try {
      console.log('Preloading and caching image:', imageUrl);
      
      // Fetch the image
      const response = await fetch(imageUrl, {
        cache: 'force-cache',
        priority: 'high'
      } as RequestInit);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.status}`);
      }

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      
      // Clean up old cache entry if exists
      if (cached) {
        URL.revokeObjectURL(cached.url);
      }
      
      // Store in cache
      this.cache.set(imageUrl, {
        blob,
        url: blobUrl,
        timestamp: Date.now()
      });
      
      this.preloadedImages.add(imageUrl);
      console.log('Image cached successfully:', imageUrl);
      
      return blobUrl;
    } catch (error) {
      console.error('Failed to cache image:', error);
      return imageUrl; // Fallback to original URL
    }
  }

  getCachedUrl(imageUrl: string): string | null {
    const cached = this.cache.get(imageUrl);
    if (cached && (Date.now() - cached.timestamp) < this.CACHE_DURATION) {
      return cached.url;
    }
    return null;
  }

  isPreloaded(imageUrl: string): boolean {
    return this.preloadedImages.has(imageUrl);
  }

  clearCache(): void {
    // Clean up blob URLs to prevent memory leaks
    this.cache.forEach(({ url }) => {
      URL.revokeObjectURL(url);
    });
    
    this.cache.clear();
    this.preloadedImages.clear();
  }

  // Preload critical images on app start
  async preloadCriticalImages(): Promise<void> {
    const criticalImages = [
      "/lovable-uploads/3659acd6-5b3e-47f8-87da-42e526de3eaa.png", // Lilly image
    ];

    const preloadPromises = criticalImages.map(url => this.preloadAndCache(url));
    
    try {
      await Promise.all(preloadPromises);
      console.log('All critical images preloaded successfully');
    } catch (error) {
      console.error('Failed to preload some critical images:', error);
    }
  }
}

// Global singleton instance
export const imageCache = new ImageCacheManager();

// CSS-based preloading helper
export const addCSSPreload = (imageUrl: string): void => {
  // Check if already added
  const existingLink = document.querySelector(`link[href="${imageUrl}"]`);
  if (existingLink) return;

  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.href = imageUrl;
  link.fetchPriority = 'high';
  document.head.appendChild(link);
};

// Performance monitoring for image loading
export const monitorImagePerformance = (imageUrl: string, startTime: number = Date.now()) => {
  return {
    onLoad: () => {
      const loadTime = Date.now() - startTime;
      console.log(`Image loaded in ${loadTime}ms:`, imageUrl);
    },
    onError: (error: any) => {
      const failTime = Date.now() - startTime;
      console.error(`Image failed to load after ${failTime}ms:`, imageUrl, error);
    }
  };
};