// ═══════════════════════════════════════════════════════════════
// ENERGY TITAN — GAME ENGINE
// ═══════════════════════════════════════════════════════════════

const GameEngine = (() => {

  const SAVE_KEY = 'energytitan_v1';
  let state = null;

  // ── SAVE / LOAD ───────────────────────────────────────────────
  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch(e) {}
  }

  function load() {
    try {
      const d = localStorage.getItem(SAVE_KEY);
      if (d) { state = JSON.parse(d); return true; }
    } catch(e) {}
    return false;
  }

  function newGame(name, archetype) {
    state = JSON.parse(JSON.stringify(GAMEDATA.initialState));
    state.name = name || "Emeka Okonkwo";
    state.archetype = archetype;
    // Apply archetype bonuses
    const arch = GAMEDATA.archetypes.find(a => a.id === archetype);
    if (arch) {
      Object.entries(arch.bonuses).forEach(([k,v]) => { if(state.stats[k]) state.stats[k].value = Math.min(100, state.stats[k].value + v); });
      Object.entries(arch.maluses).forEach(([k,v]) => { if(state.stats[k]) state.stats[k].value = Math.max(1, state.stats[k].value + v); });
    }
    state.currentScene = 'intro';
    save();
  }

  function deleteSave() {
    try { localStorage.removeItem(SAVE_KEY); } catch(e) {}
    state = null;
  }

  // ── STATE ACCESSORS ───────────────────────────────────────────
  function getState() { return state; }

  function getStat(key) { return state?.stats[key]?.value || 0; }

  function modStat(key, delta) {
    if (!state?.stats[key]) return;
    state.stats[key].value = Math.max(0, Math.min(100, state.stats[key].value + delta));
  }

  function getScene(id) { return GAMEDATA.scenes.find(s => s.id === id) || null; }

  function getCurrentScene() { return getScene(state?.currentScene); }

  function advanceTo(sceneId) {
    if (!state) return;
    state.currentScene = sceneId;
    // Update phase/year/age from scene
    const scene = getScene(sceneId);
    if (scene && scene.phase !== state.phase) {
      state.phase = scene.phase;
    }
    save();
  }

  // ── DECISION PROCESSING ───────────────────────────────────────
  function makeDecision(sceneId, choiceId) {
    const scene = getScene(sceneId);
    if (!scene) return null;
    const choice = scene.choices?.find(c => c.id === choiceId);
    if (!choice) return null;

    // Check stat requirement
    if (choice.statReq) {
      if (getStat(choice.statReq.stat) < choice.statReq.min) {
        return { blocked: true, stat: choice.statReq.stat, min: choice.statReq.min };
      }
    }

    // Apply effects
    if (choice.effects) {
      Object.entries(choice.effects).forEach(([k, v]) => {
        if (state.stats[k]) {
          modStat(k, v);
        } else if (k === 'netWorth') {
          state.netWorth = Math.max(0, (state.netWorth || 0) + v * 1000000);
        }
      });
    }

    // Reputation
    if (choice.reputationDelta) modStat('reputation', choice.reputationDelta);

    // Record decision
    state.decisions[sceneId] = choiceId;

    // Long term effects
    if (choice.longTermEffect) state[choice.longTermEffect] = true;

    // Record completed
    if (!state.completedMissions) state.completedMissions = [];
    state.completedMissions.push(sceneId);

    save();
    return { success: true, outcome: choice.outcome, nextScene: choice.nextScene, isEnding: choice.isEnding, endingId: choice.endingId };
  }

  // ── MISSION PROCESSING ────────────────────────────────────────
  function completeMission(sceneId, success) {
    const scene = getScene(sceneId);
    if (!scene) return;
    if (success && scene.rewards) {
      Object.entries(scene.rewards).forEach(([k, v]) => modStat(k, v));
    } else if (!success && scene.penalty) {
      Object.entries(scene.penalty).forEach(([k, v]) => modStat(k, v));
    }
    state.completedMissions = state.completedMissions || [];
    state.completedMissions.push(sceneId);
    save();
  }

  // ── CRISIS PROCESSING ─────────────────────────────────────────
  function resolveCrisis(sceneId, taskResults) {
    const scene = getScene(sceneId);
    if (!scene || !scene.crisisTasks) return { score: 0, passed: false };
    let total = 0, earned = 0;
    scene.crisisTasks.forEach((task, i) => {
      total += task.points;
      const statVal = getStat(task.stat);
      const result = taskResults[i]; // true/false
      if (result || statVal >= task.threshold) earned += task.points;
    });
    const score = Math.round((earned / total) * 100);
    const passed = score >= (scene.passMark || 60);
    if (passed) {
      modStat('reputation', 15);
      modStat('resilience', 5);
    } else {
      modStat('reputation', -10);
    }
    state.completedMissions = state.completedMissions || [];
    state.completedMissions.push(sceneId);
    save();
    return { score, passed };
  }

  // ── TYCOON PROCESSING ─────────────────────────────────────────
  function allocateCapital(allocations) {
    // allocations: { ep: 30, services: 20, midstream: 20, downstream: 15, power: 15 }
    const total = Object.values(allocations).reduce((a,b) => a+b, 0);
    if (Math.abs(total - 100) > 1) return false;

    state.pillarAllocations = allocations;
    // Power investment boosts innovation; E&P boosts financial; balanced boosts strategy
    if (allocations.power >= 20) modStat('innovation', 10);
    if (allocations.ep >= 35) modStat('financial', 8);
    const variance = Math.max(...Object.values(allocations)) - Math.min(...Object.values(allocations));
    if (variance < 20) modStat('strategy', 8); // balanced allocation bonus
    save();
    return true;
  }

  // ── ENDING CALCULATION ────────────────────────────────────────
  function calculateEnding() {
    if (!state) return 'forgotten';
    const s = state.stats;
    const d = state.decisions;

    // Forced endings
    if (d['the_choice'] === 'A') return 'forgotten';
    if (d['abaka_final'] === 'B' && s.ethics.value < 30) return 'scandal';
    if (s.reputation.value < 20 && s.financial.value < 20) return 'bankrupt';

    let score = {
      global_titan:        0,
      admired_ceo:         0,
      industry_legend:     0,
      bankrupt:            0,
      hostile_takeover:    0,
      exile:               0,
      sustainable_pioneer: 0,
      dynasty:             0,
      scandal:             0,
      philanthropist:      0,
      national_hero:       0,
    };

    // Ethics track
    if (s.ethics.value >= 70) { score.admired_ceo += 20; score.national_hero += 15; score.philanthropist += 15; }
    if (s.ethics.value < 40)  { score.scandal += 30; score.exile += 20; }

    // Financial + strategy
    if (s.financial.value >= 70 && s.strategy.value >= 70) { score.global_titan += 30; score.philanthropist += 20; }

    // Innovation
    if (s.innovation.value >= 65) { score.sustainable_pioneer += 30; score.global_titan += 10; }
    if (state.pillarAllocations?.power >= 25) score.sustainable_pioneer += 20;

    // Reputation
    if (s.reputation.value >= 75) { score.admired_ceo += 25; score.national_hero += 20; score.industry_legend += 20; }
    if (s.reputation.value < 30) { score.hostile_takeover += 20; score.bankrupt += 15; }

    // Succession
    if (state.longTermEffect_successor === 'successor_daughter' || state.successor_daughter) { score.dynasty += 30; score.admired_ceo += 10; }

    // Abaka decisions
    if (state.abaka_refused) { score.national_hero += 20; score.admired_ceo += 15; }
    if (state.abaka_engaged) { score.exile += 10; }
    if (d['abaka_final'] === 'A') { score.national_hero += 15; }

    // Nkechi merger
    if (d['nkechi_alliance'] === 'A') { score.global_titan += 20; score.industry_legend += 15; }

    // Network/family
    if (s.family.value >= 60) { score.dynasty += 15; score.philanthropist += 10; }
    if (s.network.value >= 70) { score.global_titan += 10; score.admired_ceo += 10; }

    // Find winner
    const best = Object.entries(score).sort((a,b) => b[1] - a[1])[0];
    return best[0];
  }

  // ── ACHIEVEMENT CHECK ─────────────────────────────────────────
  function checkAchievements() {
    const unlocked = [];
    if (!state) return unlocked;
    const prev = state.achievements || [];

    GAMEDATA.achievements.forEach(ach => {
      if (prev.includes(ach.id)) return;
      let earned = false;
      switch(ach.condition) {
        case 'never_compromised':
          earned = state.decisions['agbamu_decision'] !== 'A' && state.decisions['abaka_meeting'] !== 'B' && state.decisions['abaka_final'] !== 'B';
          break;
        case 'reputation_rebuilt':
          earned = state.reputationWasLow && getStat('reputation') >= 65;
          break;
        case 'leadership_70_mentoring':
          earned = getStat('leadership') >= 70;
          break;
        case 'all_pillars_profitable':
          earned = state.pillarAllocations && Object.values(state.pillarAllocations).every(v => v >= 10);
          break;
        case 'phase8_reconciliation':
          earned = state.decisions['nkechi_alliance'] === 'A';
          break;
        case 'successor_daughter':
          earned = state.successor_daughter;
          break;
      }
      if (earned) { unlocked.push(ach.id); state.achievements.push(ach.id); }
    });
    if (unlocked.length) save();
    return unlocked;
  }

  return { save, load, newGame, deleteSave, getState, getStat, modStat, getScene, getCurrentScene, advanceTo, makeDecision, completeMission, resolveCrisis, allocateCapital, calculateEnding, checkAchievements };
})();
