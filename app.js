/* ==========================================================================
   V-SCHOLAR APPLICATION MODULE (ES6+)
   - Quản lý động danh sách bài báo bằng mảng Object JS + localStorage
   - Tích hợp CrossRef Public API (fetch + async/await)
   - Xác thực người dùng & bình luận riêng từng bài bằng localStorage
   ========================================================================== */

(() => {
  "use strict";

  // Cấu hình CrossRef Public API (sử dụng Polite Pool bằng tham số mailto)
  const CROSSREF_API = "https://api.crossref.org/works";
  const POLITE_EMAIL = "vscholar.mindx@example.com";

  // Các khóa lưu trữ trong localStorage
  const PAPERS_STORAGE_KEY = "vscholar_papers_v1";
  const AUTH_USERS_KEY = "vscholar_users_v1";
  const AUTH_CURRENT_KEY = "vscholar_current_user_v1";
  const COMMENTS_PREFIX = "vscholar_comments_v1_";

  /* --------------------------------------------------------------------------
     1. HÀM TIỆN ÍCH BẢO MẬT & ĐỊNH DẠNG DỮ LIỆU
     -------------------------------------------------------------------------- */

  // Chống XSS bằng cách mã hóa ký tự đặc biệt trước khi đưa chuỗi vào innerHTML
  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Kiểm tra URL hợp lệ (chỉ cho phép http/https) trước khi gắn vào thẻ <a>
  function safeHttpUrl(url) {
    if (!url || typeof url !== "string") return "";
    try {
      const parsed = new URL(url);
      return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "";
    } catch {
      return "";
    }
  }

  // Làm sạch thẻ JATS XML (ví dụ <jats:p>) thường gặp trong trường abstract của CrossRef
  function cleanCrossrefAbstract(raw) {
    if (!raw || typeof raw !== "string") return "";
    return raw.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  // Lấy năm xuất bản từ cấu trúc date-parts của CrossRef API
  function extractCrossrefYear(item) {
    const dateObj = item?.published || item?.["published-print"] || item?.["published-online"] || item?.created;
    return dateObj?.["date-parts"]?.[0]?.[0] || "N/A";
  }

  // Định dạng danh sách tác giả từ mảng author của CrossRef
  function formatCrossrefAuthors(authors, limit = 4) {
    if (!Array.isArray(authors) || authors.length === 0) return "Chưa cập nhật tác giả";
    const list = authors.slice(0, limit).map((a) => {
      const fullName = [a.given, a.family].filter(Boolean).join(" ").trim() || a.name || "Tác giả";
      const aff = a.affiliation?.[0]?.name;
      return aff ? `${fullName} (${aff})` : fullName;
    });
    const extra = authors.length > limit ? ` · +${authors.length - limit} tác giả` : "";
    return list.join(" · ") + extra;
  }

  // Tìm thông tin lĩnh vực theo id
  function getDisciplineById(id) {
    return (window.VSCHOLAR_DISCIPLINES || []).find((d) => d.id === id) || null;
  }

  /* --------------------------------------------------------------------------
     2. QUẢN LÝ BÀI BÁO ĐỘNG BẰNG MẢNG OBJECT JS + LOCALSTORAGE
     -------------------------------------------------------------------------- */

  // Khởi tạo kho bài báo trong localStorage từ mảng VSCHOLAR_DEFAULT_PAPERS nếu chưa có
  function getStoredPapers() {
    try {
      const raw = localStorage.getItem(PAPERS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Bỏ qua lỗi đọc JSON và khôi phục dữ liệu mặc định
    }
    const seed = window.VSCHOLAR_DEFAULT_PAPERS || [];
    localStorage.setItem(PAPERS_STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }

  // Ghi toàn bộ mảng bài báo mới vào localStorage
  function saveStoredPapers(papers) {
    localStorage.setItem(PAPERS_STORAGE_KEY, JSON.stringify(papers));
  }

  // Kiểm tra một bài báo (theo DOI hoặc id) đã được lưu trong localStorage chưa
  function isDoiSavedInLocal(doi) {
    if (!doi) return false;
    const clean = doi.toLowerCase();
    return getStoredPapers().some((p) => (p.doi || "").toLowerCase() === clean);
  }

  // Chuyển đổi bản ghi CrossRef JSON thành Object chuẩn của V-Scholar và lưu vào localStorage
  function saveCrossrefItemToLocal(item, disciplineId = "ai-cntt") {
    const papers = getStoredPapers();
    const doi = item.DOI || "";
    if (doi && papers.some((p) => (p.doi || "").toLowerCase() === doi.toLowerCase())) {
      return false; // Đã tồn tại trong localStorage
    }

    const title = Array.isArray(item.title) ? item.title[0] : item.title || "Untitled Article";
    const abstractText = cleanCrossrefAbstract(item.abstract) || "Bài báo được lưu từ cơ sở dữ liệu CrossRef. Xem liên kết DOI gốc để đọc toàn văn.";
    const authorsShort = formatCrossrefAuthors(item.author, 3);
    const source = Array.isArray(item["container-title"]) ? item["container-title"][0] : item["container-title"] || "CrossRef Journal";
    const year = extractCrossrefYear(item);
    const disc = getDisciplineById(disciplineId);
    const newId = `cr-${doi.replace(/[^a-zA-Z0-9]+/g, "-").slice(0, 40)}-${Date.now()}`;

    const newPaper = {
      id: newId,
      disciplineId: disc ? disc.id : "ai-cntt",
      category: disc ? disc.name : source,
      doi: doi || "N/A",
      year,
      readTime: "6 phút đọc",
      citations: item["is-referenced-by-count"] ?? 0,
      title,
      authorsShort,
      authorsHtml: escapeHtml(formatCrossrefAuthors(item.author, 10)),
      affiliationsHtml: `Nguồn xuất bản: ${escapeHtml(source)} (Lưu từ CrossRef API)`,
      keywords: source,
      abstract: abstractText,
      citationApa: `${escapeHtml(authorsShort)} (${escapeHtml(year)}). ${escapeHtml(title)}. <em>${escapeHtml(source)}</em>. https://doi.org/${escapeHtml(doi)}`,
      externalUrl: safeHttpUrl(item.URL) || (doi ? `https://doi.org/${doi}` : ""),
      bodyHtml: `
        <h2>Thông Tin Lưu Trữ Từ CrossRef API</h2>
        <p>Công trình này đã được lưu trực tiếp vào thư viện cá nhân trên <strong>localStorage</strong> của trình duyệt.</p>
        <p><strong>Tạp chí / Nguồn xuất bản:</strong> ${escapeHtml(source)}</p>
        <p><strong>Số lượt trích dẫn ghi nhận tại CrossRef:</strong> ${escapeHtml(item["is-referenced-by-count"] ?? 0)}</p>
      `
    };

    papers.unshift(newPaper);
    saveStoredPapers(papers);
    return true;
  }

  /* --------------------------------------------------------------------------
     3. TÍCH HỢP CROSSREF PUBLIC API (FETCH + ASYNC/AWAIT)
     -------------------------------------------------------------------------- */

  // Gọi API kèm cache tạm thời trong sessionStorage để giảm độ trễ khi chuyển trang
  async function fetchJsonWithCache(url) {
    try {
      const cached = sessionStorage.getItem(`cr_cache_${url}`);
      if (cached) return JSON.parse(cached);
    } catch {
      // Bỏ qua lỗi sessionStorage
    }

    const response = await fetch(url, { headers: { Accept: "application/json" } });
    if (!response.ok) {
      throw new Error(`CrossRef API trả về lỗi HTTP ${response.status}. Vui lòng thử lại sau.`);
    }

    const data = await response.json();
    try {
      sessionStorage.setItem(`cr_cache_${url}`, JSON.stringify(data));
    } catch {
      // Bỏ qua khi đầy bộ nhớ phiên
    }
    return data;
  }

  // Tìm kiếm danh sách bài báo từ CrossRef Public API
  async function fetchCrossRefWorks({ query = "", sort = "is-referenced-by-count", page = 1, rows = 8 } = {}) {
    const params = new URLSearchParams();
    params.set("query", query.trim() || "artificial intelligence medicine");
    params.set("rows", String(rows));
    params.set("offset", String((page - 1) * rows));
    params.set("filter", "type:journal-article");

    if (sort && sort !== "relevance") {
      params.set("sort", sort);
      params.set("order", "desc");
    }

    // Chỉ lấy các trường cần thiết để tối ưu tốc độ tải trên trình duyệt
    params.set("select", "DOI,title,author,abstract,container-title,is-referenced-by-count,published,created,URL");
    params.set("mailto", POLITE_EMAIL);

    const data = await fetchJsonWithCache(`${CROSSREF_API}?${params.toString()}`);
    return data.message || { items: [], "total-results": 0 };
  }

  // Tra cứu chi tiết 1 bài báo duy nhất theo mã DOI từ CrossRef API
  async function fetchCrossRefByDoi(doi) {
    if (!doi) throw new Error("Thiếu mã DOI để tra cứu.");
    const url = `${CROSSREF_API}/${encodeURIComponent(doi)}?mailto=${encodeURIComponent(POLITE_EMAIL)}`;
    const data = await fetchJsonWithCache(url);
    return data.message;
  }

  /* --------------------------------------------------------------------------
     4. QUẢN LÝ ĐĂNG NHẬP & BÌNH LUẬN BẰNG LOCALSTORAGE
     -------------------------------------------------------------------------- */

  function getUsers() {
    try {
      const parsed = JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(AUTH_CURRENT_KEY) || "null");
    } catch {
      return null;
    }
  }

  function setCurrentUser(user) {
    if (user) {
      localStorage.setItem(AUTH_CURRENT_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_CURRENT_KEY);
    }
  }

  // Hiển thị tên người dùng và nút Đăng Xuất trên thanh điều hướng nếu đã đăng nhập
  function renderHeaderAuth() {
    const nav = document.querySelector(".site-nav");
    if (!nav) return;
    const loginLink = nav.querySelector('a[href$="login.html"]');
    if (!loginLink) return;

    const existing = nav.querySelector(".nav-user-wrap");
    if (existing) existing.remove();

    const user = getCurrentUser();
    if (user) {
      loginLink.style.display = "none";
      const wrap = document.createElement("span");
      wrap.className = "nav-user-wrap";
      wrap.innerHTML = `
        <a href="./login.html" class="nav-user-name">${escapeHtml(user.name)}</a>
        <button type="button" class="nav-logout-btn">Đăng Xuất</button>
      `;
      wrap.querySelector(".nav-logout-btn").addEventListener("click", () => {
        setCurrentUser(null);
        window.location.reload();
      });
      nav.appendChild(wrap);
    } else {
      loginLink.style.display = "";
    }
  }

  /* --------------------------------------------------------------------------
     5. HÀM RENDER GIAO DIỆN DÙNG CHUNG (BOOTSTRAP 5 + CUSTOM ACADEMIC STYLE)
     -------------------------------------------------------------------------- */

  // Render lưới 7 thẻ lĩnh vực
  function renderDisciplineGrid(container, { activeDiscId = "", onSelect = null } = {}) {
    if (!container) return;
    const disciplines = window.VSCHOLAR_DISCIPLINES || [];
    container.innerHTML = disciplines
      .map((d) => {
        const isActive = activeDiscId === d.id;
        return `
          <div class="col-12 col-sm-6 col-lg-3">
            <a href="./library.html?disc=${encodeURIComponent(d.id)}"
               class="discipline-card h-100${isActive ? " is-active" : ""}"
               data-disc-id="${escapeHtml(d.id)}">
              <div class="discipline-card-header">
                <div class="discipline-icon">${d.iconSvg}</div>
                <div class="discipline-title">${escapeHtml(d.name)}</div>
              </div>
              <div class="discipline-desc">${escapeHtml(d.desc)}</div>
              <div class="discipline-footer">
                <span>Lĩnh vực ${escapeHtml(d.num)}</span>
                <span class="disc-cta">${isActive ? "Đang chọn ✓" : "Khám phá →"}</span>
              </div>
            </a>
          </div>
        `;
      })
      .join("");

    if (onSelect) {
      container.querySelectorAll(".discipline-card").forEach((card) => {
        card.addEventListener("click", (e) => {
          e.preventDefault();
          onSelect(card.dataset.discId);
        });
      });
    }
  }

  // Render thẻ bài báo từ mảng Object localStorage
  function renderLocalPaperCard(paper) {
    const detailUrl = `./article.html?id=${encodeURIComponent(paper.id)}`;
    return `
      <article class="paper-card">
        <div class="paper-meta">
          <span class="tag-category">${escapeHtml(paper.category)}</span>
          <span class="tag-peer">✓ Lưu trữ LocalStorage</span>
          <span class="doi-text">DOI: ${escapeHtml(paper.doi)}</span>
        </div>
        <h3 class="paper-title">
          <a href="${escapeHtml(detailUrl)}">${escapeHtml(paper.title)}</a>
        </h3>
        <div class="paper-authors">${escapeHtml(paper.authorsShort)}</div>
        <p class="paper-abstract">${escapeHtml(paper.abstract)}</p>
        <div class="paper-actions">
          <a href="${escapeHtml(detailUrl)}" class="btn-read">Đọc Toàn Văn</a>
          <span class="paper-stats">${escapeHtml(paper.readTime || "6 phút đọc")} &nbsp;·&nbsp; Xuất bản: ${escapeHtml(paper.year)} &nbsp;·&nbsp; ${escapeHtml(paper.citations ?? 0)} trích dẫn</span>
        </div>
      </article>
    `;
  }

  // Render thẻ bài báo trả về từ CrossRef Public API
  function renderCrossrefCard(item, activeDiscId = "ai-cntt") {
    const doi = item.DOI || "";
    const title = Array.isArray(item.title) ? item.title[0] : item.title || "Untitled";
    const source = Array.isArray(item["container-title"]) ? item["container-title"][0] : item["container-title"] || "CrossRef Journal";
    const year = extractCrossrefYear(item);
    const authors = formatCrossrefAuthors(item.author, 4);
    const abstractClean = cleanCrossrefAbstract(item.abstract);
    const snippet = abstractClean
      ? abstractClean.length > 280
        ? `${abstractClean.slice(0, 280).trim()}…`
        : abstractClean
      : "Tạp chí chưa công khai tóm tắt trên CrossRef. Nhấn xem chi tiết hoặc truy cập liên kết DOI gốc.";
    const detailUrl = `./article.html?doi=${encodeURIComponent(doi)}`;
    const saved = isDoiSavedInLocal(doi);

    return `
      <article class="paper-card">
        <div class="paper-meta">
          <span class="tag-category">${escapeHtml(source)}</span>
          <span class="tag-peer">✓ CrossRef API</span>
          ${doi ? `<span class="doi-text">DOI: ${escapeHtml(doi)}</span>` : ""}
        </div>
        <h3 class="paper-title">
          <a href="${escapeHtml(detailUrl)}">${escapeHtml(title)}</a>
        </h3>
        <div class="paper-authors">${escapeHtml(authors)}</div>
        <p class="paper-abstract">${escapeHtml(snippet)}</p>
        <div class="paper-actions">
          <div class="d-flex flex-wrap gap-2">
            <a href="${escapeHtml(detailUrl)}" class="btn-read">Xem Chi Tiết</a>
            <button type="button"
                    class="btn-cite btn-save-cr"
                    data-doi="${escapeHtml(doi)}"
                    data-disc="${escapeHtml(activeDiscId || "ai-cntt")}"
                    ${saved ? "disabled" : ""}>
              ${saved ? "Đã lưu ✓" : "+ Lưu vào Thư viện"}
            </button>
          </div>
          <span class="paper-stats">Xuất bản: ${escapeHtml(year)} &nbsp;·&nbsp; ${escapeHtml(item["is-referenced-by-count"] ?? 0)} trích dẫn</span>
        </div>
      </article>
    `;
  }

  /* --------------------------------------------------------------------------
     6. LOGIC CHO TỪNG TRANG (INDEX, LIBRARY, ARTICLE, LOGIN)
     -------------------------------------------------------------------------- */

  // Trang chủ: ./index.html
  function initHomePage() {
    renderDisciplineGrid(document.getElementById("home-disciplines"));

    const searchForm = document.getElementById("home-search-form");
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = (document.getElementById("home-search-input")?.value || "").trim();
        window.location.href = q ? `./library.html?q=${encodeURIComponent(q)}` : "./library.html";
      });
    }

    const listEl = document.getElementById("home-papers-list");
    const statusEl = document.getElementById("home-api-status");
    const tabBtns = document.querySelectorAll("[data-home-tab]");
    const localPapers = getStoredPapers().slice(0, 6);

    function showLocalTab() {
      if (statusEl) statusEl.textContent = "";
      listEl.innerHTML = localPapers.map(renderLocalPaperCard).join("");
    }

    async function showCrossrefTab() {
      if (statusEl) statusEl.innerHTML = `<span class="loading-inline">Đang tải dữ liệu bài báo từ CrossRef Public API…</span>`;
      listEl.innerHTML = "";
      try {
        const message = await fetchCrossRefWorks({
          query: "artificial intelligence medical imaging graphene",
          sort: "is-referenced-by-count",
          rows: 6
        });
        const items = message.items || [];
        if (items.length === 0) {
          listEl.innerHTML = `<div class="empty-state">Không tìm thấy bài báo nào từ CrossRef API.</div>`;
          return;
        }
        if (statusEl) statusEl.textContent = `Hiển thị ${items.length} công trình trích dẫn cao từ CrossRef Public API.`;
        listEl.innerHTML = items.map((item) => renderCrossrefCard(item, "ai-cntt")).join("");
        bindSaveButtons(listEl, items);
      } catch (err) {
        if (statusEl) statusEl.textContent = "";
        listEl.innerHTML = `<div class="error-state">${escapeHtml(err.message)}</div>`;
      }
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (btn.dataset.homeTab === "crossref") {
          showCrossrefTab();
        } else {
          showLocalTab();
        }
      });
    });

    showLocalTab();
  }

  // Gắn sự kiện cho các nút "+ Lưu vào Thư viện" trên danh sách kết quả CrossRef
  function bindSaveButtons(container, items) {
    if (!container) return;
    container.querySelectorAll(".btn-save-cr").forEach((btn) => {
      btn.addEventListener("click", () => {
        const doi = btn.dataset.doi;
        const disc = btn.dataset.disc || "ai-cntt";
        const found = items.find((it) => it.DOI === doi);
        if (!found) return;
        saveCrossrefItemToLocal(found, disc);
        btn.textContent = "Đã lưu ✓";
        btn.disabled = true;
      });
    });
  }

  // Trang Thư viện: ./library.html
  function initLibraryPage() {
    const params = new URLSearchParams(window.location.search);
    const state = {
      query: params.get("q") || "",
      discId: params.get("disc") || "",
      sort: params.get("sort") || (params.get("q") ? "relevance" : "is-referenced-by-count"),
      page: Math.max(1, parseInt(params.get("page") || "1", 10) || 1)
    };

    const searchForm = document.getElementById("library-search-form");
    const searchInput = document.getElementById("library-search-input");
    const discSelect = document.getElementById("library-disc-select");
    const sortSelect = document.getElementById("library-sort-select");
    const resetBtn = document.getElementById("library-reset-btn");
    const discGrid = document.getElementById("library-disciplines");
    const localSection = document.getElementById("local-papers-section");
    const localList = document.getElementById("local-papers-list");
    const apiStatus = document.getElementById("api-status-bar");
    const apiList = document.getElementById("api-papers-list");
    const paginationEl = document.getElementById("api-pagination");

    // Đổ dữ liệu 7 lĩnh vực vào thẻ <select>
    if (discSelect) {
      const options = (window.VSCHOLAR_DISCIPLINES || [])
        .map((d) => `<option value="${escapeHtml(d.id)}">${escapeHtml(d.name)}</option>`)
        .join("");
      discSelect.innerHTML = `<option value="">Tất cả lĩnh vực</option>${options}`;
      discSelect.value = state.discId;
    }
    if (searchInput) searchInput.value = state.query;
    if (sortSelect) sortSelect.value = state.sort;

    function syncUrl() {
      const next = new URLSearchParams();
      if (state.query.trim()) next.set("q", state.query.trim());
      if (state.discId) next.set("disc", state.discId);
      if (state.sort) next.set("sort", state.sort);
      if (state.page > 1) next.set("page", String(state.page));
      const qs = next.toString();
      window.history.replaceState(null, "", qs ? `./library.html?${qs}` : "./library.html");
    }

    // Lọc và hiển thị danh sách bài báo đang lưu trong localStorage
    function renderLocalMatches() {
      if (!localSection || !localList) return;
      const allPapers = getStoredPapers();
      const qLower = state.query.trim().toLowerCase();

      const matched = allPapers.filter((p) => {
        if (state.discId && p.disciplineId !== state.discId) return false;
        if (qLower) {
          const haystack = `${p.title} ${p.abstract} ${p.authorsShort} ${p.category} ${p.keywords} ${p.doi}`.toLowerCase();
          return haystack.includes(qLower);
        }
        return true;
      });

      if (matched.length === 0 || state.page > 1) {
        localSection.style.display = "none";
        return;
      }
      localSection.style.display = "";
      localList.innerHTML = matched.map(renderLocalPaperCard).join("");
    }

    // Truy vấn dữ liệu từ CrossRef Public API
    async function loadCrossrefResults() {
      syncUrl();
      renderDisciplineGrid(discGrid, {
        activeDiscId: state.discId,
        onSelect: (clickedId) => {
          state.discId = state.discId === clickedId ? "" : clickedId;
          state.page = 1;
          if (discSelect) discSelect.value = state.discId;
          loadCrossrefResults();
        }
      });

      renderLocalMatches();

      const disc = state.discId ? getDisciplineById(state.discId) : null;
      const effectiveQuery = state.query.trim() || (disc ? disc.crossrefQuery : "science technology research");
      const label = disc ? `trong lĩnh vực "${disc.name}"` : "trên toàn bộ lĩnh vực";

      if (apiStatus) {
        apiStatus.innerHTML = `<span class="loading-inline">Đang tải dữ liệu từ CrossRef API (${escapeHtml(label)})…</span>`;
      }
      if (apiList) apiList.innerHTML = "";
      if (paginationEl) paginationEl.innerHTML = "";

      try {
        const message = await fetchCrossRefWorks({
          query: effectiveQuery,
          sort: state.sort,
          page: state.page,
          rows: 8
        });

        const items = message.items || [];
        const total = message["total-results"] || 0;

        if (items.length === 0) {
          if (apiStatus) apiStatus.textContent = "Không tìm thấy kết quả phù hợp trên CrossRef API.";
          if (apiList) {
            apiList.innerHTML = `<div class="empty-state">Không tìm thấy bài báo nào cho từ khóa "<strong>${escapeHtml(effectiveQuery)}</strong>".</div>`;
          }
          return;
        }

        if (apiStatus) {
          apiStatus.innerHTML = `Tìm thấy <strong>${total.toLocaleString("vi-VN")}</strong> công trình trên CrossRef API ${escapeHtml(label)} (Trang ${state.page}).`;
        }
        if (apiList) {
          apiList.innerHTML = items.map((it) => renderCrossrefCard(it, state.discId || "ai-cntt")).join("");
          bindSaveButtons(apiList, items);
        }

        if (paginationEl) {
          const totalPages = Math.max(1, Math.ceil(Math.min(total, 400) / 8));
          paginationEl.innerHTML = `
            <button type="button" class="btn-cite" id="prev-page-btn" ${state.page <= 1 ? "disabled" : ""}>← Trang trước</button>
            <span class="pagination-info">Trang ${state.page} / ${totalPages}</span>
            <button type="button" class="btn-cite" id="next-page-btn" ${state.page >= totalPages ? "disabled" : ""}>Trang sau →</button>
          `;
          document.getElementById("prev-page-btn")?.addEventListener("click", () => {
            if (state.page > 1) {
              state.page -= 1;
              loadCrossrefResults();
              window.scrollTo({ top: 240, behavior: "smooth" });
            }
          });
          document.getElementById("next-page-btn")?.addEventListener("click", () => {
            if (state.page < totalPages) {
              state.page += 1;
              loadCrossrefResults();
              window.scrollTo({ top: 240, behavior: "smooth" });
            }
          });
        }
      } catch (err) {
        if (apiStatus) apiStatus.textContent = "Không thể kết nối CrossRef API.";
        if (apiList) {
          apiList.innerHTML = `<div class="error-state">${escapeHtml(err.message)} Bạn vẫn có thể đọc các bài báo đã lưu trong LocalStorage ở phía trên.</div>`;
        }
      }
    }

    // Xử lý biểu mẫu thêm bài báo mới vào localStorage (Bootstrap Modal)
    const addPaperForm = document.getElementById("add-paper-form");
    if (addPaperForm) {
      const modalDiscSelect = document.getElementById("new-paper-disc");
      if (modalDiscSelect) {
        modalDiscSelect.innerHTML = (window.VSCHOLAR_DISCIPLINES || [])
          .map((d) => `<option value="${escapeHtml(d.id)}">${escapeHtml(d.name)}</option>`)
          .join("");
      }

      addPaperForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const discId = modalDiscSelect?.value || "ai-cntt";
        const disc = getDisciplineById(discId);
        const title = document.getElementById("new-paper-title").value.trim();
        const authors = document.getElementById("new-paper-authors").value.trim();
        const doi = document.getElementById("new-paper-doi").value.trim() || `10.1016/vjssr.2026.${Math.floor(100 + Math.random() * 899)}`;
        const abstract = document.getElementById("new-paper-abstract").value.trim();
        const content = document.getElementById("new-paper-content").value.trim();

        const papers = getStoredPapers();
        const newPaper = {
          id: `custom-${Date.now()}`,
          disciplineId: discId,
          category: disc ? disc.name : "Nghiên cứu Đa ngành",
          doi,
          year: new Date().getFullYear(),
          readTime: "5 phút đọc",
          citations: 0,
          title,
          authorsShort: authors,
          authorsHtml: escapeHtml(authors),
          affiliationsHtml: "Công trình do thành viên đăng tải trên V-Scholar (LocalStorage)",
          keywords: disc ? disc.name : "",
          abstract,
          citationApa: `${escapeHtml(authors)} (${new Date().getFullYear()}). ${escapeHtml(title)}. <em>V-Scholar Academic Publishing</em>. https://doi.org/${escapeHtml(doi)}`,
          bodyHtml: `<h2>Nội Dung Công Trình</h2><p>${escapeHtml(content || abstract)}</p>`
        };

        papers.unshift(newPaper);
        saveStoredPapers(papers);
        addPaperForm.reset();

        // Đóng modal Bootstrap 5 sau khi lưu
        const modalEl = document.getElementById("addPaperModal");
        if (modalEl && window.bootstrap) {
          window.bootstrap.Modal.getInstance(modalEl)?.hide();
        }
        renderLocalMatches();
      });
    }

    searchForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      state.query = searchInput?.value || "";
      state.discId = discSelect?.value || "";
      state.sort = sortSelect?.value || "relevance";
      state.page = 1;
      loadCrossrefResults();
    });

    discSelect?.addEventListener("change", () => {
      state.discId = discSelect.value;
      state.page = 1;
      loadCrossrefResults();
    });

    sortSelect?.addEventListener("change", () => {
      state.sort = sortSelect.value;
      state.page = 1;
      loadCrossrefResults();
    });

    resetBtn?.addEventListener("click", () => {
      state.query = "";
      state.discId = "";
      state.sort = "is-referenced-by-count";
      state.page = 1;
      if (searchInput) searchInput.value = "";
      if (discSelect) discSelect.value = "";
      if (sortSelect) sortSelect.value = "is-referenced-by-count";
      loadCrossrefResults();
    });

    loadCrossrefResults();
  }

  // Quản lý bình luận riêng từng bài bằng localStorage trên ./article.html
  function renderCommentsSection(container, articleKey) {
    if (!container || !articleKey) return;
    const storageKey = `${COMMENTS_PREFIX}${articleKey}`;

    function getComments() {
      try {
        const parsed = JSON.parse(localStorage.getItem(storageKey) || "[]");
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }

    function draw() {
      const user = getCurrentUser();
      const comments = getComments();
      const redirectParam = encodeURIComponent(`./article.html${window.location.search}`);

      const formHtml = user
        ? `
          <form id="article-comment-form" class="comment-form">
            <label for="comment-textarea">Bình luận với tài khoản <strong>${escapeHtml(user.name)}</strong> (${escapeHtml(user.email)}):</label>
            <textarea id="comment-textarea" class="form-control" rows="3" placeholder="Nhập nhận xét học thuật hoặc câu hỏi về công trình này..." required></textarea>
            <button type="submit" class="btn-read mt-2">Gửi Bình Luận</button>
          </form>
        `
        : `
          <div class="comment-login-prompt">
            Bạn cần <a href="./login.html?redirect=${redirectParam}"><strong>đăng nhập</strong></a> để bình luận và lưu nhận xét riêng cho bài báo này.
          </div>
        `;

      const listHtml =
        comments.length === 0
          ? `<p class="comment-empty">Chưa có bình luận nào cho công trình này.</p>`
          : comments
              .map(
                (c) => `
                <div class="comment-item">
                  <div class="comment-header">
                    <strong>${escapeHtml(c.authorName)}</strong>
                    <span>${escapeHtml(c.createdAt)}</span>
                  </div>
                  <p class="comment-body mb-0">${escapeHtml(c.content)}</p>
                </div>
              `
              )
              .join("");

      container.innerHTML = `
        <section class="comments-section" aria-labelledby="comments-heading">
          <h2 id="comments-heading">Bình Luận &amp; Trao Đổi Học Thuật (${comments.length})</h2>
          ${formHtml}
          <div class="comments-list">${listHtml}</div>
        </section>
      `;

      document.getElementById("article-comment-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = (document.getElementById("comment-textarea")?.value || "").trim();
        if (!text || !user) return;
        const updated = [
          {
            authorName: user.name,
            authorEmail: user.email,
            content: text,
            createdAt: new Date().toLocaleString("vi-VN")
          },
          ...getComments()
        ];
        localStorage.setItem(storageKey, JSON.stringify(updated));
        draw();
      });
    }

    draw();
  }

  function bindCopyCitation(btnId, textId) {
    const btn = document.getElementById(btnId);
    const box = document.getElementById(textId);
    if (!btn || !box) return;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(box.innerText.trim());
        btn.textContent = "Đã sao chép ✓";
        setTimeout(() => {
          btn.textContent = "Sao chép trích dẫn";
        }, 2000);
      } catch {
        btn.textContent = "Không thể sao chép";
      }
    });
  }

  // Trang chi tiết bài báo: ./article.html
  async function initArticlePage() {
    const params = new URLSearchParams(window.location.search);
    const localId = params.get("id");
    const doiParam = params.get("doi");
    const sheet = document.getElementById("article-sheet");
    const commentsHost = document.getElementById("article-comments-host");
    if (!sheet) return;

    // Trường hợp 1: Đọc bài báo được quản lý trong mảng JS + localStorage
    if (localId) {
      const paper = getStoredPapers().find((p) => p.id === localId);
      if (!paper) {
        sheet.innerHTML = `
          <h1>Không Tìm Thấy Bài Báo</h1>
          <div class="abstract-box"><strong>Thông báo:</strong> Không tìm thấy bài báo có mã <code>${escapeHtml(localId)}</code>.</div>
          <a href="./library.html" class="btn-read">← Quay lại thư viện nghiên cứu</a>
        `;
        return;
      }

      document.title = `${paper.title} | V-Scholar`;
      sheet.innerHTML = `
        <div class="paper-meta">
          <span class="tag-category">${escapeHtml(paper.category)}</span>
          <span class="tag-peer">✓ Dữ liệu LocalStorage</span>
          <span class="doi-text">DOI: ${escapeHtml(paper.doi)}</span>
        </div>
        <h1>${escapeHtml(paper.title)}</h1>
        <div class="article-authors-meta">
          <strong>Tác giả:</strong> ${paper.authorsHtml}<br/>
          <span class="affiliation">${paper.affiliationsHtml}</span>
        </div>
        <div class="abstract-box">
          <strong>Tóm tắt nghiên cứu (Abstract):</strong>
          ${escapeHtml(paper.abstract)}
        </div>
        ${paper.keywords ? `<div class="article-keywords"><strong>Từ khóa:</strong> ${escapeHtml(paper.keywords)}</div>` : ""}
        ${paper.externalUrl ? `<p><a href="${escapeHtml(paper.externalUrl)}" target="_blank" rel="noopener noreferrer" class="btn-cite">Mở liên kết xuất bản gốc ↗</a></p>` : ""}
        ${paper.bodyHtml}
        <div class="citation-box">
          <div class="citation-header">
            <strong>Cách trích dẫn bài báo này (APA 7th):</strong>
            <button type="button" class="btn-cite btn-copy-cite" id="copy-cite-btn">Sao chép trích dẫn</button>
          </div>
          <div id="citation-text">${paper.citationApa}</div>
        </div>
        <nav class="article-nav-bottom" aria-label="Điều hướng bài báo">
          <a href="./library.html" class="btn-read">← Quay lại thư viện nghiên cứu</a>
          ${paper.nextId ? `<a href="./article.html?id=${encodeURIComponent(paper.nextId)}" class="btn-cite">${escapeHtml(paper.nextLabel)}</a>` : ""}
        </nav>
      `;

      bindCopyCitation("copy-cite-btn", "citation-text");
      renderCommentsSection(commentsHost, `local_${paper.id}`);
      return;
    }

    // Trường hợp 2: Tải trực tiếp thông tin chi tiết bài báo theo DOI từ CrossRef Public API
    if (doiParam) {
      sheet.innerHTML = `<div class="loading-box">Đang tải thông tin bài báo từ CrossRef Public API…</div>`;
      try {
        const item = await fetchCrossRefByDoi(doiParam);
        const title = Array.isArray(item.title) ? item.title[0] : item.title || "Untitled";
        const source = Array.isArray(item["container-title"]) ? item["container-title"][0] : item["container-title"] || "CrossRef Journal";
        const year = extractCrossrefYear(item);
        const abstractClean = cleanCrossrefAbstract(item.abstract);
        const doi = item.DOI || doiParam;
        const doiUrl = safeHttpUrl(item.URL) || `https://doi.org/${doi}`;
        const authorsArr = Array.isArray(item.author) ? item.author : [];

        document.title = `${title} | V-Scholar`;

        const authorsListHtml =
          authorsArr.length > 0
            ? authorsArr
                .slice(0, 15)
                .map((a) => {
                  const fullName = [a.given, a.family].filter(Boolean).join(" ").trim() || a.name || "Tác giả";
                  const affs = (a.affiliation || []).map((x) => x.name).filter(Boolean).join(", ");
                  return `<li><strong>${escapeHtml(fullName)}</strong>${affs ? ` — <span>${escapeHtml(affs)}</span>` : ""}</li>`;
                })
                .join("")
            : "<li>Chưa có thông tin tác giả chi tiết trên CrossRef.</li>";

        const authorsShort = formatCrossrefAuthors(authorsArr, 5);
        const apaHtml = `${escapeHtml(authorsShort)} (${escapeHtml(year)}). ${escapeHtml(title)}. <em>${escapeHtml(source)}</em>. https://doi.org/${escapeHtml(doi)}`;
        const saved = isDoiSavedInLocal(doi);

        sheet.innerHTML = `
          <div class="paper-meta">
            <span class="tag-category">${escapeHtml(source)}</span>
            <span class="tag-peer">✓ CrossRef API Record</span>
            <span class="doi-text">DOI: ${escapeHtml(doi)}</span>
          </div>
          <h1>${escapeHtml(title)}</h1>
          <div class="article-meta-bar">
            <span><strong>Nguồn xuất bản:</strong> ${escapeHtml(source)}</span>
            <span><strong>Năm:</strong> ${escapeHtml(year)}</span>
            <span><strong>Trích dẫn:</strong> ${escapeHtml(item["is-referenced-by-count"] ?? 0)}</span>
          </div>
          <div class="abstract-box">
            <strong>Tóm tắt nghiên cứu (Abstract):</strong>
            ${escapeHtml(abstractClean || "Nhà xuất bản chưa cung cấp tóm tắt công khai trên CrossRef. Vui lòng nhấn liên kết DOI gốc để đọc toàn văn.")}
          </div>
          <div class="d-flex flex-wrap gap-2 mb-4">
            <a href="${escapeHtml(doiUrl)}" target="_blank" rel="noopener noreferrer" class="btn-read">Đọc Toàn Văn Tại Nhà Xuất Bản ↗</a>
            <button type="button" id="save-detail-btn" class="btn-cite" ${saved ? "disabled" : ""}>
              ${saved ? "Đã lưu vào Thư viện ✓" : "+ Lưu bài này vào LocalStorage"}
            </button>
          </div>
          <h2>Danh Sách Tác Giả &amp; Đơn Vị Công Tác</h2>
          <ul class="authors-detail-list">${authorsListHtml}</ul>
          <div class="citation-box">
            <div class="citation-header">
              <strong>Cách trích dẫn bài báo này (APA 7th):</strong>
              <button type="button" class="btn-cite btn-copy-cite" id="copy-cite-btn">Sao chép trích dẫn</button>
            </div>
            <div id="citation-text">${apaHtml}</div>
          </div>
          <nav class="article-nav-bottom" aria-label="Điều hướng bài báo">
            <a href="./library.html" class="btn-read">← Quay lại thư viện nghiên cứu</a>
            <a href="./index.html" class="btn-cite">Về Trang Chủ</a>
          </nav>
        `;

        document.getElementById("save-detail-btn")?.addEventListener("click", (e) => {
          saveCrossrefItemToLocal(item, "ai-cntt");
          e.target.textContent = "Đã lưu vào Thư viện ✓";
          e.target.disabled = true;
        });

        bindCopyCitation("copy-cite-btn", "citation-text");
        renderCommentsSection(commentsHost, `doi_${doi.replace(/[^a-zA-Z0-9._-]/g, "_")}`);
      } catch (err) {
        sheet.innerHTML = `
          <h1>Không Thể Tải Bài Báo</h1>
          <div class="error-state">${escapeHtml(err.message)}</div>
          <a href="./library.html" class="btn-read mt-3">← Quay lại thư viện nghiên cứu</a>
        `;
      }
      return;
    }

    // Trường hợp 3: Không có tham số -> hiển thị danh mục tất cả bài báo trong localStorage
    const allPapers = getStoredPapers();
    sheet.innerHTML = `
      <h1>Danh Mục Công Trình Đang Lưu Trữ</h1>
      <div class="abstract-box">
        <strong>Hướng dẫn:</strong>
        Chọn một công trình bên dưới hoặc truy cập <a href="./library.html"><strong>Thư Viện Nghiên Cứu</strong></a> để tìm kiếm thêm qua CrossRef Public API.
      </div>
      <div class="paper-list">
        ${allPapers.map(renderLocalPaperCard).join("")}
      </div>
    `;
  }

  // Trang Đăng Nhập & Đăng Ký: ./login.html
  function initLoginPage() {
    const authCard = document.getElementById("auth-card");
    if (!authCard) return;

    const params = new URLSearchParams(window.location.search);
    const redirectParam = params.get("redirect");
    const safeRedirect = redirectParam && /^\.\/[a-zA-Z0-9_.-]+\.html(\?.*)?$/.test(redirectParam) ? redirectParam : "./index.html";

    function render() {
      const currentUser = getCurrentUser();
      if (currentUser) {
        authCard.innerHTML = `
          <h1>Tài Khoản Đang Đăng Nhập</h1>
          <p>Phiên làm việc đang được lưu trên trình duyệt bằng LocalStorage.</p>
          <div class="abstract-box mb-4">
            <strong>Thông tin tài khoản:</strong>
            Họ tên: ${escapeHtml(currentUser.name)}<br/>
            Email: ${escapeHtml(currentUser.email)}
          </div>
          <div class="d-flex justify-content-center gap-2 flex-wrap">
            <a href="${escapeHtml(safeRedirect)}" class="btn-read">Tiếp tục khám phá</a>
            <button type="button" id="logout-btn" class="btn-cite">Đăng Xuất</button>
          </div>
        `;
        document.getElementById("logout-btn").addEventListener("click", () => {
          setCurrentUser(null);
          renderHeaderAuth();
          render();
        });
        return;
      }

      authCard.innerHTML = `
        <div class="auth-tabs">
          <button type="button" class="auth-tab active" data-auth-tab="login">Đăng Nhập</button>
          <button type="button" class="auth-tab" data-auth-tab="register">Đăng Ký</button>
        </div>
        <h1 id="auth-heading">Đăng Nhập Cổng Tác Giả</h1>
        <p id="auth-subtitle">Hệ thống Quản lý Bài báo &amp; Bình luận Học thuật</p>
        <div id="auth-feedback"></div>

        <form id="login-form">
          <div class="form-field">
            <label for="login-email">Email Học Thuật:</label>
            <input type="email" id="login-email" class="form-control" placeholder="ten.tacgia@vast.ac.vn" required />
          </div>
          <div class="form-field">
            <label for="login-password">Mật Khẩu:</label>
            <input type="password" id="login-password" class="form-control" placeholder="••••••••••••" required />
          </div>
          <p class="form-hint">* Thông tin đăng nhập và bình luận được lưu cục bộ bằng LocalStorage.</p>
          <button type="submit" class="btn-submit">Đăng Nhập</button>
        </form>

        <form id="register-form" style="display: none;">
          <div class="form-field">
            <label for="reg-name">Họ Tên / Chức Danh:</label>
            <input type="text" id="reg-name" class="form-control" placeholder="TS. Nguyễn Văn A" required />
          </div>
          <div class="form-field">
            <label for="reg-email">Email Học Thuật:</label>
            <input type="email" id="reg-email" class="form-control" placeholder="ten.tacgia@vast.ac.vn" required />
          </div>
          <div class="form-field">
            <label for="reg-password">Mật Khẩu (tối thiểu 6 ký tự):</label>
            <input type="password" id="reg-password" class="form-control" minlength="6" placeholder="••••••••••••" required />
          </div>
          <button type="submit" class="btn-submit">Tạo Tài Khoản</button>
        </form>
      `;

      const loginForm = document.getElementById("login-form");
      const regForm = document.getElementById("register-form");
      const feedback = document.getElementById("auth-feedback");
      const heading = document.getElementById("auth-heading");

      authCard.querySelectorAll("[data-auth-tab]").forEach((tab) => {
        tab.addEventListener("click", () => {
          authCard.querySelectorAll("[data-auth-tab]").forEach((t) => t.classList.remove("active"));
          tab.classList.add("active");
          feedback.innerHTML = "";
          if (tab.dataset.authTab === "register") {
            loginForm.style.display = "none";
            regForm.style.display = "";
            heading.textContent = "Đăng Ký Tài Khoản V-Scholar";
          } else {
            regForm.style.display = "none";
            loginForm.style.display = "";
            heading.textContent = "Đăng Nhập Cổng Tác Giả";
          }
        });
      });

      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value.trim().toLowerCase();
        const password = document.getElementById("login-password").value;
        const matched = getUsers().find((u) => u.email === email && u.password === password);
        if (!matched) {
          feedback.innerHTML = `<div class="error-state mb-3">Email hoặc mật khẩu chưa đúng. Nếu chưa có tài khoản, hãy chọn tab Đăng Ký.</div>`;
          return;
        }
        setCurrentUser({ name: matched.name, email: matched.email });
        window.location.href = safeRedirect;
      });

      regForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("reg-name").value.trim();
        const email = document.getElementById("reg-email").value.trim().toLowerCase();
        const password = document.getElementById("reg-password").value;
        const users = getUsers();
        if (users.some((u) => u.email === email)) {
          feedback.innerHTML = `<div class="error-state mb-3">Email này đã được đăng ký trước đó.</div>`;
          return;
        }
        users.push({ name, email, password });
        localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
        setCurrentUser({ name, email });
        window.location.href = safeRedirect;
      });
    }

    render();
  }

  /* --------------------------------------------------------------------------
     7. KHỞI CHẠY ỨNG DỤNG KHI DOM SẴN SÀNG
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderHeaderAuth();
    const page = document.body.dataset.page;
    if (page === "home") initHomePage();
    else if (page === "library") initLibraryPage();
    else if (page === "article") initArticlePage();
    else if (page === "login") initLoginPage();
  });
})();
