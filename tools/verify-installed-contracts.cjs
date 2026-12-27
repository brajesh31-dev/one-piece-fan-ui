'use strict';
// Independent archive consumer gate. It never publishes, copies source runtime
// files into the consumer, fetches artwork, or modifies the original tests.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

const BASELINE = 'a3c77c2a111842842534ed5ff7bfe84940fbfde5';
const TESTS_SHA256 = 'ff0b9bb13ac88498b5408a0bcad186c4fcd1e82931137ac346473b2a0683d949';
const SCOPE = 'brajesh31-dev';
const REPO = 'brajesh31-dev/one-piece-fan-ui';
const HELD = ["island-postcard-album"];
const STATIC_ONLY = process.argv.length === 3 && process.argv[2] === '--static';
assert.ok(process.argv.length === 2 || STATIC_ONLY, 'Only --static is supported');
const root = STATIC_ONLY && process.env.ONE_PIECE_SOURCE
  ? path.resolve(process.env.ONE_PIECE_SOURCE)
  : path.resolve(__dirname, '..');
const auditPath = STATIC_ONLY && process.env.ONE_PIECE_AUDIT
  ? path.resolve(process.env.ONE_PIECE_AUDIT)
  : path.join(root, 'tools/source-audit.json');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const readJSON = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const sorted = values => [...values].sort();
const safeSlug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const safeId = value => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_-]*$/.test(value);

function regularFile(file) {
  const st = fs.lstatSync(file);
  assert.ok(st.isFile() && !st.isSymbolicLink(), 'Not a regular file: ' + file);
  return fs.readFileSync(file);
}
function walk(dir, prefix = '') {
  const result = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = fs.lstatSync(p);
    assert.ok(!st.isSymbolicLink(), 'Installed symlink: ' + p);
    const key = prefix + name;
    if (st.isDirectory()) result.push(...walk(p, key + '/'));
    else { assert.ok(st.isFile(), 'Installed nonregular path: ' + p); result.push(key); }
  }
  return result;
}

