import { ICONS } from '@/ui/Icon/Icon';
import { UI_COLORS, UI_RADII, UI_SIZES } from '@/ui/color';

/** Shared Controls so every component offers the same choices */
export const icons = [undefined, ...Object.keys(ICONS)];
export const colorArg = { control: 'select', options: UI_COLORS } as const;
export const sizeArg = { control: 'inline-radio', options: UI_SIZES } as const;
export const radiusArg = { control: 'inline-radio', options: UI_RADII } as const;
export const iconArg = { control: 'select', options: icons } as const;
export const placements = ['top', 'top-start', 'top-end', 'bottom', 'bottom-start', 'bottom-end', 'left', 'left-start', 'left-end', 'right', 'right-start', 'right-end'];
