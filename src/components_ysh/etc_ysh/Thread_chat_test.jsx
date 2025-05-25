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

import * as data from "./data.jsx";
import { height, width } from "@fortawesome/free-solid-svg-icons/fa0";

import ShowChatView from "./Thread_chatview.jsx"
import ShowHiLinkView from "../Thread_hilinkview/Show_HilinkView.jsx"

import vis from 'vis';

import createAxiosInstance from "../../API/createAxiosInstance.jsx";

import { useAuth } from "react-oidc-context";

import axios from "axios";

import { motion } from "framer-motion";

// spaceId : b66aed52-9cb0-4e51-8587-1b295a026a44

// ID: team.jssl.gp@gmail.com
// PW: LqoTc&4zqgcJwcye9^wi



function ThreadTest() {

}



export default ThreadTest;