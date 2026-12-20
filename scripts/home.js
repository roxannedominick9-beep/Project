/* ==========================================================================
   HOME MODULE (scripts/home.js)
   Render 7 thẻ chuyên ngành (trỏ sang ./explore.html?field=...) & bài nổi bật
   ========================================================================== */

(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const { escapeHtml, getAllLocalArticles, getFieldById, isFavorite } = window.VScholar;
    const fieldsGrid = document.getElementById("home-fields-grid");
    const featuredList = document.getElementById("home-featured-list");
    const quickForm = document.getElementById("home-search-form");

    // 1. Render 7 thẻ chuyên ngành kèm ảnh minh họa ./assets/... (ngắn gọn, ít chữ)
    if (fieldsGrid) {
      const allArticles = getAllLocalArticles();
      fieldsGrid.innerHTML = window.VSCHOLAR_FIELDS.map((f) => {
        const count = allArticles.filter((a) => a.field === f.id).length;
        return `
          <div class="col-12 col-sm-6 col-lg-3">
            <a href="./explore.html?field=${encodeURIComponent(f.id)}" class="discipline-card h-100">
              <img src="${escapeHtml(f.image)}" alt="${escapeHtml(f.name)}" class="discipline-thumb" loading="lazy" />
              <div class="discipline-title mt-1">${escapeHtml(f.name)}</div>
              <div class="discipline-footer mt-auto">
                <span>${count} bài viết</span>
                <span class="disc-cta">Khám phá →</span>
              </div>
            </a>
          </div>
        `;
      }).join("");
    }

    // 2. Xử lý thanh tìm kiếm nhanh trên trang chủ
    if (quickForm) {
      quickForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = (document.getElementById("home-search-input")?.value || "").trim();
        window.location.href = q ? `./explore.html?q=${encodeURIComponent(q)}` : "./explore.html";
      });
    }

    // 3. Render 4 công trình mới nổi bật (ngắn gọn, dễ đọc cho học sinh)
    if (featuredList) {
      const topArticles = getAllLocalArticles().slice(0, 4);
      featuredList.innerHTML = topArticles
        .map((a) => {
          const fieldInfo = getFieldById(a.field);
          const favMark = isFavorite(a.id) ? "★ Đã lưu" : "";
          return `
            <article class="paper-card">
              <div class="paper-meta">
                <span class="tag-category">${escapeHtml(fieldInfo ? fieldInfo.name : a.field)}</span>
                ${favMark ? `<span class="tag-peer">${favMark}</span>` : ""}
                <span class="doi-text">${escapeHtml(a.doi)}</span>
              </div>
              <h3 class="paper-title">
                <a href="./article.html?id=${encodeURIComponent(a.id)}">${escapeHtml(a.title)}</a>
              </h3>
              <div class="paper-authors">${escapeHtml(a.author)}</div>
              <p class="paper-abstract">${escapeHtml(a.abstract)}</p>
              <div class="paper-actions">
                <a href="./article.html?id=${encodeURIComponent(a.id)}" class="btn-read">Đọc Bài</a>
                <span class="paper-stats">${escapeHtml(a.year)} · ${escapeHtml(a.citations ?? 0)} trích dẫn</span>
              </div>
            </article>
          `;
        })
        .join("");
    }
  });
})();
