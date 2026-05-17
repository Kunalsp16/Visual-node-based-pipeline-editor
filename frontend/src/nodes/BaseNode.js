// BaseNode.js - Factory for creating nodes with consistent structure

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import './BaseNode.css';

/**
 * Creates a node component based on configuration
 * @param {Object} config - Node configuration
 * @param {string} config.title - Node title
 * @param {Object[]} config.handles - Handle configurations
 * @param {Object[]} config.fields - Field configurations for editable content
 * @param {number} config.width - Node width (default: 200)
 * @param {number} config.height - Node height (default: 80)
 * @param {React.ReactNode} config.content - Custom content render function
 * @param {Object} config.styles - Custom inline styles
 * @param {string} config.color - Theme color ('blue', 'green', 'purple', 'orange', 'red')
 * @param {string} config.icon - Icon/emoji for node
 */
export const createNode = (config) => {
  const {
    title,
    handles = [],
    fields = [],
    width = 200,
    height = 80,
    content,
    styles = {},
    color = 'blue',
    icon = '⚙️',
  } = config;

  return ({ id, data }) => {
    const [isHovered, setIsHovered] = useState(false);

    // Initialize state for all fields
    const initialState = {};
    fields.forEach((field) => {
      initialState[field.key] = data?.[field.key] ?? field.defaultValue;
    });

    const [fieldValues, setFieldValues] = useState(initialState);

    // Create change handler for a field
    const createFieldChangeHandler = (fieldKey) => (e) => {
      setFieldValues((prev) => ({
        ...prev,
        [fieldKey]: e.target.value,
      }));
    };

    // Color theme mapping
    const colorThemes = {
      blue: {
        border: '1px solid #3b82f6',
        bg: 'rgba(59, 130, 246, 0.1)',
        icon: '🔵',
        accent: '#3b82f6',
      },
      green: {
        border: '1px solid #10b981',
        bg: 'rgba(16, 185, 129, 0.1)',
        icon: '🟢',
        accent: '#10b981',
      },
      purple: {
        border: '1px solid #8b5cf6',
        bg: 'rgba(139, 92, 246, 0.1)',
        icon: '🟣',
        accent: '#8b5cf6',
      },
      orange: {
        border: '1px solid #f59e0b',
        bg: 'rgba(245, 158, 11, 0.1)',
        icon: '🟠',
        accent: '#f59e0b',
      },
      red: {
        border: '1px solid #ef4444',
        bg: 'rgba(239, 68, 68, 0.1)',
        icon: '🔴',
        accent: '#ef4444',
      },
    };

    const theme = colorThemes[color] || colorThemes.blue;

    // Container styles
    const containerStyle = {
      width,
      height,
      border: theme.border,
      padding: '12px',
      borderRadius: '8px',
      backgroundColor: theme.bg,
      backdropFilter: 'blur(10px)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      cursor: 'pointer',
      boxShadow: isHovered
        ? `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 0 20px ${theme.accent}40`
        : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      ...styles,
    };

    return (
      <div
        style={containerStyle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="node-container"
      >
        {/* Target Handles (Left side) */}
        {handles
          .filter((h) => h.type === 'target')
          .map((handle) => (
            <Handle
              key={handle.id}
              type="target"
              position={handle.position || Position.Left}
              id={`${id}-${handle.id}`}
              style={handle.style}
              className="node-handle"
            />
          ))}

        {/* Title Section */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          marginBottom: '8px',
          fontSize: '12px',
          fontWeight: '600',
          color: '#f1f5f9',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}>
          <span>{icon}</span>
          <span>{title}</span>
        </div>

        {/* Custom Content or Fields */}
        <div style={{ flex: 1, fontSize: '11px', overflow: 'hidden' }}>
          {content ? (
            content({ id, data, fieldValues })
          ) : (
            <div className="node-fields">
              {fields.map((field) => (
                <div key={field.key} style={{ marginBottom: '6px' }}>
                  {field.type === 'text' && (
                    <label style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '2px',
                      color: '#cbd5e1',
                    }}>
                      <span style={{ fontSize: '10px', fontWeight: '500' }}>{field.label}:</span>
                      <input
                        type="text"
                        value={fieldValues[field.key]}
                        onChange={createFieldChangeHandler(field.key)}
                        style={{
                          padding: '4px 6px',
                          fontSize: '11px',
                          backgroundColor: 'rgba(15, 23, 42, 0.8)',
                          border: `1px solid ${theme.accent}60`,
                          borderRadius: '4px',
                          color: '#f1f5f9',
                          transition: 'border-color 0.2s',
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = theme.accent;
                          e.target.style.outline = 'none';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = `${theme.accent}60`;
                        }}
                      />
                    </label>
                  )}
                  {field.type === 'select' && (
                    <label style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '2px',
                      color: '#cbd5e1',
                    }}>
                      <span style={{ fontSize: '10px', fontWeight: '500' }}>{field.label}:</span>
                      <select
                        value={fieldValues[field.key]}
                        onChange={createFieldChangeHandler(field.key)}
                        style={{
                          padding: '4px 6px',
                          fontSize: '11px',
                          backgroundColor: 'rgba(15, 23, 42, 0.8)',
                          border: `1px solid ${theme.accent}60`,
                          borderRadius: '4px',
                          color: '#f1f5f9',
                          cursor: 'pointer',
                          transition: 'border-color 0.2s',
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = theme.accent;
                          e.target.style.outline = 'none';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = `${theme.accent}60`;
                        }}
                      >
                        {field.options.map((opt) => (
                          <option key={opt} value={opt} style={{
                            backgroundColor: '#1e293b',
                            color: '#f1f5f9',
                          }}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                  {field.type === 'textarea' && (
                    <label style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '2px',
                      color: '#cbd5e1',
                    }}>
                      <span style={{ fontSize: '10px', fontWeight: '500' }}>{field.label}:</span>
                      <textarea
                        value={fieldValues[field.key]}
                        onChange={createFieldChangeHandler(field.key)}
                        style={{
                          padding: '4px 6px',
                          fontSize: '11px',
                          backgroundColor: 'rgba(15, 23, 42, 0.8)',
                          border: `1px solid ${theme.accent}60`,
                          borderRadius: '4px',
                          color: '#f1f5f9',
                          minHeight: '30px',
                          resize: 'none',
                          transition: 'border-color 0.2s',
                          fontFamily: 'inherit',
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = theme.accent;
                          e.target.style.outline = 'none';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = `${theme.accent}60`;
                        }}
                      />
                    </label>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Source Handles (Right side) */}
        {handles
          .filter((h) => h.type === 'source')
          .map((handle) => (
            <Handle
              key={handle.id}
              type="source"
              position={handle.position || Position.Right}
              id={`${id}-${handle.id}`}
              style={handle.style}
              className="node-handle"
            />
          ))}
      </div>
    );
  };
};
