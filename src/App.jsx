import { useState } from "react";
import "./App.css";
import ExecutionPanel from "./components/ExecutionPanel";

export default function App() {
  // 1) 메인 메뉴
  const categories = ["기획", "프리프로덕션", "프로덕션", "퍼블리싱", "홍보", "분석"];

  // 2) 서브메뉴
  const submenuData = {
    "기획": ["콘셉트 기획", "참고자료 조사", "트렌드 분석", "아이디어 정리"],
    "프리프로덕션": ["의류 도식화 생성", "패턴 생성", "작업지시서 생성", "스크립트 작성", "촬영 구성표 생성"],
    "프로덕션": ["이미지 생성", "쇼츠 이미지·문구 생성", "음향 / 효과음 추천", "세트·컷 구성 확인"],
    "퍼블리싱": ["썸네일 생성", "제목 자동 생성", "설명글 자동 생성", "업로드 자동화"],
    "홍보": ["SNS 홍보 문구 생성", "태그 추천", "플랫폼별 발행 예약"],
    "분석": ["성과 분석", "채널 진단", "문제 원인 분석", "개선 계획 추천"],
  };

  // 3) 상태
  const [activeCategory, setActiveCategory] = useState("기획"); // 처음부터 보이게 기본값
  const [activeSubmenu, setActiveSubmenu] = useState(null);

  // 4) 핸들러
  const onClickCategory = (category) => {
    console.log("메인 메뉴 클릭:", category);
    setActiveCategory(category);
    setActiveSubmenu(null);
  };

  const onClickSubmenu = (submenu) => {
    console.log("서브메뉴 클릭:", submenu);
    setActiveSubmenu(submenu);
  };

  return (
    <div className="app-shell">
      {/* ✅ 제목은 항상 보이게 고정 */}
      <header className="app-header">
        <h1 className="app-title">Youtube Workstation</h1>
        <p className="app-subtitle"></p>
      </header>

      {/* ✅ 메인 메뉴는 항상 보이게 고정 */}
      <nav className="top-menu">
        {categories.map((c) => (
          <button
            key={c}
            className={`top-btn ${activeCategory === c ? "is-active" : ""}`}
            onClick={() => onClickCategory(c)}
            type="button"
          >
            {c}
          </button>
        ))}
      </nav>

      {/* ✅ 레이아웃 고정(메뉴가 사라지지 않게) */}
      <main className="layout">
        {/* 왼쪽: 서브메뉴 */}
        <aside className="sidebar">
          <div className="sidebar-title">{activeCategory} 세부메뉴</div>

          {submenuData[activeCategory].map((s) => (
            <button
              key={s}
              className={`sub-btn ${activeSubmenu === s ? "is-active" : ""}`}
              onClick={() => onClickSubmenu(s)}
              type="button"
            >
              {s}
            </button>
          ))}
        </aside>

        {/* 오른쪽: 실행 영역 (여기만 바뀜) */}
        <section className="panel">
          {activeSubmenu ? (
            <ExecutionPanel activeSubmenu={activeSubmenu} />
          ) : (
            <div className="placeholder">
              <div className="placeholder-title"></div>
              <div className="placeholder-desc">
               
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
