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


/* 아코디언 구조 */

function ShowExpanded(item, setHiLinks, modifyHiLinkArr, SetModifyHiLinkArr, i, copiedHiLinks, setCopiedHiLinks) {
    const zIndexValue = 1000 - i;

    const modifyMode = modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode;

    return <div class="accordion-item" style={{ position: "relative" }}>

        <h2 class="accordion-header">

            <div className="hiLinkThreeDotRec" style={{ zIndex: zIndexValue }}>


                <div class="dropdown">
                    <button class="btn no-hover no-focus" type="button" data-bs-toggle="dropdown" aria-expanded="false" >
                        <FontAwesomeIcon icon={faEllipsisV} font-size="25px" style={{ justify_content: 'center', align_items: 'center' }} />
                    </button>
                    <ul class="dropdown-menu" style={{ position: "absolute", zIndex: 1000 }}>
                        <li onClick={()=>{SetModifyHiLinkArr()}}><a class="dropdown-item" href="#">이름 바꾸기</a></li>
                        <li><a class="dropdown-item" href="#">삭제</a></li>
                    </ul>
                </div>
            </div>

            <button class={classNames("accordion-button", { collapsed: !item.expanded })}
                  onClick={() => {
                  }}
                type="button" data-bs-toggle="collapse" data-bs-target={modifyMode ? "unable to close" : "#" + item.hilinkId} aria-expanded={item.expanded ? "true" : "false"} aria-controls={item.hilinkId}>
                <div style={{ width: "3%" }}></div> <div style={{ fontSize: "20px", fontWeight: "bold" }}>{item.hilinkName}</div>
            </button>
        </h2>
        <div id={item.hilinkId} class={classNames("accordion-collapse", "collapse", { show: item.expanded })}>
            <div class="accordion-body" style={{ position: "relative" }}>
                {modifyMode === false && HilinkContents.ShowHiLinkContents(item)}
                {modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode === true && HilinkModifyContents.ShowHiLinkModifyContents(item, setHiLinks, modifyHiLinkArr, SetModifyHiLinkArr)}
                <button className="hiLinkModifyButton" onClick={() => {ChangeModifiableMode(modifyHiLinkArr, SetModifyHiLinkArr, item.hilinkId)
                }}>
                    {/*수정모드가 아닐 때의 아이콘*/}
                    {modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode === false &&
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="darkgrey" className="size-7">
                            <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32L19.513 8.2Z" />
                        </svg>
                    }
                    {/*수정모드일 때의 아이콘*/}
                    {modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode === true &&
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="darkgrey" class="size-7">
                            <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-.53 14.03a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V8.25a.75.75 0 0 0-1.5 0v5.69l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3Z" clip-rule="evenodd" />
                        </svg>
                    }
                </button>



                {/*modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode === true && ShowHiLinkModifyView(item)*/}
                {/*item.expanded === false && modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode === false &&
ShowHiLinkContents(item, modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode)*/}
            </div>
        </div>
    </div>
}

const ChangeModifiableMode = (modifyHiLinkArr, SetModifyHiLinkArr, hilinkId) => {

    let copiedmodifyHiLinkArr = [...modifyHiLinkArr];

    // id가 같은 hilink를 찾아서, 그 애에 대해서 modifymode를 바꾼다.
    for (let i = 0; i < copiedmodifyHiLinkArr.length; i++) {
        if (copiedmodifyHiLinkArr[i].hilink_id === hilinkId) {
            // id가 같은 애가 현재 modifyMode라면,
            if(copiedmodifyHiLinkArr[i].modifyContentMode === true)
            {
                // 정보들을 갱신한다.(원래대로라면, 서버에 정보를 보내고 보낸 정보를 표현해야 할듯.)

                // 그 내용을 가져와서 바꾼다.

                //(굳이 지금은 구현할 필요는 없을듯)

            }



            copiedmodifyHiLinkArr[i].modifyContentMode = !copiedmodifyHiLinkArr[i].modifyContentMode;
            SetModifyHiLinkArr(copiedmodifyHiLinkArr);


            // console.log(copiedmodifyHiLinkArr[i].modifyContentMode);
            break;
        }
    }

}





export default ShowExpanded;