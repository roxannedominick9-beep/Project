/* ==========================================================================
   LOGIN MODULE (scripts/login.js)
   Xử lý đăng nhập tài khoản qua LocalStorage (vscholar_users & vscholar_current_user)
   ========================================================================== */

(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const { escapeHtml, getUsers, getCurrentUser, setCurrentUser } = window.VScholar;
    const form = document.getElementById("login-form");
    const feedback = document.getElementById("login-feedback");
    const params = new URLSearchParams(window.location.search);
    const redirectParam = params.get("redirect");
    const safeRedirect =
      redirectParam && /^\.\/[a-zA-Z0-9_.-]+\.html(\?.*)?$/.test(redirectParam)
        ? redirectParam
        : "./index.html";

    // Nếu đã đăng nhập sẵn -> hiển thị thông báo ngắn gọn
    const activeUser = getCurrentUser();
    if (activeUser && form) {
      form.innerHTML = `
        <div class="alert alert-info py-2 small">
          Bạn đang đăng nhập với tên <strong>${escapeHtml(activeUser.name)}</strong>.
        </div>
        <a href="${escapeHtml(safeRedirect)}" class="btn-submit d-block text-center text-white">Tiếp tục</a>
      `;
      return;
    }

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim().toLowerCase();
      const password = document.getElementById("login-password").value;

      const user = getUsers().find((u) => u.email === email && u.password === password);
      if (!user) {
        feedback.innerHTML = `<div class="alert alert-danger py-2 small">Email hoặc mật khẩu chưa đúng.</div>`;
        return;
      }

      setCurrentUser({ name: user.name, email: user.email });
      window.location.href = safeRedirect;
    });
  });
})();
