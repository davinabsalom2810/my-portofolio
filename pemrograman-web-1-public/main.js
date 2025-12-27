function showPage(page) {
  const content = document.getElementById("content");

  switch (page) {
    case "home":
      content.innerHTML = `
        <h2>Home</h2>
        <p>Selamat datang di website resmi <b>Davin Absalom</b>!</p>
        <p>Temukan informasi tentang saya, galeri foto, dan cara menghubungi saya.</p>
      `;
      break;

    case "about":
      content.innerHTML = `
        <h2>About</h2>
        <p>Website ini dibuat oleh Davin Absalom, mahasiswa Teknik Informatika 2024.</p>
        <p>Tujuannya untuk belajar pembuatan website statis dengan HTML, CSS, dan JavaScript.</p>
      `;
      break;

    case "profile":
      content.innerHTML = `
        <h2>Profile</h2>
        <p><b>Nama:</b> Davin Absalom</p>
        <p><b>NIM:</b> 231011400351</p>
        <p><b>Program Studi:</b> Teknik Informatika (2024)</p>
        <p><b>Email:</b> davin@example.com</p>
      `;
      break;

    case "gallery":
      content.innerHTML = `
        <h2>Gallery</h2>
        <p>Koleksi foto-foto saya:</p>
        <div class="gallery" id="gallery-container"></div>
      `;
      loadGallery();
      break;

    case "contact":
      content.innerHTML = `
        <h2>Contact</h2>
        <p>Hubungi saya di media sosial:</p>
        <p>Email: <a href="mailto:davin@example.com">davin@example.com</a></p>
        <p>Instagram: <a href="https://instagram.com/" target="_blank">@davin.absalom</a></p>
      `;
      break;

    default:
      content.innerHTML = "<h2>404</h2><p>Halaman tidak ditemukan.</p>";
  }
}

// Menampilkan galeri dinamis
function loadGallery() {
  const images = [
    "img/foto1.jpg",
    "img/foto2.jpg",
    "img/foto3.jpg"
  ];

  const gallery = document.getElementById("gallery-container");
  gallery.innerHTML = images
    .map(src => `<img src="${src}" alt="Foto Galeri">`)
    .join("");
}

// Default halaman pertama
window.onload = () => showPage("home");
