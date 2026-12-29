import { ActionIcon, Input, Tooltip } from '@mantine/core';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Bold, Italic, Underline, List, ListOrdered, Link2 } from 'lucide-react';
import { fieldOrder, type FieldBase } from '../fieldProps';
import { sanitizeRich, richToText } from './sanitize';
import s from './RichEditor.module.css';

export type RichTool = 'bold' | 'italic' | 'underline' | 'bulletList' | 'orderedList' | 'link';
export const RICH_TOOLS: RichTool[] = ['bold', 'italic', 'underline', 'bulletList', 'orderedList', 'link'];

const TOOL: Record<RichTool, { cmd: string; icon: typeof Bold; label: string }> = {
  bold: { cmd: 'bold', icon: Bold, label: 'Bold' },
  italic: { cmd: 'italic', icon: Italic, label: 'Italic' },
  underline: { cmd: 'underline', icon: Underline, label: 'Underline' },
  bulletList: { cmd: 'insertUnorderedList', icon: List, label: 'Bulleted list' },
  orderedList: { cmd: 'insertOrderedList', icon: ListOrdered, label: 'Numbered list' },
  link: { cmd: 'createLink', icon: Link2, label: 'Link' },
};

export interface RichEditorProps extends Omit<FieldBase, 'size'> {
  /** HTML. Only bold, italic, underline, lists, paragraphs and https links are kept. */
  value?: string;
  defaultValue?: string;
  onChange?: (html: string, text: string) => void;
  /** Which buttons show, in order */
  tools?: RichTool[];
  /** Where the buttons sit */
  toolbarPosition?: 'top' | 'bottom';
  /** Labels for the buttons, for other languages */
  toolLabels?: Partial<Record<RichTool, string>>;
  minHeight?: number;
  maxHeight?: number;
  /** Counted on the plain text */
  maxLength?: number;
  showCount?: boolean;
}

/** Text with simple formatting: bold, italic, lists and links. Use it for descriptions people read, like a job opening. */
export function RichEditor({ label, hint, error, required, disabled, readOnly, placeholder, radius = 'md', variant = 'default', id, value, defaultValue, onChange,
  tools = ['bold', 'italic', 'bulletList', 'orderedList'], toolbarPosition = 'top', toolLabels, minHeight = 140, maxHeight = 360, maxLength, showCount = !!maxLength }: RichEditorProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Record<string, boolean>>({});
  const [len, setLen] = useState(() => richToText(value ?? defaultValue ?? '').length);
  const inputId = id || 'rich-' + Math.random().toString(36).slice(2, 8);

  // write the HTML in only when it changes from outside, so the caret doesn't jump
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const next = sanitizeRich(value ?? defaultValue ?? '');
    if (value !== undefined ? sanitizeRich(el.innerHTML) !== next : !el.innerHTML) { el.innerHTML = next; setLen(richToText(next).length); }
  }, [value, defaultValue]);

  const refresh = useCallback(() => {
    if (typeof document === 'undefined') return;
    const st: Record<string, boolean> = {};
    tools.forEach(t => { try { st[t] = t !== 'link' && document.queryCommandState(TOOL[t].cmd); } catch { st[t] = false; } });
    setActive(st);
  }, [tools]);

  useEffect(() => { document.addEventListener('selectionchange', refresh); return () => document.removeEventListener('selectionchange', refresh); }, [refresh]);

  const emit = () => { const el = ref.current; if (!el) return; const html = sanitizeRich(el.innerHTML), text = richToText(html); setLen(text.length); onChange?.(html, text); };
  const run = (t: RichTool) => {
    const el = ref.current; if (!el || disabled || readOnly) return;
    el.focus();
    if (t === 'link') { const url = window.prompt('Link (https://…)'); if (!url || !/^https:\/\//i.test(url)) return; document.execCommand('createLink', false, url); }
    else document.execCommand(TOOL[t].cmd, false);
    emit(); refresh();
  };

  const bar = (
    <div className={s.bar} role="toolbar" aria-label="Formatting" aria-controls={inputId}>
      {tools.map(t => { const T = TOOL[t], Ico = T.icon, lab = toolLabels?.[t] || T.label; return (
        <Tooltip key={t} label={lab} withArrow openDelay={400}>
          <ActionIcon className={s.tool} variant={active[t] ? 'light' : 'subtle'} color={active[t] ? 'martly' : 'gray'} size="lg" radius="md" aria-label={lab} aria-pressed={!!active[t]} disabled={disabled || readOnly}
            onMouseDown={e => e.preventDefault()} onClick={() => run(t)}><Ico size={18} /></ActionIcon>
        </Tooltip>); })}
    </div>
  );

  return (
    <Input.Wrapper label={label} description={hint} error={error} required={required} inputWrapperOrder={fieldOrder} id={inputId}>
      <div className={s.box} data-bar={toolbarPosition} data-variant={variant} data-error={error ? '' : undefined} data-disabled={disabled ? '' : undefined}
        style={{ '--re-min': `${minHeight}px`, '--re-max': `${maxHeight}px`, '--re-radius': radius === 'full' ? '24px' : `var(--mantine-radius-${radius})` } as CSSProperties}>
        {toolbarPosition === 'top' && !readOnly ? bar : null}
        <div ref={ref} id={inputId} className={s.input} contentEditable={!disabled && !readOnly} suppressContentEditableWarning role="textbox" aria-multiline="true"
          aria-required={required || undefined} aria-invalid={!!error || undefined} aria-label={typeof label === 'string' ? label : undefined} dir="auto"
          data-placeholder={placeholder} onInput={emit} onBlur={emit} onKeyUp={refresh} onMouseUp={refresh} />
        {toolbarPosition === 'bottom' && !readOnly ? bar : null}
      </div>
      {maxLength && showCount ? <div className={s.count} data-over={len > maxLength ? '' : undefined} aria-live="polite">{len}/{maxLength}</div> : null}
    </Input.Wrapper>
  );
}

export interface RichTextProps {
  /** HTML from RichEditor */
  html: string;
  /** Show only this many lines */
  lines?: number;
}

/** Shows text written in RichEditor, safely. */
export function RichText({ html, lines }: RichTextProps) {
  return <div className={s.view} dir="auto" data-clamp={lines ? '' : undefined} style={lines ? { WebkitLineClamp: lines } : undefined} dangerouslySetInnerHTML={{ __html: sanitizeRich(html) }} />;
}

export { sanitizeRich, richToText };
