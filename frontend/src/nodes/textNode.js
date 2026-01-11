// frontend/src/nodes/textNode.js
import { Handle, Position } from 'reactflow';
import { useState, useEffect } from 'react';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '');
  const [variables, setVariables] = useState([]);

  // Extract variables from text (e.g., {{variableName}})
  useEffect(() => {
    const variablePattern = /\{\{\s*(\w+)\s*\}\}/g;
    const matches = [...text.matchAll(variablePattern)];
    const uniqueVars = [...new Set(matches.map(match => match[1]))];
    setVariables(uniqueVars);
  }, [text]);

  // Calculate dynamic dimensions
  const lines = text.split('\n').length;
  const longestLine = Math.max(...text.split('\n').map(line => line.length), 20);
  const dynamicWidth = Math.min(Math.max(200, longestLine * 8), 500);
  const dynamicHeight = Math.min(Math.max(80, lines * 24 + 60), 400);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setText(newText);
    if (data.onChange) {
      data.onChange('text', newText);
    }
  };

  return (
    <div
      style={{
        width: `${dynamicWidth}px`,
        height: `${dynamicHeight}px`,
        border: '1px solid #555',
        borderRadius: '8px',
        padding: '15px',
        background: '#1e2d3a',
        boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
        transition: 'all 0.2s ease',
      }}
    >
      {/* Title */}
      <div
        style={{
          fontSize: '14px',
          fontWeight: 'bold',
          marginBottom: '10px',
          color: '#fff',
          borderBottom: '2px solid #3b82f6',
          paddingBottom: '5px',
        }}
      >
        📝 Text
      </div>

      {/* Dynamic Variable Handles (Left Side) */}
      {variables.map((varName, idx) => (
        <Handle
          key={`var-${varName}`}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          style={{
            top: `${40 + idx * 25}px`,
            background: '#3b82f6',
          }}
          title={varName}
        />
      ))}

      {/* Text Input */}
      <textarea
        value={text}
        onChange={handleTextChange}
        placeholder="Enter text... Use {{variableName}} for variables"
        style={{
          width: '100%',
          height: `${dynamicHeight - 60}px`,
          padding: '8px',
          borderRadius: '4px',
          border: '1px solid #555',
          background: '#2a2a2a',
          color: '#fff',
          resize: 'none',
          fontSize: '13px',
          fontFamily: 'monospace',
        }}
      />

      {/* Output Handle (Right Side) */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          top: '50%',
          background: '#3b82f6',
        }}
      />

      {/* Variable Count Indicator */}
      {variables.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: '5px',
            right: '10px',
            fontSize: '10px',
            color: '#3b82f6',
            background: '#1e293b',
            padding: '2px 6px',
            borderRadius: '10px',
          }}
        >
          {variables.length} var{variables.length > 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
};