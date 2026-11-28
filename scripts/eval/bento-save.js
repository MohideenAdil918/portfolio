(function () {
  var main = document.querySelector("main") || document.body;
  var bento = null;
  main.querySelectorAll(":scope > div").forEach(function (el) {
    if (!bento && String(el.className).indexOf("min-h-screen bg-transparent") >= 0)
      bento = el;
  });
  var canvas = bento.querySelector(":scope > div > div");
  var cards = canvas.querySelectorAll(":scope > div");
  window.__bentoCards = [];
  cards.forEach(function (c, i) {
    window.__bentoCards.push(c.outerHTML);
  });
  return "saved " + window.__bentoCards.length + " cards, lens: " + window.__bentoCards.map(function(h){return h.length;}).join(",");
})();
