import classNames from "classnames";

import React from 'react';
import { useState, useRef, useEffect, useLayoutEffect } from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBold, faEllipsisV, faPlus } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import * as data from "../data.jsx";
import { height, width } from "@fortawesome/free-solid-svg-icons/fa0";

import ShowChatView from "../components_ysh/Thread_chatview.jsx"
import ShowHiLinkView from "../components_ysh/Thread_hilinkview/Show_HilinkView.jsx"

import vis from 'vis';


import createAxiosInstance from "../API/createAxiosInstance.jsx";

import { useAuth } from "react-oidc-context";
import { useNavigate, useParams } from "react-router-dom";

import { motion } from "framer-motion";



function ThreadBeta() {


  const auth = useAuth();
  const navigate = useNavigate();
  const ref = useRef(null);
  const ref2 = useRef(null);

  useLayoutEffect(() => {
    const handleScroll = () => {
      const scrollElement = ref.current;

      if (scrollElement) {
        console.log('스크롤 위치:', scrollElement.scrollTop);
      }
    };

    const el = ref.current;
    if (el) {
      el.addEventListener('scroll', handleScroll);
    }
    console.log(ref.current);

    // 정리
    return () => {
      if (el) {
        el.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);




  return <div ref={ref} className="absolute top-1/4 left-[10%] w-[30%] h-1/2 overflow-auto bg-white p-4 border border-gray-300 break-words">
    <button onClick={  ()=>{if (ref2.current) {
    ref2.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }}}></button>
    <div>sadfasdfa</div>
    아주 많은 텍스트가 들어갈 수 있는 박스입니다. <br />
    내용이 길어지면 스크롤이 생기고, 좌우로는 넘치지 않게 자동 줄바꿈됩니다.<br /><br />

    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
    <br /><br />
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
    <div ref={ref2}></div>
  </div>


}




export default ThreadBeta;