// Character sets
const sets = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%&*_-+="
};

const lengthEl = document.getElementById("length");
const outputEl = document.getElementById("passwordOutput");
const strengthEl = document.getElementById("strength");
const savedListEl = document.getElementById("savedList");

// Generate Password
function generatePassword() {
    let chars = "";

    if (uppercase.checked) chars += sets.uppercase;
    if (lowercase.checked) chars += sets.lowercase;
    if (numbers.checked) chars += sets.numbers;
    if (symbols.checked) chars += sets.symbols;

    if (!chars) {
        outputEl.value = "Select at least 1 option!";
        return;
    }

    let password = "";
    for (let i = 0; i < lengthEl.value; i++) {
        password += chars[Math.floor(Math.random() * chars.length)];
    }

    outputEl.value = password;
    checkStrength(password);

    return password;
}

// Strength Meter
function checkStrength(pwd) {
    let score = 0;
    if (pwd.length >= 12) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[a-z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 2) {
        strengthEl.textContent = "Strength: Weak 🔴";
    } else if (score === 3) {
        strengthEl.textContent = "Strength: Medium 🟡";
    } else {
        strengthEl.textContent = "Strength: Strong 🟢";
    }
}

// Copy Password
document.getElementById("copyBtn").addEventListener("click", () => {
    navigator.clipboard.writeText(outputEl.value);
});

// Save to localStorage
document.getElementById("saveBtn").addEventListener("click", () => {
    const pwd = outputEl.value;
    if (!pwd) return;

    let saved = JSON.parse(localStorage.getItem("passwords")) || [];
    saved.push(pwd);
    localStorage.setItem("passwords", JSON.stringify(saved));

    loadSaved();
});

// Load saved passwords
function loadSaved() {
    const saved = JSON.parse(localStorage.getItem("passwords")) || [];
    savedListEl.innerHTML = "";

    saved.forEach((pwd, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
      ${pwd}
      <button class="delete-btn" onclick="deletePwd(${index})">Delete</button>
    `;
        savedListEl.appendChild(li);
    });
}

// Delete password
function deletePwd(index) {
    let saved = JSON.parse(localStorage.getItem("passwords")) || [];
    saved.splice(index, 1);
    localStorage.setItem("passwords", JSON.stringify(saved));
    loadSaved();
}

// Button Listeners
document.getElementById("generateBtn").addEventListener("click", generatePassword);

// Initialize
loadSaved();
