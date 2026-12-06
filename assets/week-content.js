// Reading and switching stay on the adventure map; the selected week owns one panel.
const weekDetails = document.getElementById('weekDetails');
const detailPanels = Array.from(document.querySelectorAll('[data-week-panel]'));
const detailSwitches = Array.from(document.querySelectorAll('[data-detail-week]'));
const detailJump = document.getElementById('weekDetailJump');
const detailLabels = {
  15: '閱讀下方 AI 案例與協作指令 ↓',
  16: '閱讀下方修訂與定稿指引 ↓',
  17: '閱讀下方作品形式、評分與繳交 ↓'
};
const scrollToContent = target => {
  target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
};
const showWeekContent = n => {
  const hasContent = Object.hasOwn(detailLabels, n);
  weekDetails.hidden = !hasContent;
  detailJump.hidden = !hasContent;
  if (hasContent) detailJump.textContent = detailLabels[n];
  detailPanels.forEach(panel => { panel.hidden = Number(panel.dataset.weekPanel) !== n; });
  detailSwitches.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.detailWeek) === n)));
  document.querySelectorAll('.course-reference').forEach(section => { section.open = !hasContent; });
};
detailJump.addEventListener('click', () => scrollToContent(weekDetails));
document.querySelectorAll('[data-back-to-map]').forEach(button => {
  button.addEventListener('click', () => {
    scrollToContent(document.getElementById('mapTop'));
    document.querySelector('.week-chip.active')?.focus({ preventScroll: true });
  });
});
document.querySelector('[data-print-week]').addEventListener('click', () => window.print());
weekDetails.addEventListener('click', async event => {
  const link = event.target.closest('a[href^="#"]');
  if (link) {
    const target = document.getElementById(link.getAttribute('href').slice(1));
    if (target && !target.closest('[data-week-panel]').hidden) {
      event.preventDefault();
      scrollToContent(target);
    }
    return;
  }
  const button = event.target.closest('[data-copy-from]');
  if (!button) return;
  const input = document.getElementById(button.dataset.copyFrom);
  const status = document.getElementById(button.dataset.copyStatus);
  try {
    await navigator.clipboard.writeText(input.value);
    status.textContent = '已複製';
  } catch {
    input.focus();
    input.select();
    try {
      status.textContent = document.execCommand('copy') ? '已複製' : '請手動複製選取文字';
    } catch {
      status.textContent = '請手動複製選取文字';
    }
  }
});
