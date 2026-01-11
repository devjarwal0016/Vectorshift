import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

const BaseNode = ({ id, data, type }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleChange = (field, value) => {
    updateNodeField(id, field, value);
  };

  return (
    <div
      style={{
        border: '1px solid #555',
        borderRadius: '8px',
        padding: '15px',
        background: data.backgroundColor || '#1e1e1e',
        minWidth: data.minWidth || '200px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
      }}
    >
      {/* Node Title */}
      <div
        style={{
          fontSize: '14px',
          fontWeight: 'bold',
          marginBottom: '10px',
          color: data.titleColor || '#fff',
          borderBottom: `2px solid ${data.accentColor || '#4a9eff'}`,
          paddingBottom: '5px',
        }}
      >
        {data.icon && <span style={{ marginRight: '8px' }}>{data.icon}</span>}
        {data.title || type}
      </div>

      {/* Input Handles (Left Side) */}
      {data.inputs?.map((input, idx) => (
        <Handle
          key={`input-${idx}`}
          type="target"
          position={Position.Left}
          id={input.id || `${id}-input-${idx}`}
          style={{
            top: `${30 + idx * 25}px`,
            background: input.color || '#555',
          }}
        />
      ))}

      {/* Node Content */}
      <div style={{ margin: '10px 0' }}>
        {/* Text Input Field */}
        {data.hasTextField && (
          <label style={{ display: 'block', marginBottom: '5px', color: '#ccc', fontSize: '12px' }}>
            {data.textFieldLabel || 'Text:'}
            <input
              type="text"
              value={data.text || ''}
              onChange={(e) => handleChange('text', e.target.value)}
              style={{
                width: '100%',
                padding: '5px',
                marginTop: '3px',
                borderRadius: '4px',
                border: '1px solid #555',
                background: '#2a2a2a',
                color: '#fff',
              }}
            />
          </label>
        )}

        {/* Textarea Field */}
        {data.hasTextarea && (
          <label style={{ display: 'block', marginBottom: '5px', color: '#ccc', fontSize: '12px' }}>
            {data.textareaLabel || 'Content:'}
            <textarea
              value={data.content || ''}
              onChange={(e) => handleChange('content', e.target.value)}
              rows={data.textareaRows || 3}
              style={{
                width: '100%',
                padding: '5px',
                marginTop: '3px',
                borderRadius: '4px',
                border: '1px solid #555',
                background: '#2a2a2a',
                color: '#fff',
                resize: 'vertical',
              }}
            />
          </label>
        )}

        {/* Select Dropdown */}
        {data.hasSelect && (
          <label style={{ display: 'block', marginBottom: '5px', color: '#ccc', fontSize: '12px' }}>
            {data.selectLabel || 'Type:'}
            <select
              value={data.selectValue || ''}
              onChange={(e) => handleChange('selectValue', e.target.value)}
              style={{
                width: '100%',
                padding: '5px',
                marginTop: '3px',
                borderRadius: '4px',
                border: '1px solid #555',
                background: '#2a2a2a',
                color: '#fff',
              }}
            >
              {data.selectOptions?.map((option, idx) => (
                <option key={idx} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        )}

        {/* Custom Content */}
        {data.customContent && <div>{data.customContent}</div>}
      </div>

      {/* Output Handles (Right Side) */}
      {data.outputs?.map((output, idx) => (
        <Handle
          key={`output-${idx}`}
          type="source"
          position={Position.Right}
          id={output.id || `${id}-output-${idx}`}
          style={{
            top: `${30 + idx * 25}px`,
            background: output.color || '#555',
          }}
        />
      ))}
    </div>
  );
};

export default BaseNode;