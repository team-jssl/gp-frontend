import { React, useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBold, faEllipsisV } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from "react-oidc-context";

import axios from "axios";

import vis from 'vis';

import { Network } from "vis-network";
import { DataSet } from "vis-data";
import createAxiosInstance from '../../API/createAxiosInstance.jsx';

import Cards_Info_edit from '../../pages/Space/Cards/Cards_Info_edit.jsx';

function GetThreadsFromSpaceName(auth, spaceName) {



  console.log(10000);
  const ApiRequest = async (auth, method, body, uri) => {


    try {
      const token = auth.user?.access_token;
      const result = await axios.get(`https://api-dev.gp.jssl.kr/threads/${spaceName}`, { // api, body에는 원하는 동작과 그 동작 입력값을 넣고
        headers: {    // header에는 token을 담는다.
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true
      });
      console.log(result); // 문제가 없었다면, result를 바탕으로 {함수}를 실행한다
    } catch (e) {
      console.error(e);
    }
  };

  GetThreadsFromSpaceName_(auth, spaceName);

}

function PostNewSpace(axiosInstance, spaceName) {
  const spaceBody =
  {
    "title": `${spaceName}`
  }

  axiosInstance.post("/spaces", spaceBody).then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });

}

function PostNewThread(axiosInstance, spaceId, initialChat) {
  const threadBody =
  {
    //"spaceId": `${spaceId}`,
    "_initialChat": `${initialChat}`
  }

  axiosInstance.post("/threads", threadBody).then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });

}


//const testPost = {"_initialChat": "웹소켓이 뭐야?"};
//axiosInstance.post("/threads", testPost).then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
//axiosInstance.patch("/threads/5dd43dbb-b779-4405-ab75-75d2f89e64a6", testPatch).then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
//axiosInstance.get("/spaces").then((result)=>{setSpaceArr(result.data); console.log(result.data)}).catch((e)=>{console.log(e)});
//axiosInstance.delete("/threads/518dda3d-7e46-4ae9-8763-47de54661a69").then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});


