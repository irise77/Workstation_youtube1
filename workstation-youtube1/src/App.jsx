import { useState } from "react";
import "./App.css";

function App() {
  // 메인 카테고리
  const categories = ["기획", "프리프로덕션", "프로덕션", "퍼블리싱", "홍보", "분석"];

  // 서브메뉴 데이터 (문제 방지 위해 키는 모두 문자열로)
  const submenuData = {
    "기획": ["콘셉트 기획", "참고자료 조사", "트렌드 분석", "아이디어 정리"],
    "프리프로덕션": [
      "의류 도식화 / 패턴 생성",
      "작업지시서 생성 (도식화 + 패턴 포함)",
      "스크립트 작성",
      "촬영 구성표 생성",
    ],
    "프로덕션": [
      "이미지 생성",
      "쇼츠 이미지·문구 자동 생성",
      "음향/효과음 추천",
      "세트·컷 구성 확인",
    ],
    "퍼블리싱": ["썸네일 생성", "제목 자동 생성", "설명글 자동 생성", "업로드 자동화"],
    "홍보": ["SNS 홍보 문구 생성", "태그 추천", "플랫폼별 발행 예약"],
    "분석": ["성과 분석", "채널 진단", "문제 원인 분석", "개선 계획 추천"],
  };

  // 상태값
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeSubmenu, setActiveSubmenu] = useState(null);

  // 서브메뉴별 임시 폼 데이터 (객체)
  const [formData, setFormData] = useState({});

  // 상태 메시지 (화면 표시용)
  const [statusMessage, setStatusMessage] = useState("");

  // ---------- 이벤트 핸들러들 ----------
  const handleCategoryClick = (category) => {
    console.log("메인 카테고리 클릭:", category);
    setActiveCategory(category);
    setActiveSubmenu(null);
    setStatusMessage("");
  };

  const handleSubmenuClick = (submenu) => {
    console.log("클릭한 서브메뉴:", submenu);
    setActiveSubmenu(submenu);
    setStatusMessage("");
    // 해당 서브메뉴에 빈 폼 데이터가 없으면 초기화
    setFormData((prev) => ({
      ...prev,
      [submenu]: prev[submenu] || { title: "", text: "", previewUrl: null, generatedThumbnail: null, generatedPattern: null },
    }));
  };

  const handleInputChange = (submenu, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [submenu]: {
        ...(prev[submenu] || {}),
        [field]: value,
      },
    }));
  };

  const handleFileChange = (submenu, file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    console.log("파일 선택:", submenu, file.name);
    setFormData((prev) => ({
      ...prev,
      [submenu]: {
        ...(prev[submenu] || {}),
        file,
        previewUrl: url,
      },
    }));
  };

  const handleSave = (submenu) => {
    const data = formData[submenu];
    console.log("저장 요청:", submenu, data);
    setStatusMessage(`"${submenu}" 데이터가 로컬에 저장되었습니다.`);
    setTimeout(() => setStatusMessage(""), 2500);
  };

  // 플레이스홀더: 썸네일 생성(모의)
  const generateThumbnail = (submenu) => {
    console.log("썸네일 생성 요청:", submenu);
    setStatusMessage("썸네일 생성 중...");
    setTimeout(() => {
      const filename = `thumbnail_${Date.now()}.png`;
      handleInputChange(submenu, "generatedThumbnail", filename);
      setStatusMessage("썸네일 생성 완료: " + filename);
      console.log("썸네일 생성 완료:", submenu, filename);
      setTimeout(() => setStatusMessage(""), 2500);
    }, 1000);
  };

  // 플레이스홀더: 패턴 생성(모의)
  const generatePattern = (submenu) => {
    console.log("패턴 생성 요청:", submenu);
    setStatusMessage("패턴 생성 중...");
    setTimeout(() => {
      const fname = `pattern_${Date.now()}.svg`;
      handleInputChange(submenu, "generatedPattern", fname);
      setStatusMessage("패턴 생성 완료: " + fname);
      console.log("패턴 생성 완료:", submenu, fname);
      setTimeout(() => setStatusMessage(""), 2500);
    }, 1200);
  };

  // ---------- 렌더링 ----------
  return (
    <div className="container">
      <h1>Youtube Workstation</h1>

      {/* 메인 카테고리 버튼 */}
      <div className="category-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            className={activeCategory === cat ? "active" : ""}
            onClick={() => handleCategoryClick(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 메인 영역: 좌(서브메뉴) / 우(콘텐츠) */}
      <div className="main-area">
        <aside className="submenu-area">
          {activeCategory ? (
            <div className="submenu">
              <h2>{activeCategory} 메뉴</h2>
              <div className="submenu-list">
                {submenuData[activeCategory].map((sm) => (
                  <button
                    key={sm}
                    className={`submenu-item ${activeSubmenu === sm ? "active" : ""}`}
                    onClick={() => handleSubmenuClick(sm)}
                  >
                    {sm}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="placeholder">왼쪽에서 대분류를 선택하세요.</div>
          )}
        </aside>

        <section className="content-area">
          {!activeSubmenu && (
            <div className="placeholder">오른쪽 작업영역: 서브메뉴를 선택하면 입력창과 미리보기가 표시됩니다.</div>
          )}

          {activeSubmenu && (
            <div className="content-box">
              <div className="content-header">
                <h3>📝 {activeSubmenu}</h3>
                <div className="status">{statusMessage}</div>
              </div>

              <div className="form-grid">
                <div className="form-column">
                  <label>제목</label>
                  <input
                    type="text"
                    value={(formData[activeSubmenu] && formData[activeSubmenu].title) || ""}
                    onChange={(e) => handleInputChange(activeSubmenu, "title", e.target.value)}
                    placeholder="제목을 입력하세요"
                  />

                  <label>본문</label>
                  <textarea
                    value={(formData[activeSubmenu] && formData[activeSubmenu].text) || ""}
                    onChange={(e) => handleInputChange(activeSubmenu, "text", e.target.value)}
                    placeholder="내용을 입력하세요"
                  />

                  <label>이미지 업로드</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const f = e.target.files && e.target.files[0];
                      handleFileChange(activeSubmenu, f);
                    }}
                  />

                  <div className="button-row">
                    <button onClick={() => generateThumbnail(activeSubmenu)}>썸네일 생성</button>
                    <button onClick={() => generatePattern(activeSubmenu)}>패턴 생성</button>
                    <button onClick={() => handleSave(activeSubmenu)}>저장</button>
                  </div>
                </div>

                <div className="preview-column">
                  <div className="preview-pane">
                    <h4>미리보기</h4>
                    <p><strong>제목:</strong> {(formData[activeSubmenu] && formData[activeSubmenu].title) || "없음"}</p>
                    <p><strong>본문:</strong> {(formData[activeSubmenu] && formData[activeSubmenu].text) || "없음"}</p>

                    {(formData[activeSubmenu] && formData[activeSubmenu].previewUrl) && (
                      <div className="preview-image">
                        <img src={formData[activeSubmenu].previewUrl} alt="preview" />
                      </div>
                    )}

                    {(formData[activeSubmenu] && formData[activeSubmenu].generatedThumbnail) && (
                      <p>생성 썸네일: {formData[activeSubmenu].generatedThumbnail}</p>
                    )}
                    {(formData[activeSubmenu] && formData[activeSubmenu].generatedPattern) && (
                      <p>생성 패턴: {formData[activeSubmenu].generatedPattern}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
