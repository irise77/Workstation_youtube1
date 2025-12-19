import { useMemo, useState } from "react";

export default function ExecutionPanel({ activeSubmenu }) {
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState(null);

  // 1) 프롬프트 생성기 (예: 콘셉트 기획)
  const buildConceptPrompt = (input) => `
너는 유튜브 제작 과정에서 사람이 반복적으로 고민하고 실행해야하는 일을
빠르고 일정한 고품질의 결과물로 대신 처리해주는 비서이다.

[작업 목적]
유튜브 영상의 핵심 콘셉트를 명확하게 정의한다.

[입력 정보]
${input}

[출력 규칙]
1. 콘셉트를 한 문장으로 요약
2. 타깃 시청자 정의
3. 차별 포인트 3가지
4. 번호 목록 형식
5. 불필요한 설명 금지
`;

  // 2) 서브메뉴 → 프롬프트 매핑 (확장용)
  const promptBuilders = useMemo(
    () => ({
      "콘셉트 기획": buildConceptPrompt,
      // 다음에 여기에 계속 추가합니다.
    }),
    []
  );

  // 3) 표준 결과 포맷 반환 (지금은 더미)
  const callTextAPI = async (input) => {
    const builder = promptBuilders[activeSubmenu];
    const prompt = builder ? builder(input) : input;

    console.log("서브메뉴:", activeSubmenu);
    console.log("📨 최종 프롬프트 ↓↓↓");
    console.log(prompt);

    // ✅ 표준 포맷(객체)로 반환
    return {
      type: "text",
      title: `${activeSubmenu} 결과`,
      content: prompt,
      createdAt: new Date().toISOString(),
    };
  };

  // 4) 실행 버튼
  const handleExecute = async () => {
    try {
      console.log("실행 버튼 클릭:", activeSubmenu);
      const response = await callTextAPI(inputValue);
      setResult(response);
    } catch (e) {
      console.error("실행 중 오류:", e);
      setResult({
        type: "error",
        title: "오류",
        content: String(e?.message || e),
        createdAt: new Date().toISOString(),
      });
    }
  };

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>{activeSubmenu}</h2>

      <label style={{ display: "block", fontSize: 13, color: "#666", marginBottom: 8 }}>
        입력(테스트용)
      </label>

      <textarea
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="여기에 내용을 입력하고 실행을 눌러주세요"
        style={{
          width: "100%",
          minHeight: 140,
          padding: 10,
          borderRadius: 10,
          border: "1px solid #ddd",
          resize: "vertical",
        }}
      />

      <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
        <button
          type="button"
          onClick={handleExecute}
          style={{
            padding: "10px 14px",
            borderRadius: 10,
            border: "1px solid #1e6fff",
            background: "#1e6fff",
            color: "white",
            cursor: "pointer",
          }}
        >
          실행
        </button>

        <button
          type="button"
          onClick={() => setResult(null)}
          style={{
            padding: "10px 14px",
            borderRadius: 10,
            border: "1px solid #ddd",
            background: "#f8f8f8",
            cursor: "pointer",
          }}
        >
          결과 지우기
        </button>
      </div>

      {result && (
        <div style={{ marginTop: 16, borderTop: "1px solid #eee", paddingTop: 12 }}>
          <div style={{ fontWeight: 800 }}>{result.title}</div>
          <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>
            {result.type} · {result.createdAt}
          </div>
          <pre style={{ whiteSpace: "pre-wrap", marginTop: 10, lineHeight: 1.5 }}>
            {result.content}
          </pre>
        </div>
      )}
    </div>
  );
}
