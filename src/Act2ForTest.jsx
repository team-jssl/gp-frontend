import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBold, faEllipsisV } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from "react-oidc-context";
import { useEffect } from "react";
import axios from "axios";


function Act2ForTest() {

    const auth = useAuth();

    console.log(auth.user?.access_token  )


    const body = { "_initialChat": "s3의 비용 최적화 내용을 알려줘" }
    useEffect(() => {
      (async () => {
        try {
          const token = auth.user?.access_token;    // 토큰 값을 가져온 후후
          const result = await axios.post("https://api-dev.gp.jssl.kr/threads", body, { // api, body에는 원하는 동작과 그 동작 입력값을 넣고
            headers: {    // header에는 token을 담는다.
              Authorization: `Bearer ${token}`,
            },
            
          }, {withCredentials: true}).then((result) => {console.log(result.data)}); // 문제가 없었다면, result를 바탕으로 {함수}를 실행한다
        } catch (e) {
          console.error(e);
        }
      })();
    }, [auth]);


    useEffect(() => {
      (async () => {
        try {
          const token = auth.user?.access_token;    // 토큰 값을 가져온 후
          const result = await axios.get("https://api-dev.gp.jssl.kr/threads/e998975d-1a5f-4e11-bbba-26b57fc7f459", { // api, body에는 원하는 동작과 그 동작 입력값을 넣고
            headers: {    // header에는 token을 담는다.
              Authorization: `Bearer ${token}`,
            },
            
          }, {withCredentials: true}).then((result) => {console.log(result)}); // 문제가 없었다면, result를 바탕으로 {함수}를 실행한다
        } catch (e) {
          console.error(e);
        }
      })();
    }, [auth])

    return (

        <div>

        </div>
    )
}

export default Act2ForTest;