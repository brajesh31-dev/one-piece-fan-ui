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
    let n = +q('#tokens').value,
      c = +q('#capacity').value;
    if (
      q('#tokens').value === '' ||
      !Number.isInteger(n) ||
      !Number.isInteger(c) ||
      n < 0 ||
      n > 120 ||
      c < 1 ||
      c > 12
    ) {
      q('#crates').replaceChildren();
      txt('#summary', 'INVALID');
      return;
    }
    let count = Math.ceil(n / c);
    q('#crates').replaceChildren(
      ...Array.from({ length: count }, (_, i) => {
        let r = el('div', 'Crate ' + (i + 1), 'card');
        let bar = el('div', '', 'bar'),
          fill = el('i');
        fill.style.width = Math.min(100, ((n - i * c) / c) * 100) + '%';
        bar.append(fill);
        r.append(bar);
        return r;
      })
    );
    txt('#summary', count + ' CRATES · ' + (count * c - n) + ' FREE SLOTS');
  }
  qa('input').forEach((i) => (i.oninput = draw));
  draw();
})();
