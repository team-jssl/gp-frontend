import Recent_Card from "./Recent_Card";
import Thread_Card from "./Thread_Card";

function Recent_Content(props) {
  return (
    <div className="w-full min-w-[720px] flex-1 flex flex-col gap-[20px]">
      <div className="bg-white rounded p-[32px] flex-col ">
        <div className="text-[20px] text-[#333] font-semibold mb-[24px]">
          최근 학습 활동
        </div>

        {props.recentCardsData.length === 0 ? (
          <div className="bg-[#E2EDFF] p-[20px] rounded ">
            <div className="text-[#36C] text-[16px] font-extrabold pb-2">
              최근 학습 활동이 없습니다.
            </div>
          </div>
        ) : (
          props.recentCardsData.map((data, idx) => (
            <div key={idx} className="mb-6">
              <Recent_Card data={data} />
            </div>
          ))
        )}
      </div>

      <div className="bg-white rounded p-[32px] flex-col">
        <div className="text-[20px] text-[#333] font-semibold mb-[24px]">
          최근 스레드
        </div>
        <div className="flex flex-col gap-4">
          {props.threadRecentArr.length === 0 ? (
            <div className="bg-[#E2EDFF] p-[20px] rounded ">
              <div className="text-[#36C] text-[16px] font-extrabold pb-2">
                최근 스레드가 없습니다.
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {props.threadRecentArr.map((card, idx) => (
                <Thread_Card key={idx} card={card} navigate={props.navigate} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Recent_Content;
