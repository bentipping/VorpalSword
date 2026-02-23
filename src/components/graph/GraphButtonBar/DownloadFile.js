import { toSvg } from "html-to-image";

function downloadImage(dataUrl) {
  const a = document.createElement("a");
  a.setAttribute("download", "graph.svg");
  a.setAttribute("href", dataUrl);
  a.click();
}

// Helper: inline styles for edges so they render in PNG
function inlineEdgeStyles(container) {
  const edges = container.querySelectorAll(".react-flow__edge path");
  edges.forEach((edge) => {
    const computed = window.getComputedStyle(edge);
    edge.setAttribute("stroke", computed.stroke || "white");
    edge.setAttribute("stroke-width", computed.strokeWidth || "2");
    edge.setAttribute("fill", computed.fill || "none");
  });

  const markers = container.querySelectorAll("marker path");
  markers.forEach((marker) => {
    const computed = window.getComputedStyle(marker);
    marker.setAttribute("fill", computed.fill || "white");
    marker.setAttribute("stroke", computed.stroke || "white");
  });
}

export default function onSnapshotClick() {
  const element = document.querySelector(".react-flow");

  // inline styles before snapshot
  inlineEdgeStyles(element);

  toSvg(element, {
    backgroundColor: "black",
    cacheBust: true,
    filter: (node) => {
      // keep edges
      if (node?.classList?.contains("react-flow__edges")) {
        return true;
      }

      // exclude UI overlays
      if (
        node?.classList?.contains("react-flow__minimap") ||
        node?.classList?.contains("react-flow__controls") ||
        node?.classList?.contains("MuiPaper-root")
      ) {
        return false;
      }

      return true;
    },
  }).then(downloadImage);
}
