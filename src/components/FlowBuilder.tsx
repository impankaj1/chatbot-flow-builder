import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Background,
  Controls,
  type Edge,
  type Node,
  useReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import React, { useCallback, useState } from "react";

import { ReactFlow } from "@xyflow/react";
import NodesPanel from "./NodesPanel";
import SaveButton from "./SaveButton";
import SettingsPanel from "./SettingsPanel";
import TextNode from "./TextNode";

const nodeTypes = { textNode: TextNode };

const FlowBuilder: React.FC = () => {
  const { screenToFlowPosition } = useReactFlow();
  const initialNodes: Node[] = [];

  const initialEdges: Edge[] = [];

  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  //Update nodes and edges
  const onNodesChange = useCallback(
    (changes: any) =>
      setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    []
  );
  const onEdgesChange = useCallback(
    (changes: any) =>
      setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    []
  );

  //Connect new node to existing node
  const onConnect = useCallback(
    (params: any) =>
      setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    []
  );

  const onNodeClick = (_: React.MouseEvent, node: Node) =>
    setSelectedNode(node);

  const onPaneClick = () => setSelectedNode(null);

  //Detect the position of new node and create new node with that position
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData("application/reactflow");
      if (!type) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: Node = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: { label: "New Message" },
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [screenToFlowPosition, setNodes]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const handleSave = () => {
    const targetIds = edges.map((e) => e.target);
    const nodesWithoutTargets = nodes.filter((n) => !targetIds.includes(n.id));

    if (nodes.length > 1 && nodesWithoutTargets.length > 1) {
      alert("One or more nodes have empty target handles!");
      return;
    }

    alert("✅ Flow saved successfully!");
    setSelectedNode(null);
    console.log({ nodes, edges });
  };

  return (
    <div className="p-2">
      {/* Save Button */}
      <div className="flex justify-end px-4">
        <SaveButton handleSave={handleSave} />
      </div>
      <div className="flex h-screen relative">
        {/* Flow Canvas */}
        <div className="flex-1">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
          >
            <Background />
            <Controls />
          </ReactFlow>
        </div>
        {/* {Right Panel} */}
        <div className="w-1/4 border-l border-gray-400 p-3 overflow-y-auto">
          {!selectedNode ? (
            <NodesPanel setNodes={setNodes} />
          ) : (
            <SettingsPanel node={selectedNode} setNodes={setNodes} />
          )}
        </div>
      </div>
    </div>
  );
};

export default FlowBuilder;
