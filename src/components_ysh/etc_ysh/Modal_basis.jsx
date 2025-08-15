          <>
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              //onClick={closeModal}
            ></div>

            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div
                className="bg-white p-[30px] flex flex-col gap-[18px] rounded-lg shadow-xl max-w-2xl w-full max-h-[70vh] h-full overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* 모달 헤더 */}
                <div className="flex justify-between items-center">
                  <div className="text-[20px] font-[700] text-black">
                  </div>
                  <div
                    //onClick={closeModal}
                    className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </>