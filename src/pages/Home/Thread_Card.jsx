function Thread_Card(props) {
  const title = props.card.title
  const date = props.card.updatedAt
  const content = props.card.userRecentChat[0].content

  return (
    <div className="shadow px-[23px] py-[24px] flex-col rounded bg-white cursor-pointer"
    onClick={()=>{props.navigate(`/threadview/${props.card.spaceId}?threadId=${props.card.threadId}`)}}
    >
      <div className="flex justify-between items-start self-stretch mb-[19px]">
        <div className="text-[20px] font-[700]">{title}</div>
        <div className="text-[16px] text-[#ACACAC] font-[400]">{date}</div>
      </div>
      <div className="text-[16px] text-[#707070] font-[400]">{content}</div>
    </div>
  );
}

export default Thread_Card;
