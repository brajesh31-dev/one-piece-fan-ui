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
  const names = [
    'Windmill Meadow',
    'Orange Orchard',
    'Seaside Town',
    'Snowy Lighthouse',
    'Lantern Festival'
  ];
  let s = { order: [0, 1, 2, 3, 4], caps: [...names], layout: 'grid' },
    selected = 0,
    h = [],
    bookmarks = new Map(),
    activeBookmark = '';
  const copy = (o) => JSON.parse(JSON.stringify(o));
  function save() {
    h.push(copy(s));
  }
  function draw() {
    q('#gallery').replaceChildren(
      ...names.map((n, i) => {
        let b = btn(n, () => {
          selected = i;
          draw();
          q('#gallery').children[i].focus();
        });
        let pic = el('span', '', 'postcard');
        pic.style.backgroundPosition = i * 25 + '% center';
        b.prepend(pic);
        b.setAttribute('aria-label', 'Select ' + n);
        b.setAttribute('aria-pressed', String(selected === i));
        return b;
      })
    );
    q('#album').replaceChildren(
      ...s.order.map((i, p) => {
        let c = el('article', '', 'print');
        let pic = el('span', '', 'postcard');
        pic.style.backgroundPosition = i * 25 + '% center';
        c.append(pic, el('small', 'FOLIO ' + (p + 1)), el('strong', s.caps[i]));
        return c;
      })
    );
    q('#album').dataset.layout = s.layout;
    q('#layout').value = s.layout;
    q('#position').value = s.order.indexOf(selected);
    q('#caption').value = s.caps[selected];
    q('#undo').disabled = !h.length;
    q('#bookmarks').replaceChildren(
      ...[...bookmarks.keys()].map((k) => {
        let o = el('option', k);
        o.value = k;
        return o;
      })
    );
    q('#bookmarks').value = activeBookmark;
    q('#restore').disabled = !bookmarks.size;
    q('#bookmarks').disabled = !bookmarks.size;
    txt('#summary', new Set(s.order).size + '/5 UNIQUE · ' + s.layout.toUpperCase());
  }
  function move() {
    let from = s.order.indexOf(selected),
      to = +q('#position').value;
    if (from === to) return;
    save();
    s.order.splice(from, 1);
    s.order.splice(to, 0, selected);
    draw();
    status('Postcard moved');
  }
  q('#move').onclick = move;
  q('#save-caption').onclick = () => {
    let v = q('#caption').value.trim();
    if (!v) {
      status('Caption must not be blank');
      return;
    }
    save();
    s.caps[selected] = v;
    draw();
  };
  q('#layout').onchange = () => {
    save();
    s.layout = q('#layout').value;
    draw();
  };
  q('#bookmarks').onchange = () => {
    activeBookmark = q('#bookmarks').value;
  };
  q('#bookmark').onclick = () => {
    let name = q('#bookmark-name').value.trim();
    if (!name) {
      status('Enter a bookmark name');
      return;
    }
    bookmarks.set(name, copy(s));
    activeBookmark = name;
    draw();
    status('Bookmarked ' + name);
  };
  q('#restore').onclick = () => {
    let name = q('#bookmarks').value;
    if (!bookmarks.has(name)) return;
    save();
    s = copy(bookmarks.get(name));
    draw();
    status('Restored ' + name);
  };
  q('#undo').onclick = () => {
    s = h.pop();
    draw();
    status('Previous album restored');
  };
  draw();
})();
