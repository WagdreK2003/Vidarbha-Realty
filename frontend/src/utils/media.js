const API_ORIGIN = process.env.REACT_APP_API_ORIGIN || 'http://localhost:5000';

export const FALLBACK_PROPERTY_IMAGE = `${API_ORIGIN}/uploads/House%201.jpeg`;

export const getImageUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('blob:')) {
    return path;
  }
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_ORIGIN}${encodeURI(normalizedPath)}`;
};
