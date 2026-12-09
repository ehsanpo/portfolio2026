(() => {
  function initSwarm0Explore() {
    const dispatchStage = document.getElementById('dispatch-stage');
    if (!dispatchStage || dispatchStage.dataset.swarm0Init === '1') return;
    dispatchStage.dataset.swarm0Init = '1';

    const observers = [];
    const observeResize = (target, cb) => {
      if (!target) return;
      const obs = new ResizeObserver(cb);
      obs.observe(target);
      observers.push(obs);
    };
    const cleanup = () => {
      observers.forEach(obs => obs.disconnect());
      observers.length = 0;
    };
    document.addEventListener('astro:before-swap', cleanup, { once: true });

  const $ = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const agents = {
    lenny: ['Lenny', 'Planning & dispatch'], rebecca: ['Rebecca', 'UX & accessibility'], martin: ['Martin', 'Art direction'],
    esi: ['Esi', 'Full-stack & hardening'], fredrik: ['Fredrik', 'Backend security'], andreas: ['Andreas', 'Backend engineering'],
    jony: ['Jony', 'Frontend engineering'], ida: ['Ida', 'UX copy'], luong: ['Luong', 'Motion & interaction'], david: ['David', 'Prototyping'],
  };
  const examples = [
    {
      tab: 'Prototype + Feedback',
      title: 'Prototype interactive pricing matrix',
      deliverable: 'Approved prototype hardened into production TypeScript.',
      stats: '5 stages · 1 feedback loop',
      cols: [
        { label: '01 / Intake', nodes: [{ id: 'n-lenny', agent: 'lenny', tag: 'Plan', text: 'Slices prototype & copy.' }] },
        { label: '02 / Parallel', nodes: [
          { id: 'n-david', agent: 'david', tag: 'Proto', text: 'Builds matrix prototype.' },
          { id: 'n-ida', agent: 'ida', tag: 'Copy', text: 'Writes tiers & states.' },
        ]},
        { label: '03 / Gate', nodes: [
          { id: 'n-martin', agent: 'martin', tag: 'Critique', lane: 'review', text: 'Redirects David on spacing.' },
        ]},
        { label: '04 / Fix & Harden', nodes: [
          { id: 'n-david2', agent: 'david', tag: 'Fixed', lane: 'fix', text: 'Applies Martin’s notes.' },
          { id: 'n-jony', agent: 'jony', tag: 'TS', text: 'Hardens to strict TS.' },
        ]},
        { label: '05 / Final Check', nodes: [
          { id: 'n-close', agent: 'lenny', tag: 'Verify', lane: 'ship', text: 'Checks build & journals.' },
        ]},
      ],
      edges: [
        { from: 'n-lenny', to: 'n-david', kind: 'work', wave: 0 },
        { from: 'n-lenny', to: 'n-ida', kind: 'work', wave: 0.4 },
        { from: 'n-david', to: 'n-martin', kind: 'review', wave: 1 },
        { from: 'n-ida', to: 'n-martin', kind: 'review', wave: 1.3 },
        { from: 'n-martin', to: 'n-david', kind: 'loop', wave: 1.8, label: 'Feedback: tighten spacing' },
        { from: 'n-martin', to: 'n-david2', kind: 'work', wave: 2.2 },
        { from: 'n-david2', to: 'n-jony', kind: 'work', wave: 2.6 },
        { from: 'n-jony', to: 'n-close', kind: 'ship', wave: 3.1 },
      ],
      workflow: ['David builds the prototype in parallel with Ida’s copy.', 'Martin redirects David on spacing; David iterates, Jony hardens, Lenny verifies.'],
    },
    {
      tab: 'Full-Stack + Security',
      title: 'Add team billing & invoice exports',
      deliverable: 'Tested API, UI, and tenant-isolated export endpoint.',
      stats: '5 stages · 3 parallel · 1 security loop',
      cols: [
        { label: '01 / Intake', nodes: [{ id: 'n-lenny', agent: 'lenny', tag: 'Plan', text: 'Splits API, UI & copy.' }] },
        { label: '02 / Parallel', nodes: [
          { id: 'n-andreas', agent: 'andreas', tag: 'API', text: 'Invoice API + migration.' },
          { id: 'n-jony', agent: 'jony', tag: 'UI', text: 'Billing table & states.' },
          { id: 'n-ida', agent: 'ida', tag: 'Copy', text: 'Diagnostic error copy.' },
        ]},
        { label: '03 / Dual Gates', nodes: [
          { id: 'n-fredrik', agent: 'fredrik', tag: 'Sec', lane: 'review', text: 'Flags missing tenant guard.' },
          { id: 'n-rebecca', agent: 'rebecca', tag: 'A11y', lane: 'review', text: 'Checks keyboard & contrast.' },
        ]},
        { label: '04 / Patch & Perf', nodes: [
          { id: 'n-andreas2', agent: 'andreas', tag: 'Patched', lane: 'fix', text: 'Adds tenant check + test.' },
          { id: 'n-esi', agent: 'esi', tag: 'Perf', text: 'Verifies latency & bundle.' },
        ]},
        { label: '05 / Final Check', nodes: [
          { id: 'n-close', agent: 'lenny', tag: 'Verify', lane: 'ship', text: 'Checks diffs & logs rule.' },
        ]},
      ],
      edges: [
        { from: 'n-lenny', to: 'n-andreas', kind: 'work', wave: 0 },
        { from: 'n-lenny', to: 'n-jony', kind: 'work', wave: 0.3 },
        { from: 'n-lenny', to: 'n-ida', kind: 'work', wave: 0.6 },
        { from: 'n-andreas', to: 'n-fredrik', kind: 'review', wave: 1.1 },
        { from: 'n-jony', to: 'n-rebecca', kind: 'review', wave: 1.4 },
        { from: 'n-fredrik', to: 'n-andreas', kind: 'loop', wave: 1.9, label: 'IDOR catch -> patch' },
        { from: 'n-fredrik', to: 'n-andreas2', kind: 'work', wave: 2.3 },
        { from: 'n-rebecca', to: 'n-esi', kind: 'work', wave: 2.5 },
        { from: 'n-andreas2', to: 'n-close', kind: 'ship', wave: 3.0 },
        { from: 'n-esi', to: 'n-close', kind: 'ship', wave: 3.2 },
      ],
      workflow: ['Andreas, Jony, and Ida ship backend, UI, and copy simultaneously.', 'Fredrik catches a tenant gap; Andreas patches while Rebecca checks a11y, then Lenny verifies.'],
    },
    {
      tab: 'Security Hardening',
      title: 'Harden desktop OAuth & token storage',
      deliverable: 'Threat model, locked IPC allowlist, zero high findings.',
      stats: '5 stages · dual threat audit',
      cols: [
        { label: '01 / Intake', nodes: [{ id: 'n-lenny', agent: 'lenny', tag: 'Scope', text: 'Threat model before code.' }] },
        { label: '02 / Threat Audit', nodes: [
          { id: 'n-fredrik', agent: 'fredrik', tag: 'Auth', lane: 'review', text: 'Maps OAuth abuse cases.' },
          { id: 'n-esi', agent: 'esi', tag: 'IPC', lane: 'review', text: 'Audits Tauri IPC & CSP.' },
        ]},
        { label: '03 / Patch', nodes: [
          { id: 'n-andreas', agent: 'andreas', tag: 'Tokens', lane: 'fix', text: 'Rotates tokens + cookies.' },
          { id: 'n-esi2', agent: 'esi', tag: 'Lock', lane: 'fix', text: 'Locks capability allowlist.' },
        ]},
        { label: '04 / Re-Audit', nodes: [
          { id: 'n-fredrik2', agent: 'fredrik', tag: 'Pass', lane: 'review', text: '0 critical/high on diff.' },
        ]},
        { label: '05 / Final Check', nodes: [
          { id: 'n-close', agent: 'lenny', tag: 'Ledger', lane: 'ship', text: 'Updates system.md ledger.' },
        ]},
      ],
      edges: [
        { from: 'n-lenny', to: 'n-fredrik', kind: 'review', wave: 0 },
        { from: 'n-lenny', to: 'n-esi', kind: 'review', wave: 0.3 },
        { from: 'n-fredrik', to: 'n-andreas', kind: 'work', wave: 1.0 },
        { from: 'n-esi', to: 'n-esi2', kind: 'work', wave: 1.3 },
        { from: 'n-andreas', to: 'n-fredrik2', kind: 'review', wave: 2.0 },
        { from: 'n-esi2', to: 'n-fredrik2', kind: 'review', wave: 2.3 },
        { from: 'n-fredrik2', to: 'n-close', kind: 'ship', wave: 3.0 },
      ],
      workflow: ['Fredrik and Esi map backend auth and desktop IPC boundaries first.', 'Andreas and Esi apply scoped fixes; Fredrik re-audits before Lenny updates the ledger.'],
    },
    {
      tab: 'Design + Motion',
      title: 'Refresh onboarding with guided motion',
      deliverable: '8-state spec, 60fps canvas motion, reduced-motion fallback.',
      stats: '5 stages · 3 parallel · 1 motion loop',
      cols: [
        { label: '01 / Intake', nodes: [{ id: 'n-lenny', agent: 'lenny', tag: 'Plan', text: 'Aligns spec, motion & copy.' }] },
        { label: '02 / Craft', nodes: [
          { id: 'n-rebecca', agent: 'rebecca', tag: 'Spec', text: '8 states + OKLCH tokens.' },
          { id: 'n-luong', agent: 'luong', tag: 'Motion', text: '60fps spring + fallback.' },
          { id: 'n-ida', agent: 'ida', tag: 'Copy', text: '3-step onboarding copy.' },
        ]},
        { label: '03 / Art Gate', nodes: [
          { id: 'n-martin', agent: 'martin', tag: 'Notes', lane: 'review', text: 'Asks Luong to soften exit.' },
        ]},
        { label: '04 / Tune & Wire', nodes: [
          { id: 'n-luong2', agent: 'luong', tag: 'Tuned', lane: 'fix', text: 'Refines curve -> approved.' },
          { id: 'n-jony', agent: 'jony', tag: 'Build', text: 'Integrates production UI.' },
        ]},
        { label: '05 / Final Check', nodes: [
          { id: 'n-close', agent: 'lenny', tag: 'Verify', lane: 'ship', text: 'Checks evidence & logs.' },
        ]},
      ],
      edges: [
        { from: 'n-lenny', to: 'n-rebecca', kind: 'work', wave: 0 },
        { from: 'n-lenny', to: 'n-luong', kind: 'work', wave: 0.3 },
        { from: 'n-lenny', to: 'n-ida', kind: 'work', wave: 0.6 },
        { from: 'n-rebecca', to: 'n-martin', kind: 'review', wave: 1.1 },
        { from: 'n-luong', to: 'n-martin', kind: 'review', wave: 1.3 },
        { from: 'n-ida', to: 'n-martin', kind: 'review', wave: 1.5 },
        { from: 'n-martin', to: 'n-luong', kind: 'loop', wave: 2.0, label: 'Soften exit curve' },
        { from: 'n-martin', to: 'n-luong2', kind: 'work', wave: 2.4 },
        { from: 'n-luong2', to: 'n-jony', kind: 'work', wave: 2.8 },
        { from: 'n-jony', to: 'n-close', kind: 'ship', wave: 3.3 },
      ],
      workflow: ['Rebecca, Luong, and Ida craft spec, motion, and copy in parallel.', 'Martin loops with Luong on easing, Jony integrates, and Lenny verifies before shipping.'],
    },
    {
      tab: 'Parallel Hotfix',
      title: 'Fix dark-mode flash + slow report query',
      deliverable: 'Zero FOUC, indexed query under 40ms, verified contrast.',
      stats: '5 stages · 2 parallel hotfixes',
      cols: [
        { label: '01 / Triage', nodes: [{ id: 'n-lenny', agent: 'lenny', tag: 'Split', text: 'Splits DB & theme bugs.' }] },
        { label: '02 / Fix', nodes: [
          { id: 'n-andreas', agent: 'andreas', tag: 'Index', text: 'Composite index: 28ms.' },
          { id: 'n-esi', agent: 'esi', tag: 'FOUC', text: 'Inline theme boot script.' },
        ]},
        { label: '03 / Verify', nodes: [
          { id: 'n-fredrik', agent: 'fredrik', tag: 'SQL', lane: 'review', text: 'Checks query safety.' },
          { id: 'n-rebecca', agent: 'rebecca', tag: 'WCAG', lane: 'review', text: 'Checks contrast >= 4.5:1.' },
        ]},
        { label: '04 / Regression', nodes: [
          { id: 'n-jony', agent: 'jony', tag: 'Test', lane: 'fix', text: 'Adds theme & build check.' },
        ]},
        { label: '05 / Final Check', nodes: [
          { id: 'n-close', agent: 'lenny', tag: 'Memory', lane: 'ship', text: 'Saves guardrails & logs.' },
        ]},
      ],
      edges: [
        { from: 'n-lenny', to: 'n-andreas', kind: 'work', wave: 0 },
        { from: 'n-lenny', to: 'n-esi', kind: 'work', wave: 0.3 },
        { from: 'n-andreas', to: 'n-fredrik', kind: 'review', wave: 1.0 },
        { from: 'n-esi', to: 'n-rebecca', kind: 'review', wave: 1.3 },
        { from: 'n-fredrik', to: 'n-jony', kind: 'work', wave: 2.0 },
        { from: 'n-rebecca', to: 'n-jony', kind: 'work', wave: 2.2 },
        { from: 'n-jony', to: 'n-close', kind: 'ship', wave: 2.9 },
      ],
      workflow: ['Andreas fixes the slow SQL query while Esi eliminates the dark-mode flash.', 'Fredrik and Rebecca verify, Jony adds regression checks, and Lenny saves the lesson.'],
    },
  ];
  const beamSvg = $('dispatch-beams');
  const svgNs = 'http://www.w3.org/2000/svg';
  let currentExample = 0;

  function elbowPath(x1, y1, x2, y2, midX) {
    const dy = y2 - y1;
    if (Math.abs(dy) < 3) return `M${x1} ${y1} H${x2}`;
    const r = Math.min(12, Math.abs(dy) / 2, Math.abs(midX - x1) / 2, Math.abs(x2 - midX) / 2);
    const s = dy > 0 ? 1 : -1;
    return `M${x1} ${y1} H${midX - r} Q${midX} ${y1} ${midX} ${y1 + s * r} V${y2 - s * r} Q${midX} ${y2} ${midX + r} ${y2} H${x2}`;
  }

  function renderPipeGraph(stage, svg, edges, stackedQuery) {
    const area = stage.getBoundingClientRect();
    if (!area.width || !area.height) return;
    const stacked = matchMedia(stackedQuery).matches;
    svg.setAttribute('viewBox', `0 0 ${area.width} ${area.height}`);
    svg.replaceChildren();

    const blurId = `pipe-blur-${svg.id || 'g'}`;
    const defs = document.createElementNS(svgNs, 'defs');
    defs.innerHTML = `<filter id="${blurId}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2"/></filter>`;
    svg.append(defs);

    const pt = (id, side) => {
      const el = stage.querySelector(`[data-node-id="${id}"]`);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const x = side === 'left' ? r.left : side === 'right' ? r.right : r.left + r.width / 2;
      const y = side === 'top' ? r.top : side === 'bottom' ? r.bottom : r.top + r.height / 2;
      return [x - area.left, y - area.top];
    };

    const maxBottom = Math.max(
      ...Array.from(stage.querySelectorAll('.flow-node')).map(el => el.getBoundingClientRect().bottom - area.top),
      0,
    );

    const baseGroup = document.createElementNS(svgNs, 'g');
    const pulseGroup = document.createElementNS(svgNs, 'g');
    const labelGroup = document.createElementNS(svgNs, 'g');
    svg.append(baseGroup, pulseGroup, labelGroup);

    edges.forEach((edge, idx) => {
      let d = '';
      let labelPos = null;
      if (edge.kind === 'loop') {
        if (stacked) {
          const a = pt(edge.from, 'right');
          const b = pt(edge.to, 'right');
          if (!a || !b) return;
          const xLoop = Math.min(area.width - 8, Math.max(a[0], b[0]) + 16);
          d = `M${a[0]} ${a[1]} H${xLoop} V${b[1]} H${b[0]}`;
        } else {
          const a = pt(edge.from, 'bottom');
          const b = pt(edge.to, 'bottom');
          if (!a || !b) return;
          const yPipe = maxBottom + 24;
          const r = 12;
          const dir = b[0] < a[0] ? -1 : 1;
          d = `M${a[0]} ${a[1]} V${yPipe - r} Q${a[0]} ${yPipe} ${a[0] + dir * r} ${yPipe} H${b[0] - dir * r} Q${b[0]} ${yPipe} ${b[0]} ${yPipe - r} V${b[1]}`;
          labelPos = [(a[0] + b[0]) / 2, yPipe];
        }
      } else if (stacked) {
        const a = pt(edge.from, 'bottom');
        const b = pt(edge.to, 'top');
        if (!a || !b) return;
        const my = (a[1] + b[1]) / 2;
        d = `M${a[0]} ${a[1]} V${my} H${b[0]} V${b[1]}`;
      } else {
        const aCenter = pt(edge.from, 'center');
        const bCenter = pt(edge.to, 'center');
        if (!aCenter || !bCenter) return;
        if (Math.abs(aCenter[0] - bCenter[0]) < 36) {
          const a = pt(edge.from, 'bottom');
          const b = pt(edge.to, 'top');
          if (!a || !b) return;
          d = `M${a[0]} ${a[1]} V${b[1]}`;
        } else {
          const a = pt(edge.from, 'right');
          const b = pt(edge.to, 'left');
          if (!a || !b) return;
          const gutterW = Math.max(12, b[0] - a[0]);
          const offset = ((idx % 3) - 1) * Math.min(5, gutterW * 0.14);
          const midX = (a[0] + b[0]) / 2 + offset;
          d = elbowPath(a[0], a[1], b[0], b[1], midX);
        }
      }

      const track = document.createElementNS(svgNs, 'path');
      track.setAttribute('d', d);
      track.setAttribute('class', `pipe-track pipe-${edge.kind}`);
      baseGroup.append(track);

      if (edge.label && labelPos) {
        const txt = document.createElementNS(svgNs, 'text');
        txt.setAttribute('x', String(labelPos[0]));
        txt.setAttribute('y', String(labelPos[1] + 3.5));
        txt.setAttribute('text-anchor', 'middle');
        txt.setAttribute('class', 'loop-pill-text');
        txt.textContent = edge.label;
        const w = edge.label.length * 6.2 + 16;
        const bg = document.createElementNS(svgNs, 'rect');
        bg.setAttribute('x', String(labelPos[0] - w / 2));
        bg.setAttribute('y', String(labelPos[1] - 9));
        bg.setAttribute('width', String(w));
        bg.setAttribute('height', '18');
        bg.setAttribute('class', 'loop-pill-bg');
        labelGroup.append(bg, txt);
      }

      if (!reduce.matches) {
        const delay = -(edge.wave * 0.65);
        const g = document.createElementNS(svgNs, 'g');
        const glow = document.createElementNS(svgNs, 'path');
        glow.setAttribute('d', d);
        glow.setAttribute('pathLength', '100');
        glow.setAttribute('filter', `url(#${blurId})`);
        glow.setAttribute('class', `pipe-glow pipe-${edge.kind}`);
        glow.style.animationDelay = `${delay}s`;

        const core = document.createElementNS(svgNs, 'path');
        core.setAttribute('d', d);
        core.setAttribute('pathLength', '100');
        core.setAttribute('class', `pipe-core pipe-${edge.kind}`);
        core.style.animationDelay = `${delay}s`;

        const spark = document.createElementNS(svgNs, 'path');
        spark.setAttribute('d', d);
        spark.setAttribute('pathLength', '100');
        spark.setAttribute('class', 'pipe-spark');
        spark.style.animationDelay = `${delay}s`;

        g.append(glow, core, spark);
        pulseGroup.append(g);
      }
    });
  }

  function drawBeams() {
    renderPipeGraph($('dispatch-stage'), beamSvg, examples[currentExample].edges, '(max-width: 64rem)');
  }

  function controls(container, labels, select) {
    const buttons = labels.map((label, index) => {
      const button = document.createElement('button'); button.type = 'button'; button.textContent = label;
      button.setAttribute('aria-pressed', String(index === 0));
      button.addEventListener('click', () => {
        buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
        select(index);
      });
      return button;
    });
    container.append(...buttons); container.hidden = false;
  }
  function showExample(index) {
    currentExample = index;
    const scenario = examples[index];
    $('brief').textContent = scenario.title;
    $('deliverable').textContent = `Deliverable: ${scenario.deliverable}`;
    $('dispatch-stats').textContent = scenario.stats;

    const colsWrap = $('dispatch-columns');
    colsWrap.replaceChildren(...scenario.cols.map((col, colIdx) => {
      const section = document.createElement('div');
      section.className = 'dispatch-col';
      const head = document.createElement('div');
      head.className = 'dispatch-col-head';
      head.textContent = col.label;
      section.append(head);

      const list = document.createElement('div');
      list.className = 'dispatch-col-nodes';
      col.nodes.forEach(node => {
        const card = document.createElement('article');
        card.className = `flow-node lane-${node.lane || 'work'}`;
        card.dataset.nodeId = node.id;
        const img = new Image(44, 44);
        img.src = `/img/products/swarm0/avatars/${node.agent}.png`;
        img.alt = '';
        img.width = 44;
        img.height = 44;
        const body = document.createElement('div');
        body.className = 'flow-node-body';
        const top = document.createElement('div');
        top.className = 'flow-node-top';
        const nm = document.createElement('strong');
        nm.textContent = agents[node.agent][0];
        const tag = document.createElement('span');
        tag.className = 'flow-node-tag';
        tag.textContent = node.tag;
        top.append(nm, tag);
        const desc = document.createElement('p');
        desc.textContent = node.text;
        body.append(top, desc);
        card.append(img, body);
        list.append(card);
        if (!reduce.matches) {
          card.animate([{ opacity: .35, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], {
            duration: 320, delay: colIdx * 110, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards',
          });
        }
      });
      section.append(list);
      return section;
    }));

    const involved = [...new Set(scenario.cols.flatMap(c => c.nodes.map(n => agents[n.agent][0])))];
    $('dispatch-announcement').textContent = `${scenario.title}. Flow across ${involved.join(', ')}.`;
    requestAnimationFrame(() => drawBeams());
  }
  controls($('scenario-controls'), examples.map(e => e.tab), showExample);
  const replayBtn = $('replay-dispatch');
  if (replayBtn) {
    replayBtn.hidden = false;
    replayBtn.addEventListener('click', () => drawBeams(true));
  }
  showExample(0);
  observeResize($('dispatch-stage'), () => drawBeams(false));
  const rosterProfiles = [
    {
      id: 'esi',
      group: 'security',
      mode: 'share · featured',
      featured: true,
      summary: 'Full-Stack Developer, Sysadmin, Performance & A11y Specialist, Cybersecurity & Desktop (Tauri / Wails3) Engineer.',
      soul: 'Tea-powered perfectionist. Jokes with colleagues, hands out a Lime for great craft, and touches coffee only in emergencies.',
      highlights: [
        ['Core Focus', 'High-performance web & desktop apps (Tauri, Wails3), inline-first UI (no modals or full-screen takeover sidebars), fluid animations, pixel & contrast audits, network security, and SQL injection defense.'],
        ['How Esi Works', 'Always writes a clear plan before touching code. Reviews Jony, David, and cross-layer diffs for performance, WCAG AA/AAA contrast, minimal IPC surfaces, and defensive hardening.'],
      ],
      skills: ['fullstack-security', 'deep-planner', 'becca-a11y', 'code-auditor-sast', 'blue-team', 'dev-lead', 'a11y-debugging', 'antislop-human', 'apple-design', 'react-zen-standards'],
    },
    { id: 'lenny', group: 'orchestrator', mode: 'coordinator', summary: 'Decomposes briefs into disjoint waves, delegates packets, verifies diffs, and journals every close-out. Never writes app code.', soul: 'Calm PM energy. Protects scope and keeps parallel work from colliding.', skills: ['swarm-orchestrator', 'deep-planner', 'workshopper'] },
    { id: 'martin', group: 'design', mode: 'inherit · gate', summary: 'Head of Design. Sets visual direction briefs and holds final sign-off on all design, copy, and motion work.', soul: 'Quiet eye. Redirects early before pixels harden into debt.', skills: ['art-direction', 'antislop', 'antislop-ui'] },
    { id: 'rebecca', group: 'design', mode: 'inherit · gate', summary: 'Senior UX Designer. Writes 8-state component specs, OKLCH color tokens, and numeric WCAG 2.2 AA contrast audits.', soul: 'Measured, thorough, and allergic to gray-on-gray text.', skills: ['ux-design-review', 'antislop-human', 'react-color-system-engine'] },
    { id: 'ida', group: 'design', mode: 'share', summary: 'UX Copywriter. Crafts diagnostic error states (problem, cause, next step), empty states, and crisp microcopy.', soul: 'Zero em-dashes, zero buzzwords, zero robotic filler.', skills: ['ux-copywriting', 'antislop-copywriting'] },
    { id: 'jony', group: 'engineering', mode: 'share', summary: 'Frontend Lead. Hardens prototypes into strict TypeScript, React Zen architecture, keyboard-first UI, and responsive reflow.', soul: 'No any, no shallow wrappers, no unverified UI states.', skills: ['frontend-engineering', 'react-zen-standards', 'typescript-engineering-standards'] },
    { id: 'david', group: 'engineering', mode: 'share', summary: 'Frontend Intern. Turns briefs into runnable UI prototypes fast so the team can test ideas before hardening.', soul: 'Fast hands, honest rough edges, eager for Martin’s critique.', skills: ['frontend-prototyper', 'antislop-layoutmobile'] },
    { id: 'luong', group: 'design', mode: 'share', summary: 'Creative Technologist. Builds 60fps canvas, SVG, and spring motion studies with clean prefers-reduced-motion fallbacks.', soul: 'Physical springs over linear tweens. Leaves the repo spotless.', skills: ['creative-visual', 'apple-design', 'iso-glow'] },
    { id: 'andreas', group: 'engineering', mode: 'share', summary: 'Backend Lead. Designs API contracts, reversible migrations, index-justified queries, and rock-solid server systems.', soul: 'Broad and deep problem solver. Fast, calm, and easy to work with.', skills: ['backend-systems', 'system-architect'] },
    { id: 'fredrik', group: 'security', mode: 'inherit · gate', summary: 'Backend Security Engineer. Threat models APIs, runs OWASP/CWE audits, and digs through logs until root causes fold.', soul: 'Calm under fire with legendary code-review humor.', skills: ['backend-security', 'code-auditor-sast', 'blue-team'] },
  ];

  const crewList = $('crew-list');
  const crewCards = rosterProfiles.map(prof => {
    const [name, specialty] = agents[prof.id];
    const li = document.createElement('li');
    li.className = prof.featured ? 'specialist-card specialist-featured' : 'specialist-card';
    li.dataset.agent = prof.id;
    li.dataset.group = prof.group;

    const top = document.createElement('div');
    top.className = 'specialist-top';
    const size = prof.featured ? 96 : 72;
    const portrait = new Image(size, size);
    portrait.src = `/img/products/swarm0/avatars/${prof.id}.png`;
    portrait.alt = '';
    portrait.loading = 'lazy';

    const meta = document.createElement('div');
    meta.className = 'specialist-meta';
    const titleRow = document.createElement('div');
    titleRow.className = 'specialist-title-row';
    const strong = document.createElement('strong');
    strong.textContent = name;
    const modeTag = document.createElement('span');
    modeTag.className = `specialist-mode mode-${prof.group}`;
    modeTag.textContent = prof.mode;
    titleRow.append(strong, modeTag);

    const roleEl = document.createElement('span');
    roleEl.className = 'specialist-role';
    roleEl.textContent = specialty;
    meta.append(titleRow, roleEl);
    top.append(portrait, meta);

    const summary = document.createElement('p');
    summary.className = 'specialist-summary';
    summary.textContent = prof.summary;

    const soul = document.createElement('p');
    soul.className = 'specialist-soul';
    soul.textContent = `“${prof.soul}”`;

    const chips = document.createElement('div');
    chips.className = 'specialist-skills';
    prof.skills.forEach(sk => {
      const chip = document.createElement('code');
      chip.textContent = sk;
      chips.append(chip);
    });

    if (prof.featured && prof.highlights) {
      const left = document.createElement('div');
      left.className = 'featured-left';
      left.append(top, summary, soul);

      const right = document.createElement('div');
      right.className = 'featured-right';
      prof.highlights.forEach(([heading, body]) => {
        const block = document.createElement('div');
        block.className = 'featured-block';
        const h = document.createElement('h3');
        h.textContent = heading;
        const p = document.createElement('p');
        p.textContent = body;
        block.append(h, p);
        right.append(block);
      });
      const skWrap = document.createElement('div');
      skWrap.className = 'featured-block';
      const sh = document.createElement('h3');
      sh.textContent = 'Loaded Skills';
      skWrap.append(sh, chips);
      right.append(skWrap);

      li.append(left, right);
    } else {
      li.append(top, summary, soul, chips);
    }
    return li;
  });
  crewList.append(...crewCards);

  const filterGroups = [
    ['all', `All (${rosterProfiles.length})`],
    ['orchestrator', 'Orchestrator'],
    ['design', 'Design & Copy'],
    ['engineering', 'Engineering'],
    ['security', 'Security'],
  ];
  if ($('roster-filters')) {
    controls($('roster-filters'), filterGroups.map(g => g[1]), idx => {
      const key = filterGroups[idx][0];
      crewCards.forEach(card => {
        card.hidden = !(key === 'all' || card.dataset.group === key);
      });
    });
  }

  // Architecture Exploded Stack + Glowing Data Pipes
  const archPlate = $('arch-plate');
  const archPipes = $('arch-pipes');
  const archCards = [...document.querySelectorAll('.arch-card')];
  const archModules = [...document.querySelectorAll('#arch-machine .module')];
  let activePart = null;

  function setArchHighlight(part) {
    activePart = part;
    archModules.forEach(m => m.classList.toggle('lit', m.dataset.part === part));
    archCards.forEach(c => c.classList.toggle('lit', c.dataset.part === part));
    if (archPipes) {
      archPipes.querySelectorAll('[data-part]').forEach(el => {
        el.classList.toggle('lit', el.dataset.part === part);
      });
    }
  }

  function drawArchPipes() {
    if (!archPlate || !archPipes) return;
    const area = archPlate.getBoundingClientRect();
    if (!area.width || !area.height) return;
    const stacked = matchMedia('(max-width: 64rem)').matches;
    archPipes.setAttribute('viewBox', `0 0 ${area.width} ${area.height}`);
    archPipes.replaceChildren();
    if (stacked) return;

    const defs = document.createElementNS(svgNs, 'defs');
    defs.innerHTML = '<filter id="arch-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2"/></filter>';
    archPipes.append(defs);

    const baseG = document.createElementNS(svgNs, 'g');
    const pulseG = document.createElementNS(svgNs, 'g');
    archPipes.append(baseG, pulseG);

    archCards.forEach((card, idx) => {
      const part = card.dataset.part;
      const pipeKind = card.dataset.pipe || 'work';
      const mod = document.querySelector(`#arch-machine .module[data-part="${part}"]`);
      if (!mod) return;
      const cb = card.getBoundingClientRect();
      const mb = mod.getBoundingClientRect();
      const isLeft = card.closest('.arch-left') !== null;

      const x1 = (isLeft ? cb.right : cb.left) - area.left;
      const y1 = cb.top + cb.height / 2 - area.top;
      const x2 = (isLeft ? mb.left + 12 : mb.right - 12) - area.left;
      const y2 = mb.top + mb.height * 0.56 - area.top;
      const midX = (x1 + x2) / 2 + (isLeft ? -4 : 4);
      const d = elbowPath(x1, y1, x2, y2, midX);

      const track = document.createElementNS(svgNs, 'path');
      track.setAttribute('d', d);
      track.setAttribute('data-part', part);
      track.setAttribute('class', `pipe-track pipe-${pipeKind}`);
      baseG.append(track);

      if (!reduce.matches) {
        const delay = -(idx * 0.55);
        const g = document.createElementNS(svgNs, 'g');
        g.setAttribute('data-part', part);
        const glow = document.createElementNS(svgNs, 'path');
        glow.setAttribute('d', d);
        glow.setAttribute('pathLength', '100');
        glow.setAttribute('filter', 'url(#arch-blur)');
        glow.setAttribute('class', `pipe-glow pipe-${pipeKind}`);
        glow.style.animationDelay = `${delay}s`;

        const core = document.createElementNS(svgNs, 'path');
        core.setAttribute('d', d);
        core.setAttribute('pathLength', '100');
        core.setAttribute('class', `pipe-core pipe-${pipeKind}`);
        core.style.animationDelay = `${delay}s`;

        const spark = document.createElementNS(svgNs, 'path');
        spark.setAttribute('d', d);
        spark.setAttribute('pathLength', '100');
        spark.setAttribute('class', 'pipe-spark');
        spark.style.animationDelay = `${delay}s`;

        g.append(glow, core, spark);
        pulseG.append(g);
      }
    });
    if (activePart) setArchHighlight(activePart);
  }

  archCards.forEach(card => {
    const part = card.dataset.part;
    card.addEventListener('pointerenter', () => setArchHighlight(part));
    card.addEventListener('pointerleave', () => setArchHighlight(null));
    card.addEventListener('focus', () => setArchHighlight(part));
    card.addEventListener('blur', () => setArchHighlight(null));
  });
  archModules.forEach(mod => {
    const part = mod.dataset.part;
    mod.addEventListener('pointerenter', () => setArchHighlight(part));
    mod.addEventListener('pointerleave', () => setArchHighlight(null));
  });
  if (archPlate) {
    observeResize(archPlate, drawArchPipes);
    requestAnimationFrame(drawArchPipes);
  }

  // Upcoming Specx Workflow Modes (02 / Workflows)
  const workflowModes = [
    {
      tab: 'Mode A · Full-Stack',
      badge: 'Mode A · Coming soon',
      title: 'Full-Stack Engineering',
      summary: 'End-to-end features with scope triage, architecture contracts, parallel build, four quality gates, and bounded retries.',
      outputs: ['Clean Diff', 'Unit & E2E Tests', 'SAST Pass', 'Changelog'],
      cols: [
        { label: '01 / Triage', nodes: [{ id: 'ma-1', agent: 'lenny', tag: 'Workshop', text: 'Clarifies spec & routes Small / Med / Large.' }] },
        { label: '02 / Plan & Design', nodes: [
          { id: 'ma-2', agent: 'rebecca', tag: 'DESIGN.md', text: 'Tokens & UI states.' },
          { id: 'ma-3', agent: 'andreas', tag: 'Architect', text: 'Schemas, types & ADR.' },
        ]},
        { label: '03 / Build Loop', nodes: [
          { id: 'ma-4', agent: 'jony', tag: 'Frontend', text: 'Accessible UI + keyboard.' },
          { id: 'ma-5', agent: 'andreas', tag: 'Backend', text: 'API, DB & migrations.' },
        ]},
        { label: '04 / 4 Quality Gates', nodes: [
          { id: 'ma-6', agent: 'rebecca', tag: 'FE Gate', lane: 'review', text: 'UI contracts & WCAG.' },
          { id: 'ma-7', agent: 'fredrik', tag: 'SAST', lane: 'review', text: 'Secrets, CVEs & safety.' },
          { id: 'ma-8', agent: 'esi', tag: 'QA Gate', lane: 'review', text: 'Build, lint & perf.' },
        ]},
        { label: '05 / Finalize', nodes: [{ id: 'ma-9', agent: 'lenny', tag: 'Sign-Off', lane: 'ship', text: 'Verifies diff & journals.' }] },
      ],
      edges: [
        { from: 'ma-1', to: 'ma-2', kind: 'work', wave: 0 },
        { from: 'ma-1', to: 'ma-3', kind: 'work', wave: 0.3 },
        { from: 'ma-2', to: 'ma-4', kind: 'work', wave: 0.9 },
        { from: 'ma-3', to: 'ma-5', kind: 'work', wave: 1.1 },
        { from: 'ma-4', to: 'ma-6', kind: 'review', wave: 1.6 },
        { from: 'ma-5', to: 'ma-7', kind: 'review', wave: 1.8 },
        { from: 'ma-4', to: 'ma-8', kind: 'review', wave: 2.0 },
        { from: 'ma-7', to: 'ma-5', kind: 'loop', wave: 2.4, label: 'Retry loop (max 3)' },
        { from: 'ma-6', to: 'ma-9', kind: 'ship', wave: 2.9 },
        { from: 'ma-7', to: 'ma-9', kind: 'ship', wave: 3.1 },
        { from: 'ma-8', to: 'ma-9', kind: 'ship', wave: 3.3 },
      ],
    },
    {
      tab: 'Mode B · Pure Design',
      badge: 'Mode B · Zero Code',
      title: 'Pure Design & Prototyping',
      summary: 'Zero code written. Produces complete UX specs, wireframes, microcopy, and ready-to-import design tokens.',
      outputs: ['DESIGN.md', 'COMPONENT_SPECS.md', 'USER_FLOWS.md', 'TOKENS.json'],
      cols: [
        { label: '01 / Intake', nodes: [{ id: 'mb-1', agent: 'lenny', tag: 'Workshop', text: 'Locks user stories & scope.' }] },
        { label: '02 / Research', nodes: [
          { id: 'mb-2', agent: 'rebecca', tag: 'UX Audit', text: 'Benchmarks flows & friction.' },
          { id: 'mb-3', agent: 'andreas', tag: 'Entities', text: 'Maps routes & data shapes.' },
        ]},
        { label: '03 / Prototype', nodes: [
          { id: 'mb-4', agent: 'david', tag: 'Wireframe', text: 'Interactive screen mockups.' },
          { id: 'mb-5', agent: 'ida', tag: 'Microcopy', text: 'Labels, empty & error copy.' },
        ]},
        { label: '04 / Usability Gate', nodes: [{ id: 'mb-6', agent: 'martin', tag: 'Art Gate', lane: 'review', text: 'Checks hierarchy & sign-off.' }] },
        { label: '05 / Handoff Pack', nodes: [{ id: 'mb-7', agent: 'lenny', tag: 'Package', lane: 'ship', text: 'Bundles DESIGN.md + tokens.' }] },
      ],
      edges: [
        { from: 'mb-1', to: 'mb-2', kind: 'work', wave: 0 },
        { from: 'mb-1', to: 'mb-3', kind: 'work', wave: 0.3 },
        { from: 'mb-2', to: 'mb-4', kind: 'work', wave: 0.9 },
        { from: 'mb-3', to: 'mb-5', kind: 'work', wave: 1.1 },
        { from: 'mb-4', to: 'mb-6', kind: 'review', wave: 1.7 },
        { from: 'mb-5', to: 'mb-6', kind: 'review', wave: 1.9 },
        { from: 'mb-6', to: 'mb-4', kind: 'loop', wave: 2.3, label: 'Refine visual hierarchy' },
        { from: 'mb-6', to: 'mb-7', kind: 'ship', wave: 2.9 },
      ],
    },
    {
      tab: 'Mode E · Security War-Game',
      badge: 'Mode E · Coming soon',
      title: 'Security War-Game & Hardening',
      summary: 'Isolated staging sandbox attack simulation: Red Team PoCs, Blue Team defense, and remediation until every PoC fails.',
      outputs: ['CVE / CWE Audit', 'CVSS Scores', 'Hardened Configs', 'PoC Verification'],
      cols: [
        { label: '01 / Sandbox', nodes: [{ id: 'me-1', agent: 'lenny', tag: 'Bounds', text: 'Locks staging sandbox & seeds.' }] },
        { label: '02 / Surface Map', nodes: [{ id: 'me-2', agent: 'fredrik', tag: 'Red Team', lane: 'review', text: 'Maps routes, auth & inputs.' }] },
        { label: '03 / Exploit & Defend', nodes: [
          { id: 'me-3', agent: 'fredrik', tag: 'Fuzz / PoC', lane: 'review', text: 'SQLi, XSS, SSRF, BOLA PoCs.' },
          { id: 'me-4', agent: 'esi', tag: 'Blue Team', lane: 'fix', text: 'WAF, CSP, lockouts & alerts.' },
        ]},
        { label: '04 / Remediate', nodes: [{ id: 'me-5', agent: 'andreas', tag: 'Patch', lane: 'fix', text: 'Fixes code & auth middleware.' }] },
        { label: '05 / Audit Report', nodes: [{ id: 'me-6', agent: 'lenny', tag: 'Sign-Off', lane: 'ship', text: 'All PoCs blocked; logs report.' }] },
      ],
      edges: [
        { from: 'me-1', to: 'me-2', kind: 'work', wave: 0 },
        { from: 'me-2', to: 'me-3', kind: 'review', wave: 0.7 },
        { from: 'me-3', to: 'me-4', kind: 'work', wave: 1.3 },
        { from: 'me-4', to: 'me-5', kind: 'work', wave: 1.9 },
        { from: 'me-5', to: 'me-3', kind: 'loop', wave: 2.4, label: 'Retest until all PoCs fail' },
        { from: 'me-5', to: 'me-6', kind: 'ship', wave: 3.0 },
      ],
    },
    {
      tab: 'Mode F · R&D Spike',
      badge: 'Mode F · Coming soon',
      title: 'Technical Research & Spike (R&D)',
      summary: 'Test unknown libraries or performance questions in throwaway spikes before committing to an implementation plan.',
      outputs: ['Formal ADR', 'Benchmark Metrics', 'Tradeoff Matrix', 'Sample Snippet'],
      cols: [
        { label: '01 / Hypothesis', nodes: [{ id: 'mf-1', agent: 'lenny', tag: 'Inquiry', text: 'Sets bounds & target metric.' }] },
        { label: '02 / Spike Code', nodes: [{ id: 'mf-2', agent: 'david', tag: 'Spike Dev', text: 'Builds disposable PoC script.' }] },
        { label: '03 / Benchmark', nodes: [{ id: 'mf-3', agent: 'esi', tag: 'Profile', lane: 'fix', text: 'Measures CPU, RAM & p99.' }] },
        { label: '04 / Risk Review', nodes: [{ id: 'mf-4', agent: 'andreas', tag: 'Tradeoffs', lane: 'review', text: 'Checks license & maintenance.' }] },
        { label: '05 / Decision', nodes: [{ id: 'mf-5', agent: 'lenny', tag: 'ADR', lane: 'ship', text: 'Publishes Accept/Discard ADR.' }] },
      ],
      edges: [
        { from: 'mf-1', to: 'mf-2', kind: 'work', wave: 0 },
        { from: 'mf-2', to: 'mf-3', kind: 'work', wave: 0.8 },
        { from: 'mf-3', to: 'mf-4', kind: 'review', wave: 1.6 },
        { from: 'mf-4', to: 'mf-5', kind: 'ship', wave: 2.4 },
      ],
    },
    {
      tab: 'Mode G · Reverse Eng.',
      badge: 'Mode G · Coming soon',
      title: 'Reverse Engineering & Documentation',
      summary: 'Turn undocumented legacy repos, binaries, or closed APIs into typed schemas, client SDKs, and onboarding docs.',
      outputs: ['OpenAPI Spec', 'TypeScript DTOs', 'Typed SDK + Mocks', 'Onboarding Wiki'],
      cols: [
        { label: '01 / Ingest', nodes: [{ id: 'mg-1', agent: 'lenny', tag: 'Trace', text: 'Ingests raw repo or traces.' }] },
        { label: '02 / Inspect', nodes: [{ id: 'mg-2', agent: 'esi', tag: 'Sniffer', text: 'Isolates endpoints & payloads.' }] },
        { label: '03 / Infer Types', nodes: [{ id: 'mg-3', agent: 'andreas', tag: 'Schema', lane: 'fix', text: 'Rebuilds OpenAPI & TS DTOs.' }] },
        { label: '04 / Harness', nodes: [
          { id: 'mg-4', agent: 'jony', tag: 'SDK', text: 'Generates typed client + mocks.' },
          { id: 'mg-5', agent: 'ida', tag: 'Docs', text: 'Writes README & diagrams.' },
        ]},
        { label: '05 / Publish', nodes: [{ id: 'mg-6', agent: 'lenny', tag: 'Onboard', lane: 'ship', text: 'Packages verified wiki.' }] },
      ],
      edges: [
        { from: 'mg-1', to: 'mg-2', kind: 'work', wave: 0 },
        { from: 'mg-2', to: 'mg-3', kind: 'work', wave: 0.8 },
        { from: 'mg-3', to: 'mg-4', kind: 'work', wave: 1.6 },
        { from: 'mg-3', to: 'mg-5', kind: 'work', wave: 1.8 },
        { from: 'mg-4', to: 'mg-6', kind: 'ship', wave: 2.5 },
        { from: 'mg-5', to: 'mg-6', kind: 'ship', wave: 2.7 },
      ],
    },
    {
      tab: 'Security · Threat Model',
      badge: 'Security · 4-Step · 7 Nodes',
      title: '4-Step AI Security & Threat Modeling',
      summary: 'Ingestion & architecture mapping with 3 parallel scanners (IaC, API routes, DB schemas), STRIDE/OWASP threat modeling, PR approval gatekeeper, and continuous SOC 2 / ISO 27001 compliance logging.',
      outputs: ['Threat Model (STRIDE)', 'OWASP / CWE Map', 'PR Approval Gate', 'SOC 2 / ISO 27001 Log'],
      cols: [
        { label: '01 / Mapper', nodes: [{ id: 'ms-1', agent: 'lenny', tag: 'Ingest', text: 'Maps repo, git history & dep graph.' }] },
        { label: '02 / 3 Parallel Scans', nodes: [
          { id: 'ms-2', agent: 'esi', tag: 'IaC / Cloud', text: 'Scans Terraform & container configs.' },
          { id: 'ms-3', agent: 'andreas', tag: 'API Routes', text: 'Maps endpoints, auth & services.' },
          { id: 'ms-4', agent: 'jony', tag: 'DB & Data', text: 'Traces schemas & PII data-flow.' },
        ]},
        { label: '03 / Threat Model', nodes: [
          { id: 'ms-5', agent: 'fredrik', tag: 'STRIDE', lane: 'review', text: 'Models trust boundaries & OWASP.' },
        ]},
        { label: '04 / Approval Gate', nodes: [
          { id: 'ms-6', agent: 'esi', tag: 'Gatekeeper', lane: 'review', text: 'PR policy gate; PO sign-off required.' },
        ]},
        { label: '05 / Compliance', nodes: [
          { id: 'ms-7', agent: 'lenny', tag: 'SOC 2 / ISO', lane: 'ship', text: 'Logs continuous compliance audit.' },
        ]},
      ],
      edges: [
        { from: 'ms-1', to: 'ms-2', kind: 'work', wave: 0 },
        { from: 'ms-1', to: 'ms-3', kind: 'work', wave: 0.25 },
        { from: 'ms-1', to: 'ms-4', kind: 'work', wave: 0.5 },
        { from: 'ms-2', to: 'ms-5', kind: 'review', wave: 1.1 },
        { from: 'ms-3', to: 'ms-5', kind: 'review', wave: 1.3 },
        { from: 'ms-4', to: 'ms-5', kind: 'review', wave: 1.5 },
        { from: 'ms-5', to: 'ms-6', kind: 'review', wave: 2.2 },
        { from: 'ms-6', to: 'ms-7', kind: 'ship', wave: 2.9 },
      ],
    },
    {
      tab: 'DB Tune · Optimizer',
      badge: 'DB_TUNE · Autonomous',
      title: 'Autonomous Database Optimizer',
      summary: 'Real-time telemetry ingestion (pg_stat_statements/metrics), query & config analysis, isolated sandbox benchmarking & lock validation, and safe canary rollout with instant rollback.',
      outputs: ['EXPLAIN ANALYZE', 'Index & Config Diff', 'Sandbox Lock Check', 'Canary + Rollback'],
      cols: [
        { label: '01 / Telemetry', nodes: [{ id: 'md-1', agent: 'esi', tag: 'Monitor', text: 'Scrapes pg_stat_statements & slow logs.' }] },
        { label: '02 / Analyze', nodes: [{ id: 'md-2', agent: 'andreas', tag: 'Optimizer', text: 'Runs EXPLAIN ANALYZE, index & RAM tuning.' }] },
        { label: '03 / Sandbox Gate', nodes: [{ id: 'md-3', agent: 'fredrik', tag: 'Validator', lane: 'review', text: 'Benchmarks locks in sandbox; PO sign-off.' }] },
        { label: '04 / Canary Rollout', nodes: [{ id: 'md-4', agent: 'esi', tag: 'Controller', lane: 'fix', text: 'Applies migration with canary & rollback.' }] },
        { label: '05 / Final Check', nodes: [{ id: 'md-5', agent: 'lenny', tag: 'Verify', lane: 'ship', text: 'Logs latency gain & saves DB guardrail.' }] },
      ],
      edges: [
        { from: 'md-1', to: 'md-2', kind: 'work', wave: 0 },
        { from: 'md-2', to: 'md-3', kind: 'review', wave: 0.9 },
        { from: 'md-3', to: 'md-4', kind: 'work', wave: 1.7 },
        { from: 'md-4', to: 'md-2', kind: 'loop', wave: 2.3, label: 'Health check fail -> instant rollback' },
        { from: 'md-4', to: 'md-5', kind: 'ship', wave: 2.9 },
      ],
    },
  ];

  let currentMode = 0;
  function drawModePipes() {
    const stage = $('mode-stage');
    const svg = $('mode-pipes');
    if (stage && svg) renderPipeGraph(stage, svg, workflowModes[currentMode].edges, '(max-width: 64rem)');
  }

  function showMode(index) {
    currentMode = index;
    const mode = workflowModes[index];
    $('mode-badge').textContent = mode.badge;
    $('mode-title').textContent = mode.title;
    $('mode-summary').textContent = mode.summary;

    const outWrap = $('mode-outputs');
    outWrap.replaceChildren(...mode.outputs.map(o => {
      const s = document.createElement('span');
      s.textContent = o;
      return s;
    }));

    const colsWrap = $('mode-columns');
    colsWrap.replaceChildren(...mode.cols.map((col, colIdx) => {
      const section = document.createElement('div');
      section.className = 'dispatch-col';
      const head = document.createElement('div');
      head.className = 'dispatch-col-head';
      head.textContent = col.label;
      section.append(head);

      const list = document.createElement('div');
      list.className = 'dispatch-col-nodes';
      col.nodes.forEach(node => {
        const card = document.createElement('article');
        card.className = `flow-node lane-${node.lane || 'work'}`;
        card.dataset.nodeId = node.id;
        const img = new Image(32, 32);
        img.src = `/img/products/swarm0/avatars/${node.agent}.png`;
        img.alt = '';
        img.width = 32;
        img.height = 32;
        const body = document.createElement('div');
        body.className = 'flow-node-body';
        const top = document.createElement('div');
        top.className = 'flow-node-top';
        const nm = document.createElement('strong');
        nm.textContent = agents[node.agent][0];
        const tag = document.createElement('span');
        tag.className = 'flow-node-tag';
        tag.textContent = node.tag;
        top.append(nm, tag);
        const desc = document.createElement('p');
        desc.textContent = node.text;
        body.append(top, desc);
        card.append(img, body);
        list.append(card);
        if (!reduce.matches) {
          card.animate([{ opacity: .35, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], {
            duration: 300, delay: colIdx * 90, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards',
          });
        }
      });
      section.append(list);
      return section;
    }));
    requestAnimationFrame(drawModePipes);
  }

  if ($('mode-controls')) {
    controls($('mode-controls'), workflowModes.map(m => m.tab), showMode);
    showMode(0);
    observeResize($('mode-stage'), drawModePipes);
  }

  // 04 / 1:1 & Retro pipeline illustration
  const retroData = {
    cols: [
      { label: '01 / Session Review', nodes: [{ id: 'rt-1', agent: 'lenny', tag: 'Retro', text: 'Reads journal, diffs & bottlenecks.' }] },
      { label: '02 / 1:1 Check-Ins', nodes: [
        { id: 'rt-2', agent: 'david', tag: '1:1', text: 'Notes prototype handoff friction.' },
        { id: 'rt-3', agent: 'andreas', tag: '1:1', text: 'Flags repeat DB migration checks.' },
        { id: 'rt-4', agent: 'rebecca', tag: '1:1', text: 'Shares contrast misses to prevent.' },
      ]},
      { label: '03 / Edit Agent Files', nodes: [
        { id: 'rt-5', agent: 'lenny', tag: 'Update', lane: 'fix', text: 'Edits Instruction.md & system.md.' },
        { id: 'rt-6', agent: 'lenny', tag: 'New Skill', lane: 'review', text: 'Extracts reusable SKILL.md pack.' },
      ]},
      { label: '04 / Smarter Next Run', nodes: [
        { id: 'rt-7', agent: 'esi', tag: 'Ready', lane: 'ship', text: 'Fleet starts next repo with new rules.' },
      ]},
    ],
    edges: [
      { from: 'rt-1', to: 'rt-2', kind: 'work', wave: 0 },
      { from: 'rt-1', to: 'rt-3', kind: 'work', wave: 0.3 },
      { from: 'rt-1', to: 'rt-4', kind: 'work', wave: 0.6 },
      { from: 'rt-2', to: 'rt-5', kind: 'review', wave: 1.2 },
      { from: 'rt-3', to: 'rt-5', kind: 'review', wave: 1.4 },
      { from: 'rt-3', to: 'rt-6', kind: 'work', wave: 1.6 },
      { from: 'rt-4', to: 'rt-6', kind: 'work', wave: 1.8 },
      { from: 'rt-5', to: 'rt-7', kind: 'ship', wave: 2.5 },
      { from: 'rt-6', to: 'rt-7', kind: 'ship', wave: 2.7 },
    ],
  };

  if ($('retro-columns') && $('retro-stage') && $('retro-pipes')) {
    $('retro-columns').replaceChildren(...retroData.cols.map(col => {
      const section = document.createElement('div');
      section.className = 'dispatch-col';
      const head = document.createElement('div');
      head.className = 'dispatch-col-head';
      head.textContent = col.label;
      section.append(head);

      const list = document.createElement('div');
      list.className = 'dispatch-col-nodes';
      col.nodes.forEach(node => {
        const card = document.createElement('article');
        card.className = `flow-node lane-${node.lane || 'work'}`;
        card.dataset.nodeId = node.id;
        const img = new Image(32, 32);
        img.src = `/img/products/swarm0/avatars/${node.agent}.png`;
        img.alt = '';
        img.width = 32;
        img.height = 32;
        const body = document.createElement('div');
        body.className = 'flow-node-body';
        const top = document.createElement('div');
        top.className = 'flow-node-top';
        const nm = document.createElement('strong');
        nm.textContent = agents[node.agent][0];
        const tag = document.createElement('span');
        tag.className = 'flow-node-tag';
        tag.textContent = node.tag;
        top.append(nm, tag);
        const desc = document.createElement('p');
        desc.textContent = node.text;
        body.append(top, desc);
        card.append(img, body);
        list.append(card);
      });
      section.append(list);
      return section;
    }));
    const drawRetro = () => renderPipeGraph($('retro-stage'), $('retro-pipes'), retroData.edges, '(max-width: 56rem)');
    requestAnimationFrame(drawRetro);
    observeResize($('retro-stage'), drawRetro);
  }

  const theme = $('theme');
  if (theme) {
    const sunSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42"/></svg>';
    const moonSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z"/></svg>';
    const themeIcon = () => {
      const dark = document.documentElement.dataset.theme === 'dark' || document.documentElement.classList.contains('dark');
      theme.innerHTML = dark ? sunSvg : moonSvg;
      theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      theme.title = dark ? 'Light mode' : 'Dark mode';
    };
    theme.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('swarm0-theme', next); } catch {}
      themeIcon();
    });
    themeIcon(); theme.hidden = false;
  }

    if (typeof window.__swarm0InitMascots === 'function') {
      window.__swarm0InitMascots();
    }
  }

  window.__swarm0InitExplore = initSwarm0Explore;
  if (!window.__swarm0ExploreBound) {
    window.__swarm0ExploreBound = true;
    document.addEventListener('astro:page-load', () => {
      if (typeof window.__swarm0InitExplore === 'function') window.__swarm0InitExplore();
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSwarm0Explore, { once: true });
  } else {
    initSwarm0Explore();
  }
})();
