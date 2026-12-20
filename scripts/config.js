/* ==========================================================================
   V-SCHOLAR CONFIG & SHARED UTILITIES (scripts/config.js)
   - Danh sách 7 lĩnh vực chuẩn kèm ảnh minh họa ./assets/...
   - Quản lý Auth Navbar, LocalStorage (Posts, Favorites, Comments, Users)
   - CrossRef Public API helper (fetch + async/await)
   - Chatbot AI hỗ trợ tra cứu học thuật
   ========================================================================== */

(() => {
  "use strict";

  // Cấu hình khóa lưu trữ trong LocalStorage
  const STORAGE_KEYS = {
    POSTS: "vscholar_posts",
    FAVORITES: "vscholar_favorites",
    USERS: "vscholar_users",
    CURRENT_USER: "vscholar_current_user",
    COMMENTS_PREFIX: "vscholar_comments_"
  };

  // Danh sách 7 lĩnh vực nghiên cứu chuẩn của V-Scholar
  window.VSCHOLAR_FIELDS = [
    {
      id: "vat-ly",
      num: "01",
      name: "Vật Lý & Vũ Trụ",
      desc: "Sóng hấp dẫn, lỗ đen siêu khối lượng, plasma & bão địa từ.",
      image: "./assets/physics.svg",
      crossrefQuery: "gravitational waves black hole plasma"
    },
    {
      id: "y-sinh",
      num: "02",
      name: "Y Sinh & Y Dược",
      desc: "Cơ sinh học mô xương, tim mạch học & sinh thiết lỏng.",
      image: "./assets/biomed.svg",
      crossrefQuery: "bone remodeling osteocyte biomechanics"
    },
    {
      id: "ai-cntt",
      num: "03",
      name: "AI & CNTT",
      desc: "Transformer 3D y khoa, mô hình ngôn ngữ lớn & RAG.",
      image: "./assets/ai.svg",
      crossrefQuery: "transformer medical imaging deep learning"
    },
    {
      id: "vat-lieu",
      num: "04",
      name: "Vật Liệu Tiên Tiến & Nano",
      desc: "Graphene, MXene 3D, MOF-74 & điện cực siêu tụ điện.",
      image: "./assets/materials.svg",
      crossrefQuery: "graphene MXene supercapacitor electrode"
    },
    {
      id: "biotech",
      num: "05",
      name: "Công Nghệ Sinh Học",
      desc: "Chỉnh sửa gen CRISPR-Cas12a & metagenomics vi sinh.",
      image: "./assets/biotech.svg",
      crossrefQuery: "CRISPR Cas12a gene editing"
    },
    {
      id: "nang-luong",
      num: "06",
      name: "Môi Trường & Năng Lượng",
      desc: "Pin mặt trời Perovskite 2D & điện phân hydro xanh.",
      image: "./assets/energy.svg",
      crossrefQuery: "perovskite solar cell green hydrogen"
    },
    {
      id: "kinh-te",
      num: "07",
      name: "Kinh Tế Số & Dữ Liệu",
      desc: "Tài chính xanh, tín chỉ Carbon & chấm điểm tín dụng số.",
      image: "./assets/economics.svg",
      crossrefQuery: "carbon credit green finance fintech"
    }
  ];

  // Hàm chống XSS khi chèn văn bản vào HTML
  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Kiểm tra an toàn URL trước khi gắn vào href
  function safeHttpUrl(url) {
    if (!url || typeof url !== "string") return "";
    try {
      const parsed = new URL(url);
      return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "";
    } catch {
      return "";
    }
  }

  // Tìm thông tin lĩnh vực theo id
  function getFieldById(fieldId) {
    return window.VSCHOLAR_FIELDS.find((f) => f.id === fieldId) || null;
  }

  // Lấy danh sách bài tự đăng trong localStorage (vscholar_posts)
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

  // Gộp dữ liệu mẫu từ articles-data.js và bài người dùng tự đăng từ localStorage
  function getAllLocalArticles() {
    const userPosts = getUserPosts();
    const samplePosts = window.VSCHOLAR_ARTICLES_DATA || [];
    return [...userPosts, ...samplePosts];
  }

  // Quản lý danh sách ID bài báo yêu thích (vscholar_favorites)
  function getFavorites() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVORITES) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function isFavorite(articleId) {
    return getFavorites().includes(articleId);
  }

  function toggleFavorite(articleId) {
    const favs = getFavorites();
    const idx = favs.indexOf(articleId);
    if (idx >= 0) {
      favs.splice(idx, 1);
    } else {
      favs.unshift(articleId);
    }
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favs));
    return idx < 0;
  }

  // Quản lý tài khoản đăng nhập (LocalStorage)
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

  // Tạo chuỗi trích dẫn chuẩn APA 7th cho một bài báo
  function buildApaCitation(article) {
    const doiPart = article.doi ? ` https://doi.org/${article.doi}` : "";
    return `${article.author} (${article.year}). ${article.title}. Vietnam Journal of Science & Scholarly Research (V-Scholar).${doiPart}`;
  }

  // Gọi CrossRef Public API bằng fetch + async/await
  async function searchCrossRef({ query = "", rows = 6, sort = "is-referenced-by-count" } = {}) {
    const params = new URLSearchParams({
      query: query.trim() || "artificial intelligence medicine",
      rows: String(rows),
      filter: "type:journal-article",
      select: "DOI,title,author,abstract,container-title,is-referenced-by-count,published,created,URL",
      mailto: "vscholar.mindx@example.com"
    });
    if (sort && sort !== "relevance") {
      params.set("sort", sort);
      params.set("order", "desc");
    }
    const res = await fetch(`https://api.crossref.org/works?${params.toString()}`);
    if (!res.ok) throw new Error(`CrossRef API lỗi HTTP ${res.status}`);
    const json = await res.json();
    return json.message?.items || [];
  }

  async function fetchCrossRefByDoi(doi) {
    const res = await fetch(
      `https://api.crossref.org/works/${encodeURIComponent(doi)}?mailto=vscholar.mindx@example.com`
    );
    if (!res.ok) throw new Error(`Không tìm thấy DOI trên CrossRef (HTTP ${res.status})`);
    const json = await res.json();
    return json.message;
  }

  // Cập nhật thanh điều hướng (hiển thị tên người dùng + Đăng Xuất nếu đã đăng nhập)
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

      const wrap = document.createElement("span");
      wrap.className = "nav-user-wrap";
      wrap.innerHTML = `
        <a href="./publish.html" class="nav-user-name" title="Quản lý bài viết của tôi">${escapeHtml(user.name)}</a>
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

  // Khởi tạo Chatbot AI hỗ trợ tra cứu học thuật (tìm trong kho bài + gọi CrossRef API)
  function initAcademicChatbot() {
    if (document.getElementById("ai-chat-fab")) return;

    const fab = document.createElement("button");
    fab.type = "button";
    fab.id = "ai-chat-fab";
    fab.className = "ai-chat-fab";
    fab.textContent = "Trợ lý Học thuật";

    const panel = document.createElement("aside");
    panel.id = "ai-chat-panel";
    panel.className = "ai-chat-panel";
    panel.setAttribute("aria-label", "Chatbot AI hỗ trợ tra cứu học thuật");
    panel.innerHTML = `
      <div class="ai-chat-head">
        <span>Trợ Lý Tra Cứu V-Scholar</span>
        <button type="button" class="ai-chat-close" aria-label="Đóng">×</button>
      </div>
      <div class="ai-chat-messages" id="ai-chat-messages">
        <div class="ai-msg bot">
          Xin chào! Hãy nhập <strong>từ khóa, mã DOI, tên tác giả</strong> hoặc tên lĩnh vực (VD: <em>CRISPR, graphene, 10.1016</em>) để mình tìm bài báo phù hợp cho bạn.
        </div>
      </div>
      <form class="ai-chat-form" id="ai-chat-form">
        <input type="text" id="ai-chat-input" class="form-control form-control-sm" placeholder="Nhập câu hỏi hoặc từ khóa..." required />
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
      // Kiểm tra trong danh sách bài báo nội bộ trước
      const localMatches = getAllLocalArticles().filter((a) =>
        `${a.title} ${a.author} ${a.doi} ${a.keywords || ""} ${a.abstract}`.toLowerCase().includes(qLower)
      );

      if (localMatches.length > 0) {
        const links = localMatches
          .slice(0, 3)
          .map(
            (a) =>
              `<div class="mt-1">• <a href="./article.html?id=${encodeURIComponent(a.id)}"><strong>${escapeHtml(a.title)}</strong></a> <small>(${escapeHtml(a.doi)})</small></div>`
          )
          .join("");
        appendMessage(`Mình tìm thấy <strong>${localMatches.length}</strong> bài báo trên V-Scholar:${links}`, "bot");
        return;
      }

      // Nếu không có ở kho nội bộ, gợi ý tra cứu nhanh qua CrossRef API
      appendMessage(`Đang tra cứu thêm trên CrossRef API cho "<em>${escapeHtml(q)}</em>"…`, "bot");
      try {
        const items = await searchCrossRef({ query: q, rows: 3, sort: "relevance" });
        if (items.length === 0) {
          appendMessage("Chưa tìm thấy bài phù hợp. Bạn thử dùng từ khóa tiếng Anh chuyên ngành xem sao nhé!", "bot");
          return;
        }
        const apiLinks = items
          .map((it) => {
            const title = Array.isArray(it.title) ? it.title[0] : it.title || "Untitled";
            return `<div class="mt-1">• <a href="./article.html?doi=${encodeURIComponent(it.DOI)}"><strong>${escapeHtml(title)}</strong></a></div>`;
          })
          .join("");
        appendMessage(`Kết quả quốc tế từ CrossRef API:${apiLinks}`, "bot");
      } catch {
        appendMessage("Không kết nối được CrossRef API lúc này. Bạn có thể vào trang Khám phá thư viện để lọc bài nội bộ.", "bot");
      }
    });
  }

  // Xuất các hàm dùng chung ra đối tượng toàn cục VScholar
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
