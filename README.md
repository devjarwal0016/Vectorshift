# 🔄 Visual Pipeline Builder

A modern, interactive drag-and-drop interface for creating and validating data processing pipelines. Built with React and FastAPI, this tool allows users to visually design workflows by connecting different types of processing nodes.

## ✨ Features

### 🎨 **Visual Node Editor**
- **9 Node Types**: Input, Output, LLM, Text, Calculator, Image, Filter, Database, API
- **Drag-and-Drop Interface**: Intuitive visual workflow creation
- **Live Connections**: Animated edges showing data flow between nodes
- **Color-Coded Nodes**: Semantic colors for easy identification

### 🧠 **Smart Text Processing**
- **Auto-Resizing Nodes**: Dynamically adjust based on content
- **Variable Detection**: Automatically creates input handles for `{{variables}}`
- **Real-time Updates**: Instant visual feedback as you type

### ✅ **Pipeline Validation**
- **DAG Detection**: Validates pipeline structure using graph algorithms
- **Cycle Detection**: Prevents infinite loops in workflows
- **Node/Edge Counting**: Displays pipeline statistics

### 🎯 **Modern UI/UX**
- **Dark Theme**: Easy on the eyes, professional appearance
- **Responsive Design**: Works on desktop and tablet
- **Smooth Animations**: Polished micro-interactions
- **Accessible**: WCAG AA compliant

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **React Flow** - Node-based interface library
- **Zustand** - Lightweight state management
- **CSS3** - Modern styling with gradients, shadows, transitions

### Backend
- **Python 3.8+** - Programming language
- **FastAPI** - High-performance web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation

### Deployment
- **Vercel** - Frontend hosting
- **Render** - Backend hosting

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm
- Python 3.8+
- Git

### Installation

#### 1. Clone the repository

```bash
git clone https://github.com/yourusername/visual-pipeline-builder.git
cd visual-pipeline-builder
```

#### 2. Setup Backend

```bash
cd backend
pip install fastapi uvicorn
uvicorn main:app --reload
```

The backend will start at `http://localhost:8000`

#### 3. Setup Frontend

```bash
cd frontend
npm install
npm start
```

The frontend will open at `http://localhost:3000`

### Quick Start

1. Open your browser to `http://localhost:3000`
2. Drag nodes from the toolbar to the canvas
3. Connect nodes by dragging from output handles (right) to input handles (left)
4. Click "Submit Pipeline" to validate your workflow

## 📁 Project Structure

```
visual-pipeline-builder/
├── frontend/
│   ├── public/
│   └── src/
│       ├── nodes/
│       │   ├── baseNode.js          # Reusable node component
│       │   ├── inputNode.js         # Input node
│       │   ├── outputNode.js        # Output node
│       │   ├── llmNode.js           # LLM processing node
│       │   ├── textNode.js          # Text node with variable detection
│       │   ├── calculatorNode.js    # Math operations node
│       │   ├── imageNode.js         # Image processing node
│       │   ├── filterNode.js        # Conditional routing node
│       │   ├── databaseNode.js      # Database operations node
│       │   └── apiNode.js           # API request node
│       ├── App.js                   # Main application component
│       ├── ui.js                    # React Flow canvas
│       ├── toolbar.js               # Node palette
│       ├── submit.js                # Submit button & API integration
│       ├── store.js                 # Zustand state management
│       ├── draggableNode.js         # Draggable node component
│       └── index.css                # Global styles
├── backend/
│   └── main.py                      # FastAPI server with DAG validation
├── README.md
└── package.json
```

## 📖 Usage Guide

### Creating a Pipeline

1. **Add Nodes**: Drag nodes from the toolbar to the canvas
2. **Connect Nodes**: Click and drag from an output handle (right side) to an input handle (left side)
3. **Configure Nodes**: Click on nodes to edit their properties
4. **Validate**: Click "Submit Pipeline" to check if it's a valid DAG

### Node Types Explained

#### 📥 **Input Node**
- **Purpose**: Starting point for data
- **Outputs**: 1 (data source)
- **Use Case**: User input, file upload, API data source

#### 📤 **Output Node**
- **Purpose**: Final destination for processed data
- **Inputs**: 1 (receives final result)
- **Use Case**: Save to database, display to user, export file

#### 🤖 **LLM Node**
- **Purpose**: AI processing using language models
- **Inputs**: System prompt, user prompt
- **Outputs**: AI-generated response
- **Use Case**: Text generation, summarization, translation

#### 📝 **Text Node**
- **Purpose**: Text processing with variable substitution
- **Features**: Auto-resizing, `{{variable}}` detection
- **Inputs**: Dynamic based on detected variables
- **Outputs**: Processed text
- **Use Case**: Email templates, dynamic content generation

#### 🧮 **Calculator Node**
- **Purpose**: Mathematical operations
- **Inputs**: num1, num2
- **Outputs**: Calculation result
- **Operations**: Add, Subtract, Multiply, Divide
- **Use Case**: Price calculations, score computation

#### 🖼️ **Image Node**
- **Purpose**: Image processing
- **Inputs**: Image URL or data
- **Outputs**: Processed image
- **Use Case**: Resize, filter, thumbnail generation

#### 🔍 **Filter Node**
- **Purpose**: Conditional routing
- **Inputs**: Data to filter
- **Outputs**: 2 (passed, failed)
- **Use Case**: Quality control, age verification, spam detection

