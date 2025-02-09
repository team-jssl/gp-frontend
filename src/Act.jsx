import { useNavigate } from "react-router-dom";

import React from 'react';
import { useState } from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBold, faEllipsisV, faPlus } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';

<FontAwesomeIcon icon={faPlus} />

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import * as data from "./data";
import { height, width } from "@fortawesome/free-solid-svg-icons/fa0";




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

  // Hilink의 modify를 위한 변수 추가

  const [modifyHiLinkArr, SetModifyHiLinkArr] = useState(Array.from({ length: data.forHiLinkView.data.length }, (_, i) => ({ hilink_id: hiLinks[i].hilinkId, modifyMode: false })));

  // Hilink의 expand 효과를 위한 변수 추가




  return (
    <div className="background">
      <nav className="headerTabContainer">

        <div class="dropdown">
          <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false" style={{ width: "11vw" }}>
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

  const FoldOrExpandContents = (hiLinks, setHiLinks, hiLink_id_) => {
    FindFromIdAndChangeValue(setHiLinks, hiLinks, hiLink_id_, "expanded", !FindFromIdAndGetValue(hiLinks, hiLink_id_, "expanded"))
  }


  // 2) 수정하기 / 삭제하기 기능 구현을 위한 변수 및 함수

  const ChangeModifyHiLinkArr = (SetModifyHiLinkArr, hilink_id) => {
    let copiedmodifyHiLinkArr = [...modifyHiLinkArr];

    for (let i = 0; i < copiedmodifyHiLinkArr.length; i++) {
      if (copiedmodifyHiLinkArr[i].hilink_id === hilink_id) {
        copiedmodifyHiLinkArr[i].modifyMode = !copiedmodifyHiLinkArr[i].modifyMode;
        SetModifyHiLinkArr(copiedmodifyHiLinkArr);
        // console.log(copiedmodifyHiLinkArr[i].modifyMode);
        break;
      }
    }

  }



  return <>
    <div className="hiLinkView">

      <div class="accordion accordion-flush" id="accordionPanelsStayOpenExample" style={{ width: "100%" }}>
        {
          hiLinks.map(item => (
            <>
              {item.expanded === true && ShowExpanded(item, setHiLinks)}
              {item.expanded === false && ShowUnexpanded(item, setHiLinks)}
            </>
          ))
        }
      </div>




















      {/*
        hiLinks.map(item => (
          <div key={item.hilinkId} className="oneHiLinkRec">
            <div className="hiLinkTitleRec">
              <div class="dropdown">
                <button class="btn" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <FontAwesomeIcon icon={faEllipsisV} size="x" style={{ justify_content: 'center', align_items: 'center' }} />
                </button>
                <ul class="dropdown-menu">
                  {
                    modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode === false &&
                    <li><a class="dropdown-item" href="#" onClick={() => { ChangeModifyHiLinkArr(SetModifyHiLinkArr, item.hilinkId) }}>수정</a></li>
                  }
                  {
                    modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode === true &&
                    <li><a class="dropdown-item" href="#" onClick={() => { ChangeModifyHiLinkArr(SetModifyHiLinkArr, item.hilinkId) }}>수정취소</a></li>
                  }
                  <li><a class="dropdown-item" href="#">삭제</a></li>
                </ul>
              </div>
              <div className="hiLinkTitleName">{item.hilinkName}</div>
              <button className="hiLinkDropdownButton" onClick={() => FoldOrOpenContents(hiLinks, setHiLinks, item.hilinkId)}> <FontAwesomeIcon icon={faCaretDown} size="x" style={{ justify_content: 'center', align_items: 'center' }} /> </button>
            </div>


            {modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode === true && ShowHiLinkModifyView(item)}

            {item.expanded === false && modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode === false &&
              ShowHiLinkContents(item, modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode)}

          </div>

        ))*/
      }

    </div >

    <div className="hiLinkViewSettings">
    </div>
  </>
}

function ShowExpanded(item, setHiLinks) {
  return <div class="accordion-item" style={{ position: "relative" }}>

    <h2 class="accordion-header">
      <button className="hiLinkThreeDot" >
        <FontAwesomeIcon icon={faEllipsisV} font-size="25px" style={{ justify_content: 'center', align_items: 'center' }} />
      </button>
      <button class="accordion-button" onClick={() => console.log(1)/*expanded값이 변경되었음을 서버에 보내야 함*/}
        type="button" data-bs-toggle="collapse" data-bs-target={"#" + item.hilinkId} aria-expanded="true" aria-controls={item.hilinkId}>
        <div style={{ width: "3%" }}></div> <div style={{ fontSize: "20px", fontWeight: "bold" }}>{item.hilinkName}</div>
      </button>
    </h2>
    <div id={item.hilinkId} class="accordion-collapse collapse show">
      <div class="accordion-body">

        {ShowHiLinkContents(item)}
        {/*modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode === true && ShowHiLinkModifyView(item)*/}
        {/*item.expanded === false && modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode === false &&
ShowHiLinkContents(item, modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode)*/}
      </div>
    </div>
  </div>
}

function ShowUnexpanded(item, setHiLinks) {
  return <div class="accordion-item" style={{ position: "relative" }} >
    <h2 class="accordion-header">
      <button className="hiLinkThreeDot" >
        <FontAwesomeIcon icon={faEllipsisV} font-size="25px" style={{ justify_content: 'center', align_items: 'center' }} />
      </button>
      <button class="accordion-button collapsed" onClick={() => console.log(1)/*expanded값이 변경되었음을 서버에 보내야 함*/}
        type="button" data-bs-toggle="collapse" data-bs-target={"#" + item.hilinkId} aria-expanded="false" aria-controls={item.hilinkId}>
        <div style={{ width: "3%" }}></div> <div style={{ fontSize: "20px", fontWeight: "bold" }}>{item.hilinkName}</div>
      </button>
    </h2>
    <div id={item.hilinkId} class="accordion-collapse collapse">
      <div class="accordion-body" style={{ position: "relative" }}>
        {/*<button style={{ position: "absolute", width: "1%", zIndex: 10 }}>m</button>*/}
        {ShowHiLinkContents(item)}
        {/*modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode === true && ShowHiLinkModifyView(item)*/}
        {/*item.expanded === false && modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode === false &&
ShowHiLinkContents(item, modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode)*/}
      </div>
    </div>
  </div>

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

function ShowHiLinkModifyView(item) {
  return <div className="hiLinkContents">
    <div className="hiLinkHighlightRec">
      <div className="hiLinkHighlightMeta">

        <div>
          <span style={{ fontWeight: "bold", backgroundColor: item.hilinkColor }}>하이라이트</span>
        </div>

        <button type="button" class="btn btn-secondary btn-circle"> <FontAwesomeIcon icon={faPlus} style={{ fontSize: '15px' }} />
        </button>
      </div>
      <div className="hiLinkHighlightContents">

        {item.highlights.map(oneHighlight => (
          <>
            <div>{oneHighlight.content}</div>
            <button type="button" class="btn btn-secondary"> 삭제 </button>
          </>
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
  return (<>gdgd</>)
}


export default Act;