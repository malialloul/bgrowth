import { Tooltip as MTooltip, type FloatingPosition } from '@mantine/core';
import type { ReactElement, ReactNode } from 'react';

export interface TooltipProps {
  label: ReactNode;
  children: ReactElement;
  position?: FloatingPosition;
  withArrow?: boolean;
  /** ms before it shows */
  openDelay?: number;
  multiline?: boolean;
  width?: number;
  disabled?: boolean;
}

/** A short hint on hover and keyboard focus. Never the only place important information lives. */
export function Tooltip({ label, children, position = 'top', withArrow = true, openDelay = 300, multiline, width, disabled }: TooltipProps) {
  return <MTooltip label={label} position={position} withArrow={withArrow} openDelay={openDelay} multiline={multiline} w={width} disabled={disabled} radius="sm">{children}</MTooltip>;
}
