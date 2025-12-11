export interface RGBColor {
  r: number;
  g: number;
  b: number;
}

export enum AvatarView {
  FACE = 'face',
  BODY = 'body',
  BUST = 'bust',
  SKIN = 'skin'
}

export interface PresetColor {
  name: string;
  value: RGBColor;
}