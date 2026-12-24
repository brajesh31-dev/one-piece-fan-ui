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
  let deck = ['Shell', 'Lantern', 'Citrus', 'Wave', 'Wave', 'Shell', 'Lantern', 'Citrus'],
    open = [],
    done = new Set(),
    moves = 0;
  function draw() {
    q('#cards').replaceChildren(
      ...deck.map((v, i) => {
        let shown = open.includes(i) || done.has(i),
          b = btn(shown ? v : '?', () => {
            if (open.length === 2) open = [];
            if (open.includes(i)) return;
            open.push(i);
            if (open.length === 2) {
              moves++;
              if (deck[open[0]] === deck[open[1]]) {
                open.forEach((n) => done.add(n));
                open = [];
              }
            }
            draw();
            q('#cards').children[i].focus();
          });
        b.disabled = done.has(i);
        b.setAttribute('aria-label', 'Card ' + (i + 1) + (shown ? ' ' + v : ''));
        return b;
      })
    );
    txt('#summary', done.size / 2 + '/4 PAIRS · ' + moves + ' MOVES');
  }
  q('#restart').onclick = () => {
    open = [];
    done.clear();
    moves = 0;
    draw();
  };
  draw();
})();
