import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Thread from "./Thread";
import Graph from "./Graph";
import Act2ForTest from "./Act2ForTest";
import Test from "./Test";

import axios from 'axios';
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './components_ysh/Act.css'

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/thread" element={<Thread />} />
      <Route path="/act2" element={<Act2ForTest />} />
      <Route path="/test" element={<Test />} />
      <Route path="/graph" element={<Graph />} />
    </Routes>
  </BrowserRouter>
  )
}

export default App;
