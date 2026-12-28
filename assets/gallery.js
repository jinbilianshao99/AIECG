// AIECG Prompt Gallery Controller (Multi-language + Multi-Vendor Model Optimization)
(() => {
  const i18n = window.AIECG_I18N;
  const compiler = window.AIECG_COMPILER;
  const esc = compiler.escapeHtml;
  const $ = selector => document.querySelector(selector);
  const icon = name => `<i data-lucide="${esc(name)}"></i>`;

  function read(key) {
    try { return localStorage.getItem('aiecg.' + key); } catch { return null; }
  }
  function write(key, value) {
    try { localStorage.setItem('aiecg.' + key, value); }
    catch { notify(i18n.t('toastStorageLimit', null, lang)); }
  }

  let lang = i18n.detectLang();
  let targetModel = i18n.normalizeModelProfile(read('model') || 'standard');
  let modalPromptLang = 'follow'; // 'follow' | 'zh-CN' | 'en' | 'ja'
  let activeModalItem = null;

  // Build unified catalog from prompts.js + ROLES_LIBRARY with multi-language search index
  const catalog = prompts.map(p => ({
    ...p,
    categoryId: i18n.normalizeCategoryId(p.categoryId || p.category),
    kindId: p.kindId || (p.kind === '角色扮演' ? 'role' : 'skill')
  })).concat(ROLES_LIBRARY.map(role => ({
    id: role.id,
    title: role.title,
    icon: role.icon,
    categoryId: i18n.normalizeCategoryId(role.industry),
    summary: role.lens,
    kindId: 'role',
    material: role.demo.materialType,
    task: role.demo.taskGoal,
    source: 'builtin',
    legacy: role
  })));

  // Pre-build cross-lingual search index so queries work in Chinese, English, and Japanese regardless of UI language
  for (const item of catalog) {
    const tokens = [item.id, item.original, item.author, item.categoryId];
    for (const code of i18n.SUPPORTED_LANGS) {
      const loc = item.legacy ? i18n.localizeRoleEntry(item.legacy, code) : i18n.localizePromptEntry(item, code);
      tokens.push(
        loc.title,
        loc.summary || loc.lens,
        loc.categoryLabel || loc.industryLabel,
        loc.kindLabel || loc.badge,
        loc.material || '',
        loc.task || loc.demo?.taskGoal || ''
      );
    }
    item.searchIndex = tokens.filter(Boolean).join(' ').toLowerCase();
  }

  let favorites = new Set();
  try {
    const parsedFav = JSON.parse(read('favorites'));
    if (Array.isArray(parsedFav)) favorites = new Set(parsedFav.filter(id => typeof id === 'string'));
  } catch { /* ignore malformed local settings */ }

  const modal = $('dialog');
  const search = $('#search');
  const cards = $('#cards');
  const types = [...$('#types').children];
  let categoryId = 'all', kindFilter = 'all', limit = 18, savedOnly = false;

  function getLocalizedView(item) {
    if (item.legacy) {
      const r = i18n.localizeRoleEntry(item.legacy, lang);
      return {
        id: item.id,
        icon: item.icon,
        categoryId: item.categoryId,
        categoryLabel: r.industryLabel,
        kindId: 'role',
        kindLabel: i18n.t('typeRole', null, lang),
        title: r.title,
        summary: r.lens,
        votes: null,
        source: 'builtin',
        legacy: item.legacy
      };
    }
    const p = i18n.localizePromptEntry(item, lang);
    return {
      id: item.id,
      icon: item.icon,
      categoryId: p.categoryId,
      categoryLabel: p.categoryLabel,
      kindId: p.kindId,
      kindLabel: p.kindLabel,
      title: p.title,
      summary: p.summary,
      votes: item.votes ?? null,
      author: item.author,
      source: item.source || (item.votes != null ? 'prompts.chat' : 'fabric'),
      legacy: null
    };
  }

  function getModelProfileObj(id) {
    return i18n.MODEL_PROFILES.find(m => m.id === id) || i18n.MODEL_PROFILES[0];
  }

  function setTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    const btn = $('#theme');
    btn.innerHTML = icon(dark ? 'sun' : 'moon');
    btn.setAttribute('aria-pressed', String(dark));
    lucide.createIcons();
  }
  setTheme(read('theme') === 'dark');
  $('#theme').onclick = () => {
    const dark = !document.documentElement.classList.contains('dark');
    setTheme(dark);
    write('theme', dark ? 'dark' : 'light');
  };

  let timer;
  function notify(message) {
    const toast = $('#toast');
    (modal.open ? modal : document.body).append(toast);
    toast.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(() => { toast.textContent = ''; }, 2400);
  }

  async function copy(text, message) {
    const okMsg = message || i18n.t('toastCopied', { model: getModelProfileObj(targetModel).short[lang] }, lang);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        notify(okMsg);
        return;
      }
      throw new Error('fallback');
    } catch {
      const field = document.createElement('textarea');
      (modal.open ? modal : document.body).append(field);
      field.style.position = 'fixed';
      field.style.top = '-9999px';
      field.value = text;
      field.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } finally { field.remove(); }
      if (!ok) return notify(i18n.t('toastCopyFail', null, lang));
      notify(okMsg);
    }
  }

  function renderModelSelectors() {
    const sel = $('#modelSelect');
    sel.innerHTML = i18n.MODEL_PROFILES.map(m =>
      `<option value="${esc(m.id)}">${esc(m.short[lang])} (${esc(m.models)})</option>`
    ).join('');
    sel.value = targetModel;
    sel.setAttribute('aria-label', i18n.t('modalModelLabel', null, lang));

    const tabs = $('#modalModelTabs');
    tabs.innerHTML = i18n.MODEL_PROFILES.map(m =>
      `<button type="button" role="tab" data-model="${esc(m.id)}" aria-selected="${m.id === targetModel}">${esc(m.short[lang])}</button>`
    ).join('');

    const langSel = $('#modalPromptLang');
    langSel.innerHTML = [
      `<option value="follow">${esc(i18n.t('wbPromptLangFollow', null, lang))}</option>`,
      ...i18n.SUPPORTED_LANGS.map(code => `<option value="${esc(code)}">${esc(i18n.LANG_META[code].label)}</option>`)
    ].join('');
    langSel.value = modalPromptLang;
  }

  function applyStaticI18n() {
    document.documentElement.lang = i18n.LANG_META[lang].htmlLang;
    document.title = i18n.t('galleryTitle', null, lang);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', i18n.t('galleryDesc', null, lang));

    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = i18n.t(el.dataset.i18n, null, lang);
    });

    $('#langSwitch').querySelectorAll('button').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });

    $('#githubLink').title = i18n.t('navGitHub', null, lang);
    $('#githubLink').setAttribute('aria-label', i18n.t('navGitHub', null, lang));
    $('#theme').title = i18n.t('toggleTheme', null, lang);
    $('#theme').setAttribute('aria-label', i18n.t('toggleTheme', null, lang));
    $('#close').setAttribute('aria-label', i18n.t('modalClose', null, lang));

    search.placeholder = i18n.t('searchPlaceholder', null, lang);
    search.setAttribute('aria-label', i18n.t('searchAria', null, lang));
    $('#searchBtn').textContent = i18n.t('searchBtn', null, lang);

    const hotTags = i18n.UI[lang].hotTags;
    $('#hot').innerHTML = `<span>${esc(i18n.t('hotLabel', null, lang))}</span>` +
      hotTags.map(tag => `<button type="button">${esc(tag)}</button>`).join('');

    const sortSel = $('#sort');
    sortSel.options[0].textContent = i18n.t('sortFeatured', null, lang);
    sortSel.options[1].textContent = i18n.t('sortVotes', null, lang);
    sortSel.options[2].textContent = i18n.t('sortTitle', null, lang);

    $('#gridBtn').title = i18n.t('gridView', null, lang);
    $('#gridBtn').setAttribute('aria-label', i18n.t('gridView', null, lang));
    $('#listBtn').title = i18n.t('listView', null, lang);
    $('#listBtn').setAttribute('aria-label', i18n.t('listView', null, lang));

    $('#footerText').textContent = i18n.t('footerText', null, lang);
    $('#workbenchLink').href = `./AI%20Execution%20Contract%20Generator.html?lang=${encodeURIComponent(lang)}&model=${encodeURIComponent(targetModel)}`;

    updateHeroHeader();
    renderModelSelectors();
  }

  function updateHeroHeader() {
    $('h1').innerHTML = savedOnly ? i18n.t('heroFavTitleHtml', null, lang) : i18n.t('heroTitleHtml', null, lang);
    $('#intro').textContent = savedOnly
      ? i18n.t('heroFavIntro', null, lang)
      : i18n.t('heroIntro', { count: catalog.length, cats: i18n.CATEGORIES.length - 1 }, lang);
  }

  function card(item) {
    const view = getLocalizedView(item);
    const catMeta = i18n.CATEGORY_MAP[view.categoryId] || i18n.CATEGORY_MAP.coding;
    const sortVal = $('#sort').value;
    const secondTag = sortVal === 'votes' && view.votes != null
      ? `${view.votes} ${i18n.t('votesSuffix', null, lang)}`
      : view.kindLabel;
    const bookmarkLabel = i18n.t('bookmarkAria', { title: view.title }, lang);
    const copyLabel = i18n.t('copyAria', { title: view.title }, lang);

    return `<article data-id="${esc(view.id)}">
      <div class="cardhead">
        <span class="symbol" style="--ink:${esc(catMeta.ink)};--tint:${esc(catMeta.tint)}">${icon(view.icon)}</span>
        <h3><button type="button" title="${esc(view.title)}">${esc(view.title)}</button></h3>
        <button type="button" class="bookmark" aria-pressed="${favorites.has(view.id)}" aria-label="${esc(bookmarkLabel)}">${icon('bookmark')}</button>
      </div>
      <p>${esc(view.summary)}</p>
      <div class="cardfoot">
        <span class="tag">${esc(view.categoryLabel)}</span>
        <span class="tag">${esc(secondTag)}</span>
        <button type="button" class="quick" aria-label="${esc(copyLabel)}">${icon('copy')}${esc(i18n.t('copyQuick', null, lang))}</button>
      </div>
    </article>`;
  }

  function render(resetLimit = true) {
    if (resetLimit) limit = 18;
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const pool = catalog.filter(item =>
      (!savedOnly || favorites.has(item.id)) &&
      (kindFilter === 'all' || item.kindId === kindFilter) &&
      words.every(word => item.searchIndex.includes(word))
    );

    const counts = { all: pool.length };
    for (const item of pool) counts[item.categoryId] = (counts[item.categoryId] || 0) + 1;

    $('#categories').innerHTML = i18n.CATEGORIES.map(cat => {
      const label = cat.label[lang] || cat.label['zh-CN'];
      const active = cat.id === categoryId;
      return `<button type="button" data-cat="${esc(cat.id)}" class="${active ? 'active' : ''}" aria-pressed="${active}">${icon(cat.icon)}<span>${esc(label)}</span><small>${counts[cat.id] || 0}</small></button>`;
    }).join('');

    types.forEach(el => {
      const active = el.dataset.kind === kindFilter;
      el.classList.toggle('active', active);
      el.setAttribute('aria-pressed', String(active));
    });

    const results = pool.filter(item => categoryId === 'all' || item.categoryId === categoryId);
    const sortVal = $('#sort').value;
    if (sortVal === 'votes') {
      results.sort((a, b) => (b.votes ?? -1) - (a.votes ?? -1));
    } else if (sortVal === 'title') {
      const localeCode = i18n.LANG_META[lang].htmlLang;
      results.sort((a, b) => getLocalizedView(a).title.localeCompare(getLocalizedView(b).title, localeCode));
    }

    const status = $('#status');
    status.textContent = '';
    if (!results.length || search.value.trim() || savedOnly || sortVal === 'votes') {
      status.textContent = results.length
        ? i18n.t('statusTotal', { n: results.length }, lang)
        : (savedOnly && !favorites.size ? i18n.t('statusNoFav', null, lang) : i18n.t('statusEmpty', null, lang));
      if (sortVal === 'votes') status.append(i18n.t('statusVotesNote', null, lang));
      const reset = document.createElement('button');
      reset.type = 'button';
      reset.textContent = savedOnly && !favorites.size ? i18n.t('browseGallery', null, lang) : i18n.t('resetFilters', null, lang);
      reset.onclick = () => {
        if (savedOnly && !favorites.size) location.hash = '';
        else clearFilters();
      };
      status.append(reset);
    }

    cards.innerHTML = results.slice(0, limit).map(card).join('');
    $('#more').hidden = results.length <= limit;
    lucide.createIcons();
  }

  function clearFilters() {
    search.value = '';
    kindFilter = 'all';
    categoryId = 'all';
    $('#sort').value = 'featured';
    render();
  }

  function refreshModalContent() {
    if (!activeModalItem) return;
    const promptLang = modalPromptLang === 'follow' ? lang : modalPromptLang;
    const modelObj = getModelProfileObj(targetModel);

    $('#modalModelTabs').querySelectorAll('button').forEach(btn => {
      btn.setAttribute('aria-selected', String(btn.dataset.model === targetModel));
    });
    $('#modelTip').textContent = `${modelObj.name[lang]} (${modelObj.models}) — ${modelObj.hint[lang]}`;
    $('#content').value = compiler.compileCatalogItem(activeModalItem, targetModel, promptLang);
    $('#apply').href = `./AI%20Execution%20Contract%20Generator.html?prompt=${encodeURIComponent(activeModalItem.id)}&model=${encodeURIComponent(targetModel)}&lang=${encodeURIComponent(promptLang)}`;
  }

  function show(item) {
    activeModalItem = item;
    const view = getLocalizedView(item);
    $('.detailHead h2').textContent = view.title;
    const meta = $('#meta');
    meta.textContent = `${view.categoryLabel} · ${view.kindLabel} · `;

    if (view.source === 'builtin') {
      meta.append(i18n.t('metaBuiltin', null, lang));
    } else if (view.source === 'prompts.chat') {
      const link = document.createElement('a');
      link.target = '_blank';
      link.rel = 'noopener';
      link.href = 'https://prompts.chat/prompts/' + encodeURIComponent(item.id);
      link.textContent = 'prompts.chat @' + item.author;
      meta.append(link, i18n.t('metaPromptsChat', { votes: item.votes }, lang));
    } else if (view.source === 'fabric') {
      const link = document.createElement('a');
      link.target = '_blank';
      link.rel = 'noopener';
      link.href = 'https://github.com/danielmiessler/Fabric/tree/main/data/patterns/' + encodeURIComponent(item.id);
      link.textContent = 'Fabric / ' + item.id;
      meta.append(link, i18n.t('metaFabric', null, lang));
    } else if (view.source === 'anthropic-inspired') {
      meta.append(i18n.t('metaAnthropicInspired', null, lang));
    } else if (view.source === 'openai-inspired') {
      meta.append(i18n.t('metaOpenAIInspired', null, lang));
    } else {
      meta.append(i18n.t('metaCurated', null, lang));
    }

    refreshModalContent();
    $('#share').onclick = () => copy(
      location.href.split('#')[0] + '#prompt=' + encodeURIComponent(item.id),
      i18n.t('toastShareCopied', null, lang)
    );
    $('#copy').onclick = () => copy($('#content').value);
    if (!modal.open) modal.showModal();
  }

  function setLang(nextLang) {
    if (!i18n.SUPPORTED_LANGS.includes(nextLang) || nextLang === lang) return;
    lang = nextLang;
    i18n.saveLang(lang);
    applyStaticI18n();
    render(false);
    if (modal.open && activeModalItem) show(activeModalItem);
  }

  function setTargetModel(nextModel) {
    targetModel = i18n.normalizeModelProfile(nextModel);
    write('model', targetModel);
    $('#modelSelect').value = targetModel;
    $('#workbenchLink').href = `./AI%20Execution%20Contract%20Generator.html?lang=${encodeURIComponent(lang)}&model=${encodeURIComponent(targetModel)}`;
    if (modal.open && activeModalItem) refreshModalContent();
  }

  $('#langSwitch').onclick = e => {
    const btn = e.target.closest('button[data-lang]');
    if (btn) setLang(btn.dataset.lang);
  };

  $('#modelSelect').onchange = e => setTargetModel(e.target.value);

  $('#modalModelTabs').onclick = e => {
    const btn = e.target.closest('button[data-model]');
    if (btn) setTargetModel(btn.dataset.model);
  };

  $('#modalPromptLang').onchange = e => {
    modalPromptLang = e.target.value;
    refreshModalContent();
  };

  cards.onclick = e => {
    const article = e.target.closest('article');
    if (!article) return;
    const item = catalog.find(x => x.id === article.dataset.id);
    if (!item) return;
    const bookmark = e.target.closest('.bookmark');
    if (bookmark) {
      if (favorites.has(item.id)) favorites.delete(item.id);
      else favorites.add(item.id);
      write('favorites', JSON.stringify([...favorites]));
      if (savedOnly) render(false);
      else bookmark.setAttribute('aria-pressed', String(favorites.has(item.id)));
    } else if (e.target.closest('.quick')) {
      const promptLang = modalPromptLang === 'follow' ? lang : modalPromptLang;
      copy(compiler.compileCatalogItem(item, targetModel, promptLang));
    } else {
      show(item);
    }
  };

  $('#close').onclick = () => modal.close();
  // Close modal when clicking backdrop (ignore clicks on inner elements or keyboard activation at 0,0)
  modal.addEventListener('click', e => {
    if (e.target !== modal || (e.clientX === 0 && e.clientY === 0)) return;
    const rect = modal.getBoundingClientRect();
    const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    if (!inside) modal.close();
  });
  modal.onclose = () => {
    activeModalItem = null;
    if (location.hash.startsWith('#prompt=')) {
      history.replaceState(null, '', location.href.split('#')[0]);
    }
  };

  $('#categories').onclick = e => {
    const button = e.target.closest('button[data-cat]');
    if (button) { categoryId = button.dataset.cat; render(); }
  };

  types.forEach(el => {
    el.onclick = () => { kindFilter = el.dataset.kind; render(); };
  });

  const views = [...$('.views').children];
  views.forEach((el, i) => {
    el.onclick = () => {
      cards.classList.toggle('list', i === 1);
      views.forEach(view => view.setAttribute('aria-pressed', String(view === el)));
    };
  });

  $('#sort').onchange = () => render();
  $('#more').onclick = () => { limit += 18; render(false); };

  let frame;
  search.oninput = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => render());
  };
  $('form').onsubmit = e => {
    e.preventDefault();
    render();
    $('.library').scrollIntoView({ block: 'start' });
  };

  $('#hot').onclick = e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    categoryId = 'all';
    kindFilter = 'all';
    search.value = btn.textContent;
    render();
  };

  document.addEventListener('keydown', e => {
    if (e.key === '/' && !modal.open && document.activeElement !== search && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      search.focus();
    }
  });

  function navigate() {
    if (modal.open) modal.close();
    savedOnly = location.hash === '#favorites';
    $('#home').classList.toggle('active', !savedOnly);
    $('#saved').classList.toggle('active', savedOnly);
    applyStaticI18n();
    clearFilters();
    if (location.hash.startsWith('#prompt=')) {
      const targetId = decodeURIComponent(location.hash.slice('#prompt='.length));
      const linked = catalog.find(p => p.id === targetId);
      if (linked) show(linked);
    }
  }

  window.addEventListener('hashchange', navigate);
  navigate();
})();
