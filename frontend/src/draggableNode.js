// src/nodes/draggableNode.js

export const DraggableNode = ({ type, label }) => {
  // Map each node type to a bright, distinct color
  const backgroundColors = {
    customInput: '#10b981',  // green
    llm: '#8b5cf6',         // purple
    customOutput: '#ef4444', // red
    text: '#3b82f6',        // blue
    calculator: '#14b8a6',   // teal
    image: '#f59e0b',       // amber
    filter: '#ec4899',      // pink
    database: '#6366f1',    // indigo
    api: '#f97316',         // orange
  };

  const bgColor = backgroundColors[type] || '#475569'; // fallback gray

  const onDragStart = (event) => {
    const appData = { nodeType: type };
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      onDragStart={onDragStart}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      style={{
        cursor: 'grab',
        minWidth: '100px',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        borderRadius: '8px',
        backgroundColor: bgColor,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
      draggable
    >
      <span style={{
        color: '#ffffff',
        fontWeight: '600',
        fontSize: '14px',
        textShadow: '0 1px 2px rgba(0,0,0,0.5)',
      }}>
        {label}
      </span>
    </div>
  );
};