from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from collections import defaultdict, deque

app = FastAPI()

# Enable CORS to allow frontend to make requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define request/response models
class Node(BaseModel):
    id: str
    type: str
    position: Dict[str, float]
    data: Dict[str, Any]

class Edge(BaseModel):
    id: str
    source: str
    target: str

class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool

def is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    """
    Check if the pipeline forms a Directed Acyclic Graph (DAG).

    Returns:
        bool: True if the graph is a DAG, False if it contains cycles
    """
    if not edges:
        # No edges means it's a DAG
        return True

    # Build adjacency list
    adj_list = defaultdict(list)
    node_ids = {node.id for node in nodes}

    for edge in edges:
        # Only add edges where both nodes exist
        if edge.source in node_ids and edge.target in node_ids:
            adj_list[edge.source].append(edge.target)

    # Track states: 0 = unvisited, 1 = visiting, 2 = visited
    state = {}

    def has_cycle(node_id):
        """DFS to detect cycles"""
        state[node_id] = 1  # Mark as visiting

        for neighbor in adj_list[node_id]:
            if neighbor not in state:
                # Unvisited neighbor, explore it
                if has_cycle(neighbor):
                    return True
            elif state[neighbor] == 1:
                # Back edge found - cycle detected
                return True

        state[node_id] = 2  # Mark as visited
        return False

    # Check for cycles starting from all nodes
    for node in nodes:
        if node.id not in state:
            if has_cycle(node.id):
                return False

    return True

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse', response_model=PipelineResponse)
def parse_pipeline(pipeline: Pipeline):
    """
    Parse a pipeline and return statistics.

    Calculates:
    - Number of nodes in the pipeline
    - Number of edges in the pipeline
    - Whether the pipeline forms a DAG

    Args:
        pipeline: Pipeline object containing nodes and edges

    Returns:
        PipelineResponse: Object with num_nodes, num_edges, is_dag
    """
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    dag = is_dag(pipeline.nodes, pipeline.edges)

    return PipelineResponse(
        num_nodes=num_nodes,
        num_edges=num_edges,
        is_dag=dag
    )

