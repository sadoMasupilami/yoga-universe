// Menü auf schmalen Bildschirmen
const knopf = document.querySelector('.menue-knopf');
const menue = document.getElementById('menue');
const menueSetzen = (offen) => {
  menue.classList.toggle('offen', offen);
  knopf.setAttribute('aria-expanded', offen);
};
knopf.addEventListener('click', () => menueSetzen(!menue.classList.contains('offen')));
menue.addEventListener('click', (e) => e.target.closest('a') && menueSetzen(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menue.classList.contains('offen')) { menueSetzen(false); knopf.focus(); }
});
document.addEventListener('click', (e) => { if (!e.target.closest('.kopf')) menueSetzen(false); });
document.querySelector('.kopf').addEventListener('focusout', (e) => {
  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) menueSetzen(false);
});

document.getElementById('jahr').textContent = new Date().getFullYear();

// Sonnengruß: zwölf Haltungen, ein Umlauf, ein Atemzug pro Schritt
const start = document.querySelector('.start');
const haltungen = [...start.querySelectorAll('.rad li')];
const wort = start.querySelector('.atemwort');
const name = start.querySelector('.haltung');
const ansage = start.querySelector('[data-ansage]');
const lauf = start.querySelector('[data-lauf]');
const ATEM = { ein: 'Einatmen', aus: 'Ausatmen', halt: 'Atem halten' };
const DAUER = 4800;
const ruhig = matchMedia('(prefers-reduced-motion: reduce)');

let jetzt = 1;                 // beginnt mit den gestreckten Armen
let laeuft = !ruhig.matches;
let sichtbar = true;
let uhr;

const zeigen = (ziel, ansagen) => {
  const n = haltungen.length;
  jetzt = (ziel + n) % n;
  haltungen.forEach((li, i) => {
    const o = ((i - jetzt + n + n / 2) % n) - n / 2;   // Abstand zur obersten Haltung, -6 … 5
    li.style.setProperty('--o', o);
    li.classList.toggle('fern', Math.abs(o) > 3);
  });
  const li = haltungen[jetzt];
  const deutsch = li.querySelector('b').textContent;
  start.dataset.atem = li.dataset.atem;
  wort.textContent = ATEM[li.dataset.atem];
  name.querySelector('strong').textContent = deutsch;
  name.querySelector('span').textContent = li.dataset.sanskrit;
  if (ansagen) ansage.textContent = `Schritt ${jetzt + 1} von ${n}: ${deutsch}, ${ATEM[li.dataset.atem]}`;
};
// Die letzte und die erste Haltung sind gleich: Im Umlauf folgt auf Ausatmen direkt wieder Einatmen
const weiter = () => zeigen(jetzt === haltungen.length - 1 ? 1 : jetzt + 1);
const takt = () => {
  clearInterval(uhr);
  if (laeuft && sichtbar && !document.hidden) uhr = setInterval(weiter, DAUER);
  start.classList.toggle('ruht', !laeuft);
  document.documentElement.classList.toggle('steht', !laeuft);   // hält auch Wellen und Umlauf an
  lauf.setAttribute('aria-label', laeuft ? 'Bewegung anhalten' : 'Bewegung abspielen');
};
const springen = (ziel) => { laeuft = false; zeigen(ziel, true); takt(); };

start.querySelectorAll('[data-zu]').forEach((b) => b.addEventListener('click', () => springen(jetzt + Number(b.dataset.zu))));
haltungen.forEach((li, i) => li.addEventListener('click', () => springen(i)));
lauf.addEventListener('click', () => { laeuft = !laeuft; if (laeuft) weiter(); takt(); });
document.addEventListener('visibilitychange', takt);
ruhig.addEventListener('change', () => { if (ruhig.matches) { laeuft = false; takt(); } });
new IntersectionObserver(([e]) => { sichtbar = e.isIntersecting; takt(); }).observe(start.querySelector('.bahn'));

requestAnimationFrame(() => { start.dataset.atem = 'ein'; });
takt();
