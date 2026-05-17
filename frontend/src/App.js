import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <AppHeader />
      <PipelineToolbar />
      <div className="pipeline-content">
        <div className="pipeline-ui-wrapper">
          <PipelineUI />
        </div>
      </div>
      <PipelineFooter />
    </div>
  );
}

const AppHeader = () => (
  <header className="app-header">
    <div>
      <h1 className="app-title">Pipeline Studio</h1>
      <p className="app-description">Create powerful workflows with a clean design and intuitive node-based building experience.</p>
    </div>
  </header>
);

const PipelineFooter = () => (
  <div className="pipeline-footer">
    <SubmitButton />
  </div>
);

export default App;
