document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const errorMessage = document.getElementById('error-message');

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value;

      try {
        const res = await fetch('http://localhost:3000/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });

        const data = await res.json();

        if (res.ok) {
          errorMessage.style.color = 'green';
          errorMessage.textContent = 'Login successful!';
          window.location.href = "index.html";
          // Optionally redirect or store session info here
        } else {
          errorMessage.style.color = 'red';
          errorMessage.textContent = data.message || 'Login failed.';
        }
      } catch (err) {
        errorMessage.style.color = 'red';
        errorMessage.textContent = 'Error connecting to server.';
        console.error(err);
      }
    });
  } else {
    console.error('Login form not found in DOM');
  }
});
