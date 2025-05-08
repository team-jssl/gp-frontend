
function Querybar(){
    
    return(
        <div className="w-64 min-h-screen bg-white shadow-md flex flex-col">
        {/* Logo */}
        <div className="p-4">
          <div className="font-bold text-[#36C] text-[24px]">HiMind</div>
        </div>
        
        {/* Home button */}
        <div className="p-4 flex items-center ">
          <div className='w-full p-2 hover:bg-gray-100 rounded cursor-pointer'>🏠홈</div>
        </div>
        
        {/* Spaces section */}
        <div className="mt-4 px-4">
          <div className="text-sm text-gray-500">스페이스</div>
          
          {/* Space items */}
          <div className="mt-2 p-2 flex items-center hover:bg-gray-100 rounded cursor-pointer">
            <div>💻네트워크</div>
          </div>
          
          <div className="mt-1 p-2 flex items-center hover:bg-gray-100 rounded cursor-pointer">
            <div>🤖딥러닝</div>
          </div>
        </div>
        
        {/* User section - bottom of sidebar */}
        <div className="mt-auto p-4 flex items-center">
          <div className="h-8 w-8 bg-gray-300 rounded-full flex items-center justify-center mr-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>
          <div className='text-[#000] text-[20px]'>홍길동</div>
        </div>
      </div>
    );
}

export default Querybar;