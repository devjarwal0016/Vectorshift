// frontend/src/nodes/inputNode.js
import BaseNode from './baseNode';

export const InputNode = ({ id, data }) => {
  const nodeConfig = {
    ...data,
    title: 'Input',
    icon: '📥',
    backgroundColor: '#1e3a5f',
    accentColor: '#4a9eff',
    hasTextField: true,
    textFieldLabel: 'Name:',
    inputs: [], // No inputs for input node
    outputs: [
      { id: 'value', color: '#4a9eff' }
    ],
  };

  return <BaseNode id={id} data={nodeConfig} type="input" />;
};