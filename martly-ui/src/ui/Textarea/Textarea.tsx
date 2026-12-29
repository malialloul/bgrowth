import { Textarea as MTextarea } from '@mantine/core';
import { mr } from '../color';
import { fieldOrder, type FieldBase } from '../fieldProps';

export interface TextareaProps extends FieldBase {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  maxLength?: number;
  showCount?: boolean;
  /** Grow with the text */
  autosize?: boolean;
  minRows?: number;
  maxRows?: number;
}

/** Several lines of text, growing with its content, with an optional character count. */
export function Textarea({ value, defaultValue, onChange, maxLength, showCount = true, autosize = true, minRows = 3, maxRows = 10, hint, radius = 'md', size = 'md', ...rest }: TextareaProps) {
  const len = String(value ?? defaultValue ?? '').length;
  return (
    <div>
      <MTextarea {...rest} value={value} defaultValue={defaultValue} maxLength={maxLength} autosize={autosize} minRows={minRows} maxRows={maxRows}
        size={size} radius={mr(radius)} description={hint} inputWrapperOrder={fieldOrder} dir="auto" onChange={e => onChange?.(e.currentTarget.value)} />
      {maxLength && showCount ? <div style={{ textAlign: 'end', fontSize: 12, marginTop: 4, color: len >= maxLength * 0.9 ? 'var(--status-closed)' : 'var(--text-secondary)' }} aria-live="polite">{len}/{maxLength}</div> : null}
    </div>
  );
}
