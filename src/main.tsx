import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Advanced image preloading with cache management
import { imageCache, addCSSPreload } from './utils/imageCache';
import { backgroundSyncService } from './services/backgroundSyncService';

const sageImageUrl = "/lovable-uploads/3659acd6-5b3e-47f8-87da-42e526de3eaa.png";

// Multi-level preloading strategy
// 1. Browser-level preload
addCSSPreload(sageImageUrl);

// 2. Image element preload
const preloadImage = new Image();
preloadImage.src = sageImageUrl;
preloadImage.loading = 'eager';

// 3. Cache manager preload
imageCache.preloadCriticalImages().catch(console.error);

// 4. Add CSS preload directive
const style = document.createElement('style');
style.textContent = `
  .sage-image-preload {
    background-image: url('${sageImageUrl}');
    background-size: contain;
    background-repeat: no-repeat;
    will-change: transform;
  }
`;
document.head.appendChild(style);

// 5. Initialize background caching service
backgroundSyncService.clearExpiredCaches();

createRoot(document.getElementById("root")!).render(<App />);
