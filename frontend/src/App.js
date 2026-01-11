import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      background: '#0f172a',
    }}>
      {/* Toolbar at top */}
      <PipelineToolbar />
      
      {/* Main canvas area */}
      <div style={{ flex: 1, position: 'relative' }}>
        <PipelineUI />
        
        {/* Submit button floating at bottom-right */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          zIndex: 1000,
        }}>
          <SubmitButton />
        </div>
      </div>
    </div>
  );
}

export default App;