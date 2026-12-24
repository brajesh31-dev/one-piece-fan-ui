(() => {
  const q = (s) => document.querySelector(s),
    qa = (s) => [...document.querySelectorAll(s)],
    status = (s) => (q('#status').textContent = s),
    txt = (s, v) => (q(s).textContent = v),
    on = (id, event, fn) => q(id).addEventListener(event, fn),
    download = (filename, content, type = 'application/json') => {
      const u = URL.createObjectURL(
          new Blob(
            [typeof content === 'string' ? content : JSON.stringify(content, null, 2) + '\n'],
            { type }
          )
        ),
        a = document.createElement('a');
      a.href = u;
      a.download = filename;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 1000);
    };
  function el(tag, text = '', cls = '') {
    const e = document.createElement(tag);
    e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }
  function btn(label, fn) {
    const b = el('button', label);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }
  const sv = (tag, attrs = {}) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    return e;
  };
  function draw() {
    let a = q('#a').value,
      b = q('#b').value,
      p = q('#motif').value,
      s = q('#fabric').style;
    s.background =
      p === 'Stripe'
        ? 'repeating-linear-gradient(45deg,' + a + ' 0 22px,' + b + ' 22px 44px)'
        : p === 'Check'
          ? 'repeating-conic-gradient(' + a + ' 0 25%,' + b + ' 0 50%) 0 0/40px 40px'
          : 'radial-gradient(' + a + ' 25%,transparent 27%) 0 0/35px 35px ' + b;
    txt('#summary', p.toUpperCase() + ' SWATCH');
  }
  qa('input,select').forEach((i) => (i.oninput = draw));
  draw();
})();