function Test() {
  const auth = useAuth();
  const axiosInstance = createAxiosInstance(auth);

  const spaceId = "00271f15-2e81-41fa-b77e-de7d6f9a8f8b";

  //const socketRef = useState(null);
  const [socket, setSocket] = useState();

  const [Chatting, setChatting] = useState([]);


  console.log(socket)


  useEffect(() => {
    if (!socket) return;
    socket.onmessage = (event) => {
      console.log("받은 메시지:", event.data);
      const response = JSON.parse(event.data); // 서버 응답을 JSON으로 변환
      // 응답 처리 로직 추가
      if (response.event == "chat-response") {

        setChatting((prevItems) => [...prevItems, response.data.partialContent])


      }
      if (response.event == "chat-info") {


      }

    };

  }, [socket]);

  const ShowChat = (Chatting) => {

    console.log(Chatting);
    return <div>
      {Chatting.map((item, i) => {
        return <p key={i} >{item}</p>
      })}
    </div>

  }



  //socketRef.current = new WebSocket("wss://ws-dev.gp.jssl.kr");

  const PostSpaces = (axiosInstance) => {
    PostNewSpace(axiosInstance, "스페이스1");
    PostNewSpace(axiosInstance, "스페이스2");
    PostNewSpace(axiosInstance, "스페이스3");
    PostNewSpace(axiosInstance, "스페이스4");
  }

  const PostThreads = (axiosInstance) => {
    PostNewThread(axiosInstance, spaceId, "12345");
    PostNewThread(axiosInstance, spaceId, "67890");
    PostNewThread(axiosInstance, spaceId, "abcde");
    PostNewThread(axiosInstance, spaceId, "fghij");
    PostNewThread(axiosInstance, spaceId, "klmno");
  }

  const PostHilinks = (axiosInstance) => {
    const hilinkTest = {
      "spaceId": "9149af56-9f36-4341-9338-7b38b229e45f",
      "title": "하이링크 테스트",
      "color": "1234EF"
    };

    axiosInstance.post("/hilinks", hilinkTest).then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });

  }

  const TestWebSocketOpen = (auth, socket, axiosInstance, Chatting, setChatting) => {
    // socketRef.current = new WebSocket("wss://ws-dev.gp.jssl.kr");
    console.log("소켓 테스트");

    //socketRef.current = new WebSocket("wss://ws-dev.gp.jssl.kr");
    //socketRef.current = new WebSocket("wss://ws-dev.gp.jssl.kr/", ["access_token", auth.user?.access_token]);
    setSocket(new WebSocket("wss://ws-dev.gp.jssl.kr/", ["access_token", auth.user?.access_token]))

    /*socketRef.current.onmessage = (event) => {
      console.log("받은 메시지:", event.data);
      const response = JSON.parse(event.data); // 서버 응답을 JSON으로 변환
      // 응답 처리 로직 추가

      setChatting(`${Chatting} + ${response.data.partialContent}`);
    };*/

    socket.onerror = (err) => {
      console.error("웹소켓 에러 발생!", err);
    };

    /*socketRef.current.onopen = () => {
      console.log("웹소켓 연결 성공");

      socketRef.current.send(JSON.stringify({
        type: "authorization",  // 메시지 타입
        token: auth.user?.access_token // 인증 토큰
    }));

    };*/



    socket.onclose = () => {
      setSocket(null);
      console.log("웹소켓 연결 종료");
    };


    //    socketRef.current.onmessage = (event) => {
    //      console.log("받은 메시지:", event.data);
    //    };
  }


  const TestWebSocketSendJoin = (socket, axiosInstance) => {
    console.log("소켓 Send 테스트");

    //    socketRef.current.onmessage = (event) => {
    //      console.log("받은 메시지:", event.data);
    //    };

    const body = {
      "service": "thread",
      "action": "join",
      "payload": {
        "threadId": "8fd6b268-228d-4f63-87a3-875b00044615"
      }
    }

    console.log(socket);

    socket.send(JSON.stringify(body));


  }


  const TestWebSocketSend = (socket, axiosInstance) => {
    console.log("소켓 Send 테스트");

    //    socketRef.current.onmessage = (event) => {
    //      console.log("받은 메시지:", event.data);
    //    };

    const body = {
      "service": "thread",
      "action": "new-chat",
      "payload": {
        "threadId": "8fd6b268-228d-4f63-87a3-875b00044615",
        "content": "생성형 ai가 무엇인지에 대해서 20줄 분량의 내용을 써줘"
      }
    }

    console.log(socket);

    socket.send(JSON.stringify(body));



  }




  const TestWebSocketClose = (socket, axiosInstance) => {
    console.log("소켓 테스트");

    //    socketRef.current.onmessage = (event) => {
    //      console.log("받은 메시지:", event.data);
    //    };

    socket.close();
    setSocket(socket);

  }



  useEffect(() => {
    const axiosInstance = createAxiosInstance(auth);


    const hilinkId = "33409fa8-9fa2-4166-8ddd-84edc9db1c7f";






    const testPatch = {
      "title": "ㅎㅇㅎㅇㅎㅇㅎㅇㅇ",
      "color": "2345AB",
      "userSummary": "userSummary userSummary",
    }
    //axiosInstance.patch(`/hilinks/${hilinkId}`, testPatch).then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
    //axiosInstance.get(`/hilinks/${hilinkId}`).then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });
    //axiosInstance.delete(`/hilinks/${hilinkId}`).then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});



  }, [auth])


  //axiosInstance.get("/threads/921250af-3e3e-452e-b96f-9e160ed39c98").then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
  //axiosInstance.get("/threads/921250af-3e3e-452e-b96f-9e160ed39c98/chats").then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});


  function formatDateYYMMDD(date = new Date()) {
    const year = date.getFullYear().toString();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }




















  return (
    <>
      <div className='h-screen'>

        <input type="color" value="#ff5733" />
        <button onClick={() => PostSpaces(axiosInstance)}>스페이스 생성</button>
        <button onClick={() => PostThreads(axiosInstance)}>스레드 생성</button>
        <button onClick={() => PostHilinks(axiosInstance)}>하이링크 생성</button>
        <button onClick={() => {
          axiosInstance.get(`/hilinks?spaceId=${spaceId}`).then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });
        }}>특정 스페이스의 하이링크 확인</button>
        <button onClick={() => { TestWebSocketOpen(auth, socket, axiosInstance, Chatting, setChatting) }}>웹소켓 열기 테스트</button>
        <button onClick={() => { TestWebSocketSendJoin(socket, axiosInstance) }}>웹소켓 통신 테스트(join)</button>
        <button onClick={() => { TestWebSocketSend(socket, axiosInstance) }}>웹소켓 통신 테스트</button>
        <button onClick={() => { TestWebSocketClose(socket, axiosInstance) }}>웹소켓 닫기 테스트</button>

        <button onClick={() => { }}>웹소켓 테스트</button>
        <button onClick={() => { console.log(auth.user?.access_token) }}>토큰보기</button>
        <div>
          {ShowChat(Chatting)}
        </div>

        <button onClick={() => {
          const spaceId = "df5f846d-1d60-4969-85e4-6ccc28419f6f";
          const title = "NAT(Network Address Transiation)";
          const cardBody = {
            "spaceId": spaceId,
            "title": title
          }

          axiosInstance.post("/cards", cardBody).then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });
        }}>card 생성 테스트</button>

        <button onClick={() => {
          const cardId = 'bd2363e8-d402-4665-a209-2467cf348278';
          const Body = {
            "chatId": "a814b603-40d9-43df-9569-8c2b7c4e5320",
            "content": "ddddddddddddddddddddddd"
          }

          axiosInstance.post(`/cards/${cardId}/cardlinks`, Body).then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });

        }}>카드 링크 생성</button>

        <button onClick={() => {
          const cardId = '4aff2236-0c99-4d56-b926-a63afd0aac32';

          axiosInstance.delete(`/cards/${cardId}/cardlinks`).then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });
        }}
        >



        </button>
        <button onClick={() => {
          axiosInstance.get(`/stats/latest-activities?filterByDate=range&groupBy=spaceId&from=2025-05-20&to=2025-05-26`)
            .then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });
        }}
        > 홈화면 최근 카드 조회
        </button>

        <button onClick={() => {
          axiosInstance.get("/chats/9b1dba36-f290-492c-bed8-1a741b6a8eff")
            .then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });
        }}
        > offset 확인 테스트
        </button>


        <button onClick={() => {
          const today = new Date();
          console.log(formatDateYYMMDD(today));
          axiosInstance.get(`/cards/by-date?createdAt=${formatDateYYMMDD(today)}`).then((result) => {
            console.log(result.data)
          })
        }}
        > 별개 테스트트
        </button>

<div className="flex flex-col gap-2.5 h-[500px] w-[95%] overflow-auto mt-[2.5%] mb-[13%]">sdsdsd

  <div className='h-[300px] w-[95%] shrink-0'>sd</div>
  
  <div className='h-[300px] w-[95%]'>sd</div>
  
  <div className='h-[300px] w-[95%]'>sd</div>
</div>

      <Cards_Info_edit
        card={card}
        references={references}
        setReferences={setReferences}
        closeModal={closeModal}
        exitEditMode={() => setIsEditMode(false)}
      />


      </div>
    </>
  );
}

export default Test;