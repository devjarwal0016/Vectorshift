// frontend/src/nodes/llmNode.js
import BaseNode from './baseNode';

export const LLMNode = ({ id, data }) => {
  const nodeConfig = {
    ...data,
    title: 'LLM',
    icon: '🤖',
    backgroundColor: '#2d1e3a',
    accentColor: '#a855f7',
    hasTextarea: false,
    textareaLabel: 'System Prompt:',
    inputs: [
      { id: 'system', color: '#a855f7' },
      { id: 'prompt', color: '#a855f7' }
    ],
    outputs: [
      { id: 'response', color: '#a855f7' }
    ],
  };

  return <BaseNode id={id} data={nodeConfig} type="llm" />;
};