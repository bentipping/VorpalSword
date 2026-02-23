async function fetchRearrangeJSON() {
  const response = await fetch("/api/layout/apply_layout", {
    method: "post",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nodes: nodes.map(node => node.id),
      edges: edges.map(edge => [edge.source, edge.target])
    })
  });
  const data = await response.json();
  return data;
}
