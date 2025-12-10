import { useState } from "react";

function App() {
  const [selected, setSelected] = useState("");

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>유튜브 자동화 워크스테이션</h1>

      <div
        style={{
          marginTop: 30,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
        }}
      >
        <button style={btnStyle} onClick={() => setSelected("기획")}>
          기획
        </button>
        <button style={btnStyle} onClick={() => setSelected("프리프로덕션")}>
          프리프로덕션
        </button>
        <button style={btnStyle} onClick={() => setSelected("프로덕션")}>
          프로덕션
        </button>
        <button style={btnStyle} onClick={() => setSelected("퍼블리싱")}>
          퍼블리싱
        </button>
        <button style={btnStyle} onClick={() => setSelected("홍보")}>
          홍보
        </button>
        <button style={btnStyle} onClick={() => setSelected("분석")}>
          분석
        </button>
      </div>

      <div style={{ marginTop: 40, fontSize: 20 }}>
        {selected ? `${selected} 모듈입니다.` : "버튼을 눌러 주세요."}
      </div>
    </div>
  );
}

const btnStyle = {
  padding: 20,
  fontSize: 18,
  cursor: "pointer",
};

export default App;
