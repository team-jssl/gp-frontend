import React, { useEffect, useRef } from "react";
import showdown from "showdown";
import DOMPurify from "dompurify";
import hljs from "highlight.js";
import "highlight.js/styles/github.css";

const MarkdownRenderer = ({ markdownText }) => {
  const containerRef = useRef(null);

  const converter = new showdown.Converter({
    ghCodeBlocks: true,
    tables: true,
    strikethrough: true,
    tasklists: true,
  });

  converter.setOption("extensions", [
    function () {
      return [
        {
          type: "output",
          filter: (text) =>
            text.replace(/<code>/g, '<code class="language-js">'),
        },
      ];
    },
  ]);

  const dirtyHtml = converter.makeHtml(markdownText);
  const cleanHtml = DOMPurify.sanitize(dirtyHtml);

  useEffect(() => {
    hljs.highlightAll();

    const blocks = containerRef.current?.querySelectorAll("pre");

    blocks?.forEach((block) => {
      // 이미 래퍼가 있으면 중복 생성 방지
      if (block.parentElement.classList.contains("code-toolbar")) return;

      const wrapper = document.createElement("div");
      wrapper.className = "code-toolbar";
      wrapper.style.position = "relative";
      wrapper.style.marginBottom = "1rem";

      block.style.backgroundColor = "#f5f5f5";
      block.style.padding = "1rem";
      block.style.borderRadius = "6px";
      block.style.overflowX = "auto";
      block.style.margin = "0";

      const codeElem = block.querySelector("code");
      if (codeElem) {
        codeElem.style.backgroundColor = "#f5f5f5";
        codeElem.style.display = "block";
        codeElem.style.padding = "0";
      }

      const copyBtn = document.createElement("button");
      copyBtn.innerText = "Copy";
      copyBtn.className =
        "absolute top-2 right-2 bg-gray-200 px-2 py-1 text-sm rounded hover:bg-gray-300";
      copyBtn.style.position = "absolute";
      copyBtn.style.top = "8px";
      copyBtn.style.right = "8px";
      copyBtn.style.padding = "4px 8px";
      copyBtn.style.fontSize = "12px";
      copyBtn.style.cursor = "pointer";

      copyBtn.onclick = () => {
        navigator.clipboard.writeText(block.innerText).then(() => {
          copyBtn.innerText = "Copied!";
          setTimeout(() => (copyBtn.innerText = "Copy"), 1000);
        });
      };

      const parent = block.parentElement;
      if (parent) {
        // 기존 pre를 wrapper로 교체
        parent.replaceChild(wrapper, block);
        // wrapper에 pre와 버튼 붙이기
        wrapper.appendChild(block);
        wrapper.appendChild(copyBtn);
      }
    });
  }, [cleanHtml]);

  return (
    <div
      ref={containerRef}
      className="markdown-body"
      dangerouslySetInnerHTML={{ __html: cleanHtml }}
    />
  );
};

export default MarkdownRenderer;