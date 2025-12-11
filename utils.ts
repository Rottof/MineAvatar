import { RGBColor } from './types';

export const rgbToCssString = (color: RGBColor): string => {
  // Check for transparent flag
  if (color.r === -1) return 'transparent';
  return `rgb(${color.r}, ${color.g}, ${color.b})`;
};

export const hexToRgb = (hex: string): RGBColor | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
};

export const rgbToHex = (r: number, g: number, b: number): string => {
  const toHex = (c: number) => {
    const hex = c.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  return '#' + toHex(r) + toHex(g) + toHex(b);
};

export const isTransparent = (color: RGBColor): boolean => {
  return color.r === -1;
};
