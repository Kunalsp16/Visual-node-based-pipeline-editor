// inputNode.js

import { createNode } from './BaseNode';

export const InputNode = createNode({
  title: 'Input',
  icon: '📥',
  color: 'green',
  handles: [{ id: 'value', type: 'source' }],
  fields: [
    {
      key: 'inputName',
      type: 'text',
      label: 'Name',
      defaultValue: 'input_',
    },
    {
      key: 'inputType',
      type: 'select',
      label: 'Type',
      defaultValue: 'Text',
      options: ['Text', 'File'],
    },
  ],
  width: 220,
  height: 120,
});
