/* =========================================================
   Portofolio - Muhammad Farrel Ferdian Putra
   JavaScript: navigasi, animasi scroll, filter, modal, form
   ========================================================= */

/* ---------------------------------------------------------
   PENGATURAN GITHUB
   Cukup ganti username di bawah dengan username GitHub Anda.
   - Source Code : https://github.com/wwwfarelferdian-arch/portofolio-mahasiswa
   - Live Demo   : https://USERNAME.github.io/portofolio-mahasiswa/ (GitHub Pages)
   Nama repo diambil dari atribut data-repo di index.html.
   Untuk link demo khusus (mis. Figma atau hosting PHP), isi data-demo.
   --------------------------------------------------------- */
const GITHUB_USERNAME = "wwwfarelferdian-arch";
const PORTFOLIO_REPO = "portfolio-mahasiswa";

function githubRepoUrl(repo) {
  return "https://github.com/" + GITHUB_USERNAME + "/" + repo;
}
function githubPagesUrl(repo) {
  return "https://" + GITHUB_USERNAME.toLowerCase() + ".github.io/" + repo + "/";
}

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 0. Pasang link Demo & Source Code GitHub ---------- */
  document.querySelectorAll(".btn-detail").forEach(function (btn) {
    const repo = btn.dataset.repo;
    const actions = btn.closest(".project-actions");
    actions.querySelector(".link-demo").href = btn.dataset.demo || githubPagesUrl(repo);
    actions.querySelector(".link-source").href = githubRepoUrl(repo);
  });
  document.querySelectorAll(".link-github-profile").forEach(function (a) {
    a.href = "https://github.com/" + GITHUB_USERNAME;
  });
  document.querySelectorAll(".link-portfolio-repo").forEach(function (a) {
    a.href = githubRepoUrl(PORTFOLIO_REPO);
  });

  const navbar = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll("#mainNav .nav-link");
  const navMenu = document.getElementById("navMenu");
  const sections = document.querySelectorAll("section[id]");
  const backToTop = document.getElementById("backToTop");

  /* ---------- 1. Navbar: bayangan, link aktif, tombol ke atas ---------- */
  function onScroll() {
    const y = window.scrollY;

    navbar.classList.toggle("scrolled", y > 50);
    backToTop.classList.toggle("show", y > 400);

    // Tandai menu sesuai section yang sedang terlihat
    let current = "home";
    sections.forEach(function (sec) {
      if (y >= sec.offsetTop - 120) current = sec.id;
    });
    // Jika sudah di paling bawah halaman, aktifkan section terakhir
    if (window.innerHeight + y >= document.body.scrollHeight - 2) {
      current = sections[sections.length - 1].id;
    }
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", onScroll);
  onScroll();

  /* ---------- 2. Tutup menu HP setelah link diklik ---------- */
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (navMenu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });

  /* ---------- 3. Efek mengetik sederhana di Home ---------- */
  const typingEl = document.getElementById("typing");
  const words = ["Sistem Informasi", "Web Developer Pemula", "Analis Sistem"];
  let wordIndex = 0;
  let charIndex = words[0].length;
  let deleting = true;

  function typeLoop() {
    const word = words[wordIndex];
    if (deleting) {
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    } else {
      charIndex++;
      if (charIndex === words[wordIndex].length) {
        deleting = true;
        typingEl.textContent = words[wordIndex];
        setTimeout(typeLoop, 2000); // jeda saat kata selesai
        return;
      }
    }
    typingEl.textContent = (deleting ? word : words[wordIndex]).substring(0, charIndex);
    setTimeout(typeLoop, deleting ? 50 : 90);
  }
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typingEl && !reduceMotion) setTimeout(typeLoop, 2000);

  /* ---------- 4. Animasi muncul saat scroll + progress bar skill ---------- */
  const fadeEls = document.querySelectorAll(".fade-up");
  const bars = document.querySelectorAll(".progress-bar");

  function fillBars() {
    bars.forEach(function (bar) { bar.style.width = bar.dataset.width + "%"; });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    fadeEls.forEach(function (el) { observer.observe(el); });

    const skillSection = document.getElementById("skills");
    const barObserver = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        fillBars();
        barObserver.disconnect();
      }
    }, { threshold: 0.2 });
    barObserver.observe(skillSection);
  } else {
    // Browser lama: tampilkan semuanya langsung
    fadeEls.forEach(function (el) { el.classList.add("visible"); });
    fillBars();
  }

  /* ---------- 5. Filter project ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      projectItems.forEach(function (item) {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("hide", !match);
        if (match) item.classList.add("visible");
      });
    });
  });

  /* ---------- 6. Modal detail project ---------- */
  const modalEl = document.getElementById("projectModal");
  document.querySelectorAll(".btn-detail").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.getElementById("modalTitle").textContent = btn.dataset.title;
      document.getElementById("modalImg").src = btn.dataset.img;
      document.getElementById("modalImg").alt = btn.dataset.title;
      document.getElementById("modalDesc").textContent = btn.dataset.desc;
      document.getElementById("modalTech").textContent = btn.dataset.tech;
      document.getElementById("modalDemo").href = btn.dataset.demo || githubPagesUrl(btn.dataset.repo);
      document.getElementById("modalSource").href = githubRepoUrl(btn.dataset.repo);
      if (window.bootstrap) {
        bootstrap.Modal.getOrCreateInstance(modalEl).show();
      }
    });
  });

  /* ---------- 7. Validasi form kontak ---------- */
  const form = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    formAlert.classList.add("d-none");

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    const name = document.getElementById("name").value.trim();
    formAlert.textContent = "Terima kasih, " + name +
      "! Pesan Anda sudah tervalidasi. (Catatan: form ini masih demo dan belum terhubung ke server/email.)";
    formAlert.classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
  });

  /* ---------- 8. Tahun otomatis di footer ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
