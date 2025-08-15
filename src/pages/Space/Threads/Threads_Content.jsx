import React from "react";
import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Thread_Card from "./Thread_Card";

function Threads_Content() {
  const { space_id } = useParams();
  const axiosInstance = useSelector((state) => state.axiosInstance);
  const [threads, setThreads] = useState([]);

  useEffect(() => {
    axiosInstance
      .get(`/threads?spaceId=${space_id}`)
      .then((result) => {
        setThreads(result.data);
        console.log(result.data);
      })
      .catch((e) => {
        console.log(e);
      });
  }, [space_id]);

  return (
    <div className="grid grid-rows-[1fr] h-full">
      <div className="h-[calc(100vh-250px)] w-full">
        <div className="flex flex-col gap-3 overflow-y-auto h-full"
        style={{ 
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {[...threads].map((thread, idx) => (
            <Thread_Card
              key={idx}
              threadId = {thread.threadId}
              spaceId = {thread.spaceId}
              title={thread.title}
              date={thread.updatedAt}
              content={thread.title}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Threads_Content;
