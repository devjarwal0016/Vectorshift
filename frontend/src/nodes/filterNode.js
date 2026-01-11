import React from 'react';
import BaseNode from './baseNode';

export const FilterNode = ({ id, data }) => {
  const nodeConfig = {
    ...data,
    title: 'Filter',
    icon: '🔍',
    backgroundColor: '#3a2d1e',
    accentColor: '#f59e0b',
    hasTextField: true,
    textFieldLabel: 'Condition:',
    inputs: [{ id: 'data', color: '#f59e0b' }],
    outputs: [
      { id: 'passed', color: '#4ade80' },
      { id: 'failed', color: '#ef4444' }
    ],
  };

  return <BaseNode id={id} data={nodeConfig} type="filter" />;
};