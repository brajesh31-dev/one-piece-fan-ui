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
    let a = qa('input').map((i) => (i.value === '' ? NaN : +i.value));
    if (
      a.some((x) => !Number.isInteger(x) || x < 0) ||
      a[0] < 1 ||
      a[0] > 20 ||
      a.slice(1).some((x) => x > 12)
    ) {
      q('#tokens').replaceChildren();
      txt('#summary', 'INVALID');
      return;
    }
    let c = a[0] * a[1],
      t = a[0] * a[2];
    q('#tokens').replaceChildren(
      el('div', 'Citrus · ' + c, 'card'),
      el('div', 'Tea · ' + t, 'card')
    );
    txt('#summary', c + t + ' STICKERS');
  }
  qa('input').forEach((i) => (i.oninput = draw));
  draw();
})();
