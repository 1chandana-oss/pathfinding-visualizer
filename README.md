# 🧭 Pathfinding Visualizer

A modern **Pathfinding Visualizer** built with **React.js**, designed to visually demonstrate how popular graph search algorithms (like **BFS**, **DFS**, **Dijkstra**, and **A\*** ) work step by step on a grid.

---

## 🚀 Features

✅ Visualizes four major pathfinding algorithms:
- **Breadth-First Search (BFS)**
- **Depth-First Search (DFS)**
- **Dijkstra’s Algorithm**
- **A\* Search**

✅ Interactive grid:
- Click and drag to **draw walls**
- Choose and **set Start / End nodes**
- Control **animation speed**
- **Reset grid** anytime

✅ Polished UI:
- Built with **React.js** and **CSS**
- Clean, modern layout (no Tailwind required)
- Smooth animations for visited and shortest path nodes

---

## 🖥️ Tech Stack

| Category | Technology |
|-----------|-------------|
| **Frontend** | React.js (Create React App) |
| **Styling** | Plain CSS (Grid + Node styles) |
| **Animation** | JavaScript setTimeout loops |
| **Algorithms** | BFS, DFS, Dijkstra, A\* implemented manually |

---

## 📁 Folder Structure
src/
├── components/
│ ├── Navbar.js
│ ├── Grid.js
│ └── Node.js
├── algorithms/
│ ├── bfs.js
│ ├── dfs.js
│ ├── dijkstra.js
│ └── astar.js
├── styles/
│ ├── grid.css
│ └── node.css
├── App.js
├── App.css
└── index.js


---

## ⚙️ Installation & Setup

1️⃣ **Clone the repository**

```bash
git clone https://github.com/<your-username>/pathfinding-visualizer.git
---

2️⃣ Navigate to project directory
cd pathfinding-visualizer
---

3️⃣ Install dependencies
npm install
---

4️⃣ Run the app
npm start
---

🧩 How It Works

Choose an algorithm from the Navbar.
Set Start and End nodes on the grid.
Draw walls by clicking and dragging.
Click Run to visualize how the algorithm explores the grid.
Adjust Speed to control animation speed.
Use Reset to clear the board and start over.
---

🎨 Visual Key
Node Type	Color
Start Node	🟩 Green
End Node	🟥 Red
Wall	⬛ Dark Gray
Visited Node	🟦 Light Blue
Shortest Path	🟨 Yellow
---

💡 Future Enhancements

Maze generation (Recursive Division / Randomized Prim’s)
Weighted path visualization (for Dijkstra & A*)
Dark mode toggle
Export grid as image or save configuration
Add diagonal movement