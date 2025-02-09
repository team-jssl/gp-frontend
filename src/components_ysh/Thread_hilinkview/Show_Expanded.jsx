import React from "react";
import { useState } from "react";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBold, faEllipsisV, faPlus } from '@fortawesome/free-solid-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import * as HilinkContents from "./Show_Hilink_Contents"

import classNames from "classnames";

function ShowExpanded(item, setHiLinks, i) {
    const zIndexValue = 1000 - i;
    return <div class="accordion-item" style={{ position: "relative" }}>

        <h2 class="accordion-header">

            <div className="hiLinkThreeDotRec" style={{zIndex:zIndexValue}}>


                <div class="dropdown">
                    <button class="btn" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                        <FontAwesomeIcon icon={faEllipsisV} font-size="25px" style={{justify_content: 'center', align_items: 'center'}} />
                    </button>
                    <ul class="dropdown-menu" style={{position:"absolute", zIndex:1000}}>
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

                {HilinkContents.ShowHiLinkContents(item)}

                <button className="hiLinkModifyButton">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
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