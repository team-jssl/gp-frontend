import React from "react";
import { useState } from "react";
import ReactMarkdown from 'react-markdown';

function ShowChatView(auth, questionInputValue, setquestioninputValue, qnAPairArr, setqnAArr, socket, setSocket, threadId) {


    // open이 아니면 열기
    const controlWebSocket = (auth, socket) => {

        console.log(auth);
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



    const addQnAPair = (input) => {
        if (input.trim() === '') return

        // socket 닫혀있을 때 엶
        controlWebSocket(auth, socket);

        const questionBody = {
            "service": "thread",
            "action": "new-chat",
            "payload": {
                "threadId": threadId,
                "content": input
            }
        }

        socket.send(JSON.stringify(questionBody));

        const questionBox = {
            "chatId": "empty",
            "threadId": threadId,
            "type": "USER",
            "content": input,
            "createdAt": new Date()
        }


        setqnAArr(prevItems => prevItems.concat(
            questionBox
        ));




        console.log(input);
    };

    console.log(qnAPairArr);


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

                                    {
                                        item.reference!=null &&
                                        item.references.map(reference => (
                                            <>
                                                <div>
                                                    Title : {reference.title}  <a href = {reference.url} target="_blank" rel="noopener noreferrer">[{reference.referenceNum}]</a>  <br/>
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





    </div>
}





export default ShowChatView;