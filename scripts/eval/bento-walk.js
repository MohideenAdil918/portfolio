(function () {
  var main = document.querySelector("main") || document.body;
  var bento = null;
  main.querySelectorAll(":scope > div").forEach(function (el) {
    if (!bento && String(el.className).indexOf("min-h-screen bg-transparent") >= 0)
      bento = el;
  });
  if (!bento) return "bento not found";
  var out = [];
  out.push(
    "BENTO ROOT cls=" + String(bento.className).slice(0, 200) + " children=" + bento.children.length
  );
  function walk(el, depth) {
    if (depth > 5) return;
    var ind = new Array(depth + 1).join("  ");
    Array.prototype.forEach.call(el.children, function (ch) {
      var cls = String(ch.className).slice(0, 120);
      var txt = (ch.children.length === 0 ? (ch.textContent || "").trim().replace(/\s+/g, " ").slice(0, 50) : "");
      out.push(ind + ch.tagName + " " + cls + (txt ? "  >> " + txt : ""));
      walk(ch, depth + 1);
    });
  }
  walk(bento, 0);
  return out.join("\n");
})();
