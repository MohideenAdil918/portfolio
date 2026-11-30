(() => {
  const out = [];
  // find elements containing exact "Home" text near the top of the viewport
  const walker = document.evaluate(
    "//*[normalize-space(text())='Home' or normalize-space(text())='About' or normalize-space(text())='Work']",
    document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null,
  );
  const seen = new Set();
  for (let i = 0; i < walker.snapshotLength; i++) {
    const el = walker.snapshotItem(i);
    const r = el.getBoundingClientRect();
    if (r.top > 200 || r.width === 0) continue;
    // walk up to the nearest ancestor with class names
    let anc = el, chain = [];
    for (let d = 0; d < 6 && anc; d++) {
      chain.push({ tag: anc.tagName, cls: (anc.className + "").slice(0, 140), id: anc.id || null });
      anc = anc.parentElement;
    }
    out.push({ text: el.textContent.trim(), rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, chain });
  }
  return JSON.stringify(out.slice(0, 6));
})()
