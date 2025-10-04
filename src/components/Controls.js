import React from "react";

const Controls = ({ algorithm, setAlgorithm, onRun, onClear, setMode }) => {
  return (
    <div className="controls" style={{ display: "flex", gap: "8px", justifyContent: "center", marginBottom: "12px" }}>
      <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)}>
        <option value="BFS">BFS</option>
        <option value="DFS">DFS</option>
        <option value="Dijkstra">Dijkstra</option>
        <option value="A*">A*</option>
      </select>

      <button onClick={onRun}>Run Algorithm</button>
      <button onClick={onClear}>Reset Grid</button>

      <button onClick={() => setMode("wall")}>Draw Walls</button>
      <button onClick={() => setMode("set-start")}>Set Start</button>
      <button onClick={() => setMode("set-end")}>Set End</button>
    </div>
  );
};

export default Controls;
