import React from "react";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";

function Graph_hilink_section({
  leftWidth,
  hilinks,
  hilinkContent,
  setHilinkContent,
}) {
  //let [hilinkContent, setHilinkContent] = useState([]);
  let [selectedHilinkId, setSelectedHilinkId] = useState(
    hilinks.length > 0 ? hilinks[0].hilinkId : ""
  );

  // // 임시 데이터로 디자인 확인할 때 사용
  // const [hilinkContent, setHilinkContent] = useState({
  //   hilinkId: "dummy-id",
  //   spaceId: "dummy-space",
  //   title: "테스트 하이라이트",
  //   color: "FFD700",
  //   highlights: [
  //     {
  //       highlightId: "h1",
  //       chatId: "c1",
  //       content: "이것은 첫 번째 하이라이트입니다.",
  //       positionStart: 50,
  //       contentLength: 10
  //     },
  //     {
  //       highlightId: "h2",
  //       chatId: "c2",
  //       content: "두 번째 하이라이트입니다.",
  //       positionStart: 100,
  //       contentLength: 15
  //     }
  //   ],
  //   aiSummary: "이것은 AI 요약입니다.",
  //   userSummary: "이것은 사용자의 메모입니다.",
  //   createdAt: "2025-02-01T12:00:00+09:00"
  // });

  let axiosInstance = useSelector((state) => {
    return state.axiosInstance;
  });

  // 하이링크 목록이 변경될 때 hilinkContent 초기화
  useEffect(() => {
    if (hilinks.length === 0) {
      setHilinkContent(""); // ✅ 초기화 (UI에서 사라지게)
      setSelectedHilinkId(""); // ✅ 선택된 하이링크도 초기화
    } else {
      setSelectedHilinkId(hilinks[0].hilinkId); // ✅ 첫 번째 하이링크 선택
    }
  }, [hilinks]);

  // 선택된 하이링크가 변경될 때 내용 로드
  useEffect(() => {
    if (selectedHilinkId) {
      axiosInstance
        .get(`/hilinks/${selectedHilinkId}`)
        .then((result) => {
          setHilinkContent(result.data);
        })
        .catch((e) => {
          console.log(e);
          setHilinkContent(""); // ✅ 요청 실패 시 초기화
        });
    } else {
      setHilinkContent(""); // ✅ 선택된 게 없으면 초기화
    }
  }, [selectedHilinkId]);

  return (
    <div
      className="bg-green-200 flex-grow min-w-xl p-2"
      style={{ width: `${100 - leftWidth}%`, height: "100%" }}
    >
      <div
        className="flex flex-col bg-white rounded-md h-full"
        style={{ height: "100%" }}
      >
        {/* 선택창 섹션 */}
        <div className="px-5 py-3">
          <select
            className="block px-3 py-2 w-full
                 text-gray-700 font-semibold truncate
                  bg-white border border-gray-300 rounded-md shadow-sm 
                  focus:outline-none focus:ring-0 focus:border-gray-400
                  "
            name="hilinks"
            value={selectedHilinkId}
            onChange={(e) => setSelectedHilinkId(e.target.value)}
            disabled={hilinks.length === 0}
          >
            {hilinks.map((hilink) => (
              <option key={hilink.hilinkId} value={hilink.hilinkId}>
                {hilink.title}
              </option>
            ))}
          </select>
        </div>

        {/* 하이링크 섹션 */}
        <div className="flex-grow flex flex-col">
          {/* 하이링크 제목 */}
          <div className="px-4 py-2 text-xl font-extrabold">
            {hilinkContent && hilinkContent.title
              ? hilinkContent.title
              : "하이링크가 없습니다."}
          </div>

          {/* 구분선 */}
          <div className="relative flex justify-center">
            <div className="mx-3  absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-transparent bg-gradient-to-r from-gray-800 via-gray-500 to-transparent opacity-75"></div>
          </div>

          {/* 하이링크 내용 컨테이너 */}
          <div className="m-2 p-1 flex-grow min-h-0 h-0 min-w-0 overflow-y-auto">
            {/* 하이라이트 내용 컨테이너 */}
            {hilinkContent && hilinkContent.highlights ? (
              <div className=" p-1 ">
                <div className="m-1 p-1 font-extrabold text-lg">
                  <span style={{ backgroundColor: `${hilinkContent.color}` }}>
                    [하이라이트]
                  </span>
                </div>
                <div className="m-2 p-1 text-base break-words">
                  {hilinkContent.highlights.length > 0 ? (
                    <ul className="list-disc list-inside space-y-2">
                      {hilinkContent.highlights.map((highlight) => (
                        <li key={highlight.highlightId}>
                          <span className="font-semibold">
                            {highlight.content}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-500">하이라이트가 없습니다.</p>
                  )}
                </div>
              </div>
            ) : null}

            {/* AI 요약 컨테이너 */}
            {hilinkContent && hilinkContent.aiSummary !== undefined ? (
              <div className=" p-1 ">
                <div className="m-1 p-1 font-extrabold text-lg">
                  <span style={{ backgroundColor: `${hilinkContent.color}` }}>
                    [AI 요약]
                  </span>
                </div>
                <div className=" m-2 p-1 text-base break-words">
                  {hilinkContent.aiSummary ? (
                    <p>{hilinkContent.aiSummary}</p>
                  ) : (
                    <p className="text-gray-500">AI 요약이 없습니다.</p>
                  )}
                </div>
              </div>
            ) : null}

            {/* 메모 컨테이너 */}
            {hilinkContent && hilinkContent.userSummary !== undefined ? (
              <div className=" p-1 ">
                <div className="m-1 p-1 font-extrabold text-lg">
                  <span style={{ backgroundColor: `${hilinkContent.color}` }}>
                    [메모]
                  </span>
                </div>
                <div className=" m-2 p-1 text-base break-words">
                  {hilinkContent.userSummary ? (
                    <p>{hilinkContent.userSummary}</p>
                  ) : (
                    <p className="text-gray-500">메모가 없습니다.</p>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Graph_hilink_section;
