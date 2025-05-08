import { useState } from 'react';
import Sidebar from './Sidebar';
import Querybar from './Querybar';
import Today_Content from './Today_Content'
import Recent_Content from './Recent_Content';

export default function HiMind_Home() {
  return (
    <div className="flex min-w-screen min-h-screen bg-gray-100">

      {/* Sidebar - Red outlined area */}
      <Sidebar></Sidebar>
      
      {/* Main content - Blue outlined areas */}
      <div className="flex-1 flex flex-col">
        {/* Content area */}
        <div className="flex-1 p-4 flex space-x-4">
          <Recent_Content></Recent_Content>
          <Today_Content></Today_Content>
        </div>
        
        <Querybar></Querybar>
      </div>
    </div>
  );
}