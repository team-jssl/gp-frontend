import React from "react";

function Space_Header({space_title}) {
  return (
    <div className="w-full flex justify-between items-center px-3 ">
      {/* 스페이스 라벨 */}
      <div className="border border-neutral-800 rounded px-[16px] py-[5px] text-[16px] text-[#666] font-[600]">
        💻 {space_title}
      </div>

      {/* 버튼 */}
      <div className="bg-[#36C] hover:bg-blue-700 text-white text-[16px] font-[600] py-[5px] px-[25px] rounded">
        새 카드 생성
      </div>
    </div>
  );
}

export default Space_Header;
