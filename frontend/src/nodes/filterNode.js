// filterNode.js

import { createNode } from './BaseNode';

export const FilterNode = createNode({
  title: 'Filter',
  icon: '🔍',
  color: 'blue',
  handles: [
    { id: 'input', type: 'target', position: 'left' },
    { id: 'output', type: 'source', position: 'right' },
  ],
  fields: [
    {
      key: 'condition',
      type: 'text',
      label: 'Condition',
      defaultValue: 'value > 0',
    },
  ],
  width: 220,
  height: 110,
});
