import React from "react";
import { useState } from "react";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBold, faEllipsisV, faPlus } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import * as HilinkContents from "./ShowHilinkContents"

import classNames from "classnames";

function ShowExpanded(item, setHiLinks) {
  return <div class="accordion-item" style={{ position: "relative" }}>

    <h2 class="accordion-header">

      <div className="hiLinkThreeDotRec">


        <div class="dropdown">
          <button class="btn" type="button" data-bs-toggle="dropdown" aria-expanded="false">
            <FontAwesomeIcon icon={faEllipsisV} font-size="25px" style={{ justify_content: 'center', align_items: 'center' }} />
          </button>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#">이름 바꾸기</a></li>
            <li><a class="dropdown-item" href="#">삭제</a></li>
          </ul>
        </div>
      </div>

      <button class={classNames("accordion-button", { collapsed: !item.expanded })}
 onClick={() => console.log(1)/*expanded값이 변경되었음을 서버에 보내야 함*/}
        type="button" data-bs-toggle="collapse" data-bs-target={"#" + item.hilinkId} aria-expanded={item.expanded ? "true" : "false"} aria-controls={item.hilinkId}>
        <div style={{ width: "3%" }}></div> <div style={{ fontSize: "20px", fontWeight: "bold" }}>{item.hilinkName}</div>
      </button>
    </h2>
    <div id={item.hilinkId} class={classNames("accordion-collapse", "collapse", { show: item.expanded })}>
      <div class="accordion-body">

        {HilinkContents.ShowHiLinkContents(item)}
        {/*modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode === true && ShowHiLinkModifyView(item)*/}
        {/*item.expanded === false && modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode === false &&
ShowHiLinkContents(item, modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode)*/}
      </div>
    </div>
  </div>
}

export default ShowExpanded;