// frontend/src/submit.js
import { useStore } from './store';

export const SubmitButton = () => {
  const { nodes, edges } = useStore(state => ({
    nodes: state.nodes,
    edges: state.edges,
  }));

  const handleSubmit = async () => {
    try {
      // Send nodes and edges to backend
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Create user-friendly alert
      const message = `
Pipeline Analysis Results:
━━━━━━━━━━━━━━━━━━━━━━━━
📦 Number of Nodes: ${data.num_nodes}
🔗 Number of Edges: ${data.num_edges}
${data.is_dag ? '✅' : '❌'} Is Valid DAG: ${data.is_dag ? 'Yes' : 'No'}

${data.is_dag 
  ? '✨ Great! Your pipeline is valid and has no cycles.' 
  : '⚠️ Warning: Your pipeline contains cycles and is not a valid DAG.'}
      `.trim();

      alert(message);
    } catch (error) {
      console.error('Error submitting pipeline:', error);
      alert(`❌ Error: ${error.message}\n\nMake sure the backend server is running on http://localhost:8000`);
    }
  };

  return (
    <button
      onClick={handleSubmit}
      style={{
        padding: '10px 20px',
        fontSize: '14px',
        fontWeight: 'bold',
        color: '#fff',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
        transition: 'all 0.3s ease',
      }}
      onMouseOver={(e) => {
        e.target.style.transform = 'translateY(-2px)';
        e.target.style.boxShadow = '0 6px 8px rgba(0,0,0,0.4)';
      }}
      onMouseOut={(e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = '0 4px 6px rgba(0,0,0,0.3)';
      }}
    >
      🚀 Submit Pipeline
    </button>
  );
};