#### 💾 **Database Node**
- **Purpose**: Database operations
- **Inputs**: Query, data
- **Outputs**: Query results
- **Operations**: Read, Write, Update, Delete
- **Use Case**: CRUD operations, data persistence

#### 🌐 **API Node**
- **Purpose**: HTTP requests to external services
- **Inputs**: URL, request body
- **Outputs**: API response
- **Methods**: GET, POST, PUT, DELETE
- **Use Case**: Weather data, payment processing, webhooks

### Variable Detection (Text Node)

The Text node supports dynamic variable detection:

```
Input: "Hello {{name}}, you are {{age}} years old"
Result: Creates 2 input handles - one for "name", one for "age"
```

**Variable Syntax:**
- Use double curly brackets: `{{variableName}}`
- Variable names must be valid JavaScript identifiers
- Whitespace is tolerated: `{{ name }}` works
- Duplicates are ignored (only one handle per unique variable)

## 🔌 API Documentation

### Base URL
```
Production: https://your-backend.onrender.com
Development: http://localhost:8000
```

### Endpoints

#### `GET /`
Health check endpoint

**Response:**
```json
{
  "message": "VectorShift Backend API is running!"
}
```

#### `POST /pipelines/parse`
Validate pipeline structure

**Request Body:**
```json
{
  "nodes": [
    {"id": "node-1", "type": "input"},
    {"id": "node-2", "type": "llm"},
    {"id": "node-3", "type": "output"}
  ],
  "edges": [
    {"source": "node-1", "target": "node-2"},
    {"source": "node-2", "target": "node-3"}
  ]
}
```

**Response:**
```json
{
  "num_nodes": 3,
  "num_edges": 2,
  "is_dag": true
}
```

**Response Fields:**
- `num_nodes` (int): Total number of nodes in pipeline
- `num_edges` (int): Total number of connections
- `is_dag` (bool): Whether pipeline is a valid Directed Acyclic Graph

## 🌐 Deployment

### Frontend (Vercel)

1. **Push to GitHub**
```bash
git add .
git commit -m "Deploy to Vercel"
git push origin main
```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Set root directory: `frontend`
   - Deploy!

3. **Update Backend URL**
   - In `frontend/src/submit.js`, update the fetch URL to your Render backend URL

### Backend (Render)

1. **Create `requirements.txt`**
```
fastapi
uvicorn
pydantic
```

2. **Deploy on Render**
   - Go to [render.com](https://render.com)
   - Create new Web Service
   - Connect GitHub repository
   - Set:
     - Root Directory: `backend`
     - Build Command: `pip install -r requirements.txt`
     - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

3. **Update CORS**
   - In `backend/main.py`, add your Vercel URL to `allow_origins`

## 💡 Technical Highlights

### Component Abstraction
Reduced code duplication by 80% through the BaseNode component:

```javascript
// Before: 100+ lines per node
// After: 10-15 lines per node

export const CalculatorNode = ({ id, data }) => {
  return <BaseNode id={id} data={{
    title: 'Calculator',
    icon: '🧮',
    // ... just configuration
  }} />;
};
```

### DAG Validation Algorithm
Uses Depth-First Search (DFS) with recursion stack for cycle detection:

- **Time Complexity**: O(V + E) where V = nodes, E = edges
- **Space Complexity**: O(V) for visited and recursion stack
- **Algorithm**: Detects back edges indicating cycles

```python
def is_dag(nodes, edges):
    # Build adjacency list
    # DFS with cycle detection
    # Returns True if no cycles found
```

### State Management
Zustand for efficient, minimal state management:

```javascript
export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],
  addNode: (node) => set({ nodes: [...get().nodes, node] }),
  // ... other actions
}));
```

## 🎓 Learning Outcomes

This project demonstrates:

- **React Patterns**: Component composition, custom hooks, state management
- **Graph Algorithms**: DFS for cycle detection, topological sorting concepts
- **Full-Stack Integration**: RESTful API design, CORS configuration
- **UI/UX Design**: Modern interfaces, micro-interactions, accessibility
- **Code Architecture**: DRY principles, abstraction, maintainability

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🐛 Known Issues

- Large pipelines (50+ nodes) may experience performance degradation
- Mobile responsiveness is limited (best on desktop)
- Browser storage not implemented (pipelines aren't saved)

## 🗺️ Roadmap

- [ ] Save/Load pipelines to localStorage
- [ ] Export pipelines as JSON
- [ ] Undo/Redo functionality
- [ ] Keyboard shortcuts
- [ ] Node search/filter in toolbar
- [ ] Pipeline execution engine
- [ ] Collaborative editing
- [ ] Custom node builder UI

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Dev Jarwal**
- GitHub: ([https://github.com/yourusername](https://github.com/devjarwal0016/))
- LinkedIn:([https://linkedin.com/in/yourprofile](https://www.linkedin.com/in/dev-jarwal-62a990292))
- Email: jarwaldev7@gmail.com

## 🙏 Acknowledgments

- Built as part of VectorShift Technical Assessment
- Inspired by tools like Zapier, Apache Airflow, and Node-RED
- React Flow library for the node-based interface
- FastAPI framework for the backend

---

**⭐ If you found this project helpful, please give it a star!**

Made with ❤️ for building better workflows
