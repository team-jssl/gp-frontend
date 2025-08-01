import { useState, useRef, useEffect } from "react";
import createAxiosInstance from "../../API/createAxiosInstance";
import Cards_delete_modal from "../Space/Cards/Cards_delete_modal";

function Sidebar(props) {

  const [dropdownObj, setDropdownObj] = useState(""); // spaceId를 갖고있음
  const dropdownRef = useRef(null);
  const [isEditing, setIsEditing] = useState(""); // spaceId를 갖고있음
  const [newTitle, setNewTitle] = useState("");

  const [modalOpenObj, setModalOpenObj] = useState("");

  const changeSpaceName = () => {
    console.log(props.auth_);
    const axiosInstance = createAxiosInstance(props.auth_);

    axiosInstance.patch(`/spaces/${isEditing}`, {
      "title": newTitle
    }).then((result) => {
      //setSpaceNameNow(newTitle);
      //setIsSpaceNameModifying(false);
      setIsEditing("");
      updateSpaceItem(isEditing, newTitle);
    });

  }


  const updateSpaceItem = (spaceId, newTitle) => {
    props.setSpaceArr(prev =>
      prev.map(space =>
        space.spaceId === spaceId
          ? { ...space, title: newTitle }
          : space
      )
    );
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

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);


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

          {props.spaceArr.map((item) => (

            isEditing != item.spaceId ?
              (<div
                key={item.spaceId}
                className="group mt-2 p-2 flex items-center hover:bg-gray-100 rounded cursor-default relative
              flex justify-between"
                onClick={() => props.spaceOnClickEvent(item.spaceId, item.title)}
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
                  <div className="absolute right-0 top-full translate-y-1 z-20 w-48 mt-2 overflow-hidden rounded-md shadow-xl bg-neutral-50"
                    ref={dropdownRef}
                  >
                    <p
                      className="flex items-center px-3 py-2 m-0 text-sm text-gray-800 hover:bg-gray-200"
                      // redux axiosInstance test code
                      //onClick={()=>{axiosInstance.get("/threads").then((result) => {console.log(result.data);}).catch((e) => {console.log(e);});}}
                      onClick={(event) => {
                        event.stopPropagation();
                        setIsEditing(item.spaceId); // 제목 편집 모드 활성화
                        setDropdownObj("");
                        setNewTitle(item.title)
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
                        setModalOpenObj(dropdownObj); // 모달 열기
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

                    {
                      item.isShared == true && <p
                        className="flex items-center px-3 py-2 m-0 text-sm text-gray-800 hover:bg-gray-200"
                        onClick={() => {
                          navigator.clipboard.writeText("https://localhost:5173/shared/" + item.sharingId);
                          alert("복사되었습니다!");
                        }}>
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
                    }

                    <p className="text-center">
                      <button onClick={() => {

                        const axiosInstance = createAxiosInstance(props.auth_);

                        axiosInstance
                          .patch(`/spaces/${item.spaceId}`, { "isShared": !item.isShared })
                          .then((result) => {
                            console.log(result);

                            const changedSpaceArr = props.spaceArr.map(item_ =>
                              item_.spaceId === item.spaceId
                                ? { ...item_, isShared: result.data.isShared } // 원하는 내용만 변경
                                : item_
                            );

                            props.setSpaceArr(changedSpaceArr);

                            console.log("isShared 테스트");
                            console.log(changedSpaceArr);
                          })
                          .catch((e) => { console.log(e) });
                      }}
                        style={{
                          backgroundColor: item.isShared ? '#16a34a' : '#dc2626',
                          color: 'white',
                          padding: '0.5rem 1rem',
                          borderRadius: '0.375rem',
                          width: '150px',
                          cursor: 'pointer',
                        }}>
                        {item.isShared == true ? "Public" : "Private"}
                      </button>
                    </p>
                  </div>
                )}

              </div>) : (
                <input
                  className="p-1 w-full border border-gray-300 rounded-md"
                  type="text"
                  value={newTitle}
                  onChange={handleTitleChange}
                  onBlur={
                    () => { changeSpaceName(newTitle) }
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      changeSpaceName(newTitle); // 엔터 누르면 실행할 함수
                    }
                  }}
                  onClick={(e) => e.stopPropagation()}
                  autoFocus
                />
              )
          ))

          }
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

      {modalOpenObj != "" && (
        <Cards_delete_modal
          closeModal={() => setModalOpenObj("")}
          handleDelete={(space_id) => {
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
          }
          }
          cardId={modalOpenObj} // dropdown이 되는 객체의 spaceId이므로.?
        />
      )}

    </div>
  );
}

export default Sidebar;
