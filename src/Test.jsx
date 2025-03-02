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



function Test() {
  const auth = useAuth();
  const axiosInstance = createAxiosInstance(auth);
  const testPost = { title: "오늘의 운세" };
  axiosInstance.post("/spaces", testPost).then((result) => { console.log(result.data) }).catch((e) => { console.log(e) });




  return (
    <>
      <div>gdgd</div>
    </>
  );
}

export default Test;