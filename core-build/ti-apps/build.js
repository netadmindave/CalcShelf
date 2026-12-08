// Builds the TI-Nspire CX II version of the Variable Solver, rearranged by Giac for every variable the formulas can be
// solved for, and written as Lua data into solver.lua. Then luna packs it into a .tns.
//   node core-build/ti-apps/build.js [out-dir]
//       CalcShelf's optics, optoelectronics and semiconductor formulas → CalcShelf-Solver.tns
//   node core-build/ti-apps/build.js [out-dir] --only path/to/module.json
//       just that module's formulas (each of its sections is a topic) → <module id>-Solver.tns; also --name, --title
// Needs core-build/ti-apps/luna (or `luna` on the PATH) for the .tns; without it only the .lua is written.
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../..'), WWW = ROOT + '/app/www';
const argv = process.argv.slice(2);
const opt = (k) => { const i = argv.indexOf(k); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return v; };
const ONLY = opt('--only'), NAME_OPT = opt('--name'), TITLE_OPT = opt('--title');
const OUT = path.resolve(argv[0] || __dirname + '/out');
fs.mkdirSync(OUT, { recursive: true });

/* ---------------------------------------------------------------- the app's own code, outside a browser */
global.self = global; global.window = global;
global.Units = require(WWW + '/js/units.js');
global.GiacFmt = require(WWW + '/js/giacfmt.js');
require(WWW + '/data/quantities.js');
require(WWW + '/data/formulas.js');
global.UI = { el: () => ({}), toast: () => {}, renderTex: () => {}, Sheet: {} };
const optics = JSON.parse(fs.readFileSync(WWW + '/modules/optics.json', 'utf8'));
const only = ONLY ? JSON.parse(fs.readFileSync(path.resolve(ONLY), 'utf8')) : null;
global.Modules = { list: [{ m: only || optics }] };
const LIB_OPTICS = /^Optics:/;
global.FORMULAS = only ? [] : global.FORMULAS.filter((f) => LIB_OPTICS.test(f.cat));
require(WWW + '/js/varsolver.js');
const { VS } = global.VarSolver;
VS.build();
const NAME = NAME_OPT || (only ? only.id + '-Solver' : 'CalcShelf-Solver');
const TITLE = TITLE_OPT || (only ? only.name : 'CalcShelf Solver');
const ABOUT = only ? (only.description || only.name) + ' ' + 'Enter the values you know: each formula left with one unknown is solved, and its result feeds the others.'
  : 'Every optics, optoelectronics and semiconductor formula from CalcShelf, in one list. Enter the values you know: each formula left with one unknown is solved, and its result feeds the others.';

/* ---------------------------------------------------------------- topics */
const TOPIC_NAMES = only ? only.sections.filter((x) => x.items.some((i) => i.type === 'formula')).map((x) => x.title) : ['Optics', 'Optoelectronics', 'Semiconductors'];
const TOPIC = only ? Object.fromEntries(TOPIC_NAMES.map((t, i) => [t, i + 1])) : {
  'Light & photons': 1, Geometric: 1, Diffraction: 1, 'Gaussian beams': 1, 'Cavities & films': 1, Fibers: 1, 'Frequency combs': 1, Materials: 1,
  'Rays, waves & Fourier': 1, 'Beams & resonators': 1, 'EM, polarization & layers': 1, Waveguides: 1, 'Classical optics': 1,
  Detection: 2, 'Photons & atoms': 2, 'Lasers & amplifiers': 2, 'Semiconductor photonics': 2, 'Acousto-, electro- & nonlinear': 2,
  Communications: 2, 'Laser design': 2, 'Fiber links & receivers': 2, 'Nonlinear fiber optics': 2, 'Ultrafast pulses': 2,
  'Semiconductor physics': 3, 'Junctions & devices': 3,
  'Optics: geometric': 1, 'Optics: materials': 1, 'Optics: interfaces': 1, 'Optics: diffraction': 1, 'Optics: Gaussian beams': 1, 'Optics: cavities': 1,
  'Optics: light & photons': 1, 'Optics: fibers': 1, 'Optics: frequency combs': 1, 'Optics: detection': 2,
};

