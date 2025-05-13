import { useState } from "react";
import Querybar from "../Home/Querybar";
import Sidebar from "../Home/Sidebar";
import Graph from "./Graph";
import { useNavigate } from "react-router-dom";

function Tabs() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { id: 0, label: "Cards", count: 7 },
    { id: 1, label: "Graph", count: null },
    { id: 2, label: "Threads", count: null },
  ];

  return (
    <div className="w-full h-full shadow-md rounded-lg flex flex-col">
      <div className="flex border-b border-[#626262] ">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative px-4 py-3 text-[16px] font-[600] ${
              activeTab === tab.id
                ? "text-[#001D6C] font-[700] "
                : "text-[#B2B2B2] hover:text-gray-400"
            }`}
          >
            <div className="flex items-center gap-1">
              {tab.label}
              {tab.count !== null && (
                <span className="ml-1 bg-[#697077] text-[#FFF] rounded-full  w-5 h-5 flex items-center justify-center text-[12px]">
                  {tab.count}
                </span>
              )}
            </div>
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#000FAE] rounded-t-lg"></div>
            )}
          </div>
        ))}
      </div>

      <div className="flex-1 p-2 overflow-hidden">
        {activeTab === 0 && <div>Cards Content</div>}
        {activeTab === 1 && <div className="h-full w-full"><Graph/></div>}
        {activeTab === 2 && <div>Threads Content</div>}
      </div>
    </div>
  );
}

export default Tabs;
