// Le bouton tourne vers le service lu, ou vers celui que l'on survole.
(() => {
  const cadran = document.querySelector('.cadran');
  const liens = [...cadran.querySelectorAll('a[data-a]')];
  let lu = null;
  const tourner = lien => cadran.style.setProperty('--a', (lien ? lien.dataset.a : 0) + 'deg');
  const suivre = () => {
    const ligne = innerHeight * 0.5;
    let actif = null;
    for (const s of document.querySelectorAll('.service'))
      if (s.getBoundingClientRect().top < ligne) actif = s.id;
    const lien = liens.find(l => l.getAttribute('href') === '#' + actif) || null;
    if (lien === lu) return;
    lu = lien;
    liens.forEach(l => l === lu ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
    tourner(lu);
  };
  liens.forEach(l => {
    for (const e of ['pointerenter', 'focus']) l.addEventListener(e, () => tourner(l));
    for (const e of ['pointerleave', 'blur']) l.addEventListener(e, () => tourner(lu));
  });
  addEventListener('scroll', suivre, { passive: true });
  addEventListener('resize', suivre);
  suivre();
})();
