import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Thread from "./components_ysh/Thread";
import ThreadBeta from "./components_ysh/etc_ysh/Thread_beta";
import ThreadTest from "./components_ysh/etc_ysh/Thread_chat_test";
import Shared_Link from "./pages/Space/SharedLink/Shared_Link_Page";
//import Graph from "./Graph";
import Act2ForTest from "./Act2ForTest";
import Test from "./components_ysh/etc_ysh/Test";
import Test2 from "./components_ysh/etc_ysh/Test2";
import Space from "./pages/Space/Space";

import axios from 'axios';
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './components_ysh/etc_ysh/Act.css'
import After_Login from "./After_Login";

function App() {


  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/space/:space_id" element={<Space/>} ></Route>
      <Route path="/threadview_beta" element={<ThreadBeta />} />
      <Route path="/threadview/:space_id" element={<Thread />} />
      <Route path="/threadview_chat_test/:space_id" element={<ThreadTest />} />
      <Route path="/act2" element={<Act2ForTest />} />
      <Route path="/test" element={<Test />} />
      <Route path="/test2" element={<Test2 />} />
      {/* <Route path="/graph/:space_id" element={<Graph />} /> */}
      <Route path="/access" element={<After_Login />} />
      <Route path="/shared/:sharing_id" element={<Shared_Link />}></Route>
    </Routes>
  </BrowserRouter>
  )
}

export default App;
