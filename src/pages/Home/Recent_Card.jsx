import Study_Card from "./Study_Card";

function Recent_Card({ title, description, cards }) {
  return (
    <div className="bg-[#E2EDFF] p-[20px] rounded">
      <div className="text-[#36C] text-[16px] font-extrabold">{title}</div>
      <div className="text-[14px] text-[#666] font-normal mb-3">{description}</div>

      <div className="flex gap-[20px] px-[10px] overflow-x-auto whitespace-nowrap">
        {cards.map((card, idx) => (
          <Study_Card key={idx} title={card.title} points={card.points} />
        ))}
      </div>
    </div>
  );
}

export default Recent_Card;