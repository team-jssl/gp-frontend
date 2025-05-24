import React from "react";
import link_icon from "../../../assets/link_icon.png";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";

function Graph_info_section({ leftWidth }) {
  // // 임시 데이터로 디자인 확인할 때 사용
  const [hilinkContent, setHilinkContent] = useState({
    hilinkId: "dummy-id",
    spaceId: "dummy-space",
    title: "NAT(Network Address Translation)",
    color: "FFD700",
    highlights: [
      {
        highlightId: "h1",
        chatId: "c1",
        content: "내부 IP와 외부 IP(및 포트)를 상호 변환하는 기술",
        positionStart: 50,
        contentLength: 10,
      },
      {
        highlightId: "h2",
        chatId: "c2",
        content: "공인 IP 절약, 보안 강화, 네트워크 유연성 제공",
        positionStart: 100,
        contentLength: 15,
      },
      {
        highlightId: "h2",
        chatId: "c3",
        content: "라우터, 방화벽 등 네트워크 경계 장비에서 작동",
        positionStart: 150,
        contentLength: 15,
      },
    ],
    aiSummary: "이것은 AI 요약입니다.",
    userSummary: "이것은 사용자의 메모입니다.",
    createdAt: "2025-02-01T12:00:00+09:00",
  });

  // 요약 표시 여부 상태
  const [showSummary, setShowSummary] = useState(false);

  // 요약 내용 상태
  const [summary, setSummary] = useState({
    title: "요약",
    items: [
      "내부 IP와 외부 IP의 상호 변환",
      "공인 IP 절약, 보안 강화, 네트워크 유연성 제공",
      "라우터, 방화벽 등 네트워크 경계 장비에서 작동",
    ],
  });

  // 요약 생성/재생성 함수
  const handleGenerateSummary = () => {
    // 실제로는 여기서 API 호출 등을 통해 요약을 생성할 수 있음
    console.log("요약 생성/재생성 버튼 클릭됨");
    setShowSummary(true);
  };

  let axiosInstance = useSelector((state) => {
    return state.axiosInstance;
  });

  // 하이링크 목록이 변경될 때 hilinkContent 초기화
  //   useEffect(() => {
  //     if (hilinks.length === 0) {
  //       setHilinkContent(""); // ✅ 초기화 (UI에서 사라지게)
  //       setSelectedHilinkId(""); // ✅ 선택된 하이링크도 초기화
  //     } else {
  //       setSelectedHilinkId(hilinks[0].hilinkId); // ✅ 첫 번째 하이링크 선택
  //     }
  //   }, [hilinks]);

  //   // 선택된 하이링크가 변경될 때 내용 로드
  //   useEffect(() => {
  //     if (selectedHilinkId) {
  //       axiosInstance
  //         .get(`/hilinks/${selectedHilinkId}`)
  //         .then((result) => {
  //           setHilinkContent(result.data);
  //         })
  //         .catch((e) => {
  //           console.log(e);
  //           setHilinkContent(""); // ✅ 요청 실패 시 초기화
  //         });
  //     } else {
  //       setHilinkContent(""); // ✅ 선택된 게 없으면 초기화
  //     }
  //   }, [selectedHilinkId]);

  return (
    <div
      className="bg-green-200 flex-grow min-w-xl p-2"
      style={{ width: `${100 - leftWidth}%`, height: "100%" }}
    >
      <div
        className="flex flex-col bg-white rounded-md h-full"
        style={{ height: "100%" }}
      >
        {/* 지식 카드 내용 섹션 */}
        <div className="flex-grow flex flex-col">
          {/* 지식 카드 제목 */}
          <div className="px-4 pt-4 pb-2 text-xl font-extrabold">
            {hilinkContent.title}
          </div>
          {/* 지식 카드 내용 컨테이너 */}
          <div className="flex-grow min-h-0 h-0 min-w-0 overflow-y-auto">
            {/* 지식 카드 섹션 */}
            <div className="flex flex-col justify-between h-full flex-grow min-h-0 min-w-0 overflow-y-auto">
              
              {/* 지식 카드 섹션 (위쪽) */}
              <div className="p-1 text-base break-words">
                <ul className="list-disc list-inside space-y-2">
                  {hilinkContent.highlights.map((highlight) => (
                    <li key={highlight.highlightId}>
                      <span className="inline-flex items-center gap-2">
                        <img
                          src={link_icon}
                          alt="link icon"
                          className="w-4 h-4"
                        />
                        <span className="font-semibold">
                          {highlight.content}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 요약 섹션 (아래쪽) */}
              {showSummary && (
                <div className="bg-[#F2F7FF] rounded-md p-[20px] m-4">
                  <div className="text-[16px] font-[600]">{summary.title}</div>
                  <ul className="list-disc">
                    {summary.items.map((item, index) => (
                      <li key={index} className="text-[16px] font-[400]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
            </div>
          </div>

          {/* 버튼 섹션 */}
          <div className="flex gap-3 justify-end items-center p-3">
            <div
              className="w-28 h-8 border border-[#ABABAB] rounded-md flex justify-center items-center hover:bg-gray-100"
              onClick={handleGenerateSummary}
            >
              <div className="text-[14px] font-[600] text-[#A6A6A6]">
                {showSummary ? "요약 재생성" : "요약 생성"}
              </div>
            </div>
            <div
              className="w-28 h-8 border border-[#ABABAB] rounded-md flex justify-center items-center hover:bg-gray-100"
              onClick={() => console.log("수정 버튼 클릭됨")}
            >
              <div className="text-[14px] font-[600] text-[#A6A6A6]">수정</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Graph_info_section;
