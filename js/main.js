// LOGIN FUNCTION
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Cari data user di data.js
    const user = dataPengguna.find(
      u => u.email === email && u.password === password
    );

    if (user) {
      // Simpan data user ke localStorage
      localStorage.setItem("userLogin", JSON.stringify(user));

      alert("Login berhasil! Selamat datang, " + user.nama);
      window.location.href = "dashboard.html";
    } else {
      alert("Email atau password yang Anda masukkan salah!");
    }
  });
}

// MODAL FUNCTIONALITY
const btnLupa = document.getElementById("btnLupa");
const btnDaftar = document.getElementById("btnDaftar");
const modals = document.querySelectorAll(".modal");
const closes = document.querySelectorAll(".close");

if (btnLupa && btnDaftar) {
  btnLupa.onclick = () =>
    (document.getElementById("modalLupa").style.display = "flex");
  btnDaftar.onclick = () =>
    (document.getElementById("modalDaftar").style.display = "flex");
}

closes.forEach(close => {
  close.onclick = () => {
    const target = close.getAttribute("data-close");
    document.getElementById(target).style.display = "none";
  };
});

window.onclick = event => {
  modals.forEach(modal => {
    if (event.target === modal) modal.style.display = "none";
  });
};

// DASHBOARD GREETING & USER INFO
const greetingEl = document.getElementById("greeting");
if (greetingEl) {
  const jam = new Date().getHours();
  let sapaan = "Selamat datang";

  if (jam >= 5 && jam < 12) sapaan = "Selamat pagi 🌅";
  else if (jam >= 12 && jam < 17) sapaan = "Selamat siang ☀️";
  else if (jam >= 17 && jam < 21) sapaan = "Selamat sore 🌇";
  else sapaan = "Selamat malam 🌙";

  // Ambil user dari localStorage
  const userData = JSON.parse(localStorage.getItem("userLogin"));
  const nama = userData ? userData.nama : "Pengguna";

  greetingEl.textContent = `${sapaan}, ${nama}! Selamat datang di SITTA Universitas Terbuka.`;
}

// TAMPILKAN INFO USER DI DASHBOARD
const userInfoEl = document.getElementById("user-info");
if (userInfoEl) {
  const userData = JSON.parse(localStorage.getItem("userLogin"));
  if (userData) {
    userInfoEl.textContent = `${userData.nama} (${userData.role} - ${userData.lokasi})`;
  }
}

// PROTEKSI HALAMAN DASHBOARD
if (window.location.pathname.endsWith("dashboard.html")) {
  const userLogin = localStorage.getItem("userLogin");
  if (!userLogin) {
    alert("Silakan login terlebih dahulu!");
    window.location.href = "index.html";
  }
}

// LOGOUT FUNCTION
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("userLogin");
    alert("Anda telah logout.");
    window.location.href = "index.html";
  });
}
