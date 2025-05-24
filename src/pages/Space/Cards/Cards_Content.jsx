import React from "react";
import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Cards from "./Cards";

function Cards_Content() {
  let [cards, setCards] = useState([
    {
      id: 1,
      title: "NAT(Network Address Translation)",
      items: [
        "내부 IP와 외부 IP(및 포트)를 상호 변환하는 기술",
        "공인 IP 절약, 보안 강화, 네트워크 유연성 제공",
        "라우터, 방화벽 등 네트워크 경계 장비에서 작동",
      ],
    },
    {
      id: 2,
      title: "사설 IP (Private IP)",
      items: [
        "내부 네트워크에서만 유효한 IP 주소",
        "외부 인터넷에서 직접 접근 불가",
        "예: 192.168.x.x, 10.x.x.x, 172.16.x.x-172.31.x.x",
      ],
    },
    {
      id: 3,
      title: "IPv4",
      items: [
        "IPv4는 약 43억 개 주소만 제공",
        "인터넷 기기 증가로 인해 주소 고갈 문제 발생",
        "NAT는 이 문제의 실용적인 해결책",
      ],
    },
    {
      id: 4,
      title: "IPv6",
      items: [
        "IPv4의 주소 부족 문제를 해결하기 위한 차세대 IP 프로토콜",
        "128비트 주소 체계로 사용할 약 3.4x10^38개의 IP 주소 제공",
        "NAT 없이도 전 세계 모든 기기에 고유한 공인 IP 할당 가능",
        "자동 주소 설정, 향상된 보안(IPsec 내장), 멀티캐스트 지원",
      ],
    },
  ]);

  const handleDeleteCard = (cardId) => {
    // axiosInstance
    //   .delete(`/spaces/${spaceId}`)
    //   .then(() => {
    //     setSpaces((prevSpaces) =>
    //       prevSpaces.filter((space) => space.spaceId !== spaceId)
    //     );
    //   })
    //   .catch((e) => console.log(e));
  };

  const handleEditCard = (cardId, newTitle) => {
    // const patchData = { title: newTitle };
    // axiosInstance
    //   .patch(`/spaces/${spaceId}`, patchData)
    //   .then(() => {
    //     setSpaces((prevSpaces) =>
    //       prevSpaces.map((space) =>
    //         space.spaceId === spaceId ? { ...space, title: newTitle } : space
    //       )
    //     );
    //   })
    //   .catch((e) => console.log(e));
  };

  return (
    <div className="grid grid-rows-[1fr] h-full">
      <div className="h-full w-full overflow-auto">
        <div className="grid grid-cols-1 gap-3 px-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 h-full content-start">
          {cards.map((card, idx) => (
            <div key={idx} className="h-[250px]">
              <Cards
                itemId={card.id}
                title={card.title}
                items={card.items}
                handleDelete={handleDeleteCard}
                handleEdit={handleEditCard}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Cards_Content;
