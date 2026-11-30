(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const item = document.querySelectorAll("a.nav-pill")[2];
  const circle = item.querySelector(".hover-circle");
  const r = item.getBoundingClientRect();
  const opts = { bubbles: true, cancelable: true, view: window, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 };
  item.dispatchEvent(new MouseEvent("pointerenter", opts));
  item.dispatchEvent(new MouseEvent("mouseenter", opts));
  item.dispatchEvent(new MouseEvent("mouseover", opts));
  await sleep(500);
  const peak = getComputedStyle(circle).transform;
  item.dispatchEvent(new MouseEvent("pointerleave", opts));
  item.dispatchEvent(new MouseEvent("mouseleave", opts));
  item.dispatchEvent(new MouseEvent("mouseout", opts));
  await sleep(300);
  const mid = getComputedStyle(circle).transform;
  await sleep(400);
  const end = getComputedStyle(circle).transform;
  return JSON.stringify({ peak, mid300: mid, end700: end });
})()
