import React from "react";
import { useState, forwardRef, useEffect, useLayoutEffect } from "react";
import ReactMarkdown from 'react-markdown';

import MarkdownRenderer from "./MarkdownRenderer.jsx";

import createAxiosInstance from "../../API/createAxiosInstance.jsx";
import { recentCardsData } from "./data.jsx";
import threedots from "../../assets/3-dots-fade.svg"

const ShowChatView = forwardRef(function ShowChatView(props) {

    const { scrollRef, bottomRef } = props;



    // open이 아니면 열기
    const controlWebSocket = (auth, socket) => {
        // socket 닫혀있거나 뭐가 없으면 연결하고 test.
        if (!props.socketRef.current || props.socketRef.current.readyState === WebSocket.CLOSED) {

            const socket_ = new WebSocket("wss://ws-dev.gp.jssl.kr/", ["access_token", auth.user?.access_token])
            props.setSocket(socket_)
            props.socketRef.current = socket_

        }

        socket.onopen = () => {
            console.log("웹소켓 연결")
            TestWebSocketSendJoin(socket);
        };

        socket.onerror = (err) => {
            console.error("웹소켓 에러 발생!", err);
        };

        socket.onclose = () => {
            props.setSocket(null);
            console.log("웹소켓 연결 종료");
        };

    }

    // join인지 확인
    const TestWebSocketSendJoin = (socket) => {
        console.log("소켓 Send 테스트");
        console.log(props.thread_id)
        console.log(1);

        const joinBody = {
            "service": "thread",
            "action": "join",
            "payload": {
                "threadId": props.thread_id
            }
        }

        console.log(socket);

        socket.send(JSON.stringify(joinBody));


    }

    const handleInputChange = (e) => {
        props.setquestioninputValue(e.target.value);
    };

    const handleSendButtonClick = () => {

        if (props.isChatAvailable == false) return;
        if (!props.questionInputValue || props.questionInputValue.trim() === "") return;

        const axiosInstance = createAxiosInstance(props.auth);
        if (props.newChat.current) {
            axiosInstance.post(`/threads`,
                {
                    "spaceId": props.space_id,
                    "_initialChat": props.questionInputValue
                }
            )
                .then((result) => { props.navigate(`/threadview/${result.data.spaceId}?threadId=${result.data.threadId}`) })
                .catch((e) => { console.log(e); });
            props.newChat.current = false;
        }

        else { addQnAPair(props.questionInputValue); }
        props.setisChatAvailable(true);
        props.isChatLoadingRef.current = true;
        props.setisChatLoading(props.isChatLoadingRef.current);
        props.setquestioninputValue("");
    };




    // 새로 입력하는 사용자 질문정보 Box화 해서 하단에 노출시키기기
    const addQnAPair = (input) => {
        if (input.trim() === '') return

        // socket 닫혀있을 때 엶
        controlWebSocket(props.auth, props.socket);

        // ChatStreamed에 있는 내용들을 모두 qnAPairArrRecentRef로 옮김. -> ChatStreamed 비움.
        props.qnAPairArrRecentRef.current = [...props.qnAPairArrRecentRef.current, ...props.chatStreamedRef.current];
        console.log(props.qnAPairArrRecentRef.current);
        props.setqnAPairArrRecent(props.qnAPairArrRecentRef.current);
        props.chatStreamedRef.current = [];

        const questionBox = {
            "chatId": "empty",
            "threadId": props.thread_id,
            "type": "USER",
            "content": input,
            "createdAt": new Date()
        }

        //props.qnAPairArrRecentRef.current = props.qnAPairArrRecent;
        //props.setqnAPairArrRecent((prevItems) => [...prevItems, questionBox]);
        //console.log(questionBox);
        //console.log(props.chatStreamedRef.current);
        props.ischatStartedRef.current = true;
        props.setischatStarted(props.ischatStartedRef.current);


        props.chatStreamedRef.current = [...props.chatStreamedRef.current, questionBox];
        props.setchatStreamed(props.chatStreamedRef.current)

        //console.log(props.chatStreamedRef.current);

        const questionBody = {
            "service": "thread",
            "action": "new-chat",
            "payload": {
                "threadId": props.thread_id,
                "content": input
            }
        }
        props.socket.send(JSON.stringify(questionBody));



    };



    useLayoutEffect(() => {

        if (props.auth == null || props.thread_id == null) return;

        const handleScroll = () => {
            const scrollElement = scrollRef.current;

            if (scrollElement) {
                console.log('스크롤 위치:', scrollElement.scrollTop);
            }
        };

        const paginationControl = async () => {
            const scrollElement = scrollRef.current;

            if (scrollElement && scrollElement.scrollTop === 0 && !props.isPaginationLoading.current) {
                props.isPaginationLoading.current = true; // 중복 호출 방지
                const axiosInstance = createAxiosInstance(props.auth);

                try {
                    const result4 = await axiosInstance.get(`/threads/${props.thread_id}/chats?page=${props.chatPageRef.current}&offset=${props.offsetRef.current}`).then((result) => {
                        /*console.log(props.zoomingChatIdRef.current.chatId)
                        props.zoomingChatIdRef.current.chatId = props.qnAPairArrRef.current[props.qnAPairArrRef.current.length - 1].chatId;
                        props.zoomingChatIdRef.current.count++;
                        props.zoomingChatIdRef.current.behavior = "auto";
                        props.setZoomingChatId(props.zoomingChatIdRef);*/

                        console.log(result);
                        props.qnAPairArrRef.current = [
                            ...props.qnAPairArrRef.current,
                            ...result.data
                        ];
                        props.setqnAPairArr(props.qnAPairArrRef.current);
                        props.chatPageRef.current++;

                    })
                } catch (e) {
                    console.error(e);
                }
                finally {
                    props.isPaginationLoading.current = false;
                }



            }
        }



        const el = scrollRef.current;
        if (el) {
            //el.addEventListener('scroll', handleScroll);
        }
        console.log(scrollRef.current);

        if (el) {
            el.addEventListener('scroll', paginationControl);
        }
        console.log(scrollRef.current);

        // 정리
        return () => {
            if (el) {
                //el.removeEventListener('scroll', handleScroll);
                el.removeEventListener('scroll', paginationControl);
            }
        };
    }, [props.auth, props.thread_id]);


    //console.log(props.qnAPairArrRecent);
    //scroll-container h-[400px] overflow-auto border
    console.log(props.isChatLoading);
    return <div className="chatRec">
        <div className="chatView relative">

            <div className="flex flex-col gap-2.5 h-[83.5%] w-[95%] overflow-auto mt-[2.5%] mb-[16%]" ref={scrollRef}>

                <div className="h-[30px] w-[100%] shrink-0"></div>


                {[...props.qnAPairArr].reverse().map(item => (//reverse 위치 바꿈( 데이터 가져올 때 정방향 -> 여기에서 뒤집기기)
                    <>
                        {item.type === "AI" &&
                            <>
                                <div className="answerRec" id={item.chatId}>
                                    <div className="max-w-[100%] overflow-x-auto flex">
                                        <div class="bg-white w-[50px] h-[50px] rounded border-1 mr-3
                                                    flex items-center justify-center shrink-0 border-gray-300 cursor-default">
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
                                    <MarkdownRenderer markdownText={item.content} />

                                </div>
                            </>
                        }

                        {item.type === "USER" &&
                            <>
                                <div className="questionBubbleInnerRec">
                                    <div className="questionBubble" id={item.chatId}>
                                        {item.content}
                                    </div>
                                </div>
                            </>
                        }


                    </>


                ))}

                {[...props.qnAPairArrRecent].map(item => (//reverse 위치 바꿈( 데이터 가져올 때 정방향 -> 여기에서 뒤집기기)
                    <>
                        {item.type === "AI" &&
                            <>
                                <div className="answerRec" id={item.chatId}>
                                    <div className="max-w-[100%] overflow-x-auto flex">
                                        {
                                            item.references != null && item.references != undefined && Array.isArray(item.references) &&
                                            <div class="bg-white w-[50px] h-[50px] rounded border-1 mr-3
                                                    flex items-center justify-center shrink-0 border-gray-300 cursor-default">
                                                출처
                                            </div>
                                        }
                                        {
                                            item.references != null && item.references != undefined && Array.isArray(item.references) &&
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
                                    <MarkdownRenderer markdownText={item.content} />

                                </div>
                            </>
                        }

                        {item.type === "USER" &&
                            <>
                                <div className="questionBubbleInnerRec">
                                    <div className="questionBubble" id={item.chatId}>
                                        {item.content}
                                    </div>
                                </div>
                            </>
                        }


                    </>


                ))}

                <div className={`${props.ischatStarted ? "h-[95%] w-[100%] shrink-0 flex flex-col gap-2.5" : ""}`}>

                    {[...props.chatStreamed].map(item => (//reverse 위치 바꿈( 데이터 가져올 때 정방향 -> 여기에서 뒤집기기)
                        <>
                            {item.type === "AI" && item.content != "" &&
                                <>
                                    <div className="answerRec" id={item.chatId}>
                                        <div className="max-w-[100%] overflow-x-auto flex">
                                            {
                                                item.references != null && item.references != undefined && Array.isArray(item.references) &&
                                                <div class="bg-white w-[50px] h-[50px] rounded border-1 mr-3
                                                    flex items-center justify-center shrink-0 border-gray-300 cursor-default">
                                                    출처
                                                </div>
                                            }
                                            {
                                                item.references != null && item.references != undefined && Array.isArray(item.references) &&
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
                                        <MarkdownRenderer markdownText={item.content} />

                                    </div>
                                </>
                            }
                            {item.type === "USER" &&
                                <>
                                    <div className="questionBubbleInnerRec">
                                        <div className="questionBubble" id={item.chatId}>
                                            {item.content}
                                        </div>
                                    </div>
                                </>
                            }
                        </>
                    ))}
                    {props.isChatLoading && <img src={threedots} alt="loading..." className="w-5 h-5 z-50" />}



                </div>
                <div ref={bottomRef}></div>


            </div>

            {/*sticky bottom-0 left-0 right-0*/}
            <div className="absolute bottom-0 right-0 p-2 p-4 flex w-[100%]">
                <div className="shadow flex items-center w-full rounded-lg border px-4 py-2 bg-[#FFF]">
                    <textarea
                        type="text"
                        placeholder="AI에게 질문하여 새로운 지식 추가하기"
                        className="flex-1 outline-none text-[16px] chatInput"
                        value={props.questionInputValue}
                        onChange={handleInputChange}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSendButtonClick();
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
                        onClick={handleSendButtonClick}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                        />
                    </svg>
                </div>
            </div>


            {/*<div className="chatInputRec">

                <textarea className="chatInput" value={questionInputValue} onChange={handleInputChange} ></textarea>




                <div className="sendChatInputRec">
                    <button className="chatInputButton" onClick={handleSendButtonClick}>↑</button>
                </div>


            </div>*/}

        </div>





    </div >
})





export default ShowChatView;