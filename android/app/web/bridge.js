// Draait als eerste in de app en verbindt de pagina met Android (MainActivity.java).
(() => {
  const app = window.KnorrieApp;
  if (!app) return;

  // Spaargeld staat dubbel: in de pagina en bij Android. Zo raakt niets kwijt
  // als de app meteen na een storting wordt weggeveegd.
  const { setItem, removeItem } = Storage.prototype;
  try {
    const saved = JSON.parse(app.load());
    for (const k in saved) setItem.call(localStorage, k, saved[k]);
  } catch (e) { console.warn(e); }
  Storage.prototype.setItem = function (k, v) {
    if (this === localStorage) app.save(String(k), String(v));
    setItem.call(this, k, v);
  };
  Storage.prototype.removeItem = function (k) {
    if (this === localStorage) app.remove(String(k));
    removeItem.call(this, k);
  };

  window.knorrieInsets = (top, bottom) => {
    const s = document.documentElement.style;
    s.setProperty('--app-inset-top', top + 'px');
    s.setProperty('--app-inset-bottom', bottom + 'px');
  };

  // De app is al geïnstalleerd en schermvullend: die knoppen zijn hier niet nodig
  Object.defineProperty(navigator, 'standalone', { value: true });
  delete Element.prototype.requestFullscreen;
  delete Element.prototype.webkitRequestFullscreen;
})();
