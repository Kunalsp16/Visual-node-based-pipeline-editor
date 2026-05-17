// textNode.js - Enhanced Text Node with dynamic sizing and variable extraction

import { useState, useRef, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

const VARIABLE_PATTERN = /\{\{\s*(\w+)\s*\}\}/g;
const MIN_HEIGHT = 100;
const MAX_HEIGHT = 300;

/**
 * Extract variable names from text
 * Matches {{ variableName }} patterns with optional whitespace
 * Returns array of unique variable names
 */
const extractVariables = (text) => {
  const variables = new Set();
  let match;
  const regex = new RegExp(VARIABLE_PATTERN);

  while ((match = regex.exec(text)) !== null) {
    variables.add(match[1]);
  }

  return Array.from(variables);
};

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [nodeHeight, setNodeHeight] = useState(MIN_HEIGHT);
  const [variables, setVariables] = useState(() => extractVariables(data?.text || '{{input}}'));
  const [isHovered, setIsHovered] = useState(false);
  const textareaRef = useRef(null);
  const containerRef = useRef(null);

  const text = data?.text || '{{input}}';

  // Extract variables and update height when text changes
  useEffect(() => {
    const extractedVars = extractVariables(text);
    setVariables(extractedVars);

    // Calculate height based on text content
    const lines = text.split('\n').length;
    const charsPerLine = 30; // approximate characters per line
    const totalChars = text.length;
    const estimatedLines = Math.max(lines, Math.ceil(totalChars / charsPerLine));
    const newHeight = Math.min(
      Math.max(estimatedLines * 20 + 60, MIN_HEIGHT),
      MAX_HEIGHT
    );
    setNodeHeight(newHeight);
  }, [text]);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    updateNodeField(id, 'text', newText);
  };

  // Calculate handle positions based on number of variables
  const getHandlePosition = (index, total) => {
    if (total === 0) return '50%';
    if (total === 1) return '50%';
    return `${(index + 1) / (total + 1) * 100}%`;
  };

  const baseNodeStyle = {
    width: 220,
    height: nodeHeight,
    padding: '12px',
    borderRadius: '8px',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    border: '1px solid #3b82f6',
    backdropFilter: 'blur(10px)',
    display: 'flex',
    flexDirection: 'column',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'pointer',
    boxShadow: isHovered
      ? '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 0 20px rgba(59, 130, 246, 0.4)'
      : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  };

  const titleStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginBottom: '8px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#f1f5f9',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  };

  const textareaStyle = {
    flex: 1,
    padding: '6px',
    fontSize: '11px',
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    border: '1px solid rgba(59, 130, 246, 0.6)',
    borderRadius: '4px',
    color: '#f1f5f9',
    fontFamily: 'inherit',
    resize: 'none',
    overflow: 'hidden',
    minHeight: '30px',
    height: `${nodeHeight - 80}px`, // Adjust for padding and title
    lineHeight: '1.4',
  };

  const variablesLabelStyle = {
    fontSize: '9px',
    color: '#a0aec0',
    marginTop: '4px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  };

  return (
    <div
      ref={containerRef}
      style={baseNodeStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="text-node-container"
    >
      {/* Title Section */}
      <div style={titleStyle}>
        <span>📝</span>
        <span>Text</span>
      </div>

      {/* Variable Input Handles (Left side) */}
      {variables.map((variable, index) => (
        <Handle
          key={`input-${variable}`}
          type="target"
          position={Position.Left}
          id={`${id}-${variable}`}
          style={{ top: getHandlePosition(index, variables.length) }}
          className="text-node-handle"
        />
      ))}

      {/* Textarea Content */}
      <textarea
        ref={textareaRef}
        value={text}
        onChange={handleTextChange}
        style={textareaStyle}
        onFocus={(e) => {
          e.target.style.borderColor = '#3b82f6';
          e.target.style.outline = 'none';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = 'rgba(59, 130, 246, 0.6)';
        }}
      />

      {/* Variables Display */}
      {variables.length > 0 && (
        <div style={variablesLabelStyle}>
          Variables: {variables.join(', ')}
        </div>
      )}

      {/* Output Handle (Right side) */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        className="text-node-handle"
      />
    </div>
  );
};
