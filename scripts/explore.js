/* ==========================================================================
   EXPLORE MODULE (scripts/explore.js)
   - Gộp articles-data.js + bài tự đăng (vscholar_posts)
   - Tìm/lọc theo tiêu đề, tác giả, DOI, 7 lĩnh vực & bài yêu thích
   - Tích hợp tra cứu bài quốc tế qua CrossRef Public API
   ========================================================================== */

(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const {
      escapeHtml,
      getAllLocalArticles,
      getFieldById,
      isFavorite,
      toggleFavorite,
      searchCrossRef
    } = window.VScholar;

    const params = new URLSearchParams(window.location.search);
    const state = {
      q: params.get("q") || "",
      field: params.get("field") || "",
      onlyFav: params.get("fav") === "1"
    };

    const searchForm = document.getElementById("explore-search-form");
    const searchInput = document.getElementById("explore-search-input");
    const fieldSelect = document.getElementById("explore-field-select");
    const favToggleBtn = document.getElementById("explore-fav-btn");
    const resetBtn = document.getElementById("explore-reset-btn");
    const localCountEl = document.getElementById("local-count-badge");
    const localListEl = document.getElementById("explore-local-list");

    const apiBtn = document.getElementById("explore-crossref-btn");
    const apiStatusEl = document.getElementById("explore-api-status");
    const apiListEl = document.getElementById("explore-api-list");

    // Đổ 7 lĩnh vực vào dropdown lọc
    if (fieldSelect) {
      fieldSelect.innerHTML =
        `<option value="">Tất cả 7 lĩnh vực</option>` +
        window.VSCHOLAR_FIELDS.map(
          (f) => `<option value="${escapeHtml(f.id)}">${escapeHtml(f.name)}</option>`
        ).join("");
      fieldSelect.value = state.field;
    }
    if (searchInput) searchInput.value = state.q;
    if (favToggleBtn && state.onlyFav) favToggleBtn.classList.add("is-favorited");

    // Đồng bộ tham số lên URL
    function syncUrl() {
      const next = new URLSearchParams();
      if (state.q.trim()) next.set("q", state.q.trim());
      if (state.field) next.set("field", state.field);
      if (state.onlyFav) next.set("fav", "1");
      const qs = next.toString();
      window.history.replaceState(null, "", qs ? `./explore.html?${qs}` : "./explore.html");
    }

    // Lọc danh sách bài viết nội bộ (articles-data.js + vscholar_posts)
    function renderLocalResults() {
      syncUrl();
      const qLower = state.q.trim().toLowerCase();
      const allArticles = getAllLocalArticles();

      const filtered = allArticles.filter((a) => {
        if (state.field && a.field !== state.field) return false;
        if (state.onlyFav && !isFavorite(a.id)) return false;
        if (qLower) {
          const text = `${a.title} ${a.author} ${a.doi} ${a.keywords || ""} ${a.abstract}`.toLowerCase();
          return text.includes(qLower);
        }
        return true;
      });

      if (localCountEl) localCountEl.textContent = `${filtered.length} bài viết`;

      if (filtered.length === 0) {
        localListEl.innerHTML = `<div class="empty-state">Không tìm thấy bài viết nào khớp với bộ lọc hiện tại.</div>`;
        return;
      }

      localListEl.innerHTML = filtered
        .map((a) => {
          const fieldInfo = getFieldById(a.field);
          const faved = isFavorite(a.id);
          return `
            <article class="paper-card">
              <div class="paper-meta">
                <span class="tag-category">${escapeHtml(fieldInfo ? fieldInfo.name : a.field)}</span>
                ${a.isUserPost ? `<span class="tag-peer">Bài tự đăng</span>` : ""}
                <span class="doi-text">DOI: ${escapeHtml(a.doi)}</span>
              </div>
              <h3 class="paper-title">
                <a href="./article.html?id=${encodeURIComponent(a.id)}">${escapeHtml(a.title)}</a>
              </h3>
              <div class="paper-authors">${escapeHtml(a.author)}</div>
              <p class="paper-abstract">${escapeHtml(a.abstract)}</p>
              <div class="paper-actions">
                <div class="d-flex gap-2 flex-wrap">
                  <a href="./article.html?id=${encodeURIComponent(a.id)}" class="btn-read">Đọc Toàn Văn</a>
                  <button type="button" class="btn-cite btn-fav-toggle ${faved ? "is-favorited" : ""}" data-fav-id="${escapeHtml(a.id)}">
                    ${faved ? "★ Đã lưu" : "☆ Yêu thích"}
                  </button>
                </div>
                <span class="paper-stats">${escapeHtml(a.year)} · ${escapeHtml(a.readTime || "6 phút đọc")}</span>
              </div>
            </article>
          `;
        })
        .join("");

      // Gắn sự kiện lưu yêu thích ngay trên thẻ
      localListEl.querySelectorAll(".btn-fav-toggle").forEach((btn) => {
        btn.addEventListener("click", () => {
          toggleFavorite(btn.dataset.favId);
          renderLocalResults();
        });
      });
    }

    // Tra cứu bài quốc tế từ CrossRef Public API
    async function loadCrossrefPapers() {
      const fieldInfo = state.field ? getFieldById(state.field) : null;
      const query = state.q.trim() || (fieldInfo ? fieldInfo.crossrefQuery : "science education technology");

      apiStatusEl.textContent = `Đang tìm trên CrossRef API với từ khóa "${query}"…`;
      apiListEl.innerHTML = "";

      try {
        const items = await searchCrossRef({ query, rows: 5 });
        if (items.length === 0) {
          apiStatusEl.textContent = "Không có kết quả trên CrossRef API.";
          return;
        }
        apiStatusEl.textContent = `Tìm thấy ${items.length} bài báo quốc tế từ CrossRef API:`;
        apiListEl.innerHTML = items
          .map((it) => {
            const title = Array.isArray(it.title) ? it.title[0] : it.title || "Untitled";
            const journal = Array.isArray(it["container-title"]) ? it["container-title"][0] : "CrossRef Journal";
            const authors = (it.author || [])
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
                <div class="paper-authors">${escapeHtml(authors)}</div>
                <div class="paper-actions">
                  <a href="./article.html?doi=${encodeURIComponent(it.DOI)}" class="btn-read">Xem Chi Tiết</a>
                  <span class="paper-stats">${escapeHtml(year)} · ${escapeHtml(it["is-referenced-by-count"] ?? 0)} trích dẫn</span>
                </div>
              </article>
            `;
          })
          .join("");
      } catch (err) {
        apiStatusEl.textContent = "";
        apiListEl.innerHTML = `<div class="error-state">${escapeHtml(err.message)}</div>`;
      }
    }

    searchForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      state.q = searchInput?.value || "";
      state.field = fieldSelect?.value || "";
      renderLocalResults();
    });

    fieldSelect?.addEventListener("change", () => {
      state.field = fieldSelect.value;
      renderLocalResults();
    });

    favToggleBtn?.addEventListener("click", () => {
      state.onlyFav = !state.onlyFav;
      favToggleBtn.classList.toggle("is-favorited", state.onlyFav);
      renderLocalResults();
    });

    resetBtn?.addEventListener("click", () => {
      state.q = "";
      state.field = "";
      state.onlyFav = false;
      if (searchInput) searchInput.value = "";
      if (fieldSelect) fieldSelect.value = "";
      favToggleBtn?.classList.remove("is-favorited");
      renderLocalResults();
    });

    apiBtn?.addEventListener("click", loadCrossrefPapers);

    renderLocalResults();
  });
})();
