/* ==========================================================================
   ARTICLE MODULE (scripts/article.js)
   - Đọc ?id= hoặc ?doi=, hiển thị toàn văn, bảng số liệu (tableData), tài liệu tham khảo
   - Copy Citation (APA) qua navigator.clipboard.writeText kèm thông báo đã sao chép
   - Lưu bài yêu thích (vscholar_favorites_${username}) & Bình luận (vscholar_comments_${articleId})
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

    // Render bảng số liệu từ thuộc tính tableData { headers, rows }
    function renderTableData(tableData) {
      if (!tableData || !Array.isArray(tableData.headers) || !Array.isArray(tableData.rows)) {
        return "";
      }
      const headHtml = tableData.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
      const bodyHtml = tableData.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
        .join("");
      return `
        <h2>Số Liệu Nghiên Cứu</h2>
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr>${headHtml}</tr></thead>
            <tbody>${bodyHtml}</tbody>
          </table>
        </div>
      `;
    }

    // Nút Copy Citation (APA) dùng navigator.clipboard.writeText
    function setupCopyApa(btnId, apaText, statusId) {
      const btn = document.getElementById(btnId);
      const statusEl = document.getElementById(statusId);
      if (!btn) return;
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(apaText);
          btn.textContent = "Đã sao chép ✓";
          if (statusEl) statusEl.textContent = "Đã sao chép trích dẫn APA vào bộ nhớ tạm!";
          setTimeout(() => {
            btn.textContent = "Copy Citation (APA)";
            if (statusEl) statusEl.textContent = "";
          }, 2200);
        } catch {
          btn.textContent = "Không thể sao chép";
        }
      });
    }

    function setupFavoriteButton(btnId, key) {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      btn.addEventListener("click", () => {
        const nowFav = toggleFavorite(key);
        btn.classList.toggle("is-favorited", nowFav);
        btn.textContent = nowFav ? "★ Đã lưu yêu thích" : "☆ Lưu bài yêu thích";
      });
    }

    // Bình luận học thuật lưu vào vscholar_comments_${articleId}: [{ username, content, createdAt }]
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
        const displayName = user ? user.name || user.username : "";

        const formHtml = user
          ? `
            <form id="article-comment-form" class="mb-3">
              <label for="comment-input" class="form-label small text-muted">
                Bình luận dưới tên <strong>${escapeHtml(displayName)}</strong> (@${escapeHtml(user.username)}):
              </label>
              <textarea id="comment-input" class="form-control mb-2" rows="2" placeholder="Nhập ý kiến trao đổi học thuật..." required></textarea>
              <button type="submit" class="btn-read">Gửi Bình Luận</button>
            </form>
          `
          : `
            <div class="empty-state mb-3">
              Vui lòng <a href="./login.html?redirect=${backUrl}"><strong>đăng nhập</strong></a> để tham gia bình luận học thuật.
            </div>
          `;

        const listHtml =
          comments.length === 0
            ? `<p class="text-muted small mb-0">Chưa có bình luận nào cho bài báo này.</p>`
            : comments
                .map((c, index) => {
                  const canDelete =
                    user &&
                    (c.username === user.username || c.username === user.name);
                  return `
                  <div class="comment-item">
                    <div class="comment-header">
                      <strong>${escapeHtml(c.username)}</strong>
                      <div class="d-flex align-items-center gap-2">
                        <span>${escapeHtml(c.createdAt)}</span>
                        ${
                          canDelete
                            ? `<button type="button" class="btn btn-link btn-sm text-danger p-0 text-decoration-none btn-delete-comment" data-index="${index}">Xóa</button>`
                            : ""
                        }
                      </div>
                    </div>
                    <p class="mb-0 small">${escapeHtml(c.content)}</p>
                  </div>
                `;
                })
                .join("");

        commentsHost.innerHTML = `
          <section class="comments-section">
            <h2>Bình Luận Học Thuật (${comments.length})</h2>
            ${formHtml}
            <div>${listHtml}</div>
          </section>
        `;

        // Xóa bình luận của chính người dùng đang đăng nhập
        commentsHost.querySelectorAll(".btn-delete-comment").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = parseInt(btn.dataset.index, 10);
            const current = loadComments();
            if (Number.isNaN(idx) || idx < 0 || idx >= current.length) return;
            current.splice(idx, 1);
            localStorage.setItem(storageKey, JSON.stringify(current));
            draw();
          });
        });

        document.getElementById("article-comment-form")?.addEventListener("submit", (e) => {
          e.preventDefault();
          const content = (document.getElementById("comment-input")?.value || "").trim();
          if (!content || !user) return;
          const updated = [
            {
              username: user.username || user.name,
              content,
              createdAt: new Date().toLocaleString("vi-VN")
            },
            ...loadComments()
          ];
          localStorage.setItem(storageKey, JSON.stringify(updated));
          draw();
        });
      }

      draw();
    }

    // Trường hợp 1: Đọc bài từ articles-data.js hoặc vscholar_posts theo ?id=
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

      const contentList = Array.isArray(article.content) ? article.content : [String(article.content || "")];
      const paragraphsHtml = contentList.filter(Boolean).map((p) => `<p>${escapeHtml(p)}</p>`).join("");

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
            ${favActive ? "★ Đã lưu yêu thích" : "☆ Lưu bài yêu thích"}
          </button>
          <a href="./explore.html" class="btn-cite">← Thư viện</a>
        </div>

        <div class="abstract-box">
          <strong>Tóm tắt (Abstract):</strong>
          ${escapeHtml(article.abstract)}
        </div>

        <h2>Nội Dung Toàn Văn</h2>
        ${paragraphsHtml}
        ${renderTableData(article.tableData)}
        ${refsHtml}

        <div class="citation-box">
          <div class="citation-header">
            <strong>Trích dẫn chuẩn APA:</strong>
            <button type="button" id="copy-apa-btn" class="btn-cite py-1 px-2">Copy Citation (APA)</button>
          </div>
          <div>${escapeHtml(apaText)}</div>
          <div id="copy-apa-status" class="text-success small mt-1"></div>
        </div>
      `;

      setupFavoriteButton("fav-btn", article.id);
      setupCopyApa("copy-apa-btn", apaText, "copy-apa-status");
      renderComments(article.id);
      return;
    }

    // Trường hợp 2: Đọc bài quốc tế từ CrossRef API theo ?doi=
    if (doiParam) {
      sheet.innerHTML = `<div class="loading-box">Đang tải thông tin bài báo từ CrossRef API…</div>`;
      try {
        const item = await fetchCrossRefByDoi(doiParam);
        const title = Array.isArray(item.title) ? item.title[0] : item.title || "Untitled";
        const journal = Array.isArray(item["container-title"]) ? item["container-title"][0] : "CrossRef Journal";
        const authors =
          (item.author || [])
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
              ${favActive ? "★ Đã lưu yêu thích" : "☆ Lưu bài yêu thích"}
            </button>
          </div>
          <div class="abstract-box">
            <strong>Tóm tắt (Abstract):</strong>
            ${escapeHtml(abstractClean || "Nhà xuất bản chưa cung cấp tóm tắt công khai trên CrossRef.")}
          </div>
          <div class="citation-box">
            <div class="citation-header">
              <strong>Trích dẫn chuẩn APA:</strong>
              <button type="button" id="copy-apa-btn" class="btn-cite py-1 px-2">Copy Citation (APA)</button>
            </div>
            <div>${escapeHtml(apaText)}</div>
            <div id="copy-apa-status" class="text-success small mt-1"></div>
          </div>
        `;

        setupFavoriteButton("fav-btn", favKey);
        setupCopyApa("copy-apa-btn", apaText, "copy-apa-status");
        renderComments(favKey.replace(/[^a-zA-Z0-9_-]/g, "_"));
      } catch (err) {
        sheet.innerHTML = `<div class="error-state">${escapeHtml(err.message)}</div>`;
      }
      return;
    }

    const first = getAllLocalArticles()[0];
    window.location.replace(first ? `./article.html?id=${encodeURIComponent(first.id)}` : "./explore.html");
  });
})();
