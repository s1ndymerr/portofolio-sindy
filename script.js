const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
document.title = "Portofolio " + DATA.nama;
let urut = 0;
$("#nama").innerHTML = DATA.nama.split(" ").map(w => `<span style="display:inline-block">${[...w].map(c => `<b style="animation-delay:${urut++*.07}s">${c}</b>`).join("")}</span>`).join(" ");
$("#nama2").textContent = DATA.nama;
$("#bio").textContent = DATA.tentang;
$("#tools").innerHTML = DATA.tools.map(([n,i]) => `<li><img src="https://img.icons8.com/color/96/${i}.png" alt="" onerror="this.remove()"><span>${n}</span></li>`).join("");
$("#links").innerHTML = Object.entries(DATA.links).map(([k,v]) => `<a class="btn" href="${v}" target="_blank">${k}</a>`).join("");

$("#kredensial").textContent = DATA.kredensial;

// ===== kartu folder + tombol pill (jump-link) =====
const bagian = Object.keys(DATA.portofolio);
const idBagian = k => k.toLowerCase();
$("#folders").innerHTML = bagian.map(k => `<a class="folder" href="#${idBagian(k)}"><i></i><i></i><span>${DATA.portofolio[k].length} ${k}</span></a>`).join("");
$("#tabs").innerHTML = bagian.map(k => `<a class="btn" href="#${idBagian(k)}">${k}</a>`).join("");

// ===== proyek: expanding cards =====
const { Proyek, Sertifikasi, Publikasi } = DATA.portofolio;
$("#acc").innerHTML = Proyek.map((p, i) => `<div class="xc" data-label="Proyek">
    <img src="${p.gambar}" alt="" onerror="this.remove()">
    <div class="xc-buka" role="button" tabindex="0" aria-expanded="false" aria-controls="xc-isi-${i}" aria-label="${p.nomor} ${p.judul}">
      <span class="xc-no">${p.nomor}</span><span class="xc-pendek">${p.judulPendek}</span><span class="xc-panah" aria-hidden="true">›</span>
    </div>
    <div class="xc-isi" id="xc-isi-${i}">
      <span class="xc-kat">${p.kategori}</span>
      <h3>${p.judul}</h3>
      <p>${p.isi}</p>
      <a class="btn" href="${p.link}">Lihat detail</a>
    </div>
  </div>`).join("");
$("#titik").innerHTML = Proyek.map(() => "<i></i>").join("");

const kartu = $$(".xc"), pemicu = $$(".xc-buka");
function bukaKartu(i) {
  kartu.forEach((c, n) => {
    c.classList.toggle("on", n === i);
    pemicu[n].setAttribute("aria-expanded", n === i);
  });
  $$("#titik i").forEach((t, n) => t.classList.toggle("on", n === i));
  aturTinggiKartu();
}
// di mobile, tinggi kartu terbuka mengikuti isinya (tanpa ruang kosong)
function aturTinggiKartu() {
  const mobile = matchMedia("(max-width:767px)").matches;
  kartu.forEach(c => {
    c.style.height = mobile && c.classList.contains("on")
      ? 180 + c.querySelector(".xc-isi").offsetHeight + 4 + "px" : "";
  });
}
bukaKartu(0);
addEventListener("resize", aturTinggiKartu);
document.fonts.ready.then(aturTinggiKartu);

// di layar kecil, pastikan kartu yang baru dibuka tidak terdorong ke atas layar
function pilihKartu(i) {
  if (kartu[i].classList.contains("on")) return;
  bukaKartu(i);
  $("#box").style.opacity = 0;
  if (matchMedia("(max-width:767px)").matches)
    setTimeout(() => { if (kartu[i].getBoundingClientRect().top < 150) kartu[i].scrollIntoView({block:"start", behavior:"smooth"}); }, 600);
}

kartu.forEach((c, i) => {
  pemicu[i].onclick = () => pilihKartu(i);
  pemicu[i].onkeydown = e => {
    const geser = {ArrowRight:1, ArrowDown:1, ArrowLeft:-1, ArrowUp:-1}[e.key];
    if (geser) {
      e.preventDefault();
      const n = (i + geser + kartu.length) % kartu.length;
      pilihKartu(n);
      pemicu[n].focus({preventScroll:true});
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pilihKartu(i);
    }
  };
  // spotlight glow mengikuti kursor
  c.onmousemove = e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  };
});

// ===== sertifikasi =====
const ikonSertifikat = `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="19" r="12"/><path d="M17 29l-4 14 11-6 11 6-4-14M19 19l4 4 7-8"/></svg>`;
$("#daftar-sertifikat").innerHTML = Sertifikasi.map(c => `<div class="sert" data-label="Sertifikasi">
    <div class="sert-gbr">${c.gambar ? `<img src="${c.gambar}" alt="Sertifikat ${c.nama}">` : ikonSertifikat}</div>
    <div class="sert-isi">
      <h4>${c.nama}</h4>
      <small>${c.penerbit} · ${c.tahun}</small>
      <p>${c.ringkas}</p>
      <a class="btn" href="${c.link}" target="_blank" rel="noopener">Lihat sertifikat</a>
    </div>
  </div>`).join("");

