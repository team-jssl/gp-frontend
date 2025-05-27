import React from "react";
import { useState } from "react";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBold, faEllipsisV, faPlus } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

/* 수정을 위한 화면 구현 */
function ShowHiLinkModifyContents(auth, item, setHiLinks, modifyHiLinkArr, SetModifyHiLinkArr, userSummaryTexts, hilinkColors, SetHilinkColors) {
    //console.log(userSummaryTexts.current);
    console.log(hilinkColors);

    const index1 = hilinkColors.findIndex(
        (element) => element.hilink_id === item.hilinkId
    )

    const index2 = userSummaryTexts.current.findIndex(
        (element) => element.hilink_id === item.hilinkId
    )



    //const userSummaryText = userSummaryTexts.current.find((element) => element.hilink_id === item.hilinkId);

    //console.log(userSummaryText);
    return (
        <div className="hiLinkContents">

            <input type="color" value={`#${hilinkColors[index1].color}`} onChange={(e) => {
                let copiedHiLinkColors = [...hilinkColors];
                copiedHiLinkColors[index1].color = e.target.value.replace("#", "");

                SetHilinkColors(copiedHiLinkColors);
            }
            }

            />

            <div className="hiLinkHighlightRec">
                <div className="hiLinkHighlightMeta">
                    <p><span style={{ fontWeight: "bold", backgroundColor: item.hilinkColor }}>하이라이트</span></p>
                </div>
                <div className="hiLinkHighlightContents">

                    {item.highlights.map(oneHighlight => (
                        <div>{oneHighlight.content}</div>
                    ))}
                    <button className="no-hover" style={{ padding: 0, borderRadius: "50%", marginLeft: "20px" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                            <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V9Z" clip-rule="evenodd" />
                        </svg>
                    </button>

                </div>
            </div>
            <div className="hiLinkAiSummaryRec">
                <div className="hiLinkAiSummaryMeta">
                    <p><span style={{ fontWeight: "bold", backgroundColor: item.hilinkColor }}>Ai 요약</span></p>
                </div>
                <div className="hiLinkAiSummaryContent">{item.hilinkAiSummary}</div>
                <button style={{
                    borderColor: "darkgrey", borderWidth: "2px", borderRadius: "5px",
                    padding: "2px 10px 2px 10px", marginTop: "10px"
                }}>
                    생성하기</button>
            </div>
            <div className="hiLinkUserSummaryRec">
                <div className="hiLinkUserSummaryMeta">
                    <p><span style={{ fontWeight: "bold", backgroundColor: item.hilinkColor }}>메모</span></p>
                </div>



                <textarea ref={(el) => (userSummaryTexts.current[index2].userSummaryText = el)} >
                    {userSummaryTexts.current[index2].userSummaryText}
                </textarea>
            </div>



        </div>)
}

export { ShowHiLinkModifyContents };