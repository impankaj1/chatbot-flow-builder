import type { Node } from "@xyflow/react";
import { MessageCircleMore } from "lucide-react";
import React from "react";

interface NodesPanelProps {
  setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
}

const NodesPanel: React.FC<NodesPanelProps> = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className=" ">
      <div
        className="flex flex-col border border-gray-400 cursor-grab px-10 py-4 gap-3 items-center text-white rounded"
        onDragStart={(event) => onDragStart(event, "textNode")}
        draggable
      >
        <MessageCircleMore className="text-blue-400" />
        <span className="text-blue-500">Message</span>
      </div>
    </div>
  );
};

export default NodesPanel;
