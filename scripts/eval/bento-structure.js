(function () {
  var g = document.querySelector('[class*="minmax(160px"]');
  if (!g) return "not found";
  var parent = g.parentElement;
  var out = [];
  out.push(
    "PARENT: " +
      parent.tagName +
      " cls=" +
      String(parent.className).slice(0, 160) +
      " children=" +
      parent.children.length
  );
  Array.prototype.forEach.call(parent.children, function (ch, i) {
    out.push(
      "--- child " +
        i +
        ": " +
        ch.tagName +
        " cls=" +
        String(ch.className).slice(0, 150) +
        " grandkids=" +
        ch.children.length
    );
    Array.prototype.forEach.call(ch.children, function (gc, j) {
      if (j < 4)
        out.push(
          "     ." +
            j +
            ": " +
            gc.tagName +
            " cls=" +
            String(gc.className).slice(0, 140) +
            " text=" +
            (gc.textContent || "").trim().slice(0, 60)
        );
    });
  });
  return out.join("\n");
})();
