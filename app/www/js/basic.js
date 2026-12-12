/* Basic: a phone-style calculator with big keys. AC, ( ), %, digits, ., the four operations, backspace and =.
   × and ÷ before + and −; a + b% adds b percent of a. Hold ⌫ to clear. The last lines stay above the display. */
(function (root) {
  'use strict';
  const { el } = UI;
  const haptic = UI.haptic || (() => {});
  const OPS = { '+': '+', '−': '-', '×': '*', '÷': '/' };

  // recursive descent: expr = term (± term)*, term = factor (×÷ factor)*, factor = −factor | (expr) or number, then %s.
  // a + b% and a − b% mean a ± b% of a, as on phone calculators; elsewhere b% is b/100.
  // Unclosed brackets close at the end and a trailing operator is ignored, so the live answer works while typing.
  function evaluate(s) {
    let t = s.match(/\d*\.?\d+(?:e[-+]?\d+)?|\d+\.|[+−×÷()%]/g) || [];
    while (t.length && /^[+−×÷(]$/.test(t[t.length - 1])) t.pop();
    if (!t.length) return null;
    let i = 0, bad = false;
    const peek = () => t[i];
    function factor() {
      const x = t[i];
      if (x === '−') { i++; const f = factor(); return { v: -f.v, pct: f.pct }; }
      if (x === '+') { i++; return factor(); }
      let v;
      if (x === '(') { i++; v = expr(); if (peek() === ')') i++; }
      else if (x !== undefined && /\d|\./.test(x)) { i++; v = parseFloat(x); }
      else { bad = true; i++; return { v: NaN }; }
      let pct = false;
      while (peek() === '%') { i++; v /= 100; pct = true; }
      return { v, pct };
    }
    function term() {
      let f = factor(), v = f.v, pct = f.pct;
      for (;;) {
        const o = peek();
        if (o === '×' || o === '÷') { i++; const g = factor(); v = o === '×' ? v * g.v : v / g.v; pct = false; }
        else if (o === '(' || (o !== undefined && /\d/.test(o))) { const g = factor(); v *= g.v; pct = false; }   // 2(3) is 2×3
        else break;
      }
      return { v, pct };
    }
    function expr() {
      let v = term().v;
      while (peek() === '+' || peek() === '−') {
        const o = t[i++], r = term(), d = r.pct ? v * r.v : r.v;
        v = o === '+' ? v + d : v - d;
      }
      return v;
    }
    const v = expr();
    while (peek() === ')') { i++; }
    if (bad || i < t.length) return null;
    return v;
  }
  function fmt(x) {
    if (x == null) return '';
    if (!isFinite(x)) return isNaN(x) ? 'Error' : 'Cannot divide by 0';
    if (x === 0) return '0';
    const a = Math.abs(x);
    let s = a >= 1e-6 && a < 1e12 ? String(+x.toPrecision(12)) : x.toPrecision(10).replace(/\.?0+e/, 'e');
    if (!/e/.test(s)) { const [i, d] = s.split('.'); s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d : ''); }
    return s.replace('-', '−');
  }
  const pretty = (s) => s.replace(/\d+(?:\.\d*)?/g, (m) => { const [i, d] = m.split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d !== undefined ? '.' + d : ''); });

  class BasicPage {
    constructor(app, state = {}) {
      this.app = app; this.kind = 'basic'; this.fullscreen = true;
      this.expr = state.expr || ''; this.tape = Array.isArray(state.tape) ? state.tape.slice(-20) : []; this.done = !!state.done;
      this.root = el('div', { class: 'page basic' });
      this.tapeEl = el('div', { class: 'bc-tape' });
      this.exprEl = el('div', { class: 'bc-expr' });
      this.prevEl = el('div', { class: 'bc-prev' });
      const scr = el('div', { class: 'bc-screen' }, this.tapeEl, this.exprEl, this.prevEl);
      const keys = el('div', { class: 'bc-keys' });
      // keys act on touch-down, not on click: a click is dropped when the finger slides a little or two taps come fast
      const K = (label, cls, fn) => {
        const b = el('button', { class: 'bc-k ' + cls, text: label, 'aria-label': label, tabindex: '-1' });
        b.addEventListener('pointerdown', (e) => { e.preventDefault(); if (e.button > 0) return; b.classList.add('down'); try { haptic(); } catch (x) { /* none */ } fn(e); });
        const up = () => b.classList.remove('down'); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
        b.addEventListener('contextmenu', (e) => e.preventDefault());
        keys.append(b); return b;
      };
      // like a phone calculator: AC ( ) % ÷ on top, operators down the right, 0 . ⌫ = along the bottom
      for (const k of ['AC', '( )', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '⌫', '=']) {
        if (OPS[k]) K(k, 'op', () => this.op(k));
        else if (k === '=') K('=', 'eq', () => this.enter()).setAttribute('aria-label', 'enter');
        else if (k === 'AC') K('AC', 'ac', () => this.clear()).setAttribute('aria-label', 'AC');
        else if (k === '( )') K('( )', 'op fn', () => this.paren()).setAttribute('aria-label', 'brackets');
        else if (k === '%') K('%', 'op fn', () => this.pct());
        else if (k === '⌫') {
          let t; const b = K('⌫', 'num bs', () => { this.back(); clearTimeout(t); t = setTimeout(() => this.clear(), 600); });
          b.setAttribute('aria-label', 'Backspace, hold to clear');
          const c = () => clearTimeout(t); b.addEventListener('pointerup', c); b.addEventListener('pointerleave', c); b.addEventListener('pointercancel', c);
        } else K(k, 'num', () => this.digit(k));
      }
      this.root.append(scr, keys);
      this.root.tabIndex = 0;
      this.root.addEventListener('keydown', (e) => {
        const m = { '*': '×', '/': '÷', '-': '−', '+': '+', x: '×' }[e.key];
        if (/^[0-9.]$/.test(e.key)) this.digit(e.key); else if (m) this.op(m);
        else if (e.key === '(' || e.key === ')') this.paren(e.key); else if (e.key === '%') this.pct();
        else if (e.key === 'Enter' || e.key === '=') this.enter(); else if (e.key === 'Backspace') this.back(); else if (e.key === 'Escape') this.clear(); else return;
        e.preventDefault();
      });
      this.render();
    }
    serialize() { return { expr: this.expr, tape: this.tape.slice(-20), done: this.done }; }
    onShow() { setTimeout(() => this.root.focus({ preventScroll: true }), 30); }
    digit(d) {
      if (this.done) { this.expr = ''; this.done = false; }
      if (/[)%]$/.test(this.expr)) this.expr += '×';
      const cur = (this.expr.match(/[\d.]*$/) || [''])[0];
      if (d === '.' && cur.includes('.')) return;
      if (d === '.' && cur === '') d = '0.';
      if (cur === '0' && d !== '.') this.expr = this.expr.slice(0, -1);
      if (cur.replace('.', '').length >= 15) return;
      this.expr += d; this.render();
    }
    op(o) {
      this.done = false;
      if (this.expr === '' ) { if (o === '−') { this.expr = '−'; this.render(); } return; }
      const last = this.expr.slice(-1);
      if (last === '(') { if (o === '−') { this.expr += o; this.render(); } return; }
      if (OPS[last]) { if (o === '−' && (last === '×' || last === '÷')) this.expr += o; else this.expr = this.expr.replace(/[+−×÷]+$/, '') + o; }
      else this.expr += o;
      this.render();
    }
    /** one key for both brackets: ( to start a group, ) once a group has something to close */
    paren(want) {
      if (this.done) this.done = false;
      const open = (this.expr.match(/\(/g) || []).length - (this.expr.match(/\)/g) || []).length;
      const last = this.expr.slice(-1);
      const canClose = open > 0 && /[\d.)%]/.test(last);
      if (want === ')' ? canClose : want !== '(' && canClose) this.expr += ')';
      else if (want !== ')') { if (/[\d.)%]/.test(last)) this.expr += '×'; this.expr += '('; }
      this.render();
    }
    pct() {
      if (this.done) this.done = false;
      if (/[\d.)]$/.test(this.expr)) { this.expr += '%'; this.render(); }
    }
    back() { if (this.done) { this.done = false; } this.expr = this.expr.slice(0, -1); this.render(); }
    clear() { this.expr = ''; this.done = false; this.render(); }
    enter() {
      if (!this.expr || this.done) return;
      const r = evaluate(this.expr);
      if (r == null) return;
      this.tape.push(pretty(this.expr) + ' = ' + fmt(r)); this.tape = this.tape.slice(-20);
      this.expr = isFinite(r) ? String(+r.toPrecision(15)).replace('-', '−') : ''; this.done = true;
      this.render(); this.app.saveSoon();
    }
    render() {
      this.tapeEl.innerHTML = ''; for (const l of this.tape.slice(-8)) this.tapeEl.append(el('div', { text: l }));
      const shown = this.done ? fmt(+this.expr.replace('−', '-')) : pretty(this.expr);
      this.exprEl.innerHTML = ''; this.exprEl.append(el('span', { text: shown || '0' }));
      const n = shown.length; this.exprEl.style.fontSize = n > 16 ? '30px' : n > 11 ? '40px' : '52px';
      // a live preview of the answer while typing
      const live = !this.done && /[+−×÷(%]/.test(this.expr.replace(/^−/, '')) && /\d/.test(this.expr) ? evaluate(this.expr) : null;
      this.prevEl.textContent = live == null ? '' : '= ' + fmt(live);
      this.app.saveSoon();
    }
  }
  root.Basic = { BasicPage, evaluate };
})(typeof window !== 'undefined' ? window : globalThis);
