

import React, { useState, useRef, useEffect } from "react";
import createAxiosInstance from "../../../API/createAxiosInstance";
import { Result } from "postcss";

import { Bot, X, Send } from "lucide-react";

function Graph_agent_querybar(props) {

    const axiosInstance = props.axiosInstance

    // 1) textarea 입력값 상태 관리
    const [message, setMessage] = useState("");

    const [agentChatLog, setAgentChatLog] = useState([]);

    const [isAgentChatExist, setIsAgentChatExist] = useState(false);

    const messageRef = useRef("");

    const [session, setSession] = useState({ "polling": false, "sessionId": "" })

    const agentIntervalIdRef = useRef(null)

    console.log(agentIntervalIdRef.current)

    useEffect(() => {

        const agentPolling = async () => {

            const status = "";
            let savedResult = {};

            const sessionId = session.sessionId;
            const result1 = await axiosInstance.get(`/graph-agent/sessions/${sessionId}`)
                .then((result) => {
                    if (result.data.status != "completed") {
                        console.log(savedResult);
                        return
                    }
                    else if (result.data.status == "completed") {
                        savedResult = result;
                        // 0) polling 종료
                        clearInterval(agentIntervalIdRef.current);
                        agentIntervalIdRef.current = null
                        // 1) result.data.messages.content 의 내용을 채팅창에 채우고, session.polling을 false로 만들기. => ... 효과 삭제
                        setAgentChatLog((prevLog) => [
                            ...prevLog,
                            { "type": "agent", "text": savedResult.data.messages[0].content }
                        ]);
                        setSession({ "polling": false, "sessionId": "" })
                        console.log("API 응답:", savedResult.data.messages[0].content);
                        console.log(savedResult);
                    }
                })


            if (savedResult.data.status == "completed") {
                const result2 = await axiosInstance.get(`/graphs?spaceId=${props.spaceId}`)
                    .then((result) => {
                        console.log(result.data)
                        props.setGraph(result.data)
                    })
            }
        }

        if (session.polling) {
            //기존 session정보와 일치하지 않는다면 && sessionId가 ""이 아니라면
            if (session.polling && agentIntervalIdRef.current == null) {

                const intervalId = setInterval(() => {
                    agentPolling()
                }, 10000);
                agentIntervalIdRef.current = intervalId

            }
        }

    }, [session])

    // 2) 전송 버튼 클릭 시 API 요청
    const handleSend = async () => {
        if (!message.trim()) return; // 빈 메시지 전송 방지



        try {
            // 예시 API 요청
            messageRef.current = message;
            setMessage("");

            setAgentChatLog((prevLog) => [
                ...prevLog,
                { type: "user", text: messageRef.current }
            ]);



            const result1 = await axiosInstance.post("/graph-agent/ainvoke",
                {
                    "spaceId": props.spaceId,
                    "query": messageRef.current
                }
            ).then((result) => {

                setSession(
                    { "polling": true, "sessionId": result.data.sessionId }
                )
                console.log("API 응답:", result.data.response);

            })

            // const result2 = await axiosInstance.get(`/graphs?spaceId=${props.spaceId}`)
            //     .then((result) => {
            //         console.log(result.data)
            //         props.setGraph(result.data)
            //     })

        } catch (error) {
            console.error("전송 실패:", error);
        }
    };

    return (
        <>
            {
                !isAgentChatExist &&
                <button className="absolute bottom-2 right-2 w-[40px] h-[40px] bg-white !rounded-[8px] border !border-gray-700 flex items-center justify-center"
                    onClick={() => { setIsAgentChatExist(true) }}
                >
                    <Bot size={30} color="#9ca3af" />
                </button>
            }
            {isAgentChatExist &&
                <div className="absolute bottom-2 right-2 w-[500px] h-[450px] bg-white rounded-[8px] border border-gray-700 flex flex-col">
                    {/* 헤더 영역 (최소화 버튼 등) */}
                    <div className="h-[8%] bg-gray-100 flex items-center justify-end px-2 rounded-t-[8px]">
                        <button className="w-[24px] h-[24px] transparent rounded-full text-gray-500"
                            onClick={() => { setIsAgentChatExist(false) }}
                        >
                            <X size={15}/>
                        </button>
                    </div>

                    {/* 대화창 영역 */}
                    <div className="basis-[72%] p-2 overflow-y-auto">
                        {agentChatLog.map((msg, idx) => (
                            <>
                                {msg.type === "user" &&
                                    <>
                                        <div className="questionBubbleInnerRec  mb-[5px]">
                                            <div className="questionBubble" id={`user${idx}}`}>
                                                {msg.text}
                                            </div>
                                        </div>
                                    </>
                                }

                                {msg.type === "agent" &&
                                    <>
                                        <div className="answerRec mb-[5px]" id={`agent${idx}}`}>
                                            <div className="questionBubble !bg-gray-300" id={`user${idx}}`}>
                                                {msg.text}
                                            </div>
                                        </div>
                                    </>
                                }
                            </>
                        ))}
                        {session.polling &&
                            <div class="typingIndicatorBubble">
                                <div class="typingIndicatorBubbleDot"></div>
                                <div class="typingIndicatorBubbleDot"></div>
                                <div class="typingIndicatorBubbleDot"></div>
                            </div>
                        }
                    </div>

                    {/* 입력 영역 */}
                    <div className="basis-[20%] flex items-end bg-gray-100 p-2 rounded-b-[8px]">
                        <textarea
                            className="flex-1 h-full !resize-none bg-white p-2 rounded-[4px]"
                            placeholder="메시지를 입력하세요..."
                            value={message} // textarea 값 바인딩
                            onChange={(e) => setMessage(e.target.value)} // 입력 시 상태 업데이트
                        ></textarea>
                        <button
                            className="!ml-[10px] w-[30px] h-full bg-gray-100 rounded-[4px] flex items-center justify-center"
                            onClick={handleSend} // 클릭 시 API 호출
                        >
                            <Send size={20}/>
                        </button>
                    </div>
                </div>
            }
        </>
    );
}

export default Graph_agent_querybar;