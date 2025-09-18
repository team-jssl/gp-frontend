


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

import * as data from "./etc_ysh/data.jsx";

import ShowChatView from "./etc_ysh/Thread_chatview.jsx"
import ShowHiLinkView from "./Never_Used/Show_HilinkView.jsx"


import createAxiosInstance from "../API/createAxiosInstance.jsx";

import { useAuth } from "react-oidc-context";



import Sidebar from "../pages/Home/Sidebar.jsx";

import ring from '../assets/ring-resize.svg';

import Cards_Info from "../pages/Space/Cards/Cards_Info.jsx";

// spaceId : b66aed52-9cb0-4e51-8587-1b295a026a44

// ID: team.jssl.gp@gmail.com
// PW: LqoTc&4zqgcJwcye9^wi
// merge 전에 setInterval 조절하기

//const testPost = { _initialChat: "킹콩캉콩" };
//axiosInstance.post("/threads", testPost).then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
//const testPatch = { title: "Patch Test" };
//axiosInstance.patch("/threads/5dd43dbb-b779-4405-ab75-75d2f89e64a6", testPatch).then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
//axiosInstance.get("/spaces").then((result)=>{setSpaceArr(result.data); console.log(result.data)}).catch((e)=>{console.log(e)});
//axiosInstance.delete("/threads/518dda3d-7e46-4ae9-8763-47de54661a69").then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});


