# Tài Liệu Kỹ Thuật & Giải Thích Cách Vận Hành Code — V-Scholar

Tài liệu này giải thích chi tiết cấu trúc tệp, mô hình dữ liệu `localStorage`, cách gọi CrossRef API và luồng xử lý JavaScript của từng tính năng trong dự án **V-Scholar**.

---

## 1. Kiến trúc thư mục & Thứ tự nạp script

Mỗi trang HTML đều nạp thư viện và script theo thứ tự chuẩn để đảm bảo dữ liệu và các hàm dùng chung sẵn sàng trước khi code của từng trang chạy:

1. Bootstrap 5.3 CSS & JS (CDN)
2. [`styles/main.css`](./styles/main.css) (và [`styles/auth.css`](./styles/auth.css) trên trang đăng nhập/đăng ký)
3. [`scripts/articles-data.js`](./scripts/articles-data.js) — nạp mảng 14 bài nghiên cứu mẫu vào `window.VSCHOLAR_ARTICLES_DATA`
4. [`scripts/config.js`](./scripts/config.js) — khởi tạo 7 lĩnh vực (`window.VSCHOLAR_FIELDS`), bộ hàm dùng chung (`window.VScholar`), thanh điều hướng Auth và Chatbot AI
5. Module JS riêng của từng trang: [`home.js`](./scripts/home.js), [`explore.js`](./scripts/explore.js), [`article.js`](./scripts/article.js), [`publish.js`](./scripts/publish.js), [`login.js`](./scripts/login.js), [`register.js`](./scripts/register.js)

---

## 2. Cấu trúc các khóa `localStorage`