/* ---------------------------------------------------------------- Giac expressions → Lua and plain text */
class Unsupported extends Error {}
const FN = { sqrt: 'sqrt', exp: 'exp', ln: 'log', log: 'log', log10: 'log10', sin: 'sin', cos: 'cos', tan: 'tan', asin: 'asin', acos: 'acos', atan: 'atan',
  sinh: 'sinh', cosh: 'cosh', tanh: 'tanh', asinh: 'asinh', acosh: 'acosh', atanh: 'atanh', abs: 'abs', sign: 'sgn', floor: 'floor', ceil: 'ceil', max: 'max', min: 'min',
  sec: 'sec', csc: 'csc', cot: 'cot', erf: 'erf', erfc: 'erfc' };
function toLua(n, idx) {
  const T = (x) => toLua(x, idx);
  switch (n.t) {
    case 'num': { const v = Number(n.v); if (!isFinite(v)) throw new Unsupported('num'); return /e/i.test(n.v) || /\./.test(n.v) ? String(v) : n.v + '.0'; }
    case 'id':
      if (n.v in idx) return 'a[' + idx[n.v] + ']';
      if (n.v === 'pi') return 'PI';
      if (n.v === 'e') return 'EU';
      throw new Unsupported('id ' + n.v);
    case 'paren': return '(' + T(n.a) + ')';
    case 'neg': return '(-' + T(n.a) + ')';
    case 'bin':
      if (n.op === '^') return 'pw(' + T(n.a) + ',' + T(n.b) + ')';
      if ('+-*/'.includes(n.op)) return '(' + T(n.a) + n.op + T(n.b) + ')';
      if (['<', '>', '<=', '>='].includes(n.op)) return '(' + T(n.a) + n.op + T(n.b) + ')';
      if (n.op === '!=') return '(' + T(n.a) + '~=' + T(n.b) + ')';
      if (n.op === '==' || n.op === '=') return '(' + T(n.a) + '==' + T(n.b) + ')';
      if (n.op === 'and' || n.op === 'or') return '(' + T(n.a) + ' ' + n.op + ' ' + T(n.b) + ')';
      throw new Unsupported('op ' + n.op);
    case 'call':
      if (FN[n.f]) return FN[n.f] + '(' + n.args.map(T).join(',') + ')';
      throw new Unsupported('fn ' + n.f);
    default: throw new Unsupported(n.t);
  }
}
const PREC = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 4 };
function toText(n, names, up = 0) {
  const T = (x, p) => toText(x, names, p);
  switch (n.t) {
    case 'num': return n.v;
    case 'id': return names[n.v] || (n.v === 'pi' ? 'π' : n.v);
    case 'paren': return T(n.a, up);
    case 'neg': { const s = '-' + T(n.a, 3); return up > 1 ? '(' + s + ')' : s; }
    case 'bin': {
      const p = PREC[n.op] || 0;
      const s = n.op === '^' ? T(n.a, 5) + '^' + T(n.b, 5) : T(n.a, p) + (n.op === '*' ? '·' : n.op === '=' ? ' = ' : n.op) + T(n.b, n.op === '-' || n.op === '/' ? p + 1 : p);
      return p && p < up ? '(' + s + ')' : s;
    }
    case 'call': return (n.f === 'ln' ? 'ln' : n.f) + '(' + n.args.map((x) => T(x, 0)).join(', ') + ')';
    default: return '?';
  }
}

/* ---------------------------------------------------------------- symbols: TeX → base + subscript (drawn small on the calculator) */
const GREEK = { alpha: 'α', beta: 'β', gamma: 'γ', Gamma: 'Γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', Theta: 'Θ',
  kappa: 'κ', lambda: 'λ', Lambda: 'Λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ', Sigma: 'Σ', tau: 'τ', phi: 'φ', varphi: 'φ', Phi: 'Φ', chi: 'χ', psi: 'ψ',
  omega: 'ω', Omega: 'Ω', hbar: 'ħ', ell: 'ℓ', infty: '∞', circ: '°', prime: '′' };
function plainTex(t) {
  return String(t || '')
    .replace(/\\(?:mathrm|text|mathit|operatorname|boldsymbol|mathbf)\{([^{}]*)\}/g, '$1')
    .replace(/\\([A-Za-z]+)\s*/g, (m, w) => GREEK[w] || (w === 'cdot' ? '·' : w === 'times' ? '×' : w === 'perp' ? '⊥' : w === 'parallel' ? '∥' : ''))
    .replace(/\^\{?\\?prime\}?|'/g, '′').replace(/[{}]/g, '').replace(/\\,/g, ' ').trim();
}
function symParts(tex) {
  const t = String(tex || '');
  // a difference such as E_F − E_Fi is shown whole, not split at its first subscript
  if (/^[^{}]*(\{[^{}]*\}[^{}]*)*[-−][^{}]*/.test(t) && /[-−]/.test(t.replace(/\{[^{}]*\}/g, ''))) return [plainTex(t).replace(/-/g, '−'), ''];
  const m = /^(.*?)(?:_\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}|_(\\?[A-Za-z0-9]+))(.*)$/.exec(t);
  if (!m) return [plainTex(t), ''];
  return [plainTex(m[1] + (m[4] || '')), plainTex(m[2] != null ? m[2] : m[3])];
}

