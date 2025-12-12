import { useState } from "react";
import "./App.css";

function App() {
  // 메인 카테고리 (버튼)
  const categories = ["기획", "프리프로덕션", "프로덕션", "퍼블리싱", "홍보", "분석"];

  // 서브메뉴 (키는 항상 따옴표로)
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

  // 상태: 선택 상태
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeSubmenu, setActiveSubmenu] = useState(null);

  // 상태: 각 서브메뉴별 입력 데이터 저장 (키: submenu 이름)
  const [formData, setFormData] = useState({});

  // 상태: 로딩/메시지
  const [statusMessage, setStatusMessage] = useState("");

  // 카테고리 클릭
  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    setActiveSubmenu(null);
    setStatusMessage("");
  };

  // 서브메뉴 클릭
  const handleSubmenuClick = (submenu) => {
    setActiveSubmenu(submenu);
    setStatusMessage("");
    // ensure formData[submenu] exists
    setFormData((prev) => ({
      ...prev,
      [submenu]: prev[submenu] || { title: "", text: "", file: null, previewUrl: null },
    }));
  };

  // 폼 입력 변경
  const handleInputChange = (submenu, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [submenu]: {
        ...(prev[submenu] || {}),
        [field]: value,
      },
    }));
  };

  // 파일 선택 (이미지 미리보기)
  const handleFileChange = (submenu, file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setFormData((prev) => ({
      ...prev,
      [submenu]: {
        ...(prev[submenu] || {}),
        file,
        previewUrl: url,
      },
    }));
  };

  // 저장(로컬 state) — 예제용
  const handleSave = (submenu) => {
    const data = formData[submenu];
    console.log("저장:", submenu, data);
    setStatusMessage(`"${submenu}" 데이터가 로컬에 저장되었습니다.`);
    setTimeout(() => setStatusMessage(""), 3000);
  };

  // 썸네일 생성(플레이스홀더)
  const generateThumbnail = (submenu) => {
    setStatusMessage("썸네일 생성 중...");
    setTimeout(() => {
      handleInputChange(submenu, "generatedThumbnail", `섬네일-${Date.now()}.png`);
      setStatusMessage("썸네일 생성 완료 (샘플 이미지 적용).");
      setTimeout(() => setStatusMessage(""), 3000);
    }, 1200);
  };

  // 패턴(의류) 생성(플레이스홀더)
  const generatePattern = (submenu) => {
    setStatusMessage("패턴 생성 중...");
    setTimeout(() => {
      handleInputChange(submenu, "generatedPattern", `pattern-${Date.now()}.svg`);
      setStatusMessage("패턴 생성 완료 (샘플 패턴 생성).");
      setTimeout(() => setStatusMessage(""), 3000);
    }, 1400);
  };

  // 간단한 미리보기 UI 컴포넌트
  const PreviewPane = ({ submenu }) => {
    const data = formData[submenu] || {};
    return (
      <div className="preview-pane">
        <h4>미리보기</h4>
        <p><strong>제목:</strong> {data.title || "없음"}</p>
        <p><strong>텍스트:</strong> {data.text || "없음"}</p>
        {data.previewUrl && (
          <div className="preview-image">
            <img src={data.previewUrl} alt="preview" />
          </div>
        )}
        {data.generatedThumbnail && <p>생성된 썸네일: {data.generatedThumbnail}</p>}
        {data.generatedPattern && <p>생성된 패턴: {data.generatedPattern}</p>}
      </div>
    );
  };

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

      {/* 2컬럼 레이아웃 */}
      <div className="main-area">
        {/* 왼쪽: 서브메뉴 */}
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
            <div className="placeholder">
              <p>왼쪽에서 대분류를 선택하세요.</p>
            </div>
          )}
        </aside>

        {/* 오른쪽: 콘텐츠 */}
        <section className="content-area">
          {!activeSubmenu && (
            <div className="placeholder">
              <p>오른쪽 작업영역: 서브메뉴를 선택하면 입력창과 미리보기가 표시됩니다.</p>
            </div>
          )}

          {activeSubmenu && (
            <div className="content-box">
              <div className="content-header">
                <h3>📝 {activeSubmenu}</h3>
                <div className="status">{statusMessage}</div>
              </div>

              {/* 입력폼 */}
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

                  <label>이미지 업로드 (썸네일 또는 참고 이미지)</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(activeSubmenu, e.target.files[0])}
                  />

                  <div className="button-row">
                    <button onClick={() => generateThumbnail(activeSubmenu)}>썸네일 생성</button>
                    {/* 의류 도식/패턴이 필요한 서브메뉴에만 보여주고 싶으면 조건 추가 */}
                    <button onClick={() => generatePattern(activeSubmenu)}>패턴 생성</button>
                    <button onClick={() => handleSave(activeSubmenu)}>저장</button>
                  </div>
                </div>

                {/* 미리보기 열 */}
                <div className="preview-column">
                  <PreviewPane submenu={activeSubmenu} />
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
