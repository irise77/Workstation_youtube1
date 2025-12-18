import { useState } from "react";

function ExecutionPanel({ activeSubmenu }) {
  const [inputValue, setInputValue] = useState("");

  const handleRun = () => {
    console.log("실행 버튼 클릭됨");
    console.log("현재 서브메뉴:", activeSubmenu);
    console.log("입력값:", inputValue);
  };

  return (
    <div>
      <h2>{activeSubmenu}</h2>

      <textarea
        placeholder="여기에 내용을 입력하세요"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        rows={8}
        style={{ width: "100%" }}
      />

      <button onClick={handleRun} style={{ marginTop: "12px" }}>
        실행
      </button>
    </div>
  );
}

export default ExecutionPanel;
