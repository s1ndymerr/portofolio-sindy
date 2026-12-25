// Galeri + lightbox untuk halaman detail proyek. Bisa dipakai semua halaman tanpa diubah.
(() => {
  const panggung = document.querySelector(".b-stage");
  if (!panggung) return;
  const utama = panggung.querySelector("img");
  const tombol = [...document.querySelectorAll(".b-thumbs button")];
  const kotak = document.querySelector(".b-lightbox");
  const besar = kotak.querySelector("img");
  let jeda;

  const gagal = () => panggung.classList.add("gagal");
  utama.addEventListener("error", gagal);
  utama.addEventListener("load", () => panggung.classList.remove("gagal"));
  if (utama.complete && !utama.naturalWidth) gagal();

  tombol.forEach(t => t.addEventListener("click", () => {
    const gambar = t.querySelector("img");
    tombol.forEach(x => x.setAttribute("aria-pressed", x === t));
    clearTimeout(jeda);
    utama.classList.add("pudar");
    jeda = setTimeout(() => {
      utama.src = gambar.getAttribute("src");
      utama.alt = gambar.alt;
      utama.decode().catch(() => {}).finally(() => utama.classList.remove("pudar"));
    }, 200);
  }));

  panggung.addEventListener("click", () => {
    if (panggung.classList.contains("gagal")) return;
    besar.src = utama.src;
    besar.alt = utama.alt;
    kotak.showModal();
  });

  // ESC ditangani <dialog>; klik di luar gambar (atau tombol ✕) menutup
  kotak.addEventListener("click", e => {
    if (e.target === besar) {
      // area kosong di sekitar gambar (akibat object-fit: contain) juga dianggap "luar"
      const r = besar.getBoundingClientRect();
      const s = Math.min(r.width / besar.naturalWidth, r.height / besar.naturalHeight);
      const w = besar.naturalWidth * s, h = besar.naturalHeight * s;
      if (Math.abs(e.clientX - r.left - r.width / 2) <= w / 2 && Math.abs(e.clientY - r.top - r.height / 2) <= h / 2) return;
    }
    kotak.close();
  });
})();
