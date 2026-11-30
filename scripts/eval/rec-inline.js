(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const items = [...document.querySelectorAll("a.nav-pill, button.nav-pill")];
  const item = items[2] || items[0];
  const circle = item.querySelector(".hover-circle");
  const label = item.querySelector(".pill-label");
  const lh = item.querySelector(".pill-label-hover");
  const rect = item.getBoundingClientRect();
  const opts = {
    bubbles: true, cancelable: true, view: window,
    clientX: rect.x + rect.width / 2, clientY: rect.y + rect.height / 2,
  };

  const rec = [];
  const m = (el) => {
    const t = getComputedStyle(el).transform;
    if (!t || t === "none") return [1, 0, 0, 1, 0, 0];
    const v = t.match(/matrix\(([^)]+)\)/);
    return v ? v[1].split(",").map(Number) : [1, 0, 0, 1, 0, 0];
  };
  let on = true;
  const t0 = performance.now();
  const tick = () => {
    if (!on) return;
    const c = m(circle), l = m(label), h = m(lh);
    rec.push([+(performance.now() - t0).toFixed(1), +c[0].toFixed(4), +l[5].toFixed(2), +h[5].toFixed(2), +(+getComputedStyle(lh).opacity).toFixed(3)]);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  const tEnter = performance.now() - t0;
  item.dispatchEvent(new MouseEvent("pointerenter", opts));
  item.dispatchEvent(new MouseEvent("mouseenter", opts));
  item.dispatchEvent(new MouseEvent("mouseover", opts));
  await sleep(900);

  const tLeave = performance.now() - t0;
  item.dispatchEvent(new MouseEvent("pointerleave", opts));
  item.dispatchEvent(new MouseEvent("mouseleave", opts));
  item.dispatchEvent(new MouseEvent("mouseout", opts));
  await sleep(1000);
  on = false;

  return JSON.stringify({ tEnter: +tEnter.toFixed(1), tLeave: +tLeave.toFixed(1), rec });
})()
