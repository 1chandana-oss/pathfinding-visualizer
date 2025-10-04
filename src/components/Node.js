import React from 'react';

const Node = ({ row, col, isStart, isEnd, isWall, isVisited, isPath, onMouseDown, onMouseEnter, onMouseUp }) => {
  let extraClass = '';
  if (isStart) extraClass = 'node-start';
  else if (isEnd) extraClass = 'node-end';
  else if (isWall) extraClass = 'node-wall';
  else if (isPath) extraClass = 'node-path';
  else if (isVisited) extraClass = 'node-visited';

  return (
    <div
      id={`node-${row}-${col}`}
      className={`node ${extraClass}`}
      onMouseDown={onMouseDown}
      onMouseEnter={onMouseEnter}
      onMouseUp={onMouseUp}
      role="button"
      tabIndex="0"
    />
  );
};

export default Node;
