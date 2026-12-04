(() => {
  const MAP_CONFIGS = {
    normal: {
      name: 'Clásico (17×15)',
      cols: 17,
      rows: 15,
      speed: 138,
      startSnake: [{ x: 3, y: 7 }, { x: 2, y: 7 }, { x: 1, y: 7 }],
      startApple: { x: 13, y: 7 }
    },
    small: {
      name: 'Pequeño (10×9)',
      cols: 10,
      rows: 9,
      speed: 155,
      startSnake: [{ x: 3, y: 4 }, { x: 2, y: 4 }, { x: 1, y: 4 }],
      startApple: { x: 6, y: 4 }
    },
    large: {
      name: 'Grande (24×21)',
      cols: 24,
      rows: 21,
      speed: 122,
      startSnake: [{ x: 2, y: 10 }, { x: 1, y: 10 }, { x: 0, y: 10 }],
      startApple: { x: 21, y: 10 }
    }
  };

  // Colores y sus misiones asociadas por categoría (fácil añadir más skins aquí)
  const SNAKE_SKINS = [
    // --- COLORES PRINCIPALES ---
    {
      id: 'azul', label: 'Azul', group: 'principales', type: 'solid',
      hue: 214, sat: 90, light: 53, neon: false, swatch: '#2563eb',
      mission: null
    },
    {
      id: 'verde', label: 'Verde', group: 'principales', type: 'solid',
      hue: 142, sat: 76, light: 42, neon: false, swatch: '#16a34a',
      mission: { map: 'small', target: 15, diff: 'Fácil', diffClass: 'diff-facil', text: 'Consigue 15 manzanas en una partida del mapa Pequeño.' }
    },
    {
      id: 'amarillo', label: 'Amarillo', group: 'principales', type: 'solid',
      hue: 45, sat: 94, light: 50, neon: false, swatch: '#eab308',
      mission: { map: 'small', target: 35, diff: 'Fácil', diffClass: 'diff-facil', text: 'Consigue 35 manzanas en una partida del mapa Pequeño.' }
    },
    {
      id: 'celeste', label: 'Celeste', group: 'principales', type: 'solid',
      hue: 196, sat: 90, light: 50, neon: false, swatch: '#0284c7',
      mission: { map: 'small', target: 60, diff: 'Fácil', diffClass: 'diff-facil', text: 'Consigue 60 manzanas en una partida del mapa Pequeño.' }
    },
    {
      id: 'naranja', label: 'Naranja', group: 'principales', type: 'solid',
      hue: 24, sat: 92, light: 52, neon: false, swatch: '#ea580c',
      mission: { map: 'small', target: 87, diff: 'Medio', diffClass: 'diff-medio', text: 'Completa todo el mapa Pequeño (87 manzanas).' }
    },
    {
      id: 'morado', label: 'Morado', group: 'principales', type: 'solid',
      hue: 272, sat: 82, light: 56, neon: false, swatch: '#9333ea',
      mission: { map: 'normal', target: 80, diff: 'Medio', diffClass: 'diff-medio', text: 'Consigue 80 manzanas en una partida del mapa Clásico.' }
    },
    {
      id: 'rojo', label: 'Rojo', group: 'principales', type: 'solid',
      hue: 0, sat: 84, light: 54, neon: false, swatch: '#dc2626',
      mission: { map: 'normal', target: 160, diff: 'Difícil', diffClass: 'diff-dificil', text: 'Consigue 160 manzanas en una partida del mapa Clásico.' }
    },

    // --- COLORES NEÓN ---
    {
      id: 'neon-lima', label: 'Lima Neón', group: 'neon', type: 'solid',
      hue: 112, sat: 100, light: 54, neon: true, glow: '#39ff14',
      swatch: 'radial-gradient(circle, #8cff66, #39ff14)',
      mission: { map: 'normal', target: 50, diff: 'Medio', diffClass: 'diff-medio', text: 'Consigue 50 manzanas en una partida del mapa Clásico.' }
    },
    {
      id: 'neon-celeste', label: 'Celeste Neón', group: 'neon', type: 'solid',
      hue: 188, sat: 100, light: 54, neon: true, glow: '#00e5ff',
      swatch: 'radial-gradient(circle, #84ffff, #00b8d4)',
      mission: { map: 'normal', target: 120, diff: 'Medio', diffClass: 'diff-medio', text: 'Consigue 120 manzanas en una partida del mapa Clásico.' }
    },
    {
      id: 'neon-naranja', label: 'Naranja Neón', group: 'neon', type: 'solid',
      hue: 22, sat: 100, light: 56, neon: true, glow: '#ff6d00',
      swatch: 'radial-gradient(circle, #ff9e40, #ff5500)',
      mission: { map: 'normal', target: 252, diff: 'Difícil', diffClass: 'diff-dificil', text: 'Completa todo el mapa Clásico (252 manzanas).' }
    },
    {
      id: 'neon-azul', label: 'Azul Neón', group: 'neon', type: 'solid',
      hue: 218, sat: 100, light: 60, neon: true, glow: '#2979ff',
      swatch: 'radial-gradient(circle, #6ea8ff, #0055ff)',
      mission: { map: 'large', target: 120, diff: 'Medio', diffClass: 'diff-medio', text: 'Consigue 120 manzanas en una partida del mapa Grande.' }
    },
    {
      id: 'neon-morado', label: 'Morado Neón', group: 'neon', type: 'solid',
      hue: 282, sat: 100, light: 62, neon: true, glow: '#d500f9',
      swatch: 'radial-gradient(circle, #ea80fc, #aa00ff)',
      mission: { map: 'large', target: 260, diff: 'Difícil', diffClass: 'diff-dificil', text: 'Consigue 260 manzanas en una partida del mapa Grande.' }
    },
    {
      id: 'neon-rojo', label: 'Rojo Neón', group: 'neon', type: 'solid',
      hue: 355, sat: 100, light: 58, neon: true, glow: '#ff1e42',
      swatch: 'radial-gradient(circle, #ff5e78, #ff002b)',
      mission: { map: 'large', target: 380, diff: 'Difícil', diffClass: 'diff-dificil', text: 'Consigue 380 manzanas en una partida del mapa Grande.' }
    },

    // --- ARCOÍRIS ---
    {
      id: 'rainbow', label: 'Arcoíris', group: 'arcoiris', type: 'rainbow',
      neon: false,
      swatch: 'conic-gradient(#ef4444, #eab308, #22c55e, #3b82f6, #a855f7, #ef4444)',
      mission: { map: 'normal', target: 252, diff: 'Difícil', diffClass: 'diff-dificil', text: 'Completa todo el mapa Clásico (252 manzanas).' }
    },
    {
      id: 'neon-rainbow', label: 'Arcoíris Neón', group: 'arcoiris', type: 'rainbow',
      neon: true, glow: '#00f5d4',
      swatch: 'conic-gradient(#ff0055, #ffbe0b, #00f5d4, #00bbf9, #9b5de5, #ff0055)',
      mission: { map: 'large', target: 501, diff: 'Difícil', diffClass: 'diff-dificil', text: 'Completa todo el mapa Grande (501 manzanas).' }
    }
  ];

  let selectedMapKey = 'normal';
  let selectedSkin = SNAKE_SKINS[0];
  let callbacks = {};

  let customMenu;
  let mapsGrid;
  let colorsScroller;
  let colorSlider;

  function syncSliderFromScroll() {
    if (!colorsScroller || !colorSlider) return;
    const maxScroll = colorsScroller.scrollWidth - colorsScroller.clientWidth;
    colorSlider.value = maxScroll <= 0 ? 0 : (colorsScroller.scrollLeft / maxScroll) * 100;
  }

  function buildColorPicker() {
    if (!colorsScroller) return;
    colorsScroller.innerHTML = '';

    SNAKE_SKINS.forEach((skin) => {
      const unlocked = window.SnakeMisiones.isSkinUnlocked(skin);
      const chip = document.createElement('div');
      chip.className = 'color-chip'
        + (skin.id === selectedSkin.id ? ' selected' : '')
        + (!unlocked ? ' locked' : '');
      chip.dataset.skinId = skin.id;

      if (!unlocked) {
        const lock = document.createElement('span');
        lock.className = 'lock-badge';
        lock.textContent = '🔒';
        chip.appendChild(lock);
      }

      const swatch = document.createElement('div');
      swatch.className = 'swatch';
      swatch.style.background = skin.swatch;
      if (skin.neon) {
        swatch.style.boxShadow = `0 0 10px ${skin.glow || '#fff'}`;
      }

      const label = document.createElement('span');
      label.textContent = skin.label;

      chip.appendChild(swatch);
      chip.appendChild(label);

      chip.addEventListener('click', () => {
        if (!window.SnakeMisiones.isSkinUnlocked(skin)) return;
        selectedSkin = skin;
        document.querySelectorAll('.color-chip').forEach(c => c.classList.remove('selected'));
        chip.classList.add('selected');
        if (typeof callbacks.onSkinChange === 'function') {
          callbacks.onSkinChange(skin);
        }
      });

      colorsScroller.appendChild(chip);
    });

    syncSliderFromScroll();
  }

  function init(opts = {}) {
    callbacks = opts;
    customMenu = document.getElementById('customMenu');
    mapsGrid = document.getElementById('mapsGrid');
    colorsScroller = document.getElementById('colorsScroller');
    colorSlider = document.getElementById('colorSlider');

    if (colorsScroller) {
      colorsScroller.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          colorsScroller.scrollLeft += e.deltaY;
          syncSliderFromScroll();
        }
      }, { passive: false });

      colorsScroller.addEventListener('scroll', syncSliderFromScroll);
    }

    if (colorSlider && colorsScroller) {
      colorSlider.addEventListener('input', () => {
        const maxScroll = colorsScroller.scrollWidth - colorsScroller.clientWidth;
        colorsScroller.scrollLeft = (colorSlider.value / 100) * maxScroll;
      });
    }

    if (mapsGrid) {
      mapsGrid.querySelectorAll('.map-card').forEach(card => {
        card.addEventListener('click', () => {
          const mapKey = card.dataset.map;
          if (!MAP_CONFIGS[mapKey]) return;

          selectedMapKey = mapKey;
          mapsGrid.querySelectorAll('.map-card').forEach(c => c.classList.remove('selected'));
          card.classList.add('selected');

          if (typeof callbacks.onMapChange === 'function') {
            callbacks.onMapChange(mapKey);
          }
        });
      });
    }

    buildColorPicker();
  }

  function openPanel() {
    buildColorPicker();
    if (customMenu) {
      customMenu.classList.add('visible');
    }
    syncSliderFromScroll();
  }

  window.SnakePersonalizacion = {
    MAP_CONFIGS,
    SNAKE_SKINS,
    init,
    openPanel,
    buildColorPicker,
    getSelectedMapKey: () => selectedMapKey,
    getSelectedSkin: () => selectedSkin,
    addSkin: (newSkin) => {
      SNAKE_SKINS.push(newSkin);
      buildColorPicker();
    }
  };
})();
```[cite: 1]

Cuando lo tengas listo, me avisas y te paso el **3. `misiones.js`**.
