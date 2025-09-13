import { useNavigate } from "react-router-dom";
import { useRef, useEffect } from "react";

function Querybar({ axiosInstance, questionContent, setQuestionContent }) {
  const navigate = useNavigate();
  const textareaRef = useRef(null);

  const handleQuestionContent = (e) => {
    setQuestionContent(e.target.value);

    // 자동 높이 조절
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = "auto"; // 높이 초기화
      ta.style.height = Math.min(ta.scrollHeight, 950) + "px"; // 최대 높이 150px
    }
  };

  const createNewThread = () => {
    if (!questionContent || questionContent.trim() === "") return;
    console.log("새 스레드 생성 함수 호출");
    axiosInstance
      .post(`/threads`, {
        _initialChat: questionContent,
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

  // 초기 렌더 시 textarea 높이 맞추기
  useEffect(() => {
    handleQuestionContent({ target: { value: questionContent } });
  }, []);

  return (
    <div className="ml-70 mr-60 mb-3 p-2 fixed bottom-0 left-0 right-0 flex-col shadow bg-[#FFF] rounded-2xl border">
      <div className=" flex items-end w-full p-2 ">
        <textarea
          ref={textareaRef}
          placeholder="AI에게 질문하여 새로운 지식 추가하기"
          className="flex-1 outline-none text-[16px] resize-none overflow-y-auto max-h-[350px] leading-6"
          style={{
            resize: "none",
            WebkitAppearance: "none",
            MozAppearance: "none",
            appearance: "none",
          }}
          value={questionContent}
          onChange={handleQuestionContent}
          rows={1}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              createNewThread();
            }
          }}
        />
      </div>
      <div className="flex justify-end items-center p-1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke={questionContent.trim() ? "#3B82F6" : "#D1D5DB"}
          className="w-6 h-6 ml-2 cursor-pointer"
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
