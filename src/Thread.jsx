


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
  const [scope_, setScope] = useState("");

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
  const [spaceNameModify, setSpaceNameModify] = useState(false);
  const spaceNameinputRef = useRef(null);

  //thread 관련
  const [threadArr, setThreadArr] = useState([]);

  const [modifiedThread, setModifiedThread] = useState(({ modifying: false, ThreadId: 0 }));
  const ThreadNameinputRef = useRef(null);


  // hilinkId , spaceId , title , color , createdAt
  const [hiLinks, setHiLinks] = useState([])
  // Hilink의 modify를 위한 변수 추가
  const [modifyHiLinkArr, SetModifyHiLinkArr] = useState([]);
  // Hilink의 userSummary modify를 위한 메모공간 추가
  const userSummaryTexts = useRef([]);
  const [hilinkColors, SetHilinkColors] = useState([]);


  // questionInput 관련
  const [questionInputValue, setquestioninputValue] = useState("");
  const [qnAPairArr, setqnAPairArr] = useState([]); // 나중에, 이전의 기록들을 []에 로드해와야 할듯.
  const [qnAPairArrRecent,setqnAPairArrRecent] = useState([]);
  const qnAPairArrRecentRef = useRef(qnAPairArrRecent);

  const [questionInvalid, setQuestionInvalid] = useState(false);




  // Space 이름 변경시
  const ModifyNewSpaceName = async () => {
    console.log(spaceNameModify)

    // patch를 함 -> 결괏값을 받아옴 -> 
    const axiosInstance = createAxiosInstance(auth);

    if (spaceNameinputRef.current) {
      const inputValue = spaceNameinputRef.current.value; // 입력된 값
      const patchInput = { title: inputValue };
      console.log(inputValue);
      await axiosInstance.patch(`/spaces/${space_id}`, patchInput).then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });
      spaceNameinputRef.current.value = ""; // 전송 후 input 초기화
      setSpaceNameNow(inputValue);

      await axiosInstance.get(`/spaces`).then((result) => {
        console.log(result.data);
        setSpaceArr(result.data);
      }).catch((e) => { console.log(e) });

      setSpaceNameModify(false);
    }

  }

  const ModifyNewThreadName = async (threadId) => {
    const axiosInstance = createAxiosInstance(auth);

    if (ThreadNameinputRef.current) {
      const inputValue = ThreadNameinputRef.current.value; // 입력된 값
      const patchInput = { title: inputValue };
      console.log(inputValue);
      await axiosInstance.patch(`/threads/${threadId}`, patchInput).then((result) => {
        console.log(result.data)
        ThreadNameinputRef.current.value = ""; // 전송 후 input 초기화
      })
        .catch((e) => { console.log(e) });

      await axiosInstance.get(`/threads?spaceId=${space_id}`).then((result) => {
        console.log(`space_id: ${space_id}`)
        console.log(result.data);
        setThreadArr(result.data);

        setModifiedThread(({ modifying: false, modifyId: 0 }))
        //console.log(modifyThreadArr);

      }).catch((e) => { console.log(e) });

    }

  }


  const resetqnArrRecent = () => {
    setqnAPairArrRecent([]);
    qnAPairArrRecentRef.current=[];
  }


  // 하이링크뷰, 그래프뷰 결정 관련
  const [hiLinkOrGraphView, sethiLinkOrGraphView] = useState("HiLink");
  const colorEventOfSelecting = (my, what) => {
    if (my == what) {
      return "#ccc";
    }
    else return "white";
  };
  const selectThreadOrGraphView = (name) => {
    sethiLinkOrGraphView(name);
  };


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

      try{
      /* 1) auth, space_id가 없다면 return. */
      if (!auth || !space_id) return;
      console.log("space_id 정보 새롭게 가져오기")
      //console.log(auth)
      //console.log(space_id)
      //console.log(searchParams)

      //console.log("hihi");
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


  useEffect(()=>{
    qnAPairArrRecentRef.current=qnAPairArrRecent;
  },[qnAPairArrRecent])

  useEffect(()=>{console.log(qnAPairArr)},[qnAPairArr])

  // (초기) space_id에 대응하는 thread들 불러오기
  useEffect(() => {
    console.log("space_id에 대응하는 thread들 불러오기")
    const axiosInstance = createAxiosInstance(auth);
    console.log(space_id);
    axiosInstance.get(`/threads?spaceId=${space_id}`).then((result) => {
      console.log(`space_id: ${space_id}`)
      console.log(result.data);
      setThreadArr(result.data);

      setModifiedThread(({ modifying: false, modifyId: 0 }))
      //console.log(modifyThreadArr);



    }).catch((e) => { console.log(e) });
    // auth 추가 안하면 thread list가 갱신이 안됨. 근데 useSearchParam 하기 전엔 잘 됐는데, 뭐가 다른건지 모르겠(25-03-03)
  }, [spaceId])


  /*SpaceNameModify가 true-> false로 바꼈을 때 spaceName fatch하기.*/
  useEffect(() => {
    console.log("spaceNameModify 바뀜")


  }, [spaceNameNow])


  //searchParams를 받아온 이후, 그 searchParam들을 useState로 관리하는 목적 
  /*useEffect(() => {
    setThreadId(thread_id);
    setScope(scope);

  }, [searchParams])*/




  // (초기) 하이링크 조회하기
  useEffect(() => {
    console.log("초기 하이링크 조회하기")
    const axiosInstance = createAxiosInstance(auth);
    const GetHilinks_Global = async () => {

      let wholeHilinksOfSpace = [];
      let hilinkLists = [];

      const setHiLinksF = () => {
        console.log(hilinkLists)
        setHiLinks(hilinkLists);
      }

      await axiosInstance.get(`/hilinks?spaceId=${space_id}`).then(
        (result) => {
          //console.log(result)
          console.log(1)
          wholeHilinksOfSpace = result.data;
        }).catch((e) => { console.log(e) });

      const promises = wholeHilinksOfSpace.map(async item => {
        await axiosInstance.get(`/hilinks/${item.hilinkId}`).then(
          (data_element) => {
            //console.log(result)
            console.log(2)
            hilinkLists.push(data_element.data)
          }
        ).catch((e) => { console.log(e) });
      })
      const results = await Promise.all(promises);
      console.log(results);

      console.log(3)
      setHiLinksF();

    }

    const GetHilinks_Local = async () => {

      let HilinksOfThread = [];
      let hilinkLists = [];

      const setHiLinksF = () => {
        console.log(hilinkLists)
        setHiLinks(hilinkLists);
      }

      await axiosInstance.get(`/hilinks/thread/${thread_id}`).then(
        (result) => {
          console.log(result)
          console.log(1)
          HilinksOfThread = result.data;
        }).catch((e) => { console.log(e) });



      const promises = HilinksOfThread.map(async item => {
        await axiosInstance.get(`/hilinks/${item.hilinkId}`).then(
          (data_element) => {
            //console.log(result)
            console.log(2)
            hilinkLists.push(data_element.data)
          }
        ).catch((e) => { console.log(e) });
      })
      const results = await Promise.all(promises);
      console.log(results);

      console.log(3)
      setHiLinksF();


    }

    console.log("하이링크 조회중?")



    if (scope == "global") {
      if (!spaceId) return;
      GetHilinks_Global();
    }
    else {
      if (scope == "local" || scope === null) {
        console.log(spaceId);
        console.log(!spaceId);
        console.log(threadId);
        console.log(!threadId);
        console.log(!spaceId || !threadId);
        // spaceId

        if (thread_id === null) {
          console.log("threadId===null이 true")
          setHiLinks([]);
          return;
        }

        if (!spaceId || !thread_id) return;



        GetHilinks_Local();
      }
    }


  }, [spaceId, searchParams])


  // 초기 hilink 설정 및 hiLink목록이 바뀔때 => userSummaryTexts, color 초기설정
  useEffect(() => {
    console.log("사이지점 2")
    console.log(hiLinks)
    SetModifyHiLinkArr(Array.from({ length: hiLinks.length }, (_, i) => ({
      hilink_id: hiLinks[i].hilinkId,
      modifyContentMode: false,
      modifyTitleMode: false,
    })));

    userSummaryTexts.current = (Array.from({ length: hiLinks.length }, (_, i) => ({
      hilink_id: hiLinks[i].hilinkId,
      userSummaryText: hiLinks[i].userSummary
    })));

    /*console.log(
 
      (Array.from({ length: hiLinks.length }, (_, i) => ({
        hilink_id: hiLinks[i].hilinkId,
        color: hiLinks[i].color
      })))
    )*/

    SetHilinkColors((Array.from({ length: hiLinks.length }, (_, i) => ({
      hilink_id: hiLinks[i].hilinkId,
      color: hiLinks[i].color
    }))));
    //console.log(hilinkColors);

    console.log(userSummaryTexts.current);

  }, [hiLinks])

  // modify를 '취소'할 때 => 해당 hilink의 color를 원본의 color로 다시 바꿔옴.
  useEffect(() => {

  }, [/*modify를 중지하고자 하는 hilink의 ID*/])

  const createBox = (qnAPairArr, setqnAPairArr) => {
    console.log();

  }

  // 통신을 통해 얻는 대화 내용들은 Recent에 담기
  useEffect(() => {
    if (!socket) return;


    // response가 chat-response일 때의 동작.
    const showAIChat = (response) => {

      console.log(qnAPairArrRecent.length==0);
      if(qnAPairArrRecent.length!=0) {
        console.log(qnAPairArrRecent[qnAPairArrRecent.length - 1].type === "USER");
      console.log(qnAPairArrRecent[qnAPairArrRecent.length - 1].chatId != response.data.chatId);
      console.log(qnAPairArrRecent[qnAPairArrRecent.length - 1].chatId);
      console.log(response.data.chatId);
      }

      if (qnAPairArrRecent.length==0 || qnAPairArrRecent[qnAPairArrRecent.length - 1].type === "USER"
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
      if (qnAPairArrRecent.length==0 || qnAPairArrRecent[qnAPairArrRecent.length - 1].type === "AI"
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

        qnAPairArrCopied[qnAPairArrCopied.length - 1].references=response.data.references;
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
        <div className="sideBar">
          <div className='logoPlace'>

            <div class="inter-bold-text" style={{ color: '#3366CC', cursor: 'default', userSelect: 'none' }} >
              HiMind
            </div>
            {/*<button type="button" class = "btn btn-secondary closeSideBarButton" onClick={() => ChangeSideBar(sideBarOpened)}>←</button>*/}
          </div>

          <div className="sideSpaceRec">
            {/* Space modifying */}
            {spaceNameModify === false &&
              <>
                <div className="sideSpaceName">
                  {spaceNameNow}
                </div>

                <div class="dropdown">
                  <button class="btn" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <FontAwesomeIcon icon={faEllipsisV} size="x" style={{ justify_content: 'center', align_items: 'center' }} />
                  </button>
                  <ul class="dropdown-menu">
                    <li onClick={() => { setSpaceNameModify(true); }} ><a class="dropdown-item">Rename</a></li>
                    <li onClick={() => {
                      const axiosInstance = createAxiosInstance(auth);
                      axiosInstance.delete(`/spaces/${space_id}`).then((result) => {
                        console.log(result)
                        console.log('delete')
                        if (spaceArr.length === 1) {
                          //홈으로
                          console.log('1')
                          navigate("/");
                          resetqnArrRecent();
                        }
                        else if (spaceArr[0].spaceId === space_id) {
                          console.log('2')
                          changeSpaceParam(spaceArr[1].spaceId);
                          resetqnArrRecent();
                        }
                        else {
                          console.log('3')
                          changeSpaceParam(spaceArr[0].spaceId);
                          resetqnArrRecent();
                        }
                      }).catch((e) => { console.log(e) });
                    }}><a class="dropdown-item">Delete</a></li>
                    <li><a class="dropdown-item">Something else here</a></li>
                  </ul>
                </div>
              </>
            }
            {/* Space not modifying*/}
            {spaceNameModify === true && <input onBlur={ModifyNewSpaceName}
              onKeyDown={(e) => { if (e.key === 'Enter') ModifyNewSpaceName() }}
              ref={spaceNameinputRef} className="sideSpaceName"></input>
            }



          </div>

          <div className="findTextRec">
            <div className="findTextTab">
              <div classNAme="emptyBoxForFindTab"></div>
              <input className="inputText_f"></input>
              <button className="findTextButton">
                <FontAwesomeIcon icon={faMagnifyingGlass} size="x" style={{ justify_content: 'center', align_items: 'center' }} />
              </button>
            </div>
          </div>


          <div className="threadRec">
            <div className="threadEmpt" style={{ width: '5%', height: '100%' }}></div>
            <div className="threadLists">
              {
                threadArr.map(item => (

                  <>
                    {/* Thread modifying */}
                    {((modifiedThread.modifying === false) || (modifiedThread.modifying === true && modifiedThread.ThreadId !== item.threadId)) &&
                      <>
                        <div className="threadListRec" style={{ backgroundColor: colorEventOfSelecting(item.threadId, thread_id) }}>
                          <div key={item.threadId} className="threadList" onClick={() => { setSearchParams({ threadId: item.threadId }); resetqnArrRecent();}}>{item.title}</div>
                          <div class="dropdown">
                            <button class="btn" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                              <FontAwesomeIcon icon={faEllipsisV} size="x" style={{ justify_content: 'center', align_items: 'center' }} />
                            </button>
                            <ul class="dropdown-menu">
                              <li onClick={() => { setModifiedThread(({ modifying: true, Thread_id: item.threadId })) }} ><a class="dropdown-item">Rename</a></li>
                              <li onClick={async () => {

                                const axiosInstance = createAxiosInstance(auth);
                                await axiosInstance.delete(`/threads/${item.threadId}`).then((result) => {
                                  console.log(result)
                                  console.log('delete')
                                }).catch((e) => { console.log(e) });

                                await axiosInstance.get(`/threads?spaceId=${space_id}`).then((result) => {
                                  console.log(result.data);
                                  setThreadArr(result.data);

                                })

                              }}><a class="dropdown-item">Delete</a></li>
                              <li><a class="dropdown-item">Something else here</a></li>
                            </ul>
                          </div>
                        </div>
                      </>
                    }
                    {/* Thread not modifying */}
                    {modifiedThread.modifying === true && modifiedThread.ThreadId === item.threadId &&
                      <input onBlur={() => { ModifyNewThreadName(item.threadId) }}
                        onKeyDown={(e) => { if (e.key === 'Enter') { ModifyNewThreadName(item.threadId); } }}
                        ref={ThreadNameinputRef} className="threadList"></input>
                    }

                  </>
                ))
              }





            </div>
          </div>

          <div className="userInfo">

          </div>

        </div>
      </motion.div>

      <div className="workPlace">
        <nav className="headerTabContainer">


          <div class="dropdown">
            <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false" style={{ width: "11vw" }}>
              {spaceNameNow}
            </button>
            <ul class="dropdown-menu">

              {spaceArr.map(item => (
                <li key={item.spaceId}><a class="dropdown-item" onClick={() => { changeSpaceParam(item.spaceId); resetqnArrRecent(); }}>{item.title}</a></li>
              ))}
            </ul>
          </div>

          <button type="button" class="btn btn-secondary">View Control</button>


        </nav>

        <div className="layout">





          <div className="threadViewRec">
            {
              <button type="button" class="btn btn-secondary floating_" onClick={() => setIsOpen(!isOpen)}>
                {isOpen === true && "←"}{isOpen === false && "→"}</button>
            }

            {/*Chat View*/}
            {ShowChatView(auth, questionInputValue, setquestioninputValue, qnAPairArr, setqnAPairArr, qnAPairArrRecent,setqnAPairArrRecent, qnAPairArrRecentRef, socket, setSocket, thread_id)}

            <div className="adjustBar">|</div>


            <div className="hiLinkOrGraphRec">
              <div className="hiLinkOrGraphView">
                <div className="emptyBoxOnHiLinkOrGraph" style={{ width: '100%', height: '2%' }}></div>
                <div className="selectHiLinkOrGraphRec">
                  <div className="emptyBoxOnLeft" style={{ width: '3%' }}></div>
                  <button className="selectOneOnHiLinkAndGraphView hiLinkButton"
                    onClick={() => selectThreadOrGraphView("HiLink")}
                    style={{ backgroundColor: colorEventOfSelecting("HiLink", hiLinkOrGraphView) }}
                  > 하이링크</button>
                  <button className="selectOneOnHiLinkAndGraphView GraphButton"
                    onClick={() => selectThreadOrGraphView("Graph")}
                    style={{ backgroundColor: colorEventOfSelecting("Graph", hiLinkOrGraphView) }}
                  >지식 그래프</button>
                </div>
                {hiLinkOrGraphView === "HiLink" && ShowHiLinkView(auth, hiLinks, setHiLinks, modifyHiLinkArr, SetModifyHiLinkArr, userSummaryTexts, hilinkColors, SetHilinkColors)}
                {hiLinkOrGraphView === "Graph" && <ShowGraphView />}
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