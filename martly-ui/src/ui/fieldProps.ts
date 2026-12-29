import type { ReactNode } from 'react';
import type { UIRadius, UISize } from './color';

/** Props every form field shares */
export interface FieldBase {
  label?: ReactNode;
  /** Help under the label */
  hint?: ReactNode;
  /** Error message; turns the field red */
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  placeholder?: string;
  size?: UISize;
  radius?: UIRadius;
  /** default (white with border) · filled (grey) · unstyled */
  variant?: 'default' | 'filled' | 'unstyled';
  id?: string;
  name?: string;
}
export const fieldOrder = ['label', 'description', 'input', 'error'] as ('label' | 'description' | 'input' | 'error')[];
