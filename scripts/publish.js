/* ==========================================================================
   PUBLISH MODULE (scripts/publish.js)
   - Kiểm tra đăng nhập (currentUser)
   - CRUD bài báo của người dùng vào localStorage (vscholar_posts):
     [{ id, doi, title, author, field, year, abstract, content, createdBy }]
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

    const currentUser = getCurrentUser();
    const mainContainer = document.getElementById("main-content");

    // Kiểm tra đăng nhập trước khi cho phép đăng bài
    if (!currentUser) {
      if (mainContainer) {
        mainContainer.innerHTML = `
          <section class="article-sheet text-center py-5">
            <h1>Yêu Cầu Đăng Nhập</h1>
            <p class="text-muted mb-3">Bạn cần đăng nhập để đăng tải và quản lý bài nghiên cứu của bản thân.</p>
            <a href="./login.html?redirect=./publish.html" class="btn-read">Đăng Nhập Ngay</a>
          </section>
        `;
      }
      return;
    }

    const username = currentUser.username || currentUser.email;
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

    if (fieldSelect) {
      fieldSelect.innerHTML = window.VSCHOLAR_FIELDS.map(
        (f) => `<option value="${escapeHtml(f.id)}">${escapeHtml(f.name)}</option>`
      ).join("");
    }

    if (authorInput && !authorInput.value) {
      authorInput.value = currentUser.name || username;
    }

    // Hiển thị danh sách bài đã đăng của chính user đang đăng nhập (createdBy)
    function renderMyPosts() {
      const myPosts = getUserPosts().filter((p) => !p.createdBy || p.createdBy === username);
      if (!listEl) return;

      if (myPosts.length === 0) {
        listEl.innerHTML = `<div class="empty-state">Bạn chưa đăng bài viết nào. Hãy điền biểu mẫu phía trên để đăng bài mới!</div>`;
        return;
      }

      listEl.innerHTML = myPosts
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
              <div class="paper-authors">${escapeHtml(p.author)} · Năm ${escapeHtml(p.year)}</div>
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
          contentInput.value = Array.isArray(target.content) ? target.content.join("\n\n") : String(target.content || "");
          refsInput.value = (target.references || []).join("\n");
          submitBtn.textContent = "Cập Nhật Bài Viết";
          cancelEditBtn.classList.remove("d-none");
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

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
      if (authorInput) authorInput.value = currentUser.name || username;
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
        doi: doiInput.value.trim() || `10.1016/vjssr.2026.${Math.floor(100 + Math.random() * 899)}`,
        title: titleInput.value.trim(),
        author: authorInput.value.trim(),
        field: fieldSelect.value,
        year: new Date().getFullYear(),
        abstract: abstractInput.value.trim(),
        content: paragraphs.length ? paragraphs : [abstractInput.value.trim()],
        references: refs,
        createdBy: username
      };

      if (editId) {
        const idx = posts.findIndex((p) => p.id === editId);
        if (idx >= 0) posts[idx] = payload;
        feedbackEl.innerHTML = `<div class="alert alert-success py-2 small">Đã cập nhật bài viết thành công!</div>`;
      } else {
        posts.unshift(payload);
        feedbackEl.innerHTML = `<div class="alert alert-success py-2 small">Đăng bài thành công! <a href="./article.html?id=${encodeURIComponent(payload.id)}"><strong>Xem bài vừa đăng →</strong></a></div>`;
      }

      saveUserPosts(posts);
      resetFormMode();
      renderMyPosts();
    });

    renderMyPosts();
  });
})();
