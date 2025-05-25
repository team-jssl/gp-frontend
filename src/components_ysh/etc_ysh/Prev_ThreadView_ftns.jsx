
function sideBar_ysh() {

    

    return <div className="sideBar">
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
                                    <div key={item.threadId} className="threadList" onClick={() => { setSearchParams({ threadId: item.threadId }); resetqnArrRecent(); }}>{item.title}</div>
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
}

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

            <div className="w-64 min-h-screen bg-white shadow-md flex flex-col">
      {/* Logo */}
      <div className="p-4">
        <div className="font-bold text-[#36C] text-[24px]">HiMind</div>
      </div>

      {/* Home button */}
      <div className="p-4 flex items-center ">
        <div className="w-full p-2 hover:bg-gray-100 rounded cursor-pointer" onClick={()=>{navigate("/")}}>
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
        <div className="text-[#000] text-[20px] font-[400]">홍길동</div>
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