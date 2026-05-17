// transformNode.js

import { createNode } from './BaseNode';

export const TransformNode = createNode({
  title: 'Transform',
  icon: '✨',
  color: 'purple',
  handles: [
    { id: 'input', type: 'target', position: 'left' },
    { id: 'output', type: 'source', position: 'right' },
  ],
  fields: [
    {
      key: 'transformType',
      type: 'select',
      label: 'Type',
      defaultValue: 'uppercase',
      options: ['uppercase', 'lowercase', 'reverse', 'trim', 'json'],
    },
  ],
  width: 220,
  height: 110,
});
