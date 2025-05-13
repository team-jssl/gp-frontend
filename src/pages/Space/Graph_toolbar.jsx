import { useState } from "react";

function Graph_toolbar({ activeButton, setActiveButton }) {
  const toggleButton = (button) => {
    setActiveButton(activeButton === button ? null : button);
  };

  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);
  const [isOpen5, setIsOpen5] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-start px-2 pt-2">
        <div className="flex space-x-3 bg-neutral-700 p-1 rounded">
          {/* 버튼 1: 그룹 추가 */}
          <div>
            <div
              onClick={() => toggleButton("button1")}
              onMouseEnter={() => setIsOpen1(true)}
              onMouseLeave={() => setIsOpen1(false)}
              className={`p-2 rounded transition-colors duration-300 cursor-pointer ${
                activeButton === "button1"
                  ? "bg-indigo-600 text-white"
                  : "text-white hover:bg-neutral-600"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 10.5v6m3-3H9m4.06-7.19-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z"
                />
              </svg>
            </div>

            {isOpen1 && (
              <div className="popover absolute border shadow-md px-4 py-2 rounded-lg text-black">
                그룹 추가
              </div>
            )}
          </div>

          {/* 버튼 2: 그룹 삭제 */}
          <div>
            <div
              onClick={() => toggleButton("button2")}
              onMouseEnter={() => setIsOpen2(true)}
              onMouseLeave={() => setIsOpen2(false)}
              className={`p-2 rounded transition-colors duration-300 cursor-pointer ${
                activeButton === "button2"
                  ? "bg-indigo-600 text-white"
                  : "text-white hover:bg-neutral-600"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 13.5H9m4.06-7.19-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z"
                />
              </svg>
            </div>

            {isOpen2 && (
              <div className="popover absolute border shadow-md px-4 py-2 rounded-lg text-black">
                그룹 삭제
              </div>
            )}
          </div>

          {/* 버튼 3: 그룹명 수정 */}
          <div>
            <div
              onClick={() => toggleButton("button3")}
              onMouseEnter={() => setIsOpen3(true)}
              onMouseLeave={() => setIsOpen3(false)}
              className={`p-2 rounded transition-colors duration-300 cursor-pointer ${
                activeButton === "button3"
                 ? "bg-indigo-600 text-white"
                  : "text-white hover:bg-neutral-600"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
                />
              </svg>
            </div>

            {isOpen3 && (
              <div className="popover absolute border shadow-md px-4 py-2 rounded-lg text-black">
                그룹명 수정
              </div>
            )}
          </div>

          {/* 버튼 4: 그룹 이동 */}
          <div>
            <div
              onClick={() => toggleButton("button4")}
              onMouseEnter={() => setIsOpen4(true)}
              onMouseLeave={() => setIsOpen4(false)}
              className={`p-2 rounded transition-colors duration-300 cursor-pointer ${
                activeButton === "button4"
                  ? "bg-indigo-600 text-white"
                  : "text-white hover:bg-neutral-600"
              }`}
            >
              {/* 아이콘 4 */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243-1.59-1.59"
                />
              </svg>
            </div>

            {isOpen4 && (
              <div className="popover absolute border shadow-md px-4 py-2 rounded-lg text-black">
                그룹 이동
              </div>
            )}
          </div>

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
