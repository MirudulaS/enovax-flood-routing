function heuristic(a, b) {
  return Math.abs(a - b); // simple for now
}

function cost(edge) {
  return (
    edge.distance +
    edge.clog_factor * 5 +
    edge.rainfall * 3
  );
}

function aStar(graph, start, goal) {
  const open = new Set([start]);
  const came = {};
  const g = {};
  const f = {};

  g[start] = 0;
  f[start] = heuristic(start, goal);

  while (open.size) {
    let current = [...open].reduce((a, b) =>
      f[a] < f[b] ? a : b
    );

    if (current == goal) {
      let path = [];
      while (current) {
        path.unshift(current);
        current = came[current];
      }
      return path;
    }

    open.delete(current);

    for (let edge of graph[current] || []) {
      let temp = g[current] + cost(edge);

      if (temp < (g[edge.target] || Infinity)) {
        came[edge.target] = current;
        g[edge.target] = temp;
        f[edge.target] =
          temp + heuristic(edge.target, goal);
        open.add(edge.target);
      }
    }
  }
}



module.exports = aStar;