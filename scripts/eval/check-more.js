(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const items = [...document.querySelectorAll("a.nav-pill, button.nav-pill")];
  const more = items[4];
  if (!more) return { error: "no More button" };
  more.dispatchEvent(new MouseEvent("pointerover", { bubbles: true, view: window }));
  more.dispatchEvent(new MouseEvent("mouseover", { bubbles: true, view: window }));
  more.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true, view: window }));
  await sleep(500);
  // find the dropdown panel (absolute, below the pill)
  const panels = [...document.querySelectorAll("nav div.absolute")].filter(
    (d) => d.getBoundingClientRect().top > 40 && d.getBoundingClientRect().width > 300,
  );
  const p = panels[0];
  const out = {
    panelFound: !!p,
    texts: p ? [...p.querySelectorAll("a h3, a span")].map((s) => s.textContent.trim()).slice(0, 8) : [],
    rect: p ? p.getBoundingClientRect().toJSON() : null,
    cls: p ? (p.className + "").slice(0, 200) : null,
  };
  // hover labs card to catch its hover anim state
  const labs = p?.querySelector("a");
  if (labs) {
    const lr = labs.getBoundingClientRect();
    labs.dispatchEvent(new MouseEvent("mouseover", { bubbles: true, view: window, clientX: lr.x + 50, clientY: lr.y + 50 }));
    await sleep(400);
    const inner = labs.querySelector("svg, [class*=m-auto]");
    out.labsHoverScale = inner ? getComputedStyle(inner).transform.slice(0, 40) : null;
  }
  return JSON.stringify(out);
})()
