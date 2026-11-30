(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // click "Work" pill while recording its ::after transform + Home's ::after
  const items = [...document.querySelectorAll("a.nav-pill, button.nav-pill")];
  const work = items[2];
  const home = items[0];
  const getAfter = (el) => {
    const st = getComputedStyle(el, "::after");
    return { tf: st.transform.slice(0, 40), op: st.opacity };
  };
  const before = { work: getAfter(work), home: getAfter(home) };
  work.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window }));
  const samples = [];
  const t0 = performance.now();
  for (let i = 0; i < 14; i++) {
    await sleep(50);
    samples.push({ t: +(performance.now() - t0).toFixed(0), work: getAfter(work), home: getAfter(home) });
  }
  // also check text color after activation
  const after = {
    workColor: getComputedStyle(work.querySelector(".pill-label-hover") || work).color,
    workClass: work.className.includes("active-pill"),
    homeClass: home.className.includes("active-pill"),
  };
  return JSON.stringify({ before, samples, after });
})()
