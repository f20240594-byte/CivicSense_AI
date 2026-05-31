function applyTranslations(lang) {
  const T = TRANSLATIONS[lang];
  if (!T) return;

  const navMap = {
    home: 'nav-home',
    complaint: 'nav-complaint',
    scheme: 'nav-scheme',
    local: 'nav-local',
    ward: 'nav-ward'
  };

  Object.entries(navMap).forEach(([id, key]) => {
    const tab = document.getElementById('tab-' + id);
    const span = tab ? tab.querySelector('span') : null;
    if (span) span.textContent = T[key];
  });

  const eyebrow = document.querySelector('.hero-eyebrow');
  if (eyebrow) {
    const icon = eyebrow.querySelector('i');
    eyebrow.innerHTML = '';
    if (icon) eyebrow.appendChild(icon);
    eyebrow.insertAdjacentHTML('beforeend', ' ' + T['hero-eyebrow']);
  }

  const heroH1 = document.querySelector('.hero h1');
  if (heroH1) heroH1.innerHTML = T['hero-h1'];

  const heroP = document.querySelector('.hero p');
  if (heroP) heroP.textContent = T['hero-p'];

  const searchInput = document.getElementById('hero-search');
  if (searchInput) searchInput.placeholder = T['hero-search-placeholder'];

  const askAiBtn = document.querySelector('.search-submit');
  if (askAiBtn) askAiBtn.innerHTML = '<i class="fas fa-robot"></i> ' + T['hero-ask-ai'];

  const firstSectionTitle = document.querySelector('.section-title');
  if (firstSectionTitle) firstSectionTitle.textContent = T['section-what'];

  const cards = document.querySelectorAll('.action-grid .action-card');
  const cardKeys = [
    ['card-complaint-h', 'card-complaint-p'],
    ['card-scheme-h', 'card-scheme-p'],
    ['card-local-h', 'card-local-p'],
    ['card-ward-h', 'card-ward-p']
  ];

  cards.forEach((card, index) => {
    const keys = cardKeys[index];
    if (!keys) return;
    const heading = card.querySelector('h3');
    const copy = card.querySelector('p');
    if (heading) heading.textContent = T[keys[0]];
    if (copy) copy.textContent = T[keys[1]];
  });

  document.querySelectorAll('.section-header').forEach(header => {
    const title = header.querySelector('.section-title');
    const link = header.querySelector('.section-link');
    if (!title) return;

    const text = title.textContent.trim();
    if (text.includes('Ward Alerts') || text === T['section-alerts']) {
      title.textContent = T['section-alerts'];
      if (link) link.textContent = T['see-all'];
    }
  });

  const compTitle = document.querySelector('#screen-complaint .screen-title');
  if (compTitle) compTitle.textContent = T['complaint-title'];

  const compSub = document.querySelector('#screen-complaint .screen-sub');
  if (compSub) compSub.textContent = T['complaint-sub'];

  const descTA = document.querySelector('#screen-complaint textarea');
  if (descTA) descTA.placeholder = T['desc-placeholder'];

  const submitBtn = document.querySelector('.submit-btn');
  if (submitBtn) submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> ' + T['submit-btn-text'];

  document.querySelectorAll('#screen-complaint .form-label').forEach(label => {
    const field = label.dataset.i18nField || label.textContent.trim().toLowerCase();
    if (field.includes('category')) {
      label.dataset.i18nField = 'category';
      label.textContent = T['label-category'];
    } else if (field.includes('priority')) {
      label.dataset.i18nField = 'priority';
      label.textContent = T['label-priority'];
    } else if (field.includes('description')) {
      label.dataset.i18nField = 'description';
      label.textContent = T['label-description'];
    } else if (field.includes('location')) {
      label.dataset.i18nField = 'location';
      label.textContent = T['label-location'];
    } else if (field.includes('photo')) {
      label.dataset.i18nField = 'photo';
      label.textContent = T['label-photo'];
    }
  });

  const schemeTitle = document.querySelector('#screen-scheme .screen-title');
  if (schemeTitle) schemeTitle.textContent = T['scheme-title'];

  const schemeSub = document.querySelector('#screen-scheme .screen-sub');
  if (schemeSub) schemeSub.textContent = T['scheme-sub'];

  const localTitle = document.querySelector('#screen-local .screen-title');
  if (localTitle) localTitle.textContent = T['local-title'];

  const wardTitle = document.querySelector('#screen-ward .screen-title');
  if (wardTitle) {
    const currentWard = currentUser ? currentUser.ward : 42;
    wardTitle.textContent = T['ward-title'] + ' · Ward ' + currentWard + ' · ' + (currentUser ? currentUser.area : 'Charminar');
  }

  const aiTitle = document.querySelector('.ai-header-info strong');
  if (aiTitle) aiTitle.textContent = T['ai-title'];

  const aiSub = document.querySelector('.ai-header-info span');
  if (aiSub) aiSub.textContent = T['ai-subtitle'];

  const aiInput = document.getElementById('ai-input-field');
  if (aiInput) aiInput.placeholder = T['ai-input-placeholder'];
}

function setLang(lang, btn) {
  const toggle = btn.closest('.lang-toggle');
  if (toggle) {
    toggle.querySelectorAll('.lang-btn').forEach(button => button.classList.remove('active'));
  }

  btn.classList.add('active');
  appState.lang = lang;
  applyTranslations(lang);

  const toastText = TRANSLATIONS[lang]['lang-toast'] || ('Language: ' + lang.toUpperCase());
  showToast(toastText);
}