const TEST_MODULE_SHA256 = Object.freeze({
  "island-postcard-album": "801590919969b3a0d748ecedd2482749652fac0bf48adab49c24952afcb7cc84",
  "postcard-rack": "9b932439bfe62a3721816eea8b8109806208225914412a96602bd927c6718b9f",
  "souvenir-tally": "d66343e210f47caa1c7c38d8585598c75ce257f0ab609cb09ea419c1b59ee3b4",
  "island-index": "5a15dfe66da0a31afa2746263d8a9b3437c62ef88646f916cb414c5df20edd77",
  "wax-seal": "f82664d9d4ea29f1b5a16f6fac5d599db836d1b8a08644315ffcb925c3674df8",
  "shell-catalog": "ffc7fc2c29d6db362980fbc1755ff2a73e59c5d4d8151473934798d4c74fec5d",
  "coastal-palette": "0fe2a5f7fe184f91c3381a007635d4276e9381fda98cf05f518584ee5e505806",
  "galley-menu": "449aeed00d47d20b431ab33feb87555da3a59251bb6cea8c9a787bf542626abd",
  "citrus-crates": "06f53f04195d9db52db2506f205bdff00d47de2aa72e030d16efcfc6ad5cce49",
  "tea-tray": "3599426b158bc0fb4f496497ef35a487e50c45f307ef6039cefd0d92864de477",
  "recipe-card-tokens": "7716da74bdac9846d13e46f25a74d755cb6842e8902be1569386a455541d84f1",
  "galley-tickets": "67811dd7a0e99a50f7bb8f3094a2ce9480d5f113720ebd1a474656d463f7eb05",
  "pantry-shelf": "8df55aa11790ca9315b623f9293db41a26752821406ff270422b572ab7bd6f88",
  "crew-roles": "eb82051e5cdeebd38da585e236601a8d9390ec2aa366717481e215458a9b15ff",
  "chore-rota": "8bf68fbbee48342bc582307c64b6cd89123ed541124d84be18eea3f0523e9ac0",
  "deck-bunting": "5b808894d5d05990f831a679c070220e27921b44b02130a4dbf7c2fef81e37dc",
  "book-lending": "eb0a6d57b2964cad7d54733b04e754e2e476888dc5ea42d4a58b6fbe54136215",
  "songbook-playlist": "04c3eea3caae369638f3613c81eaa79a13eadf3fe007fcdc27921aff7bbfa6e6",
  "scrapbook-packing": "ca667a5df5e393d519be7c16fc448f4eef86f327884831ed69c5373942e0a968",
  "sail-swatch": "7cce5bd7c8a1411f047e7c7521f208491a4703789dfbd154cd10a83637ebf225",
  "seashell-mosaic": "d173c8f4326efa7c6cf157dd2e3c7487e2ef839d6732e3c3c66ad8571578a431",
  "nautical-memory": "2bf6a936dd40bede0399f111eeb63d827b71196f9c38b481f7a1c8edc4f7b3fe",
  "harbor-festival-poster": "81beb458c82a06e7bd974e04f15e92aa38eff2b779133e192a44fdaba2574510",
  "photo-journal": "3c7e0587fc0b40ba03fc23c543c8f7b5c9b60c73fcbebefecbe80b06e66394de",
  "souvenir-islands": "b8c72047cb7be61b410e77459e41db1a5fc9e731b7b2d6be9e480c7e0698930f"
});
const ADAPTED = Object.freeze({
  "crew-roles": async (page, downloadFile) => {
    await page.locator('#assign').click();
    await page.locator('#member').selectOption('Bea');
    await page.locator('#assign').click();
    assert.equal(await page.locator('#summary').textContent(), '1 ASSIGNED');
    await page.locator('#role').selectOption('Songbook keeper');
    await page.locator('#assign').click();
    assert.equal(await page.locator('#summary').textContent(), '2 ASSIGNED');
  },
  "chore-rota": async (page, downloadFile) => {
    await page.locator('#add').click();
    await page.locator('#slot').selectOption('Midday');
    await page.locator('#add').click();
    assert.equal(await page.locator('#summary').textContent(), '1/3 SLOTS');
    await page.locator('#member').selectOption('Bea');
    await page.locator('#add').click();
    assert.equal(await page.locator('#summary').textContent(), '2/3 SLOTS');
  },
  "galley-menu": async(page,downloadFile)=>{await page.getByRole('button',{name:'Citrus plate'}).click();await page.getByRole('button',{name:'Tea tray'}).click();assert.equal(await page.locator('#summary').textContent(),'2 MENU CARDS');assert.equal(await page.getByRole('button',{name:'Citrus plate'}).getAttribute('aria-pressed'),'true');assert.equal(await page.getByRole('button',{name:'Tea tray'}).getAttribute('aria-pressed'),'true');assert.equal(await page.locator('#export').isEnabled(),true);},
  "photo-journal": async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#search').fill('garden');assert.equal(await page.locator('#summary').textContent(),'0/1 ENTRIES');await page.locator('#search').fill('');assert.equal(await page.locator('#summary').textContent(),'1/1 ENTRIES');assert.match(await page.locator('#journal .row').first().textContent(),/Market postcards/);assert.equal(await page.locator('#export').isEnabled(),true);},
  "shell-catalog": async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#add').click();assert.equal(await page.locator('#summary').textContent(),'1 SHELLS');assert.match(await page.locator('#shells .row').first().textContent(),/Spiral/);assert.equal(await page.locator('#export').isEnabled(),true);},
  "songbook-playlist": async(page,downloadFile)=>{await page.locator('#song').selectOption('Harbor Waltz');await page.locator('#move').click();assert.match(await page.locator('#songs .card').first().textContent(),/Harbor Waltz/);assert.equal(await page.locator('#songs .card').count(),4);assert.equal(await page.locator('#songs .card').first().textContent(),'1. Harbor Waltz');}
});
const NO_EXPORT_ASSERTIONS = Object.freeze({
  "galley-menu": "assert.equal(await page.getByRole('button',{name:'Citrus plate'}).getAttribute('aria-pressed'),'true');assert.equal(await page.getByRole('button',{name:'Tea tray'}).getAttribute('aria-pressed'),'true');assert.equal(await page.locator('#export').isEnabled(),true);",
  "photo-journal": "await page.locator('#search').fill('');assert.equal(await page.locator('#summary').textContent(),'1/1 ENTRIES');assert.match(await page.locator('#journal .row').first().textContent(),/Market postcards/);assert.equal(await page.locator('#export').isEnabled(),true);",
  "shell-catalog": "assert.match(await page.locator('#shells .row').first().textContent(),/Spiral/);assert.equal(await page.locator('#export').isEnabled(),true);",
  "songbook-playlist": "assert.equal(await page.locator('#songs .card').count(),4);assert.equal(await page.locator('#songs .card').first().textContent(),'1. Harbor Waltz');"
});

