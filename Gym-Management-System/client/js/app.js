// client/js/app.js
// Lightweight frontend script for demo login behavior.

const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');

if (loginForm) {
  loginForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!username || !password) {
      loginMessage.innerHTML = '<div class="alert alert-danger">Please enter both username and password.</div>';
      return;
    }

    loginMessage.innerHTML = '<div class="alert alert-success">Demo login successful. Redirecting to dashboard...</div>';

    setTimeout(() => {
      window.location.href = './dashboard.html';
    }, 800);
  });
}
