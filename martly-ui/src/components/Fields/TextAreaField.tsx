import { Textarea, type TextareaProps } from '@mantine/core';
import { fieldClassNames, fieldClasses } from './fieldStyles';

export interface TextAreaFieldProps extends TextareaProps {
  hint?: React.ReactNode;
  showCount?: boolean;
}

/** Several lines of text. Grows with its content up to maxRows. */
export function TextAreaField({ hint, showCount = true, maxLength, value, defaultValue, minRows = 3, maxRows = 10, ...rest }: TextAreaFieldProps) {
  const len = String(value ?? defaultValue ?? '').length;
  return (
    <div>
      <Textarea dir="auto" {...rest} value={value} defaultValue={defaultValue} maxLength={maxLength} description={hint} autosize minRows={minRows} maxRows={maxRows}
        classNames={fieldClassNames} inputWrapperOrder={['label', 'description', 'input', 'error']} />
      {showCount && maxLength ? (
        <div style={{ textAlign: 'end', marginTop: 4 }}>
          <span className={fieldClasses.counter} data-near={len >= maxLength * 0.9 || undefined} aria-live="polite">{len}/{maxLength}</span>
        </div>
      ) : null}
    </div>
  );
}
