import Recent_Card from "./Recent_Card";
import Thread_Card from "./Thread_Card";

function Recent_Content(props) {
  //console.log(props);
  /*const recentCardsData = [
    {
      title: "네트워크",
      description: "최근 5개의 지식 카드가 추가되거나 수정됨",
      cards: [
        {
          title: "TCP/IP 프로토콜",
          points: [
            "인터넷에서 컴퓨터들이 서로 통신을 주고받는 데 사용하는 규약",
            "데이터를 작은 패킷으로 나누어 전송하는 방식",
            "IP는 패킷 전달을, TCP는 패킷의 순서 보장을 관리",
            "연결 지향적인 기술이 되는 핵심 통신 프로토콜",
          ],
        },
        {
          title: "WebSocket",
          points: [
            "클라이언트와 서버 간의 양방향 통신",
            "HTTP와 달리, 연결을 한 번 수립하면 계속 유지",
            "실시간 애플리케이션에 적합",
            "기존 HTTP의 단방향 통신의 한계를 극복",
            "효율적으로 서버 접근 지원",
          ],
        },
        {
          title: "WebSocket",
          points: [
            "클라이언트와 서버 간의 양방향 통신",
            "HTTP와 달리, 연결을 한 번 수립하면 계속 유지",
            "실시간 애플리케이션에 적합",
            "기존 HTTP의 단방향 통신의 한계를 극복",
            "효율적으로 서버 접근 지원",
          ],
        },
      ],
    },
    {
      title: "딥러닝",
      description: "최근 3개의 지식 카드가 추가되거나 수정됨",
      cards: [
        {
          title: "합성곱 신경망 (CNN)",
          points: [
            "이미지 처리에 특화된 인공신경망 구조",
            "합성곱 레이어를 사용으로 이미지의 패턴을 인식",
            "픽셀 사용을 이미지의 특징을 추출하는 방식으로 계층적 특성",
            "이미지 분류, 객체 인식 등 컴퓨터 비전 분야에서 널리 사용됨",
          ],
        },
        {
          title: "순환 신경망 (RNN)",
          points: [
            "시간에 따라 변화하는 데이터 처리",
            "이전 상태의 출력값 다음 입력",
            "텍스트, 음성, 시계열 데이터",
            "은닉 상태(hidden state)를 통해 기억 능력 보유",
            "긴 기억을 안정적 학습",
          ],
        },
      ],
    },
  ];*/

console.log(props.recentCardsData);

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
  ];

  return (
    <div className="w-full max-w-[1000px] flex-1 flex flex-col gap-[20px]">
      <div className="bg-white rounded p-[32px] flex-col">
        <div className="text-[20px] text-[#333] font-semibold mb-[24px]">
          최근 학습 활동
        </div>

        {/* 반복 렌더링 */}
        {props.recentCardsData.map((data, idx) => (
          <div key={idx} className="mb-6">
            <Recent_Card
            data = {data}
            />
          </div>
        ))}
      </div>

      <div className="bg-white rounded p-[32px] flex-col">
        <div className="text-[20px] text-[#333] font-semibold mb-[24px]">
          최근 스레드
        </div>
        <div className="flex flex-col gap-4">
          {/*threadRecents : createdAt, spaceId, threadId, title, updatedAt,
            userRecentChat(chatId, content, creadtedAt, references, spaceId, threadId, type)*/}
            {
              props.threadRecentArr.map((card, idx) => (
                <Thread_Card
                  key={idx}
                  card={card}
                  navigate={props.navigate}
                />
              ))
            }
        </div>
      </div>
    </div>
  );
}

export default Recent_Content;
