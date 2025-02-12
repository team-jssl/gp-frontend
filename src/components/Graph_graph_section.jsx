import Graph_toolbar from "./Graph_toolbar";

function Graph_graph_section(props) {
  return (
    <div
      className="bg-blue-200 min-w-xl p-2"
      style={{ width: `${props.leftWidth}%`, height: "100%" }}
    >
      <div className="bg-white rounded-md " style={{ height: "100%" }}>
        <Graph_toolbar/>
      </div>
    </div>
  );
}

export default Graph_graph_section;
