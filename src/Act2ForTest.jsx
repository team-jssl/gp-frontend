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


          <div className="graphRec">
              <div className="graphView">
                  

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

  </div >
    )
}

export default Act2ForTest;