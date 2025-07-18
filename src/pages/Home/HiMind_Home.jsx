import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Querybar from "./Querybar";
import Today_Content from "./Today_Content";
import Recent_Content from "./Recent_Content";
import After_Login from "../../After_Login";

import createAxiosInstance from "../../API/createAxiosInstance";
import { useNavigate } from "react-router-dom";
import { useAuth } from "react-oidc-context";
import Thread from "../../components_ysh/Thread";

import * as data from "../../components_ysh/etc_ysh/data";

export default function HiMind_Home() {
  const auth = useAuth();
  const navigate = useNavigate();

  const [spaceArr, setSpaceArr] = useState([]);
  const [threadRecentArr, setThreadRecentArr] = useState([]);
  const [recentCardsData, setRecentCardsData] = useState([]);
  const [recentCardCreated, setRecentCardCreated] = useState([]);

  //Query용
  const [questionContent, setQuestionContent] = useState("");

  const [socket, setSocket] = useState();

  useEffect(() => {
    const fetchHomeData = async () => {
      function formatDateYYMMDD(date = new Date()) {
        const year = date.getFullYear().toString();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
      }

      try {
        const axiosInstance = createAxiosInstance(auth);
        let threadRecents = [];

        /* 1) space 데이터 로드 */
        const result1 = await axiosInstance.get("/spaces").then((result) => {
          console.log(result.data);
          setSpaceArr(result.data);
        });

        /* 2) recentcards 데이터 로드 */
        const today = new Date();
        const yesterday = new Date(); // today 복사
        yesterday.setDate(yesterday.getDate() - 1);
        //today.setDate(today.getDate() - 1); // 나중에 삭제 예정
        const dateStr = today.toISOString().split("T")[0];
        const result2 = await axiosInstance
          .get(
            `/stats/latest-activities?filterByDate=range&groupBy=spaceId&from=${formatDateYYMMDD(
              yesterday
            )}&to=${formatDateYYMMDD(today)}`
          )
          .then((result) => {
            console.log(result.data);
            setRecentCardsData(result.data);
          });

        /* 3) 최근 추가된 카드 가져오기 */
        const result3 = await axiosInstance
          .get(`/cards/by-date?createdAt=${formatDateYYMMDD(today)}`)
          .then((result) => {
            setRecentCardCreated(result.data);
            console.log(result.data);
          });

        /* 4) 최근 thread 데이터 로드*/
        const result4 = await axiosInstance
          .get("/threads?count=3&sortBy=updatedAt")
          .then((result) => {
            threadRecents = result.data;
            //console.log(threadRecents);
          });

        /*for (const thread of threadRecents) {
          const result = await axiosInstance.get(`/threads/${thread.threadId}/chats`);
          //console.log(result.data);
          const userChat = result.data.filter(thrd => thrd.type === "USER");
          thread.userRecentChat = userChat;
        }*/

        const chatPromises = threadRecents.map(async (thread) => {
          const result = await axiosInstance.get(
            `/threads/${thread.threadId}/chats`
          );
          const userChat = result.data.filter((thrd) => thrd.type === "USER");
          thread.userRecentChat = userChat;
        });

        // 모든 요청이 끝날 때까지 기다림
        await Promise.all(chatPromises);

        setThreadRecentArr(threadRecents);
        //threadRecents : createdAt, spaceId, threadId, title, updatedAt,
        // userRecentChat(chatId, content, creadtedAt, references, spaceId, threadId, type)
      } catch (error) {
        console.error("에러 발생:", error);
      }
    };

    fetchHomeData();
  }, [auth]);

  return (
    <div className="flex min-w-screen max-h-screen bg-gray-100 relative">
      {/* Sidebar - Red outlined area */}
      <Sidebar
        spaceArr={spaceArr}
        navigate={navigate}
        spaceOnClickEvent={(spaceId) => {
          navigate(`/threadview/${spaceId}`);
        }}
        userName={auth.isAuthenticated == true && auth.user.profile.name}
        auth_={auth}
      ></Sidebar>
      {/* <button onClick={() => { navigate("/access"); }}>Go to Access</button>

      스페이스뷰 작업을 위한 임시 네비게이트
      <button
        onClick={() => {
          navigate("/space/df5f846d-1d60-4969-85e4-6ccc28419f6f", {
            state: { title: "숫자 코드" },
          });
        }}
      >
        Go to Space
      </button> */}

      {/* Main content - Blue outlined areas */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Content area */}
        <div className="flex-1 p-4 flex gap-3 overflow-y-auto">
          <div
            className="flex-1 flex flex-col items-center"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <div className="w-full max-w-screen-lg flex flex-col gap-5">
              <Recent_Content
                threadRecentArr={threadRecentArr}
                navigate={navigate}
                recentCardsData={recentCardsData}
                setRecentCardsData={setRecentCardsData}
              ></Recent_Content>

              <Querybar
                axiosInstance={createAxiosInstance(auth)}
                questionContent={questionContent}
                setQuestionContent={setQuestionContent}
                navigate={navigate}
              ></Querybar>
            </div>
          </div>

          <Today_Content
            recentCardCreated={recentCardCreated}
            navigate={navigate}
          ></Today_Content>
        </div>
      </div>
    </div>
  );
}
