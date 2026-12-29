import { Popover as MPopover, type FloatingPosition } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import type { ReactElement, ReactNode } from 'react';

export interface PopoverProps {
  /** The element that opens it (a Button, Chip, IconButton…) */
  target: ReactElement;
  children: ReactNode;
  /** 12 placements: top, top-start, top-end, bottom…, left…, right… */
  position?: FloatingPosition;
  /** click (toggle) or hover */
  trigger?: 'click' | 'hover';
  withArrow?: boolean;
  width?: number | 'target';
  offset?: number;
  shadow?: 'sm' | 'md' | 'lg';
  /** Controlled open state (optional) */
  opened?: boolean;
  onChange?: (opened: boolean) => void;
}

/** A floating panel next to an element: extra info, a small form, a share sheet. */
export function Popover({ target, children, position = 'bottom', trigger = 'click', withArrow = true, width = 260, offset = 8, shadow = 'md', opened, onChange }: PopoverProps) {
  const [hover, h] = useDisclosure(false);
  const controlled = opened != null;
  const open = controlled ? opened : trigger === 'hover' ? hover : undefined;
  return (
    <MPopover position={position} withArrow={withArrow} width={width} offset={offset} shadow={shadow} radius="md" trapFocus={trigger === 'click'}
      opened={open} onChange={onChange} returnFocus>
      <MPopover.Target>
        {trigger === 'hover' ? <span onMouseEnter={h.open} onMouseLeave={h.close} onFocus={h.open} onBlur={h.close} style={{ display: 'inline-flex' }}>{target}</span> : target}
      </MPopover.Target>
      <MPopover.Dropdown>{children}</MPopover.Dropdown>
    </MPopover>
  );
}
