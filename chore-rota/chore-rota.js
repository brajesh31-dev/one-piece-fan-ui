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
  let a = {};
  function draw() {
    q('#rota').replaceChildren(
      ...['Morning', 'Midday', 'Afternoon'].map((k) => {
        let r = a[k],
          c = el('div', k + ' · ' + (r ? r.member + ' / ' + r.chore : 'Open'), 'row');
        if (r)
          c.append(
            btn('Clear ' + k, () => {
              delete a[k];
              draw();
            })
          );
        return c;
      })
    );
    txt('#summary', Object.keys(a).length + '/3 SLOTS');
  }
  q('#add').onclick = () => {
    let k = q('#slot').value,
      member = q('#member').value,
      chore = q('#chore').value;
    if (a[k] || Object.values(a).some((r) => r.member === member)) {
      status('Slot or member already assigned');
      return;
    }
    a[k] = { member, chore };
    draw();
  };
  draw();
})();
