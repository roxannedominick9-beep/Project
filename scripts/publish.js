/* ==========================================================================
   PUBLISH MODULE (scripts/publish.js)
   CRUD Thêm / Xem / Sửa / Xóa bài nghiên cứu mới vào LocalStorage (vscholar_posts)
   ========================================================================== */

(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const {
      escapeHtml,
      getFieldById,
      getUserPosts,
      saveUserPosts,
      getCurrentUser
    } = window.VScholar;

    const form = document.getElementById("publish-form");
    const editIdInput = document.getElementById("publish-edit-id");
    const fieldSelect = document.getElementById("publish-field");
    const titleInput = document.getElementById("publish-title");
    const authorInput = document.getElementById("publish-author");
    const doiInput = document.getElementById("publish-doi");
    const abstractInput = document.getElementById("publish-abstract");
    const contentInput = document.getElementById("publish-content");
    const refsInput = document.getElementById("publish-refs");
    const submitBtn = document.getElementById("publish-submit-btn");
    const cancelEditBtn = document.getElementById("publish-cancel-btn");
    const feedbackEl = document.getElementById("publish-feedback");
    const listEl = document.getElementById("publish-my-list");

    // Đổ 7 lĩnh vực vào select
    if (fieldSelect) {
      fieldSelect.innerHTML = window.VSCHOLAR_FIELDS.map(
        (f) => `<option value="${escapeHtml(f.id)}">${escapeHtml(f.name)}</option>`
      ).join("");
    }

    // Gợi ý tên tác giả nếu đã đăng nhập
    const currentUser = getCurrentUser();
    if (currentUser && authorInput && !authorInput.value) {
      authorInput.value = currentUser.name;
    }

    // Render danh sách bài đã đăng từ LocalStorage
    function renderMyPosts() {
      const posts = getUserPosts();
      if (!listEl) return;

      if (posts.length === 0) {
        listEl.innerHTML = `<div class="empty-state">Bạn chưa đăng bài viết nào. Hãy điền biểu mẫu phía trên để đăng bài đầu tiên!</div>`;
        return;
      }

      listEl.innerHTML = posts
        .map((p) => {
          const fieldInfo = getFieldById(p.field);
          return `
            <article class="paper-card">
              <div class="paper-meta">
                <span class="tag-category">${escapeHtml(fieldInfo ? fieldInfo.name : p.field)}</span>
                <span class="doi-text">DOI: ${escapeHtml(p.doi)}</span>
              </div>
              <h3 class="paper-title">
                <a href="./article.html?id=${encodeURIComponent(p.id)}">${escapeHtml(p.title)}</a>
              </h3>
              <div class="paper-authors">${escapeHtml(p.author)} · ${escapeHtml(p.year)}</div>
              <div class="paper-actions">
                <div class="d-flex gap-2 flex-wrap">
                  <a href="./article.html?id=${encodeURIComponent(p.id)}" class="btn-read">Xem Bài</a>
                  <button type="button" class="btn-cite btn-edit-post" data-id="${escapeHtml(p.id)}">Sửa</button>
                  <button type="button" class="btn-cite text-danger btn-delete-post" data-id="${escapeHtml(p.id)}">Xóa</button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      // Sửa bài viết (nạp lại lên form)
      listEl.querySelectorAll(".btn-edit-post").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = getUserPosts().find((p) => p.id === btn.dataset.id);
          if (!target) return;
          editIdInput.value = target.id;
          fieldSelect.value = target.field;
          titleInput.value = target.title;
          authorInput.value = target.author;
          doiInput.value = target.doi;
          abstractInput.value = target.abstract;
          contentInput.value = (target.content || []).join("\n\n");
          refsInput.value = (target.references || []).join("\n");
          submitBtn.textContent = "Cập Nhật Bài Viết";
          cancelEditBtn.classList.remove("d-none");
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      // Xóa bài viết khỏi LocalStorage
      listEl.querySelectorAll(".btn-delete-post").forEach((btn) => {
        btn.addEventListener("click", () => {
          const next = getUserPosts().filter((p) => p.id !== btn.dataset.id);
          saveUserPosts(next);
          renderMyPosts();
        });
      });
    }

    function resetFormMode() {
      form.reset();
      editIdInput.value = "";
      submitBtn.textContent = "Đăng Bài Nghiên Cứu";
      cancelEditBtn.classList.add("d-none");
      if (currentUser && authorInput) authorInput.value = currentUser.name;
    }

    cancelEditBtn?.addEventListener("click", resetFormMode);

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const editId = editIdInput.value.trim();
      const posts = getUserPosts();
      const paragraphs = contentInput.value
        .split(/\n+/)
        .map((s) => s.trim())
        .filter(Boolean);
      const refs = refsInput.value
        .split(/\n+/)
        .map((s) => s.trim())
        .filter(Boolean);

      const payload = {
        id: editId || `post-${Date.now()}`,
        isUserPost: true,
        field: fieldSelect.value,
        title: titleInput.value.trim(),
        author: authorInput.value.trim(),
        doi: doiInput.value.trim() || `10.1016/vjssr.2026.${Math.floor(100 + Math.random() * 899)}`,
        year: new Date().getFullYear(),
        readTime: "5 phút đọc",
        citations: 0,
        abstract: abstractInput.value.trim(),
        content: paragraphs.length ? paragraphs : [abstractInput.value.trim()],
        references: refs
      };

      if (editId) {
        const idx = posts.findIndex((p) => p.id === editId);
        if (idx >= 0) posts[idx] = payload;
        feedbackEl.innerHTML = `<div class="alert alert-success py-2">Đã cập nhật bài viết thành công!</div>`;
      } else {
        posts.unshift(payload);
        feedbackEl.innerHTML = `<div class="alert alert-success py-2">Đã đăng bài viết vào LocalStorage! Xem ngay tại <a href="./explore.html">Thư viện</a>.</div>`;
      }

      saveUserPosts(posts);
      resetFormMode();
      renderMyPosts();
    });

    renderMyPosts();
  });
})();
