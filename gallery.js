(() => {
  const chapters = [
      [
        'island-postcard-album',
        'Island Postcard Album',
        'Postcards',
        'Arrange five original island postcard illustrations into a numbered album, choose a layout, edit captions, preserve a named bookmark and undo album edits.',
        'island-postcard-album.webp',
        'Postcards'
      ],
      [
        'postcard-rack',
        'Postcard Rack',
        'Postcards',
        'Filter an imaginary rack of collected postcards by scene and saved favorites.',
        'postcard-rack.webp',
        'Postcards'
      ],
      [
        'souvenir-tally',
        'Souvenir Tally',
        'Postcards',
        'Record quantities in fictional market souvenir categories, with adjustable counts and an overall total.',
        'souvenir-tally.webp',
        'Postcards'
      ],
      [
        'island-index',
        'Island Index',
        'Postcards',
        'Sort fictional postcard groups by island name or collection size, with a live search.',
        'island-index.webp',
        'Postcards'
      ],
      [
        'wax-seal',
        'Wax Seal',
        'Postcards',
        'Design an original decorative wax seal with a short monogram, shape and color; no official symbol.',
        'wax-seal.webp',
        'Postcards'
      ],
      [
        'shell-catalog',
        'Shell Catalog',
        'Postcards',
        'Catalog imaginary shell specimens by name, prevent duplicates, and export the local catalog.',
        'shell-catalog.webp',
        'Postcards'
      ],
      [
        'coastal-palette',
        'Coastal Palette',
        'Postcards',
        'Compose a four-color swatch strip for an illustrated coastal sketch, reorder adjacent colors and copy a local hex list.',
        'coastal-palette.webp',
        'Postcards'
      ],
      [
        'galley-menu',
        'Galley Menu',
        'Galley',
        'Build an imaginary shared menu by selecting decorative dish cards and calculate the number selected. No dietary advice.',
        'galley-menu.webp',
        'Galley'
      ],
      [
        'citrus-crates',
        'Citrus Crates',
        'Galley',
        'Adjust imaginary crate capacities and count filled crates and spare slots.',
        'citrus-crates.webp',
        'Galley'
      ],
      [
        'tea-tray',
        'Tea Tray',
        'Galley',
        'Arrange up to six fictional tea cups on an illustrated tray and clear individual positions.',
        'tea-tray.webp',
        'Galley'
      ],
      [
        'recipe-card-tokens',
        'Recipe Card Tokens',
        'Galley',
        'Scale an imaginary recipe-card set of decorative paper recipe tokens, not real quantities or dietary guidance.',
        'recipe-card-tokens.webp',
        'Galley'
      ],
      [
        'galley-tickets',
        'Galley Tickets',
        'Galley',
        'Manage sample galley order tickets, with priority insertion, first ticket completion and undo.',
        'galley-tickets.webp',
        'Galley'
      ],
      [
        'pantry-shelf',
        'Pantry Shelf',
        'Galley',
        'Organize fictional pantry labels by shelf and quantities, preventing duplicate item names. Stock labels only.',
        'pantry-shelf.webp',
        'Galley'
      ],
      [
        'crew-roles',
        'Crew Roles',
        'Crew',
        'Assign imaginary crew members to peaceful creative roles, one role per member, with unique assignment validation.',
        'crew-roles.webp',
        'Crew'
      ],
      [
        'chore-rota',
        'Chore Rota',
        'Crew',
        'Schedule sample creative chores in three fictional time slots; reject double booking of the same crew member or slot.',
        'chore-rota.webp',
        'Crew'
      ],
      [
        'deck-bunting',
        'Deck Bunting',
        'Crew',
        'Design decorative pennants for a fictional celebration, adjusting count and alternating colors.',
        'deck-bunting.webp',
        'Crew'
      ],
      [
        'book-lending',
        'Book Lending',
        'Crew',
        'Lend fictional library titles to imaginary crew members, mark returns, and report available copies.',
        'book-lending.webp',
        'Crew'
      ],
      [
        'songbook-playlist',
        'Songbook Playlist',
        'Crew',
        'Arrange an imaginary songbook sequence, move the selected original title to another slot, and export the list. No copyrighted lyrics or audio.',
        'songbook-playlist.webp',
        'Crew'
      ],
      [
        'scrapbook-packing',
        'Scrapbook Packing',
        'Crew',
        'Check off imaginary stationery supplies and calculate the number packed in a paper travel scrapbook.',
        'scrapbook-packing.webp',
        'Crew'
      ],
      [
        'sail-swatch',
        'Sail Swatch',
        'Craft',
        'Preview an original decorative fabric swatch with colors, pattern and border choices. Not functional sail design or navigation advice.',
        'sail-swatch.webp',
        'Craft'
      ],
      [
        'seashell-mosaic',
        'Seashell Mosaic',
        'Craft',
        'Create a 4\u00d74 original shell mosaic with optional mirror pairing and undo.',
        'seashell-mosaic.webp',
        'Craft'
      ],
      [
        'nautical-memory',
        'Nautical Memory',
        'Craft',
        'Match four pairs of original nautical postcard motifs, including a keyboard-friendly restart and attempt count.',
        'nautical-memory.webp',
        'Craft'
      ],
      [
        'harbor-festival-poster',
        'Harbor Festival Poster',
        'Craft',
        'Compose a local festival poster preview with original headline, subtitle, date, and color theme. No event submission.',
        'harbor-festival-poster.webp',
        'Craft'
      ],
      [
        'photo-journal',
        'Photo Journal',
        'Craft',
        'Record a fictional illustrated album entry with date, caption and category, search saved entries, and export the complete archive.',
        'photo-journal.webp',
        'Craft'
      ],
      [
        'souvenir-islands',
        'Souvenir Islands',
        'Craft',
        'Mark collectible souvenir icons on a decorative fictional island chart; this is not a route planner or real navigation map.',
        'souvenir-islands.webp',
        'Craft'
      ]
    ],
    q = (s) => document.querySelector(s),
    iframe = q('#demo'),
    search = q('#search');
  let active = chapters[0][0],
    group = '',
    observer;
  const nodes = [];
  function select(ch) {
    active = ch[0];
    q('#preview-title').textContent = ch[1];
    q('#preview-desc').textContent = ch[3];
    q('#standalone').href = ch[0] + '/';
    iframe.title = ch[1] + ' interactive preview';
    iframe.src = ch[0] + '/index.html';
    nodes.forEach(({ ch, c, b }) => {
      c.dataset.active = String(ch[0] === active);
      b.setAttribute('aria-pressed', String(ch[0] === active));
    });
  }
  function create(ch, i) {
    const c = document.createElement('article'),
      img = document.createElement('img'),
      copy = document.createElement('div'),
      small = document.createElement('small'),
      title = document.createElement('h3'),
      p = document.createElement('p'),
      actions = document.createElement('div'),
      b = document.createElement('button'),
      link = document.createElement('a');
    c.className = 'card';
    img.src = ch[0] + '/assets/' + ch[4];
    img.alt = 'Original fan-inspired ' + ch[1] + ' illustration';
    img.loading = 'lazy';
    copy.className = 'card-copy';
    small.textContent = String(i + 1).padStart(2, '0') + ' / ' + ch[2];
    title.textContent = ch[1];
    p.textContent = ch[3];
    actions.className = 'card-actions';
    b.type = 'button';
    b.textContent = 'Try panel';
    b.setAttribute('aria-label', 'Try ' + ch[1]);
    b.addEventListener('click', () => {
      select(ch);
      q('#preview').scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth'
      });
      q('#preview-title').setAttribute('tabindex', '-1');
      q('#preview-title').focus({ preventScroll: true });
    });
    link.href = ch[0] + '/';
    link.textContent = 'Open standalone ↗';
    actions.append(b, link);
    copy.append(small, title, p, actions);
    c.append(img, copy);
    q('#cards').append(c);
    nodes.push({ ch, c, b });
  }
  chapters.forEach(create);
  function filter() {
    const term = search.value.toLowerCase().trim();
    let n = 0;
    nodes.forEach(({ ch, c }) => {
      const show = (!group || ch[5] === group) && ch.join(' ').toLowerCase().includes(term);
      c.hidden = !show;
      if (show) n++;
    });
    q('#count').textContent =
      n + ' ' + (n === 1 ? 'chapter' : 'chapters') + (term || group ? ' found' : '');
  }
  for (const name of ['All', ...new Set(chapters.map((x) => x[5]))]) {
    let b = document.createElement('button');
    b.type = 'button';
    b.textContent = name;
    b.setAttribute('aria-pressed', String(name === 'All'));
    b.addEventListener('click', () => {
      group = name === 'All' ? '' : name;
      for (const btn of q('#filters').children) btn.setAttribute('aria-pressed', String(btn === b));
      filter();
    });
    q('#filters').append(b);
  }
  search.addEventListener('input', filter);
  function fit() {
    try {
      const doc = iframe.contentDocument,
        m = doc?.querySelector('main');
      if (!m) return;
      m.style.minHeight = '0';
      const h = Math.ceil(m.getBoundingClientRect().height);
      if (h > 0 && Math.abs(iframe.clientHeight - h) > 2)
        iframe.style.height = Math.max(450, h) + iframe.offsetHeight - iframe.clientHeight + 'px';
    } catch {}
  }
  iframe.addEventListener('load', () => {
    observer?.disconnect();
    try {
      const m = iframe.contentDocument?.querySelector('main');
      if (!m) return;
      fit();
      observer = new ResizeObserver(fit);
      observer.observe(m);
    } catch {}
  });
  window.addEventListener('resize', fit);
  select(chapters[0]);
  filter();
})();