/* ---------------------------------------------------------------- units: display unit, SI factor, alternatives */
// the unit a value starts in: chosen by what the quantity is (a wavelength in nm, a focal length in mm, a pulse in fs …)
function firstUnit(name, sym, list) {
  const has = (u) => list.some((x) => x[0] === u);
  const pick = (u) => { const i = list.findIndex((x) => x[0] === u); if (i > 0) list.unshift(list.splice(i, 1)[0]); };
  const n = String(name) + ' ' + String(sym);
  if (has('nm') && has('mm')) {
    if (/centre thickness|center thickness|plate thickness|Rayleigh|distance from the waist|depth of focus|confocal/i.test(n)) pick('mm');
    else if (/wavelength|Δλ|linewidth|well width|barrier width|oxide|plane spacing|^λ|lattice|Bohr|Debye/i.test(n)) pick('nm');
    else if (/waist|beam radius|beam width|core|mode-field|spot|period|spacing|pitch|slit|groove|depletion|diffusion|channel|base width|emitter|penetration|thickness|width|depth|X_[np]|speckle|fringe|zone|ring|Λ|1\/e|drift|layer|gap|Rayleigh|grating|film/i.test(n)) pick('µm');
    else if (/screen distance|propagation|far field|dispersion length|transfer length|fib(er|re) length|link|span|distance travelled|nonlinear length|walk-off|coherence length/i.test(n)) pick('m');
    else pick('mm');
  } else if (has('m₀') && /effective mass|reduced|particle mass|m\^\*|m_[a-z]+\^\*|μ\^\*/i.test(n)) {
    pick('m₀');
  } else if (has('fs') && has('ns')) {
    if (/pulse period|repetition|round-trip time|round trip/i.test(n)) pick('ns');
    else if (/pulse|duration|delay|width|FWHM|period of|round|cycle|walk|coherence time|τ_p|chirp/i.test(n)) pick('fs');
    else if (/lifetime|recombination|carrier|transit|rise|fall|response|decay|storage|photon|spontaneous|diffusion|time constant|RC/i.test(n)) pick('ns');
  }
  return list;
}
function unitList(u) {
  if (!u) return [];
  let alts = [];
  try { alts = Units.alternatives(u, 1); } catch (e) { alts = []; }
  if (!alts.includes(u)) alts.unshift(u);
  // the units this field uses come first, in this order; the rest of the list follows
  const PREF = ['nm', 'µm', 'mm', 'cm', 'm', 'km', 'pm', 'eV', 'meV', 'J', 'mJ', 'µJ', 'nJ', 'pJ', 'fJ', 'THz', 'GHz', 'MHz', 'kHz', 'Hz',
    'W', 'mW', 'µW', 'nW', 'kW', 's', 'ms', 'µs', 'ns', 'ps', 'fs', '1/cm^3', '1/m^3', 'cm^2', 'm^2', 'mm^2', 'µm^2', 'V', 'mV', 'A', 'mA', 'µA', 'nA'];
  alts = PREF.filter((p) => p !== u && alts.includes(p)).concat(alts.filter((a) => !PREF.includes(a)));
  if (PREF.includes(u)) { alts = PREF.filter((p) => p === u || alts.includes(p)).concat(alts.filter((a) => !PREF.includes(a))); } else alts.unshift(u);
  const out = [];
  for (const a of alts) { try { const f = Units.parse(a).f; if (isFinite(f) && f > 0 && !out.some((o) => o[0] === a)) out.push([a, f]); } catch (e) { /* skip */ } }
  // masses can also be typed in electron masses (m* = 1.08 m₀)
  if (out.length && out[0][0] === 'kg') out.splice(1, 0, ['m₀', 9.1093837015e-31]);
  return out.slice(0, 8);
}

