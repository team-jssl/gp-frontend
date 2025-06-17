function Study_Card(props) {
  return (
    <div className="bg-white p-[21px] rounded-lg flex-col w-full min-w-[300px] max-h-[300px] overflow-y-auto">
      <div className="text-[20px] text-[#000] font-[700] mb-[20px] break-words whitespace-normal">
        {props.title}
      </div>
      <ul className="list-disc text-[14px] text-[#000] font-[400] break-words whitespace-normal">
        {props.cardlinks.map((cardlink, idx) => (
          <li key={idx}>{cardlink.content}</li>
        ))}
      </ul>
    </div>
  );
}

export default Study_Card;
