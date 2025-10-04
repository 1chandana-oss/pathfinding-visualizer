import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Grid from "./components/Grid";
import bfs from "./algorithms/bfs";
import dfs from "./algorithms/dfs";
import dijkstra from "./algorithms/dijkstra";
import astar from "./algorithms/astar";
import "./App.css";
import "./styles/grid.css";
import "./styles/node.css";

const ROWS = 15;
const COLS = 30;
const INITIAL_START = { row: 7, col: 5 };
const INITIAL_END = { row: 7, col: 24 };

function App() {
  const [grid, setGrid] = useState([]);
  const [mouseIsPressed, setMouseIsPressed] = useState(false);
  const [mode, setMode] = useState("wall");
  const [algorithm, setAlgorithm] = useState("BFS");
  const [startNodePos, setStartNodePos] = useState(INITIAL_START);
  const [endNodePos, setEndNodePos] = useState(INITIAL_END);
  const [speed, setSpeed] = useState(50);

  useEffect(() => setGrid(createInitialGrid()), []);
  useEffect(() => {
    setGrid(prevGrid =>
      prevGrid.map(row =>
        row.map(node => ({
          ...node,
          isStart: node.row === startNodePos.row && node.col === startNodePos.col,
          isEnd: node.row === endNodePos.row && node.col === endNodePos.col
        }))
      )
    );
  }, [startNodePos, endNodePos]);

  function createNode(row, col) {
    return {
      row,
      col,
      isStart: row === startNodePos.row && col === startNodePos.col,
      isEnd: row === endNodePos.row && col === endNodePos.col,
      isWall: false,
      isVisited: false,
      isPath: false,
      previousNode: null
    };
  }

  function createInitialGrid() {
    const newGrid = [];
    for (let r = 0; r < ROWS; r++) {
      const currentRow = [];
      for (let c = 0; c < COLS; c++) currentRow.push(createNode(r, c));
      newGrid.push(currentRow);
    }
    return newGrid;
  }

  function clearVisitedAndPaths() {
    setGrid(prev => prev.map(row => row.map(n => ({ ...n, isVisited: false, isPath: false, previousNode: null }))));
  }

  function clearAll() {
    setGrid(createInitialGrid());
  }

  function toggleWall(row, col) {
    setGrid(prevGrid => {
      const newGrid = prevGrid.map(r => r.map(n => ({ ...n })));
      const node = newGrid[row][col];
      if (node.isStart || node.isEnd) return newGrid;
      node.isWall = !node.isWall;
      return newGrid;
    });
  }

  function handleMouseDown(row, col) {
    setMouseIsPressed(true);
    if (mode === "wall") toggleWall(row, col);
    else if (mode === "set-start") { setStartNodePos({ row, col }); setMode("wall"); }
    else if (mode === "set-end") { setEndNodePos({ row, col }); setMode("wall"); }
  }

  function handleMouseEnter(row, col) { if (mouseIsPressed && mode === "wall") toggleWall(row, col); }
  function handleMouseUp() { setMouseIsPressed(false); }

  function animate(visitedNodesInOrder, shortestPath) {
    for (let i = 0; i <= visitedNodesInOrder.length; i++) {
      if (i === visitedNodesInOrder.length) {
        setTimeout(() => animateShortestPath(shortestPath), speed);
        return;
      }
      setTimeout(() => {
        const node = visitedNodesInOrder[i];
        setGrid(prev => prev.map(row => row.map(n => n.row === node.row && n.col === node.col ? { ...n, isVisited: true } : n)));
      }, speed * i);
    }
  }

  function animateShortestPath(nodesInPath) {
    for (let i = 0; i < nodesInPath.length; i++) {
      setTimeout(() => {
        const node = nodesInPath[i];
        setGrid(prev => prev.map(row => row.map(n => n.row === node.row && n.col === node.col ? { ...n, isPath: true } : n)));
      }, speed * i);
    }
  }

  function runAlgorithm() {
    clearVisitedAndPaths();
    const start = grid[startNodePos.row][startNodePos.col];
    const end = grid[endNodePos.row][endNodePos.col];
    if (!start || !end) return;

    let result;
    if (algorithm === "BFS") result = bfs(grid, start, end);
    else if (algorithm === "DFS") result = dfs(grid, start, end);
    else if (algorithm === "Dijkstra") result = dijkstra(grid, start, end);
    else if (algorithm === "A*") result = astar(grid, start, end);

    if (result) animate(result.visitedNodesInOrder, result.shortestPath);
  }

  return (
    <div className="App">
      <Navbar
        algorithm={algorithm}
        setAlgorithm={setAlgorithm}
        onRun={runAlgorithm}
        onClear={clearAll}
        setMode={setMode}
        speed={speed}
        setSpeed={setSpeed}
      />
      <Grid
        grid={grid}
        onMouseDown={handleMouseDown}
        onMouseEnter={handleMouseEnter}
        onMouseUp={handleMouseUp}
      />
    </div>
  );
}

export default App;
