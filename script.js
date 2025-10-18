$(document).ready(function () {
  const newsData = [
    // ================= TEKNOLOGI =================
    {
      kategori: "teknologi",
      judul: "Indonesia considering 1% sustainable aviation fuel blend by 2026",
      deskripsi: "Pemerintah Indonesia merencanakan campuran 1% bahan bakar penerbangan berkelanjutan (SAF) mulai 2026.",
      gambar: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80",
      isi: "Langkah ini menjadi bagian dari kebijakan pemerintah untuk mengurangi emisi karbon di sektor penerbangan.",
      sumber: "https://www.reuters.com/sustainability/climate-energy/indonesia-considering-1-sustainable-aviation-fuel-blend-by-2026-official-says-2025-10-16/"
    },
    {
      kategori: "teknologi",
      judul: "Indonesia starts construction of 92 megawatt floating solar plant",
      deskripsi: "PLN memulai pembangunan pembangkit listrik tenaga surya terapung 92 MW di Waduk Saguling, Jawa Barat.",
      gambar: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=900&q=80",
      isi: "Proyek ini akan membantu transisi energi bersih Indonesia dengan target 23% energi terbarukan pada 2025.",
      sumber: "https://www.reuters.com/sustainability/climate-energy/indonesia-starts-construction-92-megawatt-floating-solar-plant-2025-10-03/"
    },
    {
      kategori: "teknologi",
      judul: "Indonesia’s INA fund targets AI, healthcare, and renewables",
      deskripsi: "Dana investasi nasional Indonesia (INA) akan memprioritaskan sektor teknologi dan energi terbarukan.",
      gambar: "https://images.unsplash.com/photo-1553484771-371a605b060b?auto=format&fit=crop&w=900&q=80",
      isi: "Fokus investasi ini diarahkan pada pusat data, kecerdasan buatan (AI), dan layanan kesehatan berbasis teknologi.",
      sumber: "https://www.reuters.com/sustainability/climate-energy/indonesia-sovereign-wealth-fund-ina-targets-data-centres-ai-healthcare-2025-09-17/"
    },
    {
      kategori: "teknologi",
      judul: "Indonesia to cut number of state-owned firms from 1,000 to 200",
      deskripsi: "Pemerintah berencana memangkas jumlah BUMN menjadi sekitar 200 agar lebih efisien dan digital.",
      gambar: "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?auto=format&fit=crop&w=900&q=80",
      isi: "Langkah ini dilakukan untuk memperkuat tata kelola dan efisiensi perusahaan negara di era digital.",
      sumber: "https://www.reuters.com/world/asia-pacific/indonesia-cut-number-state-owned-firms-about-1000-to-200-president-says-2025-10-15/"
    },
    {
      kategori: "teknologi",
      judul: "Indonesia eyes sovereign AI fund to drive innovation",
      deskripsi: "Indonesia tengah menyiapkan dana nasional untuk mempercepat pengembangan AI.",
      gambar: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
      isi: "Fokus utama program ini adalah menciptakan kemandirian AI di sektor industri, pendidikan, dan riset.",
      sumber: "https://www.reuters.com/world/asia-pacific/indonesia-eyes-sovereign-ai-fund-drive-development-document-shows-2025-08-11/"
    },
    {
      kategori: "teknologi",
      judul: "Indonesia seeks to attract new technology for oil drilling",
      deskripsi: "Pemerintah berupaya menarik investasi teknologi pengeboran minyak baru.",
      gambar: "https://images.unsplash.com/photo-1581092334444-9f8f9b7b5c87?auto=format&fit=crop&w=900&q=80",
      isi: "Kebijakan ini dilakukan untuk meningkatkan efisiensi dan menambah produksi energi nasional.",
      sumber: "https://www.reuters.com/business/energy/indonesia-seeks-attract-new-technology-oil-drilling-2025-07-01/"
    },
    {
      kategori: "teknologi",
      judul: "Indonesia takes another step towards B50 biodiesel",
      deskripsi: "Indonesia menyelesaikan uji laboratorium untuk biodiesel B50.",
      gambar: "https://images.unsplash.com/photo-1557425529-b1ae9c141e7d?auto=format&fit=crop&w=900&q=80",
      isi: "Pemerintah menargetkan penggunaan B50 sebagai bagian transisi menuju energi hijau nasional.",
      sumber: "https://www.reuters.com/sustainability/climate-energy/indonesia-takes-another-step-towards-b50-biodiesel-2025-10-07/"
    },
    {
      kategori: "teknologi",
      judul: "Indonesia allows resumption of international carbon trade",
      deskripsi: "Setelah empat tahun dihentikan, perdagangan karbon kembali dibuka.",
      gambar: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=900&q=80",
      isi: "Langkah ini mendukung pengembangan pasar karbon global dan keberlanjutan industri.",
      sumber: "https://www.reuters.com/sustainability/climate-energy/indonesia-allows-resumption-international-carbon-trade-after-four-years-2025-10-15/"
    },
    {
      kategori: "teknologi",
      judul: "Indonesia fines Google $12 million for unfair business practices",
      deskripsi: "Pemerintah menjatuhkan denda pada Google karena praktik bisnis tidak adil.",
      gambar: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
      isi: "Kasus ini menjadi peringatan bagi perusahaan digital untuk patuh pada regulasi lokal.",
      sumber: "https://www.reuters.com/technology/indonesia-fines-google-12-million-unfair-business-practices-2025-01-21/"
    },
    {
      kategori: "teknologi",
      judul: "Indonesia launches internship programme to boost digital economy",
      deskripsi: "Pemerintah meluncurkan program magang digital bagi 1 juta peserta.",
      gambar: "https://images.unsplash.com/photo-1581093448798-5e09b54f9b22?auto=format&fit=crop&w=900&q=80",
      isi: "Langkah ini mendukung ekonomi digital dengan pelatihan coding, desain, dan teknologi AI.",
      sumber: "https://www.reuters.com/world/asia-pacific/indonesia-announces-cash-handout-internship-programme-stimulate-economy-2025-10-17/"
    },

    // ================= POLITIK =================
    {
      kategori: "politik",
      judul: "Indonesia to buy 42 fighter jets from China",
      deskripsi: "Indonesia mengumumkan pembelian jet tempur Chengdu J-10C.",
      gambar: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=80",
      isi: "Kerjasama ini menandai peningkatan hubungan pertahanan antara Indonesia dan China.",
      sumber: "https://apnews.com/article/fd8fda417ddbb059d7e3be917d1e9fb1"
    },
    {
      kategori: "politik",
      judul: "Clash between Indonesian army and insurgents leaves 14 dead in Papua",
      deskripsi: "Bentrokan antara TNI dan kelompok bersenjata di Papua menewaskan 14 orang.",
      gambar: "https://images.unsplash.com/photo-1575311373936-4a8ef888cc1c?auto=format&fit=crop&w=900&q=80",
      isi: "Pasukan Indonesia berhasil mengamankan daerah konflik dan mengevakuasi warga sipil.",
      sumber: "https://apnews.com/article/cdd6c3213531be78d81d269f3ecbbd39"
    },
    {
      kategori: "politik",
      judul: "Indonesia to cut number of state-owned firms from 1,000 to 200",
      deskripsi: "Pemerintah berencana memangkas jumlah BUMN agar lebih efisien.",
      gambar: "https://images.unsplash.com/photo-1530036665578-1921d3b9a2b5?auto=format&fit=crop&w=900&q=80",
      isi: "Kebijakan ini akan memodernisasi BUMN dan menguatkan transparansi publik.",
      sumber: "https://www.reuters.com/world/asia-pacific/indonesia-cut-number-state-owned-firms-about-1000-to-200-president-says-2025-10-15/"
    },
    {
      kategori: "politik",
      judul: "Indonesia allows resumption of international carbon trade",
      deskripsi: "Pemerintah membuka kembali pasar karbon internasional.",
      gambar: "https://images.unsplash.com/photo-1581092334444-9f8f9b7b5c87?auto=format&fit=crop&w=900&q=80",
      isi: "Kebijakan ini mendukung target nol emisi karbon nasional.",
      sumber: "https://www.reuters.com/sustainability/climate-energy/indonesia-allows-resumption-international-carbon-trade-after-four-years-2025-10-15/"
    },
    {
      kategori: "politik",
      judul: "Indonesia passes law expanding military role in government",
      deskripsi: "UU baru memperluas peran militer dalam jabatan sipil.",
      gambar: "https://images.unsplash.com/photo-1614935151651-81e9e1eac19a?auto=format&fit=crop&w=900&q=80",
      isi: "UU ini memicu kritik soal netralitas militer dan reformasi demokrasi.",
      sumber: "https://www.theguardian.com/world/2025/mar/20/indonesia-passes-controversial-law-allowing-greater-military-role-in-government"
    },

    // ================= OLAHRAGA =================
    {
      kategori: "olahraga",
      judul: "Indonesia is two wins away from qualifying for World Cup 2026",
      deskripsi: "Timnas Indonesia hanya butuh dua kemenangan lagi untuk lolos ke Piala Dunia 2026.",
      gambar: "https://images.unsplash.com/photo-1593349480506-8433634cdc4b?auto=format&fit=crop&w=900&q=80",
      isi: "Indonesia tampil gemilang di babak kualifikasi zona Asia, mencatat sejarah sebagai tim ASEAN pertama yang hampir lolos.",
      sumber: "https://apnews.com/article/world-cup-qualifying-soccer-indonesia-5d9b7b00a892e400495e46f4d053951f"
    },
    {
      kategori: "olahraga",
      judul: "Tjen gets milestone win for Indonesia at US Open",
      deskripsi: "Janice Tjen mencatat kemenangan bersejarah di US Open 2025.",
      gambar: "https://images.unsplash.com/photo-1592839710261-7433b6b5e2c1?auto=format&fit=crop&w=900&q=80",
      isi: "Janice menjadi petenis Indonesia pertama yang menang di babak utama turnamen Grand Slam setelah hampir 40 tahun.",
      sumber: "https://apnews.com/article/us-open-indonesia-tjen-raducanu-bd5e399b3704c27c0eea6c7e95100124"
    },
    {
      kategori: "olahraga",
      judul: "China beats Indonesia in badminton world junior final",
      deskripsi: "China menaklukkan Indonesia di final Kejuaraan Dunia Bulutangkis Junior.",
      gambar: "https://images.unsplash.com/photo-1622107173161-3e1b3a6b9d19?auto=format&fit=crop&w=900&q=80",
      isi: "Tim junior Indonesia harus puas di posisi kedua setelah kalah tipis 2-1 di partai final.",
      sumber: "https://timesofindia.indiatimes.com/sports/badminton/badminton-world-junior-championships-china-beat-indonesia-to-clinch-suhandinata-cup-for-15th-time-india-settle-for-bronze/articleshow/124482604.cms"
    },
    {
      kategori: "olahraga",
      judul: "Patrick Kluivert resigns as Indonesia coach after World Cup failure",
      deskripsi: "Patrick Kluivert resmi mundur sebagai pelatih Timnas Indonesia.",
      gambar: "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=900&q=80",
      isi: "Kluivert mundur setelah gagal membawa Indonesia lolos ke Piala Dunia 2026, meski mendapat dukungan besar dari publik.",
      sumber: "https://apnews.com/article/kluivert-indonesia-world-cup-e05630c2f4df92aa8228c51098f6f595"
    }
    // Tambahkan sisa berita olahraga lainnya sesuai data sebelumnya...
  ];

  function tampilkanBerita(filter = "semua") {
    $("#news-container").empty();
    const filtered = filter === "semua" ? newsData : newsData.filter(n => n.kategori === filter);
    filtered.forEach((news, index) => {
      const card = $(`
        <div class="col-md-6 col-lg-4">
          <div class="card h-100 shadow-sm fade-in">
            <img src="${news.gambar}" class="card-img-top" alt="${news.judul}">
            <div class="card-body">
              <h5 class="card-title">${news.judul}</h5>
              <p class="card-text">${news.deskripsi}</p>
              <button class="btn btn-read w-100 mt-2 btn-detail" data-index="${index}">Baca Selengkapnya</button>
            </div>
          </div>
        </div>
      `);
      $("#news-container").append(card);
      card.hide().fadeIn(600);
    });
  }

  tampilkanBerita();

  $(".nav-link").click(function (e) {
    e.preventDefault();
    $(".nav-link").removeClass("active");
    $(this).addClass("active");
    tampilkanBerita($(this).data("category"));
  });

  $(document).on("click", ".btn-detail", function () {
    const index = $(this).data("index");
    const news = newsData[index];
    $("#newsModalLabel").text(news.judul);
    $("#modalImage").attr("src", news.gambar);
    $("#modalText").text(news.isi);
    $("#modalSource").attr("href", news.sumber);
    $("#newsModal").modal("show");
  });

  $(document).on("mouseenter", ".btn-read", function () {
    $(this).css("transform", "scale(1.05)");
  });
  $(document).on("mouseleave", ".btn-read", function () {
    $(this).css("transform", "scale(1)");
  });
});
