export type VideoQualityMode = 'preview' | 'hero' | 'modal';

const VIDEO_TRANSFORMS: Record<VideoQualityMode, string> = {
  preview: 'f_auto,q_auto:eco,w_480',
  hero: 'f_auto,q_auto:eco,w_720',
  modal: 'f_auto,q_auto:good,w_1280',
};

/**
 * Injects Cloudinary video delivery transforms right after `/video/upload/`.
 * - `preview` (grid hover loop): `f_auto,q_auto:eco,w_480`
 * - `hero` (initial showreel preview): `f_auto,q_auto:eco,w_720`
 * - `modal` (full lightbox player): `f_auto,q_auto:good,w_1280`
 */
export function getOptimizedVideoUrl(
  url: string | undefined,
  mode: VideoQualityMode
): string {
  if (!url) return '';
  if (!url.includes('res.cloudinary.com') || !url.includes('/video/upload/')) {
    return url;
  }

  // Avoid double-injecting if already transformed
  if (url.includes('/video/upload/f_auto,')) {
    return url;
  }

  return url.replace('/video/upload/', `/video/upload/${VIDEO_TRANSFORMS[mode]}/`);
}

/**
 * Generates an instant lightweight first-frame JPG poster from a Cloudinary video URL.
 */
export function getVideoPosterUrl(
  url: string | undefined,
  width: number = 480
): string {
  if (!url) return '';
  if (!url.includes('res.cloudinary.com') || !url.includes('/video/upload/')) {
    return '';
  }

  const withTransform = url.replace(
    '/video/upload/',
    `/video/upload/so_0,f_auto,q_auto:eco,w_${width}/`
  );

  return withTransform.replace(/\.(mp4|webm|mov)(\?.*)?$/i, '.jpg$2');
}

/**
 * Optimizes Cloudinary image URLs with eco compression and width capping.
 */
export function getOptimizedImageUrl(
  url: string | undefined,
  width: number = 800
): string {
  if (!url) return '';
  if (!url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) {
    return url;
  }
  if (url.includes('/image/upload/f_auto,')) {
    return url;
  }
  return url.replace(
    '/image/upload/',
    `/image/upload/f_auto,q_auto:eco,w_${width}/`
  );
}
