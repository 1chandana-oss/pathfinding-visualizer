import { getNeighbors } from "../utils/helpers";

export default function dijkstra(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  const distance = new Map();
  const prev = new Map();
  const pq = [];

  for (const row of grid) {
    for (const node of row) {
      const key = `${node.row}-${node.col}`;
      distance.set(key, Infinity);
      prev.set(key, null);
    }
  }

  const startKey = `${startNode.row}-${startNode.col}`;
  distance.set(startKey, 0);
  pq.push({ node: startNode, dist: 0 });

  while (pq.length) {
    pq.sort((a, b) => a.dist - b.dist);
    const { node } = pq.shift();
    const nodeKey = `${node.row}-${node.col}`;
    if (node.isWall) continue;
    if (!visitedNodesInOrder.includes(node)) visitedNodesInOrder.push(node);
    if (node.row === endNode.row && node.col === endNode.col) break;

    const neighbors = getNeighbors(node, grid);
    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.row}-${neighbor.col}`;
      if (neighbor.isWall) continue;
      const alt = distance.get(nodeKey) + 1; // all edges weight = 1
      if (alt < distance.get(neighborKey)) {
        distance.set(neighborKey, alt);
        prev.set(neighborKey, node);
        neighbor.previousNode = node;
        pq.push({ node: neighbor, dist: alt });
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
