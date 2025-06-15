function Sidebar(props) {
  return (
    <div className="w-64 h-screen bg-white shadow-md flex flex-col overflow-hidden">
      {/* Logo */}
      <div className="p-4">
        <div
          className="font-bold text-[#36C] text-[24px] cursor-pointer"
          onClick={() => props.navigate("/")}
        >
          HiMind
        </div>
      </div>

      {/* Home button */}
      <div className="px-4 flex items-center">
        <div
          className="w-full p-2 hover:bg-gray-100 rounded cursor-pointer"
          onClick={() => props.navigate("/")}
        >
          🏠홈
        </div>
      </div>

      {/* Spaces section */}
      <div className="mt-4 px-4 flex-1 flex flex-col overflow-hidden">
        <div className="text-sm text-gray-500 pb-3">스페이스</div>

        {/* Space items */}
        <div
          className="flex-1 flex flex-col overflow-y-auto"
          style={{
            scrollbarWidth: "none", // Firefox
            msOverflowStyle: "none", // IE 10+
            overflowY: "scroll", // 스크롤 동작 유지
          }}
        >
          {/* Chrome, Edge, Safari에서는 ::-webkit-scrollbar로 숨김 */}
          <style>
            {`
      div::-webkit-scrollbar {
        display: none;
      }
    `}
          </style>

          {props.spaceArr.map((item) => (
            <div
              key={item.spaceId}
              className="mt-2 p-2 flex items-center hover:bg-gray-100 rounded cursor-pointer"
              onClick={() => props.spaceOnClickEvent(item.spaceId, item.title)}
            >
              <div>{item.title}</div>
            </div>
          ))}
        </div>
      </div>

      {/* User section */}
      <div className="p-4 flex items-center gap-2">
        <div className="h-[45px] w-[45px] bg-[#C2D6FF] rounded-full flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="33"
            viewBox="0 0 32 33"
            fill="none"
          >
            <path
              d="M6.49039 28.1827C6.49039 23.1643 10.5586 19.0962 15.5769 19.0962C20.5953 19.0962 24.6635 23.1643 24.6635 28.1827M20.7692 10.0096C20.7692 12.8773 18.4445 15.2019 15.5769 15.2019C12.7093 15.2019 10.3846 12.8773 10.3846 10.0096C10.3846 7.142 12.7093 4.81732 15.5769 4.81732C18.4445 4.81732 20.7692 7.142 20.7692 10.0096Z"
              stroke="black"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="text-[#272727] text-[16px] font-[600] truncate">
          {props.userName}
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
