document.addEventListener("DOMContentLoaded", () => {
  // 1. MENU HAMBURGER MOBILE (Aman tanpa error insertBefore)
  const navbars = document.querySelectorAll("header, .navbar");
  navbars.forEach((nav) => {
    const links = nav.querySelector("ul, .admin-nav-links, .nav-links, .menu");
    if (links && links.parentElement && !nav.querySelector(".hamburger-btn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hamburger-btn";
      btn.innerHTML = "☰ Menu";
      btn.style.cssText =
        "display:none; padding:6px 12px; background:#9E1B32; color:#fff; border:none; border-radius:6px; cursor:pointer; font-weight:600;";

      links.parentElement.insertBefore(btn, links);

      const handleResize = () => {
        if (window.innerWidth <= 768) {
          btn.style.display = "inline-block";
          links.style.display = "none";
        } else {
          btn.style.display = "none";
          links.style.display = "";
        }
      };

      btn.addEventListener("click", () => {
        const isHidden = links.style.display === "none";
        links.style.display = isHidden ? "flex" : "none";
        links.style.flexDirection = "column";
        links.style.gap = "8px";
      });

      window.addEventListener("resize", handleResize);
      handleResize();
    }
  });

  // 2. FILTER TAB KATEGORI (Untuk Halaman Admin & Pengguna)
  const filterTabs = document.querySelectorAll("[data-filter]");
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const category = tab.getAttribute("data-filter");
      const items = document.querySelectorAll("[data-category]");

      items.forEach((item) => {
        if (category === "all" || item.getAttribute("data-category") === category) {
          item.style.display = "";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  // 3. FILTER OTOMATIS UNTUK KATALOG MAHASISWA (Semua Acara, Seminar, Workshop, Lomba)
  const catalogKeywords = ["semua acara", "seminar", "workshop", "lomba"];
  const allElements = document.querySelectorAll("button, a, span, div");
  const catalogTabs = Array.from(allElements).filter((el) => {
    const text = el.textContent.trim().toLowerCase();
    return el.children.length === 0 && catalogKeywords.includes(text);
  });

  if (catalogTabs.length > 0) {
    catalogTabs.forEach((tab) => {
      tab.style.cursor = "pointer";
      tab.addEventListener("click", (e) => {
        e.preventDefault();

        // Reset warna semua tombol filter
        catalogTabs.forEach((t) => {
          t.classList.remove("active");
          t.style.backgroundColor = "#FFFFFF";
          t.style.color = "#374151";
          t.style.borderColor = "#E5E7EB";
        });

        // Beri warna merah marun UNTAG pada tombol yang diklik
        tab.classList.add("active");
        tab.style.backgroundColor = "#9E1B32";
        tab.style.color = "#FFFFFF";
        tab.style.borderColor = "#9E1B32";

        const selected = tab.textContent.trim().toLowerCase();
        const cards = document.querySelectorAll(
          ".grid-2 > *, .grid-3 > *, article, .event-card"
        );

        cards.forEach((card) => {
          // Jangan sembunyikan kartu sidebar filter
          if (card.textContent.includes("Filter Penyaringan")) return;

          const cardText = card.textContent.toLowerCase();
          if (selected === "semua acara" || cardText.includes(selected)) {
            card.style.display = "";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  // 4. PENCARIAN DATA DINAMIS
  const searchInputs = document.querySelectorAll("input[type='search'], input[placeholder*='Cari']");
  searchInputs.forEach((input) => {
    input.addEventListener("input", (e) => {
      const keyword = e.target.value.toLowerCase();
      const rows = document.querySelectorAll("tbody tr, .grid-2 > *, .grid-3 > *");
      rows.forEach((row) => {
        if (row.textContent.includes("Filter Penyaringan")) return;
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(keyword) ? "" : "none";
      });
    });
  });

  // 5. POP-UP MODAL DINAMIS
  const modalTriggers = document.querySelectorAll("[data-modal-target]");
  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = trigger.getAttribute("data-modal-target");
      const modal = document.getElementById(targetId);
      if (modal) modal.style.display = "flex";
    });
  });

  const modalClosers = document.querySelectorAll("[data-modal-close], .modal-overlay");
  modalClosers.forEach((closer) => {
    closer.addEventListener("click", (e) => {
      if (e.target === closer || closer.hasAttribute("data-modal-close")) {
        const modal = closer.closest(".modal, .modal-overlay") || document.querySelector(".modal-overlay[style*='flex']");
        if (modal) modal.style.display = "none";
      }
    });
  });

  // 6. AKSI SETUJUI / TOLAK ACARA PADA DASHBOARD ADMIN
  document.addEventListener("click", (e) => {
    if (e.target.matches(".btn-approve")) {
      const row = e.target.closest("tr");
      const badge = row?.querySelector(".status-badge");
      if (badge) {
        badge.textContent = "Disetujui";
        badge.style.background = "#dcfce7";
        badge.style.color = "#166534";
      }
      // Helper Notifikasi Toast Natural (Pengganti alert() bawaan browser)
  const showToast = (message, type = "success") => {
    const existing = document.querySelector(".untag-toast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.className = "untag-toast";
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: ${type === "error" ? "#991b1b" : "#1f2937"};
      color: #ffffff;
      padding: 12px 18px;
      border-radius: 10px;
      font-size: 13.5px;
      font-weight: 500;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
      z-index: 9999;
      transition: opacity 0.3s ease;
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  };
    }

    if (e.target.matches(".btn-reject")) {
      const row = e.target.closest("tr");
      const badge = row?.querySelector(".status-badge");
      if (badge) {
        badge.textContent = "Ditolak";
        badge.style.background = "#fee2e2";
        badge.style.color = "#991b1b";
      }
      // Helper Notifikasi Toast Natural (Pengganti alert() bawaan browser)
  const showToast = (message, type = "success") => {
    const existing = document.querySelector(".untag-toast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.className = "untag-toast";
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: ${type === "error" ? "#991b1b" : "#1f2937"};
      color: #ffffff;
      padding: 12px 18px;
      border-radius: 10px;
      font-size: 13.5px;
      font-weight: 500;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
      z-index: 9999;
      transition: opacity 0.3s ease;
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  };
    }
  });
});