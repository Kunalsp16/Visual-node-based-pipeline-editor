// databaseNode.js

import { createNode } from './BaseNode';
import { Position } from 'reactflow';

export const DatabaseNode = createNode({
  title: 'Database',
  icon: '🗄️',
  color: 'orange',
  handles: [
    { id: 'query', type: 'target', position: Position.Left, style: { top: '40%' } },
    { id: 'result', type: 'source', position: Position.Right, style: { top: '40%' } },
  ],
  fields: [
    {
      key: 'dbType',
      type: 'select',
      label: 'DB Type',
      defaultValue: 'PostgreSQL',
      options: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
    },
    {
      key: 'connectionString',
      type: 'text',
      label: 'Connection',
      defaultValue: 'localhost:5432',
    },
  ],
  width: 240,
  height: 140,
});
