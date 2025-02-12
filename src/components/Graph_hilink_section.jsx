import React from "react";
import { useState } from "react";

function Graph_hilink_section(props) {
  return (
    <div
          className="bg-green-200 flex-grow min-w-xl p-2"
          style={{ width: `${100 - props.leftWidth}%`, height: "100%" }}
        >
          <div
            className="flex flex-col bg-white rounded-md h-full"
            style={{ height: "100%" }}
          >
            {/* 선택창 */}
            <div className="px-5 py-4 bg-amber-200">
              <select
                className="block px-3 py-2 w-full text-gray-700 font-semibold bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                name="spaces"
              >
                <option value="">하이링크 선택</option>
                <option value="Space1">하이링크1</option>
                <option value="Space2">하이링크2</option>
                <option value="Space3">하이링크3</option>
              </select>
            </div>

            {/* 하이링크 내용 */}
            <div className="bg-fuchsia-200 flex-grow flex flex-col">
              {/* 하이링크 제목 */}
              <div className="bg-lime-400 m-3 p-3 text-xl">하이링크 제목</div>

              {/* 구분선 */}
              <div className="border-t"></div>

              {/* 하이링크 내용 컨테이너 */}
              <div className="bg-orange-50 m-3 p-3 flex-grow min-h-0 h-0 min-w-0 overflow-y-auto">
                하이링크 내용 컨테이너
                <div className="bg-orange-100 p-1 ">
                  하이라이트 내용 컨테이너
                  <div className="bg-orange-200 m-1 p-1 font-extrabold text-lg">
                    [하이라이트 제목]
                  </div>
                  <div className=" bg-orange-300 m-2 p-1 text-base break-words">
                    하이라이트 내용
                    <br />
                  </div>
                </div>
                <div>
                  <div>AI 요약 제목</div>
                  <div>Ai 요약 내용</div>
                </div>
                <div>
                  <div>메모 제목</div>
                  <div>메모 내용</div>
                </div>
              </div>
            </div>
          </div>
        </div>
  );
}

export default Graph_hilink_section;