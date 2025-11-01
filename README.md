# Chatbot Flow Builder

A visual flow builder for creating chatbot conversations using React, TypeScript, and React Flow.

## Features

- **Drag & Drop Interface**: Drag message nodes from the panel and drop them on the canvas
- **Visual Node Editor**: Click on nodes to edit their content in the settings panel
- **Flow Validation**: Prevents saving flows with multiple unconnected starting points
- **Real-time Updates**: Live editing of node content with instant visual feedback

## Tech Stack

- React 19 + TypeScript
- @xyflow/react for flow visualization
- Tailwind CSS for styling
- Lucide React for icons
- Vite for development and building

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

1. **Add Nodes**: Drag the "Message" button from the right panel onto the canvas
2. **Edit Content**: Click on any node to edit its text in the settings panel
3. **Connect Nodes**: Drag from the right handle of one node to the left handle of another
4. **Save Flow**: Click the save button to validate and save your flow

## Project Structure

```
src/
├── components/
│   ├── FlowBuilder.tsx    # Main flow canvas component
│   ├── NodesPanel.tsx     # Draggable node panel
│   ├── SettingsPanel.tsx  # Node editing panel
│   ├── TextNode.tsx       # Custom message node
│   └── SaveButton.tsx     # Flow save functionality
└── App.tsx                # Root component with ReactFlowProvider
```
