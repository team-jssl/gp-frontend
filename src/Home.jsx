import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Home_navbar from "./components/Home_navbar.jsx";
import Home_querybar from "./components/Home_querybar.jsx";
import Home_card from "./components/Home_card.jsx";

function Home() {
  return (
    <div
      className="App bg-body-tertiary"
      style={{ width: "100vw", height: "100vh" }}
    >
      <Home_navbar></Home_navbar>

      <div className="body ">
        <div className="container p-2 ">
          {/* 검색 입력 */}
          <Home_querybar></Home_querybar>

          {/* 최근 스레드 */}
          <div className="px-5">
            {/* title */}
            <div className="px-5">
              <h5 className="px-5 font-bold">최근 스레드</h5>
            </div>
            {/* grid */}
            <div>
              <div className="grid grid-cols-1 gap-4 px-5 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, idx) => (
                  // card
                  <Home_card idx={idx} txt="스레드"></Home_card>
                ))}
              </div>
            </div>
          </div>

          {/* 스페이스 */}
          <div className="px-5 pt-5 pb-5">
            <div className="px-5">
              <h5 className="flex items-center px-5 font-bold">
                스페이스{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="ml-2 size-5"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
                    clipRule="evenodd"
                  />
                </svg>
              </h5>
            </div>
            <div>
              <div className="grid grid-cols-1 gap-4 px-5 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <Home_card idx={idx} txt="스페이스"></Home_card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
