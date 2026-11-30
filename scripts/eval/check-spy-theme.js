(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const activeIdx = () => {
    const items = [...document.querySelectorAll("a.nav-pill, button.nav-pill")];
    return items.findIndex((a) => a.className.includes("active-pill"));
  };
  const out = { spy: [] };
  // scroll-spy sweep through section offsets
  for (const y of [0, 900, 1600, 2600, 3300, 4200, 5000, 6100, 6800]) {
    window.scrollTo({ top: y, behavior: "instant" });
    await sleep(350);
    out.spy.push({ y, active: activeIdx() });
  }
  // theme toggle: class flip + transition mechanism
  const before = document.documentElement.className;
  const hasVT = typeof document.startViewTransition === "function";
  const btn = document.querySelector('button[aria-label="Toggle theme"]');
  btn.dispatchEvent(new MouseEvent("click", { bubbles: true, view: window }));
  await sleep(120);
  out.theme = {
    hasVT,
    before,
    midClasses: document.documentElement.className,
    hasTransitionClass: document.documentElement.className.includes("theme-transition"),
  };
  await sleep(900);
  out.theme.after = document.documentElement.className;
  out.theme.bg = getComputedStyle(document.body).backgroundColor;
  // toggle back
  btn.dispatchEvent(new MouseEvent("click", { bubbles: true, view: window }));
  await sleep(1000);
  out.theme.restored = document.documentElement.className;
  return JSON.stringify(out);
})()
