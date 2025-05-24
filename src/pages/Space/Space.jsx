import Querybar from "../Home/Querybar";
import Sidebar from "../Home/Sidebar";
import Tabs from "./Tabs";
import Space_Header from "./Space_Header";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "react-oidc-context";
import { useDispatch } from "react-redux";
import createAxiosInstance from "../../API/createAxiosInstance.jsx";
import { setAxiosInstance } from "../../store.js";

function Space() {
  // 렌더링 후 axiosInstance 생성
  const auth = useAuth();
  const axiosInstance = createAxiosInstance(auth);

  // 2025.02.28 (금) 업데이트 사항
  // 생성한 axiosInstace를 dispatch(setAxiosInstace())를 통해 store.js에 저장
  // 렌더링 될 때마다 하는 건 비효율적일 수 있으니 useEffect에 auth로 의존성 부여해서 하는게 나을지도
  let dispatch = useDispatch();
  dispatch(setAxiosInstance(axiosInstance));

  const { space_id } = useParams();
  console.log(space_id);


  return (
    <div className="flex min-w-screen max-h-screen bg-gray-100">
      <Sidebar></Sidebar>

      <div
        className="flex-1 flex flex-col min-h-screen"
        data-section="Main content area"
      >
        <div
          className="flex-1 p-3 flex flex-col gap-3 overflow-y-auto "
          data-section="content flex area"
        >
          <div className="h-10 ">
            <Space_Header></Space_Header>
          </div>
          <div className="flex-1">
            <Tabs></Tabs>
          </div>
        </div>
        <Querybar></Querybar>
      </div>
    </div>
  );
}

export default Space;
