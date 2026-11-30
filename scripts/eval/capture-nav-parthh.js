(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const out = {};

  const items = [...document.querySelectorAll("a.nav-pill, button.nav-pill")];
  out.texts = items.map((a) => (a.textContent || "").trim());
  if (!items.length) return { error: "no nav-pill items" };

  const item = items[2] || items[0]; // "Work"
  out.itemHTML = item.outerHTML.slice(0, 2500);

  const all = [item, ...item.querySelectorAll("*")];
  out.childSummary = all.map((el) => ({
    tag: el.tagName,
    cls: (el.className || "").toString().slice(0, 110),
    style: (el.getAttribute("style") || "").slice(0, 160),
  }));

  const cs = (el) => {
    if (!el) return null;
    const c = getComputedStyle(el);
    return {
      tf: c.transform, org: c.transformOrigin,
      w: c.width, h: c.height, br: c.borderRadius,
      op: c.opacity, color: c.color, bg: c.backgroundColor,
      ov: c.overflow, pos: c.position, z: c.zIndex,
      wc: c.willChange, trans: c.transition,
    };
  };

  const circle = all.find((el) => (el.className + "").includes("hover-circle")) || null;
  const label = all.find((el) => (el.className + "").includes("pill-label") && !(el.className + "").includes("hover"));
  const labelHover = all.find((el) => (el.className + "").includes("pill-label-hover"));
  const stack = all.find((el) => (el.className + "").includes("label-stack"));

  out.found = {
    circle: circle ? (circle.className + "").slice(0, 90) : null,
    label: label ? (label.className + "").slice(0, 90) : null,
    labelHover: labelHover ? (labelHover.className + "").slice(0, 90) : null,
    stack: stack ? (stack.className + "").slice(0, 90) : null,
  };

  out.before = { item: cs(item), circle: cs(circle), label: cs(label), lh: cs(labelHover) };
  out.rect = item.getBoundingClientRect().toJSON();

  const rect = item.getBoundingClientRect();
  const opts = { bubbles: true, cancelable: true, clientX: rect.x + rect.width / 2, clientY: rect.y + rect.height / 2, view: window };
  item.dispatchEvent(new MouseEvent("pointerenter", opts));
  item.dispatchEvent(new MouseEvent("mouseenter", opts));
  item.dispatchEvent(new MouseEvent("mouseover", opts));

  await sleep(90);
  out.at90 = { circle: cs(circle), label: cs(label), lh: cs(labelHover) };
  out.anims90 = document.getAnimations().slice(0, 8).map((a) => {
    try { return { t: a.constructor.name, d: a.effect?.getTiming?.().duration, e: a.effect?.getTiming?.().easing, p: a.effect?.getComputedTiming?.().progress }; } catch { return { t: a.constructor.name }; }
  });
  await sleep(610);
  out.at700 = { circle: cs(circle), label: cs(label), lh: cs(labelHover) };

  item.dispatchEvent(new MouseEvent("pointerleave", opts));
  item.dispatchEvent(new MouseEvent("mouseleave", opts));
  await sleep(90);
  out.outAt90 = { circle: cs(circle), label: cs(label), lh: cs(labelHover) };
  await sleep(510);
  out.afterOut = { circle: cs(circle), label: cs(label), lh: cs(labelHover) };

  return JSON.stringify(out);
})()
