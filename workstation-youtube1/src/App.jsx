import { useState } from "react";

function HomeHeader() {
  return (
    <div style={{ padding: "20px 0" }}>
      <h1 style={{ margin: 0 }}>유튜브 자동화 워크스테이션</h1>
      <p style={{ margin: "6px 0 0 0", color: "#666" }}>
        모듈을 선택해 내용을 입력하세요. (로컬 저장 전용)
      </p>
    </div>
  );
}

function ModuleButtons({ onSelect, selected }) {
  const buttons = [
    { name: "기획", key: "plan" },
    { name: "프리프로덕션", key: "pre" },
    { name: "프로덕션", key: "prod" },
    { name: "퍼블리싱", key: "publish" },
    { name: "홍보", key: "promo" },
    { name: "분석", key: "analysis" },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 12,
        marginTop: 20,
      }}
    >
      {buttons.map((b) => (
        <button
          key={b.key}
          onClick={() => onSelect(b.key)}
          style={{
            padding: 16,
            fontSize: 16,
            cursor: "pointer",
            borderRadius: 6,
            border: selected === b.key ? "2px solid #2b6cb0" : "1px solid #ddd",
            background: selected === b.key ? "#ebf5ff" : "#fff",
            textAlign: "center",
          }}
        >
          {b.name}
        </button>
      ))}
    </div>
  );
}

function PlanModule({ value, onChange }) {
  return (
    <div>
      <h2>📌 기획</h2>
      <textarea
        rows={6}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="콘셉트, 대상, 참고 링크 등을 적어보세요..."
        style={{ width: "100%", fontSize: 15, padding: 10 }}
      />
      <div style={{ marginTop: 12 }}>
        <strong>미리보기:</strong>
        <div style={{ marginTop: 8, whiteSpace: "pre-wrap" }}>
          {value || "아직 입력된 기획이 없습니다."}
        </div>
      </div>
    </div>
  );
}

function PreproductionModule({ value, onChange }) {
  return (
    <div>
      <h2>✏️ 프리프로덕션</h2>
      <textarea
        rows={5}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="의상/패턴/작업지시서 요약을 적어보세요..."
        style={{ width: "100%", fontSize: 15, padding: 10 }}
      />
      <div style={{ marginTop: 12 }}>
        <strong>요약(미리보기):</strong>
        <div style={{ marginTop: 8, whiteSpace: "pre-wrap" }}>
          {value || "아직 입력된 내용이 없습니다."}
        </div>
      </div>
    </div>
  );
}

function ProductionModule({ value, onChange }) {
  return (
    <div>
      <h2>🎨 프로덕션</h2>
      <textarea
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="이미지/장면 프롬프트나 스타일 지시를 적어보세요..."
        style={{ width: "100%", fontSize: 15, padding: 10 }}
      />
      <div style={{ marginTop: 12 }}>
        <strong>프롬프트 미리보기:</strong>
        <div style={{ marginTop: 8, whiteSpace: "pre-wrap" }}>
          {value || "프롬프트를 입력하면 AI 이미지 모듈에 연결할 수 있습니다."}
        </div>
      </div>
    </div>
  );
}

function PublishModule({ title, desc, onTitleChange, onDescChange }) {
  return (
    <div>
      <h2>📤 퍼블리싱</h2>
      <input
        value={title}
        onChange={(e) => onTitleChange(e.target.value)}
        placeholder="영상 제목"
        style={{ width: "100%", padding: 8, fontSize: 15, marginBottom: 8 }}
      />
      <textarea
        rows={4}
        value={desc}
        onChange={(e) => onDescChange(e.target.value)}
        placeholder="영상 설명 (설명/타임스탬프/링크 등)"
        style={{ width: "100%", fontSize: 15, padding: 10 }}
      />
      <div style={{ marginTop: 12 }}>
        <strong>미리보기 - 제목:</strong>
        <div style={{ marginTop: 6 }}>{title || "제목이 입력되지 않았습니다."}</div>
        <strong style={{ display: "block", marginTop: 8 }}>미리보기 - 설명:</strong>
        <div style={{ marginTop: 6, whiteSpace: "pre-wrap" }}>
          {desc || "설명이 입력되지 않았습니다."}
        </div>
      </div>
    </div>
  );
}

function PromoModule({ value, onChange }) {
  return (
    <div>
      <h2>📣 홍보</h2>
      <textarea
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="SNS 캡션/해시태그 등 홍보 문구를 작성하세요..."
        style={{ width: "100%", fontSize: 15, padding: 10 }}
      />
      <div style={{ marginTop: 12 }}>
        <strong>미리보기:</strong>
        <div style={{ marginTop: 8, whiteSpace: "pre-wrap" }}>
          {value || "홍보 문구가 없습니다."}
        </div>
      </div>
    </div>
  );
}

function AnalysisModule({ value, onChange }) {
  return (
    <div>
      <h2>📊 분석 & 피드백</h2>
      <textarea
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="성과 메모 / 문제점 / 개선 아이디어를 적어보세요..."
        style={{ width: "100%", fontSize: 15, padding: 10 }}
      />
      <div style={{ marginTop: 12 }}>
        <strong>기록:</strong>
        <div style={{ marginTop: 8, whiteSpace: "pre-wrap" }}>
          {value || "아직 기록이 없습니다."}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState("");
  const [planText, setPlanText] = useState("");
  const [preText, setPreText] = useState("");
  const [prodText, setProdText] = useState("");
  const [pubTitle, setPubTitle] = useState("");
  const [pubDesc, setPubDesc] = useState("");
  const [promoText, setPromoText] = useState("");
  const [analysisText, setAnalysisText] = useState("");

  return (
    <div style={{ padding: 30, fontFamily: "Arial, sans-serif", maxWidth: 960, margin: "0 auto" }}>
      <HomeHeader />
      <ModuleButtons onSelect={setSelected} selected={selected} />

      <div style={{ marginTop: 30, background: "#fff", padding: 20, borderRadius: 8, boxShadow: "0 1px 2px rgba(0,0,0,0.05)" }}>
        {!selected && <p>모듈을 선택하세요.</p>}

        {selected === "plan" && <PlanModule value={planText} onChange={setPlanText} />}
        {selected === "pre" && <PreproductionModule value={preText} onChange={setPreText} />}
        {selected === "prod" && <ProductionModule value={prodText} onChange={setProdText} />}
        {selected === "publish" && <PublishModule title={pubTitle} desc={pubDesc} onTitleChange={setPubTitle} onDescChange={setPubDesc} />}
        {selected === "promo" && <PromoModule value={promoText} onChange={setPromoText} />}
        {selected === "analysis" && <AnalysisModule value={analysisText} onChange={setAnalysisText} />}
      </div>
    </div>
  );
}
