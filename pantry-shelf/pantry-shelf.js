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
  let a = [];
  function draw() {
    q('#pantry').replaceChildren(
      ...['Upper', 'Middle', 'Lower'].map((k) => {
        let c = el('div', k, 'card');
        a.filter((r) => r.shelf === k).forEach((r) => {
          let row = el('div', r.name + ' × ' + r.count, 'row');
          row.append(
            btn('Remove ' + r.name, () => {
              a = a.filter((x) => x !== r);
              draw();
            })
          );
          c.append(row);
        });
        return c;
      })
    );
    txt('#summary', a.reduce((s, r) => s + r.count, 0) + ' LABELLED ITEMS');
  }
  q('#add').onclick = () => {
    let name = q('#name').value.trim(),
      shelf = q('#shelf').value,
      count = +q('#count').value;
    if (
      !name ||
      !Number.isInteger(count) ||
      count < 1 ||
      count > 50 ||
      a.some((r) => r.name.toLowerCase() === name.toLowerCase())
    ) {
      status('Invalid or duplicate label');
      return;
    }
    a.push({ name, shelf, count });
    draw();
  };
  draw();
})();
