import Querybar from "./Querybar";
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
  const auth = useAuth();
  const navigate = useNavigate();
  const axiosInstance = createAxiosInstance(auth);
  let dispatch = useDispatch();
  dispatch(setAxiosInstance(axiosInstance));
  // 파라미터에서 space_id 받아옴
  const { space_id } = useParams();

  //Query용
  const [questionContent, setQuestionContent] = useState("");

  // 스페이스 목록
  const [spaceArr, setSpaceArr] = useState([]);
  const [space_title, setSpace_title] = useState("");

  // 카드 관리
  const [cards, setCards] = useState([]);
  // 한 번에 가져올 카드 수
  const count = 1000;

  useEffect(() => {
    const getInitialDataInSpaceView = async () => {
      if (!auth || !space_id) return;

      try {
        const res = await axiosInstance.get("/spaces");
        const spaces = res.data;
        setSpaceArr(spaces);

        // space_title 설정
        const currentSpace = spaces.find((item) => item.spaceId === space_id);
        if (currentSpace) setSpace_title(currentSpace.title);

        console.log("spaces:", spaces);
        console.log("currentSpace:", currentSpace);
      } catch (e) {
        console.error(e);
      }
    };

    getInitialDataInSpaceView();
  }, [auth, space_id ]);

  useEffect(() => {
    axiosInstance
      .get(`/cards/by-space?spaceId=${space_id}&count=${count}`)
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
