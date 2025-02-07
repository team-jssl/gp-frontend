import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Act from "./Act";
import Act2ForTest from "./Act2ForTest";

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './Act.css'
import "tailwindcss";

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/act" element={<Act />} />
      <Route path="/act2" element={<Act2ForTest />} />
    </Routes>
  </BrowserRouter>
  )
}

export default App;
