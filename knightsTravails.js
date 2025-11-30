function getKnightMoves([x, y]) {
  const moves = [
    [x + 2, y + 1],
    [x + 2, y - 1],
    [x - 2, y + 1],
    [x - 2, y - 1],
    [x + 1, y + 2],
    [x + 1, y - 2],
    [x - 1, y + 2],
    [x - 1, y - 2],
  ];

  // Mantém somente movimentos dentro do tabuleiro
  return moves.filter(([nx, ny]) => nx >= 0 && nx < 8 && ny >= 0 && ny < 8);
}

function knightMoves(start, end) {
  const queue = [start];
  const visited = new Set();
  visited.add(start.toString());

  const parents = {};
  parents[start] = null;

  while (queue.length > 0) {
    const current = queue.shift();

    if (current[0] === end[0] && current[1] === end[1]) {
      return reconstructPath(parents, end);
    }

    for (const move of getKnightMoves(current)) {
      if (!visited.has(move.toString())) {
        visited.add(move.toString());
        parents[move] = current;
        queue.push(move);
      }
    }
  }

  return null; // nunca deveria acontecer
}

function reconstructPath(parents, end) {
  const path = [];
  let node = end;

  while (node !== null) {
    path.unshift(node);
    node = parents[node];
  }

  console.log(`You made it in ${path.length - 1} moves! Here's your path:`);
  path.forEach(step => console.log(step));

  return path;
}

knightMoves([3,3], [4,3]);