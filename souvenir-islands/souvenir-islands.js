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
  let pts = [
      [55, 45, 'Meadow'],
      [215, 35, 'Orchard'],
      [145, 110, 'Lantern'],
      [245, 145, 'Snow']
    ],
    a = new Set();
  function draw() {
    let s = q('#chart');
    s.replaceChildren(sv('rect', { width: 300, height: 180, fill: '#c3dfe8' }));
    pts.forEach(([x, y, n], i) => {
      s.append(
        sv('ellipse', {
          cx: x,
          cy: y,
          rx: 31,
          ry: 19,
          fill: a.has(i) ? '#dca53e' : '#fff8e4',
          stroke: '#226b98',
          'stroke-width': 2
        })
      );
      let t = sv('text', {
        x,
        y: y + 4,
        'text-anchor': 'middle',
        'font-size': 10,
        fill: '#173d60'
      });
      t.textContent = n;
      s.append(t);
    });
    q('#islands').replaceChildren(
      ...pts.map(([x, y, n], i) => {
        let b = btn(n, () => {
          if (a.has(i)) a.delete(i);
          else a.add(i);
          draw();
          q('#islands').children[i].focus();
        });
        b.setAttribute('aria-pressed', String(a.has(i)));
        return b;
      })
    );
    txt('#summary', a.size + '/4 COLLECTED');
  }
  q('#clear').onclick = () => {
    a.clear();
    draw();
  };
  draw();
})();
