// Conversion events (only sent when GoatCounter is enabled)
const track = (name) => {
  if (window.goatcounter && window.goatcounter.count) {
    window.goatcounter.count({ path: 'event/' + name, title: name, event: true });
  }
};
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-track]');
  if (el) track(el.dataset.track);
});

// Contact form
const form = document.getElementById('contact-form');
if (form) {
  const status = document.getElementById('form-status');
  const wanted = new URLSearchParams(location.search).get('service');
  const match = [...form.service.options].find((o) => o.dataset.slug && o.dataset.slug === wanted);
  if (match) match.selected = true;
  const show = (msg) => { status.textContent = msg; status.hidden = false; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const endpoint = form.getAttribute('action');
    track('form-submit');
    if (!endpoint) {
      const labels = { name: 'Name', email: 'Email', store: 'Store', service: 'Service', budget: 'Budget', source: 'Found via' };
      const lines = Object.keys(labels).filter((k) => data.get(k)).map((k) => `${labels[k]}: ${data.get(k)}`);
      const subject = 'Shopify project inquiry' + (data.get('service') ? ` - ${data.get('service')}` : '');
      const body = lines.join('\n') + '\n\n' + data.get('message');
      location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      show(`Your email app should open now. If it doesn't, email ${form.dataset.email} directly.`);
      return;
    }
    const btn = form.querySelector('[type=submit]');
    btn.disabled = true;
    try {
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      show("Thanks! Your message is on its way. I'll get back to you soon.");
    } catch (err) {
      show(`Something went wrong. Please email ${form.dataset.email} directly.`);
    }
    btn.disabled = false;
  });
}

// Category filter
const filters = document.querySelectorAll('.filter');
filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    document.querySelectorAll('.card').forEach((card) => {
      card.hidden = Boolean(btn.dataset.filter) && card.dataset.cat !== btn.dataset.filter;
    });
  });
});

// Copy contact details
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = 'Copied';
    } catch (e) {
      btn.textContent = 'Copy manually';
    }
    setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
  });
});

// Table of contents
const toc = document.getElementById('toc');
const headings = [...document.querySelectorAll('#prose h2')];
if (toc && headings.length > 1) {
  const list = toc.querySelector('ol');
  const links = headings.map((h, i) => {
    if (!h.id) h.id = 'section-' + (i + 1);
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    li.appendChild(a);
    list.appendChild(li);
    return a;
  });
  toc.hidden = false;
  const update = () => {
    let current = 0;
    headings.forEach((h, i) => { if (h.getBoundingClientRect().top < 140) current = i; });
    links.forEach((a, i) => a.classList.toggle('active', i === current));
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}
