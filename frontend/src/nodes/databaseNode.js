import React from 'react';
import BaseNode from './baseNode';

export const DatabaseNode = ({ id, data }) => {
  const nodeConfig = {
    ...data,
    title: 'Database',
    icon: '💾',
    backgroundColor: '#1e2d3a',
    accentColor: '#06b6d4',
    hasSelect: true,
    selectLabel: 'Action:',
    selectOptions: [
      { value: 'read', label: 'Read' },
      { value: 'write', label: 'Write' },
      { value: 'update', label: 'Update' },
      { value: 'delete', label: 'Delete' }
    ],
    inputs: [
      { id: 'query', color: '#06b6d4' },
      { id: 'data', color: '#06b6d4' }
    ],
    outputs: [{ id: 'result', color: '#06b6d4' }],
  };

  return <BaseNode id={id} data={nodeConfig} type="database" />;
};