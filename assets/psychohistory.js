// The two toys in research note 006. Everything runs in the page.
(() => {
const $ = s => document.querySelector(s);

// ---- how late is the correction? Same equations and settings as the June script ----
const tau = $('#tau');
if (tau) {
  const r = .02, k = 1, d = .04, mu = .02, g = .01, dt = 1, T = 8000, CRIT = 244.6;
  const draw = () => {
    const lag = +tau.value, N = [.15], E = [.2];
    for (let i = 0; i < T; i++) {
      const q = N[Math.max(0, i - lag)];
      N.push(N[i] + dt * (N[i] * (r * (1 - N[i] / k) - d * E[i])));
      E.push(E[i] + dt * (mu * q * (1 - q / k) - g * E[i]));
    }
    let p = '';
    for (let i = 0; i <= T; i += 20) p += (i ? 'L' : 'M') + (50 + i / T * 690).toFixed(1) + ' ' + (262 - E[i] / .8 * 236).toFixed(1);
    $('#wave').setAttribute('d', p);
    $('#tauout').textContent = lag;
    $('#tausays').textContent = lag === 0 ? 'No delay. It wobbles a few times and settles.'
      : lag < CRIT ? `Delay ${lag}. Still dying out, just slower.`
      : `Delay ${lag}. Boom and bust, forever.`;
  };
  tau.addEventListener('input', draw); draw();
}

// ---- can you keep it quiet? Stress halves each year, warning at 3/4 ----
const years = [1, 2, 3].map(i => $('#u' + i));
if (years[0]) {
  const draw = () => {
    const u = years.map(e => +e.value / 16);
    let x = 0, first = 0;
    u.forEach((v, i) => {
      x = Math.min(1, x / 2 + v);
      if (x >= .75 && !first) first = i + 1;
      const h = x * 200, b = $('#b' + (i + 1));
      b.setAttribute('y', 232 - h); b.setAttribute('height', h);
      b.setAttribute('fill', x >= .75 ? '#D9480F' : '#2F47FF');
      $('#v' + (i + 1)).textContent = x.toFixed(2) + (x >= .75 ? ' warning' : '');
      $('#v' + (i + 1)).setAttribute('y', 224 - h);
      $('#o' + (i + 1)).textContent = v.toFixed(2);
    });
    const B = u[0] + u[1] + u[2], t = 'Total ' + B.toFixed(2) + '. ';
    $('#toysays').textContent = t + (B < 1 ? 'Too little to set it off, however you spread it.'
      : B >= 1.375 ? `Warning in year ${first}. No way to spread this much quietly.`
      : first ? `Warning in year ${first}. The same total could have stayed quiet.`
      : 'Quiet. The same total could have set it off.');
  };
  years.forEach(e => e.addEventListener('input', draw)); draw();
}
})();
