// llmNode.js

import { createNode } from './BaseNode';
import { Position } from 'reactflow';

export const LLMNode = createNode({
  title: 'LLM',
  icon: '🤖',
  color: 'purple',
  handles: [
    { id: 'system', type: 'target', position: Position.Left, style: { top: '33%' } },
    { id: 'prompt', type: 'target', position: Position.Left, style: { top: '66%' } },
    { id: 'response', type: 'source', position: Position.Right },
  ],
  content: ({ id }) => <span style={{ color: '#cbd5e1', fontSize: '11px' }}>OpenAI API</span>,
  width: 220,
  height: 130,
});
