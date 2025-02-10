import React from "react";
import { useState } from "react";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBold, faEllipsisV, faPlus } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import * as HilinkContents from "./Show_Hilink_Contents"
import * as HilinkModifyContents from "./Show_Hilink_Modify_Contents"


import classNames from "classnames";

function ShowExpanded(item, setHiLinks, i) {
    const zIndexValue = 1000 - i;
    return <div class="accordion-item" style={{ position: "relative" }}>

        <h2 class="accordion-header">

            <div className="hiLinkThreeDotRec" style={{ zIndex: zIndexValue }}>


                <div class="dropdown">
                    <button class="btn" type="button" data-bs-toggle="dropdown" aria-expanded="false" >
                        <FontAwesomeIcon icon={faEllipsisV} font-size="25px" style={{ justify_content: 'center', align_items: 'center' }} />
                    </button>
                    <ul class="dropdown-menu" style={{ position: "absolute", zIndex: 1000 }}>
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
            <div class="accordion-body" style={{ position: "relative" }}>

                {/*HilinkContents.ShowHiLinkContents(item)*/}
                {HilinkModifyContents.ShowHiLinkModifyContents(item, setHiLinks)}
                <button className="hiLinkModifyButton">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="darkgrey" className="size-6">
                        <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32L19.513 8.2Z" />
                    </svg>
                </button>



                {/*modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode === true && ShowHiLinkModifyView(item)*/}
                {/*item.expanded === false && modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode === false &&
ShowHiLinkContents(item, modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyMode)*/}
            </div>
        </div>
    </div>
}





export default ShowExpanded;