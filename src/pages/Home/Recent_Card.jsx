import Study_Card from "./Study_Card";

function Recent_Card(props) {
  return (
    <div className="bg-[#E2EDFF] p-[20px] rounded ">
      <div className="text-[#36C] text-[16px] font-extrabold pb-2">{props.data.spaceName}</div>
      {/* 스페이스에 대한 설명 추후에 구현 해야됨........... */}
      {/* <div className="text-[14px] text-[#666] font-normal mb-3">설명</div> */}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px] px-[10px]">
        {props.data.cards.map((card, idx) => (
          <Study_Card key={idx} title={card.title} cardlinks={card.cardlinks} />
        ))}
      </div>
    </div>
  );
}

export default Recent_Card;