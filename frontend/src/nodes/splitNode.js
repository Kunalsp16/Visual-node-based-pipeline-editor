// splitNode.js

import { createNode } from './BaseNode';
import { Position } from 'reactflow';

export const SplitNode = createNode({
  title: 'Split',
  icon: '⑂',
  color: 'red',
  handles: [
    { id: 'input', type: 'target', position: Position.Left },
    { id: 'output1', type: 'source', position: Position.Right, style: { top: '30%' } },
    { id: 'output2', type: 'source', position: Position.Right, style: { top: '70%' } },
  ],
  fields: [
    {
      key: 'splitMethod',
      type: 'select',
      label: 'Method',
      defaultValue: '50/50',
      options: ['50/50', 'custom', 'random'],
    },
  ],
  width: 220,
  height: 130,
});
