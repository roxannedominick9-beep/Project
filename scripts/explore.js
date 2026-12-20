/* ==========================================================================
   EXPLORE MODULE (scripts/explore.js)
   - Gộp articles-data.js + bài tự đăng (vscholar_posts)
   - Tìm/lọc theo tiêu đề, tác giả, mã DOI, 7 lĩnh vực & bài yêu thích
   - Tự động tải nhiều bài báo từ kho trực tuyến CrossRef API + nút Tải thêm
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
      onlyFav: params.get("fav") === "1",
      apiOffset: 0,
      apiItems: []
    };

    const PAGE_SIZE = 12;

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
    const loadMoreBtn = document.getElementById("explore-load-more-btn");

    // Đổ 7 lĩnh vực vào thẻ <select>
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

    function syncUrl() {
      const next = new URLSearchParams();
      if (state.q.trim()) next.set("q", state.q.trim());
      if (state.field) next.set("field", state.field);
      if (state.onlyFav) next.set("fav", "1");
      const qs = next.toString();
      window.history.replaceState(null, "", qs ? `./explore.html?${qs}` : "./explore.html");
    }

    // Lọc danh sách bài báo nội bộ (articles-data.js + vscholar_posts)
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
        localListEl.innerHTML = `<div class="empty-state">Không tìm thấy bài viết nội bộ khớp với bộ lọc hiện tại.</div>`;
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
                ${a.createdBy ? `<span class="tag-peer">Bài tự đăng</span>` : ""}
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
                <span class="paper-stats">${escapeHtml(a.year)}</span>
              </div>
            </article>
          `;
        })
        .join("");

      localListEl.querySelectorAll(".btn-fav-toggle").forEach((btn) => {
        btn.addEventListener("click", () => {
          toggleFavorite(btn.dataset.favId);
          renderLocalResults();
        });
      });
    }

    // Render danh sách bài báo quốc tế lấy từ CrossRef API
    function renderApiList() {
      apiListEl.innerHTML = state.apiItems
        .map((it) => {
          const title = Array.isArray(it.title) ? it.title[0] : it.title || "Untitled";
          const journal = Array.isArray(it["container-title"]) ? it["container-title"][0] : "CrossRef Journal";
          const authors =
            (it.author || [])
              .slice(0, 3)
              .map((au) => [au.given, au.family].filter(Boolean).join(" "))
              .join(", ") || "Unknown Author";
          const year = it.published?.["date-parts"]?.[0]?.[0] || it.created?.["date-parts"]?.[0]?.[0] || "N/A";
          const abstractClean = (it.abstract || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
          const doiLink = `https://doi.org/${it.DOI}`;
          const favKey = `doi_${it.DOI}`;
          const faved = isFavorite(favKey);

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
              ${abstractClean ? `<p class="paper-abstract">${escapeHtml(abstractClean)}</p>` : ""}
              <div class="paper-actions">
                <div class="d-flex gap-2 flex-wrap">
                  <a href="./article.html?doi=${encodeURIComponent(it.DOI)}" class="btn-read">Xem Chi Tiết</a>
                  <a href="${escapeHtml(doiLink)}" target="_blank" rel="noopener noreferrer" class="btn-cite">Link DOI ↗</a>
                  <button type="button" class="btn-cite btn-api-fav ${faved ? "is-favorited" : ""}" data-fav-id="${escapeHtml(favKey)}">
                    ${faved ? "★ Đã lưu" : "☆ Yêu thích"}
                  </button>
                </div>
                <span class="paper-stats">${escapeHtml(it["is-referenced-by-count"] ?? 0)} trích dẫn</span>
              </div>
            </article>
          `;
        })
        .join("");

      apiListEl.querySelectorAll(".btn-api-fav").forEach((btn) => {
        btn.addEventListener("click", () => {
          toggleFavorite(btn.dataset.favId);
          renderApiList();
        });
      });
    }

    // Tải bài báo từ kho trực tuyến CrossRef API (hỗ trợ tải mới hoặc tải thêm)
    async function loadCrossrefPapers({ append = false } = {}) {
      const fieldInfo = state.field ? getFieldById(state.field) : null;
      const query = state.q.trim() || (fieldInfo ? fieldInfo.crossrefQuery : "science technology medicine AI");

      if (!append) {
        state.apiOffset = 0;
        state.apiItems = [];
        apiListEl.innerHTML = "";
        apiStatusEl.textContent = `Đang tải bài báo từ CrossRef API cho "${query}"…`;
      } else if (loadMoreBtn) {
        loadMoreBtn.disabled = true;
        loadMoreBtn.textContent = "Đang tải thêm…";
      }

      try {
        const { items, total } = await searchCrossRef({
          query,
          rows: PAGE_SIZE,
          offset: state.apiOffset
        });

        if (items.length === 0 && !append) {
          apiStatusEl.textContent = "Không tìm thấy bài báo nào trên CrossRef API.";
          loadMoreBtn?.classList.add("d-none");
          return;
        }

        state.apiItems = append ? [...state.apiItems, ...items] : items;
        state.apiOffset += items.length;
        renderApiList();

        apiStatusEl.textContent = `Đang hiển thị ${state.apiItems.length} / ${total.toLocaleString("vi-VN")} bài báo từ CrossRef API.`;

        if (loadMoreBtn) {
          loadMoreBtn.disabled = false;
          loadMoreBtn.textContent = `+ Tải thêm ${PAGE_SIZE} bài báo`;
          loadMoreBtn.classList.toggle("d-none", items.length < PAGE_SIZE);
        }
      } catch (err) {
        apiStatusEl.textContent = "";
        if (!append) {
          apiListEl.innerHTML = `<div class="error-state">${escapeHtml(err.message)}</div>`;
        }
        if (loadMoreBtn) {
          loadMoreBtn.disabled = false;
          loadMoreBtn.textContent = `+ Tải thêm ${PAGE_SIZE} bài báo`;
        }
      }
    }

    searchForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      state.q = searchInput?.value || "";
      state.field = fieldSelect?.value || "";
      renderLocalResults();
      loadCrossrefPapers({ append: false });
    });

    fieldSelect?.addEventListener("change", () => {
      state.field = fieldSelect.value;
      renderLocalResults();
      loadCrossrefPapers({ append: false });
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
      loadCrossrefPapers({ append: false });
    });

    apiBtn?.addEventListener("click", () => loadCrossrefPapers({ append: false }));
    loadMoreBtn?.addEventListener("click", () => loadCrossrefPapers({ append: true }));

    // Tự động hiển thị cả bài nội bộ và 12 bài từ kho trực tuyến CrossRef ngay khi mở trang
    renderLocalResults();
    loadCrossrefPapers({ append: false });
  });
})();
