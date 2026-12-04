(() => {
  const STORAGE_KEY = 'snake_ttcarvist_save_v2';
  const ADMIN_CODE = '14252514';

  let isAdminActive = false;
  let toastTimeout = null;
  let callbacks = {};

  let saveState = {
    bestByMap: { small: 0, normal: 0, large: 0 },
    unlocked: { azul: true }
  };

  let missionsMenu;
  let missionsScroller;
  let missionsSlider;
  let adminInput;
  let adminBadge;
  let unlockToast;

  function getMapRecord(mapKey) {
    return Number(saveState.bestByMap[mapKey]) || 0;
  }

  function loadSave() {
    try {
      localStorage.removeItem('snake_ttcarvist_save_v1');
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.bestByMap) {
          saveState.bestByMap.small = Number(parsed.bestByMap.small) || 0;
          saveState.bestByMap.normal = Number(parsed.bestByMap.normal) || 0;
          saveState.bestByMap.large = Number(parsed.bestByMap.large) || 0;
        }
        saveState.unlocked = { azul: true, ...(parsed.unlocked || {}) };
      }
    } catch (e) {}
  }

  function persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saveState));
    } catch (e) {}
  }

  function isSkinUnlocked(skin) {
    return isAdminActive || !skin.mission || Boolean(saveState.unlocked[skin.id]);
  }

  function showUnlockToast(label) {
    if (!unlockToast) return;
    unlockToast.textContent = `¡Color desbloqueado: ${label}!`;
    unlockToast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      unlockToast.classList.remove('show');
    }, 2600);
  }

  function checkMissionProgress(mapKey, currentApples) {
    const skins = window.SnakePersonalizacion ? window.SnakePersonalizacion.SNAKE_SKINS : [];

    if (isAdminActive) {
      if (typeof callbacks.onHudRefresh === 'function') callbacks.onHudRefresh();
      return;
    }

    const applesNum = Number(currentApples) || 0;
    const prevRecord = getMapRecord(mapKey);
    let changed = false;

    if (applesNum > prevRecord) {
      saveState.bestByMap[mapKey] = applesNum;
      changed = true;
    }

    skins.forEach(skin => {
      if (!skin.mission || saveState.unlocked[skin.id]) return;
      if (skin.mission.map === mapKey && applesNum >= skin.mission.target) {
        saveState.unlocked[skin.id] = true;
        changed = true;
        showUnlockToast(skin.label);
      }
    });

    if (changed) {
      persistSave();
      if (typeof callbacks.onStateChange === 'function') callbacks.onStateChange();
    }

    if (typeof callbacks.onHudRefresh === 'function') callbacks.onHudRefresh();
  }

  function syncMissionSliderFromScroll() {
    if (!missionsScroller || !missionsSlider) return;
    const maxScroll = missionsScroller.scrollHeight - missionsScroller.clientHeight;
    missionsSlider.value = maxScroll <= 0 ? 0 : (missionsScroller.scrollTop / maxScroll) * 100;
  }

  function buildMissionsList() {
    if (!missionsScroller) return;
    const skins = window.SnakePersonalizacion ? window.SnakePersonalizacion.SNAKE_SKINS : [];
    missionsScroller.innerHTML = '';

    const groups = [
      { key: 'principales', title: 'Colores Principales' },
      { key: 'neon', title: 'Colores Neón' },
      { key: 'arcoiris', title: 'Arcoíris' }
    ];

    groups.forEach(group => {
      const items = skins.filter(s => s.group === group.key && s.mission);
      if (items.length === 0) return;

      const header = document.createElement('div');
      header.className = 'mission-group-title';
      header.textContent = group.title;
      missionsScroller.appendChild(header);

      items.forEach(skin => {
        const m = skin.mission;
        const unlocked = isSkinUnlocked(skin);
        const best = getMapRecord(m.map);
        const current = unlocked ? m.target : Math.min(best, m.target);
        const pct = Math.min(100, Math.round((current / m.target) * 100));

        const card = document.createElement('div');
        card.className = 'mission-card' + (unlocked ? ' completed' : '');

        const swatchBox = document.createElement('div');
        swatchBox.className = 'mission-swatch-box';

        const swatch = document.createElement('div');
        swatch.className = 'mission-swatch';
        swatch.style.background = skin.swatch;
        if (skin.neon) {
          swatch.style.boxShadow = `0 0 10px ${skin.glow || '#fff'}`;
        }

        const cName = document.createElement('div');
        cName.className = 'mission-color-name';
        cName.textContent = skin.label;

        swatchBox.appendChild(swatch);
        swatchBox.appendChild(cName);

        const info = document.createElement('div');
        info.className = 'mission-info';

        const topRow = document.createElement('div');
        topRow.className = 'mission-top-row';

        const diffEl = document.createElement('span');
        diffEl.className = `diff-tag ${m.diffClass}`;
        diffEl.textContent = `Dificultad: ${m.diff}`;

        const countEl = document.createElement('span');
        countEl.className = 'mission-count';
        countEl.textContent = unlocked ? `Completada (${m.target}/${m.target})` : `${current} / ${m.target} manzanas`;

        topRow.appendChild(diffEl);
        topRow.appendChild(countEl);

        const descEl = document.createElement('div');
        descEl.className = 'mission-desc';
        descEl.textContent = m.text;

        const track = document.createElement('div');
        track.className = 'mission-progress-track';

        const fill = document.createElement('div');
        fill.className = 'mission-progress-fill';
        fill.style.width = `${pct}%`;

        track.appendChild(fill);

        info.appendChild(topRow);
        info.appendChild(descEl);
        info.appendChild(track);

        card.appendChild(swatchBox);
        card.appendChild(info);
        missionsScroller.appendChild(card);
      });
    });

    syncMissionSliderFromScroll();
  }

  function init(opts = {}) {
    callbacks = opts;
    loadSave();

    missionsMenu = document.getElementById('missionsMenu');
    missionsScroller = document.getElementById('missionsScroller');
    missionsSlider = document.getElementById('missionsSlider');
    adminInput = document.getElementById('adminInput');
    adminBadge = document.getElementById('adminBadge');
    unlockToast = document.getElementById('unlockToast');

    if (adminInput) {
      adminInput.addEventListener('input', () => {
        if (adminInput.value.trim() === ADMIN_CODE) {
          isAdminActive = true;
          if (adminBadge) adminBadge.classList.add('active');
          adminInput.value = '';
          if (typeof callbacks.onStateChange === 'function') callbacks.onStateChange();
          showUnlockToast('Modo Admin (Temporal)');
        }
      });
    }

    if (missionsScroller) {
      missionsScroller.addEventListener('scroll', syncMissionSliderFromScroll);
    }

    if (missionsSlider && missionsScroller) {
      missionsSlider.addEventListener('input', () => {
        const maxScroll = missionsScroller.scrollHeight - missionsScroller.clientHeight;
        missionsScroller.scrollTop = (missionsSlider.value / 100) * maxScroll;
      });
    }

    buildMissionsList();
  }

  function openPanel() {
    buildMissionsList();
    if (missionsMenu) {
      missionsMenu.classList.add('visible');
    }
    syncMissionSliderFromScroll();
  }

  window.SnakeMisiones = {
    init,
    openPanel,
    buildMissionsList,
    checkMissionProgress,
    getMapRecord,
    isSkinUnlocked,
    isAdminActive: () => isAdminActive,
    isAdminInputFocused: () => Boolean(adminInput && document.activeElement === adminInput)
  };
})();