// ===== publikasi =====
$("#daftar-publikasi").innerHTML = Publikasi.map(p => `<div class="pub" data-label="Publikasi">
    <span class="pub-thn">${p.tahun}</span>
    <div>
      <h4>${p.judul}</h4>
      <p>${p.penulis} | <em>${p.jurnal}</em></p>
    </div>
    <a class="btn" href="${p.link}" target="_blank" rel="noopener">Lihat publikasi</a>
  </div>`).join("");

// tautan "#" (belum diisi) tidak melakukan apa-apa
$$("#portfolio .sub a[href='#']").forEach(a => {
  a.removeAttribute("target");
  a.title = "Tautan belum tersedia";
  a.onclick = e => e.preventDefault();
});

// ===== scroll-spy untuk tombol pill =====
function tandai(id) {
  $$("#tabs a").forEach(a => {
    const on = a.hash === "#" + id;
    a.classList.toggle("on", on);
    on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
  });
}
function pantau() {
  let aktif = "proyek";
  $$("#portfolio .sub").forEach(s => { if (s.getBoundingClientRect().top <= 190) aktif = s.id; });
  tandai(aktif);
}
// lompat ke #proyek tetap memperlihatkan judul PORTOFOLIO di bawah navbar
function aturJarakProyek() {
  const p = $("#proyek");
  p.style.scrollMarginTop = p.getBoundingClientRect().top - $("#portfolio").getBoundingClientRect().top + 100 + "px";
}
addEventListener("scroll", pantau, {passive:true});
addEventListener("resize", aturJarakProyek);
addEventListener("load", aturJarakProyek);
document.fonts.ready.then(aturJarakProyek);
aturJarakProyek();
pantau();

$("#form").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(DATA.email)}&su=${encodeURIComponent("Pesan dari " + f.get("n"))}&body=${encodeURIComponent(f.get("p") + "\n\n" + f.get("e"))}`, "_blank");
};

// maskot pindah ke menu aktif + paralaks matahari
function gulir() {
  let aktif = "home";
  $$("section").forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 2) aktif = s.id; });
  $$("#nav a").forEach(a => {
    const on = a.hash === "#" + aktif;
    a.classList.toggle("on", on);
    if (on) $("#alien").style.left = a.offsetLeft + a.offsetWidth / 2 - 17 + "px";
  });
  $("#home").style.setProperty("--p", Math.min(scrollY, innerHeight) * .4 + "px");
  $("#box").style.opacity = 0;
}
addEventListener("scroll", gulir); addEventListener("load", gulir); gulir();

const box = $("#box");
document.addEventListener("pointerover", e => {
  const el = e.target.closest("[data-label]");
  if (!el) return box.style.opacity = 0;
  const r = el.getBoundingClientRect();
  Object.assign(box.style, {opacity:1, left:r.left+"px", top:r.top+"px", width:r.width+"px", height:r.height+"px"});
  box.firstChild.textContent = el.dataset.label;
});

let last = 0;
addEventListener("pointermove", e => {
  if (e.timeStamp - last < 60) return;
  last = e.timeStamp;
  const s = document.createElement("span");
  s.className = "spark"; s.textContent = "✦";
  s.style.left = e.clientX + 8 + "px"; s.style.top = e.clientY + 8 + "px";
  document.body.append(s);
  setTimeout(() => s.remove(), 700);
});

// animasi pengenalan: masuk saat terlihat + teks mengetik
const tools = $("#home"), peran = document.createElement("p");
peran.className = "peran";
$("#nama2").after(peran);
tools.classList.add("siap");
new IntersectionObserver(([x]) => tools.classList.toggle("tampil", x.isIntersecting), {threshold:.2}).observe($(".intro"));
const daftar = DATA.peran || ["Data & Digital Product", "IT Project & Analytics", "UI/UX & Visual Design"];
let k = 0, h = 0, arah = 1;
(function ketik(){
  h += arah;
  peran.textContent = daftar[k].slice(0, h);
  let jeda = arah > 0 ? 90 : 40;
  if (h >= daftar[k].length) { arah = -1; jeda = 1400; }
  else if (h <= 0) { arah = 1; k = (k + 1) % daftar.length; }
  setTimeout(ketik, jeda);
})();

// tombol siang / malam (pilihan diingat browser)
const mode = document.createElement("button");
mode.id = "mode";
function pakaiMode(malam) {
  document.body.classList.toggle("malam", malam);
  mode.textContent = malam ? "☀ Siang" : "☾ Malam";
}
let simpanan;
try { simpanan = localStorage.getItem("mode"); } catch {}
pakaiMode(simpanan ? simpanan === "malam" : matchMedia("(prefers-color-scheme: dark)").matches);
mode.onclick = () => {
  const malam = !document.body.classList.contains("malam");
  pakaiMode(malam);
  try { localStorage.setItem("mode", malam ? "malam" : "siang"); } catch {}
};
document.body.append(mode);
