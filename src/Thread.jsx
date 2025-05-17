


import { useNavigate, useParams, useSearchParams, useLocation } from "react-router-dom";

import classNames from "classnames";

import React from 'react';
import { useState, useRef, useEffect } from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBold, faEllipsisV, faPlus } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import * as data from "./data";
import { height, width } from "@fortawesome/free-solid-svg-icons/fa0";

import ShowChatView from "./components_ysh/Thread_chatview"
import ShowHiLinkView from "./components_ysh/Thread_hilinkview/Show_HilinkView"

import vis from 'vis';

import createAxiosInstance from "./API/createAxiosInstance.jsx";

import { useAuth } from "react-oidc-context";

import axios from "axios";

import { motion } from "framer-motion";

import Study_Card from "./pages/Home/Study_Card.jsx";

// spaceId : b66aed52-9cb0-4e51-8587-1b295a026a44

// ID: team.jssl.gp@gmail.com
// PW: LqoTc&4zqgcJwcye9^wi

//const testPost = { _initialChat: "킹콩캉콩" };
//axiosInstance.post("/threads", testPost).then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
//const testPatch = { title: "Patch Test" };
//axiosInstance.patch("/threads/5dd43dbb-b779-4405-ab75-75d2f89e64a6", testPatch).then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
//axiosInstance.get("/spaces").then((result)=>{setSpaceArr(result.data); console.log(result.data)}).catch((e)=>{console.log(e)});
//axiosInstance.delete("/threads/518dda3d-7e46-4ae9-8763-47de54661a69").then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});


