import { DataSet } from "vis-data";
import folderIcon from "../../../assets/folder.png";

export const initialNodes = new DataSet([
  { id: 1, label: "Node1(space)", group: "card" },
  {
    id: 2,
    label: "Node2 to 1(Group Node)",
    shape: "image",
    image: folderIcon,
    group: "folder",
  },
  { id: 3, label: "Node3 to 1", group: "card" },
  { id: 4, label: "Node4 to 1", group: "card" },
  { id: 5, label: "Node5 to 1", group: "card" },
]);

export const initialEdges = new DataSet([
  { from: 2, to: 1 },
  { from: 3, to: 1 },
  { from: 4, to: 1 },
  { from: 5, to: 1 },
]);