/* ==========================================================================
   V-SCHOLAR CONFIG & SHARED UTILITIES (scripts/config.js)
   - Khóa LocalStorage chuẩn: users, currentUser, vscholar_posts,
     vscholar_favorites_${username}, vscholar_comments_${articleId}
   - Công thức tạo trích dẫn APA tự động
   - Tích hợp CrossRef Public API (fetch + async/await)
   - Chatbot AI hỗ trợ tra cứu học thuật
   ========================================================================== */

(() => {
  "use strict";

  // Các khóa localStorage theo quy chuẩn dự án
  const STORAGE_KEYS = {
    USERS: "users",
    CURRENT_USER: "currentUser",
    POSTS: "vscholar_posts",
    FAVORITES_PREFIX: "vscholar_favorites_",
    COMMENTS_PREFIX: "vscholar_comments_"
  };

  // Danh sách 7 lĩnh vực nghiên cứu chuẩn của V-Scholar
  window.VSCHOLAR_FIELDS = [
    {
      id: "vat-ly",
      num: "01",
      name: "Vật Lý & Vũ Trụ",
      desc: "Sóng hấp dẫn, lỗ đen & plasma.",
      image: "./assets/physics.svg",
      crossrefQuery: "gravitational waves black hole plasma"
    },
    {
      id: "y-sinh",
      num: "02",
      name: "Y Sinh & Y Dược",
      desc: "Cơ sinh học xương & tim mạch.",
      image: "./assets/biomed.svg",
      crossrefQuery: "bone remodeling osteocyte biomechanics"
    },
    {
      id: "ai-cntt",
      num: "03",
      name: "AI & CNTT",
      desc: "Transformer y khoa & LLM RAG.",
      image: "./assets/ai.svg",
      crossrefQuery: "transformer medical imaging deep learning"
    },
    {
      id: "vat-lieu",
      num: "04",
      name: "Vật Liệu Tiên Tiến & Nano",
      desc: "Graphene, MXene & MOF-74.",
      image: "./assets/materials.svg",
      crossrefQuery: "graphene MXene supercapacitor electrode"
    },
    {
      id: "biotech",
      num: "05",
      name: "Công Nghệ Sinh Học",
      desc: "CRISPR-Cas12a & metagenomics.",
      image: "./assets/biotech.svg",
      crossrefQuery: "CRISPR Cas12a gene editing"
    },
    {
      id: "nang-luong",
      num: "06",
      name: "Môi Trường & Năng Lượng",
      desc: "Pin Perovskite & hydro xanh.",
      image: "./assets/energy.svg",
      crossrefQuery: "perovskite solar cell green hydrogen"
    },
    {
      id: "kinh-te",
      num: "07",
      name: "Kinh Tế Số & Dữ Liệu",
      desc: "Tín chỉ Carbon & Fintech.",
      image: "./assets/economics.svg",
      crossrefQuery: "carbon credit green finance fintech"
    }
  ];

  // Hàm chống XSS khi render HTML động
  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Kiểm tra đường dẫn URL hợp lệ
  function safeHttpUrl(url) {
    if (!url || typeof url !== "string") return "";
    try {
      const parsed = new URL(url);
      return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "";
    } catch {
      return "";
    }
  }

  function getFieldById(fieldId) {
    return window.VSCHOLAR_FIELDS.find((f) => f.id === fieldId) || null;
  }

  // Lấy / lưu danh sách bài tự đăng trong localStorage (vscholar_posts)
  function getUserPosts() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.POSTS) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveUserPosts(posts) {
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
  }

  // Gộp bài mẫu articles-data.js + bài người dùng tự đăng vscholar_posts
  function getAllLocalArticles() {
    return [...getUserPosts(), ...(window.VSCHOLAR_ARTICLES_DATA || [])];
  }

  // Quản lý tài khoản đăng nhập (khóa users và currentUser)
  function getUsers() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || "null");
    } catch {
      return null;
    }
  }

  function setCurrentUser(user) {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  }

  // Khóa lưu bài yêu thích theo username: vscholar_favorites_${username}
  function getFavoriteStorageKey() {
    const user = getCurrentUser();
    const username = user?.username || user?.email || "guest";
    return `${STORAGE_KEYS.FAVORITES_PREFIX}${username}`;
  }

  function getFavorites() {
    try {
      const parsed = JSON.parse(localStorage.getItem(getFavoriteStorageKey()) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function isFavorite(articleId) {
    return getFavorites().includes(articleId);
  }

  function toggleFavorite(articleId) {
    const key = getFavoriteStorageKey();
    const favs = getFavorites();
    const idx = favs.indexOf(articleId);
    if (idx >= 0) {
      favs.splice(idx, 1);
    } else {
      favs.unshift(articleId);
    }
    localStorage.setItem(key, JSON.stringify(favs));
    return idx < 0;
  }

  // Công thức tạo trích dẫn APA tự động theo đúng chuẩn đề bài
  function buildApaCitation(article) {
    return `${article.author} (${article.year}). ${article.title}. V-Scholar Journal. https://doi.org/${article.doi}`;
  }

  // CrossRef Public API: Tìm công trình khoa học quốc tế (hỗ trợ rows & offset để tải thêm nhiều bài)
  async function searchCrossRef({ query = "", rows = 12, offset = 0 } = {}) {
    const q = query.trim() || "artificial intelligence medicine";
    const url = `https://api.crossref.org/works?query=${encodeURIComponent(q)}&rows=${rows}&offset=${offset}&filter=type:journal-article&select=DOI,title,author,abstract,container-title,is-referenced-by-count,published,created,URL`;

    try {
      const cached = sessionStorage.getItem(`cr_list_${url}`);
      if (cached) return JSON.parse(cached);
    } catch {
      // Bỏ qua lỗi đọc sessionStorage
    }

    const res = await fetch(url);
    if (!res.ok) throw new Error(`CrossRef API lỗi HTTP ${res.status}`);
    const json = await res.json();
    const result = {
      items: json.message?.items || [],
      total: json.message?.["total-results"] || 0
    };

    try {
      sessionStorage.setItem(`cr_list_${url}`, JSON.stringify(result));
    } catch {
      // Bỏ qua khi đầy sessionStorage
    }
    return result;
  }

  // CrossRef Public API: Lấy chi tiết theo mã DOI
  async function fetchCrossRefByDoi(doi) {
    const url = `https://api.crossref.org/works/${encodeURIComponent(doi)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Không tìm thấy DOI trên CrossRef (HTTP ${res.status})`);
    const json = await res.json();
    return json.message;
  }

  // Cập nhật Navbar hiển thị tài khoản đang đăng nhập
  function renderAuthNavbar() {
    const nav = document.querySelector(".site-nav");
    if (!nav) return;
    const loginLink = nav.querySelector('a[href$="login.html"]');
    const registerLink = nav.querySelector('a[href$="register.html"]');
    const existing = nav.querySelector(".nav-user-wrap");
    if (existing) existing.remove();

    const user = getCurrentUser();
    if (user) {
      if (loginLink) loginLink.style.display = "none";
      if (registerLink) registerLink.style.display = "none";

      const displayName = user.name || user.username || user.email;
      const wrap = document.createElement("span");
      wrap.className = "nav-user-wrap";
      wrap.innerHTML = `
        <a href="./publish.html" class="nav-user-name" title="Quản lý bài viết">${escapeHtml(displayName)}</a>
        <button type="button" class="nav-logout-btn">Đăng Xuất</button>
      `;
      wrap.querySelector(".nav-logout-btn").addEventListener("click", () => {
        setCurrentUser(null);
        window.location.href = "./index.html";
      });
      nav.appendChild(wrap);
    } else {
      if (loginLink) loginLink.style.display = "";
      if (registerLink) registerLink.style.display = "";
    }
  }

  // Chatbot AI hỗ trợ tra cứu học thuật
  function initAcademicChatbot() {
    if (document.getElementById("ai-chat-fab")) return;

    const fab = document.createElement("button");
    fab.type = "button";
    fab.id = "ai-chat-fab";
    fab.className = "ai-chat-fab";
    fab.textContent = "Trợ lý AI";

    const panel = document.createElement("aside");
    panel.id = "ai-chat-panel";
    panel.className = "ai-chat-panel";
    panel.setAttribute("aria-label", "Chatbot AI hỗ trợ tra cứu học thuật");
    panel.innerHTML = `
      <div class="ai-chat-head">
        <span>Trợ Lý Học Thuật V-Scholar</span>
        <button type="button" class="ai-chat-close" aria-label="Đóng">×</button>
      </div>
      <div class="ai-chat-messages" id="ai-chat-messages">
        <div class="ai-msg bot">
          Chào bạn! Nhập <strong>tên bài, tác giả hoặc mã DOI</strong> (VD: <em>CRISPR, graphene, 10.1016</em>) để mình tìm nhanh giúp bạn.
        </div>
      </div>
      <form class="ai-chat-form" id="ai-chat-form">
        <input type="text" id="ai-chat-input" class="form-control form-control-sm" placeholder="Nhập từ khóa..." required />
        <button type="submit" class="btn-read btn-sm">Gửi</button>
      </form>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    const messagesEl = document.getElementById("ai-chat-messages");
    const form = document.getElementById("ai-chat-form");
    const input = document.getElementById("ai-chat-input");

    fab.addEventListener("click", () => {
      panel.classList.toggle("is-open");
      if (panel.classList.contains("is-open")) input.focus();
    });
    panel.querySelector(".ai-chat-close").addEventListener("click", () => {
      panel.classList.remove("is-open");
    });

    function appendMessage(html, role) {
      const div = document.createElement("div");
      div.className = `ai-msg ${role}`;
      div.innerHTML = html;
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      input.value = "";
      appendMessage(escapeHtml(q), "user");

      const qLower = q.toLowerCase();
      const localMatches = getAllLocalArticles().filter((a) =>
        `${a.title} ${a.author} ${a.doi} ${a.keywords || ""} ${a.abstract}`.toLowerCase().includes(qLower)
      );

      if (localMatches.length > 0) {
        const links = localMatches
          .slice(0, 3)
          .map(
            (a) =>
              `<div class="mt-1">• <a href="./article.html?id=${encodeURIComponent(a.id)}"><strong>${escapeHtml(a.title)}</strong></a></div>`
          )
          .join("");
        appendMessage(`Tìm thấy <strong>${localMatches.length}</strong> bài trên V-Scholar:${links}`, "bot");
        return;
      }

      appendMessage(`Đang tìm trên CrossRef API cho "<em>${escapeHtml(q)}</em>"…`, "bot");
      try {
        const { items } = await searchCrossRef({ query: q, rows: 3 });
        if (items.length === 0) {
          appendMessage("Chưa có kết quả phù hợp. Bạn thử từ khóa tiếng Anh chuyên ngành nhé!", "bot");
          return;
        }
        const apiLinks = items
          .slice(0, 3)
          .map((it) => {
            const title = Array.isArray(it.title) ? it.title[0] : it.title || "Untitled";
            return `<div class="mt-1">• <a href="./article.html?doi=${encodeURIComponent(it.DOI)}"><strong>${escapeHtml(title)}</strong></a></div>`;
          })
          .join("");
        appendMessage(`Gợi ý từ CrossRef API:${apiLinks}`, "bot");
      } catch {
        appendMessage("Không thể kết nối CrossRef API lúc này.", "bot");
      }
    });
  }

  window.VScholar = {
    STORAGE_KEYS,
    escapeHtml,
    safeHttpUrl,
    getFieldById,
    getUserPosts,
    saveUserPosts,
    getAllLocalArticles,
    getFavorites,
    isFavorite,
    toggleFavorite,
    getUsers,
    getCurrentUser,
    setCurrentUser,
    buildApaCitation,
    searchCrossRef,
    fetchCrossRefByDoi
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderAuthNavbar();
    initAcademicChatbot();
  });
})();
