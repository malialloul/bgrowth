import { Skeleton as MSkeleton, Stack } from '@mantine/core';

export interface SkeletonProps {
  /** text (lines) · rect (media, cards, buttons) · circle (avatars) */
  variant?: 'text' | 'rect' | 'circle';
  lines?: number;
  width?: number | string;
  height?: number | string;
  radius?: number | 'sm' | 'md' | 'lg' | 'xl';
  /** Shimmer (still when the person prefers reduced motion) */
  animate?: boolean;
}

/** A grey placeholder while content loads. */
export function Skeleton({ variant = 'text', lines = 3, width, height, radius = 'md', animate = true }: SkeletonProps) {
  if (variant === 'circle') return <MSkeleton circle height={height ?? width ?? 40} animate={animate} aria-hidden />;
  if (variant === 'rect') return <MSkeleton height={height ?? 120} width={width ?? '100%'} radius={radius} animate={animate} aria-hidden />;
  return (
    <Stack gap={8} w={width} aria-hidden>
      {Array.from({ length: lines }, (_, i) => <MSkeleton key={i} height={height ?? 12} radius="xl" animate={animate} width={i === lines - 1 && lines > 1 ? '60%' : '100%'} />)}
    </Stack>
  );
}
