import React from 'react';
import BaseNode from './baseNode';

export const CalculatorNode = ({ id, data }) => {
  const nodeConfig = {
    ...data,
    title: 'Calculator',
    icon: '🧮',
    backgroundColor: '#1e3a1e',
    accentColor: '#4ade80',
    hasSelect: true,
    selectLabel: 'Operation:',
    selectOptions: [
      { value: 'add', label: 'Add (+)' },
      { value: 'subtract', label: 'Subtract (-)' },
      { value: 'multiply', label: 'Multiply (×)' },
      { value: 'divide', label: 'Divide (÷)' }
    ],
    inputs: [
      { id: 'num1', color: '#4ade80' },
      { id: 'num2', color: '#4ade80' }
    ],
    outputs: [{ id: 'result', color: '#4ade80' }],
  };

  return <BaseNode id={id} data={nodeConfig} type="calculator" />;
};