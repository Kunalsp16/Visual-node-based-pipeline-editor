// submit.js

import { useCallback, useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [isLoading, setIsLoading] = useState(false);
  const [lastResponse, setLastResponse] = useState(null);

  const handleSubmit = useCallback(async () => {
    if (isLoading) return;

    try {
      setIsLoading(true);

      // Prepare the pipeline data
      const pipeline = {
        nodes: nodes.map(node => ({
          id: node.id,
          type: node.type,
          position: node.position,
          data: node.data,
        })),
        edges: edges.map(edge => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
        })),
      };

      // Send to backend
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(pipeline),
      });

      if (!response.ok) {
        throw new Error(`Backend error: ${response.statusText}`);
      }

      const data = await response.json();
      setLastResponse(data);

      // Show user-friendly alert
      const message = `
Pipeline Analysis Results:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 Nodes: ${data.num_nodes}
🔗 Edges: ${data.num_edges}
${data.is_dag ? '✅ Valid DAG (No cycles detected)' : '⚠️ Contains cycles (Not a DAG)'}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      `.trim();

      alert(message);
    } catch (error) {
      console.error('Error submitting pipeline:', error);
      alert(`Error: ${error.message}\n\nMake sure the backend is running on http://localhost:8000`);
    } finally {
      setIsLoading(false);
    }
  }, [nodes, edges, isLoading]);

  return (
    <button
      className="btn btn-primary"
      onClick={handleSubmit}
      disabled={isLoading || nodes.length === 0}
      style={{
        opacity: nodes.length === 0 ? 0.6 : 1,
        cursor: nodes.length === 0 ? 'not-allowed' : 'pointer',
      }}
    >
      {isLoading ? 'Submitting...' : 'Submit Pipeline'}
    </button>
  );
};
