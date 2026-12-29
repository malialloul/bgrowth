import { DataList } from '@mantine/core';
import type { ReactNode } from 'react';

export interface KeyValueProps {
  items: [ReactNode, ReactNode][];
  orientation?: 'horizontal' | 'vertical';
  withDivider?: boolean;
}

/** A label–value list (order details, opening hours, contact). */
export function KeyValue({ items, orientation = 'horizontal', withDivider = true }: KeyValueProps) {
  return (
    <DataList orientation={orientation} withDivider={withDivider} labelWidth="40%" size="sm">
      {items.map(([k, v], i) => (
        <DataList.Item key={i}>
          <DataList.ItemLabel c="var(--kv-key)">{k}</DataList.ItemLabel>
          <DataList.ItemValue fw={500}>{v}</DataList.ItemValue>
        </DataList.Item>
      ))}
    </DataList>
  );
}
