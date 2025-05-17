import React from "react";
import { useState } from "react";
import ReactMarkdown from 'react-markdown';

function ShowChatView(auth, questionInputValue, setquestioninputValue, qnAPairArr, setqnAArr, qnAPairArrRecent, setqnAPairArrRecent, qnAPairArrRecentRef, socket, setSocket, threadId) {


    // open이 아니면 열기
    const controlWebSocket = (auth, socket) => {
        // socket 닫혀있거나 뭐가 없으면 연결하고 test.
        if (!socket || socket.readyState === WebSocket.CLOSED) {

            const socket_ = new WebSocket("wss://ws-dev.gp.jssl.kr/", ["access_token", auth.user?.access_token])

            setSocket(socket_)

            TestWebSocketSendJoin(socket_)

        }

        socket.onopen = () => {
            console.log("웹소켓 연결")
            TestWebSocketSendJoin(socket);
        };

        socket.onerror = (err) => {
            console.error("웹소켓 에러 발생!", err);
        };

        socket.onclose = () => {
            setSocket(null);
            console.log("웹소켓 연결 종료");
        };

    }

    // join인지 확인
    const TestWebSocketSendJoin = (socket) => {
        console.log("소켓 Send 테스트");

        const joinBody = {
            "service": "thread",
            "action": "join",
            "payload": {
                "threadId": threadId
            }
        }

        console.log(socket);

        socket.send(JSON.stringify(joinBody));


    }

    const handleInputChange = (e) => {
        setquestioninputValue(e.target.value);
    };

    const handleSendButtonClick = () => {

        addQnAPair(questionInputValue);


        setquestioninputValue("");
    };


    // 새로 입력하는 사용자 질문정보 Box화 해서 하단에 노출시키기기
    const addQnAPair = (input) => {
        if (input.trim() === '') return

        // socket 닫혀있을 때 엶
        controlWebSocket(auth, socket);

        const questionBox = {
            "chatId": "empty",
            "threadId": threadId,
            "type": "USER",
            "content": input,
            "createdAt": new Date()
        }

        qnAPairArrRecentRef.current = qnAPairArrRecent;
        setqnAPairArrRecent((prevItems) => [...prevItems, questionBox]);


        const questionBody = {
            "service": "thread",
            "action": "new-chat",
            "payload": {
                "threadId": threadId,
                "content": input
            }
        }
        socket.send(JSON.stringify(questionBody));



    };

    console.log(qnAPairArr);
    console.log(qnAPairArrRecent);


    return <div className="chatRec">
        <div className="chatView">
            <div className="emptyBoxOnChatViewRec">

            </div>
            <div className="chatViewRec">

                {qnAPairArr.map(item => (
                    <>
                        {item.type === "AI" &&
                            <>
                                <div className="answerRec">
                                    <div className="max-w-[100%] overflow-x-auto flex">
                                        <div class="bg-white w-[50px] h-[50px] rounded border-1 mr-3
                                                    flex items-center justify-center shrink-0 border-gray-300">
                                            출처
                                        </div>
                                        {
                                            item.references != null && item.references != undefined &&
                                            item.references.map(reference => (
                                                <>
                                                    <a title={reference.title} class="bg-white w-[150px] h-[50px] rounded border-1 border-gray-200 mr-3 cursor-pointer
                                                    !text-inherit !no-underline !hover:text-inherit !active:text-inherit !visited:text-inherit"
                                                        href={reference.url} target="_blank" rel="noopener noreferrer"
                                                    >
                                                        <div className="w-[100%] flex flex-row">
                                                            <div className="mr-1">
                                                                [{reference.referenceNum}]
                                                            </div>
                                                            <div className="w-[90%] truncate">
                                                                {reference.title}
                                                            </div>
                                                        </div>
                                                        <div className="w-[90%] truncate text-gray-500 text-sm">
                                                                {reference.url}
                                                            </div>

                                                    </a>

                                                </>
                                            )

                                            )
                                        }
                                    </div>
                                    <ReactMarkdown>{item.content}</ReactMarkdown>
                                </div>
                            </>
                        }

                        {item.type === "USER" &&
                            <>
                                <div className="questionBubbleInnerRec">
                                    <div className="questionBubble">
                                        {item.content}
                                    </div>
                                </div>
                            </>
                        }


                    </>


                ))}

                {Array.isArray(qnAPairArrRecent) && qnAPairArrRecent.map(item => (
                    <>
                        {item.type === "AI" &&
                            <>
                                <div className="answerRec">

                                    {
                                        Array.isArray(item.references) &&
                                        item.references.map(reference => (
                                            <>
                                                <div>
                                                    Title : {reference.title}  <a href={reference.url} target="_blank" rel="noopener noreferrer">[{reference.referenceNum}]</a>  <br />
                                                </div>
                                            </>
                                        )

                                        )
                                    }
                                    <ReactMarkdown>{item.content}</ReactMarkdown>
                                </div>
                            </>
                        }

                        {item.type === "USER" &&
                            <>
                                <div className="questionBubbleInnerRec">
                                    <div className="questionBubble">
                                        {item.content}
                                    </div>
                                </div>
                            </>
                        }


                    </>


                ))}

            </div>

            <div className="chatInputRec">

                <textarea className="chatInput" value={questionInputValue} onChange={handleInputChange} ></textarea>



                <div className="sendChatInputRec">
                    <button className="chatInputButton" onClick={handleSendButtonClick}>↑</button>
                </div>


            </div>

        </div>





    </div >
}





export default ShowChatView;