const graphOptions = {
  autoResize: true,
  interaction: {
    hover: false,
    dragNodes: false,
    dragView: false,
    zoomView: false,
  },
  nodes: {
    shape: "dot",
    size: 35,
    color: {
      border: "white",
      background: "#666666",
    },
    font: { color: "#000000" },
  },
  edges: {
    color: "lightgray",
    width: 2,
  },
  groups: {
    space: {
      shape: "box",
      borderWidth: 1,
      margin: 15,
      widthConstraint: {
        minimum: 30,
      },
      shapeProperties: {
        borderRadius: 10,
      },
      color: {
        border: "white",
        background: "#51B1FF",
      },
      font: { color: "#000000", size: 16 },
    },
    folder: {
      shape: "image",
      size: 35,
      shapeProperties: {
        useBorderWithImage: true,
      },
      color: {
        background: "white",
      },
      font: { color: "#000000", vadjust: -20, size: 16 },
      borderWidth: 1,
    },
    card: {
      shape: "box",
      borderWidth: 1,
      margin: 15,
      widthConstraint: {
        minimum: 30,
      },
      shapeProperties: {
        borderRadius: 10,
      },
      color: {
        border: "white",
        background: "#D9D9D9",
      },
      font: { color: "#000000", size: 16 },
    },
  },
};

export default graphOptions;