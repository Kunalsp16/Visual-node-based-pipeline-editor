// outputNode.js

import { createNode } from './BaseNode';

export const OutputNode = createNode({
  title: 'Output',
  icon: '📤',
  color: 'orange',
  handles: [{ id: 'value', type: 'target' }],
  fields: [
    {
      key: 'outputName',
      type: 'text',
      label: 'Name',
      defaultValue: 'output_',
    },
    {
      key: 'outputType',
      type: 'select',
      label: 'Type',
      defaultValue: 'Text',
      options: ['Text', 'Image'],
    },
  ],
  width: 220,
  height: 120,
});
