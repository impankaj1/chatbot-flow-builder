import React from "react";

interface SaveButtonProps {
  handleSave: () => void;
}

const SaveButton: React.FC<SaveButtonProps> = ({ handleSave }) => {
  return (
    <button
      onClick={handleSave}
      className="bg-green-500 text-white px-4 py-2 rounded"
    >
      💾 Save Flow
    </button>
  );
};

export default SaveButton;
