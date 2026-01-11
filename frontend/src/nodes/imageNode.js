import React from 'react';
import BaseNode from './baseNode';

export const ImageNode = ({ id, data }) => {
  const nodeConfig = {
    ...data,
    title: 'Image',
    icon: '🖼️',
    backgroundColor: '#3a1e2d',
    accentColor: '#ec4899',
    hasTextField: true,
    textFieldLabel: 'Image URL:',
    inputs: [{ id: 'url', color: '#ec4899' }],
    outputs: [{ id: 'image', color: '#ec4899' }],
  };

  return <BaseNode id={id} data={nodeConfig} type="image" />;
};