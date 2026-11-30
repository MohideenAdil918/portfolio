(() => {
  // start per-frame recorder on the Work pill's circle + labels
  const items = [...document.querySelectorAll("a.nav-pill, button.nav-pill")];
  const item = items[2] || items[0];
  const circle = item.querySelector(".hover-circle");
  const label = item.querySelector(".pill-label");
  const lh = item.querySelector(".pill-label-hover");
  window.__rec = [];
  window.__recOn = true;
  const m = (el) => {
    const t = getComputedStyle(el).transform;
    if (!t || t === "none") return [1, 0, 0, 1, 0, 0];
    const v = t.match(/matrix\(([^)]+)\)/);
    return v ? v[1].split(",").map(Number) : [1, 0, 0, 1, 0, 0];
  };
  const t0 = performance.now();
  const tick = () => {
    if (!window.__recOn) return;
    const c = m(circle);
    const l = m(label);
    const h = m(lh);
    window.__rec.push({
      t: +(performance.now() - t0).toFixed(1),
      s: +c[0].toFixed(4),
      ly: +l[5].toFixed(2),
      hy: +h[5].toFixed(2),
      ho: +getComputedStyle(lh).opacity,
    });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  return "recorder started";
})()
