// frontend/src/toolbar.js
import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div style={{ 
      padding: '15px', 
      background: '#1e293b', 
      borderBottom: '1px solid #334155',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '10px',
      alignItems: 'center',
    }}>
      <div style={{ 
        fontSize: '16px', 
        fontWeight: 'bold', 
        color: '#fff',
        marginRight: '20px',
      }}>
        🔧 Node Palette
      </div>
      
      {/* Original 4 Nodes */}
      <DraggableNode type='customInput' label='Input' />
      <DraggableNode type='llm' label='LLM' />
      <DraggableNode type='customOutput' label='Output' />
      <DraggableNode type='text' label='Text' />
      
      {/* Separator */}
      <div style={{
        width: '2px',
        height: '30px',
        background: '#475569',
        margin: '0 10px',
      }}></div>
      
      {/* NEW 5 Nodes - ADD THESE LINES */}
      <DraggableNode type='calculator' label='Calculator' />
      <DraggableNode type='image' label='Image' />
      <DraggableNode type='filter' label='Filter' />
      <DraggableNode type='database' label='Database' />
      <DraggableNode type='api' label='API' />
    </div>
  );
};