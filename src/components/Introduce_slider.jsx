import AskImage from "../assets/Ask.png";
import SummaryImage from "../assets/Summary.png";
import ShareImage from "../assets/Share.png";

function Inroduce_slider() {
  return (
    <div className="p-5">
      <div className="relative mx-32 ">
        <div className="sticky top-0 h-[700px] flex flex-col items-center justify-center rounded-2xl bg-[#fafafa] border-[#d8e4ff] border-2 shadow-[#db28ff] shadow-lg">
          <div className="">
            <div className="lg:mx-auto lg:grid lg:max-w-7xl lg:grid-flow-col-dense lg:grid-cols-2 lg:gap-24 lg:px-8 ">
              <div className="mx-auto max-w-xl px-6 lg:mx-0 lg:max-w-none lg:py-16 lg:px-0 ">
                <div>
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1962ff]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="h-8 w-8 text-white"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z"
                        />
                      </svg>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="text-3xl font-bold tracking-tight text-black">
                      Ask
                    </div>
                    <div className="mt-4 text-lg text-black">
                      Perplexity의 Sonar API를 사용하여 웹 출처 기반의 신뢰성
                      있는 응답을 제공합니다.
                    </div>
                    <div className="mt-6">
                      <div
                        className="inline-flex rounded-lg bg-[#1962ff] px-4 py-1.5 text-base font-semibold leading-7 text-white shadow-sm ring-1 ring-[#1c5be4] hover:bg-[#0b4edd] hover:ring-[#0b4edd]"
                        href="/login"
                      >
                        메인 챗봇 에이전트
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-12 sm:mt-16 lg:mt-0">
                <div className="mr-48 pl-6 rounded-2xl md:mr-16 lg:relative lg:m-0 lg:h-full lg:px-0 ">
                  <img
                    width="600"
                    height="486"
                    className="w-full max-w-full h-auto object-contain rounded-xl shadow-2xl ring-1 ring-black ring-opacity-5"
                    src={AskImage}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------- */}

        <div className="sticky top-0 h-[700px] flex flex-col items-center justify-center rounded-2xl bg-[#fafafa] border-[#d8e4ff] border-2 shadow-[#db28ff] shadow-lg">
          <div className="">
            <div className="lg:mx-auto lg:grid lg:max-w-7xl lg:grid-flow-col-dense lg:grid-cols-2 lg:gap-24 lg:px-8 ">
              <div className="mx-auto max-w-xl px-6 lg:mx-0 lg:max-w-none lg:py-16 lg:px-0 ">
                <div>
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1962ff]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="h-8 w-8 text-white"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z"
                        />
                      </svg>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="text-3xl font-bold tracking-tight text-black">
                      Summary
                    </div>
                    <div className="mt-4 text-lg text-black">
                      Amazon Nova Lite 모델을 이용해 대화에서 
                      주요 지식을 추출하고, 카드에 추가하고, 신규 카드들을 그룹화하는 작업을 순차적으로 진행<br />
                      원본 유지율을 측정하고, 이를 핵심 성과 지표로 삼아 지속적인 개선을 수행
                    </div>
                    <div className="mt-6">
                      <div
                        className="inline-flex rounded-lg bg-[#1962ff] px-4 py-1.5 text-base font-semibold leading-7 text-white shadow-sm ring-1 ring-[#1c5be4] hover:bg-[#0b4edd] hover:ring-[#0b4edd]"
                        href="/login"
                      >
                        자동 정리 에이전트
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-12 sm:mt-16 lg:mt-0">
                <div className="mr-48 pl-6 rounded-2xl md:mr-16 lg:relative lg:m-0 lg:h-full lg:px-0 ">
                  <img
                    width="600"
                    height="486"
                    className="w-full max-w-full h-auto object-contain rounded-xl shadow-2xl ring-1 ring-black ring-opacity-5"
                    src={SummaryImage}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* -------------------------------------------- */}

        <div className="sticky top-0 h-[700px] flex flex-col items-center justify-center rounded-2xl bg-[#fafafa] border-[#d8e4ff] border-2 shadow-[#db28ff] shadow-lg">
          <div className="">
            <div className="lg:mx-auto lg:grid lg:max-w-7xl lg:grid-flow-col-dense lg:grid-cols-2 lg:gap-24 lg:px-8 ">
              <div className="mx-auto max-w-xl px-6 lg:mx-0 lg:max-w-none lg:py-16 lg:px-0 ">
                <div>
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1962ff]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="h-8 w-8 text-white"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z"
                        />
                      </svg>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="text-3xl font-bold tracking-tight text-black">
                      Share
                    </div>
                    <div className="mt-4 text-lg text-black">
                      대화 내용을 기반으로 자동 정리된 내용을 링크를 통해 공유
                    </div>
                    <div className="mt-6">
                      <div
                        className="inline-flex rounded-lg bg-[#1962ff] px-4 py-1.5 text-base font-semibold leading-7 text-white shadow-sm ring-1 ring-[#1c5be4] hover:bg-[#0b4edd] hover:ring-[#0b4edd]"
                        href="/login"
                      >
                        지식 공유
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-12 sm:mt-16 lg:mt-0">
                <div className="mr-48 pl-6 rounded-2xl md:mr-16 lg:relative lg:m-0 lg:h-full lg:px-0 ">
                  <img
                    width="600"
                    height="486"
                    className="w-full max-w-full h-auto object-contain rounded-xl shadow-2xl ring-1 ring-black ring-opacity-5"
                    src={ShareImage}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Inroduce_slider;
