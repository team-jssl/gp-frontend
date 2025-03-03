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

//axiosInstance.post("/threads", testPost).then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
//axiosInstance.patch("/threads/5dd43dbb-b779-4405-ab75-75d2f89e64a6", testPatch).then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
//axiosInstance.get("/spaces").then((result)=>{setSpaceArr(result.data); console.log(result.data)}).catch((e)=>{console.log(e)});
//axiosInstance.delete("/threads/518dda3d-7e46-4ae9-8763-47de54661a69").then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});


function Test() {
  const auth = useAuth();
  


  useEffect(()=>{
    const axiosInstance = createAxiosInstance(auth);
    //const testPost = {"_initialChat": "웹소켓이 뭐야?"};
    //axiosInstance.post("/threads", testPost).then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });
    axiosInstance.get("/threads/60484c0d-3c13-4c3f-9e92-10911e9ebd27/chats").then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
  },[auth])
  

  //axiosInstance.get("/threads/921250af-3e3e-452e-b96f-9e160ed39c98").then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});
  //axiosInstance.get("/threads/921250af-3e3e-452e-b96f-9e160ed39c98/chats").then((result)=>{console.log(result.data)}).catch((e)=>{console.log(e)});


  return (
    <>
      <div>gdgd</div>
    </>
  );
}

export default Test;