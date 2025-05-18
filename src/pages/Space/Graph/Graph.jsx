import React from "react";
import Graph_graph_section from "./Graph_graph_section";
import Graph_info_section from "./Graph_info_section";
import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function Graph() {
  // let axiosInstance = useSelector((state) => { return state.axiosInstance;});
  // const { space_id } = useParams(); // url에서 space_id 가져옴

  let [spaces, setSpaces] = useState([]);
  let [hilinks, setHilinks] = useState([]);
  let [hilinkContent, setHilinkContent] = useState([]);

  const [leftWidth, setLeftWidth] = useState(50); // 왼쪽 패널 너비 (%)
  const isResizing = useRef(false);

  const handleMouseDown = () => {
    isResizing.current = true;
  };

  // useEffect(() => {
  //     axiosInstance
  //       .get("/spaces")
  //       .then((result) => {
  //         setSpaces(result.data);
  //       })
  //       .catch((e) => {
  //         console.log(e);
  //       });
  //   }, []);

  //   useEffect(() => {
  //     if (!space_id) return; // space_id가 없을 때는 실행 안함
    
  //     axiosInstance
  //       .get(`/hilinks?spaceId=${space_id}`)
  //       .then((result) => {
  //         console.log(result.data);
  //         setHilinks(result.data);
  //         if (result.data.length === 0) {
  //           setHilinkContent(""); // 하이링크가 없으면 내용도 초기화
  //         }
  //       })
  //       .catch((e) => {
  //         if (e.response && e.response.status === 404) {
  //           setHilinks([]); // 404이면 빈 배열로 설정
  //           setHilinkContent(""); // 하이링크가 없으므로 내용도 초기화
  //         } else {
  //           console.log(e);
  //         }
  //       });
  //   }, [space_id]);  // space_id가 변경될 때만 실행

  const handleMouseMove = (e) => {
    if (!isResizing.current) return;
    const newWidth = (e.clientX / window.innerWidth) * 100;
    setLeftWidth(Math.min(Math.max(newWidth, 20), 80)); // 최소 20%, 최대 80%
  };

  const handleMouseUp = () => {
    isResizing.current = false;
  };

  return (
    <div
      className="grid grid-rows-[1fr] h-full bg-gray-50"
    >
      <div
        className="flex flex-grow"
        id="body"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {/* 그래프 섹션 */}
        <Graph_graph_section leftWidth={leftWidth} />


        {/* 하이링크 섹션 */}
        <Graph_info_section leftWidth={leftWidth}></Graph_info_section>
        {/* <Graph_hilink_section leftWidth={leftWidth} hilinks={hilinks} hilinkContent={hilinkContent} setHilinkContent={setHilinkContent}/> */}
        
      </div>
    </div>
  );
}

export default Graph;
