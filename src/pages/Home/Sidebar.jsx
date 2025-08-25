import { useState, useRef, useEffect } from "react";
import createAxiosInstance from "../../API/createAxiosInstance";
import Cards_delete_modal from "../Space/Cards/Cards_delete_modal";
import logo from "../../assets/HiMind.png";

function Sidebar(props) {
  const [dropdownObj, setDropdownObj] = useState(""); // spaceId를 갖고있음
  const dropdownRef = useRef(null);
  const [isEditing, setIsEditing] = useState(""); // spaceId를 갖고있음
  const [newTitle, setNewTitle] = useState("");

  const [modalOpenObj, setModalOpenObj] = useState("");
  const [isSpaceDeleteModalOpen, setIsSpaceDeleteModalOpen] = useState(false);

  const [isSpaceCreateModalOpen, setIsSpaceCreateModalOpen] = useState(false);
  const [newSpaceName, setNewSpaceName] = useState("");

  const handleNewSpaceNameInputChange = (e) => {
    setNewSpaceName(e.target.value);
  };

  const createNewSpace = () => {
    const axiosInstance = createAxiosInstance(props.auth_);
    if (!newSpaceName || newSpaceName.trim() === "") {
      console.log("empty name");
      setNewSpaceName("");
      return;
    }

    axiosInstance
      .post(`/spaces`, {
        title: newSpaceName,
      })
      .then((result) => {
        //setSpaceNameNow(newTitle);
        //setIsSpaceNameModifying(false);
        setNewSpaceName("");
        props.navigate(`/threadview/${result.data.spaceId}`);
      });
  };

  const changeSpaceName = () => {
    console.log(props.auth_);
    const axiosInstance = createAxiosInstance(props.auth_);

    if (!newTitle || newTitle.trim() === "") {
      setIsEditing("");
      return;
    }

    axiosInstance
      .patch(`/spaces/${isEditing}`, {
        title: newTitle,
      })
      .then((result) => {
        //setSpaceNameNow(newTitle);
        //setIsSpaceNameModifying(false);
        setIsEditing("");
        updateSpaceItem(isEditing, newTitle);
        props.setSpaceName(newTitle);
      });
  };

  // Space 이름 변경
  const updateSpaceItem = (spaceId, newTitle) => {
    props.setSpaceArr((prev) =>
      prev.map((space) =>
        space.spaceId === spaceId ? { ...space, title: newTitle } : space
      )
    );
  };

  // Space 삭제
  const deleteSpace = (space_id) => {
    console.log(space_id);
    const axiosInstance = createAxiosInstance(props.auth_);
    axiosInstance
      .delete(`/spaces/${space_id}`)
      .then(() => {
        props.setSpaceArr((prevSpaceArr) =>
          prevSpaceArr.filter((item) => item.spaceId !== space_id)
        );
      })
      .catch((e) => console.log(e));
  };

  // 제목 변경 관련
  const handleTitleChange = (e) => {
    setNewTitle(e.target.value);
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownObj("");
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-64 h-screen bg-white shadow-md flex flex-col overflow-hidden">
      {/* Logo */}
      <div className="flex items-center p-3 ml-2" onClick={() => props.navigate("/")} role="button">
        <img src={logo} className="h-12" alt="Landwind Logo" />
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
        <div className="group flex items-center rounded cursor-default relative justify-between">
          <div className="text-sm text-gray-500">스페이스</div>
          <button
            className="w-10 h-5 !bg-blue-500 border-3 !border-blue-600 text-white !rounded-[7px] flex items-center justify-center !ml-[30px] !text-xs leading-none"
            onClick={() => {
              setIsSpaceCreateModalOpen(true);
            }}
          >
            new
          </button>
        </div>

        {/* Space items */}
        <div
          className="flex-1 flex flex-col overflow-y-auto relative"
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

          {props.spaceArr.map((item) =>
            isEditing != item.spaceId ? (
              <div
                key={item.spaceId}
                className="group mt-2 p-2 flex items-center hover:bg-gray-100 rounded cursor-default relative justify-between"
                onClick={() =>
                  props.spaceOnClickEvent(item.spaceId, item.title)
                }
              >
                <div>{item.title}</div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                  stroke="currentColor"
                  className="size-5 hidden group-hover:block cursor-pointer"
                  onClick={(event) => {
                    event.stopPropagation();

                    setDropdownObj(item.spaceId);
                  }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
                  />
                </svg>

                {dropdownObj == item.spaceId && (
                  <div
                    className="absolute right-0 top-full translate-y-1 z-20 w-48 mt-2 overflow-hidden rounded-md shadow-xl bg-neutral-50"
                    ref={dropdownRef}
                  >
                    <p
                      className="flex items-center px-3 py-2 m-0 text-sm text-gray-800 hover:bg-gray-200"
                      // redux axiosInstance test code
                      //onClick={()=>{axiosInstance.get("/threads").then((result) => {console.log(result.data);}).catch((e) => {console.log(e);});}}
                      onClick={(event) => {
                        event.stopPropagation();
                        setIsEditing(item.spaceId); // 제목 편집 모드 활성화
                        setDropdownObj(""); //드롭다운 해제
                        setNewTitle(item.title);
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="mr-2 size-5"
                      >
                        <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z" />
                        <path d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z" />
                      </svg>
                      이름 바꾸기
                    </p>
                    <p
                      className="flex items-center px-3 py-2 m-0 text-sm text-gray-800 hover:bg-gray-200"
                      onClick={(event) => {
                        event.stopPropagation();
                        setModalOpenObj(dropdownObj);
                        setIsSpaceDeleteModalOpen(true);
                        setDropdownObj(""); // 드롭다운 닫기
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        class="mr-2 size-5"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z"
                          clip-rule="evenodd"
                        />
                      </svg>
                      삭제하기
                    </p>

                    {item.isShared == true && (
                      <p
                        className="flex items-center px-3 py-2 m-0 text-sm text-gray-800 hover:bg-gray-200"
                        onClick={() => {
                          navigator.clipboard.writeText(
                            "https://localhost:5173/shared/" + item.sharingId
                          );
                          alert("복사되었습니다!");
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className="mr-2 size-5 text-gray-600"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                          />
                        </svg>
                        링크 복사하기
                      </p>
                    )}

                    <p className="text-center">
                      <button
                        onClick={() => {
                          const axiosInstance = createAxiosInstance(
                            props.auth_
                          );

                          axiosInstance
                            .patch(`/spaces/${item.spaceId}`, {
                              isShared: !item.isShared,
                            })
                            .then((result) => {
                              console.log(result);

                              const changedSpaceArr = props.spaceArr.map(
                                (item_) =>
                                  item_.spaceId == item.spaceId
                                    ? {
                                      ...item_,
                                      isShared: result.data.isShared,
                                      sharingId: result.data.sharingId,
                                    } // 원하는 내용만 변경
                                    : item_
                              );

                              props.setSpaceArr(changedSpaceArr);

                              console.log("isShared 테스트");
                              console.log(changedSpaceArr);
                            })
                            .catch((e) => {
                              console.log(e);
                            });
                        }}
                        style={{
                          backgroundColor: item.isShared
                            ? "#16a34a"
                            : "#dc2626",
                          color: "white",
                          padding: "0.5rem 1rem",
                          borderRadius: "0.375rem",
                          width: "150px",
                          cursor: "pointer",
                        }}
                      >
                        {item.isShared == true ? "Public" : "Private"}
                      </button>
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="group mt-2 p-2 flex items-center bg-gray-100 rounded cursor-default relative justify-between">
                <input
                  className="w-full border border-gray-300 rounded-md"
                  type="text"
                  value={newTitle}
                  onChange={handleTitleChange}
                  onBlur={() => {
                    changeSpaceName(newTitle);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      changeSpaceName(newTitle); // 엔터 누르면 실행할 함수
                    }
                    if (e.key === "Escape") {
                      setIsEditing("");
                    }
                  }}
                  onClick={(e) => e.stopPropagation()}
                  autoFocus
                />
              </div>
            )
          )}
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

      {isSpaceDeleteModalOpen == true && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 "
          onClick={(event) => event.stopPropagation()}
        >
          <div className="w-[23%] p-4 shadow-lg bg-neutral-700 rounded-2xl dark:bg-gray-800 ">
            <div className="text-center">
              <svg
                width="40"
                height="40"
                className="w-12 h-12 mx-auto mt-4 text-red-500"
                fill="currentColor"
                viewBox="0 0 1792 1792"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M704 1376v-704q0-14-9-23t-23-9h-64q-14 0-23 9t-9 23v704q0 14 9 23t23 9h64q14 0 23-9t9-23zm256 0v-704q0-14-9-23t-23-9h-64q-14 0-23 9t-9 23v704q0 14 9 23t23 9h64q14 0 23-9t9-23zm256 0v-704q0-14-9-23t-23-9h-64q-14 0-23 9t-9 23v704q0 14 9 23t23 9h64q14 0 23-9t9-23zm-544-992h448l-48-117q-7-9-17-11h-317q-10 2-17 11zm928 32v64q0 14-9 23t-23 9h-96v948q0 83-47 143.5t-113 60.5h-832q-66 0-113-58.5t-47-141.5v-952h-96q-14 0-23-9t-9-23v-64q0-14 9-23t23-9h309l70-167q15-37 54-63t79-26h320q40 0 79 26t54 63l70 167h309q14 0 23 9t9 23z"></path>
              </svg>
              <p className="mt-4 text-xl font-bold text-gray-200 dark:text-gray-200">
                스페이스를 삭제하시겠습니까?
              </p>
              <p className="mt-2 text-xs text-red-500">
                삭제한 스페이스는 복구할 수 없습니다. 또한 스페이스 내부
                정보들도 모두 소실됩니다.
              </p>

              <div className="flex items-center justify-between w-full gap-4 mt-2">
                <div
                  type="button"
                  onClick={() => {
                    setIsSpaceDeleteModalOpen(false);
                  }}
                  className="w-full px-4 py-2 text-base font-semibold text-center text-black transition duration-200 ease-in bg-white rounded-lg shadow-md"
                >
                  취소
                </div>

                <div
                  type="button"
                  className="w-full px-4 py-2 text-base font-semibold text-center text-white transition duration-200 ease-in bg-red-500 rounded-lg shadow-md"
                  onClick={() => {
                    deleteSpace(modalOpenObj);
                    setIsSpaceDeleteModalOpen(false); // space 삭제 및 모달 지우기

                    const newSpaceArr = props.spaceArr.filter(
                      (item) => item.spaceId !== modalOpenObj
                    );

                    if (props.pathInfo == "threadview") {
                      if (newSpaceArr.length >= 1)
                        // 새 스페이스(최근 스페이스)가 화면에 오도록 함.

                        props.navigate(
                          `/threadview/${props.spaceArr.filter(
                            (item) => item.spaceId !== modalOpenObj
                          )[0].spaceId
                          }`
                        );
                      else props.navigate(`/`); // 향후 변경 예정

                    } else if (props.pathInfo == "space") {
                      if (newSpaceArr.length >= 1)
                        // 새 스페이스(최근 스페이스)가 화면에 오도록 함.

                        props.navigate(
                          `/space/${props.spaceArr.filter(
                            (item) => item.spaceId !== modalOpenObj
                          )[0].spaceId
                          }`
                        );
                      else props.navigate(`/`); // 향후 변경 예정

                    } else if (props.pathInfo = "home") {

                    }



                  }}
                >
                  삭제
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {isSpaceCreateModalOpen == true && (
        <>
          {/* 배경 오버레이 */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => {
              setIsSpaceCreateModalOpen(false);
            }}
          ></div>

          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
              className="bg-white p-[30px] flex flex-col gap-[18px] rounded-lg shadow-xl max-w-[30vw] w-full  overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* 모달 헤더 */}
              <div className="flex justify-between items-center">
                <div className="text-[20px] font-[700] text-black">
                  새 스페이스 생성
                </div>
                <div
                  onClick={() => {
                    setIsSpaceCreateModalOpen(false);
                  }}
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

              {/* 모달 내용 */}
              <div className="flex flex-col">
                <input
                  type="text"
                  value={newSpaceName}
                  onChange={handleNewSpaceNameInputChange}
                  placeholder="스페이스 이름을 입력하세요"
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-[100%]"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      createNewSpace(); // 새 스페이스 생성
                      setIsSpaceCreateModalOpen(false);
                    }
                  }}
                />
              </div>

              {/* 버튼 영역 */}
              <div className="flex justify-between">
                {/* 취소 버튼 */}
                <button
                  onClick={() => setIsSpaceCreateModalOpen(false)}
                  className="bg-gray-300 text-gray-800 px-4 py-2 !rounded-lg hover:bg-gray-400 transition-colors"
                >
                  취소
                </button>

                {/* 확인 버튼 */}
                <button
                  onClick={() => {
                    createNewSpace(); // 새 스페이스 생성
                    setIsSpaceCreateModalOpen(false);
                  }}
                  className="bg-blue-500 text-white px-4 py-2 !rounded-lg hover:bg-blue-600 transition-colors"
                >
                  확인
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Sidebar;
