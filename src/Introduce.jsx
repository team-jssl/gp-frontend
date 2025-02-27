import React from "react";
import Introduce_navbar from "./components/Introduce_navbar.jsx";
import Introduce_about from "./components/Introduce_about.jsx";

function Introduce() {
  return (
    <div className=" bg-neutral-100 w-screen min-h-screen flex flex-col">
      <Introduce_navbar></Introduce_navbar>
      <Introduce_about></Introduce_about>
    </div>
  );
}

export default Introduce;
