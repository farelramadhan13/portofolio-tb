// Mengambil elemen tombol menu dan daftar menu mobile berdasarkan ID
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

// 1. Buka / tutup menu mobile saat tombol diklik
menuBtn.addEventListener("click", function () {
  mobileMenu.classList.toggle("hidden");
});

// 2. Tutup menu mobile otomatis saat salah satu link menu diklik
const mobileLinks = mobileMenu.querySelectorAll("a");
mobileLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    mobileMenu.classList.add("hidden");
  });
});

// =========================================================
// Tulis kode JavaScript tambahan kamu di bawah baris ini
// =========================================================

// 3. Tahun hak cipta otomatis di Footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// 4. Tombol alert sapaan di Hero
const greetBtn = document.getElementById("greetBtn");
if (greetBtn) {
  greetBtn.addEventListener("click", function () {
    alert("Halo! Terima kasih sudah mengunjungi portofolio Farel.");
  });
}
