window.CompanionStorage = (() => {
  const KEY = 'blox-fruits-companion-v1';

  function isGoal(goal) {
    return goal && typeof goal.id === 'string' && typeof goal.text === 'string' && typeof goal.done === 'boolean';
  }

  function read() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(KEY) || '{}');
      const records = saved.records && typeof saved.records === 'object' && !Array.isArray(saved.records) ? saved.records : {};
      const favorites = Array.isArray(saved.favorites) ? saved.favorites : [];
      const customItems = Array.isArray(saved.customItems) ? saved.customItems.filter((item) =>
        item && typeof item.id === 'string' && typeof item.name === 'string' &&
        typeof item.description === 'string' && window.CompanionData.categories.includes(item.category)
      ) : [];
      (window.CompanionData ? window.CompanionData.items : [])
        .filter((item) => item.category === 'Fruits' && favorites.includes(item.name))
        .forEach((item) => { records[item.id] = { ...records[item.id], done: true }; });

      return {
        playerName: typeof saved.playerName === 'string' && saved.playerName.trim() ? saved.playerName.trim().slice(0, 24) : 'Obito',
        level: Number.isFinite(saved.level) ? saved.level : 1,
        sea: ['First Sea', 'Second Sea', 'Third Sea'].includes(saved.sea) ? saved.sea : 'First Sea',
        money: Number.isFinite(saved.money) ? saved.money : 0,
        fragments: Number.isFinite(saved.fragments) ? saved.fragments : 0,
        race: typeof saved.race === 'string' ? saved.race : '',
        records,
        customItems,
        goals: Array.isArray(saved.goals) ? saved.goals.filter(isGoal) : [],
        activity: Array.isArray(saved.activity) ? saved.activity.filter((entry) => entry && typeof entry.text === 'string' && typeof entry.at === 'string').slice(0, 10) : []
      };
    } catch (error) {
      console.warn('Could not read saved companion data; using a fresh local profile.', error);
      return { playerName: 'Obito', level: 1, sea: 'First Sea', money: 0, fragments: 0, race: '', records: {}, goals: [], activity: [] };
    }
  }

  function write(state) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      console.error('Could not save companion data.', error);
      return false;
    }
  }

  return { read, write };
})();
