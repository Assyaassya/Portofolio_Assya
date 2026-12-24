(function () {
  // 1. DAFTAR LABEL & WARNA TITIK (bebas tambah kategori lain)
  const DOC_CATEGORIES = {
    all:         { label: "Semua",          color: "#f2b824" },
    bem:         { label: "BEM",            color: "#f5c842" },
    himatronika: { label: "HIMATRONIKA-AI", color: "#38bdf8" },
    karate:      { label: "Karate",         color: "#fb7185" },
    penghargaan: { label: "Penghargaan",    color: "#34d399" },
    organisasi:  { label: "Organisasi",     color: "#c084fc" }
  };

  // 2. DATA 18 FOTO — sesuaikan label [Cek Label], judul, tahun & keterangan aslimu
  const galleryData = [
    {
      src: "images/Dokumentasi 1.JPG",
      category: "himatronika", // [Cek Label] ubah ke "bem" / "organisasi" bila berbeda
      title: "Foto Bersama Pengurus",
      meta: "Dokumentasi kepengurusan organisasi",
      year: "2025",
      desc: "Isi nama kabinet/divisi dan peranmu pada foto kepengurusan ini."
    },
    {
      src: "images/Dokumentasi 2.JPG",
      category: "himatronika", // [Cek Label] ubah ke "bem" / "organisasi" bila berbeda
      title: "Formasi Pengurus Organisasi",
      meta: "Dokumentasi kebersamaan tim pengurus",
      year: "2025",
      desc: "Isi keterangan singkat mengenai kegiatan atau pelantikan pengurus ini."
    },
    {
      src: "images/Dokumentasi 3.jpg",
      category: "karate",
      title: "Latihan Bersama Karate",
      meta: "Sesi latihan teknik & fisik lapangan",
      year: "2025",
      desc: "Dokumentasi latihan bersama tim karate di lapangan terbuka."
    },
    {
      src: "images/Dokumentasi 4.jpg",
      category: "karate",
      title: "Turnamen & Festival Karate 2025",
      meta: "Dokumentasi kejuaraan karate di Bandung",
      year: "2025",
      desc: "Partisipasi pada Open Tournament & Festival Karate 2025."
    },
    {
      src: "images/Dokumentasi 5.jpeg",
      category: "penghargaan", // [Cek Label] sesuaikan kategori kegiatan ini
      title: "Penyerahan Plakat & Sertifikat",
      meta: "Momen apresiasi kegiatan",
      year: "2025",
      desc: "Isi nama acara dan pencapaian pada momen penyerahan plakat ini."
    },
    {
      src: "images/Dokumentasi 6.jpeg",
      category: "karate",
      title: "Senkaido Karate Series 8",
      meta: "Kejuaraan karate · Jakarta",
      year: "2026",
      desc: "Dokumentasi kejuaraan karate Senkaido Series 8 Tahun 2026 di Jakarta."
    },
    {
      src: "images/Dokumentasi 7.jpeg",
      category: "karate",
      title: "Dokumentasi Atlet Karate",
      meta: "Sesi dokumentasi seragam tanding",
      year: "2025",
      desc: "Momen persiapan atau selesai sesi latihan/kejuaraan karate."
    },
    {
      src: "images/Dokumentasi 8.jpeg",
      category: "penghargaan", // [Cek Label] sesuaikan nama lomba / acara
      title: "Penyerahan Penghargaan",
      meta: "Dokumentasi penerimaan apresiasi",
      year: "2025",
      desc: "Isi nama kompetisi, program, atau kategori penghargaan yang diraih."
    },
    {
      src: "images/Dokumentasi 9.jpeg",
      category: "karate",
      title: "Publikasi Kejurnas Karate",
      meta: "Dokumentasi kegiatan Kejuaraan Nasional",
      year: "2025",
      desc: "Tampilan publikasi acara Kejurnas Karate."
    },
    {
      src: "images/Dokumentasi 10.jpeg",
      category: "karate",
      title: "Tim Peraih Medali Karate",
      meta: "Foto bersama peraih medali & piagam",
      year: "2025",
      desc: "Kebersamaan atlet dan pelatih bersama medali serta sertifikat kejuaraan."
    },
    {
      src: "images/Dokumentasi 11.jpeg",
      category: "organisasi", // [Cek Label] ubah ke "bem" / "himatronika" / "penghargaan"
      title: "Penyerahan Sertifikat Kegiatan",
      meta: "Apresiasi kepesertaan / kepanitiaan",
      year: "2025",
      desc: "Isi nama kegiatan atau seminar pada momen ini."
    },
    {
      src: "images/Dokumentasi 12.jpeg",
      category: "organisasi", // [Cek Label] ubah sesuai kegiatan sebenarnya
      title: "Dokumentasi Kegiatan Ruangan",
      meta: "Aktivitas kampus / organisasi",
      year: "2025",
      desc: "Sesuaikan judul dan penjelasan sesuai kegiatan pada foto ini."
    },
    {
      src: "images/Dokumentasi 13.jpeg",
      category: "bem", // [Cek Label] ubah ke "himatronika" / "organisasi" bila berbeda
      title: "Kegiatan Besar di Auditorium",
      meta: "Foto bersama peserta & panitia",
      year: "2025",
      desc: "Isi nama acara besar, seminar, atau musyawarah yang dilaksanakan."
    },
    {
      src: "images/Dokumentasi 14.jpeg",
      category: "organisasi", // [Cek Label] ubah ke "bem" / "himatronika" bila berbeda
      title: "Kegiatan Tim Luar Ruang",
      meta: "Dokumentasi kebersamaan & lapangan",
      year: "2025",
      desc: "Isi nama acara luar ruang sesuai tulisan pada spanduk kegiatan."
    },
    {
      src: "images/Dokumentasi 15.jpeg",
      category: "karate",
      title: "YASPI National Open Karate",
      meta: "Series 3 · Kejuaraan Nasional Karate",
      year: "2025",
      desc: "Dokumentasi YASPI National Open Karate Championship Series 3 Tahun 2025."
    },
    {
      src: "images/dokumentasi 1  (4).jpg",
      altSrc: "images/dokumentasi 1 (4).jpg", // cadangan 1 spasi dari data-alt lama
      category: "karate",
      title: "UPI Karate Cup V 2025",
      meta: "Gymnasium UPI Bandung · 1 Juni 2025",
      year: "2025",
      desc: "National Open Tournament & Festival UPI Karate Cup V 2025."
    },
    {
      src: "images/dokumentasi 1  (12).jpg",
      altSrc: "images/dokumentasi 1 (12).jpg", // cadangan 1 spasi dari data-alt lama
      category: "organisasi", // [Cek Label] ubah sesuai isi foto ke-17
      title: "Dokumentasi Kegiatan 17",
      meta: "Sesuaikan keterangan singkat",
      year: "2025",
      desc: "Sesuaikan deskripsi kegiatan untuk file dokumentasi 1 (12).jpg."
    },
    {
      src: "images/as.jpg",
      category: "organisasi", // [Cek Label] ubah sesuai isi foto as.jpg
      title: "Dokumentasi Tambahan",
      meta: "Sesuaikan keterangan singkat",
      year: "2025",
      desc: "Sesuaikan deskripsi kegiatan untuk file as.jpg."
    }
  ];

  const EXT_CANDIDATES = [".jpg", ".JPG", ".jpeg", ".JPEG", ".png", ".PNG"];

  function attachFallback(imgEl, item, onAllFailed) {
    const candidates = [];
    const pushUnique = (path) => {
      if (path && !candidates.includes(path)) candidates.push(path);
    };

    const bases = [item.src];
    if (item.altSrc) bases.push(item.altSrc);

    bases.forEach((fullPath) => {
      pushUnique(fullPath);
      const match = fullPath.match(/^(.*?)(\.[^./\\]+)$/);
      const base = match ? match[1] : fullPath;
      EXT_CANDIDATES.forEach((ext) => pushUnique(base + ext));
    });

    const startSrc = item._resolvedSrc || item.src;
    const queue = candidates.filter((p) => p !== startSrc);
    let attempt = 0;

    imgEl.onload = function () {
      item._resolvedSrc = imgEl.getAttribute("src") || imgEl.currentSrc || imgEl.src;
    };

    imgEl.onerror = function () {
      if (attempt < queue.length) {
        imgEl.src = queue[attempt++];
      } else {
        imgEl.onerror = null;
        if (typeof onAllFailed === "function") onAllFailed();
      }
    };
  }

  const filtersEl = document.getElementById("docFilters");
  const gridEl = document.getElementById("docGrid");
  const totalBadgeEl = document.getElementById("docTotalBadge");
  const lb = document.getElementById("docLightbox");

  if (!filtersEl || !gridEl || !totalBadgeEl || !lb) return;

  const lbImg = document.getElementById("docLbImg");
  const lbBadge = document.getElementById("docLbBadge");
  const lbYear = document.getElementById("docLbYear");
  const lbCounter = document.getElementById("docLbCounter");
  const lbTitle = document.getElementById("docLbTitle");
  const lbDesc = document.getElementById("docLbDesc");
  const lbClose = document.getElementById("docLbClose");
  const lbPrev = document.getElementById("docLbPrev");
  const lbNext = document.getElementById("docLbNext");

  let activeFilter = "all";
  let filteredItems = galleryData.slice();
  let activeIndex = 0;

  function getCategoryInfo(key) {
    return DOC_CATEGORIES[key] || { label: key, color: "#94a3b8" };
  }

  function countByCategory(key) {
    if (key === "all") return galleryData.length;
    return galleryData.filter((item) => item.category === key).length;
  }

  function renderFilters() {
    filtersEl.innerHTML = "";
    Object.keys(DOC_CATEGORIES).forEach((key) => {
      const count = countByCategory(key);
      if (key !== "all" && count === 0) return;

      const info = DOC_CATEGORIES[key];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "doc-filter-btn" + (activeFilter === key ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", activeFilter === key ? "true" : "false");

      if (key !== "all") {
        const dot = document.createElement("span");
        dot.className = "doc-filter-dot";
        dot.style.backgroundColor = info.color;
        btn.appendChild(dot);
      }

      btn.appendChild(document.createTextNode(info.label));

      const countSpan = document.createElement("span");
      countSpan.className = "doc-filter-count";
      countSpan.textContent = String(count);
      btn.appendChild(countSpan);

      btn.addEventListener("click", () => {
        activeFilter = key;
        renderFilters();
        renderGrid();
      });

      filtersEl.appendChild(btn);
    });
  }

  function renderGrid() {
    filteredItems =
      activeFilter === "all"
        ? galleryData
        : galleryData.filter((item) => item.category === activeFilter);

    totalBadgeEl.textContent = `${galleryData.length} Dokumentasi`;
    gridEl.innerHTML = "";

    filteredItems.forEach((item, idx) => {
      const info = getCategoryInfo(item.category);

      const card = document.createElement("button");
      card.type = "button";
      card.className = "doc-card";
      card.addEventListener("click", () => openLightbox(idx));

      const thumb = document.createElement("div");
      thumb.className = "doc-thumb";

      const img = document.createElement("img");
      img.alt = item.title;
      img.loading = "lazy";
      if (item.pos) img.style.objectPosition = item.pos;
      attachFallback(img, item, () => {
        img.remove();
        const fallback = document.createElement("div");
        fallback.className = "doc-img-fallback";
        fallback.textContent = "Gambar tidak ditemukan: " + item.src;
        thumb.appendChild(fallback);
      });
      img.src = item._resolvedSrc || item.src;
      thumb.appendChild(img);

      const badge = document.createElement("span");
      badge.className = "doc-badge";
      const bDot = document.createElement("span");
      bDot.className = "doc-badge-dot";
      bDot.style.backgroundColor = info.color;
      badge.appendChild(bDot);
      badge.appendChild(document.createTextNode(info.label));
      thumb.appendChild(badge);

      const zoom = document.createElement("span");
      zoom.className = "doc-zoom-hint";
      zoom.setAttribute("aria-hidden", "true");
      zoom.innerHTML =
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>';
      thumb.appendChild(zoom);

      if (item.year) {
        const year = document.createElement("span");
        year.className = "doc-year";
        year.textContent = item.year;
        thumb.appendChild(year);
      }

      const body = document.createElement("div");
      body.className = "doc-body";

      const title = document.createElement("h4");
      title.className = "doc-card-title";
      title.textContent = item.title;

      const meta = document.createElement("p");
      meta.className = "doc-card-meta";
      meta.textContent = item.meta;

      body.appendChild(title);
      body.appendChild(meta);

      card.appendChild(thumb);
      card.appendChild(body);
      gridEl.appendChild(card);
    });
  }

  function updateLightbox() {
    const item = filteredItems[activeIndex];
    if (!item) return;
    const info = getCategoryInfo(item.category);

    attachFallback(lbImg, item);
    lbImg.removeAttribute("src");
    lbImg.src = item._resolvedSrc || item.src;
    lbImg.alt = item.title;

    lbBadge.innerHTML = "";
    const dot = document.createElement("span");
    dot.className = "doc-badge-dot";
    dot.style.backgroundColor = info.color;
    lbBadge.appendChild(dot);
    lbBadge.appendChild(document.createTextNode(info.label));

    lbYear.textContent = item.year || "";
    lbYear.style.display = item.year ? "inline-flex" : "none";
    lbCounter.textContent = `${activeIndex + 1} / ${filteredItems.length}`;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc || item.meta || "";
  }

  function openLightbox(idx) {
    activeIndex = idx;
    updateLightbox();
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function stepLightbox(dir) {
    activeIndex = (activeIndex + dir + filteredItems.length) % filteredItems.length;
    updateLightbox();
  }

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => stepLightbox(-1));
  lbNext.addEventListener("click", () => stepLightbox(1));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  renderFilters();
  renderGrid();
})();