import { AvatarView, PresetColor } from './types';

// Using Minotar API for reliability
export const API_BASE_URL = 'https://minotar.net';

export const DEFAULT_USERNAME = 'Steve';

export const PRESET_COLORS: PresetColor[] = [
  { name: 'Transparent', value: { r: -1, g: -1, b: -1 } }, // Special flag for transparent
  { name: 'White', value: { r: 255, g: 255, b: 255 } },
  { name: 'Black', value: { r: 0, g: 0, b: 0 } },
  { name: 'Green Screen', value: { r: 0, g: 177, b: 64 } },
  { name: 'Blue Screen', value: { r: 0, g: 71, b: 187 } },
  { name: 'Minecraft Dirt', value: { r: 134, g: 96, b: 67 } },
  { name: 'Obsidian', value: { r: 20, g: 18, b: 29 } },
];

export const VIEW_OPTIONS = [
  { id: AvatarView.FACE, label: 'Face' },
  { id: AvatarView.BUST, label: 'Bust' },
  { id: AvatarView.BODY, label: 'Full Body' },
  { id: AvatarView.SKIN, label: 'Skin File' },
];