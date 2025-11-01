import React from "react";
import { ReactFlowProvider } from "@xyflow/react";
import FlowBuilder from "./components/FlowBuilder";
import "@xyflow/react/dist/style.css";

const App: React.FC = () => (
  <ReactFlowProvider>
    <FlowBuilder />
  </ReactFlowProvider>
);

export default App;
