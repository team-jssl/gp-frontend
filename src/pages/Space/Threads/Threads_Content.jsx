import React from "react";
import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Thread from "./Thread";

function Threads_Content() {
  const threadCardsData = [
    {
      title: "NAT의 필요성 및 작동 원리",
      date: "2025.05.03. 21:03",
      content: "NAT는 왜 필요하고, 어떻게 작동해?",
    },
    {
      title: "TCP/IP의 구성 요소",
      date: "2025.05.03. 21:01",
      content: "TCP/IP의 구성 요소에 대해 알려줘",
    },
    {
      title: "라우팅 프로토콜 비교 분석",
      date: "2025.05.04. 09:15",
      content:
        "OSPF, BGP, RIP 등 주요 라우팅 프로토콜의 차이점과 장단점에 대해 설명해주세요.",
    },
    {
      title: "방화벽 보안 설정 최적화",
      date: "2025.05.05. 14:27",
      content:
        "네트워크 보안을 강화하기 위한 방화벽 설정 방법과 최신 보안 트렌드에 대해 논의해보겠습니다.",
    },
    {
      title: "클라우드 네트워킹의 미래",
      date: "2025.05.06. 11:39",
      content:
        "클라우드 환경에서의 네트워킹 기술 발전 방향과 기업들이 준비해야 할 변화에 대해 알아봅시다.",
    },
    {
      title: "5G 네트워크 아키텍처 분석",
      date: "2025.05.07. 16:05",
      content:
        "5G 네트워크의 기본 구조와 이전 세대와의 주요 차이점에 대해 기술적 관점에서 설명해주세요.",
    },
    {
      title: "서브넷팅 전략과 IP 주소 관리",
      date: "2025.05.08. 08:52",
      content:
        "대규모 네트워크에서의 효율적인 서브넷팅 전략과 IP 주소 관리 방안에 대해 논의하고 싶습니다.",
    },
  ];

  return (
    <div className="grid grid-rows-[1fr] h-full">
      <div className="h-[calc(100vh-250px)] w-full">
        <div className="flex flex-col gap-3 overflow-y-auto h-full"
        style={{ 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none' 
          }}
        >
          {threadCardsData.map((card, idx) => (
            <Thread
              key={idx}
              title={card.title}
              date={card.date}
              content={card.content}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Threads_Content;
