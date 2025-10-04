import React from "react";

const Navbar = ({ algorithm, setAlgorithm, onRun, onClear, setMode, speed, setSpeed }) => {
  return (
    <nav style={navStyle}>
      <div style={{ fontWeight: "bold", fontSize: "22px" }}>Pathfinding Visualizer</div>

      <div style={controlsStyle}>
        <select value={algorithm} onChange={e => setAlgorithm(e.target.value)} style={selectStyle}>
          <option value="BFS">BFS</option>
          <option value="DFS">DFS</option>
          <option value="Dijkstra">Dijkstra</option>
          <option value="A*">A*</option>
        </select>

        <button onClick={onRun} style={buttonStyle}>Run</button>
        <button onClick={onClear} style={buttonStyle}>Reset</button>
        <button onClick={() => setMode("wall")} style={buttonStyle}>Draw Walls</button>
        <button onClick={() => setMode("set-start")} style={buttonStyle}>Set Start</button>
        <button onClick={() => setMode("set-end")} style={buttonStyle}>Set End</button>

        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <label>Speed:</label>
          <input type="range" min="10" max="200" value={speed} onChange={e => setSpeed(Number(e.target.value))} />
        </div>
      </div>
    </nav>
  );
};

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 20px",
  background: "#2c3e50",
  color: "white",
  flexWrap: "wrap",
  gap: "8px"
};

const controlsStyle = {
  display: "flex",
  gap: "8px",
  alignItems: "center",
  flexWrap: "wrap"
};

const buttonStyle = {
  padding: "5px 10px",
  borderRadius: "4px",
  border: "none",
  cursor: "pointer",
  background: "#3498db",
  color: "white"
};

const selectStyle = {
  padding: "5px",
  borderRadius: "4px",
  border: "none"
};

export default Navbar;
