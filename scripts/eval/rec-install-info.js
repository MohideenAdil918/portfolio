(() => {
  // locate Work pill, return center + geometry snapshot (no recorder yet)
  const items = [...document.querySelectorAll("a.nav-pill, button.nav-pill")];
  const item = items[2] || items[0];
  const circle = item?.querySelector(".hover-circle");
  const label = item?.querySelector(".pill-label");
  const lh = item?.querySelector(".pill-label-hover");
  const li = item?.closest("li");
  const ul = li?.parentElement;
  const disc = ul?.parentElement;
  const r = item.getBoundingClientRect();
  const csC = circle ? getComputedStyle(circle) : null;
  return JSON.stringify({
    cx: Math.round(r.x + r.width / 2),
    cy: Math.round(r.y + r.height / 2),
    item: { w: r.width, h: r.height },
    liH: li?.getBoundingClientRect().height,
    ulH: ul?.getBoundingClientRect().height,
    discH: disc?.getBoundingClientRect().height,
    circle: csC ? { w: csC.width, h: csC.height, bottom: csC.bottom, org: csC.transformOrigin, tf: csC.transform } : null,
    labelTf: label ? getComputedStyle(label).transform : null,
    lhTf: lh ? getComputedStyle(lh).transform : null,
    lhOp: lh ? getComputedStyle(lh).opacity : null,
    activeIdx: items.findIndex((a) => a.className.includes("active-pill")),
    texts: items.map((a) => (a.textContent || "").trim()),
    dark: document.documentElement.className.includes("dark"),
  });
})()
