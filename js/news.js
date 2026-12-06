// ── News (shared by index.html and hai/index.html) ──
// Needs esc() from the page's main script.
// Schema: { date, type?, text, bold?, link?: {label, url} }
// type picks the icon; add a category here to make it available in news.json.
const NEWS_TYPES = {
  paper:     { icon: 'fa-file-lines',          label: 'Paper' },
  award:     { icon: 'fa-trophy',              label: 'Award' },
  outreach:  { icon: 'fa-microphone',          label: 'Outreach' },
  funding:   { icon: 'fa-hand-holding-dollar', label: 'Funding' },
  service:   { icon: 'fa-handshake-angle',     label: 'Service' },
  press:     { icon: 'fa-newspaper',           label: 'Press' },
  milestone: { icon: 'fa-flag',                label: 'Milestone' },
};

function renderNews(items) {
  const el = document.getElementById('news-list');
  if (!el) return;
  el.innerHTML = items.map(n => {
    let text = esc(n.text);
    if (n.bold) text = text.replace(esc(n.bold), `<strong>${esc(n.bold)}</strong>`);
    if (n.link) text += ` <a href="${esc(n.link.url)}" target="_blank">${esc(n.link.label)}</a>`;
    const t = NEWS_TYPES[n.type];
    const cat = t
      ? `<span class="news-cat news-${esc(n.type)}"><i class="fa-solid ${t.icon}" aria-hidden="true"></i>${esc(t.label)}</span>`
      : `<span class="news-cat"></span>`;
    return `<li><span class="news-date">${esc(n.date)}</span>${cat}<span class="news-text">${text}</span></li>`;
  }).join('');
}
