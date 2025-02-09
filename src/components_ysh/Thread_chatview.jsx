import React from "react";
import { useState } from "react";

function ShowChatView(questionInputValue, setquestioninputValue, qnAPairArr, setqnAPairArr) {

      const handleInputChange = (e) => {
        setquestioninputValue(e.target.value);
      };
    
      const handleSendButtonClick = () => {
        addQnAPair(questionInputValue);
        setquestioninputValue("");
      };
    
      const addQnAPair = (input) => {
        if (input.trim() === '') return
        setqnAPairArr(prevItems => prevItems.concat(
          {
            "chatId": 1,
            "chatDate": Date(2025, 2, 1),
            "chatContent": input,
            "chatSource": ["repost.aws", "cabi.oopy"],
            "aiChat": "~~~~~~~~~~~~"
          }
        ));
        console.log(input);
      };

    return <div className="chatRec">
        <div className="chatView">
            <div className="emptyBoxOnChatViewRec">

            </div>
            <div className="chatViewRec">

                {qnAPairArr.map(item => (
                    <div key={item.chatId} className="questionAnswerRec">
                        <div className="questionBubbleRec">
                            <div className="questionBubbleInnerRec">
                                <div className="questionBubble">
                                    {item.chatContent}
                                </div>
                            </div>

                        </div>
                        <div className="answerRec">
                            {item.aiChat}
                        </div>
                    </div>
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