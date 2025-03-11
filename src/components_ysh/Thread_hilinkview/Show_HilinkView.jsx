import React from "react";
import { useState } from "react";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBold, faEllipsisV, faPlus } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import ShowExpanded from "./Show_Expanded";


/* 스레드뷰의 하이링크뷰 구현 */

function ShowHiLinkView(auth, hiLinks, setHiLinks, modifyHiLinkArr, SetModifyHiLinkArr, userSummaryTexts, hilinkColors, SetHilinkColors) {
  // HiLink 관련 동작 구현

  // 1) 페이지 접고 펴기 기능 구현을 위한 변수 및 함수

  console.log(hiLinks);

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
        copiedmodifyHiLinkArr[i].modifyContentMode = !copiedmodifyHiLinkArr[i].modifyContentMode;
        SetModifyHiLinkArr(copiedmodifyHiLinkArr);
        // console.log(copiedmodifyHiLinkArr[i].modifyContentMode);
        break;
      }
    }

  }
  console.log(`길이 : ${hiLinks.length}`);
  console.log(hiLinks);
  console.log(modifyHiLinkArr);
  return <>
    <div className="hiLinkView">

      <div class="accordion accordion-flush" id="accordionPanelsStayOpenExample" style={{ width: "100%" }}>

        {hiLinks.length == 0 && <></>}
        {hiLinks.length != 0 &&
          hiLinks.map((item, i) => (
            <>
              {ShowExpanded(auth, item, hiLinks, setHiLinks, modifyHiLinkArr, SetModifyHiLinkArr, userSummaryTexts,hilinkColors, SetHilinkColors, i)}
            </>
          ))
        }
      </div>

    </div >

    <div className="hiLinkViewSettings">
    </div>
  </>
}

export default ShowHiLinkView