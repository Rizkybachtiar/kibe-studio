// 1. Filter Kategori Proyek
const filterButtons = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;

    workCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

// 2. Data Detail Proyek untuk Pop-up Modal
const projectData = {
  kibelink: {
    category: 'Coding',
    title: 'KibeLink & Vault',
    desc: 'Web hub pribadi super ringan untuk mengumpulkan tautan sosial media, referensi coding, dan catatan cepat dalam satu tampilan gelap yang rapi dan responsif.',
    tags: ['HTML5', 'CSS3', 'JavaScript Native', 'VS Code'],
    link: 'https://rizkybachtiar.github.io/kibelink-vault/'
  },
  graffiti: {
    category: 'Graffiti',
    title: 'Street Lettering Series',
    desc: 'Eksplorasi gaya tipografi jalanan, bentuk huruf tajam, dan kombinasi warna neon kontras tinggi untuk sketsa manual maupun aset digital.',
    tags: ['Street Art', 'Lettering', 'Canva', 'Color Palette'],
    link: '#'
  },
  kibegeming: {
    category: 'Content',
    title: 'Kibe Geming Highlights',
    desc: 'Produksi video pendek format vertikal 9:16 berisi momen terbaik gaming untuk YouTube Shorts, TikTok, dan Instagram Reels dengan potongan cepat.',
    tags: ['CapCut', '9:16 Vertical', 'YouTube Shorts', 'TikTok'],
    link: '#'
  },
  practice: {
    category: 'Coding',
    title: 'Mobile & Web Practice',
    desc: 'Kumpulan eksperimen dan latihan pemrograman lintas platform mulai dari tampilan aplikasi mobile Flutter, logika dasar Python, hingga web statis.',
    tags: ['Flutter / Dart', 'Python', 'HTML/CSS', 'UI Practice'],
    link: '#'
  }
};

// 3. Logika Buka & Tutup Modal
const modal = document.getElementById('projectModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalDismiss = document.getElementById('modalDismiss');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalTags = document.getElementById('modalTags');
const modalLink = document.getElementById('modalLink');

function openModal(key) {
  const data = projectData[key];
  if (!data) return;

  modalCategory.textContent = data.category;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.desc;
  modalLink.href = data.link;

  modalTags.innerHTML = data.tags
    .map((tag) => `<span class="modal-tag">${tag}</span>`)
    .join('');

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.open-modal-btn').forEach((btn) => {
  btn.addEventListener('click', () => openModal(btn.dataset.project));
});

[modalBackdrop, modalClose, modalDismiss].forEach((el) => {
  el.addEventListener('click', closeModal);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
  }
});

// 4. Toggle Mode Gelap & Terang (tersimpan otomatis di browser)
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('kibe-theme');

if (savedTheme === 'light') {
  document.documentElement.setAttribute('data-theme', 'light');
  if (themeToggle) themeToggle.textContent = 'Gelap';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('kibe-theme', 'dark');
      themeToggle.textContent = 'Terang';
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('kibe-theme', 'light');
      themeToggle.textContent = 'Gelap';
    }
  });
}

// 5. Tombol Salin Email (Copy to Clipboard)
const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', () => {
    const email = copyEmailBtn.dataset.email;
    navigator.clipboard.writeText(email).then(() => {
      copyEmailBtn.textContent = 'Tersalin!';
      setTimeout(() => {
        copyEmailBtn.textContent = 'Salin';
      }, 1800);
    });
  });
}

// 6. Jam Lokal WIB (Asia/Jakarta) di Footer
const localTimeEl = document.getElementById('localTime');
function updateLocalTime() {
  if (!localTimeEl) return;
  const now = new Date();
  const timeStr = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(now).replace('.', ':');
  localTimeEl.textContent = `${timeStr} WIB`;
}
updateLocalTime();
setInterval(updateLocalTime, 30000);

// 7. Animasi Fade-in Ringan saat Scroll
const revealTargets = document.querySelectorAll('.work-section, .about-section, .contact-section');
revealTargets.forEach((el) => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach((el) => observer.observe(el));

// 8. Pratinjau Gambar Otomatis di Pop-up Modal (opsional)
const modalImgEl = document.getElementById('modalImage');
document.querySelectorAll('.open-modal-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.project;
    const data = (typeof projectData !== 'undefined') ? projectData[key] : null;
    if (modalImgEl) {
      if (data && data.image) {
        modalImgEl.src = data.image;
        modalImgEl.alt = data.title || 'Pratinjau karya';
        modalImgEl.classList.remove('hidden');
      } else {
        modalImgEl.classList.add('hidden');
        modalImgEl.src = '';
      }
    }
  });
});

