import type { NodeProps } from "@xyflow/react";
import { Handle, Position } from "@xyflow/react";
import { MessageCircle } from "lucide-react";
import React from "react";

const TextNode: React.FC<NodeProps> = ({ data }) => {
  const message =
    (data as { message?: string; label?: string })?.message ||
    (data as { label?: string })?.label ||
    "Text Node";

  return (
    <div
      className="w-56 rounded-lg overflow-hidden shadow-sm"
      style={{ border: "2px solid #c7d2fe", background: "white" }}
    >
      <Handle
        type="target"
        position={Position.Left}
        id="left"
        style={{
          width: 12,
          height: 12,
          background: "#374151",
          borderRadius: 9999,
          left: -6,
        }}
      />

      {/* Header */}
      <div className="flex items-center justify-between px-3 py-1 bg-emerald-100">
        <div className="flex items-center gap-2 text-sm font-medium text-emerald-800">
          <MessageCircle size={12} />
          <span>{"Send Message"}</span>
        </div>

        {/* small status / options dot on the right of header */}
        <div className="h-4 w-4 rounded-full bg-emerald-400 ring-2 ring-white" />
      </div>

      {/* Body */}
      <div className="px-3 py-2 text-left text-sm text-gray-700 bg-white">
        {message}
      </div>

      {/* Right handle (source) */}
      <Handle
        type="source"
        position={Position.Right}
        id="right"
        style={{
          width: 12,
          height: 12,
          background: "#374151",
          borderRadius: 9999,
          right: -6,
        }}
      />
    </div>
  );
};

export default TextNode;
