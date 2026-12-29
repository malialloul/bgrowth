import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ColorChoice } from './ColorChoice';

const meta = {
  title: 'Choice/ColorChoice',
  component: ColorChoice,
  args: {
    label: 'Colour',
    value: null,
    onChange: () => {},
    colors: [
      { value: 'navy', name: 'Navy', hex: '#1f2a44' }, { value: 'sand', name: 'Sand', hex: '#d8c3a5' },
      { value: 'white', name: 'White', hex: '#ffffff' }, { value: 'olive', name: 'Olive', hex: '#6b7041', soldOut: true },
    ],
  },
  render: function Render(args) {
    const [v, setV] = useState<string | null>('navy');
    return <ColorChoice {...args} value={v} onChange={setV} />;
  },
} satisfies Meta<typeof ColorChoice>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};
