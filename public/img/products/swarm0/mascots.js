(() => {
  function initSwarm0Mascots() {
    const roster = document.getElementById('crew-list');
    if (!roster || !roster.children.length || roster.dataset.mascotsInit === '1') return;
    roster.dataset.mascotsInit = '1';

    const directionOrder = [5, 8, 7, 6, 3, 0, 1, 2];
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const mascots = [];
    const observers = [];
    const controller = new AbortController();
    const { signal } = controller;
    const position = index => `${index % 3 * 50}% ${Math.floor(index / 3) * 50}%`;

    for (const item of roster.children) {
      const id = item.dataset.agent;
      const portrait = item.querySelector('img');
      const nameEl = item.querySelector('strong');
      if (!id || !portrait || !nameEl) continue;
      const name = nameEl.textContent;
      const directionUrl = `/img/products/swarm0/mascots/${id}-directions.webp`;
      const reactionUrl = `/img/products/swarm0/mascots/${id}-reactions.webp`;
      const load = url => { const image = new Image(); image.src = url; return image.decode(); };
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'mascot-button';
      button.setAttribute('aria-label', `Make ${name} react`);
      const direction = document.createElement('span');
      direction.className = 'mascot-sprite';
      const reaction = document.createElement('span');
      reaction.className = 'mascot-sprite mascot-reaction';
      direction.style.backgroundImage = `url(${directionUrl})`;
      reaction.style.backgroundImage = `url(${reactionUrl})`;
      direction.style.backgroundPosition = position(4);
      let reacting = false, finish, currentFrame = 4, reactionIndex = 0;
      button.addEventListener('click', () => {
        clearTimeout(finish);
        reacting = true;
        reaction.style.backgroundPosition = position([1, 4, 2, 8, 3, 5, 0, 6, 7][reactionIndex++ % 9]);
        button.classList.add('reacting');
        if (!motion.matches) {
          button.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.09,.92)' }, { transform: 'scale(1)' }], { duration: 330, easing: 'ease-out' });
        }
        finish = setTimeout(() => { reacting = false; button.classList.remove('reacting'); }, 680);
      });
      const aim = (x, y) => {
        if (reacting || !button.isConnected) return;
        let frame = 4;
        if (!motion.matches && fine.matches && x !== undefined) {
          const rect = button.getBoundingClientRect();
          const dx = x - rect.left - rect.width / 2, dy = y - rect.top - rect.height / 2;
          if (Math.hypot(dx, dy) > 24) frame = directionOrder[(Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8];
        }
        if (frame !== currentFrame) { direction.style.backgroundPosition = position(frame); currentFrame = frame; }
      };
      const activate = () => Promise.all([load(directionUrl), load(reactionUrl)]).then(() => {
        if (!portrait.isConnected) return;
        button.append(direction, reaction);
        portrait.replaceWith(button);
        mascots.push(aim);
      }).catch(() => {});
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) { observer.disconnect(); void activate(); }
        }, { rootMargin: '240px' });
        observer.observe(item);
        observers.push(observer);
      } else {
        void activate();
      }
    }

    let scheduled = 0, pointer;
    window.addEventListener('pointermove', event => {
      if (motion.matches || !fine.matches) return;
      pointer = [event.clientX, event.clientY];
      if (!scheduled) scheduled = requestAnimationFrame(() => { scheduled = 0; mascots.forEach(aim => aim(...pointer)); });
    }, { passive: true, signal });
    document.documentElement.addEventListener('pointerleave', () => mascots.forEach(aim => aim()), { signal });
    motion.addEventListener('change', () => mascots.forEach(aim => aim()), { signal });

    document.addEventListener('astro:before-swap', () => {
      controller.abort();
      observers.forEach(obs => obs.disconnect());
      observers.length = 0;
    }, { once: true });
  }

  window.__swarm0InitMascots = initSwarm0Mascots;
  if (!window.__swarm0MascotsBound) {
    window.__swarm0MascotsBound = true;
    document.addEventListener('astro:page-load', () => {
      if (typeof window.__swarm0InitMascots === 'function') window.__swarm0InitMascots();
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSwarm0Mascots, { once: true });
  } else {
    initSwarm0Mascots();
  }
})();
