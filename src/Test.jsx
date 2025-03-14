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
import createAxiosInstance from "./API/createAxiosInstance.jsx";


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
    "spaceId": `${spaceId}`,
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

  const spaceId = "9149af56-9f36-4341-9338-7b38b229e45f";

  const socketRef = useState(null);

  const PostSpaces = (axiosInstance) => {
    PostNewSpace(axiosInstance, "스페이스1");
    PostNewSpace(axiosInstance, "스페이스2");
    PostNewSpace(axiosInstance, "스페이스3");
    PostNewSpace(axiosInstance, "스페이스4");
  }

  const PostThreads = (axiosInstance) => {
    PostNewThread(axiosInstance, "9149af56-9f36-4341-9338-7b38b229e45f", "반환하는 내용을 '스레드1'로 해줘");
    PostNewThread(axiosInstance, "9149af56-9f36-4341-9338-7b38b229e45f", "반환하는 내용을 '스레드2'로 해줘");
    PostNewThread(axiosInstance, "9149af56-9f36-4341-9338-7b38b229e45f", "반환하는 내용을 '스레드3'로 해줘");
    PostNewThread(axiosInstance, "9149af56-9f36-4341-9338-7b38b229e45f", "반환하는 내용을 '스레드4'로 해줘");
    PostNewThread(axiosInstance, "9149af56-9f36-4341-9338-7b38b229e45f", "반환하는 내용을 '스레드5'로 해줘");
  }

  const PostHilinks = (axiosInstance) => {
    const hilinkTest = {
      "spaceId": "9149af56-9f36-4341-9338-7b38b229e45f",
      "title": "하이링크 테스트",
      "color": "1234EF"
    };

    axiosInstance.post("/hilinks", hilinkTest).then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });

  }

  const TestWebSocket = (axiosInstance) => {
    console.log("소켓 테스트");

    socketRef.current = new WebSocket("wss://ws-dev.gp.jssl.kr");

    socketRef.current.onopen = () => {
      console.log("웹소켓 연결 성공");
      socketRef.current.send("Hello Server!");
    };

//    socketRef.current.onmessage = (event) => {
//      console.log("받은 메시지:", event.data);
//    };

    socketRef.current.onclose = () => {
      console.log("웹소켓 연결 종료");
    };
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


  return (
    <>

<input type="color" value="#ff5733"/>
      <button onClick={() => PostSpaces(axiosInstance)}>스페이스 생성</button>
      <button onClick={() => PostThreads(axiosInstance)}>스레드 생성</button>
      <button onClick={() => PostHilinks(axiosInstance)}>하이링크 생성</button>
      <button onClick={() => {
        axiosInstance.get(`/hilinks?spaceId=${spaceId}`).then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });
      }}>특정 스페이스의 하이링크 확인</button>
      <button onClick={()=>{TestWebSocket(axiosInstance)}}>웹소켓 테스트</button>


      <button onClick={()=>{}}>웹소켓 테스트</button>
    </>
  );
}

export default Test;