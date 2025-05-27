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

import createAxiosInstance from "../../API/createAxiosInstance.jsx";


/* 아코디언 구조 */

function ShowExpanded(auth, item, hiLinks, setHiLinks, modifyHiLinkArr, SetModifyHiLinkArr, userSummaryTexts, hilinkColors, SetHilinkColors, i) {
    console.log(userSummaryTexts.current);

    console.log(item)


    console.log(hilinkColors);

    const zIndexValue = 1000 - i;
    console.log(modifyHiLinkArr);
    if (modifyHiLinkArr.length == 0) return;
    const modifyMode = modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode;

    return <div class="accordion-item" style={{ position: "relative" }}>

        <h2 class="accordion-header">

            <div className="hiLinkThreeDotRec" style={{ zIndex: zIndexValue }}>


                <div class="dropdown">
                    <button class="btn no-hover no-focus" type="button" data-bs-toggle="dropdown" aria-expanded="false" >
                        <FontAwesomeIcon icon={faEllipsisV} font-size="25px" style={{ justify_content: 'center', align_items: 'center' }} />
                    </button>
                    <ul class="dropdown-menu" style={{ position: "absolute", zIndex: 1000 }}>
                        <li onClick={() => { SetModifyHiLinkArr() }}><a class="dropdown-item" href="#">이름 바꾸기</a></li>
                        <li><a class="dropdown-item" href="#">삭제</a></li>
                    </ul>
                </div>
            </div>

            <button class={classNames("accordion-button", { collapsed: !item.expanded })}
                onClick={() => {
                }}
                type="button" data-bs-toggle="collapse" data-bs-target={modifyMode ? "unable to close" : "#" + item.hilinkId} aria-expanded={item.expanded ? "true" : "false"} aria-controls={item.hilinkId}>
                <div style={{ width: "3%" }}></div> <div style={{ fontSize: "20px", fontWeight: "bold" }}>{item.title}</div>
            </button>
        </h2>
        <div id={item.hilinkId} class={classNames("accordion-collapse", "collapse", { show: item.expanded })}>
            <div class="accordion-body" style={{ position: "relative" }}>
                {modifyMode === false && HilinkContents.ShowHiLinkContents(item)}
                {modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode === true && HilinkModifyContents.ShowHiLinkModifyContents(auth, item, setHiLinks, modifyHiLinkArr, SetModifyHiLinkArr, userSummaryTexts, hilinkColors, SetHilinkColors)}
                {/*여기에서가 수정, 저장버튼*/}
                <button className="hiLinkModifyButton" onClick={() => {
                    ChangeModifiableMode(auth, modifyHiLinkArr, SetModifyHiLinkArr, item.hilinkId, userSummaryTexts, hilinkColors,SetHilinkColors, hiLinks, setHiLinks)
                }}>
                    {modifyHiLinkArr.find(inneritem => inneritem.hilink_id === item.hilinkId).modifyContentMode === false &&
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="darkgrey" className="size-7">
                            <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32L19.513 8.2Z" />
                        </svg>
                    }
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

const ChangeModifiableMode = (auth, modifyHiLinkArr, SetModifyHiLinkArr, hilinkId, userSummaryTexts,hilinkColors,SetHilinkColors, hiLinks, setHiLinks) => {
    let copiedmodifyHiLinkArr = [...modifyHiLinkArr];

    for (let i = 0; i < copiedmodifyHiLinkArr.length; i++) {
        if (copiedmodifyHiLinkArr[i].hilink_id === hilinkId) {

            // 여기에서, modifymode가 true일 때, false로 바뀌면서 정보 송신
            if (copiedmodifyHiLinkArr[i].modifyContentMode === true) {
                const axiosInstance = createAxiosInstance(auth);

                console.log(userSummaryTexts.current);

                const userSummaryText = userSummaryTexts.current.find((element) => element.hilink_id === hilinkId).userSummaryText;

                const hilinkColor = hilinkColors.find((element) => element.hilink_id === hilinkId).color;
                console.log(hilinkColor);

                console.log(userSummaryText);

                const testPatch = {
                    "title": "ㅎㅇㅎㅇㅎㅇㅎㅇㅇ",
                    "color": hilinkColor.replace("#", ""),
                    "userSummary": userSummaryText.value
                }
                axiosInstance.patch(`/hilinks/${hilinkId}`, testPatch).then((result) => {
                    console.log(result.data)


                    let copiedhiLinks = [...hiLinks]

                    console.log(result.data)
                    console.log(copiedhiLinks.find((element) => element.hilinkId === hilinkId));


                    copiedhiLinks.find((element) => element.hilinkId === hilinkId).userSummary = result.data.userSummary;
                    copiedhiLinks.find((element) => element.hilinkId === hilinkId).color = result.data.color;
                    setHiLinks(copiedhiLinks)
                }
                ).catch((e) => { console.log(e) })





            }

            copiedmodifyHiLinkArr[i].modifyContentMode = !copiedmodifyHiLinkArr[i].modifyContentMode;
            SetModifyHiLinkArr(copiedmodifyHiLinkArr);
            // console.log(copiedmodifyHiLinkArr[i].modifyContentMode);
            break;
        }
    }

}





export default ShowExpanded;