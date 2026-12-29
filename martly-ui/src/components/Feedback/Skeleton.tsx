import { Skeleton as MSkeleton, Stack } from '@mantine/core';

export interface SkeletonProps {
  /** line (text) · rect (media, buttons, cards) · circle (avatars) */
  shape?: 'line' | 'rect' | 'circle';
  /** Several text lines; the last one is shorter */
  lines?: number;
  width?: number | string;
  height?: number | string;
}

/** A grey placeholder while content loads. Still when the person prefers reduced motion. */
export function Skeleton({ shape = 'line', lines = 1, width, height }: SkeletonProps) {
  if (shape === 'circle') return <MSkeleton circle height={height ?? width ?? 40} aria-hidden />;
  if (shape === 'rect') return <MSkeleton height={height ?? 120} width={width ?? '100%'} radius="md" aria-hidden />;
  return (
    <Stack gap={8} aria-hidden w={width}>
      {Array.from({ length: lines }, (_, i) => <MSkeleton key={i} height={height ?? 12} radius="xl" width={i === lines - 1 && lines > 1 ? '60%' : '100%'} />)}
    </Stack>
  );
}
