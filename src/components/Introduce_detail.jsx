function Introduce_detail() {
  return (
    <div className=" text-black min-h-screen p-6">
      <div className="max-w-6xl mx-auto py-16">
        <div className="text-center mb-20">
          <div className="text-[#0a57ff] font-bold tracking-widest text-sm border-b-2 border-[#0a57ff] inline-block uppercase">
            MAIN COMPONENT
          </div>
          <div className="text-lg md:text-2xl font-bold mt-4 bg-clip-text text-transparent bg-gradient-to-r from-[#0059ff] to-[#4e0dff]">
            하나의 스페이스 안에 귀속되어 작동하는 컴포넌트들
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group relative bg-[#f5f5f5] rounded-xl p-8 border border-[#2a2a2a] hover:border-[#6366f1] transition duration-300 hover:shadow-[0_0_15px_rgba(0,132,255,0.5)] overflow-hidden">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#ff00ff] to-[#6366f1] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-lg bg-[#ebebeb] flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(7,135,255,0.5)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="h-8 w-8 text-[#0b6dff]"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
                  />
                </svg>
              </div>
              <div className="text-xl font-bold mb-3">스레드</div>
              <div className="text-gray-600">
                사용자가 질문을 입력하는 공간
                <br />
                사용자의 질문의 주제를 파악해서 비슷한 개념의 기존 스페이스로
                연결하거나, 관련된 새로운 스페이스를 자동으로 생성
              </div>
              <div className="mt-6 pt-6 border-t border-[#2a2a2a]">
                <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#c2c2c2] text-[#1874ff]">
                  Thread
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative bg-[#f5f5f5] rounded-xl p-8 border border-[#2a2a2a] hover:border-[#6366f1] transition duration-300 hover:shadow-[0_0_15px_rgba(0,132,255,0.5)] overflow-hidden">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#ff00ff] to-[#6366f1] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-lg bg-[#ebebeb] flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(7,135,255,0.5)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="h-8 w-8 text-[#0b6dff]"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z"
                  />
                </svg>
              </div>
              <div className="text-xl font-bold mb-3">지식 카드</div>
              <div className="text-gray-600">
                스레드에서 사용자와 AI 간의 대화를 기반으로 자동 정리된 컴포넌트
                <br />
                카드를 직접 수정할 수 있어 필요에 따라 내용 수정 가능
              </div>
              <div className="mt-6 pt-6 border-t border-[#2a2a2a]">
                <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#c2c2c2] text-[#1874ff]">
                  Card
                </div>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative bg-[#f5f5f5] rounded-xl p-8 border border-[#2a2a2a] hover:border-[#6366f1] transition duration-300 hover:shadow-[0_0_15px_rgba(0,132,255,0.5)] overflow-hidden">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#ff00ff] to-[#6366f1] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-lg bg-[#ebebeb] flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(7,135,255,0.5)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="h-8 w-8 text-[#0b6dff]"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z"
                  />
                </svg>
              </div>
              <div className="text-xl font-bold mb-3">그래프</div>
              <div className="text-gray-600">
                지식 카드들의 내용을 바탕으로, 비슷한 개념들을 묶어 시각화 <br/>
                지식 간의 연결 관계를 한눈에 파악할 수 있고, 구조적인 이해가 가능해짐
              </div>
              <div className="mt-6 pt-6 border-t border-[#2a2a2a]">
                <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#c2c2c2] text-[#1874ff]">
                  Graph
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Introduce_detail;
