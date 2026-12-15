/* Großansicht: Klick auf ein Bild öffnet es groß. Schließen per Klick oder Esc,
   Blättern mit den Pfeiltasten. Keine externen Dateien, keine Cookies. */
(function () {
  var bilder = Array.prototype.slice.call(document.querySelectorAll('.mosaik figure img, .quer figure img'));
  if (!bilder.length) return;

  var box = document.createElement('div');
  box.className = 'lightbox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');

  var bild = document.createElement('img');
  var text = document.createElement('p');
  box.appendChild(bild);
  box.appendChild(text);
  document.body.appendChild(box);

  var aktuell = 0;

  function zeige(i) {
    aktuell = (i + bilder.length) % bilder.length;
    var b = bilder[aktuell];
    bild.src = b.currentSrc || b.src;
    bild.alt = b.alt;
    text.textContent = b.getAttribute('data-caption') || '';
    box.hidden = false;
  }

  function schliesse() {
    box.hidden = true;
    bild.removeAttribute('src');
  }

  bilder.forEach(function (b, i) {
    b.addEventListener('click', function () { zeige(i); });
  });

  box.addEventListener('click', schliesse);

  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') schliesse();
    else if (e.key === 'ArrowRight') zeige(aktuell + 1);
    else if (e.key === 'ArrowLeft') zeige(aktuell - 1);
  });
})();

/* Querformat: Mausrad scrollt die Seite seitlich */
(function () {
  var q = document.querySelector('.quer');
  if (!q) return;
  q.addEventListener('wheel', function (e) {
    if (window.innerWidth <= 900 || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    var vorher = q.scrollLeft;
    q.scrollLeft += e.deltaY;
    if (q.scrollLeft !== vorher) e.preventDefault();
  }, { passive: false });
})();
