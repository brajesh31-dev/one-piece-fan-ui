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
    let s = q('#seal');
    s.replaceChildren();
    let atr = { fill: q('#color').value, stroke: '#803729', 'stroke-width': 4 };
    s.append(
      q('#shape').value === 'Circle'
        ? sv('circle', { cx: 120, cy: 80, r: 59, ...atr })
        : sv('rect', { x: 61, y: 21, width: 118, height: 118, rx: 12, ...atr })
    );
    let t = sv('text', {
      x: 120,
      y: 90,
      'text-anchor': 'middle',
      'font-size': 26,
      fill: '#fff8e4',
      'font-family': 'Georgia'
    });
    t.textContent = q('#mono').value;
    s.append(t);
    txt('#summary', q('#shape').value.toUpperCase() + ' SEAL');
  }
  qa('input,select').forEach((i) => (i.oninput = draw));
  draw();
})();
