const API_URL = "https://m07-authentication-backend.onrender.com/api/auth";

let authToken = null;

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

// Register a new user
registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("registerUsername").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    const message = document.getElementById("registerMessage");

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                email,
                password
            })
        });

        const data = await response.json();

        message.textContent = data.message;
        message.className = response.ok ? "success" : "error";

        if (response.ok) {
            registerForm.reset();
        }

    } catch (error) {
        message.textContent = "Unable to connect to the server.";
        message.className = "error";
    }
});

// Log in an existing user
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    authToken = null;

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const message = document.getElementById("loginMessage");

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (response.ok) {
            authToken = data.token;

            message.textContent = `Welcome, ${data.username}!`;
            message.className = "success";

            loginForm.reset();
        } else {
            message.textContent = data.message;
            message.className = "error";
        }

    } catch (error) {
        message.textContent = "Unable to connect to the server.";
        message.className = "error";
    }
});