(() => {
  const data = window.CompanionData;
  const storage = window.CompanionStorage;
  const state = storage.read();
  let persistenceAvailable = storage.write(state);
  let activeCategory = 'All Features';
  let activeSea = 'All Seas';
  let toastTimer;

  state.level = clamp(state.level, 1, data.levelCap);
  state.money = clamp(state.money, 0, Number.MAX_SAFE_INTEGER);
  state.fragments = clamp(state.fragments, 0, Number.MAX_SAFE_INTEGER);
  state.customItems = Array.isArray(state.customItems) ? state.customItems.filter(isCustomItem) : [];

  function clamp(value, minimum, maximum) {
    return Math.max(minimum, Math.min(maximum, Math.floor(Number(value) || 0)));
  }

  function makeId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
    return `item-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }

  function isCustomItem(item) {
    return item && typeof item.id === 'string' && typeof item.name === 'string' &&
      data.categories.includes(item.category) && typeof item.description === 'string';
  }

  function escapeHtml(value) {
    return window.CompanionDashboard.escapeHtml(String(value));
  }

  function allItems() {
    return data.items.concat(state.customItems);
  }

  function recordFor(item) {
    if (!state.records[item.id] || typeof state.records[item.id] !== 'object') state.records[item.id] = {};
    return state.records[item.id];
  }

  function logActivity(text) {
    state.activity.unshift({ text, at: new Date().toISOString() });
    state.activity = state.activity.slice(0, 10);
  }

  function updateSaveStatus(saved) {
    const status = document.getElementById('save-status');
    status.innerHTML = `<i aria-hidden="true"></i> ${saved ? 'Saved on this device' : 'Storage unavailable'}`;
    status.classList.toggle('save-error', !saved);
  }

  function persist(message, activity) {
    if (activity) logActivity(activity);
    const saved = storage.write(state);
    persistenceAvailable = saved;
    updateSaveStatus(saved);
    if (message) showToast(saved ? message : 'Could not save. Check browser storage settings.');
    render();
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function setView(viewName) {
    document.querySelectorAll('.view').forEach((view) => {
      const active = view.id === `${viewName}-view`;
      view.hidden = !active;
      view.classList.toggle('active', active);
    });
    document.querySelectorAll('.nav-link').forEach((button) => {
      const active = button.dataset.view === viewName;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    const sectionNames = { dashboard: 'OVERVIEW', trackers: 'TRACKERS', goals: 'GOALS' };
    document.getElementById('current-section').textContent = sectionNames[viewName] || 'OVERVIEW';
    if (viewName === 'trackers') document.getElementById('tracker-search').focus();
    if (viewName === 'goals') document.getElementById('goal-input').focus();
  }

  function renderProfile() {
    document.getElementById('player-name').value = state.playerName;
    document.querySelector('.avatar').textContent = state.playerName.charAt(0).toUpperCase();
    document.getElementById('player-level').value = state.level;
    document.getElementById('profile-sea').value = state.sea;
    document.getElementById('player-money').value = state.money || '';
    document.getElementById('player-fragments').value = state.fragments || '';
    document.getElementById('player-race').value = state.race;
    document.querySelectorAll('[data-sea-select]').forEach((button) => {
      const active = button.dataset.seaSelect === state.sea;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function renderCategoryProgress() {
    const container = document.getElementById('category-progress');
    container.innerHTML = data.categories.map((category) => {
      const items = allItems().filter((item) => item.category === category);
      const complete = items.filter((item) => Boolean(recordFor(item).done)).length;
      const percent = items.length ? Math.round((complete / items.length) * 100) : 0;
      return `<button class="category-progress-card" type="button" data-category-open="${escapeHtml(category)}">
        <span>${escapeHtml(category)}</span><strong>${percent}%</strong>
        <span class="mini-progress"><i style="width:${percent}%"></i></span>
        <small>${complete} / ${items.length} complete</small>
      </button>`;
    }).join('');
  }

  function renderActivity() {
    const activity = document.getElementById('recent-activity');
    activity.innerHTML = state.activity.length ? state.activity.map((entry) => {
      const time = new Date(entry.at);
      const label = Number.isNaN(time.getTime()) ? '' : time.toLocaleString();
      return `<li><span class="activity-dot"></span><span>${escapeHtml(entry.text)}</span><time>${escapeHtml(label)}</time></li>`;
    }).join('') : '<li class="activity-empty">Your tracker updates will appear here.</li>';
  }

  function renderQuestBossTable() {
    const list = allItems().filter((item) => item.category === 'Quests' || item.category === 'Bosses');
    document.getElementById('quest-boss-table').innerHTML = list.map((item) => {
      const done = Boolean(recordFor(item).done);
      return `<tr>
        <td><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.category)}</small></td>
        <td>${escapeHtml(item.sea || 'Any')}</td>
        <td>${escapeHtml(item.location || 'Add in notes')}</td>
        <td>${item.recommendedLevel ? `Lv. ${escapeHtml(item.recommendedLevel)}` : '—'}</td>
        <td><label class="table-status"><input type="checkbox" data-table-item="${escapeHtml(item.id)}" ${done ? 'checked' : ''}><span>${done ? 'Complete' : 'In progress'}</span></label></td>
      </tr>`;
    }).join('');
  }

  function renderDashboard() {
    const items = allItems();
    const completed = items.filter((item) => Boolean(recordFor(item).done)).length;
    const percentage = items.length ? Math.round((completed / items.length) * 100) : 0;
    const ownedFruits = items.filter((item) => item.category === 'Fruits' && recordFor(item).done).length;
    const completedGoals = state.goals.filter((goal) => goal.done).length;
    const next = data.checkpoints.find((level) => level > state.level);

    document.getElementById('dashboard-stats').innerHTML = `
      <article class="stat-card"><span class="stat-icon">♙</span><div class="stat-copy"><span>Current level</span><strong>${state.level.toLocaleString()}</strong><small>${escapeHtml(state.sea)}</small></div></article>
      <article class="stat-card"><span class="stat-icon">◈</span><div class="stat-copy"><span>Tracker progress</span><strong>${percentage}%</strong><small>${completed} of ${items.length} checked</small></div></article>
      <article class="stat-card"><span class="stat-icon">✦</span><div class="stat-copy"><span>Fruits collected</span><strong>${ownedFruits}</strong><small>Personal collection</small></div></article>
      <article class="stat-card"><span class="stat-icon">✓</span><div class="stat-copy"><span>Goals done</span><strong>${completedGoals} / ${state.goals.length}</strong><small>Your personal shortlist</small></div></article>`;
    document.getElementById('overall-progress').textContent = `${percentage}%`;
    document.getElementById('overall-progress-bar').style.width = `${percentage}%`;
    document.getElementById('overall-progress-bar').parentElement.setAttribute('aria-valuenow', String(percentage));
    document.getElementById('next-checkpoint').textContent = next ? `Next level checkpoint: ${next}` : 'Level cap reached';
    document.getElementById('recent-goals').innerHTML = state.goals.filter((goal) => !goal.done).slice(0, 3).map((goal) =>
      `<li>${escapeHtml(goal.text)}</li>`
    ).join('') || '<li class="activity-empty">No open goals. Add one whenever you like.</li>';
    renderProfile();
    renderCategoryProgress();
    renderActivity();
    renderQuestBossTable();
  }

  function renderFilters() {
    const categoryFilters = ['All Features', ...data.seas.slice(1), ...data.categories];
    document.getElementById('category-filters').innerHTML = categoryFilters.map((category) =>
      `<button class="filter-chip${activeCategory === category ? ' active' : ''}" type="button" data-category-filter="${escapeHtml(category)}" aria-pressed="${activeCategory === category}">${escapeHtml(category)}</button>`
    ).join('');
    document.getElementById('sea-filters').innerHTML = data.seas.map((sea) =>
      `<button class="sea-chip${activeSea === sea ? ' active' : ''}" type="button" data-sea-filter="${escapeHtml(sea)}" aria-pressed="${activeSea === sea}">${escapeHtml(sea)}</button>`
    ).join('');
  }

  function matchesFilters(item, search) {
    const seaFilter = ['First Sea', 'Second Sea', 'Third Sea'].includes(activeCategory) ? activeCategory : activeSea;
    const categoryMatches = !data.categories.includes(activeCategory) || item.category === activeCategory;
    const seaMatches = seaFilter === 'All Seas' || item.sea === seaFilter || !item.sea;
    const searchText = [item.name, item.category, item.sea, item.location, item.requirements, item.description, item.recommendedLevel, item.rarity].join(' ').toLowerCase();
    return categoryMatches && seaMatches && searchText.includes(search);
  }

  function renderItem(item) {
    const record = recordFor(item);
    const progressMax = Number(item.progressMax) || 0;
    const progressValue = clamp(record.progress, 0, progressMax);
    const mastery = clamp(record.mastery, 0, 600);
    const details = [
      item.sea && `<span>${escapeHtml(item.sea)}</span>`,
      item.location && `<span>📍 ${escapeHtml(item.location)}</span>`,
      item.recommendedLevel && `<span>Recommended Lv. ${item.recommendedLevel}</span>`,
      item.rarity && `<span class="rarity-tag">${escapeHtml(item.rarity)}</span>`
    ].filter(Boolean).join('');
    const progressControl = progressMax ? `
      <label class="inline-progress">${escapeHtml(item.progressLabel || 'Progress')}
        <input type="number" min="0" max="${progressMax}" value="${progressValue}" data-item-field="progress" data-item-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.name)} ${escapeHtml(item.progressLabel || 'progress')}">
        <small>/ ${progressMax} ${escapeHtml(item.progressUnit || '')}</small>
      </label>` : '';
    const fruitControls = item.category === 'Fruits' ? `
      <label class="inline-progress">Mastery <input type="number" min="0" max="600" value="${mastery}" data-item-field="mastery" data-item-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.name)} mastery"><small>/ 600</small></label>
      <label class="inline-progress">Awakening progress <input type="text" maxlength="30" value="${escapeHtml(record.awakening || '')}" data-item-field="awakening" data-item-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.name)} awakening progress" placeholder="e.g. 2 / 5"></label>
      <label class="awakening-check"><input type="checkbox" data-item-field="awakened" data-item-id="${escapeHtml(item.id)}" ${record.awakened ? 'checked' : ''}> Fully awakened</label>` : '';
    const masteryControl = item.category === 'Fighting Styles' ? `
      <label class="inline-progress">Mastery <input type="number" min="0" max="600" value="${mastery}" data-item-field="mastery" data-item-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.name)} mastery"><small>/ 600</small></label>` : '';
    const raidControls = item.category === 'Raids' ? `
      <label class="inline-progress">Awakening progress <input type="text" maxlength="30" value="${escapeHtml(record.awakening || '')}" data-item-field="awakening" data-item-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.name)} awakening progress" placeholder="e.g. 2 / 5"></label>` : '';
    const countControl = ['Bosses', 'Raids', 'Sea Events'].includes(item.category) ? `
      <label class="inline-progress">${item.category === 'Raids' ? 'Raid clears' : item.category === 'Bosses' ? 'Defeats' : 'Encounters'}
        <input type="number" min="0" max="999999" value="${clamp(record.count, 0, 999999)}" data-item-field="count" data-item-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.name)} count">
      </label>` : '';
    const amountControl = ['Materials', 'Accessories'].includes(item.category) ? `
      <label class="inline-progress">Owned / target
        <input type="text" maxlength="30" value="${escapeHtml(record.amount || '')}" data-item-field="amount" data-item-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.name)} owned amount" placeholder="e.g. 5 / 12">
      </label>` : '';
    const customDelete = item.custom ? `<button class="delete-goal delete-tracker" type="button" data-delete-item="${escapeHtml(item.id)}" aria-label="Remove custom tracker ${escapeHtml(item.name)}">×</button>` : '';
    return `<article class="tracker-card${record.done ? ' completed' : ''}">
      <div class="tracker-card-head">
        <label class="tracker-check"><input type="checkbox" data-item-field="done" data-item-id="${escapeHtml(item.id)}" ${record.done ? 'checked' : ''} aria-label="Mark ${escapeHtml(item.name)} complete"><span></span></label>
        <div class="tracker-title"><div><h2>${escapeHtml(item.name)}</h2><span class="category-tag">${escapeHtml(item.category)}</span></div>${customDelete}</div>
      </div>
      ${details ? `<div class="tracker-meta">${details}</div>` : ''}
      <p class="tracker-description">${escapeHtml(item.description || '')}</p>
      ${item.requirements ? `<p class="requirement-note"><strong>Requirement</strong> ${escapeHtml(item.requirements)}</p>` : ''}
      ${progressControl}${fruitControls}${masteryControl}${raidControls}${countControl}${amountControl}
      <label class="tracker-notes"><span>Notes / requirements</span><textarea rows="2" maxlength="400" data-item-field="note" data-item-id="${escapeHtml(item.id)}" placeholder="Add your progress, completion history, or in-game requirement...">${escapeHtml(record.note || '')}</textarea></label>
    </article>`;
  }

  function renderTrackers() {
    const search = document.getElementById('tracker-search').value.trim().toLowerCase();
    const visible = allItems().filter((item) => matchesFilters(item, search));
    document.getElementById('tracker-grid').innerHTML = visible.map(renderItem).join('');
    document.getElementById('tracker-empty').hidden = visible.length > 0;
    document.getElementById('tracker-count').textContent = `${visible.length} tracker${visible.length === 1 ? '' : 's'}`;
    renderFilters();
  }

  function renderGoals() {
    document.getElementById('goal-list').innerHTML = state.goals.map((goal) => `
      <div class="goal-row${goal.done ? ' done' : ''}">
        <input type="checkbox" data-goal-id="${escapeHtml(goal.id)}" aria-label="Mark ${escapeHtml(goal.text)} complete" ${goal.done ? 'checked' : ''}>
        <span>${escapeHtml(goal.text)}</span>
        <button class="delete-goal" type="button" data-delete-goal="${escapeHtml(goal.id)}" aria-label="Delete ${escapeHtml(goal.text)}">×</button>
      </div>`).join('');
    document.getElementById('goals-empty').hidden = state.goals.length > 0;
    const complete = state.goals.filter((goal) => goal.done).length;
    document.getElementById('goal-summary').textContent = `${complete} of ${state.goals.length} completed`;
  }

  function render() {
    updateSaveStatus(persistenceAvailable);
    renderDashboard();
    renderTrackers();
    renderGoals();
  }

  document.getElementById('new-tracker-category').innerHTML = data.categories.map((category) =>
    `<option>${escapeHtml(category)}</option>`
  ).join('');
  document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => setView(button.dataset.view)));
  document.querySelectorAll('[data-open-view]').forEach((button) => button.addEventListener('click', () => setView(button.dataset.openView)));
  document.getElementById('tracker-search').addEventListener('input', renderTrackers);
  document.getElementById('category-filters').addEventListener('click', (event) => {
    const button = event.target.closest('[data-category-filter]');
    if (!button) return;
    activeCategory = button.dataset.categoryFilter;
    if (['First Sea', 'Second Sea', 'Third Sea'].includes(activeCategory)) activeSea = 'All Seas';
    renderTrackers();
  });
  document.getElementById('sea-filters').addEventListener('click', (event) => {
    const button = event.target.closest('[data-sea-filter]');
    if (!button) return;
    activeSea = button.dataset.seaFilter;
    if (['First Sea', 'Second Sea', 'Third Sea'].includes(activeCategory)) activeCategory = 'All Features';
    renderTrackers();
  });
  document.getElementById('category-progress').addEventListener('click', (event) => {
    const button = event.target.closest('[data-category-open]');
    if (!button) return;
    activeCategory = button.dataset.categoryOpen;
    activeSea = 'All Seas';
    setView('trackers');
    renderTrackers();
  });
  document.getElementById('fruit-shortcut').addEventListener('click', () => {
    activeCategory = 'Fruits';
    activeSea = 'All Seas';
    setView('trackers');
    renderTrackers();
  });
  document.getElementById('quest-boss-table').addEventListener('change', (event) => {
    const input = event.target.closest('[data-table-item]');
    if (!input) return;
    const item = allItems().find((entry) => entry.id === input.dataset.tableItem);
    if (!item) return;
    const record = recordFor(item);
    record.done = input.checked;
    persist(`${item.name} ${record.done ? 'completed' : 'reopened'}`, `${item.name} ${record.done ? 'marked complete' : 'reopened'}`);
  });
  document.querySelectorAll('[data-sea-select]').forEach((button) => button.addEventListener('click', () => {
    if (state.sea !== button.dataset.seaSelect) {
      state.sea = button.dataset.seaSelect;
      persist('Current sea updated', `Selected ${state.sea}`);
    }
  }));
  document.getElementById('profile-form').addEventListener('change', (event) => {
    if (event.target.id === 'player-name') {
      state.playerName = event.target.value.trim().slice(0, 24) || 'Obito';
      persist('Player name updated', `Player name set to ${state.playerName}`);
    } else if (event.target.id === 'player-level') {
      const previous = state.level;
      state.level = clamp(event.target.value, 1, data.levelCap);
      if (previous !== state.level) persist('Level updated', `Level updated to ${state.level}`);
    } else if (event.target.id === 'profile-sea') {
      state.sea = event.target.value;
      persist('Current sea updated', `Selected ${state.sea}`);
    } else if (event.target.id === 'player-money') {
      state.money = clamp(event.target.value, 0, Number.MAX_SAFE_INTEGER);
      persist('Money note updated');
    } else if (event.target.id === 'player-fragments') {
      state.fragments = clamp(event.target.value, 0, Number.MAX_SAFE_INTEGER);
      persist('Fragments note updated');
    } else if (event.target.id === 'player-race') {
      state.race = event.target.value;
      persist('Race selection updated', state.race ? `Selected race: ${state.race}` : 'Race selection cleared');
    }
  });
  document.getElementById('tracker-grid').addEventListener('change', (event) => {
    const input = event.target.closest('[data-item-field]');
    if (!input) return;
    const item = allItems().find((entry) => entry.id === input.dataset.itemId);
    if (!item) return;
    const record = recordFor(item);
    const field = input.dataset.itemField;
    const value = field === 'done' || field === 'awakened' ? input.checked :
      field === 'note' ? input.value.trim() :
      field === 'awakening' ? input.value.trim() :
      field === 'amount' ? input.value.trim() :
      field === 'mastery' ? clamp(input.value, 0, 600) :
      field === 'count' ? clamp(input.value, 0, 999999) :
      clamp(input.value, 0, Number(item.progressMax) || 0);
    if (record[field] === value) return;
    record[field] = value;
    const activity = field === 'done' ? `${item.name} ${value ? 'marked complete' : 'reopened'}` :
      field === 'count' ? `Updated ${item.name} count to ${value}` :
      field === 'mastery' ? `Updated ${item.name} mastery to ${value}` :
      field === 'progress' ? `Updated ${item.name} ${item.progressLabel || 'progress'} to ${value}` :
      field === 'awakening' ? `Updated ${item.name} awakening progress` :
      field === 'awakened' && value ? `${item.name} marked fully awakened` : null;
    persist(activity ? activity : 'Progress saved', activity);
  });
  document.getElementById('tracker-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = document.getElementById('new-tracker-name');
    const name = nameInput.value.trim();
    if (!name) return;
    const category = document.getElementById('new-tracker-category').value;
    const sea = document.getElementById('new-tracker-sea').value;
    const description = document.getElementById('new-tracker-details').value.trim();
    const item = { id: `custom-${makeId()}`, name, category, description, custom: true };
    if (sea) item.sea = sea;
    state.customItems.unshift(item);
    nameInput.value = '';
    document.getElementById('new-tracker-details').value = '';
    persist('Custom tracker added', `Added custom ${category.toLowerCase()} tracker: ${name}`);
  });
  document.getElementById('tracker-grid').addEventListener('click', (event) => {
    const button = event.target.closest('[data-delete-item]');
    if (!button) return;
    const item = state.customItems.find((entry) => entry.id === button.dataset.deleteItem);
    if (!item) return;
    state.customItems = state.customItems.filter((entry) => entry.id !== item.id);
    delete state.records[item.id];
    persist('Custom tracker removed', `Removed custom tracker: ${item.name}`);
  });
  document.getElementById('goal-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = document.getElementById('goal-input');
    const text = input.value.trim();
    if (!text) return;
    state.goals.unshift({ id: makeId(), text, done: false });
    input.value = '';
    persist('Goal added', `Added goal: ${text}`);
  });
  document.getElementById('goal-list').addEventListener('change', (event) => {
    const checkbox = event.target.closest('[data-goal-id]');
    if (!checkbox) return;
    const goal = state.goals.find((item) => item.id === checkbox.dataset.goalId);
    if (!goal) return;
    goal.done = checkbox.checked;
    persist(goal.done ? 'Goal completed' : 'Goal reopened', `${goal.done ? 'Completed' : 'Reopened'} goal: ${goal.text}`);
  });
  document.getElementById('goal-list').addEventListener('click', (event) => {
    const button = event.target.closest('[data-delete-goal]');
    if (!button) return;
    const goal = state.goals.find((item) => item.id === button.dataset.deleteGoal);
    if (!goal) return;
    state.goals = state.goals.filter((item) => item.id !== goal.id);
    persist('Goal removed', `Removed goal: ${goal.text}`);
  });

  render();
})();
