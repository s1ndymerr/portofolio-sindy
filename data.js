// GANTI dengan data aslimu. Taruh foto.png dan cv.pdf di folder ini.
const DATA = {
  nama: "Sindy Merdiriyani",
  tentang: "Lulusan S-1 Informatika Universitas Siliwangi",
  email: "sindymer01@gmail.com",
  links: { LinkedIn: "https://www.linkedin.com/in/sindy-merdiriyani-050318217/", Instagram: "https://instagram.com/sindymerr" },
  pendidikan: [["Universitas Siliwangi", "Informatika", "2021 - 2026"], ["Nama SMA/SMK", "Jurusan", "2020 - 2023"]],
  pengalaman: [["Nama tempat", "Peran kamu", "2025"], ["Nama organisasi", "Divisi desain", "2024"]],
  // tools: [nama, nama ikon di icons8]. Hapus yang tidak dikuasai.
  tools: [["Python", "python--v1"], ["Canva", "canva"], ["Excel", "microsoft-excel-2019--v1"], ["Spreadsheet", "google-sheets"], ["HTML", "html-5--v1"], ["CSS", "css3"], ["JavaScript", "javascript--v1"]],
  // teks efek ketik di hero (urutan = urutan tampil)
  peran: ["Data & Digital Product", "IT Project & Analytics", "UI/UX & Visual Design"],
  kredensial: "BNSP Certified IT Project Manager • MOS Excel Associate",
  // gambar: isi nama file, misalnya "gambar/web.png"
  portofolio: {
    // urutan array = urutan kartu; kartu pertama terbuka secara default
    Proyek: [
      {
        nomor: "01", judulPendek: "INSUREACE CHATBOT", kategori: "Studi Independen • AI / LLM",
        judul: "Chatbot InsureAce", isi: "Mengembangkan chatbot berbasis Large Language Model (LLM) untuk kebutuhan industri asuransi pada program Studi Independen di PT Mitra Talenta Group.",
        gambar: "gambar/insureace.png", link: "projects/insureace.html"
      },

      {
        nomor: "02", judulPendek: "KLASIFIKASI CITRA PENYAKIT MONKEYPOX <br> SKRIPSI", kategori: "Skripsi • Computer Vision",
        judul: "Skripsi (Computer Vision)", isi: "Mengintegrasikan CBAM pada MobileNetV4 untuk klasifikasi citra penyakit Monkeypox dengan Python dan PyTorch, dievaluasi menggunakan Accuracy, Precision, Recall, F1-Score, dan ROC-AUC.",
        gambar: "gambar/skripsi.png", link: "projects/computer-vision.html"
      },

      {
        nomor: "03", judulPendek: "OPET PETSHOP <br> DESIGN UI/UX", kategori: "Akademik • UI/UX",
        judul: "Opet Petshop: Desain Aplikasi Belanja Kebutuhan Hewan Peliharaan", isi: "Merancang antarmuka aplikasi belanja kebutuhan hewan peliharaan dengan metode Prototyping untuk alur belanja yang rapi dan mudah digunakan.",
        gambar: "gambar/Petshop.png", link: "projects/opet-petshop.html"
      },

      {
        nomor: "04", judulPendek: "KUJANG JAYA <br> PACKAGING DESIGN", kategori: "Client Project • Packaging",
        judul: "Design Packaging", isi: "Proyek klien asli: merancang desain kemasan makanan untuk Kujang Jaya, UMKM asal Ciamis, yang siap digunakan untuk kebutuhan bisnis.",
        gambar: "gambar/Kujang Jaya.jpg", link: "projects/packaging.html"
      }
    ],
    Sertifikasi: [
      {
        nama: "IT Project Manager", penerbit: "BNSP", tahun: "2025",
        ringkas: "Validasi manajemen proyek dari inisiasi hingga penutupan sesuai standar SKKNI.",
        gambar: "Sertifikasi/BNSP.jpg", link: "Sertifikasi/ICT Project Manager.jpeg"
      },

      {
        nama: "Microsoft Office Specialist: Excel Associate (Microsoft 365 Apps)", penerbit: "Microsoft", tahun: "2024",
        ringkas: "Menunjukkan kompetensi dalam mengelola lembar kerja, menggunakan formula, serta mengolah data dengan Microsoft Excel.",
        gambar: "Sertifikasi/mos.png", link: "Sertifikasi/MOS 365 Score Report.pdf"
      },

      {
        nama: "Magang dan Studi Independen Bersertifikat (MSIB) Angkatan 6", penerbit: "Celerates – PT Mitra Talenta Grup", tahun: "2024",
        ringkas: "Menyelesaikan program AI4IMPACT – Basic Artificial Intelligence dengan cakupan pembelajaran Digital Creative, Data, Cybersecurity, dan Artificial Intelligence.",
        gambar: "Sertifikasi/MSIB.png", link: "Sertifikasi/Basic AI Celerates MSIB 2024.pdf"
      }
    ],
    Publikasi: [
      {
        tahun: "2025",
        judul: "Performance Analysis of SVM Kernels in Sentiment Classification on Indonesian Local Skincare Dataset",
        penulis: "Merdiriyani, S., & Rahmatulloh, A.",
        jurnal: "Telematika: Jurnal Informatika dan Teknologi Informasi, 22(3), 58-67.",
        link: "https://doi.org/10.31315/telematika.v22i3.14033"
      }, // <- isi tautan publikasi 1
      {
        tahun: "2024",
        judul: "Perancangan Antarmuka Aplikasi Jual Beli Makanan Hewan pada Petshop dengan Metode Prototyping",
        penulis: "Mikail, A. A., Merdiriyani, S., & Yuliasari, S.",
        jurnal: "Jurnal Siliwangi Seri Sains dan Teknologi, 10(1), 22-27.",
        link: "https://jurnal.unsil.ac.id/index.php/jssainstek/id/article/view/6279/3982"
      },
      {
        tahun: "2024",
        judul: "Penanaman Pohon untuk Mengurangi Risiko Longsor dan Mewujudkan Keasrian Lingkungan di Desa Sukahaji, Kabupaten Ciamis",
        penulis: "Merdiriyani, S., & Sabrina, K. R.",
        jurnal: "Jurnal Pengabdian dan Pemberdayaan Masyarakat Inovatif, 3(2), 66-73.",
        link: "https://doi.org/10.70110/jppmi.v3i2.60"
      } // <- isi tautan publikasi 3
    ]
  }
};
