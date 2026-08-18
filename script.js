const storage = {
  get(key) {
    try { return localStorage.getItem(`apollo:${key}`); }
    catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(`apollo:${key}`, value); }
    catch {}
  },
  remove(key) {
    try { localStorage.removeItem(`apollo:${key}`); }
    catch {}
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // ---------- Celebration / confetti ----------
  const celebration = document.getElementById('celebration');
  const celebrationTitle = document.getElementById('celebration-title');
  const celebrationText = document.getElementById('celebration-text');
  const confettiLayer = document.getElementById('confetti-layer');
  let celebrationTimer = null;

  function celebrate(title = 'Yay! 🎉', text = 'Apollo approves. 🐾') {
    if (!celebration || !confettiLayer) return;

    celebrationTitle.textContent = title;
    celebrationText.textContent = text;
    confettiLayer.innerHTML = '';

    const palette = ['#8fb6dc','#d8c7b8','#f2d9aa','#9db3c7','#c7dcef','#ffffff'];

    for (let i = 0; i < 42; i++) {
      const piece = document.createElement('i');
      piece.className = 'confetti';
      piece.style.background = palette[Math.floor(Math.random() * palette.length)];
      piece.style.setProperty('--x', `${(Math.random() * 2 - 1) * 440}px`);
      piece.style.setProperty('--y', `${-120 + Math.random() * 560}px`);
      piece.style.setProperty('--r', `${Math.random() * 1000 - 500}deg`);
      piece.style.left = `${46 + Math.random() * 8}%`;
      piece.style.top = `${42 + Math.random() * 10}%`;
      confettiLayer.appendChild(piece);
    }

    celebration.classList.add('show');
    celebration.setAttribute('aria-hidden', 'false');

    clearTimeout(celebrationTimer);
    celebrationTimer = setTimeout(() => {
      celebration.classList.remove('show');
      celebration.setAttribute('aria-hidden', 'true');
    }, 1400);
  }

  // ---------- Desktop / Mobile preview switch ----------
  const deviceButtons = [...document.querySelectorAll('.device-btn')];

  function setDevice(mode) {
    document.body.classList.toggle('device-mobile', mode === 'mobile');
    deviceButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.device === mode);
      btn.setAttribute('aria-pressed', String(btn.dataset.device === mode));
    });
    storage.set('device-preview', mode);
  }

  deviceButtons.forEach(btn => {
    btn.addEventListener('click', () => setDevice(btn.dataset.device));
  });

  const savedDevice = storage.get('device-preview');
  if (window.innerWidth > 880) {
    setDevice(savedDevice === 'mobile' ? 'mobile' : 'desktop');
  }

  // ---------- Task check-offs ----------
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.dataset.key;
    const saved = storage.get(key) === '1';
    el.classList.toggle('active', saved);

    el.addEventListener('click', () => {
      const next = !el.classList.contains('active');
      el.classList.toggle('active', next);
      storage.set(key, next ? '1' : '0');

      if (next) {
        celebrate('Yay! 🎉🐾', 'One Apollo-care task is complete.');
      }
    });
  });

  // ---------- 7-day probiotic tracker ----------
  const days = document.getElementById('probiotic-days');
  if (days) {
    days.innerHTML = '';

    for (let i = 1; i <= 7; i++) {
      const d = document.createElement('button');
      d.className = 'day';
      d.type = 'button';
      d.innerHTML = `Day ${i}<i></i>`;

      const key = `probiotic-${i}`;
      d.classList.toggle('done', storage.get(key) === '1');

      d.addEventListener('click', () => {
        const next = !d.classList.contains('done');
        d.classList.toggle('done', next);
        storage.set(key, next ? '1' : '0');

        if (next) {
          const allDone = [...days.querySelectorAll('.day')].every(x => x.classList.contains('done'));
          celebrate(
            allDone ? 'Seven days complete! 👑✨' : `Day ${i} done! 🧪✨`,
            allDone ? 'Apollo’s probiotic week is complete.' : 'Tiny tummy teamwork accomplished.'
          );
        }
      });

      days.appendChild(d);
    }
  }

  const resetProbiotic = document.getElementById('reset-probiotic');
  if (resetProbiotic) {
    resetProbiotic.addEventListener('click', () => {
      for (let i = 1; i <= 7; i++) storage.remove(`probiotic-${i}`);
      document.querySelectorAll('.day').forEach(d => d.classList.remove('done'));
    });
  }

  // ---------- WhatsApp ----------
  const whatsapp = document.getElementById('whatsapp-link');
  if (whatsapp) {
    const number = '31626427435';
    const message = encodeURIComponent(
      'Hi! Quick Apollo update: something changed with Apollo and I want to let you know.'
    );
    whatsapp.href = `https://wa.me/${number}?text=${message}`;
    whatsapp.target = '_blank';
    whatsapp.rel = 'noopener';
  }

  // ---------- Slide deck ----------
  const slides = [...document.querySelectorAll('.slide')];
  const labels = [
    'Welcome',
    'Meals & Water',
    '7-Day Probiotic',
    'Spa & Fluff',
    'Recovery & Sleep',
    'Health Watch',
    'Play & Purr'
  ];

  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const progressDots = document.getElementById('progress-dots');
  const progressLabel = document.getElementById('progress-label');
  const menu = document.getElementById('tip-menu');
  const menuButton = document.getElementById('menu-button');

  let current = 0;

  const hashMatch = location.hash.match(/tip-(\d+)/);
  if (hashMatch) {
    current = Math.max(0, Math.min(slides.length - 1, Number(hashMatch[1]) - 1));
  }

  if (progressDots) {
    progressDots.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Go to ${labels[i] || `slide ${i + 1}`}`);
      dot.addEventListener('click', () => goTo(i));
      progressDots.appendChild(dot);
    });
  }

  function render() {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === current);
      slide.setAttribute('aria-hidden', String(i !== current));
    });

    if (progressDots) {
      [...progressDots.children].forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
      });
    }

    document.querySelectorAll('[data-go]').forEach(btn => {
      btn.classList.toggle('current', Number(btn.dataset.go) === current);
    });

    if (progressLabel) progressLabel.textContent = labels[current] || `Slide ${current + 1}`;
    if (prev) prev.disabled = current === 0;
    if (next) next.textContent = current === slides.length - 1 ? 'Start over ↺' : 'Next →';

    try {
      history.replaceState(null, '', `#tip-${current + 1}`);
    } catch {}
  }

  function goTo(index) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    render();

    if (menu) menu.classList.remove('open');
    if (menuButton) menuButton.setAttribute('aria-expanded', 'false');
  }

  if (prev) prev.addEventListener('click', () => goTo(current - 1));
  if (next) next.addEventListener('click', () => {
    if (current === slides.length - 1) {
      boops = 0;
      storage.set('boops', '0');
      renderBoops();
      goTo(0);
    } else {
      goTo(current + 1);
    }
  });

  document.querySelectorAll('[data-go]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      goTo(Number(btn.dataset.go));
    });
  });

  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') goTo(current === slides.length - 1 ? 0 : current + 1);
    if (e.key === 'ArrowLeft') goTo(current - 1);
    if (e.key === 'Escape' && menu) {
      menu.classList.remove('open');
      if (menuButton) menuButton.setAttribute('aria-expanded', 'false');
    }
  });

  render();

  // ---------- Games ----------
  let boops = Number(storage.get('boops') || 0);
  const boopBtn = document.getElementById('boop-btn');
  const boopCount = document.getElementById('boop-count');
  const boopMessage = document.getElementById('boop-message');

  function renderBoops() {
    if (boopCount) boopCount.textContent = `${boops} ${boops === 1 ? 'boop' : 'boops'}`;

    const lines = [
      '“Proceed carefully, hooman.”',
      '“Acceptable.”',
      '“That was surprisingly dignified.”',
      '“I am choosing to permit this.”',
      '“You have earned temporary boop privileges.”',
      '“Okay, that is enough celebrity access.”'
    ];

    if (boopMessage) boopMessage.textContent = lines[Math.min(boops, lines.length - 1)];
  }

  if (boopBtn) {
    boopBtn.addEventListener('click', () => {
      boops++;
      storage.set('boops', String(boops));
      renderBoops();

      if (boops === 5) {
        celebrate('Five boops! 🐾', 'Apollo grants you elite booper status.');
      }
    });
  }
  renderBoops();

  const pawButtons = [...document.querySelectorAll('#paw-game button')];
  const pawMessage = document.getElementById('paw-message');
  const pawReset = document.getElementById('paw-reset');
  let pawSpot = Math.floor(Math.random() * 3);

  function shufflePaw() {
    pawSpot = Math.floor(Math.random() * 3);
    pawButtons.forEach(b => {
      b.textContent = '📦';
      b.classList.remove('revealed');
      b.disabled = false;
    });
    if (pawMessage) pawMessage.textContent = '“My paw is somewhere very mysterious.”';
  }

  pawButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      pawButtons.forEach((b, i) => {
        b.textContent = i === pawSpot ? '🐾' : '📦';
        b.classList.add('revealed');
        b.disabled = true;
      });

      if (idx === pawSpot) {
        if (pawMessage) pawMessage.textContent = 'You found it! Apollo reluctantly applauds.';
        celebrate('You found the paw! 🐾', 'Excellent investigative work, hooman.');
      } else {
        if (pawMessage) pawMessage.textContent = 'Not this box. Apollo remains mysterious.';
      }
    });
  });

  if (pawReset) pawReset.addEventListener('click', shufflePaw);

  const quizButtons = [...document.querySelectorAll('#quiz-options button')];
  const quizMessage = document.getElementById('quiz-message');

  quizButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      quizButtons.forEach(b => b.classList.remove('correct', 'wrong'));
      const correct = btn.dataset.answer === 'correct';
      btn.classList.add(correct ? 'correct' : 'wrong');

      if (correct) {
        if (quizMessage) quizMessage.textContent = 'Correct! Royal Canin Renal dry food only. No treats.';
        celebrate('Correct! 👑', 'You know Apollo’s royal menu.');
      } else {
        if (quizMessage) quizMessage.textContent = 'Nope — renal dry food only. Absolutely no treats.';
      }
    });
  });

  // ---------- Nap Box Meter ----------
  const napSlider = document.getElementById('nap-slider');
  const napCheck = document.getElementById('nap-check');
  const napMessage = document.getElementById('nap-message');

  if (napCheck && napSlider && napMessage) {
    napCheck.addEventListener('click', () => {
      const value = Number(napSlider.value);

      if (value < 25) {
        napMessage.textContent = '“I could play... but please keep the box nearby.”';
      } else if (value < 55) {
        napMessage.textContent = '“A respectable amount of loafing is required.”';
      } else if (value < 85) {
        napMessage.textContent = '“Box access is now a matter of royal importance.”';
      } else {
        napMessage.textContent = '“Maximum loaf detected. Escort me to the sleep box immediately.”';
        celebrate('Maximum loaf! 😴📦', 'Apollo has entered elite sleep-box mode.');
      }
    });
  }


  // ---------- Whisker-Friendly Pick ----------
  const dishButtons = [...document.querySelectorAll('#dish-game button')];
  const dishMessage = document.getElementById('dish-message');

  dishButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      dishButtons.forEach(b => b.classList.remove('correct','wrong'));
      const correct = btn.dataset.dish === 'flat';
      btn.classList.add(correct ? 'correct' : 'wrong');

      if (correct) {
        dishMessage.textContent = 'Correct! Flat dishes keep Apollo’s whiskers comfy.';
        celebrate('Whisker-approved! 🍽️🐾', 'Flat plate selected. Apollo approves.');
      } else {
        dishMessage.textContent = 'Not quite — Apollo prefers a flat, whisker-friendly dish.';
      }
    });
  });

  // ---------- Water Refresh Challenge ----------
  const waterFill = document.getElementById('water-fill');
  const waterStart = document.getElementById('water-start');
  const waterRefresh = document.getElementById('water-refresh');
  const waterMessage = document.getElementById('water-message');
  let waterTimer = null;
  let waterLevel = 100;
  let waterRunning = false;

  function stopWaterGame(){
    if (waterTimer) clearInterval(waterTimer);
    waterTimer = null;
    waterRunning = false;
    if (waterRefresh) waterRefresh.disabled = true;
  }

  if (waterStart && waterRefresh && waterFill && waterMessage) {
    waterStart.addEventListener('click', () => {
      stopWaterGame();
      waterLevel = 100;
      waterFill.style.width = '100%';
      waterRunning = true;
      waterRefresh.disabled = false;
      waterMessage.textContent = 'Quick — refresh the water before it runs low!';

      waterTimer = setInterval(() => {
        waterLevel -= 4;
        waterFill.style.width = `${Math.max(0, waterLevel)}%`;

        if (waterLevel <= 0) {
          stopWaterGame();
          waterMessage.textContent = 'Too slow! Apollo is requesting a fresher beverage.';
        }
      }, 180);
    });

    waterRefresh.addEventListener('click', () => {
      if (!waterRunning) return;
      const score = waterLevel;
      stopWaterGame();
      waterFill.style.width = '100%';

      if (score >= 60) {
        waterMessage.textContent = 'Perfect timing — fresh cool water delivered!';
        celebrate('Hydration hero! 💧✨', 'Apollo’s water is fresh and cool.');
      } else {
        waterMessage.textContent = 'You made it! Next time, refresh it a little sooner.';
      }
    });
  }

});