function Thread() {

  const auth = useAuth();
  const navigate = useNavigate();
  //console.log(auth);
  //console.log(auth.user?.access_token);
  const { space_id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const thread_id = searchParams.get("threadId");
  const scope = searchParams.get("scope");

  const [spaceId, setSpaceId] = useState("");
  const [threadId, setThreadId] = useState("");

  const [cards, setCards] = useState([]);


  // 웹소켓

  const [socket, setSocket] = useState();
  const socketRef = useRef();

  // 홈 화면 쿼리바를 통해서 넘어온 질문 내용_2025/3/10 추가
  const location = useLocation();
  const initialChat = location.state?.initialChat;
  //console.log(initialChat); // state로 받은 값 출력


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
  const [isSpaceNameModifying, setIsSpaceNameModifying] = useState(false);
  const [spaceNameInputValue, setSpaceNameInputValue] = useState("");

  const handleSpaceNameInputChange = (e) => {
    setSpaceNameInputValue(e.target.value);
  };

  const handleThreadNameInputChange = (e) => {
    setThreadNameInputValue(e.target.value);
  };




  // Drag Event 관련
  const [showDropdown, setShowDropdown] = useState(false);
  const [isDraggedAndClicked, setisDraggedAndClicked] = useState(false);
  const [SelectedTextAndChatId, setSelectedTextAndChatId] = useState({ "chatId": "", "text": "" });
  const [confirmedTextAndChatId, setconfirmedTextAndChatId] = useState({ "chatId": "", "text": "" });
  const [isDraggedChatModalOpen, setisDraggedChatModalOpen] = useState(false);
  const cardIdForAddingText = useRef("");
  // 정보 추가하기 -> 버튼 클릭 시 나오는 TextArea의 Ref
  const cardlinkInputTextareaRef = useRef(null);
  // 정보 추가하기 -> 버튼 클릭 시 나오는 Modal의 Ref
  const cardlinkTextInputModalRef = useRef(null);

  const [cardlinkTextInputValue, setcardlinkTextInputValue] = useState("");

  const handleCardlinkTextInputChange = (e) => {
    setcardlinkTextInputValue(e.target.value);
  };

  const addCardlinks = async (card) => {
    try {
      const axiosInstance = createAxiosInstance(auth);

      /* 1) 특정 card에 드래그된 text */
      const result1 = await axiosInstance.post(`/cards/${card.cardId}/cardlinks`, {
        "chatId": confirmedTextAndChatId.chatId,
        "content": cardlinkTextInputValue
      }).then((result) => {
        console.log(result);
      });

      /* 2) card정보 재조회 */
      const result3 = await axiosInstance.get(`/cards/by-space?spaceId=${space_id}`).then((result) => {
        console.log(result.data);
        setCards(result.data);
      }).catch((e) => { console.log(e); setCards([]); });
      /*const result2 = await axiosInstance.get(`/cards/${card.cardId}`).then((result) => {
        setCards((prevCards) =>
          prevCards.map((c) =>
            c.cardId === card.cardId ? result.data : c
          )
        );
      }).catch((e) => { console.log(e) });*/

      setisDraggedAndClicked(false);
    } catch (e) {
      console.error(e);
    }

  }

  //func();

  //thread 관련
  const [threadArr, setThreadArr] = useState([]);

  const changeSpaceName = () => {

    const axiosInstance = createAxiosInstance(auth);

    axiosInstance.patch(`/spaces/${space_id}`, {
      "title": spaceNameInputValue
    }).then((result) => {
      setSpaceNameNow(spaceNameInputValue);
      setIsThreadRenameModalOpen(false);
    });

  }



  const renameThread = () => {
    //setIsThreadNameModifying(true);

    setIsThreadRenameModalOpen(true);
  }

  const changethreadName = () => {

    const axiosInstance = createAxiosInstance(auth);

    axiosInstance.patch(`/threads/${thread_id}`, {
      "title": threadNameInputValue
    }).then((result) => {
      setThreadNameNow(threadNameInputValue);
      setIsThreadNameModifying(false);
    });

  }


  const [modifiedThread, setModifiedThread] = useState(({ modifying: false, ThreadId: 0 }));
  const ThreadNameinputRef = useRef(null);

  const [isThreadNameModifying, setIsThreadNameModifying] = useState(false);
  const [isThreadRenameModalOpen, setIsThreadRenameModalOpen] = useState(false);
  const [isThreadDeleteModalOpen, setIsThreadDeleteModalOpen] = useState(false);

  const [threadNameInputValue, setThreadNameInputValue] = useState("");

  // Scroll 관련
  const scrollRef = useRef(null);
  const bottomRef = useRef(null);
  const isPaginationLoading = useRef(false);
  const chatPageRef = useRef(1);

  // questionInput 관련
  const newChat = useRef(false);

  const [questionInputValue, setquestioninputValue] = useState("");
  const [qnAPairArr, setqnAPairArr] = useState([]); // 나중에, 이전의 기록들을 []에 로드해와야 할듯.
  const qnAPairArrRef = useRef([]);
  const [qnAPairArrRecent, setqnAPairArrRecent] = useState([]);
  const qnAPairArrRecentRef = useRef(qnAPairArrRecent);
  const offsetRef = useRef(0);

  const [questionInvalid, setQuestionInvalid] = useState(false);
  const [zoomingChatId, setZoomingChatId] = useState({
    chatId: "", count: 0, behavior: "smooth"
  });
  const zoomingChatIdRef = useRef({
    chatId: "", count: 0, behavior: "smooth"
  })

  const [isChatAvailable, setisChatAvailable] = useState(true);
  const [isChatLoading, setisChatLoading] = useState(false);
  const isChatLoadingRef = useRef(false);

  const [chatStreamed, setchatStreamed] = useState([]);
  const chatStreamedRef = useRef([]);

  const [ischatStarted, setischatStarted] = useState(false);
  const ischatStartedRef = useRef(false);

  const resetqnArrRecent = () => {
    setqnAPairArrRecent([]);
    setqnAPairArr([]);
    setchatStreamed([]);
    setisChatAvailable(true);
    setischatStarted(false);
    setisChatLoading(false);
    qnAPairArrRecentRef.current = [];
    qnAPairArrRef.current = [];
    chatStreamedRef.current = [];
    ischatStartedRef.current = false;
    chatPageRef.current = 1;
    offsetRef.current = 0;
  }

  // Card 관련
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [isCardModalEditMode, setIsCardModalEditMode] = useState(false);
  const cardId = useRef("");
  const cardRef = useRef({})
  const [card_references, setCard_References] = useState({}); // 상태로 관리

  const [intervalSpace, setIntervalSpace] = useState(null);
  const intervalRef = useRef(null);

  // CardModal
  const [cardModal, setCardModal] = useState(
    {
      title: "",
      aiSummary: "",
      cardlinks: []
    }
  );

  const [isCardTitleEditting, setIsCardTitleEditting] = useState(false)
  const [newCardTitle, setNewCardTitle] = useState("");
  const [isCardLoading, setisCardLoading] = useState(false);
  const isCardLoadingRef = useState(false);


  //**************       useEffect들       ****************/

  // ESC KeyDown시의 효과들
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape") {
        // ESC 누르면 상태값 변경
        setisDraggedAndClicked(false);
        setShowDropdown(false);


        const selection = window.getSelection();
        if (selection) {
          selection.removeAllRanges();
        }
      }
    };

    window.addEventListener("keydown", handleEsc);

    // cleanup (컴포넌트 unmount 시 이벤트 제거)
    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  // 정보 추가하기 -> 클릭 시 나오는 TextArea의 조작
  /*useEffect(() => {

    cardlinkTextInputModalRef

    if (cardlinkInputTextareaRef.current != null) {
      cardlinkInputTextareaRef.current.style.height = "auto";
      cardlinkInputTextareaRef.current.style.height = `${cardlinkInputTextareaRef.current.scrollHeight}px`;
    }
  }, [cardlinkTextInputValue])*/

  useEffect(() => {

    // 1) cardlinkTextInputRef와 cardlinkInputTextareaRef가 모두 존재 하는지 확인
    // 2) cardlinkInputTextareaRef의 높이가 변했을 때 -> 모달 높이가 화면의 90%를 넘지 않는다면 또는 textarea의 높이가 화면의 80%를 넘지 않는다면 -> [InputRef의 크기를 바꿈.]

    if (cardlinkInputTextareaRef.current != null && cardlinkTextInputModalRef != null) {

      //cardlinkInputTextareaRef.current.style.height = "auto";
      //const maxModalHeight = window.innerHeight * 0.9; // 화면 높이의 90%
      const maxTextareaHeight = window.innerHeight * 0.7; // 화면 높이의 70%

      //console.log(cardlinkTextInputModalRef.current.getBoundingClientRect().height);
      //console.log(maxModalHeight);
      console.log(cardlinkInputTextareaRef.current.scrollHeight);
      console.log(maxTextareaHeight)

      if (/*cardlinkTextInputModalRef.current.getBoundingClientRect().height >= maxModalHeight &&*/ cardlinkInputTextareaRef.current.scrollHeight >= maxTextareaHeight) {
        cardlinkInputTextareaRef.current.style.height = `${maxTextareaHeight}px`
      }
      else {
        cardlinkInputTextareaRef.current.style.height = `${cardlinkInputTextareaRef.current.scrollHeight}px`;
      }
    }
  }, [cardlinkTextInputValue]);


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

    //console.log(socket);

    socket.send(JSON.stringify(joinBody));
  }

  // (초기) space_id 정보 새롭게 가져오기 & threadArr 가져오기
  useEffect(() => {

    const getSpaceNameAndThreadsArr = async () => {

      try {
        /* 1) auth, space_id가 없다면 return. */
        if (!auth || !space_id) return;
        console.log("space_id 정보 새롭게 가져오기")
        resetqnArrRecent();

        const axiosInstance = createAxiosInstance(auth);

        /* 2) spaceName 가져오기 */
        const result1 = await axiosInstance.get("/spaces").then((result) => {
          setSpaceArr(result.data); //console.log(result.data);
          // setSpaceArr의 결과가 바로 반영되지 않으므로, 일단result.data.find(...) 로 함-
          setSpaceNameNow(result.data.find((element) => element.spaceId === space_id).title)
          //console.log(result.data.find((element) => element.spaceId === space_id));
          //console.log(space_id);

          if (space_id != spaceId) setSpaceId(space_id);
        });


        /* 3) space_id에 대응하는 thread들 불러오기 */
        const result2 = await axiosInstance.get(`/threads?spaceId=${space_id}`).then((result) => {
          setThreadArr(result.data);
          setModifiedThread(({ modifying: false, modifyId: 0 }))
          const changedThreadName = result.data.find((element) => element.threadId === thread_id)?.title
          if (changedThreadName == undefined) {
            setThreadNameNow("new chat");
            newChat.current = true;
          }
          else {
            setThreadNameNow(changedThreadName)
            newChat.current = false;
          }
        }).catch((e) => { console.log(e) });

        /* 4) cards 가져오기   */
        const result3 = await axiosInstance.get(`/cards/by-space?spaceId=${space_id}`).then((result) => {
          console.log(result.data);
          setCards(result.data);
        }).catch((e) => { console.log(e); setCards([]); });

        setIntervalSpace(space_id);

        /* 5) threadArr 가져올 수 있는지 확인하여, (가져올 수 있다면)가져오기*/

        // thread_id가 있는지 없는지 확인하여,
        // 1) 없다면 나가고 2) 있다면 데이터 가져오기

        if (location.state?.condition == "link_move") {
          const chatId = location.state?.chatId;
          const offset = location.state?.offset;
          const result5 = await axiosInstance.get(`/threads/${thread_id}/chats?page=0&offset=${offset}`).then((result) => {

            console.log(result);
            setqnAPairArr(result.data)  // 뒤집었던거 정방향으로 받음. -> chatview에서 뒤집음
            qnAPairArrRef.current = result.data;
            chatPageRef.current = 1;
          });


        }
        else {
          if (thread_id == null) return;
          console.log("getSpaceNameAndThreadsArr 테스트")
          const result5 = await axiosInstance.get(`/threads/${thread_id}/chats`).then((result) => {

            console.log(result);
            setqnAPairArr(result.data)  // 뒤집었던거 정방향으로 받음. -> chatview에서 뒤집음
            qnAPairArrRef.current = result.data;

            chatPageRef.current++;
          });


        }
        //searchParams로부터 triger가 되어 thread_id를 얻게 된다면면
        //  if (thread_id != null) setThreadId(thread_id);
        //  console.log(thread_id)
        //}

        /* 웹소켓 처리 */
        if (!socketRef.current || socketRef.current.readyState === WebSocket.CLOSED) {
          const socket_ = new WebSocket("wss://ws-dev.gp.jssl.kr/", ["access_token", auth.user?.access_token])
          setSocket(socket_)
          socketRef.current = socket_;
          socket_.onopen = () => {
            console.log("웹소켓 연결")
            TestWebSocketSendJoin(socket_);
          };
          socket_.onerror = (err) => {
            console.error("웹소켓 에러 발생!", err);
          };
          socket_.onclose = () => {
            setSocket(null);
            socketRef.current = socket_;
            console.log("웹소켓 연결 종료");
          };
        }


        //setSocket(socket_)
        //console.log(thread_id);


      } catch (e) {
        console.error(e);
      }

    }

    getSpaceNameAndThreadsArr();
    console.log("QnA Arr 리셋")

    //return () => clearInterval(intervalRef.current); // 컴포넌트 언마운트 시 정리
  }, [auth, space_id, searchParams]);


  // 특정 chat으로 scrolling 할 때
  useEffect(() => {
    console.log(zoomingChatIdRef.current.chatId);
    const targetDiv = document.getElementById(zoomingChatIdRef.current.chatId);
    console.log(targetDiv);
    if (targetDiv) {
      targetDiv.scrollIntoView({ behavior: zoomingChatIdRef.current.behavior, block: "start" });
    }

  }, [zoomingChatId])

  // 카드 풀링
  useEffect(() => {
    const axiosInstance = createAxiosInstance(auth);

    function fetchData() {

      axiosInstance.get(`/cards/by-space?spaceId=${intervalSpace}`).then((result) => {
        console.log(result.data);
        if (result.data != cards) setCards(result.data);
      }).catch((e) => { console.log(e); setCards([]); });

      axiosInstance.get(`/organizer/cards/status?spaceId=${intervalSpace}`).then((result) => {
        console.log(result.data);

        isCardLoadingRef.current = result.data.inProgress;

        setisCardLoading(result.data.inProgress);

        console.log(isCardLoading);
      })

    }


    intervalRef.current = setInterval(fetchData, 300000); // 3초마다 호출

    return () => clearInterval(intervalRef.current); // 컴포넌트 언마운트 시 정리
  }, [intervalSpace]);


  useEffect(() => {
    if (ischatStartedRef.current == true)
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [qnAPairArrRecent, ischatStarted])



  /*useEffect(() => {
    qnAPairArrRecentRef.current = qnAPairArrRecent;
  }, [qnAPairArrRecent])*/

  // (초기) space_id에 대응하는 thread들 불러오기

  // space가 바뀔 때 card내용 갱신


  // 통신을 통해 얻는 대화 내용들은 Recent에 담기
  useEffect(() => {
    if (!socket) return;


    // response가 chat-response일 때의 동작.
    const showAIChat = (response) => {

      //console.log(chatStreamedRef.current);
      //console.log(isChatLoading);

      console.log(chatStreamedRef.current.length)
      if (chatStreamedRef.current.length == 0) { console.log("chatStreamedRef.current.length = 0"); }
      console.log(qnAPairArrRef.current);
      if (((chatStreamedRef.current.length == 0) && (qnAPairArrRef.current[qnAPairArrRef.current.length - 1].type == "USER")) ||
        (qnAPairArrRef.current[qnAPairArrRef.current.length - 1].type == "AI" || chatStreamedRef.current[chatStreamedRef.current.length - 1].type == "USER")) {
        //if (qnAPairArrRecentRef.current.length > 0)
        //  console.log("USER", qnAPairArrRecentRef.current.length, qnAPairArrRecentRef.current[qnAPairArrRecentRef.current.length - 1].type);

        const newChat = {
          chatId: "tempId",
          content: response.data.partialContent,
          createdAt: new Date().toISOString(),
          references: null,
          spaceId: spaceId,
          threadId: thread_id,
          type: "AI"
        }
        chatStreamedRef.current = [...chatStreamedRef.current, newChat];
        console.log(chatStreamedRef.current);
        setchatStreamed(() => [...chatStreamedRef.current])

        if (isChatLoadingRef.current == true) {
          console.log("isChatLoading == true");
          isChatLoadingRef.current = false; setisChatLoading(isChatLoadingRef.current);
        }
        return;
      }

      // if : 받은 애의 chatId가 바로 위의 배열과 같다면
      // content의 뒤에 정보 추가하여 넣기
      if (chatStreamedRef.current[chatStreamedRef.current.length - 1].type == "AI"
        && chatStreamedRef.current[chatStreamedRef.current.length - 1].chatId == "tempId")
      // 바로 위에 있는 대화 내용이 AI이고(전제) 바로 앞의 대화 덩어리와 chatId가 같으면
      {
        if (chatStreamedRef.current.length > 0) {
          console.log("AI", chatStreamedRef.current.length)
          console.log(chatStreamedRef.current[chatStreamedRef.current.length - 1].type,
            chatStreamedRef.current[chatStreamedRef.current.length - 1].chatId);
        }
        // content의 뒤에 정보 추가하여 넣기
        const chatStreamedCopied = [...chatStreamedRef.current];
        chatStreamedCopied[chatStreamedCopied.length - 1].content += response.data.partialContent;
        chatStreamedRef.current = chatStreamedCopied
        setchatStreamed(chatStreamedRef.current);
      }

      console.log(chatStreamedRef.current);
      //if (!isEnded) {
      //
      //  }
    }


    socket.onmessage = (event) => {
      console.log("받은 메시지:", event.data);
      const response = JSON.parse(event.data); // 서버 응답을 JSON으로 변환
      // 응답 처리 로직 추가

      //console.log(response)

      // 0) Join
      if (response.event == "join") {
        // isInboxEmpty: false 이면 채팅 입력기능 꺼놔야 함.

        //setChatting((prevItems) => [...prevItems, response.data.partialContent])
      }

      // 1) 챗 답장
      if (response.event == "chat-response") {
        //console.log(response.partialContent);

        showAIChat(response)
      }

      // 2) 챗 정보
      if (response.event == "chat-info") {
        // 원래대로라면 chatId 확인해서 넣어야 하지만, 아직 프론트 미반영이므로 최근 AI챗에 넣도록 함.
        // (나중에 수정해야 함.)
        const chatStreamedCopied = [...chatStreamedRef.current];

        if (chatStreamedCopied.length > 0) {
          chatStreamedCopied[chatStreamedCopied.length - 1].references = response.data.references;
          chatStreamedCopied[chatStreamedCopied.length - 1].chatId = response.data.chatId;
        }
        setchatStreamed(chatStreamedCopied);
        setisChatAvailable(true);
      }

    };

  }, [socket]);

  const changeSpaceParam = (spaceId) => {
    const newSpaceId = spaceId;
    // 새로운 URL로 이동 (Params 변경)
    navigate(`/threadview/${newSpaceId}`);
  };

  const showCorrespondChat = async (chatId) => {
    const axiosInstance = createAxiosInstance(auth);
    let chatThreadId;

    // chatId로부터 관련 정보 모음.(offset / chatThreadId)
    const result1 = await axiosInstance.get(`/chats/${chatId}`).then((result) => {
      console.log(result);
      offsetRef.current = result.data.offset + 2; // 임시로 맞춰놓음.
      chatThreadId = result.data.threadId;
    }).catch((e) => { console.log(e) });

    if (thread_id == chatThreadId) { // 현재 스레드를 뒤져야 하는 경우

      // 1) 지금까지의 대화 내용에서 나왔는지
      const exists1 = qnAPairArrRef.current.some(item => item.chatId === chatId);
      const exists2 = qnAPairArrRecentRef.current.some(item => item.chatId === chatId);
      const exists3 = chatStreamedRef.current.some(item => item.chatId === chatId);
      if (exists1 || exists2) {
        const targetDiv = document.getElementById(chatId);
        console.log(targetDiv);
        if (targetDiv) {
          targetDiv.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
      // 2) 지금까지의 대화 내용에서 나왔지 않았다면
      else {
        const result2 = await axiosInstance.get(`/threads/${thread_id}/chats?page=0&offset=${offsetRef.current}`).then((result) => {
          console.log(result);
          setqnAPairArr(result.data);
          qnAPairArrRef.current = result.data;
          chatPageRef.current = 1;

          zoomingChatIdRef.current.chatId = chatId;
          zoomingChatIdRef.current.count++;
          zoomingChatIdRef.current.behavior = "auto";
          setZoomingChatId(zoomingChatIdRef.current);
        }).catch((e) => { console.log(e) });

      }
    }
    else {
      // threadId를 옮기면서
      navigate(`/threadview/${space_id}?threadId=${chatThreadId}`, {
        state:
        {
          condition: "link_move",
          chatId: chatId,
          offset: offsetRef.current
        }
      });
    }


  }

  const modifySpaceName = () => {
    setIsSpaceNameModifying(true);
  }


  // 유진코드
  const handleDeleteCard = (cardId) => {
    const axiosInstance = createAxiosInstance(auth);
    axiosInstance
      .delete(`/cards/${cardId}`)
      .then(() => {
        setCards((prevCards) =>
          prevCards.filter((card) => card.cardId !== cardId)
        );
        setIsCardModalOpen(false);
      })
      .catch((e) => console.log(e));
  };



  const deleteThread = (thread_id) => {
    const axiosInstance = createAxiosInstance(auth);

    let deletedThreadArr = threadArr;

    axiosInstance
      .delete(`/threads/${thread_id}`)
      .then(() => {
        console.log(thread_id);
        console.log(threadArr);

        deletedThreadArr = threadArr.filter((thread) => thread.threadId != thread_id);
        setThreadArr(deletedThreadArr);
      }).then(() => {

        if (deletedThreadArr.length != 0) {
          setSearchParams({ threadId: deletedThreadArr[0].threadId });
          resetqnArrRecent();
        }
        else if (deletedThreadArr.length == 0) {
          newChat.current = true; setThreadNameNow("new chat");
          const newParams = new URLSearchParams(searchParams.toString());
          newParams.delete("threadId");
          setSearchParams(newParams);
          socketRef.current.close(); // 연결 종료 요청
          socketRef.current = null;  // 참조 해제
          setSocket(null);           // 상태도 초기화 (필요 시)
          console.log("웹소켓 수동 종료");
          resetqnArrRecent;
        }

      })
      .catch((e) => console.log(e));




  }

















  //console.log(qnAPairArrRecentRef);
  //console.log(qnAPairArrRef);
  return (

    <div className="background h-screen">
      <Sidebar
        spaceArr={spaceArr}
        setSpaceArr={setSpaceArr}
        setSpaceName={setSpaceNameNow}
        navigate={navigate}
        spaceOnClickEvent={(spaceId) => {
          navigate(`/threadview/${spaceId}`)
        }}
        userName={auth.isAuthenticated == true && auth.user.profile.name}
        auth_={auth}
        placeInfo={"threadview"}
      ></Sidebar>

      <div className="workPlace">
        <nav className="headerTabContainer flex">
          <div className="w-[55.5%] h-[5vh] flex items-center justify-start">

            <div className="h-[90%] ml-4 mr-4  rounded flex items-center justify-center text-center min-w-[150px] max-w-[300px] px-3  border select-none cursor-default text-gray-600 truncate overflow-hidden whitespace-nowrap"
            >
              {spaceNameNow}
            </div>


            <>
              <button className="bg-transparent min-w-[150px] max-w-[500px] h-[90%] ml-4 mr-4 rounded flex items-center justify-center text-center truncate overflow-hidden whitespace-nowrap " data-bs-toggle="dropdown" aria-expanded="false" style={{ fontWeight: 'bold' }}>
                {threadNameNow}
              </button>
              <ul class="dropdown-menu">

                {[...threadArr].map(item => (
                  <li key={item.threadId} className="cursor-default"><a class="dropdown-item" onClick={() => { setSearchParams({ threadId: item.threadId }); resetqnArrRecent(); }}>{item.title}</a></li>
                ))}
              </ul>
            </>

            <button className="w-8 h-8 bg-white text-black !rounded-[30%] flex items-center justify-center !ml-[30px]"
              onClick={() => {
                newChat.current = true; setThreadNameNow("new chat");
                const newParams = new URLSearchParams(searchParams.toString());
                newParams.delete("threadId");
                setSearchParams(newParams);
                socketRef.current.close(); // 연결 종료 요청
                socketRef.current = null;  // 참조 해제
                setSocket(null);           // 상태도 초기화 (필요 시)
                console.log("웹소켓 수동 종료");
                resetqnArrRecent;
              }}>
              +
            </button>

            <div className="flex-1 flex flex-row-reverse">

              {newChat.current != true && <><button className="p-0 border-none bg-transparent" data-bs-toggle="dropdown" aria-expanded="false" style={{ fontWeight: 'bold' }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                  stroke="currentColor"
                  className="size-6 cursor-pointer"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
                  />
                </svg>
              </button>
                <ul class="dropdown-menu">
                  <li className="cursor-default"><a class="dropdown-item" onClick={() => { setIsThreadDeleteModalOpen(true)/*deleteThread(thread_id)*/ }}>스레드 삭제</a></li>
                  <li className="cursor-default"><a class="dropdown-item" onClick={() => { setThreadNameInputValue(threadNameNow); setIsThreadRenameModalOpen(true); }}>스레드 이름 수정</a></li>
                </ul>
              </>
              }




            </div>

          </div>

          <div className="w-[44.5%] h-[5vh] flex justify-end items-center">
            <button type="button" className="btn btn-secondary !mr-2 !ml-2" style={{ backgroundColor: '#3366CC', fontWeight: 'bold' }}

              onClick={() => {
                navigate(`/space/${space_id}`, {
                  state: { title: spaceNameNow },
                });
              }}
            >그래프 뷰로 이동</button>
          </div>

        </nav>

        <div className="layout">





          <div className="threadViewRec">

            {/*Chat View*/}
            {/*ShowChatView(auth, questionInputValue, setquestioninputValue, qnAPairArr, setqnAPairArr, qnAPairArrRecent, setqnAPairArrRecent, qnAPairArrRecentRef, socket, setSocket, thread_id)*/}

            <ShowChatView
              auth={auth}
              space_id={space_id}
              thread_id={thread_id}
              searchParams={searchParams}
              navigate={navigate}
              /* 쿼리 내용 관리 */
              questionInputValue={questionInputValue}
              setquestioninputValue={setquestioninputValue}
              /* qnA Pair 관리 */
              qnAPairArr={qnAPairArr}
              setqnAPairArr={setqnAPairArr}
              qnAPairArrRef={qnAPairArrRef}
              /* 최근 qnA Pair 관리 */
              qnAPairArrRecent={qnAPairArrRecent}
              setqnAPairArrRecent={setqnAPairArrRecent}
              qnAPairArrRecentRef={qnAPairArrRecentRef}
              /* 소켓 관리 */
              socket={socket}
              setSocket={setSocket}
              socketRef={socketRef}
              /* 애니메이션 효과 및 페이지네이션을 위한 기타 속성들의 관리 */
              scrollRef={scrollRef}
              bottomRef={bottomRef}
              isPaginationLoading={isPaginationLoading}
              chatPageRef={chatPageRef}
              offsetRef={offsetRef}
              zoomingChatIdRef={zoomingChatIdRef}
              setZoomingChatId={setZoomingChatId}
              newChat={newChat}
              /* threedots Loading 관련 관리(아마) <- 대화방 처음 들어갔을 때 */
              isChatLoading={isChatLoading}
              setisChatLoading={setisChatLoading}
              isChatLoadingRef={isChatLoadingRef}

              /* 채팅 입력 가능 상태인지 관리(응답중 질문 못하도록) */
              isChatAvailable={isChatAvailable}
              setisChatAvailable={setisChatAvailable}
              /* 최근의 [내가 질문한 내용 & 그 답변] => 이 두가지의 스트리밍을 관리 */
              chatStreamed={chatStreamed}
              setchatStreamed={setchatStreamed}
              chatStreamedRef={chatStreamedRef}
              /* 새 질문시 1) 스크롤을 아래로 내리고 2) 아래 공간 넓게 할당시키기 위한 목적 */
              ischatStarted={ischatStarted}          // 채팅이 시작했는지
              setischatStarted={setischatStarted}
              ischatStartedRef={ischatStartedRef}

              // 드래그 효과 관련

              isDraggedAndClicked={isDraggedAndClicked}
              setisDraggedAndClicked={setisDraggedAndClicked}
              showDropdown={showDropdown}
              setShowDropdown={setShowDropdown}
              SelectedTextAndChatId={SelectedTextAndChatId}
              setSelectedTextAndChatId={setSelectedTextAndChatId}
              confirmedTextAndChatId={confirmedTextAndChatId}
              setconfirmedTextAndChatId={setconfirmedTextAndChatId}
            ></ShowChatView>
            <div className="adjustBar"> </div>


            <div className={`hiLinkOrGraphRec relative `}>
              {isDraggedAndClicked && <div class="absolute bottom-5 left-1/2 -translate-x-1/2 bg-blue-400 w-[95%] text-white p-2 rounded cursor-default select-none"> 정보를 담고싶은 카드를 선택하세요.</div>}
              {isCardLoading && <img src={ring} alt="loading..." className="w-10 h-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50" />}
              <div className={`hiLinkOrGraphView flex flex-wrap overflow-y-auto overscroll-contain ${isDraggedAndClicked ? "!bg-sky-50" : "!bg-white"}`}>
                <div className="emptyBoxOnHiLinkOrGraph" style={{ width: '100%', height: '2%' }}></div>
                <div className={`w-full h-[80%] flex flex-col items-start ${isCardLoading ? "blur-lg" : ""}`}>

                  {cards.map((card, idx) => (
                    <div className={`border border-2 !border-transparent w-[95%] mx-auto ${isDraggedAndClicked ? "!bg-sky-50 hover:!bg-sky-100 hover:!border-sky-300 cursor-pointer" : "!bg-white"} p-[15px] rounded-lg flex-col mb-2`}
                      onClick={() => {
                        if (!isDraggedAndClicked) return;

                        setcardlinkTextInputValue(confirmedTextAndChatId.text)
                        cardIdForAddingText.current = card;
                        setisDraggedChatModalOpen(true);

                      }}
                    >
                      <div className={`text-[20px] text-[#000] font-[700] mb-[20px] break-words whitespace-normal ${isDraggedAndClicked ? "cursor-pointer" : "cursor-default"}`}>
                        {card.title}
                      </div>
                      <ul className="list-disc text-[14px] text-[#000] font-[400] break-words whitespace-normal">
                        {card.cardlinks.map((link, idx) => (
                          <li className={`${isCardLoading ? "cursor-default" : isDraggedAndClicked ? "cursor-pointer" : "cursor-pointer hover:underline hover:text-gray-500"}`} key={idx} onClick={() => { if (!isCardLoading && !isDraggedAndClicked) showCorrespondChat(link.chatId) }}>
                            {link.content}
                          </li>
                        ))}
                      </ul>

                      {/*<div className="text-[20px] text-[#000] font-[700] mb-[20px] break-words whitespace-normal">
                        {card.title}
                      </div>
                      <ul className="list-disc text-[14px] text-[#000] font-[400] break-words whitespace-normal">
                        {card.cardlinks.map((link, idx) => (
                          <li className="cursor-pointer hover:underline hover:text-gray-500" key={idx} onClick={() => { showCorrespondChat(link.chatId) }}>
                            {link.content}
                          </li>
                        ))}
                      </ul>*/}

                      {/*
                      <>
                          <div className="mb-1 flex">
                            <img src={linkIcon} className="w-4 h-4"></img>

                            <span className={`${!isCardLoading ? "cursor-pointer hover:underline hover:text-gray-500" : "cursor-default"}`} key={idx} onClick={() => { if (!isCardLoading) showCorrespondChat(link.chatId) }}>
                              {link.content}
                            </span>
                          </div></>
                          */
                      }

                      <div className={`w-full flex justify-end ${isDraggedAndClicked ? "invisible" : "visible"}`}>
                        <button className="px-4 py-1 border border-gray-300 rounded text-gray-500 text-sm"
                          onClick={(event) => {
                            event.stopPropagation();
                            //cardId.current = card.cardId;
                            cardRef.current = card;
                            setCard_References(card.cardlinks);
                            console.log(cardRef.current);
                            setIsCardModalOpen(true); // 모달 열기
                            console.log(isCardModalOpen)
                          }}
                        >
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

      {
        isCardModalOpen && (
          /*<Card_Modal
            closeModal={() => setIsCardModalOpen(false)}
            cardId={cardId.current}
            axiosInstance={createAxiosInstance(auth)}
            cardModal={cardModal}
            setCardModal={setCardModal}
            isCardModalOpen={isCardModalOpen}
            setCards={setCards}
            cards={cards}
            isCardTitleEditting={isCardTitleEditting}
            setIsCardTitleEditting={setIsCardTitleEditting}
            newCardTitle={newCardTitle}
            setNewCardTitle={setNewCardTitle}
            space_id={space_id}
          />*/
          <Cards_Info
            card={cardRef.current} //
            closeModal={() => { setIsCardModalOpen(false) }}
            handleDelete={handleDeleteCard}
          />

        )
      }



      {
        isThreadRenameModalOpen && (
          <>
            {/* 배경 오버레이 */}
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              onClick={() => { setIsThreadRenameModalOpen(false) }}
            ></div>

            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div
                className="bg-white p-[30px] flex flex-col gap-[18px] rounded-lg shadow-xl max-w-[30vw] w-full  overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* 모달 헤더 */}
                <div className="flex justify-between items-center">
                  <div className="text-[20px] font-[700] text-black">
                    스레드 이름 수정
                  </div>
                  <div
                    onClick={() => {
                      setIsThreadRenameModalOpen(false);
                    }}
                    className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </div>
                </div>

                {/* 모달 내용 */}
                <div className="flex flex-col">
                  <input
                    type="text"
                    value={threadNameInputValue}
                    onChange={handleThreadNameInputChange}
                    placeholder="새 이름"
                    className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-[100%]"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        changethreadName();
                        setIsThreadRenameModalOpen(false);
                      }
                    }}
                  />
                </div>

                {/* 버튼 영역 */}
                <div className="flex justify-between">
                  {/* 취소 버튼 */}
                  <button
                    onClick={() => setIsThreadRenameModalOpen(false)}
                    className="bg-gray-300 text-gray-800 px-4 py-2 !rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    취소
                  </button>

                  {/* 확인 버튼 */}
                  <button
                    onClick={() => {
                      changethreadName();
                      setIsThreadRenameModalOpen(false);
                    }}
                    className="bg-blue-500 text-white px-4 py-2 !rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    확인
                  </button>
                </div>
              </div>
            </div>

          </>
        )
      }

      {
        isThreadDeleteModalOpen &&
        (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 " onClick={(event) => event.stopPropagation()}>
            <div className="w-[23%] p-4 shadow-lg bg-neutral-700 rounded-2xl dark:bg-gray-800 ">
              <div className="text-center">
                <svg
                  width="40"
                  height="40"
                  className="w-12 h-12 mx-auto mt-4 text-red-500"
                  fill="currentColor"
                  viewBox="0 0 1792 1792"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M704 1376v-704q0-14-9-23t-23-9h-64q-14 0-23 9t-9 23v704q0 14 9 23t23 9h64q14 0 23-9t9-23zm256 0v-704q0-14-9-23t-23-9h-64q-14 0-23 9t-9 23v704q0 14 9 23t23 9h64q14 0 23-9t9-23zm256 0v-704q0-14-9-23t-23-9h-64q-14 0-23 9t-9 23v704q0 14 9 23t23 9h64q14 0 23-9t9-23zm-544-992h448l-48-117q-7-9-17-11h-317q-10 2-17 11zm928 32v64q0 14-9 23t-23 9h-96v948q0 83-47 143.5t-113 60.5h-832q-66 0-113-58.5t-47-141.5v-952h-96q-14 0-23-9t-9-23v-64q0-14 9-23t23-9h309l70-167q15-37 54-63t79-26h320q40 0 79 26t54 63l70 167h309q14 0 23 9t9 23z"></path>
                </svg>
                <p className="mt-4 text-xl font-bold text-gray-200 dark:text-gray-200">
                  대화내용을 삭제하시겠습니까?
                </p>
                <p className="mt-2 text-xs text-red-500">
                  삭제한 대화는 복구할 수 없습니다. 또한 <br />대화내용 속 관련 정보들도 모두 소실됩니다. {/* 아직 백엔드에서의 반영은 되지 않음.*/}
                </p>

                <div className="flex items-center justify-between w-full gap-4 mt-2">
                  <div
                    type="button"
                    onClick={() => { setIsThreadDeleteModalOpen(false) }}
                    className="w-full px-4 py-2 text-base font-semibold text-center text-black transition duration-200 ease-in bg-white rounded-lg shadow-md"
                  >
                    취소
                  </div>

                  <div
                    type="button"
                    className="w-full px-4 py-2 text-base font-semibold text-center text-white transition duration-200 ease-in bg-red-500 rounded-lg shadow-md"
                    onClick={() => { deleteThread(thread_id); setIsThreadDeleteModalOpen(false); }}
                  >
                    삭제
                  </div>

                </div>
              </div>
            </div>
          </div>
        )
      }

      {
        isDraggedChatModalOpen && (
          <>
            {/* 배경 오버레이 */}
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              onClick={() => { console.log("ㅇㄹ"); setisDraggedChatModalOpen(false) }}
            ></div>

            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div
                className="bg-white p-[30px] flex flex-col gap-[18px] rounded-lg shadow-xl max-w-[30vw] w-full  overflow-hidden" ref={cardlinkTextInputModalRef}
                onClick={(e) => e.stopPropagation()}
              >
                {/* 모달 헤더 */}
                <div className="flex justify-between items-center">
                  <div className="text-[20px] font-[700] text-black">
                    정보 추가하기
                  </div>
                  <div
                    onClick={() => {
                      setisDraggedChatModalOpen(false);
                    }}
                    className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </div>
                </div>

                {/* 모달 내용 */}
                <div className="flex flex-col">
                  <textarea
                    type="text"
                    ref={cardlinkInputTextareaRef}
                    value={cardlinkTextInputValue}
                    onChange={handleCardlinkTextInputChange}
                    placeholder="새 이름"
                    className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-[100%]"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        addCardlinks(cardIdForAddingText.current);
                        setisDraggedChatModalOpen(false);
                      }
                    }}
                  />

                </div>

                {/* 버튼 영역 */}
                <div className="flex justify-between">
                  {/* 취소 버튼 */}
                  <button
                    onClick={() => setisDraggedChatModalOpen(false)}
                    className="bg-gray-300 text-gray-800 px-4 py-2 !rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    취소
                  </button>

                  {/* 확인 버튼 */}
                  <button
                    onClick={() => {
                      addCardlinks(cardIdForAddingText.current);
                      setisDraggedChatModalOpen(false);
                    }}
                    className="bg-blue-500 text-white px-4 py-2 !rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    확인
                  </button>
                </div>
              </div>
            </div>

          </>
        )
      }

    </div >

  );
}



export default Thread;