import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '@mantine/core';
import { Card } from '../Card/Card';
import { KeyValue } from './KeyValue';
import { PriceTag } from './PriceTag';

const meta = {
  title: 'Display/PriceTag',
  component: PriceTag,
  args: { usd: 6, was: 6.5, show: 'usd', rate: 89500, size: 'md' },
  argTypes: { show: { control: 'inline-radio', options: ['usd', 'lbp', 'both'] }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof PriceTag>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};

export const KeyValueList: StoryObj<typeof KeyValue> = {
  name: 'KeyValue',
  render: () => (
    <Card title="Order #1042" style={{ maxWidth: 440 }}>
      <Stack>
        <KeyValue items={[['Status', 'Accepted'], ['Delivery', 'Saksakiyeh, near the square'], ['Phone', <bdi dir="ltr">+961 70 100 200</bdi>], ['Total', <PriceTag usd={12} size="sm" />]]} />
      </Stack>
    </Card>
  ),
};
