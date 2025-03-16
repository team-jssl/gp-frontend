import React from "react";
import { useState } from "react";

function Graph_hilink_section({leftWidth, hilinks}) {
  return (
    <div
      className="bg-green-200 flex-grow min-w-xl p-2"
      style={{ width: `${100 - leftWidth}%`, height: "100%" }}
    >
      <div
        className="flex flex-col bg-white rounded-md h-full"
        style={{ height: "100%" }}
      >
        {/* 선택창 섹션 */}
        <div className="px-5 py-3">
          <select
            className="block px-3 py-2 w-full
                 text-gray-700 font-semibold truncate
                  bg-white border border-gray-300 rounded-md shadow-sm 
                  focus:outline-none focus:ring-0 focus:border-gray-400
                  "
            name="spaces"
          >
            <option value="">
              하이링크 선택 하이링크 선택 하이링크 선택 하이링크 선택 하이링크
              선택
            </option>
            <option value="Space1">하이링크1</option>
            <option value="Space2">하이링크2</option>
            <option value="Space3">하이링크3</option>
          </select>
        </div>

        {/* 하이링크 섹션 */}
        <div className="flex-grow flex flex-col">
          {/* 하이링크 제목 */}
          <div className="px-4 py-2 text-xl font-extrabold">하이링크 제목</div>

          {/* 구분선 */}
          <div className="relative flex justify-center">
            <div className="mx-3  absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-transparent bg-gradient-to-r from-gray-800 via-gray-500 to-transparent opacity-75"></div>
          </div>
          

          {/* 하이링크 내용 컨테이너 */}
          <div className="m-2 p-1 flex-grow min-h-0 h-0 min-w-0 overflow-y-auto">
            {/* 하이라이트 내용 컨테이너 */}
            <div className=" p-1 ">
              <div className="m-1 p-1 font-extrabold text-lg">
                <span className="bg-orange-200">[하이라이트 제목]</span>
              </div>
              <div className=" m-2 p-1 text-base break-words">
                하이라이트 내용
              </div>
            </div>

            {/* AI 요약 컨테이너 */}
            <div className=" p-1 ">
              <div className="m-1 p-1 font-extrabold text-lg">
                <span className="bg-orange-200">[AI 요약 제목]</span>
              </div>
              <div className=" m-2 p-1 text-base break-words">
                AI 요약 내용
              </div>
            </div>

            {/* 메모 컨테이너 */}
            <div className=" p-1 ">
              <div className="m-1 p-1 font-extrabold text-lg">
                <span className="bg-orange-200">[메모 제목]</span>
              </div>
              <div className="  m-2 p-1 text-base break-words">
                메모 내용
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Graph_hilink_section;
