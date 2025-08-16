import React from "react";
import Introduce_navbar from "./components/Introduce_navbar.jsx";
import Introduce_hero from "./components/Introduce_hero.jsx";
import Inroduce_slider from "./components/Introduce_slider.jsx";
import Introduce_detail from "./components/Introduce_detail.jsx";
import Introduce_divider from "./components/Introduce_divider.jsx";
import Introduce_footer from "./components/Introduce_footer.jsx";

function Introduce() {
  return (
    <div className="w-screen min-h-screen bg-[#fffbfb] flex flex-col">
      <Introduce_navbar></Introduce_navbar>
      <Introduce_hero></Introduce_hero>
      <Introduce_divider></Introduce_divider>
      <Inroduce_slider></Inroduce_slider>
      <Introduce_divider></Introduce_divider>
      <Introduce_detail></Introduce_detail>
      <Introduce_footer></Introduce_footer>
    </div>
  );
}

export default Introduce;
