// Paths are relative to this file, including on project Pages and file:// previews.
(() => {
  const root = new URL('.', document.currentScript.src);
  const pages = [
    ['index.html', '競技トップ'], ['setup.html', '環境構築'],
    ['practice.html', 'はじめての航行'], ['unity/index.html', 'Unity で航行する'], ['asv.html', '水上艇の操船'],
    ['algorithms.html', '操船アルゴリズム'], ['nav2/index.html', 'Nav2 で航行する'],
    ['policy.html', '操船コードを作る'], ['submit.html', '提出と結果確認']
  ];
  const events = [
    ['stationkeeping', '定点保持'], ['wayfinding', 'ウェイポイント航行'],
    ['navigation', 'ゲート航行'], ['perception', 'ブイ認識'], ['regatta', '2 艇対戦'],
    ['survey', '深浅測量'], ['delivery', '物資輸送'], ['gnss_dropout', 'GNSS 欠損'],
    ['inspection', '洋上設備点検'], ['rescue', '漂流者救助'], ['tracking', '船舶追跡']
  ];
  const menu = document.createElement('details');
  menu.className = 'map';
  function summary(parent, label) {
    const element = document.createElement('summary');
    element.textContent = label;
    parent.append(element);
  }
  summary(menu, '目次');
  menu.querySelector('summary').setAttribute('aria-label', 'サイトマップとページ内目次');
  const current = location.pathname.replace(/\/$/, '/index.html');
  function links(parent, label, entries) {
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', label);
    for (const [href, title] of entries) {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = title;
      if (!a.hash && a.pathname === current) a.setAttribute('aria-current', 'page');
      nav.append(a);
    }
    parent.append(nav);
  }
  const label = document.createElement('strong');
  label.textContent = 'サイトマップ';
  menu.append(label);
  links(menu, 'サイトマップ', pages.map(([path, title]) => [new URL(path, root), title]));
  const group = document.createElement('details');
  summary(group, '競技種目');
  links(group, '競技種目', events.map(([id, title]) => [new URL('events/' + id + '.html', root), title]));
  group.open = !!group.querySelector('[aria-current]');
  menu.append(group);

  const headings = Array.from(document.querySelectorAll('main h2, main figure#track figcaption strong'));
  const contents = headings.map((heading, index) => {
    const target = heading.id ? heading : heading.closest('section[id], figure[id]') || heading;
    // Multiple headings in a section each need their own destination.
    const anchor = target !== heading && target.querySelector('h2, figcaption strong') !== heading ? heading : target;
    if (!anchor.id) anchor.id = 'heading-' + (index + 1);
    return ['#' + anchor.id, heading.textContent.trim()];
  });
  const toc = label.cloneNode();
  toc.textContent = 'このページ';
  menu.append(toc);
  links(menu, 'ページ内目次', contents);

  const narrow = matchMedia('(max-width: 760px)');
  const key = () => 'asv.sidebar.' + (narrow.matches ? 'mobile' : 'desktop');
  function restore() {
    let saved;
    try { saved = sessionStorage.getItem(key()); } catch {}
    menu.open = saved == null ? !narrow.matches : saved === 'open';
  }
  restore();
  menu.addEventListener('toggle', event => {
    if (event.target === menu) {
      try { sessionStorage.setItem(key(), menu.open ? 'open' : 'closed'); } catch {}
    }
  });
  narrow.addEventListener('change', restore);
  document.querySelector('.layout > aside').append(menu);
})();
