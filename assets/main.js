// 文章分类筛选
const filters = document.querySelectorAll('.filter');
filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    document.querySelectorAll('.card').forEach((card) => {
      card.hidden = Boolean(btn.dataset.filter) && card.dataset.cat !== btn.dataset.filter;
    });
  });
});

// 复制联系方式
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = '已复制';
    } catch (e) {
      btn.textContent = '请手动复制';
    }
    setTimeout(() => { btn.textContent = '复制'; }, 1800);
  });
});

// 文章目录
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
