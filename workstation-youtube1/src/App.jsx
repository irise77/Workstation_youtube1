import { useState } from "react";
import "./App.css";
import ExecutionPanel from "./components/ExecutionPanel";


function App() {
  /* =========================
     1. 메인 메뉴 (고정)
  ========================= */
  const categories = [
    "기획",
    "프리프로덕션",
    "프로덕션",
    "퍼블리싱",
    "홍보",
    "분석",
  ];

  /* =========================
     2. 서브메뉴 구조
     ⚠️ 모든 key는 문자열
  ========================= */
  const submenuData = {
    "기획": [
      "콘셉트 기획",
      "참고자료 조사",
      "트렌드 분석",
      "아이디어 정리",
    ],

    "프리프로덕션": [
      "의류 도식화 / 패턴 생성",
      "작업지시서 생성",
      "스크립트 작성",
      "촬영 구성표 생성",
    ],

    "프로덕션": [
      "이미지 생성",
      "쇼츠 이미지·문구 생성",
      "음향 / 효과음 추천",
      "세트·컷 구성 확인",
    ],

    "퍼블리싱": [
      "썸네일 생성",
      "제목 자동 생성",
      "설명글 자동 생성",
      "업로드 자동화",
    ],

    "홍보": [
      "SNS 홍보 문구 생성",
      "태그 추천",
      "플랫폼별 발행 예약",
    ],

    "분석": [
      "성과 분석",
      "채널 진단",
      "문제 원인 분석",
      "개선 계획 추천",
    ],
  };

  /* =========================
     3. 상태(state)
  ========================= */
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeSubmenu, setActiveSubmenu] = useState(null);

  /* =========================
     4. 이벤트 핸들러
  ========================= */
  const handleCategoryClick = (category) => {
    console.log("메인 메뉴 클릭:", category);
    setActiveCategory(category);
    setActiveSubmenu(null);
  };

  const handleSubmenuClick = (submenu) => {
    console.log("서브메뉴 클릭:", submenu);
    setActiveSubmenu(submenu);
  };

  /* =========================
     5. 화면 렌더링
  ========================= */
  return (
    <div className="container">
      <h1>Youtube Workstation</h1>

      {/* 메인 메뉴 */}
      <div className="category-buttons">
        {categories.map((category) => (
          <button
            key={category}
            className={activeCategory === category ? "active" : ""}
            onClick={() => handleCategoryClick(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* 메인 영역 */}
      <div className="main-area">
        {/* 서브메뉴 */}
        {activeCategory && (
          <div className="submenu">
            <h2>{activeCategory}</h2>

            {submenuData[activeCategory].map((submenu) => (
              <div
                key={submenu}
                className={`submenu-item ${
                  activeSubmenu === submenu ? "active" : ""
                }`}
                onClick={() => handleSubmenuClick(submenu)}
              >
                {submenu}
              </div>
            ))}
          </div>
        )}

        {/* 콘텐츠 영역 */}
{activeSubmenu && (
  <div className="content-box">
    <ExecutionPanel activeSubmenu={activeSubmenu} />
  </div>
)}

      </div>
    </div>
  );
}

export default App;
