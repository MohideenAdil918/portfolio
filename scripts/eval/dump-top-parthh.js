(() => {
  const out = [];
  const els = document.querySelectorAll("body *");
  for (const el of els) {
    const r = el.getBoundingClientRect();
    if (r.top > 120 || r.width < 30 || r.height < 10) continue;
    const txt = (el.textContent || "").trim().slice(0, 40);
    out.push({
      tag: el.tagName,
      cls: (el.className + "").slice(0, 160),
      id: el.id || undefined,
      rect: `x${Math.round(r.x)} y${Math.round(r.y)} w${Math.round(r.width)} h${Math.round(r.height)}`,
      txt: txt.length ? txt : undefined,
    });
  }
  return JSON.stringify(out.slice(0, 40));
})()
