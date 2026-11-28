(function () {
  var main = document.querySelector("main") || document.body;
  var out = [];
  // top-level sections: direct children of main, or section tags
  var els = main.querySelectorAll(":scope > *, section, div[id]");
  var seen = new Set();
  Array.prototype.forEach.call(els, function (el) {
    if (el.tagName !== "SECTION" && el.tagName !== "DIV") return;
    var id = el.id || "";
    var cls = String(el.className).slice(0, 90);
    var key = el.tagName + cls;
    if (seen.has(key)) return;
    seen.add(key);
    var txt = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 70);
    var r = el.getBoundingClientRect();
    out.push(
      el.tagName +
        " id=" +
        id +
        " h=" +
        Math.round(r.height) +
        " cls=" +
        cls +
        "\n    txt: " +
        txt
    );
  });
  return out.slice(0, 60).join("\n");
})();
