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
    let s = q('#bunting'),
      n = +q('#count').value;
    s.replaceChildren(
      sv('path', { d: 'M5 20 Q160 110 315 20', fill: 'none', stroke: '#173d60', 'stroke-width': 3 })
    );
    for (let i = 0; i < n; i++) {
      let x = 10 + (i * 300) / n,
        w = 280 / n,
        y = 20 + 45 * Math.sin(((i + 0.5) / n) * Math.PI);
      s.append(
        sv('polygon', {
          points: x + ',' + y + ' ' + (x + w) + ',' + y + ' ' + (x + w / 2) + ',' + (y + 45),
          fill: i % 2 ? q('#second').value : q('#first').value,
          stroke: '#173d60',
          'stroke-width': 1
        })
      );
    }
    txt('#summary', n + ' PENNANTS');
  }
  qa('input').forEach((i) => (i.oninput = draw));
  draw();
})();
