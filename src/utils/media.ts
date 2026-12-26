const preloadedUrls = new Set<string>();

/**
 * Injects Cloudinary video delivery transforms right after `/video/upload/`.
 * - Grid card previews (`isModal = false`): `f_auto,q_auto:eco,w_480/`
 * - Full modal playback (`isModal = true`): `f_auto,q_auto:good,w_1280/`
 */
export function getOptimizedVideoUrl(url: string | undefined, isModal: boolean): string {
  if (!url) return '';
  if (!url.includes('res.cloudinary.com') || !url.includes('/video/upload/')) {
    return url;
  }

  const transform = isModal ? 'f_auto,q_auto:good,w_1280' : 'f_auto,q_auto:eco,w_480';

  // Avoid double-injecting if already transformed
  if (url.includes('/video/upload/f_auto,')) {
    return url;
  }

  return url.replace('/video/upload/', `/video/upload/${transform}/`);
}

/**
 * Generates an instant first-frame JPG poster from a Cloudinary video URL.
 */
export function getVideoPosterUrl(url: string | undefined): string {
  if (!url) return '';
  if (!url.includes('res.cloudinary.com') || !url.includes('/video/upload/')) {
    return '';
  }

  const withTransform = url.replace(
    '/video/upload/',
    '/video/upload/so_0,f_auto,q_auto,w_640/'
  );

  return withTransform.replace(/\.(mp4|webm|mov)(\?.*)?$/i, '.jpg$2');
}

/**
 * Silently warms up a video URL via `<link rel="preload" as="video">`.
 */
export function preloadVideoUrl(url: string | undefined): void {
  if (!url || typeof document === 'undefined' || preloadedUrls.has(url)) return;
  preloadedUrls.add(url);

  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'video';
  link.href = url;
  document.head.appendChild(link);
}
