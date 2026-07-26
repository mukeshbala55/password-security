const passwordInput = document.getElementById("password");
const bar = document.getElementById("bar");
const text = document.getElementById("strength-text");
const suggestions = document.getElementById("suggestions");

// Dummy stored passwords (simulate database)
let oldPasswords = ["Password123", "admin@123", "welcome123"];

passwordInput.addEventListener("input", checkStrength);

function checkStrength() {
    let password = passwordInput.value;
    let score = 0;
    let tips = [];

    if (password.length >= 8) score++;
    else tips.push("Use at least 8 characters");

    if (/[A-Z]/.test(password)) score++;
    else tips.push("Add uppercase letters");

    if (/[0-9]/.test(password)) score++;
    else tips.push("Include numbers");

    if (/[^A-Za-z0-9]/.test(password)) score++;
    else tips.push("Add special symbols");

    // Uniqueness check
    if (oldPasswords.includes(password)) {
        tips.push("Avoid reusing old passwords");
        score = 0;
    }

    updateUI(score, tips);
}

function updateUI(score, tips) {
    let width = (score / 4) * 100;
    bar.style.width = width + "%";

    if (score === 0) {
        bar.style.background = "red";
        text.innerText = "Weak Password ❌";
    } else if (score === 2) {
        bar.style.background = "orange";
        text.innerText = "Medium Password ⚠️";
    } else if (score >= 3) {
        bar.style.background = "lime";
        text.innerText = "Strong Password ✅";
    }

    suggestions.innerHTML = tips.join("<br>");
}

// Generate strong password
function generatePassword() {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let password = "";

    for (let i = 0; i < 12; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    passwordInput.value = password;
    checkStrength();
}