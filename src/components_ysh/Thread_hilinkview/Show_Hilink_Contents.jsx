import React from "react";
import { useState } from "react";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBold, faEllipsisV, faPlus } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


/*아코디언 내부의 한 컨텐츠(하이라이트, ai요약, user요약약)*/

function ShowHiLinkContents(item) {
    console.log(item);
    return (
        <div className="hiLinkContents">
            <div className="hiLinkHighlightRec">
                <div className="hiLinkHighlightMeta">
                    <p><span style={{ fontWeight: "bold", backgroundColor: `#${item.color}` }}>하이라이트</span></p>
                </div>
                <div className="hiLinkHighlightContents">

                    {item.highlights.map(oneHighlight => (
                        <div>{oneHighlight.content}</div>
                    ))}

                </div>
            </div>
            <div className="hiLinkAiSummaryRec">
                <div className="hiLinkAiSummaryMeta">
                    <p><span style={{ fontWeight: "bold", backgroundColor: `#${item.color}` }}>Ai 요약</span></p>
                </div>
                <div className="hiLinkAiSummaryContent">{item.aiSummary}</div>

            </div>
            <div className="hiLinkUserSummaryRec">
                <div className="hiLinkUserSummaryMeta">
                    <p><span style={{ fontWeight: "bold", backgroundColor: `#${item.color}` }}>메모</span></p>
                </div>
                <div className="hiLinkUserSummaryContent">{item.userSummary}</div>
            </div>
        </div>
    )
}

export { ShowHiLinkContents };