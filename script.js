// Registration validation
document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = registerForm.name.value.trim();
      const email = registerForm.email.value.trim();
      const mobile = registerForm.mobile.value.trim();
      const password = registerForm.password.value;
      const confirmPassword = registerForm.confirmPassword.value;

      // Name validation: only alphabets and spaces
      if (!/^[A-Za-z\s]+$/.test(name)) {
        alert("Full name must contain only letters and spaces (no numbers allowed).");
        return;
      }

      // Email validation
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        alert("Invalid email format.");
        return;
      }

      // Mobile validation: exactly 10 digits, no letters
      if (!/^\d{10}$/.test(mobile)) {
        alert("Mobile number must be exactly 10 digits and contain no letters.");
        return;
      }

      // Password validation
      if (password.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
      }

      // Confirm password validation
      if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
      }

      alert("Registration successful!");
    });
  }

  // Login validation
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = loginForm.email.value.trim();
      const password = loginForm.password.value;

      if (!email || !password) {
        alert("All fields are required.");
        return;
      }
      alert("Login successful!");
    });
  }
});
// script.js
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent default form submission

    // You can add validation or authentication logic here
    const email = loginForm.email.value;
    const password = loginForm.password.value;

    // For now, just redirect after "successful" login
    if (email && password) {
      window.location.href = "index.html";
    } else {
      alert("Please enter valid credentials.");
    }
  });
});
