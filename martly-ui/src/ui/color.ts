import type { MantineColor } from '@mantine/core';

/** The colours every component accepts. They follow the Martly tokens in light and dark mode. */
export type UIColor = 'primary' | 'offer' | 'success' | 'warning' | 'danger' | 'whatsapp' | 'gray';
export const UI_COLORS: UIColor[] = ['primary', 'offer', 'success', 'warning', 'danger', 'whatsapp', 'gray'];

const MAP: Record<UIColor, MantineColor> = { primary: 'martly', offer: 'ink', success: 'open', warning: 'amber', danger: 'danger', whatsapp: 'wa', gray: 'gray' };
/** Martly colour name → Mantine colour key */
export const mc = (c?: UIColor) => (c ? MAP[c] : undefined);

export type UISize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export const UI_SIZES: UISize[] = ['xs', 'sm', 'md', 'lg', 'xl'];
export type UIRadius = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
export const UI_RADII: UIRadius[] = ['xs', 'sm', 'md', 'lg', 'xl', 'full'];
export const mr = (r?: UIRadius) => (r === 'full' ? 999 : r);
