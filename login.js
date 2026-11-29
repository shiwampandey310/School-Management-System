
// ===================================
// SCHOOLPRO ADMIN LOGIN
// ===================================

// Demo credentials
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "Admin@123";

// Login form
const loginForm = document.getElementById("loginForm");

// Password show/hide
document.getElementById("togglePassword")
    .addEventListener("click", function() {

        const password = document.getElementById("password");

        if (password.type === "password") {
            password.type = "text";
            this.innerText = "Hide";
        } else {
            password.type = "password";
            this.innerText = "Show";
        }
    });

// Login validation
loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username")
        .value.trim();

    const password = document.getElementById("password")
        .value;

    const error = document.getElementById("errorMessage");

    error.innerText = "";

    if (!username || !password) {
        error.innerText = "Please enter username and password.";
        return;
    }

    if (
        username === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
    ) {

        // Create login session
        sessionStorage.setItem("adminLoggedIn", "true");

        // Redirect to dashboard
        window.location.href = "index.html";

    } else {

        error.innerText =
            "Invalid username or password. Please try again.";

    }

});

// Redirect already logged-in admin
if (sessionStorage.getItem("adminLoggedIn") === "true") {
    window.location.replace("index.html");
}
