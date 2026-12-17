const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');

menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});

const theme = document.querySelector('#theme');

try {
  document.body.classList.toggle('darkmode', localStorage.getItem('theme') === 'dark');
} catch (e) {}

theme.addEventListener('click', () => {
  const dark = document.body.classList.toggle('darkmode');
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch (e) {}
});

// Isi ID GA4 milik Anda untuk mengaktifkan analytics.
const GA_ID = '';

if (/^G-[A-Z0-9]+$/.test(GA_ID)) {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.append(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag('js', new Date());
  gtag('config', GA_ID);
}
