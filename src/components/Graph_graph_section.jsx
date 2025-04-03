import Graph_toolbar from "./Graph_toolbar";
import vis from 'vis';
import { Network } from "vis-network";
import { DataSet } from "vis-data";
import { React, useEffect, useRef, useState } from 'react';

function Graph_graph_section(props) {
  var nodes = new vis.DataSet([
      { id: 1, label: "Node 1" },
      { id: 2, label: "Node 2" },
      { id: 3, label: "Node 3" },
      { id: 4, label: "Node 4" },
      { id: 5, label: "Node 5" },
    ]);
  
    // create an array with edges
    var edges = new vis.DataSet([
      { from: 1, to: 3 },
      { from: 1, to: 2 },
      { from: 2, to: 4 },
      { from: 2, to: 5 },
      { from: 3, to: 3 },
    ]);
  
    // create a network
    var container = useRef(null);

    var data = {
      nodes: nodes,
      edges: edges,
    };

    var options = {
      autoResize: true,
      interaction: { hover: true },
      manipulation: {
        enabled: false,
        initiallyActive: false,
        addNode: true,
        addEdge: true,
        editNode: undefined,
        editEdge: true,
        deleteNode: true,
        deleteEdge: true,
      }
    }

    useEffect(() => {
        if (container.current) {
          // vis.Network 생성
          new vis.Network(container.current, data, options);
        }
      }, []);
    
  return (
    <div
      className="bg-blue-200 min-w-xl p-2"
      style={{ width: `${props.leftWidth}%`, height: "100%" }}
    >
      <div className="bg-white rounded-md flex flex-col h-full" style={{ height: "100%" }}>
        <Graph_toolbar/>
        <div className='relative h-0 flex-grow' ref={container}></div>
      </div>
    </div>
  );
}

export default Graph_graph_section;
