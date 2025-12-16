import { useState } from "react";

function ExecutionPanel({ activeSubmenu }) {
  const [inputValue, setInputValue] = useState("");

  const handleRun = () => {
    console.log("현재 서브메뉴:", activeSubmenu);
    console.log("입력값:", inputValue);
  };

  return (
    <div className="execution-panel">
      <h3>🛠 실행 영역</h3>

      <p>
        현재 작업: <strong>{activeSubmenu}</strong>
      </p>

      <textarea
        placeholder="여기에 내용을 입력하세요"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        rows={6}
        style={{ width: "100%", marginBottom: "12px" }}
      />

      <button onClick={handleRun}>실행</button>
    </div>
  );
}

export default ExecutionPanel;
