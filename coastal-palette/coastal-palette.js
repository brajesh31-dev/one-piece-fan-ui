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
  let a = ['#226b98', '#b44b3b', '#dca53e', '#fff8e4'];
  function draw() {
    q('#swatches').replaceChildren(
      ...a.map((c) => {
        let e = el('div', c, 'swatch');
        e.style.background = c;
        return e;
      })
    );
    txt('#hex', a.join(' · '));
    q('#swap').disabled = +q('#slot').value === 3;
    txt('#summary', '4 SWATCHES');
  }
  q('#slot').onchange = draw;
  q('#set').onclick = () => {
    a[+q('#slot').value] = q('#color').value;
    draw();
  };
  q('#swap').onclick = () => {
    let i = +q('#slot').value;
    [a[i], a[i + 1]] = [a[i + 1], a[i]];
    draw();
  };
  draw();
})();
