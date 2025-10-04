import { getNeighbors, manhattanDistance } from "../utils/helpers";

export default function astar(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  const openSet = [];
  const gScore = new Map();
  const fScore = new Map();

  for (const row of grid) {
    for (const node of row) {
      const key = `${node.row}-${node.col}`;
      gScore.set(key, Infinity);
      fScore.set(key, Infinity);
    }
  }

  const startKey = `${startNode.row}-${startNode.col}`;
  gScore.set(startKey, 0);
  fScore.set(startKey, manhattanDistance(startNode, endNode));
  openSet.push(startNode);

  while (openSet.length) {
    openSet.sort(
      (a, b) =>
        fScore.get(`${a.row}-${a.col}`) - fScore.get(`${b.row}-${b.col}`)
    );
    const node = openSet.shift();
    visitedNodesInOrder.push(node);

    if (node.row === endNode.row && node.col === endNode.col) break;

    const neighbors = getNeighbors(node, grid);
    for (const neighbor of neighbors) {
      if (neighbor.isWall) continue;
      const tentativeG = gScore.get(`${node.row}-${node.col}`) + 1;
      const neighborKey = `${neighbor.row}-${neighbor.col}`;
      if (tentativeG < gScore.get(neighborKey)) {
        gScore.set(neighborKey, tentativeG);
        fScore.set(
          neighborKey,
          tentativeG + manhattanDistance(neighbor, endNode)
        );
        neighbor.previousNode = node;
        if (!openSet.includes(neighbor)) openSet.push(neighbor);
      }
    }
  }

  const shortestPath = [];
  let current = endNode;
  while (current) {
    shortestPath.unshift(current);
    current = current.previousNode || null;
  }

  return { visitedNodesInOrder, shortestPath };
}
