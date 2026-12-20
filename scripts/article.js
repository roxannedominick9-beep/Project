/* ==========================================================================
   ARTICLE MODULE (scripts/article.js)
   - Hiển thị toàn văn bài báo (?id= nội bộ hoặc ?doi= CrossRef API)
   - Copy trích dẫn APA (navigator.clipboard)
   - Lưu bài yêu thích & Bình luận riêng từng bài bằng LocalStorage
   ========================================================================== */

(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", async () => {
    const {
      STORAGE_KEYS,
      escapeHtml,
      safeHttpUrl,
      getAllLocalArticles,
      getFieldById,
      isFavorite,
      toggleFavorite,
      getCurrentUser,
      buildApaCitation,
      fetchCrossRefByDoi
    } = window.VScholar;

    const params = new URLSearchParams(window.location.search);
    const articleId = params.get("id");
    const doiParam = params.get("doi");
    const sheet = document.getElementById("article-sheet");
    const commentsHost = document.getElementById("article-comments-host");
    if (!sheet) return;

    // Gắn chức năng sao chép APA vào Clipboard
    function setupCopyApa(btnId, citationText) {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(citationText);
          btn.textContent = "Đã sao chép ✓";
          setTimeout(() => {
            btn.textContent = "Copy APA";
          }, 1800);
        } catch {
          btn.textContent = "Không thể copy";
        }
      });
    }

    // Gắn nút Yêu thích
    function setupFavoriteButton(btnId, key) {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      btn.addEventListener("click", () => {
        const nowFav = toggleFavorite(key);
        btn.classList.toggle("is-favorited", nowFav);
        btn.textContent = nowFav ? "★ Đã yêu thích" : "☆ Yêu thích";
      });
    }

    // Render và lưu bình luận riêng cho từng bài báo vào LocalStorage
    function renderComments(articleKey) {
      if (!commentsHost) return;
      const storageKey = `${STORAGE_KEYS.COMMENTS_PREFIX}${articleKey}`;

      function loadComments() {
        try {
          const parsed = JSON.parse(localStorage.getItem(storageKey) || "[]");
          return Array.isArray(parsed) ? parsed : [];
        } catch {
          return [];
        }
      }

      function draw() {
        const user = getCurrentUser();
        const comments = loadComments();
        const backUrl = encodeURIComponent(`./article.html${window.location.search}`);

        const formHtml = user
          ? `
            <form id="article-comment-form" class="mb-3">
              <label for="comment-input" class="form-label small text-muted">
                Bình luận dưới tên <strong>${escapeHtml(user.name)}</strong>:
              </label>
              <textarea id="comment-input" class="form-control mb-2" rows="2" placeholder="Viết nhận xét ngắn gọn..." required></textarea>
              <button type="submit" class="btn-read">Gửi Bình Luận</button>
            </form>
          `
          : `
            <div class="empty-state mb-3">
              Vui lòng <a href="./login.html?redirect=${backUrl}"><strong>đăng nhập</strong></a> để viết bình luận cho bài báo này.
            </div>
          `;

        const listHtml =
          comments.length === 0
            ? `<p class="text-muted small mb-0">Chưa có bình luận nào.</p>`
            : comments
                .map(
                  (c) => `
                  <div class="comment-item">
                    <div class="comment-header">
                      <strong>${escapeHtml(c.author)}</strong>
                      <span>${escapeHtml(c.time)}</span>
                    </div>
                    <p class="mb-0 small">${escapeHtml(c.text)}</p>
                  </div>
                `
                )
                .join("");

        commentsHost.innerHTML = `
          <section class="comments-section">
            <h2>Bình Luận (${comments.length})</h2>
            ${formHtml}
            <div>${listHtml}</div>
          </section>
        `;

        document.getElementById("article-comment-form")?.addEventListener("submit", (e) => {
          e.preventDefault();
          const text = (document.getElementById("comment-input")?.value || "").trim();
          if (!text || !user) return;
          const updated = [
            { author: user.name, text, time: new Date().toLocaleString("vi-VN") },
            ...loadComments()
          ];
          localStorage.setItem(storageKey, JSON.stringify(updated));
          draw();
        });
      }

      draw();
    }

    // Trường hợp 1: Hiển thị bài viết theo ?id= từ articles-data.js hoặc vscholar_posts
    if (articleId) {
      const article = getAllLocalArticles().find((a) => a.id === articleId);
      if (!article) {
        sheet.innerHTML = `
          <h1>Không tìm thấy bài báo</h1>
          <p>Mã bài viết <code>${escapeHtml(articleId)}</code> không tồn tại.</p>
          <a href="./explore.html" class="btn-read">← Quay lại thư viện</a>
        `;
        return;
      }

      const fieldInfo = getFieldById(article.field);
      const apaText = buildApaCitation(article);
      const favActive = isFavorite(article.id);
      document.title = `${article.title} | V-Scholar`;

      const paragraphsHtml = (article.content || [])
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");

      const refsHtml = (article.references || []).length
        ? `<h2>Tài Liệu Tham Khảo</h2><ol class="references-list">${article.references
            .map((r) => `<li>${escapeHtml(r)}</li>`)
            .join("")}</ol>`
        : "";

      sheet.innerHTML = `
        <div class="paper-meta">
          <span class="tag-category">${escapeHtml(fieldInfo ? fieldInfo.name : article.field)}</span>
          <span class="doi-text">DOI: ${escapeHtml(article.doi)}</span>
        </div>
        <h1>${escapeHtml(article.title)}</h1>
        <div class="article-authors-meta">
          <strong>Tác giả:</strong> ${escapeHtml(article.author)} · <span>Năm ${escapeHtml(article.year)}</span>
        </div>

        <div class="d-flex gap-2 flex-wrap mb-3">
          <button type="button" id="fav-btn" class="btn-cite ${favActive ? "is-favorited" : ""}">
            ${favActive ? "★ Đã yêu thích" : "☆ Yêu thích"}
          </button>
          <a href="./explore.html" class="btn-cite">← Thư viện</a>
        </div>

        <div class="abstract-box">
          <strong>Tóm tắt (Abstract):</strong>
          ${escapeHtml(article.abstract)}
        </div>

        <h2>Nội Dung Chính</h2>
        ${paragraphsHtml}
        ${article.formulaHtml ? `<div class="formula-box">${article.formulaHtml}</div>` : ""}
        ${article.tableHtml || ""}
        ${refsHtml}

        <div class="citation-box">
          <div class="citation-header">
            <strong>Trích dẫn chuẩn APA 7th:</strong>
            <button type="button" id="copy-apa-btn" class="btn-cite py-1 px-2">Copy APA</button>
          </div>
          <div id="apa-text">${escapeHtml(apaText)}</div>
        </div>
      `;

      setupFavoriteButton("fav-btn", article.id);
      setupCopyApa("copy-apa-btn", apaText);
      renderComments(article.id);
      return;
    }

    // Trường hợp 2: Tải bài báo quốc tế theo ?doi= từ CrossRef Public API
    if (doiParam) {
      sheet.innerHTML = `<div class="loading-box">Đang tải thông tin bài báo từ CrossRef API…</div>`;
      try {
        const item = await fetchCrossRefByDoi(doiParam);
        const title = Array.isArray(item.title) ? item.title[0] : item.title || "Untitled";
        const journal = Array.isArray(item["container-title"]) ? item["container-title"][0] : "CrossRef Journal";
        const authors = (item.author || [])
          .slice(0, 8)
          .map((au) => [au.given, au.family].filter(Boolean).join(" "))
          .join(", ") || "Unknown Author";
        const year = item.published?.["date-parts"]?.[0]?.[0] || item.created?.["date-parts"]?.[0]?.[0] || "N/A";
        const abstractClean = (item.abstract || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        const doi = item.DOI || doiParam;
        const url = safeHttpUrl(item.URL) || `https://doi.org/${doi}`;
        const apaText = `${authors} (${year}). ${title}. ${journal}. https://doi.org/${doi}`;
        const favKey = `doi_${doi}`;
        const favActive = isFavorite(favKey);

        document.title = `${title} | V-Scholar`;

        sheet.innerHTML = `
          <div class="paper-meta">
            <span class="tag-category">${escapeHtml(journal)}</span>
            <span class="tag-peer">CrossRef API</span>
            <span class="doi-text">DOI: ${escapeHtml(doi)}</span>
          </div>
          <h1>${escapeHtml(title)}</h1>
          <div class="article-authors-meta">
            <strong>Tác giả:</strong> ${escapeHtml(authors)} · <span>Năm ${escapeHtml(year)}</span> · <span>${escapeHtml(item["is-referenced-by-count"] ?? 0)} trích dẫn</span>
          </div>
          <div class="d-flex gap-2 flex-wrap mb-3">
            <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="btn-read">Đọc bản gốc ↗</a>
            <button type="button" id="fav-btn" class="btn-cite ${favActive ? "is-favorited" : ""}">
              ${favActive ? "★ Đã yêu thích" : "☆ Yêu thích"}
            </button>
          </div>
          <div class="abstract-box">
            <strong>Tóm tắt (Abstract):</strong>
            ${escapeHtml(abstractClean || "Nhà xuất bản chưa cung cấp tóm tắt công khai trên CrossRef.")}
          </div>
          <div class="citation-box">
            <div class="citation-header">
              <strong>Trích dẫn chuẩn APA 7th:</strong>
              <button type="button" id="copy-apa-btn" class="btn-cite py-1 px-2">Copy APA</button>
            </div>
            <div>${escapeHtml(apaText)}</div>
          </div>
        `;

        setupFavoriteButton("fav-btn", favKey);
        setupCopyApa("copy-apa-btn", apaText);
        renderComments(favKey.replace(/[^a-zA-Z0-9_-]/g, "_"));
      } catch (err) {
        sheet.innerHTML = `<div class="error-state">${escapeHtml(err.message)}</div>`;
      }
      return;
    }

    // Trường hợp mặc định: Chuyển về bài đầu tiên hoặc thư viện
    const first = getAllLocalArticles()[0];
    if (first) {
      window.location.replace(`./article.html?id=${encodeURIComponent(first.id)}`);
    } else {
      window.location.replace("./explore.html");
    }
  });
})();
