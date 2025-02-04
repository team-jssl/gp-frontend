import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBold, faEllipsisV } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';

function Act2ForTest() {
    return(
        <div className="background">
              <nav className="headerTabContainer">
                <button className="headerTab">Spaces</button>
                <button className="headerTab">View Control</button>
              </nav>
        
              <div className="layout">
                <div className="sideBarRec">
        
                  <div className="sideBar">
                    <div className='closeSideBar'>
                      <button style={{ height: "100%", width: "15%", padding: "0" }}>←</button>
                    </div>
        
                    <div className="sideSpaceRec">
                      <div className="sideSpaceName"> Space
                      </div>
        
                      <button className="sideSpaceSetting">
                        <FontAwesomeIcon icon={faEllipsisV} size="x" style={{ justify_content: 'center', align_items: 'center' }} />
                      </button>
                    </div>
        
                    <div className="findTextRec">
                      <div className="findTextTab">
                        <input className="inputText_f"></input>
                        <button className="findTextButton">
                          <FontAwesomeIcon icon={faMagnifyingGlass} size="x" style={{ justify_content: 'center', align_items: 'center' }} />
                        </button>
                      </div>
                    </div>
        
        
                    <div className="threadRec">
                      <div className="threadEmpt" style={{ width: '5%', height: '100%' }}></div>
                      <div className="threadLists">
                        <div className="threadList">첫 번째 항목</div>
                        <div className="threadList">두 번째 항목</div>
                        <div className="threadList">세 번째 항목</div>
                      </div>
                    </div>
        
                  </div>
                </div>
                <div className="threadViewRec">
                  <div className="chatRec">
                    <div className="chatView">
                      <div className="emptyBoxOnChatViewRec">
        
                      </div>
                      <div className="chatViewRec">
                        <div className="questionAnswerRec">
                          <div className="questionBubbleRec">
                            <div className="questionBubble">
                              질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1
                            </div>
                          </div>
                          <div className="answerRec">
                            대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1
                          </div>
                        </div>
        
        
                        <div className="questionAnswerRec">
                          <div className="questionBubbleRec">
                            <div className="questionBubble">
                              질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2
                            </div>
                          </div>
                          <div className="answerRec">
                            대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2
                          </div>
                        </div>
        
                        <div className="questionAnswerRec">
                          <div className="questionBubbleRec">
                            <div className="questionBubble">
                              질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1
                            </div>
                          </div>
                          <div className="answerRec">
                            대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1
                          </div>
                        </div>
        
        
                        <div className="questionAnswerRec">
                          <div className="questionBubbleRec">
                            <div className="questionBubble">
                              질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2
                            </div>
                          </div>
                          <div className="answerRec">
                            대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2
                          </div>
                        </div>
        
                        <div className="questionAnswerRec">
                          <div className="questionBubbleRec">
                            <div className="questionBubble">
                              질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1질문1
                            </div>
                          </div>
                          <div className="answerRec">
                            대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1대답1
                          </div>
                        </div>
        
        
                        <div className="questionAnswerRec">
                          <div className="questionBubbleRec">
                            <div className="questionBubble">
                              질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2질문2
                            </div>
                          </div>
                          <div className="answerRec">
                            대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2대답2
                          </div>
                        </div>
        
                      </div>
        
                      <div className="chatInputRec">
        
                        <input className="chatInput"></input>
        
                        <div className="sendChatInputRec">
        
                          <button className="chatInputButton">↑</button>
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
                        <button className="selectOneOnHiLinkAndGraphView hiLinkButton"> 하이링크</button>
                        <button className="selectOneOnHiLinkAndGraphView GraphButton">지식 그래프</button>
                      </div>
                      <div className="hiLinkView">
                        <div className="oneHiLinkRec">
                          <div className="hiLinkTitleRec">
                            <button className="hiLinkSettingButton"> <FontAwesomeIcon icon={faEllipsisV} size="x" style={{ justify_content: 'center', align_items: 'center' }} /> </button>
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
        
                      </div>
                      <div className="hiLinkViewSettings">
        
        
        
                      </div>
                    </div>
        
                  </div>
                </div>
        
        
              </div>
        
            </div >
    )
}

export default Act2ForTest;