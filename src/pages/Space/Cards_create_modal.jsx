import React, { useState } from "react";

function Cards_create_modal({ spaceId, axiosInstance, onClose, setCards }) {
  const [title, setTitle] = useState("");

  const handleSave = () => {
    if (!title.trim()) return;

    axiosInstance
      .post("/cards", {
        spaceId: spaceId,
        title: title.trim(),
      })
      .then((res) => {
        console.log("카드 생성 완료:", res.data);

        // ✅ 항상 최신 cards 상태를 기반으로 추가
        setCards(prevCards => [...prevCards, res.data]);

        onClose(); // 모달 닫기
      })
      .catch((err) => {
        console.error("카드 생성 실패:", err);
      });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="bg-white p-4 rounded-lg shadow-lg max-w-md w-full">
        <div className="text-xl font-semibold">새 카드 생성</div>
        <div className="text-gray-600 mb-1">카드 제목을 입력하세요.</div>
        <div className="mb-2">
          <input
            type="text"
            placeholder="예: NAT(Network Address Translation)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:border-blue-500"
          />
        </div>
        <div className="flex justify-end space-x-2">
          <div
            onClick={onClose}
            className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100"
          >
            취소
          </div>
          <div
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-700"
          >
            생성
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cards_create_modal;
