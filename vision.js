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

  function setPos(percent) {
    percent = Math.max(0, Math.min(100, percent));
    stage.style.setProperty("--pos", percent + "%");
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

  setPos(50);
});
