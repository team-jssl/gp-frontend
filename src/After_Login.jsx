import React from "react";
import Home_navbar from "./components/Home_navbar.jsx";
import Home_querybar from "./components/Home_querybar.jsx";
import Home_card from "./components/Home_card.jsx";
import Home_input_box from "./components/Home_input_box.jsx";
import { useAuth } from "react-oidc-context";
import { useEffect, useState } from "react";
import createAxiosInstance from "./API/createAxiosInstance.jsx";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setAxiosInstance } from "./store.js";

function After_Login() {
  // 렌더링 후 axiosInstance 생성
  const auth = useAuth();
  const axiosInstance = createAxiosInstance(auth);

  // 2025.02.28 (금) 업데이트 사항
  // 생성한 axiosInstace를 dispatch(setAxiosInstace())를 통해 store.js에 저장
  // 렌더링 될 때마다 하는 건 비효율적일 수 있으니 useEffect에 auth로 의존성 부여해서 하는게 나을지도
  let dispatch = useDispatch();
  dispatch(setAxiosInstance(axiosInstance));

  let [threads, setThreads] = useState([]);

  const testPost = { _initialChat: "킹콩캉콩" };
  const testPatch = { title: "Patch Test" };
  
  useEffect(() => {
    
    //axiosInstance.post("/threads", testPost).then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
    //axiosInstance.patch("/threads/5dd43dbb-b779-4405-ab75-75d2f89e64a6", testPatch).then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
    axiosInstance
      .get("/threads")
      .then((result) => {
        setThreads(result.data);
      })
      .catch((e) => {
        console.log(e);
      });
    //axiosInstance.delete("/threads/518dda3d-7e46-4ae9-8763-47de54661a69").then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
  }, []);

  // console.log("스레드 조회 잘 왔나 볼까~~");
  // threads.map((a, i) => (console.log(a)));

  const handleDelete = (threadId) => {
    axiosInstance
      .delete(`/threads/${threadId}`)
      .then(() => {
        setThreads((prevThreads) => prevThreads.filter((thread) => thread.threadId !== threadId));
      })
      .catch((e) => console.log(e));
  };

  const handleEdit = (threadId, newTitle) => {
    const patchData = { title: newTitle };
  
    axiosInstance
      .patch(`/threads/${threadId}`, patchData)
      .then(() => {
        setThreads((prevThreads) =>
          prevThreads.map((thread) =>
            thread.threadId === threadId ? { ...thread, title: newTitle } : thread
          )
        );
      })
      .catch((e) => console.log(e));
  };
  

  const navigate = useNavigate();

  const goToThread = () => {
    navigate("/threadview/123");
  };

  const goToThreadBeta = () => {
    navigate("/threadview_beta");
  };

  const goToGraph = () => {
    navigate("/graph");
  };

  const goToAct2 = () => {
    navigate("/act2");
  };

  const goToTest = () => {
    navigate("/test");
  };
  
  return (
    <div className=" bg-neutral-100 w-screen min-h-screen flex flex-col">
      {/* navbar 영역 */}
      <Home_navbar></Home_navbar>

      {/* body 영역 */}
      <div className="flex-1 grid grid-rows-[auto_auto_1fr] gap-1 container p-1 ">
        {/* 쿼리바 영역 */}
        <div className="container mx-auto ">
          <Home_querybar />
        </div>

        <Home_input_box></Home_input_box>

        <div>
          <button onClick={goToThread}>Go to Thread</button>
          <button onClick={goToThreadBeta}>Go to ThreadBeta</button>
          <button onClick={goToGraph}>Go to Graph</button>
          <button onClick={goToAct2}>Go to Act2</button>
          <button onClick={goToTest}>Go to Test</button>
        </div>
        
        {/* 최근 스레드 */}
        <div className="px-5 flex flex-col ">
          <div className="bg-neutral-200 pt-3 pb-3 rounded-2xl">
            {/* title */}
            <div className="px-5">
              <h5 className="px-5 font-bold">최근 스레드</h5>
            </div>
            {/* grid */}
            <div>
              <div className="grid grid-cols-1 gap-4 px-5 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
                {threads.map((thread, idx) => (
                  // card
                  <Home_card threadId={thread.threadId} key={idx} txt={thread.title} handleDelete={handleDelete} handleEdit={handleEdit}></Home_card>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 스페이스 */}
        <div className="px-5 pt-5 pb-5 flex flex-col ">
          <div className="bg-neutral-200 pt-3 pb-3 rounded-2xl">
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

            <div className=" flex-1 overflow-auto max-h-[300px]">
              <div className="grid grid-cols-1 gap-4 px-5 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 10 }).map((_, idx) => (
                  <Home_card idx={idx} txt="스페이스" ></Home_card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default After_Login;
