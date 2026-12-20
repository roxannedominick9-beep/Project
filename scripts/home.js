/* ==========================================================================
   HOME MODULE (scripts/home.js)
   - Render 7 thẻ chuyên ngành (trỏ sang ./explore.html?field=...)
   - Render công trình nổi bật nội bộ & bài báo trực tuyến từ CrossRef API
   ========================================================================== */

(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", async () => {
    const {
      escapeHtml,
      getAllLocalArticles,
      getFieldById,
      isFavorite,
      searchCrossRef
    } = window.VScholar;

    const fieldsGrid = document.getElementById("home-fields-grid");
    const featuredList = document.getElementById("home-featured-list");
    const onlineStatus = document.getElementById("home-online-status");
    const onlineList = document.getElementById("home-online-list");
    const quickForm = document.getElementById("home-search-form");

    // 1. Render 7 thẻ chuyên ngành kèm ảnh minh họa ./assets/...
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
                <span>${count} bài mẫu</span>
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

    // 3. Render 4 công trình nổi bật từ kho nội bộ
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

    // 4. Tự động tải thêm 6 bài báo từ kho trực tuyến CrossRef API
    if (onlineList) {
      try {
        const { items } = await searchCrossRef({
          query: "machine learning CRISPR perovskite quantum",
          rows: 6,
          offset: 0
        });
        if (items.length === 0) {
          if (onlineStatus) onlineStatus.textContent = "Chưa tải được bài báo trực tuyến.";
          return;
        }
        if (onlineStatus) onlineStatus.textContent = "";
        onlineList.innerHTML = items
          .map((it) => {
            const title = Array.isArray(it.title) ? it.title[0] : it.title || "Untitled";
            const journal = Array.isArray(it["container-title"]) ? it["container-title"][0] : "CrossRef Journal";
            const authors =
              (it.author || [])
                .slice(0, 3)
                .map((au) => [au.given, au.family].filter(Boolean).join(" "))
                .join(", ") || "Unknown Author";
            const year = it.published?.["date-parts"]?.[0]?.[0] || it.created?.["date-parts"]?.[0]?.[0] || "N/A";
            return `
              <article class="paper-card">
                <div class="paper-meta">
                  <span class="tag-category">${escapeHtml(journal)}</span>
                  <span class="tag-peer">CrossRef API</span>
                  <span class="doi-text">${escapeHtml(it.DOI)}</span>
                </div>
                <h3 class="paper-title">
                  <a href="./article.html?doi=${encodeURIComponent(it.DOI)}">${escapeHtml(title)}</a>
                </h3>
                <div class="paper-authors">${escapeHtml(authors)} · Năm ${escapeHtml(year)}</div>
                <div class="paper-actions">
                  <a href="./article.html?doi=${encodeURIComponent(it.DOI)}" class="btn-read">Xem Chi Tiết</a>
                  <span class="paper-stats">${escapeHtml(it["is-referenced-by-count"] ?? 0)} trích dẫn</span>
                </div>
              </article>
            `;
          })
          .join("");
      } catch (err) {
        if (onlineStatus) onlineStatus.textContent = "";
        onlineList.innerHTML = `<div class="error-state">${escapeHtml(err.message)}</div>`;
      }
    }
  });
})();
