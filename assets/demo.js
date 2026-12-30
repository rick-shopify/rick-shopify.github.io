(() => {
  const $ = (id) => document.getElementById(id);
  const money = (n) => '$' + n.toFixed(2);

  // Bundle pricing
  const roasts = [
    { name: 'Morning', price: 18, color: '#e9b872', bg: '#f8ecd9' },
    { name: 'Midnight', price: 21, color: '#6b4a3a', bg: '#e6ddd8' },
    { name: 'Orchard', price: 24, color: '#c9674f', bg: '#f6e0d9', soldOut: true },
  ];
  const tiers = [{ qty: 1, off: 0 }, { qty: 2, off: 0.1 }, { qty: 3, off: 0.15 }];
  let roast = roasts[0], tier = tiers[0];

  const radio = (wrap, name, html, checked, onChange) => {
    const l = document.createElement('label');
    l.innerHTML = `<input type="radio" name="${name}"${checked ? ' checked' : ''}><span>${html}</span>`;
    l.querySelector('input').addEventListener('change', onChange);
    wrap.appendChild(l);
    return l;
  };
  roasts.forEach((r, i) => radio($('pdp-roast'), 'roast', r.name, i === 0, () => { roast = r; renderPdp(); }));
  const tierEls = tiers.map((t, i) => radio($('pdp-tiers'), 'tier', '', i === 0, () => { tier = t; renderPdp(); }));
  const total = (t) => roast.price * t.qty * (1 - t.off);

  function renderPdp() {
    tierEls.forEach((el, i) => {
      const t = tiers[i];
      el.querySelector('span').innerHTML = `<b>${t.qty} bag${t.qty > 1 ? 's' : ''}</b>${t.off ? `<em>Save ${t.off * 100}%</em>` : ''}<i>${money(total(t))}</i>`;
    });
    $('pdp-price').textContent = money(total(tier));
    $('pdp-was').textContent = tier.off ? money(roast.price * tier.qty) : '';
    $('pdp-art').style.background = roast.bg;
    $('pdp-art').style.setProperty('--bag', roast.color);
    $('pdp-art-label').textContent = roast.name;
    $('pdp-add').disabled = Boolean(roast.soldOut);
    $('pdp-add').textContent = roast.soldOut ? 'Sold out' : 'Add to cart';
    $('pdp-msg').textContent = '';
  }
  $('pdp-add').addEventListener('click', () => {
    $('pdp-msg').textContent = `Added ${tier.qty} × ${roast.name} for ${money(total(tier))} (demo only).`;
  });
  renderPdp();

  // Section editor
  const renderEditor = () => {
    $('ed-title-out').textContent = $('ed-title').value || 'Your heading';
    $('ed-preview').className = `ed-preview ${$('ed-theme').value} ${$('ed-layout').value}`;
    $('ed-badge-out').hidden = !$('ed-badge').checked;
  };
  ['ed-title', 'ed-theme', 'ed-layout', 'ed-badge'].forEach((id) => $(id).addEventListener('input', renderEditor));

  // Comparison
  const brewers = {
    'Pour-over One': { Price: '$45', Capacity: '2 cups', 'Brew time': '4 min', Material: 'Ceramic', 'Dishwasher safe': 'Yes', Warranty: '2 years' },
    'Press Classic': { Price: '$60', Capacity: '4 cups', 'Brew time': '4 min', Material: 'Glass & steel', 'Dishwasher safe': 'Yes', Warranty: '2 years' },
    'Batch Pro': { Price: '$180', Capacity: '8 cups', 'Brew time': '6 min', Material: 'Steel', 'Dishwasher safe': 'No', Warranty: '2 years' },
  };
  const names = Object.keys(brewers);
  [['cmp-a', 0], ['cmp-b', 1]].forEach(([id, i]) => {
    names.forEach((n) => $(id).add(new Option(n, n)));
    $(id).selectedIndex = i;
  });
  const renderCmp = () => {
    const a = $('cmp-a').value, b = $('cmp-b').value;
    $('cmp-ha').textContent = a;
    $('cmp-hb').textContent = b;
    const rows = Object.keys(brewers[a]).filter((k) => !$('cmp-diff').checked || brewers[a][k] !== brewers[b][k]);
    $('cmp-body').innerHTML = rows.length
      ? rows.map((k) => `<tr><th scope="row">${k}</th><td>${brewers[a][k]}</td><td>${brewers[b][k]}</td></tr>`).join('')
      : '<tr><td colspan="3">No differences. Pick two different brewers.</td></tr>';
  };
  ['cmp-a', 'cmp-b', 'cmp-diff'].forEach((id) => $(id).addEventListener('change', renderCmp));
  renderCmp();
})();
