import { useState } from "react";

function Graph_toolbar({ activeButton, setActiveButton }) {
  const toggleButton = (button) => {
    setActiveButton(activeButton === button ? null : button);
  };
  
  const [isOpen5, setIsOpen5] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-start px-2 pt-2">
        <div className="flex space-x-3 bg-neutral-700 p-1 rounded">
          {/* 버튼 5: 핸드툴 */}
          <div>
            <div
              onClick={() => toggleButton("button5")}
              onMouseEnter={() => setIsOpen5(true)}
              onMouseLeave={() => setIsOpen5(false)}
              className={`p-2 rounded transition-colors duration-300 cursor-pointer ${
                activeButton === "button5"
                  ? "bg-indigo-600 text-white"
                  : "text-white hover:bg-neutral-600"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.05 4.575a1.575 1.575 0 1 0-3.15 0v3m3.15-3v-1.5a1.575 1.575 0 0 1 3.15 0v1.5m-3.15 0 .075 5.925m3.075.75V4.575m0 0a1.575 1.575 0 0 1 3.15 0V15M6.9 7.575a1.575 1.575 0 1 0-3.15 0v8.175a6.75 6.75 0 0 0 6.75 6.75h2.018a5.25 5.25 0 0 0 3.712-1.538l1.732-1.732a5.25 5.25 0 0 0 1.538-3.712l.003-2.024a.668.668 0 0 1 .198-.471 1.575 1.575 0 1 0-2.228-2.228 3.818 3.818 0 0 0-1.12 2.687M6.9 7.575V12m6.27 4.318A4.49 4.49 0 0 1 16.35 15m.002 0h-.002"
                />
              </svg>
            </div>

            {isOpen5 && (
              <div className="popover absolute border shadow-md px-4 py-2 rounded-lg text-black">
                핸드툴
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Graph_toolbar;
