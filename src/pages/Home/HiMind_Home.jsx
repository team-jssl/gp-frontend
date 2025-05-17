import { useState } from "react";
import Sidebar from "./Sidebar";
import Querybar from "./Querybar";
import Today_Content from "./Today_Content";
import Recent_Content from "./Recent_Content";
import After_Login from "../../After_Login";

import { useNavigate } from "react-router-dom";

export default function HiMind_Home() {
    const navigate = useNavigate();
  return (
    <div className="flex min-w-screen max-h-screen bg-gray-100">
      {/* Sidebar - Red outlined area */}
      <Sidebar></Sidebar>
      <button onClick={()=>{navigate("/access");}}>Go to Access</button>

      {/* Main content - Blue outlined areas */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Content area */}
        <div className="flex-1 p-4 flex gap-3 overflow-y-auto">
          <div 
          className="flex-1 overflow-y-auto flex justify-center" 
          style={{
            scrollbarWidth: 'none',
             msOverflowStyle: 'none',
            }}
          >
            
            <Recent_Content></Recent_Content>
          </div>

          <Today_Content></Today_Content>
        </div>

        <Querybar></Querybar>
      </div>
    </div>
  );
}
