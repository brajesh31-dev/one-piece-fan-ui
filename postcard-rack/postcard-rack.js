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
  const data = [
    ['Blue Harbor', 'Harbor'],
    ['Orange Garden', 'Garden'],
    ['Snow Lantern', 'Winter'],
    ['Sail Market', 'Harbor']
  ];
  let fav = new Set();
  function draw() {
    let k = q('#scene').value,
      r = data.filter(
        ([n, p]) => (k === 'All' || k === p) && (!q('#favorites').checked || fav.has(n))
      );
    q('#rack').replaceChildren(
      ...r.map(([n, p]) => {
        let c = el('div', n + ' · ' + p, 'row'),
          b = btn((fav.has(n) ? 'Unsave ' : 'Save ') + n, () => {
            if (fav.has(n)) fav.delete(n);
            else fav.add(n);
            draw();
          });
        b.setAttribute('aria-pressed', String(fav.has(n)));
        c.append(b);
        return c;
      })
    );
    txt('#summary', r.length + ' POSTCARDS');
  }
  q('#scene').onchange = draw;
  q('#favorites').onchange = draw;
  draw();
})();
