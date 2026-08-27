import { useState, useEffect } from 'react';
import {
  getCloudSiteInfo,
  getCloudPhotos,
  persistSiteInfoToCloud,
  persistPhotosToCloud,
  subscribeToCloudStore,
} from './cloudDataSync';
import {
  SiteInfoData,
  PhotoSlot,
  PHOTO_SLOTS,
  DEFAULT_SITE_INFO,
  buildDefaultPhotosMap,
} from './siteDefaults';

export type { SiteInfoData, PhotoSlot };
export { PHOTO_SLOTS, DEFAULT_SITE_INFO, buildDefaultPhotosMap };

const SITE_INFO_KEY = 'colegio_paraiso_site_info_v1';
const SITE_PHOTOS_KEY = 'colegio_paraiso_site_photos_v1';
const SITE_UPDATE_EVENT = 'colegio_paraiso_site_content_updated';

// Client-side image compressor: scales down images efficiently before base64 storage
export const compressImageFile = (file: File, maxWidth = 1100, quality = 0.75): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(event.target?.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        let dataUrl = canvas.toDataURL('image/jpeg', quality);

        // If still over 250KB, compress slightly further for maximum sync performance
        if (dataUrl.length > 250000) {
          const smallCanvas = document.createElement('canvas');
          const smallWidth = Math.min(width, 850);
          const smallHeight = Math.round((height * smallWidth) / width);
          smallCanvas.width = smallWidth;
          smallCanvas.height = smallHeight;
          const sCtx = smallCanvas.getContext('2d');
          if (sCtx) {
            sCtx.drawImage(canvas, 0, 0, smallWidth, smallHeight);
            dataUrl = smallCanvas.toDataURL('image/jpeg', 0.68);
          }
        }

        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('Erro ao processar imagem.'));
      img.src = event.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Erro ao ler ficheiro da galeria.'));
    reader.readAsDataURL(file);
  });
};

export function useSiteContent() {
  const [siteInfo, setSiteInfo] = useState<SiteInfoData>(() => {
    const cloud = getCloudSiteInfo();
    if (cloud && cloud.name) return cloud;
    try {
      const saved = localStorage.getItem(SITE_INFO_KEY);
      return saved ? { ...DEFAULT_SITE_INFO, ...JSON.parse(saved) } : DEFAULT_SITE_INFO;
    } catch {
      return DEFAULT_SITE_INFO;
    }
  });

  const [photos, setPhotos] = useState<Record<string, string>>(() => {
    const cloud = getCloudPhotos();
    if (cloud && Object.keys(cloud).length > 0) return cloud;
    try {
      const saved = localStorage.getItem(SITE_PHOTOS_KEY);
      return saved ? { ...buildDefaultPhotosMap(), ...JSON.parse(saved) } : buildDefaultPhotosMap();
    } catch {
      return buildDefaultPhotosMap();
    }
  });

  useEffect(() => {
    const handleSync = () => {
      setSiteInfo(getCloudSiteInfo());
      setPhotos(getCloudPhotos());
    };

    window.addEventListener(SITE_UPDATE_EVENT, handleSync);
    window.addEventListener('storage', handleSync);
    window.addEventListener('colegio_paraiso_cloud_synced', handleSync);
    const unsubscribeCloud = subscribeToCloudStore(handleSync);

    return () => {
      window.removeEventListener(SITE_UPDATE_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
      window.removeEventListener('colegio_paraiso_cloud_synced', handleSync);
      unsubscribeCloud();
    };
  }, []);

  const updateSiteInfo = (partial: Partial<SiteInfoData>) => {
    const updated = { ...siteInfo, ...partial };
    setSiteInfo(updated);
    persistSiteInfoToCloud(partial);
    try {
      localStorage.setItem(SITE_INFO_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event(SITE_UPDATE_EVENT));
    } catch (e) {
      console.error('Error saving site info', e);
    }
  };

  const updatePhoto = (photoKey: string, newUrlOrData: string) => {
    const updated = { ...photos, [photoKey]: newUrlOrData };
    setPhotos(updated);
    persistPhotosToCloud({ [photoKey]: newUrlOrData });
    try {
      localStorage.setItem(SITE_PHOTOS_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event(SITE_UPDATE_EVENT));
    } catch (e) {
      console.error('Error saving photo', e);
    }
  };

  const uploadPhotoFromGallery = async (photoKey: string, file: File): Promise<string> => {
    const compressedDataUrl = await compressImageFile(file);
    updatePhoto(photoKey, compressedDataUrl);
    return compressedDataUrl;
  };

  const resetSinglePhoto = (photoKey: string) => {
    const slot = PHOTO_SLOTS.find((s) => s.id === photoKey);
    if (slot) {
      updatePhoto(photoKey, slot.defaultUrl);
    }
  };

  const resetAllPhotosToDefault = () => {
    const defaults = buildDefaultPhotosMap();
    setPhotos(defaults);
    persistPhotosToCloud(defaults);
    try {
      localStorage.setItem(SITE_PHOTOS_KEY, JSON.stringify(defaults));
      window.dispatchEvent(new Event(SITE_UPDATE_EVENT));
    } catch (e) {
      console.error('Error resetting photos', e);
    }
  };

  const resetAllContentToDefault = () => {
    setSiteInfo(DEFAULT_SITE_INFO);
    const defaults = buildDefaultPhotosMap();
    setPhotos(defaults);
    persistSiteInfoToCloud(DEFAULT_SITE_INFO);
    persistPhotosToCloud(defaults);
    try {
      localStorage.setItem(SITE_INFO_KEY, JSON.stringify(DEFAULT_SITE_INFO));
      localStorage.setItem(SITE_PHOTOS_KEY, JSON.stringify(defaults));
      window.dispatchEvent(new Event(SITE_UPDATE_EVENT));
    } catch (e) {
      console.error('Error resetting all content', e);
    }
  };

  const getPhoto = (photoKey: string, fallback?: string): string => {
    return photos[photoKey] || fallback || buildDefaultPhotosMap()[photoKey] || '';
  };

  return {
    siteInfo,
    photos,
    photoSlots: PHOTO_SLOTS,
    updateSiteInfo,
    updatePhoto,
    uploadPhotoFromGallery,
    resetSinglePhoto,
    resetAllPhotosToDefault,
    resetAllContentToDefault,
    getPhoto
  };
}
