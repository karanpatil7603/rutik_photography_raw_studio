export const getImageUrl = (imagePath: string): string => {
  if (!imagePath) return '';

  if (/^(https?:|data:|blob:)/i.test(imagePath)) {
    return imagePath;
  }

  const baseUrl = import.meta.env.BASE_URL;

  return `${baseUrl}${imagePath.replace(/^\/+/, '')}`;
};