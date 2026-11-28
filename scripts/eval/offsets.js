(function () {
  var main = document.querySelector("main") || document.body;
  var out = [];
  Array.prototype.forEach.call(main.children, function (el, i) {
    var r = el.getBoundingClientRect();
    var y = r.top + window.scrollY;
    var txt = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60);
    out.push(i + " y=" + Math.round(y) + " h=" + Math.round(r.height) + "  " + txt);
  });
  var f = document.querySelector("footer");
  if (f) {
    var fr = f.getBoundingClientRect();
    out.push("FOOTER y=" + Math.round(fr.top + window.scrollY) + " h=" + Math.round(fr.height));
  }
  return out.join("\n");
})();
