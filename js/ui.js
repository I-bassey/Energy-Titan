// ═══════════════════════════════════════════════════════════════
// ENERGY TITAN — UI RENDERER
// All screen types: story, decision, mission, crisis, tycoon, stats
// ═══════════════════════════════════════════════════════════════

const UI = (() => {

  // ── HELPERS ───────────────────────────────────────────────────
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  };
  const $ = id => document.getElementById(id);
  const screen = () => $('game-screen');

  function phaseColor(phase) {
    return GAMEDATA.phases.find(p => p.id === phase)?.color || '#1E4D8C';
  }

  function statBar(key, label, icon, value) {
    const pct = Math.round(value);
    const col = pct >= 70 ? '#2ecc71' : pct >= 40 ? '#f39c12' : '#e74c3c';
    return `
      <div class="stat-row">
        <span class="stat-icon">${icon}</span>
        <span class="stat-label">${label}</span>
        <div class="stat-bar-bg">
          <div class="stat-bar-fill" style="width:${pct}%;background:${col}"></div>
        </div>
        <span class="stat-val">${pct}</span>
      </div>`;
  }

  // ── BOOT SCREEN ───────────────────────────────────────────────
  function renderBoot() {
    $('boot-screen').style.display = 'flex';
    $('game-screen').style.display = 'none';
    $('hud').style.display = 'none';

    const hasSave = GameEngine.load();

    $('btn-new-game').onclick = () => {
      if (hasSave && !confirm('Start a new game? Your current save will be lost.')) return;
      GameEngine.deleteSave();
      renderNameEntry();
    };

    $('btn-continue').style.display = hasSave ? 'flex' : 'none';
    $('btn-continue').onclick = () => {
      GameEngine.load();
      showHUD();
      renderCurrentScene();
    };

    $('btn-how').onclick = renderHowToPlay;
  }

  // ── NAME ENTRY ────────────────────────────────────────────────
  function renderNameEntry() {
    $('boot-screen').style.display = 'none';
    $('game-screen').style.display = 'flex';
    $('hud').style.display = 'none';

    screen().innerHTML = `
      <div class="name-entry-screen">
        <div class="name-logo">⚡</div>
        <h2 class="name-title">Your Name</h2>
        <p class="name-sub">The industry will know this name for fifty years.</p>
        <input id="name-input" class="name-input" placeholder="e.g. Emeka Okonkwo" maxlength="28" />
        <div class="name-gender">
          <button class="gender-btn active" id="gb-m" data-g="male">He / Him</button>
          <button class="gender-btn" id="gb-f" data-g="female">She / Her</button>
        </div>
        <button class="cta-btn" id="btn-to-archetype">Choose Your Path →</button>
      </div>`;

    document.querySelectorAll('.gender-btn').forEach(b => {
      b.onclick = () => {
        document.querySelectorAll('.gender-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        window._gender = b.dataset.g;
      };
    });
    window._gender = 'male';

    $('btn-to-archetype').onclick = () => {
      const name = $('name-input').value.trim() || 'Emeka Okonkwo';
      window._playerName = name;
      renderArchetypeSelect();
    };
  }

  // ── ARCHETYPE SELECT ──────────────────────────────────────────
  function renderArchetypeSelect() {
    screen().innerHTML = `
      <div class="arch-screen">
        <h2 class="arch-title">Who Are You?</h2>
        <p class="arch-sub">Your career DNA. Choose once — it shapes everything.</p>
        <div class="arch-grid" id="arch-grid"></div>
        <button class="cta-btn" id="btn-start" disabled>Begin Your Journey →</button>
      </div>`;

    let selected = null;
    const grid = $('arch-grid');

    GAMEDATA.archetypes.forEach(arch => {
      const card = el('div', 'arch-card');
      card.innerHTML = `
        <div class="arch-icon">${arch.icon}</div>
        <div class="arch-name">${arch.name}</div>
        <div class="arch-desc">${arch.desc}</div>
        <div class="arch-bonuses">
          ${Object.entries(arch.bonuses).map(([k,v]) => `<span class="bonus-tag">+${v} ${k.charAt(0).toUpperCase()+k.slice(1)}</span>`).join('')}
        </div>`;
      card.onclick = () => {
        document.querySelectorAll('.arch-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selected = arch.id;
        $('btn-start').disabled = false;
      };
      grid.appendChild(card);
    });

    $('btn-start').onclick = () => {
      if (!selected) return;
      GameEngine.newGame(window._playerName, selected);
      showHUD();
      renderCurrentScene();
    };
  }

  // ── HUD ───────────────────────────────────────────────────────
  function showHUD() {
    $('boot-screen').style.display = 'none';
    $('game-screen').style.display = 'flex';
    $('hud').style.display = 'flex';
    updateHUD();
  }

  function updateHUD() {
    const s = GameEngine.getState();
    if (!s) return;
    const phase = GAMEDATA.phases.find(p => p.id === s.phase);
    $('hud-name').textContent = s.name;
    $('hud-title').textContent = s.title || 'Graduate Trainee';
    $('hud-phase').textContent = `Phase ${s.phase}`;
    $('hud-rep').textContent = `⭐ ${Math.round(s.stats.reputation.value)}`;
    $('hud-eth').textContent = `⚖️ ${Math.round(s.stats.ethics.value)}`;
    $('hud').style.borderBottomColor = phaseColor(s.phase);
  }

  // ── RENDER CURRENT SCENE ──────────────────────────────────────
  function renderCurrentScene() {
    const scene = GameEngine.getCurrentScene();
    if (!scene) { renderBoot(); return; }
    updateHUD();

    switch(scene.type) {
      case 'story':       renderStoryScene(scene); break;
      case 'archetype':   renderArchetypeSelect(); break;
      case 'decision':    renderDecisionScene(scene); break;
      case 'mission':     renderMissionScene(scene); break;
      case 'crisis':      renderCrisisScene(scene); break;
      case 'tycoon':      renderTycoonScene(scene); break;
      case 'ending_gateway': renderEndingGateway(scene); break;
      default:            renderStoryScene(scene);
    }
  }

  // ── STORY SCENE ───────────────────────────────────────────────
  function renderStoryScene(scene) {
    const col = phaseColor(scene.phase);
    const phase = GAMEDATA.phases.find(p => p.id === scene.phase);
    let narIdx = 0;

    screen().innerHTML = `
      <div class="story-screen" style="--phase-col:${col}">
        <div class="story-header">
          <div class="story-phase-badge" style="background:${col}">${phase?.name || 'Phase ' + scene.phase}</div>
          <div class="story-location">📍 ${scene.location}</div>
        </div>
        <div class="story-title">${scene.title}</div>
        <div class="story-body" id="story-body">
          <p class="story-para active" id="para-0">${scene.narrative[0]}</p>
        </div>
        <div class="story-nav">
          <div class="story-dots" id="story-dots">
            ${scene.narrative.map((_,i) => `<div class="dot ${i===0?'active':''}" id="dot-${i}"></div>`).join('')}
          </div>
          <button class="story-next-btn" id="story-next">
            ${scene.narrative.length > 1 ? 'Continue →' : (scene.choices ? 'Make Your Choice →' : 'Next →')}
          </button>
        </div>
      </div>`;

    // Achievement popups
    const unlocked = GameEngine.checkAchievements();
    if (unlocked.length) showAchievementToast(unlocked[0]);

    $('story-next').onclick = () => {
      narIdx++;
      if (narIdx < scene.narrative.length) {
        $('story-body').innerHTML = `<p class="story-para active">${scene.narrative[narIdx]}</p>`;
        document.querySelectorAll('.dot').forEach((d,i) => d.classList.toggle('active', i===narIdx));
        if (narIdx === scene.narrative.length - 1) {
          $('story-next').textContent = scene.choices ? 'Make Your Choice →' : 'Continue →';
        }
      } else {
        if (scene.nextScene) {
          GameEngine.advanceTo(scene.nextScene);
          renderCurrentScene();
        }
      }
    };
  }

  // ── DECISION SCENE ────────────────────────────────────────────
  function renderDecisionScene(scene) {
    const col = phaseColor(scene.phase);
    const phase = GAMEDATA.phases.find(p => p.id === scene.phase);
    let narPage = 0;

    function buildNarrative() {
      return `
        <div class="dec-narrative" id="dec-nar">
          ${scene.narrative.map((p,i) => `<p class="${i===0?'visible':''}">${p}</p>`).join('')}
        </div>
        <button class="dec-nar-btn" id="dec-show-choices">Show My Choices →</button>`;
    }

    function buildChoices() {
      return scene.choices.map(c => {
        const locked = c.statReq && GameEngine.getStat(c.statReq.stat) < c.statReq.min;
        return `
          <div class="choice-card ${locked ? 'locked' : ''}" data-cid="${c.id}">
            <div class="choice-icon">${c.icon}</div>
            <div class="choice-text">${c.text}</div>
            ${locked ? `<div class="choice-lock">Requires ${c.statReq.stat} ≥ ${c.statReq.min} (yours: ${Math.round(GameEngine.getStat(c.statReq.stat))})</div>` : ''}
            ${c.effects ? `<div class="choice-effects">${Object.entries(c.effects).map(([k,v]) => `<span class="${v>0?'pos':'neg'}">${v>0?'+':''}${v} ${k}</span>`).join('')}</div>` : ''}
          </div>`;
      }).join('');
    }

    screen().innerHTML = `
      <div class="decision-screen" style="--phase-col:${col}">
        <div class="dec-header">
          <div class="dec-phase-badge" style="background:${col}">${phase?.name}</div>
          <div class="dec-location">📍 ${scene.location}</div>
        </div>
        <div class="dec-title">${scene.title}</div>
        <div class="dec-content" id="dec-content">
          ${buildNarrative()}
        </div>
      </div>`;

    function showChoices() {
      $('dec-content').innerHTML = `
        <p class="dec-choose-label">What do you do?</p>
        <div class="choices-list">${buildChoices()}</div>`;

      document.querySelectorAll('.choice-card:not(.locked)').forEach(card => {
        card.onclick = () => {
          const cid = card.dataset.cid;
          const result = GameEngine.makeDecision(scene.id, cid);
          if (!result) return;
          if (result.blocked) {
            showToast(`Stat too low — need ${result.stat} ≥ ${result.min}`);
            return;
          }
          renderOutcome(scene, cid, result);
        };
      });
    }

    // Tap through narrative first
    let narIdx = 0;
    const narParas = screen().querySelectorAll('.dec-narrative p');

    $('dec-show-choices').onclick = () => {
      narIdx++;
      if (narIdx < scene.narrative.length) {
        narParas.forEach((p,i) => p.classList.toggle('visible', i <= narIdx));
        if (narIdx === scene.narrative.length - 1) {
          $('dec-show-choices').textContent = 'Make My Decision →';
        }
      } else {
        showChoices();
      }
    };
  }

  // ── OUTCOME SCREEN ────────────────────────────────────────────
  function renderOutcome(scene, choiceId, result) {
    const choice = scene.choices.find(c => c.id === choiceId);
    const col = phaseColor(scene.phase);

    if (result.isEnding) {
      renderEnding(result.endingId);
      return;
    }

    screen().innerHTML = `
      <div class="outcome-screen" style="--phase-col:${col}">
        <div class="outcome-badge">Decision Made</div>
        <div class="outcome-choice">"${choice.text}"</div>
        <div class="outcome-divider"></div>
        <div class="outcome-text">${result.outcome}</div>
        <div class="outcome-effects">
          ${choice.effects ? Object.entries(choice.effects).map(([k,v]) => {
            const stat = GameEngine.getState()?.stats[k];
            const label = stat ? stat.label : k;
            return `<div class="effect-pill ${v>0?'pos':'neg'}">${v>0?'▲':'▼'} ${label} ${v>0?'+':''}${v}</div>`;
          }).join('') : ''}
        </div>
        <button class="cta-btn" id="btn-outcome-next">Continue →</button>
      </div>`;

    updateHUD();
    $('btn-outcome-next').onclick = () => {
      GameEngine.advanceTo(result.nextScene);
      renderCurrentScene();
    };
  }

  // ── MISSION SCENE ─────────────────────────────────────────────
  function renderMissionScene(scene) {
    const col = phaseColor(scene.phase);
    const s = GameEngine.getState();

    screen().innerHTML = `
      <div class="mission-screen" style="--phase-col:${col}">
        <div class="mission-badge" style="background:${col}">📋 MISSION</div>
        <div class="mission-title">${scene.title}</div>
        <div class="mission-location">📍 ${scene.location}</div>
        <div class="mission-desc">${scene.missionDesc}</div>
        <div class="mission-objective">
          <span class="obj-label">OBJECTIVE</span>
          <span class="obj-text">${scene.objective}</span>
        </div>
        ${scene.statChecks?.map(sc => {
          const stat = s.stats[sc.stat];
          const val = Math.round(stat?.value || 0);
          const met = val >= sc.threshold;
          return `
            <div class="stat-check ${met?'met':'unmet'}">
              <span>${met?'✅':'⚠️'} ${stat?.label} ${val}/${sc.threshold}</span>
              ${met ? `<span class="bonus-note">${sc.bonus}</span>` : '<span class="bonus-note">Bonus missed</span>'}
            </div>`;
        }).join('') || ''}
        <div class="mission-rewards">
          <div class="rew-title">REWARDS</div>
          ${Object.entries(scene.rewards || {}).map(([k,v]) => {
            const stat = s.stats[k];
            return `<div class="rew-pill">+${v} ${stat?.label || k}</div>`;
          }).join('')}
        </div>
        <button class="cta-btn mission-cta" id="btn-attempt">Attempt Mission →</button>
      </div>`;

    $('btn-attempt').onclick = () => renderMissionAttempt(scene);
  }

  function renderMissionAttempt(scene) {
    const col = phaseColor(scene.phase);
    const check = scene.statChecks?.[0];
    const statVal = check ? GameEngine.getStat(check.stat) : 50;
    const threshold = check?.threshold || 40;

    // Animated progress bar game
    screen().innerHTML = `
      <div class="attempt-screen" style="--phase-col:${col}">
        <div class="attempt-title">${scene.title}</div>
        <div class="attempt-subtitle">Work in progress...</div>
        <div class="attempt-bar-wrap">
          <div class="attempt-bar" id="attempt-bar" style="width:0%"></div>
        </div>
        <div class="attempt-pct" id="attempt-pct">0%</div>
        <div class="attempt-tasks" id="attempt-tasks"></div>
        <button class="cta-btn attempt-cta" id="btn-complete-mission" disabled>Complete Mission →</button>
      </div>`;

    const tasks = scene.statChecks || [{ stat: 'technical', threshold: 30 }];
    const taskNames = {
      technical: ['Analysing reservoir data...', 'Running simulation...', 'Validating geological model...'],
      leadership: ['Briefing the team...', 'Resolving team conflict...', 'Motivating field crew...'],
      political: ['Navigating stakeholder meeting...', 'Managing government relations...'],
      financial: ['Reviewing cash flow...', 'Negotiating contract terms...'],
      resilience: ['Pushing through fatigue...', 'Recovering from setback...'],
      network: ['Leveraging industry contacts...', 'Coordinating with partners...'],
      strategy: ['Evaluating strategic options...', 'Stress-testing the plan...'],
    };

    let progress = 0;
    let taskList = [];
    const baseProgress = Math.min(85, Math.round((statVal / 100) * 90));

    const interval = setInterval(() => {
      progress = Math.min(baseProgress + Math.random() * 5, 100);
      $('attempt-bar') && ($('attempt-bar').style.width = progress + '%');
      $('attempt-pct') && ($('attempt-pct').textContent = Math.round(progress) + '%');

      // Show random task messages
      if (Math.random() < 0.3 && taskList.length < 4) {
        const stat = tasks[Math.floor(Math.random() * tasks.length)].stat;
        const msgs = taskNames[stat] || ['Working...'];
        const msg = msgs[Math.floor(Math.random() * msgs.length)];
        taskList.push(msg);
        const tasksEl = $('attempt-tasks');
        if (tasksEl) tasksEl.innerHTML = taskList.map(t => `<div class="task-line">✓ ${t}</div>`).join('');
      }

      if (progress >= baseProgress) {
        clearInterval(interval);
        setTimeout(() => {
          const btn = $('btn-complete-mission');
          if (btn) btn.disabled = false;
        }, 400);
      }
    }, 80);

    $('btn-complete-mission').onclick = () => {
      const success = statVal >= threshold;
      GameEngine.completeMission(scene.id, success);
      updateHUD();
      renderMissionResult(scene, success);
    };
  }

  function renderMissionResult(scene, success) {
    const col = phaseColor(scene.phase);
    const s = GameEngine.getState();

    screen().innerHTML = `
      <div class="result-screen" style="--phase-col:${col}">
        <div class="result-icon">${success ? '🏆' : '⚠️'}</div>
        <div class="result-title">${success ? 'Mission Complete!' : 'Mission Struggled'}</div>
        <div class="result-text">${success ? 'You executed under pressure. The industry is watching.' : 'Results were mixed. Learn from this and push forward.'}</div>
        <div class="result-effects">
          ${Object.entries(success ? scene.rewards || {} : scene.penalty || {}).map(([k,v]) => {
            const stat = s.stats[k];
            return `<div class="effect-pill ${v>0?'pos':'neg'}">${v>0?'▲':'▼'} ${stat?.label || k} ${v>0?'+':''}${v}</div>`;
          }).join('')}
        </div>
        <button class="cta-btn" id="btn-mission-next">Continue →</button>
      </div>`;

    $('btn-mission-next').onclick = () => {
      GameEngine.advanceTo(scene.nextScene);
      renderCurrentScene();
    };
  }

  // ── CRISIS SCENE ─────────────────────────────────────────────
  function renderCrisisScene(scene) {
    const col = phaseColor(scene.phase);
    let taskResults = new Array(scene.crisisTasks.length).fill(null);
    let resolved = 0;

    screen().innerHTML = `
      <div class="crisis-screen" style="--phase-col:${col}">
        <div class="crisis-badge">🚨 CRISIS</div>
        <div class="crisis-title">${scene.title}</div>
        <div class="crisis-location">📍 ${scene.location}</div>
        <div class="crisis-narrative">${scene.narrative}</div>
        <div class="crisis-tasks" id="crisis-tasks">
          ${scene.crisisTasks.map((t,i) => `
            <div class="crisis-task" id="ctask-${i}" data-idx="${i}">
              <div class="ctask-info">
                <span class="ctask-name">${t.task}</span>
                <span class="ctask-pts">+${t.points}pts</span>
              </div>
              <div class="ctask-stat">Requires ${t.stat} ≥ ${t.threshold} (yours: ${Math.round(GameEngine.getStat(t.stat))})</div>
              <button class="ctask-btn" data-idx="${i}">Attempt →</button>
            </div>`).join('')}
        </div>
        <div class="crisis-score-wrap">
          <div class="crisis-score-label">Crisis Score</div>
          <div class="crisis-score" id="crisis-score">0 / 100</div>
        </div>
        <button class="cta-btn" id="btn-resolve-crisis" disabled>Resolve Crisis →</button>
      </div>`;

    document.querySelectorAll('.ctask-btn').forEach(btn => {
      btn.onclick = () => {
        const idx = parseInt(btn.dataset.idx);
        const task = scene.crisisTasks[idx];
        const statVal = GameEngine.getStat(task.stat);
        const success = statVal >= task.threshold;
        taskResults[idx] = success;
        resolved++;

        const card = $('ctask-' + idx);
        card.classList.add(success ? 'done-ok' : 'done-fail');
        card.querySelector('.ctask-btn').textContent = success ? '✅ Handled' : '❌ Struggled';
        card.querySelector('.ctask-btn').disabled = true;

        // Update score
        let earned = 0, total = 0;
        scene.crisisTasks.forEach((t,i) => {
          total += t.points;
          if (taskResults[i] === true || (taskResults[i] === null && GameEngine.getStat(t.stat) >= t.threshold)) earned += t.points;
          else if (taskResults[i] === true) earned += t.points;
        });
        // Recalculate based only on attempted
        let at = 0, atTotal = 0;
        scene.crisisTasks.forEach((t,i) => {
          if (taskResults[i] !== null) { atTotal += t.points; if(taskResults[i]) at += t.points; }
        });

        $('crisis-score').textContent = `${at} / ${atTotal}`;

        if (resolved >= scene.crisisTasks.length) {
          $('btn-resolve-crisis').disabled = false;
        }
      };
    });

    $('btn-resolve-crisis').onclick = () => {
      const result = GameEngine.resolveCrisis(scene.id, taskResults);
      updateHUD();
      renderCrisisResult(scene, result);
    };
  }

  function renderCrisisResult(scene, result) {
    const col = phaseColor(scene.phase);
    screen().innerHTML = `
      <div class="result-screen" style="--phase-col:${col}">
        <div class="result-icon">${result.passed ? '🚒' : '💥'}</div>
        <div class="result-title">${result.passed ? 'Crisis Managed' : 'Crisis Escalated'}</div>
        <div class="crisis-score-final">Score: ${result.score} / 100</div>
        <div class="result-text">${result.passed ? scene.passOutcome : scene.failOutcome}</div>
        <button class="cta-btn" id="btn-crisis-next">Continue →</button>
      </div>`;

    $('btn-crisis-next').onclick = () => {
      GameEngine.advanceTo(scene.nextScene);
      renderCurrentScene();
    };
  }

  // ── TYCOON SCENE ─────────────────────────────────────────────
  function renderTycoonScene(scene) {
    const col = phaseColor(scene.phase);
    const pillars = scene.pillars;
    const allocations = {};
    pillars.forEach(p => allocations[p.id] = 20); // default equal split

    function getTotal() { return Object.values(allocations).reduce((a,b)=>a+b,0); }

    function buildSliders() {
      return pillars.map(p => `
        <div class="pillar-card">
          <div class="pillar-header">
            <span class="pillar-icon">${p.icon}</span>
            <span class="pillar-name">${p.name}</span>
          </div>
          <div class="pillar-desc">${p.desc}</div>
          <div class="pillar-meta">
            <span class="risk-badge">Risk: ${p.riskLevel}</span>
            <span class="ret-badge">Return: ${p.returnLevel}</span>
          </div>
          <div class="pillar-slider-row">
            <input type="range" class="pillar-slider" id="sl-${p.id}" min="5" max="60" value="20" step="5" data-pid="${p.id}" />
            <span class="pillar-pct" id="pct-${p.id}">20%</span>
          </div>
        </div>`).join('');
    }

    screen().innerHTML = `
      <div class="tycoon-screen" style="--phase-col:${col}">
        <div class="tycoon-badge" style="background:${col}">🏭 EMPIRE BUILDER</div>
        <div class="tycoon-title">${scene.title}</div>
        <div class="tycoon-sub">${scene.narrative[0]}</div>
        <div class="tycoon-budget">
          <span>Capital to Allocate:</span>
          <span class="budget-num" id="budget-remaining">100%</span>
        </div>
        <div class="pillars-list">${buildSliders()}</div>
        <div class="tycoon-warning" id="tycoon-warning" style="display:none">⚠️ Total must equal 100%</div>
        <button class="cta-btn tycoon-cta" id="btn-allocate">Commit Capital →</button>
      </div>`;

    document.querySelectorAll('.pillar-slider').forEach(sl => {
      sl.oninput = () => {
        const pid = sl.dataset.pid;
        allocations[pid] = parseInt(sl.value);
        $('pct-' + pid).textContent = sl.value + '%';
        const total = getTotal();
        $('budget-remaining').textContent = total + '%';
        $('budget-remaining').style.color = Math.abs(total - 100) <= 5 ? '#2ecc71' : '#e74c3c';
        $('tycoon-warning').style.display = Math.abs(total - 100) > 5 ? 'block' : 'none';
        $('btn-allocate').disabled = Math.abs(total - 100) > 5;
      };
    });

    $('btn-allocate').onclick = () => {
      const total = getTotal();
      if (Math.abs(total - 100) > 5) { showToast('Total allocation must be 100%'); return; }
      // Normalize to 100
      const factor = 100 / total;
      Object.keys(allocations).forEach(k => allocations[k] = Math.round(allocations[k] * factor));
      GameEngine.allocateCapital(allocations);
      updateHUD();
      renderTycoonResult(scene, allocations);
    };
  }

  function renderTycoonResult(scene, allocations) {
    const col = phaseColor(scene.phase);
    const pillars = scene.pillars;

    screen().innerHTML = `
      <div class="result-screen" style="--phase-col:${col}">
        <div class="result-icon">🏛️</div>
        <div class="result-title">Empire Strategy Set</div>
        <div class="tycoon-summary">
          ${pillars.map(p => `
            <div class="tycoon-summary-row">
              <span>${p.icon} ${p.name}</span>
              <div class="tycoon-bar-bg">
                <div class="tycoon-bar-fill" style="width:${allocations[p.id]}%;background:${col}"></div>
              </div>
              <span class="tycoon-bar-pct">${allocations[p.id]}%</span>
            </div>`).join('')}
        </div>
        <div class="result-text">Your capital allocation shapes OEG's resilience. Unbalanced empires are vulnerable. Balanced ones endure.</div>
        <button class="cta-btn" id="btn-tycoon-next">Build the Empire →</button>
      </div>`;

    $('btn-tycoon-next').onclick = () => {
      GameEngine.advanceTo(scene.nextScene);
      renderCurrentScene();
    };
  }

  // ── ENDING GATEWAY ────────────────────────────────────────────
  function renderEndingGateway(scene) {
    const col = phaseColor(scene.phase);
    let narIdx = 0;

    screen().innerHTML = `
      <div class="story-screen ending-gateway" style="--phase-col:${col}">
        <div class="ending-eyebrow">THE RECKONING</div>
        <div class="story-title">${scene.title}</div>
        <div class="story-body" id="nar-body">
          <p class="story-para active">${scene.narrative[0]}</p>
        </div>
        <div class="story-nav">
          <div class="story-dots" id="story-dots">
            ${scene.narrative.map((_,i) => `<div class="dot ${i===0?'active':''}" id="dot-${i}"></div>`).join('')}
          </div>
          <button class="story-next-btn" id="story-next">Continue →</button>
        </div>
      </div>`;

    $('story-next').onclick = () => {
      narIdx++;
      if (narIdx < scene.narrative.length) {
        $('nar-body').innerHTML = `<p class="story-para active">${scene.narrative[narIdx]}</p>`;
        document.querySelectorAll('.dot').forEach((d,i) => d.classList.toggle('active', i === narIdx));
      } else {
        const endingKey = GameEngine.calculateEnding();
        renderEnding(null, endingKey);
      }
    };
  }

  // ── ENDING SCREEN ─────────────────────────────────────────────
  function renderEnding(endingNum, endingKey) {
    const endingMap = {
      12: 'forgotten', 4: 'bankrupt', 5: 'hostile_takeover', 6: 'exile', 9: 'scandal'
    };
    const key = endingKey || endingMap[endingNum] || 'industry_legend';
    const ending = GAMEDATA.endings[key];
    const s = GameEngine.getState();

    $('hud').style.display = 'none';
    screen().innerHTML = `
      <div class="ending-screen" style="--ending-col:${ending.color}">
        <div class="ending-stars">
          ${'★'.repeat(Math.min(5, Math.max(1, Math.round(s.stats.reputation.value / 20))))}
          ${'☆'.repeat(5 - Math.min(5, Math.max(1, Math.round(s.stats.reputation.value / 20))))}
        </div>
        <div class="ending-number">ENDING ${ending.id} OF 12</div>
        <div class="ending-icon">${ending.icon}</div>
        <div class="ending-title" style="color:${ending.color}">${ending.title}</div>
        <div class="ending-desc">${ending.desc}</div>
        <div class="ending-stats">
          <div class="es-row"><span>Final Reputation</span><span>${Math.round(s.stats.reputation.value)}</span></div>
          <div class="es-row"><span>Ethics</span><span>${Math.round(s.stats.ethics.value)}</span></div>
          <div class="es-row"><span>Leadership</span><span>${Math.round(s.stats.leadership.value)}</span></div>
          <div class="es-row"><span>Strategic Vision</span><span>${Math.round(s.stats.strategy.value)}</span></div>
        </div>
        <div class="ending-legacy">${getEndingLegacy(key, s)}</div>
        <div class="ending-actions">
          <button class="cta-btn" id="btn-play-again">Play Again</button>
          <button class="cta-btn outline" id="btn-view-stats">View All Stats</button>
        </div>
      </div>`;

    $('btn-play-again').onclick = () => { GameEngine.deleteSave(); renderBoot(); };
    $('btn-view-stats').onclick = () => renderStatsScreen(true);
  }

  function getEndingLegacy(key, s) {
    const lines = {
      global_titan: `"${s.name} did not merely build a company. ${s.name} built an era." — Bloomberg Africa`,
      admired_ceo: `"In a continent hungry for indigenous champions, ${s.name} showed what was possible." — African Business Magazine`,
      industry_legend: `"Some careers leave traces. Yours left infrastructure." — Prof. Sunday Adeyemi's final letter`,
      bankrupt: `"The only thing they couldn't take was the knowledge of what was right." — Personal journal`,
      sustainable_pioneer: `"The planet does not forget the people who chose it." — UN Energy Access Report, 2068`,
      dynasty: `"The greatest inheritance is not the wells. It is the judgment." — Your child's commencement speech`,
      national_hero: `"Nigeria's energy sovereignty has a name." — Presidential Citation`,
      philanthropist: `"${Math.round(s.stats.financial.value * 40000).toLocaleString()} homes electrified. That is a legacy no market can price." — Okonkwo Foundation`,
      scandal: `"Power without ethics is just borrowed time." — A lesson learned the hardest way`,
      hostile_takeover: `"The assets were taken. The story wasn't." — Industry Observer`,
      exile: `"Truth eventually surfaces. Like oil." — From exile, four years later`,
      forgotten: `"A good career, fully lived." — Retirement announcement, buried on page 14`,
    };
    return lines[key] || '';
  }

  // ── STATS SCREEN ──────────────────────────────────────────────
  function renderStatsScreen(isEnding = false) {
    const s = GameEngine.getState();
    if (!s) return;

    const prev = screen().innerHTML;
    $('hud').style.display = 'none';
    screen().innerHTML = `
      <div class="stats-screen">
        <div class="stats-header">
          <button class="back-btn" id="btn-stats-back">${isEnding ? '← Back' : '← Game'}</button>
          <div class="stats-title">Your Profile</div>
        </div>
        <div class="stats-name">${s.name}</div>
        <div class="stats-title-sub">${s.title}</div>
        <div class="stats-phase">Phase ${s.phase} — ${GAMEDATA.phases.find(p=>p.id===s.phase)?.name}</div>
        <div class="stats-bars">
          ${Object.entries(s.stats).map(([k, stat]) => statBar(k, stat.label, stat.icon, stat.value)).join('')}
        </div>
        <div class="achievements-section">
          <div class="ach-title">Achievements</div>
          <div class="ach-grid">
            ${GAMEDATA.achievements.map(a => {
              const earned = s.achievements?.includes(a.id);
              return `<div class="ach-card ${earned?'earned':'locked'}">
                <div class="ach-icon">${earned ? a.icon : '🔒'}</div>
                <div class="ach-name">${earned ? a.title : '???'}</div>
                <div class="ach-desc">${earned ? a.desc : 'Not yet unlocked'}</div>
              </div>`;
            }).join('')}
          </div>
        </div>
      </div>`;

    $('btn-stats-back').onclick = () => {
      if (isEnding) { renderBoot(); }
      else { showHUD(); renderCurrentScene(); }
    };
  }

  // ── HOW TO PLAY ───────────────────────────────────────────────
  function renderHowToPlay() {
    $('boot-screen').style.display = 'none';
    $('game-screen').style.display = 'flex';
    $('hud').style.display = 'none';

    screen().innerHTML = `
      <div class="howto-screen">
        <button class="back-btn" id="btn-howto-back">← Back</button>
        <h2 class="howto-title">How to Play</h2>
        <div class="howto-sections">
          <div class="howto-block">
            <div class="howto-icon">📖</div>
            <div class="howto-head">Story Scenes</div>
            <div class="howto-text">Tap "Continue" to advance through the narrative. Every scene moves your career forward.</div>
          </div>
          <div class="howto-block">
            <div class="howto-icon">⚖️</div>
            <div class="howto-head">Decisions</div>
            <div class="howto-text">Choose wisely. Every decision modifies your 12 stats. Some choices are locked until your stats are high enough.</div>
          </div>
          <div class="howto-block">
            <div class="howto-icon">📋</div>
            <div class="howto-head">Missions</div>
            <div class="howto-text">Attempt missions to earn stat rewards. Higher relevant stats = better outcomes.</div>
          </div>
          <div class="howto-block">
            <div class="howto-icon">🚨</div>
            <div class="howto-head">Crisis Scenes</div>
            <div class="howto-text">Manage multiple tasks simultaneously under pressure. Score 65+ to pass.</div>
          </div>
          <div class="howto-block">
            <div class="howto-icon">🏭</div>
            <div class="howto-head">Empire Builder</div>
            <div class="howto-text">In Phase 7, allocate capital across 5 business pillars. Balance is strength.</div>
          </div>
          <div class="howto-block">
            <div class="howto-icon">🎯</div>
            <div class="howto-head">12 Endings</div>
            <div class="howto-text">Your decisions across 8 phases determine which of 12 endings you receive. Ethics, reputation, and strategy all matter.</div>
          </div>
        </div>
        <button class="cta-btn" id="btn-howto-play">Start Playing →</button>
      </div>`;

    $('btn-howto-back').onclick = renderBoot;
    $('btn-howto-play').onclick = () => {
      const hasSave = GameEngine.load();
      if (hasSave) { showHUD(); renderCurrentScene(); }
      else renderNameEntry();
    };
  }

  // ── TOAST / NOTIFICATIONS ─────────────────────────────────────
  function showToast(msg) {
    const t = el('div', 'toast', msg);
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('show'), 50);
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 2800);
  }

  function showAchievementToast(achId) {
    const ach = GAMEDATA.achievements.find(a => a.id === achId);
    if (!ach) return;
    const t = el('div', 'ach-toast', `<span class="ach-toast-icon">${ach.icon}</span><div><b>Achievement Unlocked!</b><br>${ach.title}</div>`);
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('show'), 50);
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 3500);
  }

  // ── NAV BUTTONS ───────────────────────────────────────────────
  function bindNavButtons() {
    $('nav-stats').onclick = () => { if (GameEngine.getState()) renderStatsScreen(); };
    $('nav-map').onclick   = () => { if (GameEngine.getState()) renderPhaseMap(); };
    $('nav-menu').onclick  = () => renderGameMenu();
  }

  function renderPhaseMap() {
    const s = GameEngine.getState();
    $('hud').style.display = 'none';
    screen().innerHTML = `
      <div class="phasemap-screen">
        <button class="back-btn" id="btn-map-back">← Back</button>
        <div class="phasemap-title">Career Timeline</div>
        <div class="phasemap-list">
          ${GAMEDATA.phases.map(p => {
            const done = p.id < s.phase;
            const current = p.id === s.phase;
            return `
              <div class="phase-item ${done?'done':''} ${current?'current':''}">
                <div class="phase-dot" style="background:${current||done?p.color:'#555'}"></div>
                <div class="phase-info">
                  <div class="phase-item-name">${p.name}</div>
                  <div class="phase-item-meta">${p.years} · ${p.age} · ${p.location}</div>
                </div>
                <div class="phase-status">${done?'✅':current?'▶':'🔒'}</div>
              </div>`;
          }).join('')}
        </div>
      </div>`;

    $('btn-map-back').onclick = () => { showHUD(); renderCurrentScene(); };
  }

  function renderGameMenu() {
    const overlay = el('div', 'menu-overlay');
    overlay.innerHTML = `
      <div class="menu-panel">
        <div class="menu-title">Menu</div>
        <button class="menu-btn" id="mnu-resume">▶ Resume</button>
        <button class="menu-btn" id="mnu-stats">📊 View Stats</button>
        <button class="menu-btn" id="mnu-map">🗺️ Phase Map</button>
        <button class="menu-btn danger" id="mnu-new">🔄 New Game</button>
      </div>`;
    document.body.appendChild(overlay);

    overlay.querySelector('#mnu-resume').onclick = () => { overlay.remove(); };
    overlay.querySelector('#mnu-stats').onclick  = () => { overlay.remove(); renderStatsScreen(); };
    overlay.querySelector('#mnu-map').onclick    = () => { overlay.remove(); renderPhaseMap(); };
    overlay.querySelector('#mnu-new').onclick    = () => {
      if (confirm('Start a new game? Progress will be lost.')) {
        overlay.remove(); GameEngine.deleteSave(); renderBoot();
      }
    };
    overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
  }

  return { renderBoot, renderCurrentScene, showHUD, updateHUD, bindNavButtons, showToast };
})();
