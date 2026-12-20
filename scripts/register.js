/* ==========================================================================
   REGISTER MODULE (scripts/register.js)
   Xử lý đăng ký tài khoản mới và lưu vào localStorage (users & currentUser)
   ========================================================================== */

(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const { STORAGE_KEYS, getUsers, setCurrentUser } = window.VScholar;
    const form = document.getElementById("register-form");
    const feedback = document.getElementById("register-feedback");

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("reg-username").value.trim().toLowerCase();
      const name = document.getElementById("reg-name").value.trim();
      const email = document.getElementById("reg-email").value.trim().toLowerCase();
      const password = document.getElementById("reg-password").value;

      const users = getUsers();
      if (users.some((u) => u.username?.toLowerCase() === username || u.email?.toLowerCase() === email)) {
        feedback.innerHTML = `<div class="alert alert-danger py-2 small">Tên đăng nhập hoặc Email đã được đăng ký trước đó.</div>`;
        return;
      }

      users.push({ username, name, email, password });
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
      setCurrentUser({ username, name, email });
      window.location.href = "./index.html";
    });
  });
})();
