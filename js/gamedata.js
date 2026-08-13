// ═══════════════════════════════════════════════════════════════
// ENERGY TITAN — GAME DATA
// ═══════════════════════════════════════════════════════════════

const GAMEDATA = {

  // ── INITIAL PLAYER STATE ──────────────────────────────────────
  initialState: {
    name: "Emeka Okonkwo",
    phase: 1,
    year: 1,
    age: 23,
    title: "Graduate Trainee",
    company: "PetroCrown Nigeria Limited",
    netWorth: 0,
    salary: 450000,
    stats: {
      technical:   { value: 12, label: "Technical Knowledge", icon: "⚙️" },
      reputation:  { value: 8,  label: "Reputation",          icon: "⭐" },
      political:   { value: 5,  label: "Political Awareness", icon: "🏛️" },
      leadership:  { value: 8,  label: "Leadership",          icon: "👥" },
      resilience:  { value: 15, label: "Resilience",          icon: "💪" },
      network:     { value: 3,  label: "Network Strength",    icon: "🔗" },
      ethics:      { value: 60, label: "Ethics",              icon: "⚖️" },
      financial:   { value: 5,  label: "Financial Acumen",    icon: "💰" },
      strategy:    { value: 7,  label: "Strategic Vision",    icon: "🎯" },
      family:      { value: 70, label: "Family Cohesion",     icon: "🏠" },
      health:      { value: 80, label: "Health & Wellbeing",  icon: "❤️" },
      innovation:  { value: 6,  label: "Innovation Index",    icon: "💡" },
    },
    achievements: [],
    completedMissions: [],
    decisions: {},
    currentMission: 0,
    gold: 0,
    archetype: null,
    relationshipWithNkechi: 50,
    relationshipWithChuks: 30,
    relationshipWithMentor: 0,
    abakaExposure: 0,
  },

  // ── ARCHETYPES ────────────────────────────────────────────────
  archetypes: [
    {
      id: "technician",
      name: "The Technician",
      desc: "Data-driven. Earns respect through results. Slow to trust.",
      icon: "⚙️",
      bonuses: { technical: +15, resilience: +5 },
      maluses: { political: -5, network: -3 }
    },
    {
      id: "connector",
      name: "The Connector",
      desc: "Reads people like formation logs. Masters stakeholder politics.",
      icon: "🔗",
      bonuses: { network: +15, political: +8 },
      maluses: { technical: -5 }
    },
    {
      id: "maverick",
      name: "The Maverick",
      desc: "Challenges convention. Disrupts from within. High risk, high reward.",
      icon: "🔥",
      bonuses: { innovation: +15, reputation: +8 },
      maluses: { political: -8, family: -5 }
    },
    {
      id: "strategist",
      name: "The Strategist",
      desc: "Plays the long game. Patient. The most dangerous voice in the room.",
      icon: "🎯",
      bonuses: { strategy: +15, financial: +8 },
      maluses: { resilience: -3, health: -5 }
    }
  ],

  // ── PHASES META ───────────────────────────────────────────────
  phases: [
    { id: 1, name: "The Graduate Trainee",     years: "Yr 1–2",   age: "23–25", location: "Lagos → Offshore OML 128",           color: "#1E4D8C" },
    { id: 2, name: "Early Career",             years: "Yr 3–10",  age: "25–33", location: "Swamp Operations → PHC",             color: "#2D5A27" },
    { id: 3, name: "The Corporate Climb",      years: "Yr 11–22", age: "33–45", location: "Lagos HQ → Abuja → International",   color: "#8B4513" },
    { id: 4, name: "Executive Leadership",     years: "Yr 23–35", age: "45–58", location: "Lagos · London · Houston · Dubai",   color: "#4A0080" },
    { id: 5, name: "The Legacy Years",         years: "Yr 36–38", age: "58–60", location: "Lagos → Owerri → London",            color: "#8B0000" },
    { id: 6, name: "The Entrepreneur's Gamble",years: "Yr 38–44", age: "60–66", location: "PHC → Geneva → Houston",             color: "#B8860B" },
    { id: 7, name: "Building the Empire",      years: "Yr 44–65", age: "66–87", location: "Pan-African → Global",               color: "#0D5C63" },
    { id: 8, name: "The Final Challenge",      years: "Yr 65–70+",age: "87+",   location: "Everywhere at Once",                 color: "#1A1A2E" },
  ],

  // ── ALL SCENES ────────────────────────────────────────────────
  scenes: [

    // ════ PHASE 1 ════════════════════════════════════════════════
    {
      id: "intro",
      phase: 1,
      type: "story",
      title: "Day One",
      location: "PetroCrown HQ, Victoria Island, Lagos",
      narrative: [
        "The elevator is glass. On the thirty-first floor, you can see the Lagos lagoon, the Apapa jetties, and a horizon that might be the beginning of the world — or the end of it.",
        "Twenty-three other graduates fill the lobby. Every one of them is sharp. Every one of them is hungry. HR Director GRACE IYAMU walks in carrying a manila envelope thick with futures.",
        "\"Three of you,\" she says, \"will not be here in eighteen months.\"",
        "She leaves the rest to inference.",
        "Your ID badge still smells of fresh plastic. Your NYSC discharge certificate is folded in your portfolio. Somewhere offshore, there is oil waiting to be found.",
        "You are twenty-three years old. You do not yet know you will change everything."
      ],
      choices: null,
      nextScene: "archetype_select"
    },

    {
      id: "archetype_select",
      phase: 1,
      type: "archetype",
      title: "Who Are You?",
      location: "PetroCrown HQ — Induction Hall",
      narrative: ["Before the week is out, your cohort will have already sorted itself. Every career has a DNA. Choose yours."],
      nextScene: "gtp_start"
    },

    {
      id: "gtp_start",
      phase: 1,
      type: "story",
      title: "The Graduate Training Programme",
      location: "PetroCrown Training Centre, Lagos",
      narrative: [
        "The GTP runs twelve months: three months classroom, six months field rotations, three months project work.",
        "Your cohort supervisor is PROF. SUNDAY ADEYEMI — Head of Reservoir Engineering, sixty-one years old, gruff, brilliant, and deeply principled. He tells you on Day 1:",
        "\"The oil industry does not care about your grades. It cares whether you will panic at 3 a.m. when a wellhead is making a noise you don't recognize.\"",
        "He becomes your first mentor — but only if you earn it."
      ],
      choices: null,
      nextScene: "bosiet_mission"
    },

    {
      id: "bosiet_mission",
      phase: 1,
      type: "mission",
      title: "BOSIET Offshore Survival",
      location: "Offshore Survival Training Centre, PHC",
      missionDesc: "Complete the Basic Offshore Safety Induction & Emergency Training. The helicopter dunker test is the one that breaks trainees.",
      objective: "Score 75%+ on all survival modules",
      statChecks: [{ stat: "resilience", threshold: 20, bonus: "Pass with distinction — +8 Reputation" }],
      rewards: { reputation: 5, technical: 3 },
      penalty: { resilience: -5 },
      nextScene: "offshore_incident"
    },

    {
      id: "offshore_incident",
      phase: 1,
      type: "decision",
      title: "The Gas Alarm",
      location: "Production Platform — OML 128, 150km Offshore",
      narrative: [
        "Week 8 of your field rotation. 02:15 hours. The gas detector on the process deck screams to life.",
        "Platform Supervisor JACKSON EFAH begins the shutdown sequence. The chromatograph reading climbs: 1,200 ppm... 2,800... 4,100...",
        "You are the only trainee on deck. And you notice something: the detector's serial number matches a recall list you studied during training. The sensor is known to generate false positives above 40°C ambient. Tonight it is 43°C on deck.",
        "If you're wrong, you've interrupted a shutdown on a live gas alarm. If you're right, you've just prevented a $2.3M unnecessary shutdown — and a very dangerous restart sequence."
      ],
      choices: [
        {
          id: "A",
          text: "Follow Efah's orders precisely. Document everything. Say nothing.",
          icon: "📋",
          effects: { resilience: +3, ethics: +2 },
          outcome: "You follow protocol perfectly. Efah notes your composure. The shutdown completes. Later, the recall is discovered by maintenance. You missed your moment — but stayed safe.",
          reputationDelta: 2,
          nextScene: "phase1_report"
        },
        {
          id: "B",
          text: "Speak up. Interrupt the procedure. Point out the recall.",
          icon: "🗣️",
          statReq: { stat: "technical", min: 20 },
          effects: { technical: +5, reputation: +8, political: -3 },
          outcome: "Efah is furious — for exactly nine seconds. Then he reads the serial. The shutdown is paused. Your name goes on a report. Positive. The asset engineer sends you a message the next morning: 'Good eyes, trainee.'",
          reputationDelta: 8,
          nextScene: "phase1_report"
        },
        {
          id: "C",
          text: "Retreat to muster station. Protocol says trainees leave the deck.",
          icon: "🚨",
          effects: { resilience: +2 },
          outcome: "Safe and compliant. No one criticises you. No one remembers you either. This is the invisible choice — never wrong, never remarkable.",
          reputationDelta: 0,
          nextScene: "phase1_report"
        }
      ]
    },

    {
      id: "phase1_report",
      phase: 1,
      type: "mission",
      title: "Reservoir Optimization Project",
      location: "PetroCrown Technical Library, Lagos",
      missionDesc: "Your GTP final project: optimize water injection rates in a maturing reservoir segment. The data is dirty. Two senior engineers give contradictory advice. Nkechi Eze's project is already looking polished.",
      objective: "Complete analysis and submit report before Friday 17:00",
      statChecks: [{ stat: "technical", threshold: 25, bonus: "Panel scores A — Mentor relationship unlocked" }],
      rewards: { technical: 6, reputation: 4 },
      penalty: { reputation: -3 },
      nextScene: "phase1_end"
    },

    {
      id: "phase1_end",
      phase: 1,
      type: "story",
      title: "GTP Graduation",
      location: "PetroCrown Auditorium, Victoria Island",
      narrative: [
        "Twenty of your cohort of twenty-three graduate from the programme. Three are gone — one dismissed for misconduct, one resigned, one transferred to admin.",
        "Prof. Adeyemi shakes your hand last, deliberately. He says nothing. But his grip is firm and his eyes hold something that might be approval.",
        "Nkechi Eze grins at you across the room. \"Year one done,\" she says. \"Only forty-six to go.\"",
        "Tomorrow: your first real posting. OML 67 Swamp Operations, Warri."
      ],
      choices: null,
      nextScene: "phase2_arrival"
    },

    // ════ PHASE 2 ════════════════════════════════════════════════
    {
      id: "phase2_arrival",
      phase: 2,
      type: "story",
      title: "The Swamp",
      location: "OML 67 — Floating Barge, Niger Delta",
      narrative: [
        "Three hours by speedboat from Warri. The barge smells of diesel and humidity. The internet is intermittent. The production data is three months behind.",
        "Your predecessor was transferred out under circumstances nobody discusses.",
        "Production Superintendent CHIEF DICK AGBAMU, 54, looks at you the way a man looks at something he didn't order and doesn't want.",
        "\"Lagos people,\" he says, \"always coming here to tell us what we are doing wrong.\"",
        "You have 8,400 barrels per day of increasingly watery crude, a burned-out team, and a boss who regards you as an inconvenience.",
        "This is where careers are actually made."
      ],
      choices: null,
      nextScene: "agbamu_decision"
    },

    {
      id: "agbamu_decision",
      phase: 2,
      type: "decision",
      title: "The Fudged Report",
      location: "OML 67 Operations Office",
      narrative: [
        "Month 1. Agbamu calls you into his office and slides a production deferral report across the desk.",
        "The numbers have been smoothed. Three days of unplanned shutdowns appear as 'scheduled maintenance.' The actual deferral figure would trigger a Lagos review — and Agbamu does not want Lagos attention.",
        "\"Sign it,\" he says. \"Everybody does this. This is how we operate.\""
      ],
      choices: [
        {
          id: "A",
          text: "Sign it. Don't make enemies on Day 1.",
          icon: "✍️",
          effects: { ethics: -15, political: +5 },
          outcome: "Agbamu becomes your ally. The report goes through. You've also just given him leverage over you — and he knows it. This will surface in Phase 3.",
          reputationDelta: -3,
          nextScene: "oil_spill"
        },
        {
          id: "B",
          text: "Refuse quietly. Offer to help fix the actual numbers instead.",
          icon: "🤝",
          effects: { ethics: +10, resilience: -3, leadership: +5 },
          outcome: "Agbamu stares at you for a long time. He takes the report back. For three weeks, things are icy. Then, grudgingly, a functional working relationship forms. He respects you more than he would ever admit.",
          reputationDelta: 5,
          nextScene: "oil_spill"
        },
        {
          id: "C",
          text: "Escalate to the Reservoir Manager in Lagos.",
          icon: "📞",
          effects: { ethics: +15, political: -10, network: +3 },
          outcome: "Agbamu is investigated. Cleared, technically — but neutered. He never forgives you. The Lagos team respects your integrity. You've made one powerful enemy and one powerful friend on the same day.",
          reputationDelta: 8,
          nextScene: "oil_spill"
        }
      ]
    },

    {
      id: "oil_spill",
      phase: 2,
      type: "crisis",
      title: "The Oil Spill",
      location: "OML 67 — Creek Network, Niger Delta",
      narrative: [
        "03:15 on a Saturday. The rainy season. A 6-inch crude trunk line has ruptured.",
        "By sunrise: 1,800 barrels of crude oil are spreading across a creek feeding four fishing communities.",
        "You are Duty Engineer. The response team is short-staffed. The DPR Warri office will call within the hour. The community liaison is unreachable.",
        "The rain is still falling."
      ],
      crisisTasks: [
        { task: "Deploy containment booms", stat: "technical",  threshold: 28, points: 25 },
        { task: "File DPR Incident Report within 4 hours", stat: "technical", threshold: 22, points: 20 },
        { task: "Manage the Warri journalist", stat: "political", threshold: 18, points: 20 },
        { task: "Keep community from occupying flow station", stat: "leadership", threshold: 25, points: 20 },
        { task: "Coordinate with JV partner (SPDC)", stat: "network", threshold: 15, points: 15 },
      ],
      passMark: 70,
      passOutcome: "Your crisis response score reaches HQ. You become known as the engineer who handled the worst spill in the asset's history with composure. +15 Reputation.",
      failOutcome: "The regulatory fine is attached to your name. The community occupation drags for two weeks. Reputation takes a serious hit.",
      nextScene: "romance_meeting"
    },

    {
      id: "romance_meeting",
      phase: 2,
      type: "story",
      title: "The Conference",
      location: "EOR Conference — Port Harcourt Marriott",
      narrative: [
        "Year 5. An Enhanced Oil Recovery conference. You are presenting a paper on waterflooding optimisation in mature Niger Delta assets.",
        "In the break between sessions, at the coffee station, someone says: \"Your sweep efficiency numbers assume homogeneous permeability. The delta doesn't work like that and you know it.\"",
        "You turn. DR. OBIAGELI NWOSU, 31, medical doctor, daughter of a retired Shell GM. She is reading your abstract and she is not impressed.",
        "\"I'm a doctor,\" she says. \"I read technical papers for fun. This one has a good argument and a weak assumption.\"",
        "You fix the paper. You ask for her number. She gives it — after three seconds of deliberate consideration.",
        "Some things move faster than reservoir pressure."
      ],
      choices: null,
      nextScene: "promotion_fight"
    },

    {
      id: "promotion_fight",
      phase: 2,
      type: "decision",
      title: "The Promotion",
      location: "PetroCrown HQ — Assessment Panel",
      narrative: [
        "Year 7. Three candidates. Two Senior Engineer positions.",
        "You. Nkechi Eze. And CHUKS OKAFOR — just back from a 6-month Paris attachment arranged by his uncle on the NNPC Board. The internal newsletter credited Chuks with a study you wrote.",
        "The panel of five managers includes two of Chuks's uncle's associates.",
        "Your technical case is objectively stronger. The political environment is not objective."
      ],
      choices: [
        {
          id: "A",
          text: "Present the strongest technical case. Let the work speak.",
          icon: "📊",
          effects: { technical: +5, reputation: +6 },
          outcome: "You present brilliantly. You and Nkechi both get the positions. Chuks does not — this time. He will remember.",
          reputationDelta: 6,
          nextScene: "phase2_end"
        },
        {
          id: "B",
          text: "Approach Prof. Adeyemi to advocate for you privately.",
          icon: "🤝",
          effects: { network: +5, reputation: -5, leadership: -3 },
          outcome: "Adeyemi advocates — and it works. But word gets around that you sought help. Some respect it. Some don't.",
          reputationDelta: 3,
          nextScene: "phase2_end"
        },
        {
          id: "C",
          text: "Formally document Chuks's misattribution before the panel meets.",
          icon: "📋",
          effects: { ethics: +10, political: -12, reputation: +4 },
          outcome: "The documentation is irrefutable. The panel cannot ignore it. You get the role. Chuks gets a warning. You've made a lifelong enemy — and everyone in the room knows it.",
          reputationDelta: 8,
          nextScene: "phase2_end"
        }
      ]
    },

    {
      id: "phase2_end",
      phase: 2,
      type: "story",
      title: "Senior Engineer",
      location: "PetroCrown HQ, Victoria Island",
      narrative: [
        "Your new title: Senior Reservoir Engineer. Your new salary: adjusted for responsibility.",
        "Nkechi toasts you over palm wine in a small bar off Ozumba Mbadiwe. \"Don't get comfortable,\" she says warmly. \"I'll be three steps ahead by Thursday.\"",
        "Somewhere in the company's Abuja office, a docket with your name on it is being prepared. A secondment. Government relations.",
        "The industry is about to show you its other face."
      ],
      choices: null,
      nextScene: "abuja_arrival"
    },

    // ════ PHASE 3 ════════════════════════════════════════════════
    {
      id: "abuja_arrival",
      phase: 3,
      type: "story",
      title: "The Capital",
      location: "PetroCrown Abuja Liaison Office, Maitama",
      narrative: [
        "Abuja is different. The air-conditioning is colder. The suits are more expensive. The conversations happen in carpeted rooms with no nameplates on the doors.",
        "In the oil industry, you learn, there are two kinds of power: the power of the reservoir and the power of the signature. Out here, the second kind rules.",
        "On your third week, you receive a call from a number you don't recognise. The caller is SENATOR GODWIN ABAKA.",
        "He wants to have tea."
      ],
      choices: null,
      nextScene: "abaka_meeting"
    },

    {
      id: "abaka_meeting",
      phase: 3,
      type: "decision",
      title: "The Senator's Proposal",
      location: "Private Office — Maitama, Abuja",
      narrative: [
        "Senator Abaka is 67, immaculately dressed, and has eyes that take inventory of everything in a room within seconds of entering it.",
        "Over tea, he explains — never directly, always in implication — that PetroCrown's license renewal for OML 144 is facing \"unexpected friction\" at the Ministry.",
        "He can resolve this friction.",
        "His fee is not money. His fee is access. A seat at the table on future commercial decisions. Nothing in writing."
      ],
      choices: [
        {
          id: "A",
          text: "Refuse. Report the conversation to PetroCrown's compliance team.",
          icon: "🚫",
          effects: { ethics: +15, political: -12, network: +5 },
          outcome: "Compliance notes your report. The license renewal is delayed eight months but eventually clears. Abaka becomes a passive threat. In Phase 8, this is the difference between a manageable siege and an existential one.",
          reputationDelta: 6,
          nextScene: "utobi_buildup",
          longTermEffect: "abaka_refused"
        },
        {
          id: "B",
          text: "Negotiate carefully. Engage but commit to nothing concrete.",
          icon: "🎭",
          effects: { political: +10, ethics: -10, network: +8 },
          outcome: "The license clears in three weeks. You've entered a relationship with no exit. Abaka will be back — with a larger ask.",
          reputationDelta: 2,
          nextScene: "utobi_buildup",
          longTermEffect: "abaka_engaged"
        },
        {
          id: "C",
          text: "Walk away without reporting. Pretend the meeting never happened.",
          icon: "🚶",
          effects: { ethics: -5, political: -5 },
          outcome: "A dangerous middle path. You've neither complied nor burned the bridge. Abaka interprets silence as uncertainty — and will test you again.",
          reputationDelta: -2,
          nextScene: "utobi_buildup",
          longTermEffect: "abaka_uncertain"
        }
      ]
    },

    {
      id: "utobi_buildup",
      phase: 3,
      type: "mission",
      title: "The Utobi Project",
      location: "OML 144 — Offshore Akwa Ibom State",
      missionDesc: "You are appointed Project Director for the Utobi Deep development. $2.7 billion. Three years of planning. Your biggest assignment yet.",
      objective: "Manage project milestones and approve geological model for drilling",
      statChecks: [{ stat: "technical", threshold: 55, bonus: "Model anomaly detected — avoids disaster" }],
      rewards: { leadership: 8, strategy: 6, reputation: 10 },
      penalty: {},
      nextScene: "utobi_collapse"
    },

    {
      id: "utobi_collapse",
      phase: 3,
      type: "story",
      title: "The Fall",
      location: "PetroCrown HQ — Boardroom, 31st Floor",
      narrative: [
        "Year 18. Well #4 encounters unexpected overpressure at 11,200 feet. The mud weight was based on a geological model you approved.",
        "The well is lost. $340 million. Gone.",
        "The Board convenes a Formal Inquiry. You are suspended pending investigation.",
        "The Nigerian press runs the headline: 'Engineer Blamed for Nigeria's Costliest Offshore Blunder.'",
        "Chuks Okafor is quietly advanced while you are on suspension.",
        "The truth will take eleven months to emerge. The contractor's data was manipulated. A Board member was involved. You did not create the error.",
        "But you approved the model that contained it.",
        "This is the bottom. Reputation: 14. Title: suspended. The phone is quiet in a way that teaches you exactly who your friends are."
      ],
      choices: null,
      nextScene: "utobi_verdict"
    },

    {
      id: "utobi_verdict",
      phase: 3,
      type: "decision",
      title: "The Verdict",
      location: "PetroCrown Boardroom",
      narrative: [
        "Exonerated. Not restored.",
        "Grade G7. Two levels below where you were. The chairman's handshake is brief.",
        "You walk out into a Lagos afternoon that is bright and indifferent.",
        "In the car, you don't drive for eleven minutes. You simply breathe.",
        "Then you start the engine.",
        "How you rebuild from here defines everything that follows."
      ],
      choices: [
        {
          id: "A",
          text: "Return quietly. Rebuild through exceptional work. Head down.",
          icon: "🔨",
          effects: { resilience: +15, technical: +8, leadership: -5 },
          outcome: "The slow path. Respected eventually. Takes longer to reach GM.",
          reputationDelta: 5,
          nextScene: "gm_ascent"
        },
        {
          id: "B",
          text: "Request a transfer to the international office (London). New environment, fresh start.",
          icon: "✈️",
          effects: { network: +15, financial: +8, family: -10 },
          outcome: "London reshapes you. International capital markets, energy transition finance, global IOC relationships. Returns as a different kind of leader.",
          reputationDelta: 8,
          nextScene: "gm_ascent"
        },
        {
          id: "C",
          text: "Go on the offensive. Publish the truth about the contractor publicly.",
          icon: "📢",
          effects: { ethics: +10, political: -15, reputation: +12 },
          outcome: "The industry knows the full story. Your reputation recovers fast. The Board never fully trusts you again. Chuks becomes a permanent enemy.",
          reputationDelta: 12,
          nextScene: "gm_ascent"
        }
      ]
    },

    {
      id: "gm_ascent",
      phase: 3,
      type: "mission",
      title: "Rise to General Manager",
      location: "PetroCrown — Multiple Locations",
      missionDesc: "Rebuild your reputation and climb from G7 to General Manager E&P. Manage budgets, JV negotiations, regulatory relationships, and a labour dispute involving 400 contract workers.",
      objective: "Reach GM grade with Reputation 65+ and Ethics 55+",
      statChecks: [{ stat: "leadership", threshold: 50, bonus: "Labour dispute resolved without strike — +12 Reputation" }],
      rewards: { leadership: 10, strategy: 8, reputation: 12, financial: 6 },
      penalty: { reputation: -8 },
      nextScene: "phase3_end"
    },

    {
      id: "phase3_end",
      phase: 3,
      type: "story",
      title: "General Manager",
      location: "PetroCrown HQ",
      narrative: [
        "Your nameplate now reads: General Manager, Exploration & Production.",
        "It took longer than it should have. The Utobi shadow followed you for six years.",
        "Prof. Adeyemi retires this year. His farewell card says, simply: 'You were worth the investment.'",
        "Nkechi is now an Executive Director at a competing IOC subsidiary. She sends flowers and a note: 'Next time I see your name, it'll be on a bigger door.'",
        "Chuks Okafor, External Affairs Director, watches your appointment from across the room at the announcement dinner. He smiles. It does not reach his eyes."
      ],
      choices: null,
      nextScene: "exec_arrival"
    },

    // ════ PHASE 4 ════════════════════════════════════════════════
    {
      id: "exec_arrival",
      phase: 4,
      type: "story",
      title: "The Executive Floor",
      location: "PetroCrown HQ — 35th Floor",
      narrative: [
        "Executive Director, Exploration & Production. You now manage 60% of PetroCrown's revenue-generating assets.",
        "The view from the 35th floor is different. The problems are bigger. The margins for error are smaller.",
        "In your first week, you discover that Chuks Okafor has been feeding information to an activist investor group that recently acquired 12% of PetroCrown's publicly listed shares.",
        "Oil is at $38 a barrel. Your three deepwater assets have a breakeven of $47.",
        "The Board is panicking."
      ],
      choices: null,
      nextScene: "oil_crash_crisis"
    },

    {
      id: "oil_crash_crisis",
      phase: 4,
      type: "crisis",
      title: "The $38 Oil Crisis",
      location: "PetroCrown HQ — War Room",
      narrative: ["Crude collapses to $38. Breakeven on your deepwater assets is $47. You have 72 hours to present a survival strategy to the Board."],
      crisisTasks: [
        { task: "Place non-core assets on strategic review", stat: "strategy",  threshold: 55, points: 25 },
        { task: "Design humane 18% headcount reduction", stat: "leadership", threshold: 60, points: 25 },
        { task: "Renegotiate 14 contracts without terminating", stat: "financial", threshold: 50, points: 20 },
        { task: "Counter-narrative to investors: orderly restructuring", stat: "political", threshold: 45, points: 15 },
        { task: "Expose Chuks's information leak", stat: "network", threshold: 40, points: 15 },
      ],
      passMark: 65,
      passOutcome: "The market believes your narrative. Barely. The company survives. Your crisis response becomes a Harvard Business School case study.",
      failOutcome: "Two institutional investors call for your resignation. The Board considers the merger option. Your tenure as COO begins under a cloud.",
      nextScene: "ceo_transition"
    },

    {
      id: "ceo_transition",
      phase: 4,
      type: "decision",
      title: "The Energy Transition Strategy",
      location: "PetroCrown Board Strategy Retreat — Calabar",
      narrative: [
        "You are now Group CEO. Oil at $62. The energy transition is accelerating globally. Your institutional shareholders include three ESG-mandated funds.",
        "The Board wants a 10-year strategy. You have four options. Each will define what PetroCrown — and your legacy — stands for."
      ],
      choices: [
        {
          id: "A",
          text: "Pure Oil Focus — extract maximum value from remaining reserves.",
          icon: "🛢️",
          effects: { financial: +15, innovation: -10, ethics: -5 },
          outcome: "Strong short-term returns. ESG investors exit. By 2040, stranded asset risk becomes real. Profitable exit window: 8 years.",
          reputationDelta: -3,
          nextScene: "ceo_years"
        },
        {
          id: "B",
          text: "Gas Bridge — pivot to gas as Nigeria's transition fuel.",
          icon: "🔥",
          effects: { strategy: +12, financial: +8, innovation: +5 },
          outcome: "Politically popular in Nigeria. ESG neutral. Sets up Phases 6-7 with strong gas infrastructure base.",
          reputationDelta: 5,
          nextScene: "ceo_years"
        },
        {
          id: "C",
          text: "Integrated Energy — Oil + Gas + Power + Renewables simultaneously.",
          icon: "⚡",
          effects: { innovation: +15, strategy: +10, financial: -8 },
          outcome: "Capital-intensive and complex. But this is the strategy that, in Phase 7, makes Okonkwo Energy Group Africa's most resilient company.",
          reputationDelta: 8,
          nextScene: "ceo_years"
        },
        {
          id: "D",
          text: "Full Pivot — exit oil, invest in solar and hydrogen.",
          icon: "☀️",
          effects: { innovation: +20, ethics: +10, financial: -15, political: -10 },
          outcome: "Bold. The Nigerian government is unhappy. Traditional shareholders revolt. But international ESG capital floods in. This is the highest-risk, highest-reward path.",
          reputationDelta: 6,
          nextScene: "ceo_years"
        }
      ]
    },

    {
      id: "ceo_years",
      phase: 4,
      type: "mission",
      title: "The CEO Chapter",
      location: "PetroCrown — Global Operations",
      missionDesc: "Four years as Group CEO. Navigate the hostile takeover attempt by Meridian Energy Africa. Block the cyberattack aftermath. Manage the Chuks Okafor reckoning. Leave the company transformed.",
      objective: "Complete tenure with CEO Satisfaction 75+ and company stable",
      statChecks: [{ stat: "strategy", threshold: 70, bonus: "Hostile takeover fully repelled — +20 Reputation" }],
      rewards: { strategy: 12, financial: 15, reputation: 15, leadership: 10 },
      penalty: { reputation: -10 },
      nextScene: "retirement"
    },

    // ════ PHASE 5 ════════════════════════════════════════════════
    {
      id: "retirement",
      phase: 5,
      type: "story",
      title: "The Retirement Dinner",
      location: "Eko Hotel Ballroom, Victoria Island",
      narrative: [
        "Four hundred people. Three former ministers. One sitting Governor. Prof. Adeyemi, 87 now, is in the front row.",
        "Your farewell speech lasts nine minutes. The room is silent throughout.",
        "Nkechi — Dame of the Federal Republic, Chair of three boards — cries openly. It surprises everyone who thought they knew her.",
        "Chuks Okafor does not attend. He is under EFCC investigation.",
        "Month 1 of retirement: euphoria. Month 2: restlessness. Month 3: existential dread.",
        "You wake at 4 a.m. reading production reports for assets you no longer control.",
        "The crystal oilfield model on your shelf is beautiful. And it is not enough."
      ],
      choices: null,
      nextScene: "mama_scene"
    },

    {
      id: "mama_scene",
      phase: 5,
      type: "story",
      title: "Mama's Compound",
      location: "Family Home, Owerri, Imo State",
      narrative: [
        "The ugba tree in the compound is older than you. Your mother, 79, is shelling melon seeds.",
        "\"You have the face you make when you're pretending to relax,\" she says without looking up.",
        "You tell her about the marginal field listings. The two blocks in the Agbada Formation. The formation signatures you know better than your own handwriting.",
        "She looks up for the first time.",
        "\"I am seventy-nine years old,\" she says, \"and I have never understood why people think age should stop you from doing the thing you know how to do.\"",
        "She goes back to her melon seeds.",
        "\"The oil will still be there. Go and get it.\""
      ],
      choices: null,
      nextScene: "the_choice"
    },

    {
      id: "the_choice",
      phase: 5,
      type: "decision",
      title: "The Decision",
      location: "Your Study, Ikoyi, Lagos",
      narrative: [
        "On your desk: retirement savings statements. A NUPRC marginal field application form. Your CV. A company registration form.",
        "Everyone will think you've lost your mind.",
        "You are sixty years old.",
        "This is the most important decision of your life."
      ],
      choices: [
        {
          id: "A",
          text: "Stay retired. Accept board positions and consultancy. A dignified legacy.",
          icon: "🏖️",
          effects: { health: +10, family: +10, financial: +5 },
          outcome: "You live well. You are respected. The world never sees what you would have built. The story ends — comfortably.",
          reputationDelta: 0,
          nextScene: "ending_forgotten",
          isEnding: true,
          endingId: 12
        },
        {
          id: "B",
          text: "Risk everything. File the marginal field application. Start again at 60.",
          icon: "🚀",
          effects: { resilience: +20, financial: -20, health: -5 },
          outcome: "You call Tarila Peterside. He picks up on the first ring. 'When do we start?' he says. He doesn't even ask what you're starting.",
          reputationDelta: 10,
          nextScene: "oerl_founding"
        }
      ]
    },

    // ════ PHASE 6 ════════════════════════════════════════════════
    {
      id: "oerl_founding",
      phase: 6,
      type: "story",
      title: "OERL — Day One",
      location: "Two-room Office, Rumuola Road, Port Harcourt",
      narrative: [
        "Okonkwo Energy Resources Limited. CAC registration: six weeks.",
        "Initial capital: N450 million personal funds. Tarila Peterside: 15% equity, COO.",
        "First office: two rooms in a commercial building on Rumuola Road, PHC. Four staff. Two laptops. One printer that jams daily.",
        "The contrast with your old corner office is total.",
        "It is also, somehow, the most alive you have felt in three years."
      ],
      choices: null,
      nextScene: "bank_rejections"
    },

    {
      id: "bank_rejections",
      phase: 6,
      type: "decision",
      title: "Eight Rejections",
      location: "Lagos & Port Harcourt — Bank Boardrooms",
      narrative: [
        "Seven banks. Seven polite versions of the same expression: disbelief that a retired executive wants to borrow money to drill in Nigeria.",
        "The eighth rejection comes from a bank whose Chairman attended your retirement dinner two years ago.",
        "It is signed by a junior officer and arrives by email.",
        "You have three alternative paths to capital."
      ],
      choices: [
        {
          id: "A",
          text: "Geneva commodity trader — pre-finance against future oil lifting.",
          icon: "🇨🇭",
          effects: { financial: +20, network: +10, ethics: -5 },
          outcome: "The terms are aggressive. 65% of your first three liftings. But you have capital. The drill is coming.",
          reputationDelta: 3,
          nextScene: "okonkwo1_drill"
        },
        {
          id: "B",
          text: "Nigerian diaspora investment syndicate — equity stake required.",
          icon: "🌍",
          effects: { network: +15, financial: +15, strategy: -3 },
          outcome: "Prof. Adeyemi's son leads the syndicate. The terms are fair. The board is enlarged. New voices, new energy.",
          reputationDelta: 5,
          nextScene: "okonkwo1_drill"
        },
        {
          id: "C",
          text: "Korean EPC company — strategic partnership, fastest capital.",
          icon: "🤝",
          effects: { financial: +25, innovation: +8, political: -5 },
          outcome: "Capital arrives in six weeks. In exchange: preferred contractor status for all OERL facilities work. Complex but fast.",
          reputationDelta: 4,
          nextScene: "okonkwo1_drill"
        }
      ]
    },

    {
      id: "okonkwo1_drill",
      phase: 6,
      type: "story",
      title: "Okonkwo-1",
      location: "Mbiabong Marginal Field, Rivers State",
      narrative: [
        "The rig arrives on a Monday in March. You are on location.",
        "The drill bit reaches the primary target at 10,840 feet TVDSS.",
        "The mud logger calls: tight. Very tight.",
        "The wireline logs confirm: trace hydrocarbons. Non-commercial.",
        "A dry hole.",
        "The investor syndicate convenes an emergency call. Three of four want out.",
        "The remaining capital will last fourteen months.",
        "The second location — Okonkwo-2 — will require $8.2 million more than you currently have.",
        "One final chance."
      ],
      choices: null,
      nextScene: "okonkwo2_decision"
    },

    {
      id: "okonkwo2_decision",
      phase: 6,
      type: "decision",
      title: "The Last Bet",
      location: "OERL Boardroom, Port Harcourt",
      narrative: [
        "The geological model has always shown Okonkwo-2 as more prospective. The downdip structure. Better reservoir quality.",
        "But your remaining investors are frightened.",
        "You need $8.2 million. You have 14 months of runway.",
        "Everything is on one more well."
      ],
      choices: [
        {
          id: "A",
          text: "Present the updated geological case and secure bridge financing personally.",
          icon: "📈",
          statReq: { stat: "resilience", min: 50 },
          effects: { resilience: +10, financial: -15, strategy: +8 },
          outcome: "The investor stays. The bridge loan comes through. The rig is mobilised for Okonkwo-2.",
          reputationDelta: 5,
          nextScene: "okonkwo2_result"
        },
        {
          id: "B",
          text: "Bring Tarila in to co-present. Use his operational credibility to reassure investors.",
          icon: "👥",
          effects: { leadership: +8, network: +8, financial: -12 },
          outcome: "Tarila's decades in the field carry weight. The combined presentation is compelling. Financing secured.",
          reputationDelta: 4,
          nextScene: "okonkwo2_result"
        },
        {
          id: "C",
          text: "Sell 15% equity to a strategic IOC partner to raise the capital.",
          icon: "💼",
          effects: { financial: +20, strategy: -5 },
          outcome: "Capital secured quickly, but you've ceded partial control. The IOC partner has opinions about timelines.",
          reputationDelta: 2,
          nextScene: "okonkwo2_result"
        }
      ]
    },

    {
      id: "okonkwo2_result",
      phase: 6,
      type: "story",
      title: "The Mud Logger's Grin",
      location: "Okonkwo-2 Well Location — 03:47 Hours",
      narrative: [
        "The mudlogging unit smells of diesel and anxiety. MONDAY AKOR, the mudlogger, hasn't looked up since midnight.",
        "The total gas reading has been flat for three hours.",
        "Then it moves.",
        "2,300 ppm. 4,100 ppm. 8,700—",
        "\"Come and look,\" Monday says very quietly.",
        "The cutting sample in his hand is dark. Almost black, the way a reservoir sand looks when it is saturated.",
        "\"You smell that?\" he says. He is grinning now. He cannot help it.",
        "You smell it. Oil. Unmistakable.",
        "After everything — the banks, Okonkwo-1, the investor calls, the arithmetic at 3 a.m. — the reservoir has kept its secret long enough.",
        "\"Keep drilling,\" you say. \"Don't tell anyone yet.\"",
        "\"Why not?\"",
        "\"Because I want one more hour of not knowing for certain. After this, everything changes.\""
      ],
      choices: null,
      nextScene: "first_oil"
    },

    {
      id: "first_oil",
      phase: 6,
      type: "mission",
      title: "First Oil",
      location: "Mbiabong Field — Okonkwo-2 Well",
      missionDesc: "Complete the well, negotiate your first crude lifting agreement, and achieve commercial production. OERL's first revenue.",
      objective: "Achieve first lifting at 3,200 bpd commercial rate",
      statChecks: [{ stat: "financial", threshold: 40, bonus: "Favourable lifting terms secured — +₦180M on first cargo" }],
      rewards: { financial: 15, reputation: 15, resilience: 8, strategy: 8 },
      penalty: {},
      nextScene: "empire_start"
    },

    // ════ PHASE 7 ════════════════════════════════════════════════
    {
      id: "empire_start",
      phase: 7,
      type: "story",
      title: "OERL Becomes OEG",
      location: "Pan-African Operations",
      narrative: [
        "Year 46. Okonkwo Energy Resources Limited becomes Okonkwo Energy Group.",
        "Two additional marginal fields acquired. A Port Harcourt oilfield services company — controlling stake.",
        "Total production: 16,000 barrels per day and climbing.",
        "Tarila runs operations. Your daughter, who studied petroleum engineering despite swearing she never would, runs subsurface.",
        "Your son, who became an architect and refused every offer to join — calls on a Sunday and says he wants to design OEG's headquarters.",
        "The empire is not yet built. But it has begun."
      ],
      choices: null,
      nextScene: "empire_build"
    },

    {
      id: "empire_build",
      phase: 7,
      type: "tycoon",
      title: "Building the Five Pillars",
      location: "Okonkwo Energy Group — Global HQ",
      narrative: ["Allocate capital across OEG's five business pillars. Your decisions shape the company's resilience in Phase 8."],
      pillars: [
        { id: "ep",       name: "E&P",                  icon: "🛢️",  desc: "Exploration & Production",        riskLevel: "High",   returnLevel: "Very High" },
        { id: "services", name: "Oilfield Services",    icon: "🔧",  desc: "OTS — Well Intervention & Data",  riskLevel: "Medium", returnLevel: "High" },
        { id: "midstream",name: "Midstream / LPG",      icon: "🔩",  desc: "Pipelines, Gas, LPG Distribution",riskLevel: "Low",    returnLevel: "Medium" },
        { id: "downstream",name: "Downstream",          icon: "⛽",  desc: "Retail Fuel, Lubricants, Bitumen", riskLevel: "Low",    returnLevel: "Medium" },
        { id: "power",    name: "Power & Renewables",   icon: "⚡",  desc: "IPP, Solar, Hydrogen, CCS",        riskLevel: "Medium", returnLevel: "High (long-term)" },
      ],
      totalCapital: 100,
      nextScene: "phase7_milestone"
    },

    {
      id: "phase7_milestone",
      phase: 7,
      type: "mission",
      title: "40,000 boepd Milestone",
      location: "OEG — Multiple Assets",
      missionDesc: "Grow OEG's total production to 40,000 boepd. Win your first IOC service contract with OTS. Capture 12% of Nigeria's LPG market. Publish OEG's first Net Zero Pathway.",
      objective: "Complete all four Phase 7 milestones",
      statChecks: [{ stat: "innovation", threshold: 65, bonus: "Net Zero report wins Africa ESG Award — +15 Reputation" }],
      rewards: { strategy: 15, financial: 20, reputation: 18, innovation: 10 },
      penalty: { financial: -10 },
      nextScene: "succession_question"
    },

    {
      id: "succession_question",
      phase: 7,
      type: "decision",
      title: "The Succession",
      location: "OEG Board Retreat — Lekki",
      narrative: [
        "You are 82. OEG is Nigeria's largest indigenous energy company.",
        "The Board wants a succession plan. Three candidates have emerged — each represents a different future for OEG.",
        "Your choice will determine how well OEG survives Phase 8."
      ],
      choices: [
        {
          id: "A",
          text: "Your daughter — the subsurface engineer who grew up watching you work.",
          icon: "👩‍💼",
          effects: { family: +20, reputation: +8, political: -5 },
          outcome: "She is technically brilliant but politically untested. Phase 8 will test her in ways that tested you differently.",
          reputationDelta: 5,
          nextScene: "final_siege",
          longTermEffect: "successor_daughter"
        },
        {
          id: "B",
          text: "Tarila Peterside — loyal, operations-hardened, respected across the industry.",
          icon: "🏭",
          effects: { network: +15, resilience: +10 },
          outcome: "The safest choice. Tarila knows where every pipe is buried. Internally trusted. Externally respected.",
          reputationDelta: 8,
          nextScene: "final_siege",
          longTermEffect: "successor_tarila"
        },
        {
          id: "C",
          text: "An outside appointment — global energy executive, Harvard MBA, IPO experience.",
          icon: "🌍",
          effects: { financial: +15, innovation: +10, family: -10 },
          outcome: "The market loves it. Your daughter does not speak to you for three months.",
          reputationDelta: 6,
          nextScene: "final_siege",
          longTermEffect: "successor_external"
        }
      ]
    },

    // ════ PHASE 8 ════════════════════════════════════════════════
    {
      id: "final_siege",
      phase: 8,
      type: "story",
      title: "The Coalition Forms",
      location: "Everywhere at Once",
      narrative: [
        "They come from five directions simultaneously. It has been orchestrated.",
        "MERIDIAN ENERGY AFRICA: blocked from Nigerian deepwater twice by your government relationships. Now has new political access.",
        "THE ABAKA NETWORK: Senator Abaka wants OEG's assets in 'more aligned' hands.",
        "THE ACTIVIST INVESTOR: 12% of OEG's listed shares. Demanding a board overhaul and asset sales.",
        "NKECHI EZE: not hostile — but competing for the same international ESG capital. And she knows where every skeleton is buried.",
        "THE INTERNAL BETRAYAL: an Executive VP you groomed for twelve years has been feeding the activist fund non-public operational data.",
        "He is your eldest child's closest friend.",
        "This is what forty-seven years of building looks like when it becomes a target."
      ],
      choices: null,
      nextScene: "betrayal_decision"
    },

    {
      id: "betrayal_decision",
      phase: 8,
      type: "decision",
      title: "The Betrayal",
      location: "OEG Executive Floor",
      narrative: [
        "The forensic audit is complete. The evidence against the EVP is irrefutable.",
        "He is sitting in the waiting room outside your office right now.",
        "Your daughter already knows. She is waiting for your call.",
        "The decision you make will shape OEG's Phase 8 defence."
      ],
      choices: [
        {
          id: "A",
          text: "Prosecute publicly. Full EFCC referral. The truth is the truth.",
          icon: "⚖️",
          effects: { ethics: +15, political: +10, family: -20 },
          outcome: "The evidence becomes your strongest counter-attack against the activist fund. Your daughter stops speaking to you for a year. The EVP goes to court.",
          reputationDelta: 10,
          nextScene: "abaka_final"
        },
        {
          id: "B",
          text: "Handle privately. Secure his resignation in exchange for silence.",
          icon: "🤐",
          effects: { family: +10, ethics: -10, political: -5 },
          outcome: "Family preserved. A leak in your legal armour against the EFCC investigation. Abaka's team senses the weakness.",
          reputationDelta: 3,
          nextScene: "abaka_final"
        }
      ]
    },

    {
      id: "abaka_final",
      phase: 8,
      type: "decision",
      title: "Abaka's Final Offer",
      location: "Private Meeting — Abuja",
      narrative: [
        "Senator Abaka, 87, still immaculate, still taking inventory with his eyes.",
        "His offer: a 25% government-affiliated stake in OEG's deepwater assets. In exchange: the EFCC investigations stop. The regulatory license renewal clears. The activist fund goes quiet.",
        "This is the same man you met for tea in Maitama, forty-something years ago.",
        "Your answer then echoes now."
      ],
      choices: [
        {
          id: "A",
          text: "Refuse. Fight the siege on every front. OEG stands alone.",
          icon: "🛡️",
          effects: { ethics: +20, financial: -15, political: -15 },
          outcome: "Costly. Long. But clean. The siege lasts 18 more months. The outcome depends on all your other Phase 8 stats.",
          reputationDelta: 12,
          nextScene: "nkechi_alliance"
        },
        {
          id: "B",
          text: "Accept. Pragmatism at eighty-seven is not weakness.",
          icon: "🤝",
          effects: { political: +20, ethics: -25, financial: +15 },
          outcome: "The siege ends in six weeks. OEG survives. But the deal will define how history remembers you.",
          reputationDelta: -8,
          nextScene: "nkechi_alliance"
        }
      ]
    },

    {
      id: "nkechi_alliance",
      phase: 8,
      type: "decision",
      title: "The Nkechi Question",
      location: "Private Dinner — Ikoyi Club, Lagos",
      narrative: [
        "Nkechi Eze arrives on time. She always arrives on time.",
        "You haven't shared a private meal in eleven years. The first thirty minutes are professional. Then she says:",
        "\"You're going to ask me to merge.\"",
        "\"I was going to work up to it.\"",
        "\"I've been waiting for this call for five years. I just wanted to see if you would swallow your pride or call it strategy.\"",
        "A merger would create a company too large to attack. It would also mean giving up control of everything you built."
      ],
      choices: [
        {
          id: "A",
          text: "Propose the merger. OEG + NEL = untouchable.",
          icon: "🤝",
          effects: { strategy: +20, reputation: +15, financial: +10 },
          outcome: "The new entity, Okonkwo-Eze Energy Group, is announced six weeks later. The coalition fractures. Meridian pulls back. Abaka recalculates.",
          reputationDelta: 15,
          nextScene: "final_resolution"
        },
        {
          id: "B",
          text: "Decline. You built this yourself. It ends with your name on it.",
          icon: "💪",
          effects: { resilience: +10, strategy: -10, financial: -8 },
          outcome: "Nkechi respects the answer. She sends a legal team to help with the EFCC defence anyway — not because of a deal, but because forty-seven years of shared history is its own kind of bond.",
          reputationDelta: 6,
          nextScene: "final_resolution"
        }
      ]
    },

    {
      id: "final_resolution",
      phase: 8,
      type: "ending_gateway",
      title: "The Reckoning",
      location: "OEG Headquarters, Lagos",
      narrative: [
        "Forty-seven years. Eight phases. A thousand decisions.",
        "The siege is breaking — or it is not.",
        "The companies you built are standing — or they are not.",
        "The relationships you chose are holding — or they are the first to fracture.",
        "History is watching. But history has always been watching.",
        "The question is what it will say."
      ],
      nextScene: "calculate_ending"
    },

  ], // end scenes

  // ── ENDINGS ──────────────────────────────────────────────────
  endings: {
    global_titan:        { id: 1,  title: "Global Energy Titan",         icon: "🌍", color: "#B8860B", desc: "OEG lists on NYSE. Market cap $40B+. You ring the opening bell at 81." },
    admired_ceo:         { id: 2,  title: "Africa's Most Admired CEO",   icon: "🏆", color: "#1E4D8C", desc: "Harvard case study. AU Energy Champion. OEG remains Nigerian-owned." },
    industry_legend:     { id: 3,  title: "Industry Legend",             icon: "⭐", color: "#2D5A27", desc: "OEG sold at full value. Lagos has a street named after you." },
    bankrupt:            { id: 4,  title: "Bankruptcy & Collapse",       icon: "📉", color: "#8B0000", desc: "Compromises cost everything. Administration. Integrity intact." },
    hostile_takeover:    { id: 5,  title: "Hostile Takeover Victim",     icon: "🏳️", color: "#666666", desc: "Meridian acquires your E&P assets. You retain services and power." },
    exile:               { id: 6,  title: "Political Exile",             icon: "✈️", color: "#8B4513", desc: "Asset seizure. You fight from London. Exoneration comes four years too late." },
    sustainable_pioneer: { id: 7,  title: "Sustainable Energy Pioneer",  icon: "🌱", color: "#2D5A27", desc: "OEG pivots fully to renewables. Africa's largest clean energy company." },
    dynasty:             { id: 8,  title: "Family Dynasty Builder",      icon: "👨‍👩‍👧‍👦", color: "#4A0080", desc: "OEG passed to your children. The most powerful energy dynasty in Nigeria." },
    scandal:             { id: 9,  title: "Corporate Scandal Downfall",  icon: "📰", color: "#8B0000", desc: "Cumulative compromises surface. Financial survival. Reputational ruin." },
    philanthropist:      { id: 10, title: "Billionaire Philanthropist",  icon: "💝", color: "#0D5C63", desc: "OEG sold. Okonkwo Foundation electrifies 4M homes. Remembered for houses, not rigs." },
    national_hero:       { id: 11, title: "National Hero",               icon: "🇳🇬", color: "#1E4D8C", desc: "Defence of OEG becomes defence of Nigeria's energy sovereignty. Presidential Medal." },
    forgotten:           { id: 12, title: "Forgotten Executive",         icon: "📖", color: "#666666", desc: "Stayed retired. Comfortable, respected, irrelevant. No empire. No siege. No flame." },
  },

  // ── ACHIEVEMENTS ─────────────────────────────────────────────
  achievements: [
    { id: "first_paper",     title: "First Paper",        icon: "📄", desc: "Publish a peer-reviewed technical paper.",            condition: "tech_paper_published" },
    { id: "mentor_heir",     title: "Mentor's Heir",      icon: "🎓", desc: "Reach Leadership 70+ while actively mentoring.",     condition: "leadership_70_mentoring" },
    { id: "long_game",       title: "The Long Game",       icon: "⚖️", desc: "Refuse corruption in all 8 phases.",                 condition: "never_compromised" },
    { id: "five_pillars",    title: "Five Pillars",        icon: "🏛️", desc: "All five OEG pillars profitable simultaneously.",    condition: "all_pillars_profitable" },
    { id: "full_circle",     title: "Full Circle",         icon: "🔄", desc: "Fund a university scholarship from first revenue.", condition: "scholarship_funded" },
    { id: "prodigal",        title: "Prodigal Child",      icon: "👨‍👧", desc: "The child who refused the industry joins OEG.",     condition: "child_joins_phase8" },
    { id: "gas_zero",        title: "Gas Flare Zero",      icon: "🌱", desc: "Eliminate routine flaring across all OEG assets.",  condition: "flaring_eliminated" },
    { id: "reconciliation",  title: "The Reconciliation",  icon: "🤝", desc: "Repair a broken relationship in Phase 8.",          condition: "phase8_reconciliation" },
    { id: "loyal_corps",     title: "Loyal Corps",         icon: "🤜", desc: "5 staff follow you from PetroCrown to OERL.",        condition: "loyal_five" },
    { id: "survive_utobi",   title: "Utobi Survivor",      icon: "💎", desc: "Rebuild Reputation from below 20 to above 65.",     condition: "reputation_rebuilt" },
  ],
};
