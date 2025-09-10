const charSets = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_-+=<>?/{}~"
};

function PasswordGenerator(length, includeUpper, includeNumbers, includeSymbols) {
  this.length = length;
  this.includeUpper = includeUpper;
  this.includeNumbers = includeNumbers;
  this.includeSymbols = includeSymbols;

  this.generate = function () {
    let chars = charSets.lower;
    if (this.includeUpper) chars += charSets.upper;
    if (this.includeNumbers) chars += charSets.numbers;
    if (this.includeSymbols) chars += charSets.symbols;

    let password = "";
    for (let i = 0; i < this.length; i++) {
      let randomIndex = Math.floor(Math.random() * chars.length);
      password += chars[randomIndex];
    }
    return password;
  };
}


// Creamos ls DOM

const generateBtn = document.getElementById("generateBtn");
const saveBtn = document.getElementById("saveBtn");
const copyBtn = document.getElementById("copyBtn");
const passwordField = document.getElementById("password");
const savedPasswordsList = document.getElementById("savedPasswords");
const saveCustomBtn = document.getElementById("saveCustomBtn");
const customPasswordInput = document.getElementById("customPassword");
const toggleVisibilityBtn = document.getElementById("toggleVisibilityBtn");
const clearAllBtn = document.getElementById("clearAllBtn");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const errorMsg = document.getElementById("errorMsg");

let visible = true;

document.addEventListener("DOMContentLoaded", () => {
  loadPasswords();
});


// Creamos los Eventos.

generateBtn.addEventListener("click", () => {
  const length = parseInt(document.getElementById("length").value);
  const includeUpper = document.getElementById("includeUpper").checked;
  const includeNumbers = document.getElementById("includeNumbers").checked;
  const includeSymbols = document.getElementById("includeSymbols").checked;

  if (length < 4) {
    showError("La contraseña debe tener al menos 4 caracteres.");
    return;
  }

  const generator = new PasswordGenerator(length, includeUpper, includeNumbers, includeSymbols);
  const newPassword = generator.generate();
  passwordField.value = newPassword;
  updateStrength(newPassword);
});

saveBtn.addEventListener("click", () => {
  const pwd = passwordField.value;
  if (!pwd) {
    showError("Primero genera una contraseña.");
    return;
  }
  savePassword(pwd);
});

saveCustomBtn.addEventListener("click", () => {
  const pwd = customPasswordInput.value.trim();
  errorMsg.textContent = "";

  if (!pwd) {
    showError("Escribe una contraseña primero.");
    return;
  }

  const length = parseInt(document.getElementById("length").value);
  const includeUpper = document.getElementById("includeUpper").checked;
  const includeNumbers = document.getElementById("includeNumbers").checked;
  const includeSymbols = document.getElementById("includeSymbols").checked;

  if (pwd.length !== length) {
    showError(`La contraseña debe tener al menos ${length} caracteres.`);
    return;
  }
  if (includeUpper && !/[A-Z]/.test(pwd)) {
    showError("Debe incluir al menos una mayúscula.");
    return;
  }
  if (includeNumbers && !/[0-9]/.test(pwd)) {
    showError("Debe incluir al menos un número.");
    return;
  }
  if (includeSymbols && !/[!@#$%^&*()_\-+=<>?/{}~]/.test(pwd)) {
    showError("Debe incluir al menos un símbolo.");
    return;
  }

  savePassword(pwd);
  customPasswordInput.value = "";
  updateStrength(pwd);
});

customPasswordInput.addEventListener("input", () => {
  updateStrength(customPasswordInput.value);
});

copyBtn.addEventListener("click", () => {
  const pwd = passwordField.value;
  if (!pwd) {
    showError("No hay contraseña para copiar.");
    return;
  }

  navigator.clipboard.writeText(pwd).then(() => {
    showSuccess("Contraseña copiada ✅");
  });
});

toggleVisibilityBtn.addEventListener("click", () => {
  visible = !visible;
  loadPasswords();
});

clearAllBtn.addEventListener("click", () => {
  if (confirm("¿Seguro que quieres eliminar todas las contraseñas guardadas?")) {
    localStorage.removeItem("passwords");
    loadPasswords();
  }
});

// ----------------------------
// realizamos las Funciones auxiliaress
// ----------------------------
function savePassword(pwd) {
  let saved = JSON.parse(localStorage.getItem("passwords")) || [];
  saved.push(pwd);
  localStorage.setItem("passwords", JSON.stringify(saved));
  loadPasswords();
  showSuccess("Contraseña guardada ✅");
}

function loadPasswords() {
  savedPasswordsList.innerHTML = "";
  let saved = JSON.parse(localStorage.getItem("passwords")) || [];
  saved.forEach(pwd => {
    let li = document.createElement("li");
    li.textContent = visible ? pwd : "************";
    savedPasswordsList.appendChild(li);
  });
}

function updateStrength(pwd) {
  let strength = 0;
  if (pwd.length >= 8) strength++;
  if (/[A-Z]/.test(pwd)) strength++;
  if (/[0-9]/.test(pwd)) strength++;
  if (/[!@#$%^&*()_\-+=<>?/{}~]/.test(pwd)) strength++;

  strengthBar.style.width = (strength * 25) + "%";

  if (strength <= 1) {
    strengthBar.style.background = "red";
    strengthText.textContent = "Contraseña débil";
  } else if (strength === 2) {
    strengthBar.style.background = "orange";
    strengthText.textContent = "Contraseña media";
  } else if (strength === 3) {
    strengthBar.style.background = "yellow";
    strengthText.textContent = "Contraseña fuerte";
  } else {
    strengthBar.style.background = "limegreen";
    strengthText.textContent = "Contraseña muy fuerte";
  }
}

function showError(msg) {
  errorMsg.style.color = "#ff4d4d";
  errorMsg.textContent = msg;
}

function showSuccess(msg) {
  errorMsg.style.color = "lightgreen";
  errorMsg.textContent = msg;
  setTimeout(() => errorMsg.textContent = "", 2000);
}