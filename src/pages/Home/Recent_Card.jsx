import Study_Card from "./Study_Card";

function Recent_Card(props) {
  return (
    <div className="bg-[#E2EDFF] p-[20px] rounded">
      <div className="text-[#36C] text-[16px] font-extrabold">{props.data.spaceName}</div>
      <div className="text-[14px] text-[#666] font-normal mb-3">{/*description*/}설명</div>

      <div className="flex gap-[20px] px-[10px] overflow-x-auto">
        {props.data.cards.map((card, idx) => (
          <Study_Card key={idx} title={card.title} cardlinks={card.cardlinks} />
        ))}
      </div>
    </div>
  );
}

export default Recent_Card;