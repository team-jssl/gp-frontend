function Study_Card({ title, points }) {
  return (
    <div className="bg-white p-[21px] rounded-lg flex-col min-w-[400px] max-w-[400px] shrink-0">
      <div className="text-[20px] text-[#000] font-[700] mb-[20px] break-words whitespace-normal">
        {title}
      </div>
      <ul className="list-disc text-[14px] text-[#000] font-[400] break-words whitespace-normal">
        {points.map((point, idx) => (
          <li key={idx}>{point}</li>
        ))}
      </ul>
    </div>
  );
}

export default Study_Card;
