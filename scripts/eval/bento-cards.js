(function () {
  var main = document.querySelector("main") || document.body;
  var bento = null;
  main.querySelectorAll(":scope > div").forEach(function (el) {
    if (!bento && String(el.className).indexOf("min-h-screen bg-transparent") >= 0)
      bento = el;
  });
  if (!bento) return "bento not found";
  var canvas = bento.querySelector(":scope > div > div");
  if (!canvas) return "canvas not found";
  var cards = canvas.querySelectorAll(":scope > div");
  var out = [];
  cards.forEach(function (c, i) {
    out.push("===== CARD " + i + " =====");
    out.push(c.outerHTML.slice(0, 2600));
    out.push("");
  });
  return out.join("\n");
})();
