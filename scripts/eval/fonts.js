(function () {
  function fontOf(el) {
    if (!el) return "MISSING";
    var cs = getComputedStyle(el);
    var ff = cs.fontFamily.split(",")[0].replace(/["']/g, "");
    var w = cs.fontWeight;
    var fs = cs.fontSize;
    var loaded = document.fonts.check('16px "' + ff + '"');
    return ff + " w" + w + " " + fs + (loaded ? " [loaded]" : " [NOT-loaded]");
  }
  var giant = document.querySelector("h1") || document.querySelector("[class*=name]");
  var serifSpan = document.querySelector("span.font-serif, .font-serif, [class*=nyght]");
  var body = document.body;
  var navLabel = document.querySelector(".pill-label");
  return (
    "GIANT-H1: " +
    fontOf(giant) +
    "\nSERIF-SPAN: " +
    fontOf(serifSpan) +
    "\nBODY: " +
    fontOf(body) +
    "\nNAV-LABEL: " +
    fontOf(navLabel) +
    "\nFONTS-LIST: " +
    Array.from(document.fonts)
      .map(function (f) {
        return f.family.replace(/["']/g, "") + ":" + f.weight + ":" + f.style;
      })
      .slice(0, 14)
      .join(" | ")
  );
})();
