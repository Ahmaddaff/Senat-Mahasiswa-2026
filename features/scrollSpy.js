function initScrollSpy() {
  const ids = ['legislasi', 'aspirasi', 'agenda', 'struktur'];
  const links = Array.from(document.querySelectorAll('nav a[href^="#"]'));
  addEventListener('scroll', () => {
    let aktif = '';
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 140) aktif = id;
    }
    links.forEach(a => {
      const on = a.getAttribute('href') === '#' + aktif;
      a.classList.toggle('text-blue-800', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }, { passive: true });
}