(async () => {
  // Giac runs in a worker thread so a solve that never ends can be stopped (15 s each); answers are cached between builds
  const { Worker } = require('worker_threads');
  const WSRC = `const { parentPort } = require('worker_threads'); const fs = require('fs');
    require(${JSON.stringify(ROOT + '/tests/giacnode.js')})().then((ev) => {
      const w = fs.readFileSync(${JSON.stringify(WWW + '/js/cas-worker.js')}, 'utf8');
      const m = w.match(/const PRELUDE = (\\[[\\s\\S]*?\\]);/); if (m) eval(m[1]).forEach(ev);
      parentPort.on('message', (c) => parentPort.postMessage(ev(c))); parentPort.postMessage('__ready');
    });`;
  let worker = null, ready = null;
  const start = () => { worker = new Worker(WSRC, { eval: true }); ready = new Promise((r) => worker.once('message', r)); };
  const CACHE = OUT + '/solve-cache.json';
  let cache = {}; try { cache = JSON.parse(fs.readFileSync(CACHE, 'utf8')); } catch (e) { /* first build */ }
  let timeouts = 0;
  const solveG = async (cmd) => {
    if (cmd in cache) return cache[cmd];
    if (!worker) start();
    await ready;
    const r = await new Promise((res) => {
      const t = setTimeout(() => { res(null); }, 15000);
      worker.once('message', (v) => { clearTimeout(t); res(v); });
      worker.postMessage(cmd);
    });
    if (r === null) { timeouts++; process.stderr.write('timed out: ' + cmd.slice(0, 120) + '\n'); await worker.terminate(); worker = null; }
    cache[cmd] = r === null ? '' : r;
    return cache[cmd];
  };

  const F = VS.F.filter((f) => TOPIC[f.cat]);
  const used = new Set(); F.forEach((f) => f.vars.forEach((v) => used.add(v.id)));
  const ids = [...used]; const qIndex = {}; ids.forEach((id, k) => { qIndex[id] = k + 1; });
  const stats = { formulas: F.length, quantities: ids.length, closed: 0, numeric: 0, skipped: 0 };

  const L = [];   // Lua source lines
  const str = (s) => JSON.stringify(String(s == null ? '' : s)).replace(/\\u([0-9a-f]{4})/g, (mm, h) => String.fromCharCode(parseInt(h, 16)));
  L.push('-- generated by core-build/ti-apps/build.js from ' + (only ? only.name + ' ' + only.version : 'CalcShelf ' + optics.version + ' (optics module)') + ' — do not edit');
  L.push('APP_TITLE=' + str(TITLE)); L.push('APP_ABOUT=' + str(ABOUT));
  L.push('TOPICS={' + TOPIC_NAMES.map(str).join(',') + '}');
  // which formula set saved values belong to: values saved by another build are not restored onto the wrong variables
  let hsh = 0; for (const ch of ids.join('|')) hsh = (hsh * 31 + ch.charCodeAt(0)) >>> 0;
  L.push('DATA_ID=' + str(NAME + '-' + hsh.toString(36)));
  L.push('Q={');
  for (const id of ids) {
    const q = VS.Q[id];
    let [b, s] = symParts(q.sym);
    if (/^l(max|min)?$/.test(b + s) && /wavelength/i.test(q.name)) { b = 'λ'; s = s || (b + s).slice(1); }
    const units = firstUnit(q.name, q.sym, unitList(q.ui && q.ui.ok ? q.unit : ''));
    const disp = units.length ? units[0] : [q.unit || '', 1];
    L.push('{' + [str(b || q.name), str(s), str(q.name), str(plainTex(q.desc || '').slice(0, 300)), str(q.also || ''), str(disp[0]),
      '{' + units.map((u) => '{' + str(u[0]) + ',' + u[1] + '}').join(',') + '}',
      q.value != null ? q.value : 'nil', q.input ? 'true' : 'false', q.context ? 'true' : 'false', q.hintSI != null ? q.hintSI : 'nil'].join(',') + '},');
  }
  L.push('}');

  L.push('F={');
  let done = 0;
  const DATA = { quantities: {}, formulas: [] };   // the same formulas for the TI-89 and TI-84 writers (ti89.js, ti84.js)
  for (const id of ids) {
    const q = VS.Q[id]; let [b, s] = symParts(q.sym);
    if (/^l(max|min)?$/.test(b + s) && /wavelength/i.test(q.name)) { b = 'λ'; s = s || (b + s).slice(1); }
    const units = firstUnit(q.name, q.sym, unitList(q.ui && q.ui.ok ? q.unit : ''));
    DATA.quantities[qIndex[id]] = { sym: [b || q.name, s], name: q.name, unit: units.length ? units[0] : ['', 1], value: q.value != null ? q.value : null,
      input: !!q.input, hintSI: q.hintSI != null ? q.hintSI : null };
  }
  for (const f of F) {
    const names = {}; f.vars.forEach((v) => { const [b, s] = symParts(VS.Q[v.id].sym); names[v.ph] = b + (s ? '_' + s : ''); });
    const idx = {}; f.vars.forEach((v, k) => { idx[v.ph] = k + 1; });
    let eqAst; try { eqAst = GiacFmt.parse(f.eqp); } catch (e) { stats.skipped++; continue; }
    let resid; try { resid = '(' + toLua(eqAst.a, idx) + ')-(' + toLua(eqAst.b, idx) + ')'; } catch (e) { resid = null; }
    const sol = [], dsol = [];
    for (const x of f.vars) {
      const q = VS.Q[x.id];
      if (q.input || (f.solveFor && !f.solveFor.has(x.name))) { sol.push('false'); dsol.push(null); continue; }
      let asts = []; const okAst = [];
      const ex = VS.explicit(f, x);
      if (ex) asts = [ex];
      else { const r = await solveG('solve(' + f.eqp + ',' + x.ph + ')'); asts = r ? VS.parseSols(r, x.ph) : []; }
      const outs = [];
      for (const a of asts) { try { outs.push([toLua(a, idx), toText(a, names)]); okAst.push(a); } catch (e) { /* not in closed form */ } }
      dsol.push(outs.length ? okAst.splice(0) : (resid ? 'numeric' : null));
      if (outs.length) { stats.closed++; sol.push('{' + outs.map((o) => '{' + str(o[0]) + ',' + str(o[1]) + '}').join(',') + '}'); }
      else if (resid) { stats.numeric++; sol.push('true'); }
      else sol.push('false');
    }
    let when = 'nil'; if (f.when) { try { when = str(toLua(GiacFmt.parse(f.when), idx)); } catch (e) { when = 'nil'; } }
    const unless = f.unlessKnown ? '{' + f.unlessKnown.filter((id) => qIndex[id]).map((id) => qIndex[id]).join(',') + '}' : 'nil';
    L.push('{' + [str(f.title), TOPIC[f.cat], str(f.cat), str(toText(eqAst, names)), '{' + f.vars.map((v) => qIndex[v.id]).join(',') + '}',
      '{' + f.vars.map((v) => v.f).join(',') + '}', '{' + sol.join(',') + '}', resid ? str(resid) : 'nil', f.solveFor ? 'true' : 'false', when, unless,
      str(plainTex(f.note || '').slice(0, 160))].join(',') + '},');
    DATA.formulas.push({ title: f.title, topic: TOPIC[f.cat], cat: f.cat === 'Optics: materials' ? 'Materials' : f.cat, eq: toText(eqAst, names), eqAst,
      vars: f.vars.map((v) => ({ q: qIndex[v.id], ph: v.ph, f: v.f })), sols: dsol, approx: !!f.solveFor, note: plainTex(f.note || '').slice(0, 160) });
    if (++done % 100 === 0) process.stderr.write(done + ' formulas\n');
  }
  L.push('}');
  if (worker) await worker.terminate();
  fs.writeFileSync(CACHE, JSON.stringify(cache));
  if (!only) fs.writeFileSync(OUT + '/solver-data.json', JSON.stringify(DATA));
  stats.timeouts = timeouts;
  const data = L.join('\n') + '\n';
  const app = fs.readFileSync(__dirname + '/solver.lua', 'utf8');
  const lua = app.replace('--[[DATA]]', () => data);
  fs.writeFileSync(OUT + '/' + NAME + '.lua', lua);
  console.log(JSON.stringify(stats), (lua.length / 1024).toFixed(0) + ' KB of Lua');
  const luna = [__dirname + '/luna', 'luna'].find((p) => { try { execFileSync(p, [], { stdio: 'ignore' }); return true; } catch (e) { return e.status != null; } });
  if (luna) { execFileSync(luna, [OUT + '/' + NAME + '.lua', OUT + '/' + NAME + '.tns']); console.log('wrote', OUT + '/' + NAME + '.tns'); }
  else console.log('luna not found: wrote', OUT + '/' + NAME + '.lua only');
})();
