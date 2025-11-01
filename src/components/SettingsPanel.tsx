import type { Node } from "@xyflow/react";
import React, { useState, useEffect } from "react";

interface SettingsPanelProps {
  node: Node;
  setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ node, setNodes }) => {
  
  const [inputValue, setInputValue] = useState((node.data as { label: string })?.label || "");

  useEffect(() => {
    setInputValue((node.data as { label: string })?.label || "");
  }, [node]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setNodes((nds) =>
      nds.map((n) => (n.id === node.id ? { ...n, data: { label: value } } : n))
    );
  };

  return (
    <div>
      <h2 className="font-bold mb-2">Settings Panel</h2>
      <label className="block mb-1">Edit Text:</label>
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        className="border p-1 w-full"
      />
    </div>
  );
};

export default SettingsPanel;
