import Querybar from "./Querybar";
import Sidebar from "../Home/Sidebar";
import Tabs from "./Tabs";
import Space_Header from "./Space_Header";

import { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "react-oidc-context";
import { useDispatch } from "react-redux";
import createAxiosInstance from "../../API/createAxiosInstance.jsx";
import { setAxiosInstance } from "../../store.js";

function Space() {
  const auth = useAuth();
  const navigate = useNavigate();
  const axiosInstance = createAxiosInstance(auth);
  let dispatch = useDispatch();
  dispatch(setAxiosInstance(axiosInstance));

  //Query용
  const [questionContent, setQuestionContent] = useState("");

  // 파라미터에서 space_id 받아옴
  const { space_id } = useParams();

  const [spaceArr, setSpaceArr] = useState([]);
  // 사이드바 이름 변경시 업데이트 오류 해결을 위한 코드추가 (승호/25.08.24)
  const [space_title,setSpace_title] = useState(spaceArr.find((item) => item.spaceId === space_id)?.title);

  useEffect(() => {
    const getInitialDataInSpaceView = async () => {
      try {
        console.log(auth);
        console.log(space_id);
        if (!auth || !space_id) return;
        console.log("space_id 정보 새롭게 가져오기");

        const axiosInstance = createAxiosInstance(auth);

        console.log(axiosInstance);
        axiosInstance
          .get("/spaces")
          .then((result) => {
            setSpaceArr(result.data);
            console.log(result.data);
          })
          .catch((e) => {
            console.log(e);
          });
      } catch (e) {
        console.error(e);
      }
    };

    getInitialDataInSpaceView();
  }, [auth, space_id]);

  // 카드 관리
  const [cards, setCards] = useState([]);
  // 한 번에 가져올 카드 수
  const count = 1000;

  useEffect(() => {
    axiosInstance
      .get(
        `/cards/by-space?spaceId=${space_id}&count=${count}`
      )
      .then((result) => {
        console.log(result.data);
        setCards(result.data);
      })
      .catch(
        (e) => {
          console.log(e);
        },
        [space_id]
      );
  }, [space_id]);

  return (
    <div className="flex min-w-screen max-h-screen bg-gray-100">
      <Sidebar
        spaceArr={spaceArr}
        setSpaceArr={setSpaceArr}
        setSpaceName={setSpace_title} // 승호 - 25.08.24
        navigate={navigate}
        spaceOnClickEvent={(spaceId) => {
          navigate(`/space/${spaceId}`);
        }}
        userName={auth.isAuthenticated == true && auth.user.profile.name}
        auth_={auth}
        placeInfo={"space"} // ㅅㅎ - 25.08.24
      ></Sidebar>

      <div
        className="flex-1 flex flex-col min-h-screen"
        data-section="Main content area"
      >
        <div
          className="flex-1 p-3 flex flex-col gap-3 overflow-y-auto "
          data-section="content flex area"
        >
          <div className="h-10 ">
            <Space_Header
              space_title={space_title}
              spaceId={space_id}
              cards={cards}
              setCards={setCards}
            ></Space_Header>
          </div>
          <div className="flex-1">
            <Tabs
              space_title={space_title}
              cards={cards}
              setCards={setCards}
            ></Tabs>
          </div>
        </div>
        <div>
          <Querybar
            axiosInstance={createAxiosInstance(auth)}
            questionContent={questionContent}
            setQuestionContent={setQuestionContent}
          ></Querybar>
        </div>
      </div>
    </div>
  );
}

export default Space;
