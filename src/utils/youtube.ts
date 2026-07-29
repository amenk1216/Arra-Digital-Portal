/**
 * Helper utilities for YouTube URL parsing and thumbnail extraction
 */

export function getYoutubeId(url: string): string | null {
  if (!url) return null;
  
  // Standard regex for matching YouTube video IDs
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);

  return (match && match[2].length === 11) ? match[2] : null;
}

export function getYoutubeThumbnail(urlOrId: string, quality: 'default' | 'hq' | 'max' = 'hq'): string {
  const videoId = getYoutubeId(urlOrId) || urlOrId;
  if (!videoId || videoId.length !== 11) {
    return 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop';
  }

  switch (quality) {
    case 'max':
      return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    case 'hq':
      return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    default:
      return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
  }
}

export function isYoutubeUrl(url: string): boolean {
  return !!getYoutubeId(url);
}
