// Same question, politeness and topic flags as Chapter 1.
(() => {
  const prompts = window.CH1?.P;
  if (!prompts?.length) return;
  const chart = document.querySelector('.explorer');
  const svg = chart.querySelector('svg');
  const filters = chart.querySelector('.filters');
  const modes = [
    [p => p[4], 'ask a question', '#42e4d4'],
    [p => p[5], 'say please, thanks or sorry', '#ff924e'],
    [p => p[3] === 6, 'ask AI about itself', '#9dbaff']
  ];

  // Spread the sample evenly in a sunflower spiral around the counter.
  const bubbles = prompts.map((_, i) => {
    const angle = i * Math.PI * (3 - Math.sqrt(5));
    const r = Math.sqrt(103 ** 2 + (211 ** 2 - 103 ** 2) * i / prompts.length);
    const bubble = document.createElementNS(svg.namespaceURI, 'path');
    bubble.setAttribute('d', 'M-6 6V-1a5 5 0 0 1 5-5H1a5 5 0 0 1 0 10H-2Z');
    bubble.setAttribute('transform', 'translate(' + r*Math.cos(angle) + ' ' + r*Math.sin(angle) + ')');
    bubble.style.setProperty('--delay', Math.round((r-103)*3)+'ms');
    svg.append(bubble);
    return bubble;
  });

  function highlight(index) {
    const [match, label, color] = modes[index];
    chart.style.setProperty('--signal', color);
    bubbles.forEach((bubble,i) => bubble.classList.toggle('lit', Boolean(match(prompts[i]))));
    const count = document.createElement('strong');
    count.textContent = prompts.filter(match).length;
    const description = document.createElement('span');
    description.textContent = label;
    chart.querySelector('.reading').replaceChildren(count, ' of '+prompts.length+' prompts ', description);
    Array.from(filters.children).forEach((button,i) => button.setAttribute('aria-pressed', i === index));
  }

  Array.from(filters.children).forEach((button,i) => button.onclick = () => highlight(i));
  highlight(0);
  filters.hidden = false;
})();
