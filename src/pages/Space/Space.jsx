import Querybar from "../Home/Querybar";
import Sidebar from "../Home/Sidebar";
import Tabs from "./Tabs";
import { useNavigate } from "react-router-dom";

function Space() {
  return (
    <div className="flex min-w-screen max-h-screen bg-gray-100">
      {/* Sidebar - Red outlined area */}
      <Sidebar></Sidebar>

      <div
        className="flex-1 flex flex-col min-h-screen"
        data-section="Main content area"
      >
        <div
          className="flex-1 p-4 flex flex-col gap-3 overflow-y-auto "
          data-section="content flex area"
        >
          <div className="bg-amber-200 h-16">space header</div>
          <div className="flex-1">
            <Tabs></Tabs>
          </div>
        </div>
        <Querybar></Querybar>
      </div>
    </div>
  );
}

export default Space;
