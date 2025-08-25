import { useState, useEffect } from "react";

function Test2() {
  const [selectedText, setSelectedText] = useState("");
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const handleMouseUp = () => {
        //
      const selection = window.getSelection();
      const text = selection.toString().trim();

      if (text) {
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        setSelectedText(text);

        // 선택된 텍스트의 윗부분 좌표 사용
        setPosition({
          x: rect.left + window.scrollX,
          y: rect.top + window.scrollY,
        });

        setShowDropdown(true);
      } else {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mouseup", handleMouseUp);    // mouseup을 할 때(마우스를 뗄 때) "handleMouseUp 함수를 실행한다."

    // 컴포넌트 언마운트시 이벤트 제거
    return () => {
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-xl font-bold mb-4">텍스트 드래그 테스트</h1>
      <p>
        여기에서 원하는 텍스트를 드래그하면,
        선택된 텍스트 바로 <b>위</b>에 드롭다운이 나타납니다.
      </p>

      {showDropdown && (
        <div
          className="absolute bg-white border rounded-lg shadow-lg p-2"
          style={{
            top: position.y - 50, // 텍스트 위쪽에 띄우기 (간격 50px 정도)
            left: position.x,
          }}
        >
          <p className="font-semibold">{selectedText}</p>
          <button className="block w-full text-left px-2 py-1 hover:bg-gray-100">
            복사하기
          </button>
          <button className="block w-full text-left px-2 py-1 hover:bg-gray-100">
            검색하기
          </button>
        </div>
      )}
    </div>
  );
}


export default Test2;