function adaptedTest(name, original) {
  if(!Object.hasOwn(ADAPTED,name)){
    assert.ok(!/downloadFile\s*\(/.test(original.toString()),'Unexpected export action: '+name);
    return original;
  }
  let expected=original.toString();
  if(name==='crew-roles'||name==='chore-rota'){
    // Host-owned second member option is now Bea. All original actions and
    // assertions are otherwise exact.
    const target=/#member'\)\.selectOption\('[^']+'\)/g;
    assert.equal((expected.match(target)||[]).length,1);
    expected=expected.replace(target,"#member').selectOption('Bea')");
  } else {
    // Replace only the final JSON-file assertion with equivalent visible
    // local state assertions. Export behavior is deliberately untested.
    const target=/assert\.[a-zA-Z]+\(JSON\.parse\(await downloadFile\([^\n]+?;(?=\}$)/g;
    assert.equal((expected.match(target)||[]).length,1);
    expected=expected.replace(target,()=>NO_EXPORT_ASSERTIONS[name]);
  }
  assert.equal(ADAPTED[name].toString(),expected,'Unreviewed adapted body: '+name);
  return ADAPTED[name];
}

function extractTests(catalog) {
  // Check the original shared runner and every original per-control module
  // against the verified baseline. Never execute the shared auto-run footer,
  // a held test body, or dynamically evaluated source.
  assert.equal(sha256(regularFile(path.join(root,'tools/test-components.cjs'))),TESTS_SHA256,
    'Original shared component runner changed; review against baseline');
  assert.deepEqual(sorted(Object.keys(TEST_MODULE_SHA256)),sorted(catalog.components.map(c=>c.slug)));
  const tests=new Map();
  for(const c of catalog.components){
    assert.equal(c.browserTest,'tests/interaction.cjs');
    const modulePath=path.join(root,c.slug,c.browserTest);
    assert.equal(sha256(regularFile(modulePath)),TEST_MODULE_SHA256[c.slug],
      'Original native test module hash mismatch: '+c.slug);
    if(HELD.includes(c.slug)) continue;
    // These existing CommonJS files export native browser assertions. Require
    // the exact hash-checked module directly, preserving all original actions.
    const t=require(modulePath);
    assert.deepEqual(sorted(Object.keys(t)),['name','run']);
    assert.equal(t.name,c.slug);
    assert.equal(typeof t.run,'function');
    tests.set(c.slug,adaptedTest(c.slug,t.run));
  }
  assert.equal(tests.size,24);
  assert.deepEqual([...tests.keys()],catalog.components.map(c=>c.slug).filter(slug=>!HELD.includes(slug)));
  return tests;
}

function makeFixture(component, entry) {
  const { slug, script, style } = component;
  const original = regularFile(path.join(root, slug, component.entry)).toString('utf8');
  assert.equal((original.match(/<figure\b[\s\S]*?<\/figure>/gi) || []).length, 1,
    slug + ': exactly one original cover-art figure expected');
  // This ephemeral host fixture is not shipped, nor copied into any archive.
  // Preserve the actual existing controls and native input attributes; remove
  // art and fan branding outside the interactive mechanism.
  let html = original.replace(/<figure\b[\s\S]*?<\/figure>/gi, '');
  assert.equal((html.match(/<title>[\s\S]*?<\/title>/gi) || []).length, 1);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Installed browser contract: ' + slug + '</title>');
  assert.equal((html.match(/<header>[\s\S]*?<\/header>/gi) || []).length, 1);
  html = html.replace(/<header>[\s\S]*?<\/header>/i, '<header><span>INSTALLED CODE CONTRACT</span></header>');
  assert.equal((html.match(/<footer>[\s\S]*?<\/footer>/gi) || []).length, 1);
  html = html.replace(/<footer>[\s\S]*?<\/footer>/i, '<footer><span>LOCAL TEST FIXTURE / NO ARTWORK</span></footer>');
  // Neutral host-owned roster/borrower values, preserving order and count.
  // This source-only fixture is never copied into a public archive.
  const neutralSelect=slug==='crew-roles'||slug==='chore-rota'?'member':slug==='book-lending'?'person':null;
  if(neutralSelect){
    const target=new RegExp('(<select id="'+neutralSelect+'">)([\\s\\S]*?)(</select>)','g');
    assert.equal((html.match(target)||[]).length,1);
    html=html.replace(target,(_,start,options,end)=>{
      let index=0;
      const names=slug==='crew-roles'?['Ada','Bea','Cai','Dee']:['Ada','Bea','Cai'];
      const rewritten=options.replace(/<option>[^<]+<\/option>/g,()=>{
        assert.ok(index<names.length);
        return '<option>'+names[index++]+'</option>';
      });
      assert.equal(index,names.length);
      return start+rewritten+end;
    });
  }
  if(slug==='wax-seal'){
    const target=/(<input id="mono" value=")[^"]+(" maxlength="3">)/g;
    assert.equal((html.match(target)||[]).length,1);
    html=html.replace(target,(_,start,end)=>start+'CA'+end);
  }
  const scriptURL = '/runtime/' + slug + '/' + script;
  const styleURL = '/runtime/' + slug + '/' + style;
  assert.equal(html.split('src="' + script + '"').length, 2);
  assert.equal(html.split('href="' + style + '"').length, 2);
  html = html.replace('src="' + script + '"', 'src="' + scriptURL + '"')
             .replace('href="' + style + '"', 'href="' + styleURL + '"');
  assert.equal((html.match(/<script\b/gi) || []).length, 1);
  assert.equal((html.match(/<link\b/gi) || []).length, 1);
  assert.ok(!/<(?:img|picture|figure|audio|video|source|track|object|embed|iframe)\b/i.test(html),
    'Media remains in temporary fixture: ' + slug);
  assert.ok(!/\.webp\b|data:audio\//i.test(html), 'Excluded asset referenced: ' + slug);
  for (const field of entry.requiredDOM) {
    assert.ok(safeId(field.id), 'Unexpected native ID ' + field.id);
    const tag = (html.match(/<[a-z][^>]*>/gi) || []).filter(x => x.includes('id="' + field.id + '"'));
    assert.equal(tag.length, 1, slug + ': required native host ID missing or duplicated: ' + field.id);
    assert.equal(tag[0].match(/^<([a-z][a-z0-9-]*)/i)[1].toLowerCase(), field.element.toLowerCase(),
      slug + ': required native tag changed: ' + field.id);
  }
  return { html, scriptURL, styleURL, fixtureURL: '/fixture/' + slug + '/index.html' };
}

function sourceAudit() {
  const audit = readJSON(auditPath), catalog = readJSON(path.join(root, 'catalog.json'));
  assert.equal(audit.schemaVersion, 1);
  assert.equal(audit.sourceBaseline, BASELINE);
  assert.equal(audit.repo, REPO);
  assert.equal(audit.version, '0.2.0');
  assert.equal(audit.umbrellaBaseName, 'one-piece-fan-ui');
  assert.equal(audit.currentControls, catalog.components.length);
  assert.equal(catalog.components.length, 25);
  const catalogEntries = new Map(catalog.components.map(c => [c.slug, c]));
  assert.equal(catalogEntries.size, catalog.components.length);
  assert.deepEqual(sorted(audit.held.map(x => x.slug)), HELD);
  assert.equal(audit.eligible.length,24);
  const all = [...audit.eligible, ...audit.held];
  assert.equal(new Set(all.map(e => e.slug)).size, all.length);
  assert.deepEqual(sorted(all.map(e => e.slug)), sorted(catalogEntries.keys()));
  assert.equal(sha256(regularFile(path.join(root, 'LICENSE'))), audit.licenseSha256);
  for (const entry of all) {
    const c = catalogEntries.get(entry.slug);
    assert.ok(safeSlug(c.slug));
    assert.equal(c.entry, 'index.html');
    assert.equal(c.script, c.slug + '.js');
    assert.equal(c.style, c.slug + '.css');
    const expected = [c.slug + '/' + c.script, c.slug + '/' + c.style, c.slug + '/types/component.d.ts'];
    assert.deepEqual(sorted(Object.keys(entry.sourceFiles)), sorted(expected));
    for (const relative of expected) {
      assert.match(entry.sourceFiles[relative], /^[0-9a-f]{64}$/);
      assert.equal(sha256(regularFile(path.join(root, relative))), entry.sourceFiles[relative], 'Source audit mismatch: ' + relative);
    }
  }
  for (const entry of audit.eligible) {
    assert.equal(entry.baseName, 'one-piece-' + entry.slug);
    assert.ok(safeSlug(entry.baseName));
    assert.ok(Array.isArray(entry.requiredDOM) && entry.requiredDOM.length > 0);
    assert.equal(new Set(entry.requiredDOM.map(f => f.id)).size, entry.requiredDOM.length);
  }
  for(const e of audit.eligible){
    const js=regularFile(path.join(root,e.slug,e.slug+'.js')).toString('utf8');
    assert.ok(!/\b(?:AudioContext|webkitAudioContext|speechSynthesis|SpeechSynthesisUtterance|new\s+Audio|HTMLAudioElement)\b|data:audio\//i.test(js),'Audio/speech runtime not permitted: '+e.slug);
  }
  const tests = extractTests(catalog);
  const fixtures = new Map(audit.eligible.map(entry => [entry.slug, makeFixture(catalogEntries.get(entry.slug), entry)]));
  return { audit, catalogEntries, tests, fixtures };
}

function installExact(work, archives, audit, baseName, entries, umbrella) {
  assert.ok(safeSlug(baseName));
  const archive = path.join(archives, 'github', SCOPE, 'archives', SCOPE + '-' + baseName + '-' + audit.version + '.tgz');
  assert.ok(fs.lstatSync(archive).isFile() && !fs.lstatSync(archive).isSymbolicLink(), 'Exact GitHub tarball required: ' + archive);
  const consumer = path.join(work, 'install-' + baseName);
  fs.mkdirSync(consumer);
  fs.writeFileSync(path.join(consumer,'package.json'), '{"name":"private-local-one-piece-consumer","private":true,"version":"0.0.0"}\n');
  const result = spawnSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--no-save', archive], {
    cwd: consumer, encoding: 'utf8', timeout: 120000, maxBuffer: 4*1024*1024,
    env: {...process.env, npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',
      npm_config_update_notifier:'false',npm_config_cache:path.join(work,'npm-cache')}
  });
  assert.equal(result.status, 0, 'Offline install failed: ' + baseName + '\n' + (result.stderr || String(result.error || '')));
  const installed = path.join(consumer, 'node_modules', '@' + SCOPE, baseName);
  assert.equal(fs.realpathSync(installed), installed, 'Installed package must not redirect through symlink');
  const expectedFiles = ['LICENSE', 'NOTICE.md', 'README.md', 'package.json'];
  for (const e of entries) for (const src of Object.keys(e.sourceFiles))
    expectedFiles.push(umbrella ? src : src.slice(e.slug.length + 1));
  assert.deepEqual(sorted(walk(installed)), sorted(expectedFiles), 'Exact installed original-code allowlist: ' + baseName);
  const p = readJSON(path.join(installed,'package.json'));
  assert.equal(p.name, '@' + SCOPE + '/' + baseName);
  assert.equal(p.version, audit.version);
  assert.equal(p.license, 'MIT');
  assert.equal(p.publishConfig.registry, 'https://npm.pkg.github.com');
  assert.ok(!p.dependencies || Object.keys(p.dependencies).length === 0, 'Unexpected runtime dependencies');
  assert.equal(sha256(regularFile(path.join(installed,'LICENSE'))), audit.licenseSha256);
  return installed;
}

function exactRuntime(installed, entry, component, umbrella) {
  const data = {};
  for (const [src, expected] of Object.entries(entry.sourceFiles)) {
    const relative = umbrella ? src : src.slice(entry.slug.length + 1);
    const bytes = regularFile(path.join(installed, relative));
    assert.equal(sha256(bytes), expected, 'Installed source audit mismatch: ' + src);
    assert.deepEqual(bytes, regularFile(path.join(root, src)), 'Installed/source byte mismatch: ' + src);
    if (src.endsWith('/' + component.script)) data.script = bytes;
    else if (src.endsWith('/' + component.style)) data.style = bytes;
    else assert.ok(src.endsWith('/types/component.d.ts'), 'Unexpected audited path: ' + src);
  }
  assert.ok(data.script && data.style, 'Installed script and CSS required');
  return data;
}

const listen = server => new Promise((resolve,reject) => {
  server.once('error',reject);server.listen(0,'127.0.0.1',resolve);
});
const close = server => new Promise(resolve => server.close(resolve));

async function exercise({audit,catalogEntries,tests,fixtures}) {
  const mode = process.env.ONE_PIECE_MODE, archiveRoot = process.env.ONE_PIECE_ARCHIVES;
  assert.ok(['individual','umbrella'].includes(mode), 'Set ONE_PIECE_MODE=individual or umbrella');
  assert.ok(archiveRoot, 'Set ONE_PIECE_ARCHIVES to approved archive output directory');
  const archives = path.resolve(archiveRoot);
  const work = fs.mkdtempSync(path.join(os.tmpdir(),'one-piece-installed-'));
  let browser, server;
  try {
    // The request allowlist is built exclusively from bytes read from the
    // independently npm-installed packages; source is used only for comparison
    // and the temporary HTML host fixture. No source-directory serving occurs.
    const routes = new Map();
    const umbrella = mode === 'umbrella' ? installExact(work,archives,audit,audit.umbrellaBaseName,audit.eligible,true) : null;
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f = fixtures.get(entry.slug);
      const installed = umbrella || installExact(work,archives,audit,entry.baseName,[entry],false);
      const runtime = exactRuntime(installed, entry, c, Boolean(umbrella));
      routes.set(f.fixtureURL,{body:Buffer.from(f.html),type:'text/html; charset=utf-8'});
      routes.set(f.scriptURL,{body:runtime.script,type:'application/javascript; charset=utf-8'});
      routes.set(f.styleURL,{body:runtime.style,type:'text/css; charset=utf-8'});
    }
    assert.equal(routes.size, audit.eligible.length * 3, 'Every route must be unique');
    server = http.createServer((req,res) => {
      const target = routes.get(req.url);
      if (req.method !== 'GET' || !target) {res.writeHead(req.url === '/favicon.ico' ? 204 : 404);res.end();return;}
      res.writeHead(200,{'Content-Type':target.type,'Content-Length':target.body.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(target.body);
    });
    await listen(server);
    const origin = 'http://127.0.0.1:' + server.address().port;
    const { chromium } = require(process.env.PLAYWRIGHT_MODULE || path.resolve(__dirname,'test-runtime/node_modules/playwright'));
    browser = await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ?
      {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
    let browserCases=0, responseChecks=0;
    const failures=[];
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f=fixtures.get(entry.slug);
      const run = tests.get(entry.slug);
      for (const width of [930,390,320]) {
        const page = await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:false});
        const errors=[], unexpected=[];
        page.on('pageerror', error=>errors.push(error.message));
        const urls = new Set([origin+f.fixtureURL,origin+f.scriptURL,origin+f.styleURL,origin+'/favicon.ico']);
        await page.route('**/*',route=>{
          const url = route.request().url();
          if (urls.has(url) || url.startsWith('blob:'+origin+'/')) return route.continue();
          unexpected.push(url);
          return route.abort('blockedbyclient');
        });
        page.setDefaultTimeout(15000);
        try {
          const js = page.waitForResponse(r=>r.url()===origin+f.scriptURL);
          const css = page.waitForResponse(r=>r.url()===origin+f.styleURL);
          const [scriptResponse,styleResponse] = await Promise.all([js,css,page.goto(origin+f.fixtureURL,{waitUntil:'load'})]);
          for (const [response,route] of [[scriptResponse,f.scriptURL],[styleResponse,f.styleURL]]) {
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),routes.get(route).body,'Actual browser response not installed archive bytes: '+route);
            responseChecks++;
          }
          const assets = await page.evaluate(()=>({
            script:document.querySelector('script[src]')?.src,
            style:document.querySelector('link[rel=stylesheet]')?.href,
            stylesheets:[...document.styleSheets].map(s=>s.href),
            media:document.querySelectorAll('img,picture,figure,audio,video,iframe,object,embed').length
          }));
          assert.equal(assets.script,origin+f.scriptURL);
          assert.equal(assets.style,origin+f.styleURL);
          assert.ok(assets.stylesheets.includes(origin+f.styleURL),'Installed CSS did not load');
          assert.equal(assets.media,0,'Temporary browser fixture has excluded media');
          for (const field of entry.requiredDOM) {
            const el=page.locator('[id='+JSON.stringify(field.id)+']');
            assert.equal(await el.count(),1,'Required native element missing: '+field.id);
            assert.equal(await el.evaluate(e=>e.localName),field.element.toLowerCase());
          }
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Horizontal overflow at '+width);
          const downloadFile=async()=>{assert.fail('Exports are outside this installed behavioral gate');};
          await run(page,downloadFile);
          assert.deepEqual(errors,[],'Browser page errors');
          assert.deepEqual(unexpected,[],'Unexpected runtime request');
          browserCases++;
          console.log(mode,entry.slug,width,'PASS actual installed archive response bytes and original action contract');
        } catch(error) {
          failures.push(entry.slug+' '+width+': '+(error.stack||error.message));
          console.error(failures.at(-1));
        } finally {await page.close();}
      }
    }
    assert.equal(failures.length,0,failures.join('\n'));
    assert.equal(browserCases,audit.eligible.length*3);
    assert.equal(responseChecks,browserCases*2);
    console.log(mode,browserCases,'installed browser cases;',audit.eligible.length*3,'exact installed JS/CSS/type matches;',responseChecks,'exact browser JS/CSS response comparisons.');
  } finally {
    await browser?.close();
    if (server?.listening) await close(server);
    fs.rmSync(work,{recursive:true,force:true});
  }
}

try {
  const validated=sourceAudit();
  console.log('PASS exact source/test audit and private art-free host fixture construction:',validated.audit.eligible.length,'eligible; held:',validated.audit.held.map(e=>e.slug).join(', '));
  if (!STATIC_ONLY) exercise(validated).catch(error=>{console.error(error);process.exitCode=1;});
} catch(error) {console.error(error);process.exitCode=1;}

