import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Stack } from '@mantine/core';
import { RichEditor, RichText, RICH_TOOLS } from './RichEditor';

const sample = '<p>Join the team behind the counter.</p><ul><li>Make coffee and serve tables</li><li>Weekends included</li></ul><p><i>Experience is a plus, not a must.</i></p>';

const meta: Meta<typeof RichEditor> = {
  title: 'UI/RichEditor',
  component: RichEditor,
  parameters: { docs: { description: { component: 'Text with simple formatting (bold, italic, underline, lists, https links). Pasted text is cleaned, so only safe formatting stays. Show the result with RichText.' } } },
  argTypes: {
    tools: { control: 'check', options: RICH_TOOLS },
    toolbarPosition: { control: 'inline-radio', options: ['top', 'bottom'] },
    variant: { control: 'inline-radio', options: ['default', 'filled'] },
    radius: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
  },
  args: { label: 'Description', hint: 'What the job is, what you offer, who you’re looking for.', placeholder: 'Write the details here…', required: true, tools: ['bold', 'italic', 'bulletList', 'orderedList'], toolbarPosition: 'top', variant: 'default', radius: 'md', minHeight: 140, maxLength: 1000 },
};
export default meta;
type S = StoryObj<typeof RichEditor>;

export const Playground: S = {
  render: args => { const [v, setV] = useState(sample); return <Stack><RichEditor {...args} value={v} onChange={h => setV(h)} /><div><b>Shown as:</b><RichText html={v} /></div></Stack>; },
};
export const AllTools: S = { args: { tools: RICH_TOOLS, defaultValue: sample } };
export const ToolbarAtBottom: S = { args: { toolbarPosition: 'bottom', variant: 'filled', defaultValue: '' } };
export const WithError: S = { args: { error: 'Write a short description, at least 10 characters.', defaultValue: 'Hi' } };
export const Disabled: S = { args: { disabled: true, defaultValue: sample } };
export const Arabic: S = { args: { label: 'الوصف', hint: 'ما هي الوظيفة، ماذا تقدّم، ومن تبحث عنه.', placeholder: 'اكتب التفاصيل هنا…', toolLabels: { bold: 'عريض', italic: 'مائل', bulletList: 'قائمة نقطية', orderedList: 'قائمة مرقّمة' }, defaultValue: '<p>انضم إلى فريق الساحة.</p><ol><li>تحضير القهوة</li><li>خدمة الطاولات</li></ol>' } };
export const Display: StoryObj<typeof RichText> = { render: () => <Stack><RichText html={sample} /><b>Clamped to 2 lines</b><RichText html={sample} lines={2} /></Stack> };
