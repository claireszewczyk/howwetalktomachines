(() => {
  if (customElements.get('japan-fill')) return;
  const LIBS = [
    ['/vendor/d3.min.js', '', () => window.d3],
    ['/vendor/topojson-client.min.js', '', () => window.topojson]
  ];
  const load = ([src, integrity, ready]) => ready() ? Promise.resolve() : new Promise((res, rej) => {
    let s = document.querySelector('script[src="' + src + '"]');
    if (!s) { s = document.createElement('script'); s.src = src; document.head.appendChild(s); }
    s.addEventListener('load', res); s.addEventListener('error', rej);
    if (ready()) res();
  });
  let geoP = null;
  const getGeo = () => geoP || (geoP = LIBS.reduce((p, l) => p.then(() => load(l)), Promise.resolve())
    .then(() => fetch('/vendor/countries-110m.json'))
    .then(r => r.json())
    .then(t => topojson.feature(t, t.objects.countries).features.find(f => f.id === '392')));

  const NS = 'http://www.w3.org/2000/svg';
  const el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };

  class JapanFill extends HTMLElement {
    static get observedAttributes() { return ['value', 'ai', 'total', 'mark']; }
    constructor() { super(); this._v = 0; this._ai = 0; this._total = 945; this._mark = 415; }
    set value(v) { this._v = +v || 0; this.update(); } get value() { return this._v; }
    set ai(v) { this._ai = +v || 0; this.update(); } get ai() { return this._ai; }
    set total(v) { this._total = +v || 945; this.update(); }
    set mark(v) { this._mark = +v || 0; this.update(); }
    attributeChangedCallback(n, o, v) { this[n] = v; }
    connectedCallback() {
      this.style.display = 'block';
      if (this._svg) return;
      const W = 460, H = 440;
      this._W = W; this._H = H;
      const svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', height: '100%', role: 'img', 'aria-label': 'Map of Japan filling with data center electricity use' });
      svg.style.display = 'block'; svg.style.overflow = 'visible';
      this.appendChild(svg); this._svg = svg;
      getGeo().then(f => this.draw(f)).catch(() => { this.textContent = 'Map unavailable'; });
    }
    draw(f) {
      const W = this._W, H = this._H, pad = 8;
      const proj = d3.geoMercator().fitExtent([[pad, pad], [W - pad, H - pad]], f);
      const d = d3.geoPath(proj)(f);
      // area-proportional fill levels: rasterize, accumulate filled pixels from the bottom up
      const S = 2, cv = document.createElement('canvas'); cv.width = W * S; cv.height = H * S;
      const cx = cv.getContext('2d'); cx.scale(S, S); cx.fill(new Path2D(d));
      const px = cx.getImageData(0, 0, cv.width, cv.height).data, rows = new Float64Array(cv.height);
      for (let y = 0; y < cv.height; y++) { let c = 0; for (let x = 0; x < cv.width; x++) if (px[(y * cv.width + x) * 4 + 3] > 127) c++; rows[y] = c; }
      const cum = new Float64Array(cv.height + 1); for (let y = cv.height - 1; y >= 0; y--) cum[y] = cum[y + 1] + rows[y];
      const tot = cum[0];
      this._level = frac => { if (frac <= 0) return H; if (frac >= 1) return 0; const t = tot * frac; let y = cv.height - 1; while (y > 0 && cum[y] < t) y--; return y / S; };
      const id = 'jp' + Math.random().toString(36).slice(2, 8);
      const defs = el('defs', {}), clip = el('clipPath', { id }); clip.appendChild(el('path', { d })); defs.appendChild(clip);
      const g = el('g', { 'clip-path': 'url(#' + id + ')' });
      g.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#14226A' }));
      this._blue = el('rect', { x: 0, y: H, width: W, height: 0, fill: '#2FD3CB' });
      this._orange = el('rect', { x: 0, y: H, width: W, height: 0, fill: '#FF7A2B' });
      g.appendChild(this._blue); g.appendChild(this._orange);
      const outline = el('path', { d, fill: 'none', stroke: '#6BB2FF', 'stroke-width': 1.5, 'stroke-linejoin': 'round' });
      this._markLine = el('line', { x1: 0, x2: W, stroke: '#FFFFFF', 'stroke-width': 1.5, 'stroke-dasharray': '5 5', opacity: 0 });
      this._markTxt = el('text', { x: 0, 'font-family': "'IBM Plex Mono',monospace", 'font-size': 12, fill: '#B9C7EE', opacity: 0 });
      this._markTxt.textContent = '2024 · 415 TWh';
      [defs, g, outline, this._markLine, this._markTxt].forEach(n => this._svg.appendChild(n));
      this.update();
    }
    update() {
      if (!this._level) return;
      const H = this._H, T = this._total;
      const yb = this._level(this._v / T), yo = this._level(Math.min(this._v, this._ai) / T);
      this._blue.setAttribute('y', yb); this._blue.setAttribute('height', H - yb);
      this._orange.setAttribute('y', yo); this._orange.setAttribute('height', H - yo);
      const ym = this._level(this._mark / T), shown = this._v >= this._mark ? 1 : 0;
      this._markLine.setAttribute('y1', ym); this._markLine.setAttribute('y2', ym); this._markLine.setAttribute('opacity', shown * .7);
      this._markTxt.setAttribute('y', ym - 6); this._markTxt.setAttribute('opacity', shown);
    }
  }
  customElements.define('japan-fill', JapanFill);
})();
