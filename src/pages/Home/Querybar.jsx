import { useNavigate } from "react-router-dom";

function Querybar(props) {
  const navigate = useNavigate();

  const handleQuestionContent = (e) => {
    props.setQuestionContent(e.target.value);
  };

  // 제목 저장 핸들러
  const savesetQuestionContent = () => {
    props.axiosInstance
      .patch(`/cards/${props.cardId}`, {
        title: props.questionContent,
      })
      .then(() => {
        let copied = { ...props.cardModal };
        copied.title = props.questionContent;
        props.setCardModal(copied);
        props.setIsCardTitleEditting(false);
      })
      .catch((e) => {
        console.log(e);
      });
  };

  const createNewThread = () => {
    if (!props.questionContent || props.questionContent.trim() === "") return;
    console.log("새 스레드 생성 함수 호출");
    props.axiosInstance
      .post(`/threads`, {
        _initialChat: props.questionContent,
      })
      .then((result) => {
        navigate(
          `/threadview/${result.data.spaceId}?threadId=${result.data.threadId}`
        );
      })
      .catch((e) => {
        console.log(e);
      });
  };

  return (
    <div className="p-2 flex sticky bottom-0 left-0 right-0">
      <div className="shadow flex items-center w-full  rounded-lg border px-4 py-2 bg-[#FFF]">
        <input
          type="text"
          placeholder="AI에게 질문하여 새로운 지식 추가하기"
          className="flex-1 outline-none text-[16px] "
          value={props.questionContent}
          onChange={handleQuestionContent}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              createNewThread();
            }
          }}
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          className="w-4 h-4 text-gray-400"
          onClick={createNewThread}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
          />
        </svg>
      </div>
    </div>
  );
}

export default Querybar;
