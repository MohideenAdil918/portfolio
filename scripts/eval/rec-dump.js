(() => {
  window.__recOn = false;
  // downsample: every frame is ~16ms, keep all but strip to essentials
  const rec = window.__rec || [];
  return JSON.stringify({ n: rec.length, rec });
})()
