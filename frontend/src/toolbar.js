// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
    return (
        <div className="pipeline-toolbar">
            <div className="toolbar-headline">
                <div className="toolbar-title">Node Library</div>
                <div className="toolbar-subtitle">Drag nodes into the canvas to build a clean pipeline.</div>
            </div>
            <div className="toolbar-content">
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='filter' label='Filter' />
                <DraggableNode type='join' label='Join' />
                <DraggableNode type='split' label='Split' />
                <DraggableNode type='transform' label='Transform' />
                <DraggableNode type='database' label='Database' />
            </div>
        </div>
    );
};
