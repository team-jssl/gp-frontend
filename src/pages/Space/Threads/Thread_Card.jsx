import formatDate from "./formatDate";
import { useNavigate, useLocation, useParams } from "react-router-dom";

function Thread({ key, spaceId, threadId, title, date, content }) {
  const navigate = useNavigate();
  const threadDate = formatDate(date);

  return (
    <div
      className="shadow px-[23px] py-[24px] flex-col rounded bg-white"
      onClick={() => {
        navigate(`/threadview/${spaceId}?threadId=${threadId}`, { // 승호 - 뒤에 queryparam 붙여서 해당하는 페이지로 이동하게 함 (state는 사용 x)
            state: { threadId: threadId },
          });
      }}
    >
      <div className="flex justify-between items-start self-stretch mb-[19px]">
        <div className="text-[20px] font-[700]">{title}</div>
        <div className="text-[16px] text-[#ACACAC] font-[400]">
          {threadDate}
        </div>
      </div>
      <div className="text-[16px] text-[#707070] font-[400]">{content}</div>
    </div>
  );
}

export default Thread;