Toàn bộ dữ liệu động được quản lý trong [`scripts/config.js`](./scripts/config.js#L14-L20) thông qua `STORAGE_KEYS`:

| Khóa `localStorage` | Kiểu dữ liệu | Mục đích |
| :--- | :--- | :--- |
| `users` | `Array<{ username, name, email, password }>` | Lưu danh sách tài khoản đã đăng ký. |
| `currentUser` | `{ username, name, email } \| null` | Lưu phiên đăng nhập hiện tại. |
| `vscholar_posts` | `Array<{ id, doi, title, author, field, year, abstract, content, references, createdBy }>` | Lưu danh sách bài nghiên cứu do người dùng tự đăng (CRUD). |
| `vscholar_favorites_${username}` | `Array<string>` | Lưu danh sách ID bài yêu thích riêng cho từng tài khoản (mặc định `guest` nếu chưa đăng nhập). |
| `vscholar_comments_${articleId}` | `Array<{ username, content, createdAt }>` | Lưu bình luận trao đổi học thuật riêng cho từng bài báo. |

> **Lưu ý về dữ liệu kết hợp:** Hàm [`getAllLocalArticles()`](./scripts/config.js#L123-L125) trả về `[...getUserPosts(), ...(window.VSCHOLAR_ARTICLES_DATA || [])]` để bài người dùng mới đăng luôn xuất hiện ở đầu danh sách cùng 14 bài mẫu.

---

## 3. Cách vận hành từng tính năng

### 3.1. Trang chủ (`index.html` + `scripts/home.js`)
* **Render 7 thẻ chuyên ngành** ([`scripts/home.js`](./scripts/home.js#L22-L38)):
  * Duyệt mảng `window.VSCHOLAR_FIELDS` trong [`scripts/config.js`](./scripts/config.js#L23-L80).
  * Đếm số bài mẫu/tự đăng thuộc từng lĩnh vực từ `getAllLocalArticles()`.
  * Tạo thẻ liên kết trỏ sang `./explore.html?field=<id>` kèm ảnh minh họa trong `./assets/*.svg`.
* **Tìm kiếm nhanh** ([`scripts/home.js`](./scripts/home.js#L41-L47)):
  * Lắng nghe sự kiện `submit` trên `#home-search-form` và chuyển hướng sang `./explore.html?q=<từ-khóa>`.
* **Hiển thị 4 công trình nổi bật** ([`scripts/home.js`](./scripts/home.js#L50-L73)):
  * Lấy 4 bài đầu tiên từ `getAllLocalArticles()`, kiểm tra trạng thái yêu thích bằng `isFavorite(a.id)` và render card trỏ về `./article.html?id=<id>`.
* **Tự động nạp 6 bài báo từ kho trực tuyến** ([`scripts/home.js`](./scripts/home.js#L76-L116)):
  * Gọi `await searchCrossRef({ query: "machine learning CRISPR perovskite quantum", rows: 6, offset: 0 })` và render danh sách bài quốc tế vào `#home-online-list` với liên kết `./article.html?doi=<DOI>`.

---

### 3.2. Khám phá thư viện & CrossRef API (`explore.html` + `scripts/explore.js`)
* **Đồng bộ trạng thái qua URL** ([`scripts/explore.js`](./scripts/explore.js#L20-L57)):
  * Đọc tham số `?q=`, `?field=`, `?fav=1` từ `URLSearchParams`.
  * Mỗi khi người dùng gõ tìm kiếm, đổi lĩnh vực hoặc bật nút **★ Yêu thích**, hàm `syncUrl()` dùng `window.history.replaceState` cập nhật URL mà không tải lại trang.
* **Tìm kiếm & lọc bài nội bộ** ([`scripts/explore.js`](./scripts/explore.js#L60-L111)):
  * `renderLocalResults()` lọc mảng `getAllLocalArticles()` theo 3 điều kiện đồng thời:
    1. Lĩnh vực (`a.field === state.field`)
    2. Danh sách yêu thích (`isFavorite(a.id)`)
    3. Chuỗi tìm kiếm khớp `title`, `author`, `doi`, `keywords` hoặc `abstract`
  * Nút `☆ Yêu thích` trên từng card gọi `toggleFavorite(id)` rồi render lại danh sách.
* **Tra cứu & Tải thêm bài báo từ CrossRef Public API** ([`scripts/config.js`](./scripts/config.js#L192-L217), [`scripts/explore.js`](./scripts/explore.js#L160-L207)):
  * Hàm `searchCrossRef({ query, rows, offset })` gọi:
    `https://api.crossref.org/works?query=${encodeURIComponent(q)}&rows=${rows}&offset=${offset}&filter=type:journal-article&select=...`
  * Kết quả được cache tạm trong `sessionStorage` theo key `cr_list_<url>` để giảm thời gian chờ khi quay lại trang.
  * Khi vừa mở `explore.html`, `loadCrossrefPapers({ append: false })` tự động tải 12 bài đầu tiên (`PAGE_SIZE = 12`).
  * Khi nhấn **`+ Tải thêm 12 bài báo`**, `loadCrossrefPapers({ append: true })` tăng `state.apiOffset += items.length` và nối thêm bài mới vào `state.apiItems` mà không làm mất danh sách đang xem.

---

### 3.3. Trang toàn văn, Copy APA, Yêu thích & Bình luận (`article.html` + `scripts/article.js`)
Trang `article.html` hỗ trợ 2 chế độ đọc tùy theo tham số URL:

1. **Đọc bài nội bộ (`?id=<articleId>`)** ([`scripts/article.js`](./scripts/article.js#L164-L230)):
   * Tìm bài viết trong `getAllLocalArticles()`.
   * Render tiêu đề, tác giả, năm xuất bản, tóm tắt, các đoạn nội dung toàn văn (`content`), bảng số liệu (`renderTableData(article.tableData)`) và danh sách tài liệu tham khảo (`references`).
2. **Đọc bài quốc tế từ CrossRef (`?doi=<DOI>`)** ([`scripts/article.js`](./scripts/article.js#L233-L290)):
   * Gọi `await fetchCrossRefByDoi(doiParam)` tại endpoint `https://api.crossref.org/works/${encodeURIComponent(doi)}`.
   * Làm sạch thẻ XML (như `<jats:p>`) trong `item.abstract` bằng biểu thức chính quy `.replace(/<[^>]+>/g, " ")` trước khi hiển thị.

**Các tính năng tương tác trên trang bài báo:**
* **Copy Citation (APA)** ([`scripts/config.js`](./scripts/config.js#L187-L189), [`scripts/article.js`](./scripts/article.js#L53-L70)):
  * Tạo chuỗi trích dẫn theo công thức:
    `${article.author} (${article.year}). ${article.title}. V-Scholar Journal. https://doi.org/${article.doi}`
  * Gọi `await navigator.clipboard.writeText(apaText)` và hiển thị thông báo `"Đã sao chép trích dẫn APA vào bộ nhớ tạm!"`.
* **Lưu bài yêu thích** ([`scripts/config.js`](./scripts/config.js#L154-L184), [`scripts/article.js`](./scripts/article.js#L72-L80)):
  * Gọi `toggleFavorite(key)` để thêm hoặc xóa ID bài (`article.id` hoặc `doi_${doi}`) trong `localStorage` tại khóa `vscholar_favorites_${username}`.
* **Bình luận học thuật riêng từng bài** ([`scripts/article.js`](./scripts/article.js#L83-L183)):
  * Đọc/ghi mảng `[{ username, content, createdAt }]` theo khóa `vscholar_comments_${articleKey}`.
  * Kiểm tra `getCurrentUser()`: nếu chưa đăng nhập sẽ hiển thị đường dẫn chuyển tới `./login.html?redirect=...`; nếu đã đăng nhập cho phép gửi bình luận, đồng thời hiển thị nút **Xóa** (`.btn-delete-comment`) trên các bình luận do chính tài khoản hiện tại viết để xóa khỏi `localStorage` và cập nhật lại giao diện.

---

### 3.4. Đăng tải & Quản lý bài viết CRUD (`publish.html` + `scripts/publish.js`)
* **Kiểm tra đăng nhập** ([`scripts/publish.js`](./scripts/publish.js#L20-L35)):
  * Ngay khi tải trang, kiểm tra `getCurrentUser()`. Nếu chưa đăng nhập (`null`), thay thế `#main-content` bằng thông báo yêu cầu đăng nhập và nút trỏ tới `./login.html?redirect=./publish.html`.
* **Thêm & Cập nhật bài viết (Create / Update)** ([`scripts/publish.js`](./scripts/publish.js#L134-L174)):
  * Lấy dữ liệu từ form (Lĩnh vực, Mã DOI, Tiêu đề, Tác giả, Tóm tắt, Nội dung, Tài liệu tham khảo), tách đoạn bằng `\n+`.
  * Gắn `createdBy: username` vào object bài viết.
  * Nếu `#publish-edit-id` rỗng → thêm mới vào đầu mảng `vscholar_posts` (`posts.unshift(payload)`). Nếu đang sửa → cập nhật đúng phần tử có `id === editId`.
* **Xem, Sửa & Xóa bài viết (Read / Update / Delete)** ([`scripts/publish.js`](./scripts/publish.js#L63-L122)):
  * Lọc danh sách `getUserPosts()` theo `createdBy === username`.
  * Nút **Xem Bài** mở `./article.html?id=<id>`; nút **Sửa** nạp lại dữ liệu bài viết lên form; nút **Xóa** lọc bỏ phần tử theo `id` và ghi lại vào `localStorage`.

---

### 3.5. Đăng ký, Đăng nhập & Thanh điều hướng (`register.html`, `login.html`, `config.js`)
* **Đăng ký** ([`scripts/register.js`](./scripts/register.js#L11-L31)):
  * Nhận `username`, `name`, `email`, `password`.
  * Kiểm tra trùng `username` hoặc `email` trong mảng `users` của `localStorage`.
  * Lưu người dùng mới vào `users`, tự động đặt `currentUser` và chuyển hướng về `./index.html`.
* **Đăng nhập** ([`scripts/login.js`](./scripts/login.js#L32-L54)):
  * Cho phép nhập `username` hoặc `email` cùng `password`, đối chiếu trong `users`.
  * Khi khớp, lưu `{ username, name, email }` vào `currentUser` và điều hướng về trang đích (`?redirect=...` hoặc `./index.html`).
* **Đồng bộ Navbar** ([`scripts/config.js`](./scripts/config.js#L229-L258)):
  * `renderAuthNavbar()` chạy trên mọi trang: nếu có `currentUser` thì ẩn 2 link `Đăng Nhập` / `Đăng Ký`, hiển thị tên người dùng (bấm vào mở `./publish.html`) và nút `Đăng Xuất`.

---

### 3.6. Chatbot AI hỗ trợ tra cứu học thuật (`scripts/config.js`)
* Hàm [`initAcademicChatbot()`](./scripts/config.js#L261-L356) tự động gắn nút nổi **`Trợ lý AI`** (`#ai-chat-fab`) và hộp thoại chat (`#ai-chat-panel`) vào cuối `<body>` trên tất cả các trang.
* Khi người dùng nhập từ khóa:
  1. **Tìm ưu tiên trong kho V-Scholar**: lọc `getAllLocalArticles()` theo `title`, `author`, `doi`, `keywords`, `abstract` và trả tối đa 3 link trực tiếp `./article.html?id=...`.
  2. **Tìm dự phòng trên CrossRef API**: nếu kho nội bộ không có kết quả khớp, tự động gọi `searchCrossRef({ query: q, rows: 3 })` và trả tối đa 3 link `./article.html?doi=...`.

---

## 4. Nguyên tắc bảo mật & an toàn DOM trong toàn dự án
* Mọi dữ liệu chuỗi lấy từ `localStorage` hoặc CrossRef API đều đi qua [`escapeHtml()`](./scripts/config.js#L83-L91) trước khi chèn vào DOM bằng `innerHTML` nhằm phòng tránh lỗi XSS.
* Các đường dẫn URL ngoài (từ trường `URL` của CrossRef hoặc tham số `redirect`) đều được kiểm tra bằng [`safeHttpUrl()`](./scripts/config.js#L94-L102) hoặc regex đường dẫn tương đối `./*.html` trước khi gán vào `href` hay `window.location.href`.
