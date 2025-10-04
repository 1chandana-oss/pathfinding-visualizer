import { getNeighbors } from "../utils/helpers";

export default function bfs(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  const queue = [];
  const visited = new Set();

  queue.push(startNode);
  visited.add(`${startNode.row}-${startNode.col}`);

  while (queue.length) {
    const node = queue.shift();
    visitedNodesInOrder.push(node);

    if (node.row === endNode.row && node.col === endNode.col) {
      const shortestPath = [];
      let current = node;
      while (current) {
        shortestPath.unshift(current);
        current = current.previousNode || null;
      }
      return { visitedNodesInOrder, shortestPath };
    }

    const neighbors = getNeighbors(node, grid);
    for (const neighbor of neighbors) {
      const key = `${neighbor.row}-${neighbor.col}`;
      if (!visited.has(key) && !neighbor.isWall) {
        visited.add(key);
        neighbor.previousNode = node;
        queue.push(neighbor);
      }
    }
  }

  return { visitedNodesInOrder, shortestPath: [] };
}
