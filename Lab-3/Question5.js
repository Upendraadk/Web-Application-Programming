const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");
const statusText = document.getElementById("status");

toggleBtn.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleBtn.textContent = "Hide";
        statusText.textContent = "Password is Visible";
    } else {
        passwordInput.type = "password";
        toggleBtn.textContent = "Show";
        statusText.textContent = "Password is Hidden";
    }
});