const API_URL = "http://localhost:5000/api/auth";

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const formTitle = document.getElementById("formTitle");
const toggleLink = document.getElementById("toggleLink");
const toggleText = document.getElementById("toggleText");

let isLoginMode = true;

// Toggle between login and register
toggleLink.addEventListener("click", (e) => {
  e.preventDefault();
  isLoginMode = !isLoginMode;

  if (isLoginMode) {
    loginForm.style.display = "block";
    registerForm.style.display = "none";
    formTitle.textContent = "Login";
    toggleText.innerHTML = "Don't have an account? <a href=\"#\" id=\"toggleLink\">Register</a>";
  } else {
    loginForm.style.display = "none";
    registerForm.style.display = "block";
    formTitle.textContent = "Register";
    toggleText.innerHTML = "Already have an account? <a href=\"#\" id=\"toggleLink\">Login</a>";
  }

  // Re-attach event listener to new toggle link
  document.getElementById("toggleLink").addEventListener("click", arguments.callee);
});

// Handle LOGIN submission
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = loginForm.querySelector('input[type="email"]').value.trim();
  const password = loginForm.querySelector('input[type="password"]').value.trim();

  if (!email || !password) {
    alert("Please fill in all fields");
    return;
  }

  try {
    const submitBtn = loginForm.querySelector(".login-btn");
    submitBtn.disabled = true;
    submitBtn.textContent = "Loading...";

    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("token", data.token);
      alert("Login successful!");
      loginForm.reset();
    } else {
      alert(data.message || "Login failed");
    }

    submitBtn.disabled = false;
    submitBtn.textContent = "Login";
  } catch (error) {
    console.error("Error:", error);
    alert("An error occurred. Please try again.");
  }
});

// Handle REGISTER submission
registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = registerForm.querySelector('input[type="email"]').value.trim();
  const password = registerForm.querySelectorAll('input[type="password"]')[0].value.trim();
  const confirmPassword = registerForm.querySelectorAll('input[type="password"]')[1].value.trim();

  if (!email || !password || !confirmPassword) {
    alert("Please fill in all fields");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  try {
    const submitBtn = registerForm.querySelector(".login-btn");
    submitBtn.disabled = true;
    submitBtn.textContent = "Loading...";

    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Registration successful! Please login.");
      registerForm.reset();
      // Switch to login form
      isLoginMode = true;
      loginForm.style.display = "block";
      registerForm.style.display = "none";
      formTitle.textContent = "Login";
      toggleText.innerHTML = "Don't have an account? <a href=\"#\" id=\"toggleLink\">Register</a>";
      document.getElementById("toggleLink").addEventListener("click", toggleLink.onclick);
    } else {
      alert(data.message || "Registration failed");
    }

    submitBtn.disabled = false;
    submitBtn.textContent = "Register";
  } catch (error) {
    console.error("Error:", error);
    alert("An error occurred. Please try again.");
  }
});
