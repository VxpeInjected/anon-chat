self.onmessage = async e => {
  const d = e.data || {};
  if (typeof d.salt !== 'string' || typeof d.challenge !== 'string' || !/^[0-9a-f]{64}$/.test(d.challenge) || !Number.isInteger(d.max) || d.max > 1000000) { self.postMessage({fail: true}); return; }
  const enc = new TextEncoder(), target = new Uint8Array(32);
  for (let i = 0; i < 32; i++) target[i] = parseInt(d.challenge.substr(i * 2, 2), 16);
  for (let n = 0; n <= d.max; n++) {
    const h = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(d.salt + n)));
    let ok = true;
    for (let i = 0; i < 32; i++) if (h[i] !== target[i]) { ok = false; break; }
    if (ok) { self.postMessage({number: n}); return; }
    if (n % 4000 === 0) self.postMessage({progress: n / d.max});
  }
  self.postMessage({fail: true});
};
