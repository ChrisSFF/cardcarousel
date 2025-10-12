import { useEffect, useState } from 'react';

export function useImagePreloader(imageUrls: string[]) {
  const [imagesLoaded, setImagesLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    
    const loadImage = (src: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => reject();
        img.src = src;
      });
    };

    const preloadImages = async () => {
      try {
        await Promise.all(imageUrls.map(url => loadImage(url)));
        if (!cancelled) {
          setImagesLoaded(true);
        }
      } catch (error) {
        console.warn('Error preloading images:', error);
        if (!cancelled) {
          setImagesLoaded(true);
        }
      }
    };

    preloadImages();

    return () => {
      cancelled = true;
    };
  }, [imageUrls]);

  return imagesLoaded;
}
