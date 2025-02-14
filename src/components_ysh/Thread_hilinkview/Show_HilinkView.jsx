import React from "react";
import { useState } from "react";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBold, faEllipsisV, faPlus } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import ShowExpanded from "./Show_Expanded";

function ShowHiLinkView(hiLinks, setHiLinks, modifyHiLinkArr, SetModifyHiLinkArr) {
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
        copiedmodifyHiLinkArr[i].modifyContentMode = !copiedmodifyHiLinkArr[i].modifyContentMode;
        SetModifyHiLinkArr(copiedmodifyHiLinkArr);
        // console.log(copiedmodifyHiLinkArr[i].modifyContentMode);
        break;
      }
    }

  }



  return <>
    <div className="hiLinkView">

      <div class="accordion accordion-flush" id="accordionPanelsStayOpenExample" style={{ width: "100%" }}>
        {
          hiLinks.map((item,i) => (
            <>
              {ShowExpanded(item, setHiLinks,modifyHiLinkArr, SetModifyHiLinkArr, i)}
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
                    modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode === false &&
                    <li><a class="dropdown-item" href="#" onClick={() => { ChangeModifyHiLinkArr(SetModifyHiLinkArr, item.hilinkId) }}>수정</a></li>
                  }
                  {
                    modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode === true &&
                    <li><a class="dropdown-item" href="#" onClick={() => { ChangeModifyHiLinkArr(SetModifyHiLinkArr, item.hilinkId) }}>수정취소</a></li>
                  }
                  <li><a class="dropdown-item" href="#">삭제</a></li>
                </ul>
              </div>
              <div className="hiLinkTitleName">{item.hilinkName}</div>
              <button className="hiLinkDropdownButton" onClick={() => FoldOrOpenContents(hiLinks, setHiLinks, item.hilinkId)}> <FontAwesomeIcon icon={faCaretDown} size="x" style={{ justify_content: 'center', align_items: 'center' }} /> </button>
            </div>


            {modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode === true && ShowHiLinkModifyView(item)}

            {item.expanded === false && modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode === false &&
              ShowHiLinkContents(item, modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode)}

          </div>

        ))*/
      }

    </div >

    <div className="hiLinkViewSettings">
    </div>
  </>
}

export default ShowHiLinkView