/* Comparateur « vision normale / vision avec le trouble »
   - La moitié gauche montre la vision normale, la droite la vision modifiée.
   - La séparation suit la souris (ou le doigt), sans aucune animation.
   - Au clavier : flèches gauche / droite. */
document.querySelectorAll(".compare").forEach(function (figure) {
  var stage = figure.querySelector(".compare__stage");
  var base = stage.querySelector(".compare__base");

  // Copie de la scène, à laquelle on applique l'effet du trouble visuel
  var after = document.createElement("div");
  after.className = "compare__after";
  after.setAttribute("aria-hidden", "true");
  var clone = base.cloneNode(true);
  clone.classList.add("fx-" + figure.dataset.effect);
  after.appendChild(clone);
  base.after(after);

  var focus = figure.dataset.mode === "focus";
  if (focus) stage.classList.add("compare__stage--focus");

  function setPos(percent) {
    percent = Math.max(0, Math.min(100, percent));
    stage.style.setProperty("--pos", percent + "%");
    if (focus) {
      // Mise au point façon appareil photo : net seulement vers 60 %, flou de part et d'autre
      var ecart = Math.max(0, Math.abs(percent - 60) - 4);
      stage.style.setProperty("--flou", (ecart * 0.11).toFixed(2) + "px");
    }
    stage.setAttribute("aria-valuenow", Math.round(percent));
  }

  function fromEvent(e) {
    var r = stage.getBoundingClientRect();
    setPos(((e.clientX - r.left) / r.width) * 100);
  }

  stage.addEventListener("pointermove", fromEvent);
  stage.addEventListener("pointerdown", fromEvent);
  stage.addEventListener("keydown", function (e) {
    var now = parseFloat(stage.getAttribute("aria-valuenow"));
    if (e.key === "ArrowLeft") { setPos(now - 5); e.preventDefault(); }
    if (e.key === "ArrowRight") { setPos(now + 5); e.preventDefault(); }
  });

  setPos(focus ? 10 : 50);
});

/* Onglets : Vertiges / Amétropie / Vision des couleurs
   - Un clic affiche le thème choisi, sans animation.
   - Au clavier : flèches gauche / droite entre les onglets.
   - L'adresse de la page garde le thème (#vision-double, #ametropie, #couleurs). */
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".vision-tabs__tab"));
  if (!tabs.length) return;

  function show(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () {
      show(tab);
      history.replaceState(null, "", "#" + tab.getAttribute("aria-controls"));
    });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (next) { e.preventDefault(); show(next, true); next.click(); }
    });
  });

  var fromHash = tabs.filter(function (t) { return "#" + t.getAttribute("aria-controls") === location.hash; })[0];
  show(fromHash || tabs[0]);
})();
