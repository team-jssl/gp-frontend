import { useNavigate } from "react-router-dom";

import React from 'react';
import { useState } from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBold, faEllipsisV } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Container, Navbar, Row, Col, Button, Form, InputGroup, Card } from 'react-bootstrap';

import * as data from "./data";




function Act() {

  ///// 너비 관련 컨트롤롤
  // 사이드바 닫기 컨트롤

  const [sideBarOpened, setSideBarOpened] = useState(true);

  const ChangeSideBar = (opened) => setSideBarOpened(!opened);

  const ChangeFlexPercentOfSideBar = (opened, percent) => {
    if (opened) return percent
    else return 0
  }

  // Space들에 대해 필요한 변수 및 함수

  const spaceNameNow = data.forHiLinkView.spaceName;
  const [spaceArr, setSpaceArr] = useState(data.forSpaceLists);

  // 나중에 이거 두개 합쳐야할듯

  const [hiLinks, setHiLinks] = useState(
    data.forHiLinkView.data
  )


  // 하이링크뷰, 그래프뷰 중 무엇을 선택할지의 결정을 위한 변수와 함수
  const [hiLinkOrGraphView, sethiLinkOrGraphView] = useState("HiLink");

  const colorEventOfSelectingThreadOrGraphView = (my, what) => {
    if (my == what) {
      return "#ccc";
    }
    else return "white";
  };

  const selectThreadOrGraphView = (name) => {
    sethiLinkOrGraphView(name);
  };


  // questionInput에 대한 처리를 위한 변수와 함수
  const [questionInputValue, setquestioninputValue] = useState("");
  const [qnAPairArr, setqnAPairArr] = useState(data.forHiLinkView.chats); // 나중에, 이전의 기록들을 []에 로드해와야 할듯.

  const handleInputChange = (e) => {
    setquestioninputValue(e.target.value);
  };

  const handleSendButtonClick = () => {
    addQnAPair(questionInputValue);
    setquestioninputValue("");
  };

  const addQnAPair = (input) => {
    if(input.trim() === '') return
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



  // Hilink의 modify를 위한 기능


  return (
    <div className="background">
      <nav className="headerTabContainer">

        <div class="dropdown">
          <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false" style={{width:"11vw"}}>
            {spaceNameNow}
          </button>
          <ul class="dropdown-menu">

            {spaceArr.map(item => (
              <li key={item.spaceID}><a class="dropdown-item" href="#">{item.spaceName}</a></li>
            ))}
          </ul>
        </div>

        <button type="button" class="btn btn-secondary">View Control</button>
      </nav>

      <div className="layout">

        {
          sideBarOpened === true &&
          <div className="sideBarRec">

            <div className="sideBar">
              <div className='closeSideBar'>
                {/*<button type="button" class = "btn btn-secondary closeSideBarButton" onClick={() => ChangeSideBar(sideBarOpened)}>←</button>*/}
              </div>

              <div className="sideSpaceRec">
                <div className="sideSpaceName"> {spaceNameNow}
                </div>

                <div class="dropdown">
                  <button class="btn" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <FontAwesomeIcon icon={faEllipsisV} size="x" style={{ justify_content: 'center', align_items: 'center' }} />
                  </button>
                  <ul class="dropdown-menu">
                    <li><a class="dropdown-item" href="#">Action</a></li>
                    <li><a class="dropdown-item" href="#">Another action</a></li>
                    <li><a class="dropdown-item" href="#">Something else here</a></li>
                  </ul>
                </div>
              </div>

              <div className="findTextRec">
                <div className="findTextTab">
                  <div classNAme="emptyBoxForFindTab"></div>
                  <input className="inputText_f"></input>
                  <button className="findTextButton">
                    <FontAwesomeIcon icon={faMagnifyingGlass} size="x" style={{ justify_content: 'center', align_items: 'center' }} />
                  </button>
                </div>
              </div>


              <div className="threadRec">
                <div className="threadEmpt" style={{ width: '5%', height: '100%' }}></div>
                <div className="threadLists">
                  {
                    data.forHiLinkView.threadNames.map(item => (<div key={item} className="threadList" >{item}</div>))
                  }
                </div>
              </div>

            </div>
          </div>
        }



        <div className="threadViewRec">
          {
            <button type="button" class="btn btn-secondary floating_" onClick={() => ChangeSideBar(sideBarOpened)}>
              {sideBarOpened === true && "←"}{sideBarOpened === false && "→"}</button>
          }
          <div className="chatRec">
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
          <div className="adjustBar">|</div>


          <div className="hiLinkOrGraphRec">
            <div className="hiLinkOrGraphView">
              <div className="emptyBoxOnHiLinkOrGraph" style={{ width: '100%', height: '2%' }}></div>
              <div className="selectHiLinkOrGraphRec">
                <div className="emptyBoxOnLeft" style={{ width: '3%' }}></div>
                <button className="selectOneOnHiLinkAndGraphView hiLinkButton"
                  onClick={() => selectThreadOrGraphView("HiLink")}
                  style={{ backgroundColor: colorEventOfSelectingThreadOrGraphView("HiLink", hiLinkOrGraphView) }}
                > 하이링크</button>
                <button className="selectOneOnHiLinkAndGraphView GraphButton"
                  onClick={() => selectThreadOrGraphView("Graph")}
                  style={{ backgroundColor: colorEventOfSelectingThreadOrGraphView("Graph", hiLinkOrGraphView) }}
                >지식 그래프</button>
              </div>
              {hiLinkOrGraphView === "HiLink" && ShowHiLinkView(hiLinks, setHiLinks)}
              {hiLinkOrGraphView === "Graph" && <ShowGraphView />}
            </div>

          </div>
        </div>


      </div>

    </div >
  );
}

function ShowHiLinkView(hiLinks, setHiLinks) {
  // HiLink 관련 동작 구현

  // 1) 페이지 접고 펴기 기능 구현을 위한 변수 및 함수

  const FindFromIdAndGetValue = (hiLinks, hiLink_id_, keystr) => {


    return hiLinks.find(item => item.hilinkId === hiLink_id_)[keystr];
  }

  const FindFromIdAndChangeValue = (setHiLinks, hiLinks, hiLink_id, keystr, othervalue) => {
    let copiedhiLinks = [...hiLinks];

    for (let i = 0; i < copiedhiLinks.length; i++) {
      if (copiedhiLinks[i].hilinkId === hiLink_id) {
        copiedhiLinks[i][keystr] = othervalue;
        break;
      }
    }
    setHiLinks(copiedhiLinks);
  }

  const FoldOrOpenContents = (hiLinks, setHiLinks, hiLink_id_) => {

    console.log(FindFromIdAndGetValue(hiLinks, hiLink_id_, "folded"));

    FindFromIdAndChangeValue(setHiLinks, hiLinks, hiLink_id_, "folded", !FindFromIdAndGetValue(hiLinks, hiLink_id_, "folded"))
  }


  // 2) 수정하기 / 삭제하기 기능 구현을 위한 변수 및 함수





  return <>
    <div className="hiLinkView">
      {


        hiLinks.map(item => (
          <div className="oneHiLinkRec">
            <div className="hiLinkTitleRec">
              <div class="dropdown">
                <button class="btn" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <FontAwesomeIcon icon={faEllipsisV} size="x" style={{ justify_content: 'center', align_items: 'center' }} />
                </button>
                <ul class="dropdown-menu">
                  <li><a class="dropdown-item" href="#">수정하기</a></li>
                  <li><a class="dropdown-item" href="#">삭제하기</a></li>
                </ul>
              </div>
              <div className="hiLinkTitleName">{item.hilinkName}</div>
              <button className="hiLinkDropdownButton" onClick={() => FoldOrOpenContents(hiLinks, setHiLinks, item.hilinkId)}> <FontAwesomeIcon icon={faCaretDown} size="x" style={{ justify_content: 'center', align_items: 'center' }} /> </button>
            </div>

            {item.folded === true && <></>}
            {item.folded === false && ShowHiLinkContents(item)}

          </div>



        ))
      }



      {/*
      <div className="oneHiLinkRec">
        <div className="hiLinkTitleRec">


          <div class="dropdown">
            <button class="btn" type="button" data-bs-toggle="dropdown" aria-expanded="false">
              <FontAwesomeIcon icon={faEllipsisV} size="x" style={{ justify_content: 'center', align_items: 'center' }} />
            </button>
            <ul class="dropdown-menu">
              <li><a class="dropdown-item" href="#">수정하기</a></li>
              <li><a class="dropdown-item" href="#">삭제하기</a></li>
            </ul>
          </div>
          <div className="hiLinkTitleName">하이링크 이름1</div>
          <button className="hiLinkDropdownButton"> <FontAwesomeIcon icon={faCaretDown} size="x" style={{ justify_content: 'center', align_items: 'center' }} /> </button>
        </div>


        <div className="hiLinkContents">
          <div className="hiLinkHighlightRec">
            <div className="hiLinkHighlightMeta">
              <p><span style={{ fontWeight: "bold", backgroundColor: "#FF66B2" }}>하이라이트</span></p>
            </div>
            <div className="hiLinkHighlightContents">하이라이트 내용 들들들1</div>
          </div>
          <div className="hiLinkAiSummaryRec">
            <div className="hiLinkAiSummaryMeta">
              <p><span style={{ fontWeight: "bold", backgroundColor: "#FF66B2" }}>Ai 요약</span></p>
            </div>
            <div className="hiLinkAiSummaryContent">Ai 요약 내용1</div>

          </div>
          <div className="hiLinkUserSummaryRec">
            <div className="hiLinkUserSummaryMeta">
              <p><span style={{ fontWeight: "bold", backgroundColor: "#FF66B2" }}>메모</span></p>
            </div>
            <div className="hiLinkUserSummaryContent">User 요약 내용1</div>
          </div>
        </div>
      </div>


      <div className="oneHiLinkRec">
        <div className="hiLinkTitleRec">
          <button className="hiLinkSettingButton"> <FontAwesomeIcon icon={faEllipsisV} size="x" style={{ justify_content: 'center', align_items: 'center' }} /> </button>
          <div className="hiLinkTitleName">하이링크 이름2</div>
          <button className="hiLinkDropdownButton"> <FontAwesomeIcon icon={faCaretDown} size="x" style={{ justify_content: 'center', align_items: 'center' }} /> </button>

        </div>




        <div className="hiLinkContents">
          <div className="hiLinkHighlightRec">
            <div className="hiLinkHighlightMeta">
              <p><span style={{ fontWeight: "bold", backgroundColor: "#FF66B2" }}>하이라이트</span></p>
            </div>
            <div className="hiLinkHighlightContents">하이라이트 내용 들들들2</div>
          </div>
          <div className="hiLinkAiSummaryRec">
            <div className="hiLinkAiSummaryMeta">
              <p><span style={{ fontWeight: "bold", backgroundColor: "#FF66B2" }}>Ai 요약</span></p>
            </div>
            <div className="hiLinkAiSummaryContent">Ai 요약 내용2</div>

          </div>
          <div className="hiLinkUserSummaryRec">
            <div className="hiLinkUserSummaryMeta">
              <p><span style={{ fontWeight: "bold", backgroundColor: "#FF66B2" }}>메모</span></p>
            </div>
            <div className="hiLinkUserSummaryContent">User 요약 내용2</div>
          </div>
        </div>
      </div>


      <div className="oneHiLinkRec">
        <div className="hiLinkTitleRec">
          <button className="hiLinkSettingButton"> <FontAwesomeIcon icon={faEllipsisV} size="x" style={{ justify_content: 'center', align_items: 'center' }} /> </button>
          <div className="hiLinkTitleName">하이링크 이름3</div>
          <button className="hiLinkDropdownButton"> <FontAwesomeIcon icon={faCaretDown} size="x" style={{ justify_content: 'center', align_items: 'center' }} /> </button>

        </div>




        <div className="hiLinkContents">
          <div className="hiLinkHighlightRec">
            <div className="hiLinkHighlightMeta">
              <p><span style={{ fontWeight: "bold", backgroundColor: "#FF66B2" }}>하이라이트</span></p>
            </div>
            <div className="hiLinkHighlightContents">하이라이트 내용 들들들3</div>
          </div>
          <div className="hiLinkAiSummaryRec">
            <div className="hiLinkAiSummaryMeta">
              <p><span style={{ fontWeight: "bold", backgroundColor: "#FF66B2" }}>Ai 요약</span></p>
            </div>
            <div className="hiLinkAiSummaryContent">Ai 요약 내용3</div>

          </div>
          <div className="hiLinkUserSummaryRec">
            <div className="hiLinkUserSummaryMeta">
              <p><span style={{ fontWeight: "bold", backgroundColor: "#FF66B2" }}>메모</span></p>
            </div>
            <div className="hiLinkUserSummaryContent">User 요약 내용3</div>
          </div>
        </div>
      </div>
      */}













    </div>
    <div className="hiLinkViewSettings">



    </div>
  </>
}

function ShowHiLinkContents(item) {
  return <div className="hiLinkContents">
    <div className="hiLinkHighlightRec">
      <div className="hiLinkHighlightMeta">
        <p><span style={{ fontWeight: "bold", backgroundColor: item.hilinkColor }}>하이라이트</span></p>
      </div>
      <div className="hiLinkHighlightContents">

        {item.highlights.map(oneHighlight => (
          <div>{oneHighlight.content}</div>
        ))}

      </div>
    </div>
    <div className="hiLinkAiSummaryRec">
      <div className="hiLinkAiSummaryMeta">
        <p><span style={{ fontWeight: "bold", backgroundColor: item.hilinkColor }}>Ai 요약</span></p>
      </div>
      <div className="hiLinkAiSummaryContent">{item.hilinkAiSummary}</div>

    </div>
    <div className="hiLinkUserSummaryRec">
      <div className="hiLinkUserSummaryMeta">
        <p><span style={{ fontWeight: "bold", backgroundColor: item.hilinkColor }}>메모</span></p>
      </div>
      <div className="hiLinkUserSummaryContent">{item.hilinkUserSummary}</div>
    </div>
  </div>
}

function ShowGraphView() {
  return <div>gdgd</div>
}


export default Act;