function Thread() {

  const auth = useAuth();
  const navigate = useNavigate();
  console.log(auth);
  console.log(auth.user?.access_token);
  const { space_id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const thread_id = searchParams.get("threadId");
  const scope = searchParams.get("scope");

  const [spaceId, setSpaceId] = useState("");
  const [threadId, setThreadId] = useState("");

  const [cards, setCards] = useState(data.cards_data);


  // 웹소켓

  const [socket, setSocket] = useState();

  // 홈 화면 쿼리바를 통해서 넘어온 질문 내용_2025/3/10 추가
  const location = useLocation();
  const initialChat = location.state?.initialChat;
  console.log(initialChat); // state로 받은 값 출력


  ///// 너비 관련 컨트롤
  // 사이드바 닫기 컨트롤

  const [isOpen, setIsOpen] = useState(true);
  const ChangeSideBar = (opened) => setSideBarOpened(!opened);
  const ChangeFlexPercentOfSideBar = (opened, percent) => {
    if (opened) return percent
    else return 0
  }

  // Space 관련
  const [spaceArr, setSpaceArr] = useState([]);
  const [spaceNameNow, setSpaceNameNow] = useState();
  const [threadNameNow, setThreadNameNow] = useState();

  //thread 관련
  const [threadArr, setThreadArr] = useState([]);

  const [modifiedThread, setModifiedThread] = useState(({ modifying: false, ThreadId: 0 }));
  const ThreadNameinputRef = useRef(null);





  // questionInput 관련
  const [questionInputValue, setquestioninputValue] = useState("");
  const [qnAPairArr, setqnAPairArr] = useState([]); // 나중에, 이전의 기록들을 []에 로드해와야 할듯.
  const [qnAPairArrRecent, setqnAPairArrRecent] = useState([]);
  const qnAPairArrRecentRef = useRef(qnAPairArrRecent);

  const [questionInvalid, setQuestionInvalid] = useState(false);


  const resetqnArrRecent = () => {
    setqnAPairArrRecent([]);
    setqnAPairArr([]);
    qnAPairArrRecentRef.current = [];
  }



  //**************       useEffect들       ****************/

  // join 보내는 메서드. Websocket open시 자동 실행됨.
  const TestWebSocketSendJoin = (socket) => {
    console.log("소켓 Send 테스트");

    const joinBody = {
      "service": "thread",
      "action": "join",
      "payload": {
        "threadId": thread_id
      }
    }

    console.log(socket);

    socket.send(JSON.stringify(joinBody));
  }

  // (초기) space_id 정보 새롭게 가져오기 & threadArr 가져오기기
  useEffect(() => {
    const getSpaceNameAndThreadsArr = async () => {

      try {
        /* 1) auth, space_id가 없다면 return. */
        if (!auth || !space_id) return;
        console.log("space_id 정보 새롭게 가져오기")

        const axiosInstance = createAxiosInstance(auth);

        /* 2) spaceName 가져오기 */
        const result1 = await axiosInstance.get("/spaces").then((result) => {
          setSpaceArr(result.data); console.log(result.data);
          // setSpaceArr의 결과가 바로 반영되지 않으므로, 일단result.data.find(...) 로 함-
          setSpaceNameNow(result.data.find((element) => element.spaceId === space_id).title)
          console.log(result.data.find((element) => element.spaceId === space_id));
          console.log(space_id);

          if (space_id != spaceId) setSpaceId(space_id);
        });

        /* 3) threadArr 가져올 수 있는지 확인하여, (가져올 수 있다면)가져오기*/

        // thread_id가 있는지 없는지 확인하여,
        // 1) 없다면 나가고 2) 있다면 데이터 가져오기
        if (thread_id == null) return;
        console.log("getSpaceNameAndThreadsArr 테스트")
        const result2 = await axiosInstance.get(`/threads/${thread_id}/chats`).then((result) => {

          console.log(result);
          setqnAPairArr(result.data.reverse())  // 일단 내가 임의로 뒤집음.

        });
        //searchParams로부터 triger가 되어 thread_id를 얻게 된다면면
        //  if (thread_id != null) setThreadId(thread_id);
        //  console.log(thread_id)
        //}


        /* 웹소켓 처리 */
        const socket_ = new WebSocket("wss://ws-dev.gp.jssl.kr/", ["access_token", auth.user?.access_token])

        setSocket(socket_)
        //console.log(thread_id);

        socket_.onopen = () => {
          console.log("웹소켓 연결")
          TestWebSocketSendJoin(socket_);
        };
        socket_.onerror = (err) => {
          console.error("웹소켓 에러 발생!", err);
        };
        socket_.onclose = () => {
          setSocket(null);
          console.log("웹소켓 연결 종료");
        };
      } catch (e) {
        console.error(e);
      }

    }

    getSpaceNameAndThreadsArr();
    console.log("QnA Arr 리셋")
  }, [auth, space_id, searchParams]);


  useEffect(() => {
    qnAPairArrRecentRef.current = qnAPairArrRecent;
  }, [qnAPairArrRecent])

  // (초기) space_id에 대응하는 thread들 불러오기
  useEffect(() => {
    console.log("space_id에 대응하는 thread들 불러오기")
    const axiosInstance = createAxiosInstance(auth);
    console.log(space_id);
    axiosInstance.get(`/threads?spaceId=${space_id}`).then((result) => {
      setThreadArr(result.data);
      setModifiedThread(({ modifying: false, modifyId: 0 }))
      const changedThreadName = result.data.find((element) => element.threadId === thread_id)?.title
      console.log(changedThreadName);
      if (changedThreadName == undefined) {
        setThreadNameNow("미지정");
      }
      else {
        setThreadNameNow(changedThreadName)
      }
    }).catch((e) => { console.log(e) });
  }, [spaceId, searchParams])


  // 통신을 통해 얻는 대화 내용들은 Recent에 담기
  useEffect(() => {
    if (!socket) return;


    // response가 chat-response일 때의 동작.
    const showAIChat = (response) => {

      console.log(qnAPairArrRecent.length == 0);
      if (qnAPairArrRecent.length != 0) {
        console.log(qnAPairArrRecent[qnAPairArrRecent.length - 1].type === "USER");
        console.log(qnAPairArrRecent[qnAPairArrRecent.length - 1].chatId != response.data.chatId);
        console.log(qnAPairArrRecent[qnAPairArrRecent.length - 1].chatId);
        console.log(response.data.chatId);
      }

      if (qnAPairArrRecent.length == 0 || qnAPairArrRecent[qnAPairArrRecent.length - 1].type === "USER"
        && qnAPairArrRecent[qnAPairArrRecent.length - 1].chatId != response.data.chatId)
      // 바로 위에 있는 대화 내용이 User이고(전제) 바로 앞의 대화 덩어리와 chatId가 다르면
      {
        const newChat = {
          chatId: response.data.chatId,
          content: response.data.partialContent,
          createdAt: new Date().toISOString(),
          references: null,
          spaceId: spaceId,
          threadId: thread_id,
          type: "AI"
        }

        console.log(newChat);
        qnAPairArrRecentRef.current = [...qnAPairArrRecentRef.current, newChat];
        setqnAPairArrRecent(() => [...qnAPairArrRecentRef.current, newChat])
        console.log(qnAPairArrRecentRef.current)
      }

      // if : 받은 애의 chatId가 바로 위의 배열과 같다면
      // content의 뒤에 정보 추가하여 넣기
      if (qnAPairArrRecent.length == 0 || qnAPairArrRecent[qnAPairArrRecent.length - 1].type === "AI"
        && qnAPairArrRecent[qnAPairArrRecent.length - 1].chatId == response.data.chatId)
      // 바로 위에 있는 대화 내용이 AI이고(전제) 바로 앞의 대화 덩어리와 chatId가 같으면
      {
        // content의 뒤에 정보 추가하여 넣기
        const qnAPairArrCopied = [...qnAPairArrRecentRef.current];
        qnAPairArrCopied[qnAPairArrCopied.length - 1].references += response.data.references;
        setqnAPairArrRecent(qnAPairArrCopied);
      }
      //if (!isEnded) {
      //
      //  }
    }


    socket.onmessage = (event) => {
      console.log("받은 메시지:", event.data);
      const response = JSON.parse(event.data); // 서버 응답을 JSON으로 변환
      // 응답 처리 로직 추가

      console.log(response)

      // 0) Join
      if (response.event == "join") {
        // isInboxEmpty: false 이면 채팅 입력기능 꺼놔야 함.

        //setChatting((prevItems) => [...prevItems, response.data.partialContent])
      }

      // 1) 챗 답장
      if (response.event == "chat-response") {
        console.log(response.partialContent);

        showAIChat(response)
      }

      // 2) 챗 정보
      if (response.event == "chat-info") {
        // 원래대로라면 chatId 확인해서 넣어야 하지만, 아직 프론트 미반영이므로 최근 AI챗에 넣도록 함.
        // (나중에 수정해야 함.)
        console.log(qnAPairArrRecentRef.current);

        const qnAPairArrCopied = [...qnAPairArrRecentRef.current];
        //qnAPairArrCopied[qnAPairArrCopied.length - 1].content += response.data.partialContent;

        console.log(qnAPairArrCopied);
        console.log(response.data);

        qnAPairArrCopied[qnAPairArrCopied.length - 1].references = response.data.references;
        setqnAPairArrRecent(qnAPairArrCopied);

      }

    };

  }, [socket]);

  const changeSpaceParam = (spaceId) => {
    const newSpaceId = spaceId;
    // 새로운 URL로 이동 (Params 변경)
    navigate(`/threadview/${newSpaceId}`);
  };


  return (

    <div className="background">

      <motion.div
        initial={false}
        animate={{ maxWidth: isOpen ? "300px" : "0px", opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden sideBarRec"
      >

        <div className="w-64 min-h-screen bg-white shadow-md flex flex-col">
          {/* Logo */}
          <div className="p-4">
            <div className="font-bold text-[#36C] text-[24px]">HiMind</div>
          </div>

          {/* Home button */}
          <div className="p-4 flex items-center ">
            <div className="w-full p-2 hover:bg-gray-100 rounded cursor-pointer" onClick={() => { navigate("/") }}>
              🏠홈
            </div>
          </div>

          {/* Spaces section */}
          <div className="mt-4 px-4">
            <div className="text-sm text-gray-500">스페이스</div>

            {/* Space items */}

            <div className="mt-2 p-2 flex items-center hover:bg-gray-100 rounded cursor-pointer">
              <div>💻네트워크</div>
            </div>
            <div className="mt-1 p-2 flex items-center hover:bg-gray-100 rounded cursor-pointer">
              <div>🤖딥러닝</div>
            </div>

            {spaceArr.map(item => {
              return <div className="mt-2 p-2 flex items-center hover:bg-gray-100 rounded cursor-pointer"
                onClick={() => { changeSpaceParam(item.spaceId); resetqnArrRecent(); }}>
                <div>{item.title}</div>
              </div>
            })}

          </div>

          {/* User section - bottom of sidebar */}
          <div className="mt-auto p-4 flex items-center gap-[18px]">
            <div className="h-[45px] w-[45px] bg-[#C2D6FF] rounded-full flex items-center justify-center mr-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="33"
                viewBox="0 0 32 33"
                fill="none"
              >
                <path
                  d="M6.49039 28.1827C6.49039 23.1643 10.5586 19.0962 15.5769 19.0962C20.5953 19.0962 24.6635 23.1643 24.6635 28.1827M20.7692 10.0096C20.7692 12.8773 18.4445 15.2019 15.5769 15.2019C12.7093 15.2019 10.3846 12.8773 10.3846 10.0096C10.3846 7.142 12.7093 4.81732 15.5769 4.81732C18.4445 4.81732 20.7692 7.142 20.7692 10.0096Z"
                  stroke="black"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div className="text-[#000] text-[20px] font-[400]">{auth.isAuthenticated==true && auth.user.profile.name}</div>
          </div>
        </div>
      </motion.div>

      <div className="workPlace">
        <nav className="headerTabContainer">

          <div className="w-1/2 h-[5vh] flex items-center justify-start">
            <div className="h-[90%] ml-4 mr-4  rounded flex items-center justify-center text-center min-w-[150px] max-w-[300px] px-3  border select-none cursor-default text-gray-600 truncate overflow-hidden whitespace-nowrap">
                {spaceNameNow}
            </div>
            <button className="bg-transparent pl-[30px] min-w-[150px] max-w-[500px] h-[90%] ml-4 mr-4 rounded flex items-center justify-center text-center truncate overflow-hidden whitespace-nowrap " data-bs-toggle="dropdown" aria-expanded="false" style={{ fontWeight: 'bold' }}>
              {threadNameNow}
            </button>
            <ul class="dropdown-menu">

              {threadArr.map(item => (
                <li key={item.threadId} className="cursor-default"><a class="dropdown-item" onClick={() => { setSearchParams({ threadId: item.threadId }); resetqnArrRecent(); }}>{item.title}</a></li>
              ))}
            </ul>
            <div>

            </div>
          </div>

          <div className="w-1/2 h-[5vh] flex justify-end items-center">
            <button type="button" className="btn btn-secondary !mr-2 !ml-2" style={{ backgroundColor: '#3366CC', fontWeight: 'bold' }}>그래프 뷰로 이동</button>
          </div>

        </nav>

        <div className="layout">





          <div className="threadViewRec">
            {
              <button type="button" class="btn btn-secondary floating_" onClick={() => setIsOpen(!isOpen)}>
                {isOpen === true && "←"}{isOpen === false && "→"}</button>
            }

            {/*Chat View*/}
            {ShowChatView(auth, questionInputValue, setquestioninputValue, qnAPairArr, setqnAPairArr, qnAPairArrRecent, setqnAPairArrRecent, qnAPairArrRecentRef, socket, setSocket, thread_id)}

            <div className="adjustBar"> </div>


            <div className="hiLinkOrGraphRec">
              <div className="hiLinkOrGraphView">
                <div className="emptyBoxOnHiLinkOrGraph" style={{ width: '100%', height: '2%' }}></div>


                <div className="w-full h-[80%] flex flex-col items-start">

                  {cards.map((cards, idx) => (
                    <div className="w-full bg-white p-[21px] rounded-lg flex-col ">
                      <div className="text-[20px] text-[#000] font-[700] mb-[20px] break-words whitespace-normal">
                        {cards.title}
                      </div>
                      <ul className="list-disc text-[14px] text-[#000] font-[400] break-words whitespace-normal">
                        {cards.cardlinks.map((link, idx) => (
                          <li key={idx}>{link.content}</li>
                        ))}
                      </ul>

                      <div className="w-full flex justify-end">
                        <button className="px-4 py-1 border border-gray-300 rounded text-gray-500 text-sm">
                          요약 생성
                        </button>
                        <button className="px-4 py-1 border border-gray-300 rounded text-gray-500 text-sm">
                          수정
                        </button>
                      </div>

                    </div>


                  ))}



                </div>







              </div>

            </div>
          </div>


        </div>

      </div >

    </div>
  );
}


function ShowGraphView() {

  var container = useRef(null);

  var nodes = new vis.DataSet([
    { id: 1, label: "Node 1" },
    { id: 2, label: "Node 2" },
    { id: 3, label: "Node 3" },
    { id: 4, label: "Node 4" },
    { id: 5, label: "Node 5" },
  ]);

  // create an array with edges
  var edges = new vis.DataSet([
    { from: 1, to: 3 },
    { from: 1, to: 2 },
    { from: 2, to: 4 },
    { from: 2, to: 5 },
    { from: 3, to: 3 },
  ]);

  // create a network
  var data = {
    nodes: nodes,
    edges: edges,
  };
  var options = {
    autoResize: true,
    height: '549px',
    width: '500px',
    interaction: { hover: true },
    manipulation: {
      enabled: true,
      initiallyActive: true,
      addNode: true,
      addEdge: true,
      editNode: undefined,
      editEdge: true,
      deleteNode: true,
      deleteEdge: true,
    }
  }



  useEffect(() => {
    if (container.current) {
      // vis.Network 생성
      new vis.Network(container.current, data, options);
    }
  }, []);

  return (
    <>
      <div className="graphView">
        <div ref={container}></div>
      </div>
    </>
  );
}


function ShowHiLinkModifyView(item) {
  return <div className="hiLinkContents">
    <div className="hiLinkHighlightRec">
      <div className="hiLinkHighlightMeta">

        <div>
          <span style={{ fontWeight: "bold", backgroundColor: item.hilinkColor }}>하이라이트</span>
        </div>

        <button type="button" class="btn btn-secondary btn-circle"> <FontAwesomeIcon icon={faPlus} style={{ fontSize: '15px' }} />
        </button>
      </div>
      <div className="hiLinkHighlightContents">

        {item.highlights.map(oneHighlight => (
          <>
            <div>{oneHighlight.content}</div>
            <button type="button" class="btn btn-secondary"> 삭제 </button>
          </>
        ))}

      </div>
    </div>
    <div className="hiLinkAiSummaryRec">
      <div className="hiLinkAiSummaryMeta">
        <p><span style={{ fontWeight: "bold", backgroundColor: item.hilinkColor }}>Ai 요약</span></p>
      </div>
      <div className="hiLinkAiSummaryContent">{item.hilinkAiSummary}</div>

    </div>
    <div className="hiLinkUserSummaryRec">
      <div className="hiLinkUserSummaryMeta">
        <p><span style={{ fontWeight: "bold", backgroundColor: item.hilinkColor }}>메모</span></p>
      </div>
      <div className="hiLinkUserSummaryContent">{item.hilinkUserSummary}</div>
    </div>
  </div>
}





export default Thread;