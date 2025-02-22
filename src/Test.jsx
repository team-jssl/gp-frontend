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




function Test() {

    const auth = useAuth();

    console.log(auth.user?.access_token  )


    const body = { "_initialChat": "s3의 비용 최적화 내용을 알려줘" }
    useEffect(() => {
      (async () => {
        try {
          const token = auth.user?.access_token;
          const result = await axios.post("https://api-dev.gp.jssl.kr/threads", body, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            
          }, {withCredentials: true}).then((result) => {console.log(result.data)});
        } catch (e) {
          console.error(e);
        }
      })();
    }, [auth]);


  return (
    <>
      <div>gdgd</div>
    </>
  );
}

export default Test;