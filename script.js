// Foydalanuvchi ma'lumotlari (demo uchun)
const savedLogin = "madina";
const savedPassword = "12345";
const savedName = "Madinabonu";
const savedSurname = "Karimova";
const savedCoins = 535;

// Form elementlarini olish
let form = document.getElementById("loginForm");
let loginInput = document.getElementById("login");
let passwordInput = document.getElementById("password");
let errorMsg = document.getElementById("error");

// Formani yuborilganda
form.addEventListener("submit", function(e) {
  e.preventDefault();

  let login = loginInput.value.trim();
  let password = passwordInput.value.trim();

  if (login === savedLogin && password === savedPassword) {
    localStorage.setItem("login", login);
    localStorage.setItem("name", savedName);
    localStorage.setItem("surname", savedSurname);
    localStorage.setItem("coins", savedCoins);

    window.location.href = "about.html";
  } else {
    errorMsg.textContent = "";
    let p = document.createElement("p");
    p.textContent = "❌ Login yoki parol noto‘g‘ri!";
    p.style.color = "red";
    errorMsg.appendChild(p);
  }
});
