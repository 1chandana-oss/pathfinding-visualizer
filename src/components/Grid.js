import React from 'react';
import Node from './Node';

const Grid = ({ grid, onMouseDown, onMouseEnter, onMouseUp }) => {
  return (
    <div className="grid">
      {grid.map((row, rowIdx) => (
        <div key={rowIdx} className="grid-row">
          {row.map(node => (
            <Node
              key={`${node.row}-${node.col}`}
              row={node.row}
              col={node.col}
              isStart={node.isStart}
              isEnd={node.isEnd}
              isWall={node.isWall}
              isVisited={node.isVisited}
              isPath={node.isPath}
              onMouseDown={() => onMouseDown(node.row, node.col)}
              onMouseEnter={() => onMouseEnter(node.row, node.col)}
              onMouseUp={() => onMouseUp()}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default Grid;
