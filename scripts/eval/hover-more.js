(function () {
  var btns = document.querySelectorAll("ul li button.nav-pill");
  var more = null;
  btns.forEach(function (b) {
    if ((b.textContent || "").indexOf("More") >= 0) more = b;
  });
  if (!more) return "no More button";
  more.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
  more.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
  var li = more.closest("li");
  li.classList.add("group"); // ensure CSS :hover fallback won't apply; JS-driven
  return "hover dispatched on More";
})();
