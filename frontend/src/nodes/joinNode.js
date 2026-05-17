// joinNode.js

import { createNode } from './BaseNode';
import { Position } from 'reactflow';

export const JoinNode = createNode({
  title: 'Join',
  icon: '🔗',
  color: 'purple',
  handles: [
    { id: 'input1', type: 'target', position: Position.Left, style: { top: '30%' } },
    { id: 'input2', type: 'target', position: Position.Left, style: { top: '70%' } },
    { id: 'output', type: 'source', position: Position.Right },
  ],
  fields: [
    {
      key: 'joinType',
      type: 'select',
      label: 'Type',
      defaultValue: 'concat',
      options: ['concat', 'merge', 'zip'],
    },
  ],
  width: 220,
  height: 130,
});
