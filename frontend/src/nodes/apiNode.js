import React from 'react';
import BaseNode from './baseNode';

export const APINode = ({ id, data }) => {
  const nodeConfig = {
    ...data,
    title: 'API Request',
    icon: '🌐',
    backgroundColor: '#2d1e3a',
    accentColor: '#8b5cf6',
    hasTextField: true,
    textFieldLabel: 'Endpoint:',
    hasSelect: true,
    selectLabel: 'Method:',
    selectOptions: [
      { value: 'GET', label: 'GET' },
      { value: 'POST', label: 'POST' },
      { value: 'PUT', label: 'PUT' },
      { value: 'DELETE', label: 'DELETE' }
    ],
    inputs: [
      { id: 'url', color: '#8b5cf6' },
      { id: 'body', color: '#8b5cf6' }
    ],
    outputs: [{ id: 'response', color: '#8b5cf6' }],
  };

  return <BaseNode id={id} data={nodeConfig} type="api" />;
};