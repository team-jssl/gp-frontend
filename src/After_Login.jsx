import React from "react";
import Home_navbar from "./components/Home_navbar.jsx";
import Home_querybar from "./components/Home_querybar.jsx";
import Home_card from "./components/Home_card.jsx";
import Home_spaceCreator from "./components/Home_spaceCreator.jsx";

import { useAuth } from "react-oidc-context";
import { useEffect, useState } from "react";
import axios from "axios";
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
  let [spaces, setSpaces] = useState([]);

  const testPost = { _initialChat: "킹콩캉콩" };
  const testPatch = { title: "Patch Test" };

  useEffect(() => {
    //axiosInstance.delete("/threads/518dda3d-7e46-4ae9-8763-47de54661a69").then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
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

    axiosInstance
      .get("/spaces")
      .then((result) => {
        setSpaces(result.data);
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  const handleDelete = (threadId) => {
    axiosInstance
      .delete(`/threads/${threadId}`)
      .then(() => {
        setThreads((prevThreads) =>
          prevThreads.filter((thread) => thread.threadId !== threadId)
        );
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
            thread.threadId === threadId
              ? { ...thread, title: newTitle }
              : thread
          )
        );
      })
      .catch((e) => console.log(e));
  };

  const handleDeleteSpace = (spaceId) => {
    axiosInstance
      .delete(`/spaces/${spaceId}`)
      .then(() => {
        setSpaces((prevSpaces) =>
          prevSpaces.filter((space) => space.spaceId !== spaceId)
        );
      })
      .catch((e) => console.log(e));
  };
  
  const handleEditSpace = (spaceId, newTitle) => {
    const patchData = { title: newTitle };
  
    axiosInstance
      .patch(`/spaces/${spaceId}`, patchData)
      .then(() => {
        setSpaces((prevSpaces) =>
          prevSpaces.map((space) =>
            space.spaceId === spaceId
              ? { ...space, title: newTitle }
              : space
          )
        );
      })
      .catch((e) => console.log(e));
  };


  const handleSpaceCreated = (newSpace) => {
    console.log("새로운 스페이스 추가됨:", newSpace);
    setSpaces((prevSpaces) => [...prevSpaces, newSpace]); // 서버 응답 데이터를 그대로 추가
  };

  const handleThreadCreated = (newThread) => {
    console.log("새로운 스레드 추가됨:", newThread);
    setThreads((prevThreads) => [...prevThreads, newThread]); // 서버 응답 데이터를 그대로 추가
  };

  const navigate = useNavigate();

  const goToThread = () => {
    navigate("/threadview/b66aed52-9cb0-4e51-8587-1b295a026a44");
  };

  const goToThreadBeta = () => {
    navigate("/threadview_beta");
  };

  const goToThreadTest = () => {
    navigate("/threadview_chat_test/63c0a1c5-4b47-4646-8f2b-55db9a10f422");
  };

  const goToGraph = () => {
    navigate("/graph/9149af56-9f36-4341-9338-7b38b229e45f");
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
          <Home_querybar onThreadCreated={handleThreadCreated} />
        </div>

        <div>
          <button onClick={goToThread}>Go to Thread</button>
          <button onClick={goToThreadBeta}>Go to ThreadBeta</button>
          <button onClick={goToThreadTest}>Go to ThreadTest</button>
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
                  <Home_card
                    itemId={thread.threadId}
                    key={idx}
                    txt={thread.title}
                    handleDelete={handleDelete}
                    handleEdit={handleEdit}
                    onClick={() => navigate(`/threadview/${thread.spaceId}`)}
                  ></Home_card>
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
                <Home_spaceCreator onSpaceCreated={handleSpaceCreated} />
              </h5>
            </div>

            <div className=" flex-1 overflow-auto max-h-[300px]">
              <div className="grid grid-cols-1 gap-4 px-5 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
                {spaces.map((space, idx) => (
                  // card
                  <Home_card
                    itemId={space.spaceId}
                    key={idx}
                    txt={space.title}
                    handleDelete={handleDeleteSpace}
                    handleEdit={handleEditSpace}
                    onClick={() => navigate(`/threadview/${space.spaceId}`)}
                  ></Home_card>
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
