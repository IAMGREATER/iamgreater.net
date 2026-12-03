/* Slides 15 – 28: Tool 02, Tool 03, Role Clarity, Case Labs, Funding, SfL Promotion & Action Close */
(function () {
  const QUICK_HABITS = [
    '48h Agenda Upfront', 'Action-First Emails', 'Written + Verbal Briefs', 'Teams Live Captions',
    'Outlook Read Aloud', 'Word Dictate', 'No Cold-Calling', 'Wellbeing Passport',
    '6-Week AtW Check', 'Entry 3 Maths Fast-Track', 'L1/L2 Progression Prep', 'Digital FS Trust Trial',
    'Protected 10% Study Time', 'CognAssist Screening', 'Quiet Admin Pods', 'Ear Defenders / Loops',
    'Coloured Overlays', 'Advance Rota Notice', '3-Heading Templates', 'Side-by-Side Feedback',
    'Cameras Optional', 'Decompression Buffers', '60-Sec Action Recap', 'Early Exam Forecast',
    'Apprentice LSF (£150/mo)', 'Warm Skills Referral'
  ];

  function buildCaseAppHtml(caseKey, appTitle, options) {
    return `
      <div class="mac-win interactive-zone" data-case-app="${caseKey}">
        <div class="mac-bar">
          <div class="mac-dots"><span></span><span></span><span></span></div>
          <span>${appTitle}</span>
          <span>LEVEL 5 VOTE</span>
        </div>
        <div class="mac-body">
          <div style="font-family:var(--font-mono); font-size:10.5px; color:var(--ink-muted); letter-spacing:0.08em;">CHOOSE YOUR OPERATIONAL RESPONSE (CLICK TO EVALUATE):</div>
          <div style="display:flex; flex-direction:column; gap:10px;" class="case-opts">
            ${options.map((o, idx) => `
              <button class="case-opt-btn" data-opt-idx="${idx}">${o.text}</button>
            `).join('')}
          </div>
          <div class="case-fb"></div>
        </div>
      </div>
    `;
  }

  function closingOrbitHtml() {
    const icons = [
      { x: 52, y: 18, d: 0.0, svg: '<circle cx="34" cy="34" r="30" fill="#ed4229"/><path d="M22 34h24M34 22v24" stroke="#fff" stroke-width="7" stroke-linecap="round"/>' },
      { x: 280, y: 20, d: 0.5, svg: '<rect width="58" height="44" x="4" y="10" rx="8" fill="#17161b"/><text x="33" y="39" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="20" fill="#fff">CC</text>' },
      { x: 635, y: 12, d: 0.9, svg: '<circle cx="34" cy="34" r="30" fill="#165b48"/><polyline points="20,34 30,44 48,24" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' },
      { x: 960, y: 24, d: 0.4, svg: '<rect width="54" height="54" x="6" y="6" rx="12" fill="#2563eb"/><rect x="18" y="18" width="30" height="6" rx="2" fill="#fff"/><rect x="18" y="30" width="22" height="6" rx="2" fill="#fff"/><rect x="18" y="42" width="26" height="6" rx="2" fill="#fff"/>' },
      { x: 1185, y: 18, d: 1.1, svg: '<circle cx="34" cy="34" r="30" fill="#f59e0b"/><path d="M34 18v18l11 7" stroke="#fff" stroke-width="5.5" fill="none" stroke-linecap="round"/>' },
      { x: 112, y: 155, d: 0.7, svg: '<circle cx="36" cy="36" r="34" fill="#faf9f5" stroke="#17161b" stroke-width="2.5"/><path d="M22 40a14 14 0 0 1 28 0" stroke="#17161b" stroke-width="4" fill="none"/><rect x="17" y="36" width="8" height="14" rx="4" fill="#ed4229"/><rect x="47" y="36" width="8" height="14" rx="4" fill="#ed4229"/>' },
      { x: 1140, y: 150, d: 1.3, svg: '<circle cx="36" cy="36" r="34" fill="#4f46e5"/><path d="M36 18a12 12 0 0 0-7 22v6h14v-6a12 12 0 0 0-7-22z" fill="#fff"/>' },
      { x: 56, y: 465, d: 0.3, svg: '<rect width="62" height="48" x="4" y="10" rx="10" fill="#0d9488"/><path d="M18 32h28M18 42h18" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>' },
      { x: 255, y: 550, d: 1.0, svg: '<circle cx="34" cy="34" r="32" fill="#005eb8"/><text x="34" y="42" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="#fff">NHS</text>' },
      { x: 540, y: 575, d: 0.6, svg: '<circle cx="34" cy="34" r="30" fill="#ed4229"/><text x="34" y="43" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="#fff">£0</text>' },
      { x: 860, y: 545, d: 1.2, svg: '<circle cx="34" cy="34" r="30" fill="#165b48"/><text x="34" y="42" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="20" fill="#fff">1:1</text>' },
      { x: 1165, y: 495, d: 0.8, svg: '<circle cx="34" cy="34" r="30" fill="#17161b"/><path d="M34 20c-8 0-14 6-14 14 0 9 14 18 14 18s14-9 14-18c0-8-6-14-14-14z" fill="#ed4229"/>' }
    ];
    return icons.map(ic =>
      `<div class="brand-float" style="left:${ic.x}px; top:${ic.y}px; animation-delay:${ic.d}s;">
        <svg width="90" height="84" viewBox="0 0 80 80" overflow="visible">${ic.svg}</svg>
      </div>`
    ).join('');
  }

  window.SLIDES_15_28 = [
    // 15. Tool 02: Reasonable Adjustments Builder (Visual Tweak Carousel)
    {
      section: 'MANAGER TOOLKIT · 02 OF 03',
      hudTitle: 'TOOL 02 · ADJUSTMENTS BUILDER',
      transition: 'flip',
      notes: `[38:30 – 43:30 · TOOL 02: VISUAL ADJUSTMENTS CAROUSEL · CLICK & CAROUSEL]\nSAY: "Tool two: Reasonable Adjustments. Forget three-month waits — eighty per cent of effective adjustments cost zero pounds and take five minutes to agree. Name a ward or admin barrier and watch how fast this builds a plan."\n\n[CLICK Reports & Notes → Carousel Tweak 1 (Word Dictate/Read Aloud) → Tweak 2 (3-Heading Report Template + Worked Example) → Tweak 3 (Cream Page Colour & Proofing Buffer), then click Busy Wards → Tweak 1 Quiet Pod → Tweak 2 Acoustic Ear Loops → Tweak 3 Natural Window Light!]\n\n[PAUSE · COHORT CONTRIBUTION — 1.5 mins: "Ask the cohort: Which of those zero-cost tweaks could your team start on Monday morning?"]`,
      html: () => `
        <div class="split-stage">
          <div class="split-left">
            <div class="ghost-num accent-green">02</div>
            <div class="mono-eyebrow bar-green text-green">ANTICIPATORY DUTY · M365 BUILT-IN</div>
            <h2 class="app-title" style="font-size:50px;">Adjustments</h2>
            <p class="app-desc" style="font-size:18px;">Most effective tweaks cost <strong>£0</strong> and take 5 minutes to agree. Pick a barrier, then step through the visual examples in the carousel.</p>
            <div class="tag-row">
              <span class="tag-chip">Dictate</span>
              <span class="tag-chip">Templates</span>
              <span class="tag-chip">Quiet Pods</span>
              <span class="tag-chip accent-green">£0 First</span>
            </div>
          </div>

          <div class="split-right">
            <div class="mac-win interactive-zone">
              <div class="mac-bar">
                <div class="mac-dots"><span></span><span></span><span></span></div>
                <span>reasonable_adjustments_builder.app</span>
                <span>EQUALITY ACT 2010</span>
              </div>
              <div class="mac-body">
                <div class="seg-tabs" id="adj-barrier-pills">
                  <button class="swiss-btn active" data-barrier="reports">Reports &amp; Notes</button>
                  <button class="swiss-btn" data-barrier="sensory">Busy Wards</button>
                  <button class="swiss-btn" data-barrier="meetings">Meetings</button>
                  <button class="swiss-btn" data-barrier="rotas">Rotas</button>
                  <button class="swiss-btn" data-barrier="fs">Maths &amp; ESOL</button>
                </div>
                <div class="adj-carousel-hdr">
                  <div class="adj-dots" id="adj-tweak-dots">
                    <button class="adj-dot-btn is-active" data-tweak="0">Tweak 1</button>
                    <button class="adj-dot-btn" data-tweak="1">Tweak 2</button>
                    <button class="adj-dot-btn" data-tweak="2">Tweak 3</button>
                  </div>
                  <div class="adj-arrows">
                    <button class="adj-nav-btn" id="adj-prev-btn" aria-label="Previous tweak">← Prev</button>
                    <button class="adj-nav-btn" id="adj-next-btn" aria-label="Next tweak">Next →</button>
                  </div>
                </div>
                <div class="adj-stage" id="adj-stage"></div>
                <div class="pathway-callout" id="adj-pathway"></div>
              </div>
            </div>
          </div>
        </div>
      `
    },

    // 16. Tool 03: The 4-Step Curiosity First 1-to-1 (4-step diamond stepper)
    {
      section: 'MANAGER TOOLKIT · 03 OF 03',
      hudTitle: 'TOOL 03 · CURIOSITY FIRST 1-TO-1',
      transition: 'zoom',
      steps: 4,
      notes: `[43:30 – 47:30 · TOOL 03: CURIOSITY FIRST 1-TO-1 · CLICK 1 → 4]\nSAY: "So you walk into supervision with a colleague who’s struggling. How do you actually open your mouth without saying the wrong thing? Use these four simple beats:"\n[STEP 1]: "Open safely — say thank you, zero medical cross-examination."\n[STEP 2]: "Explore friction — ask what flows vs what drains energy on shift."\n[STEP 3]: "Co-design tweaks — test one or two £0 fixes from Monday morning."\n[STEP 4]: "Passport & review — write agreed tweaks down so they never have to re-explain on their next rotation, and signpost to L&D Skills for Life or Occupational Health."`,
      html: () => `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-top: 8px;">
          <div>
            <div class="mono-eyebrow text-muted" style="margin-bottom:8px;">COACHING FRAMEWORK · GRANT (2010)</div>
            <h2 style="font-size:66px; font-weight:700; letter-spacing:-0.05em; line-height:0.96;">Curiosity First</h2>
            <p style="font-size:20px; color:var(--ink-muted); margin-top:10px;">Turn an awkward 1-to-1 disclosure into a practical partnership</p>
          </div>
          <canvas class="mini-poly" data-shape="prism" data-scale="0.44" data-dot="2.8" width="140" height="145"></canvas>
        </div>

        <div class="ac-stepper interactive-zone" style="margin-top: 26px;">
          <div class="ac-line-bg"></div>
          <div class="ac-line-fill" id="c1-line-fill" style="width: 0px;"></div>

          <div class="ac-step" data-c1="0" style="cursor:pointer;">
            <div class="ac-badge"><span>1</span></div>
            <div class="ac-step-title">Open Safely</div>
            <div class="ac-step-desc">Thank them; zero medical grilling.</div>
          </div>
          <div class="ac-step" data-c1="1" style="cursor:pointer;">
            <div class="ac-badge"><span>2</span></div>
            <div class="ac-step-title">Explore Friction</div>
            <div class="ac-step-desc">Ask what flows vs. what drains energy.</div>
          </div>
          <div class="ac-step" data-c1="2" style="cursor:pointer;">
            <div class="ac-badge"><span>3</span></div>
            <div class="ac-step-title">Co-Design Tweaks</div>
            <div class="ac-step-desc">Test 1–2 £0 adjustments from Monday.</div>
          </div>
          <div class="ac-step" data-c1="3" style="cursor:pointer;">
            <div class="ac-badge"><span>4</span></div>
            <div class="ac-step-title">Passport &amp; Review</div>
            <div class="ac-step-desc">Record tweaks; signpost L&amp;D Skills / Occupational Health.</div>
          </div>
        </div>

        <div class="script-compare">
          <div class="script-box say">
            <div class="script-box-lbl text-green">SAY THIS ✓</div>
            <p id="c1-say-text"></p>
          </div>
          <div class="script-box avoid">
            <div class="script-box-lbl text-red">AVOID THIS ✗</div>
            <p id="c1-avoid-text"></p>
          </div>
        </div>
      `,
      onStep: (el, step) => {
        const scripts = [
          {
            say: '“Thank you for sharing that with me. You don’t need to share any medical details unless you want to — our focus is simply what makes work easier.”',
            avoid: '“Do you have a diagnosis letter from your GP? We can’t log anything with HR without formal paperwork.”'
          },
          {
            say: '“Thinking about a typical shift this week, which tasks flow smoothly — and which specific parts or environments drain your energy most?”',
            avoid: '“My cousin has ADHD and uses sticky notes — have you tried just writing lists and concentrating harder?”'
          },
          {
            say: '“Let’s pick 1 or 2 zero-cost tweaks we can test from Monday — like sending agendas 48h early and turning on Read Aloud — and see how they feel.”',
            avoid: '“Maybe we should take you off complex duties altogether until you’re feeling more confident.”'
          },
          {
            say: '“Shall we note these agreed tweaks in your Health & Wellbeing Passport and review in 4 weeks? I can also connect you with Occupational Health or Skills for Life.”',
            avoid: '“Great, sorted! Let’s keep it totally off the record so nobody else ever finds out.”'
          }
        ];
        el.querySelectorAll('.ac-step').forEach((s, i) => s.classList.toggle('is-shown', i <= step));
        const fill = el.querySelector('#c1-line-fill');
        if (fill) fill.style.width = (step === 0 ? 0 : step === 1 ? 26 : step === 2 ? 52 : 78) + '%';
        const d = scripts[step] || scripts[0];
        el.querySelector('#c1-say-text').textContent = d.say;
        el.querySelector('#c1-avoid-text').textContent = d.avoid;
      }
    },

    // 17. Role Clarity (2-step)
    {
      section: 'ROLE BOUNDARIES',
      hudTitle: 'WHAT IS YOUR JOB AS A MANAGER?',
      transition: 'push',
      steps: 2,
      notes: `[47:30 – 49:00 · ROLE BOUNDARIES · CLICK TO REVEAL RIGHT CARD]\nSAY: "Deep breath for every busy manager in this room — here’s where your responsibility starts and stops. On Monday morning, you own practical tweaks, Wellbeing Passports, and warm referrals to Oxford Health L&D (Skills for Life), Occupational Health, and DWP Access to Work."\n[STEP 2 — CLICK]: "Notice what is NOT on your plate: you are never a clinician diagnosing ADHD or dyslexia, you don’t demand GP letters first, and you never lower clinical safety."`,
      html: () => `
        <h2 class="slide-title" style="margin-top: 14px;">What is your job as a manager?</h2>
        <div class="agentic-grid">
          <div class="agentic-card green-top">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
              <span class="mono-eyebrow text-muted">OWN THIS ON MONDAY</span>
              <canvas class="mini-poly" data-shape="icosahedron" width="54" height="54"></canvas>
            </div>
            <h3 class="text-green">Everyday Manager<br/>Role</h3>
            <div class="agentic-row-list">
              <div class="agentic-row">Ask “What helps you do your best work?”</div>
              <div class="agentic-row">Simplify emails, 48h agendas &amp; quiet blocks</div>
              <div class="agentic-row">Co-complete Health &amp; Wellbeing Passports</div>
              <div class="agentic-row">Warm-refer to L&amp;D (Skills for Life), Occupational Health &amp; Access to Work (DWP)</div>
            </div>
          </div>

          <div class="agentic-card red-top is-hidden" id="s17-right-card">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
              <span class="mono-eyebrow text-muted">NEVER EXPECTED OF YOU</span>
              <canvas class="mini-poly" data-shape="cube" width="54" height="54"></canvas>
            </div>
            <h3 class="text-red" style="margin-bottom:4px;">Not Your Job</h3>
            <div style="font-size:14px; color:var(--ink-muted); margin-bottom:14px;">Leave these to specialists</div>
            <div class="agentic-row-list">
              <div class="agentic-row">Diagnosing dyslexia, ADHD, or autism</div>
              <div class="agentic-row">Demanding GP letters before helping</div>
              <div class="agentic-row">Lowering clinical or safety standards</div>
              <div class="agentic-row">Carrying complex adjustments alone</div>
            </div>
          </div>
        </div>
      `,
      onStep: (el, step) => {
        el.querySelector('#s17-right-card')?.classList.toggle('is-hidden', step < 1);
      }
    },

    // 18. Workforce Impact KPIs
    {
      section: 'BY THE NUMBERS',
      hudTitle: 'WHY INCLUSION PAYS BACK',
      transition: 'blinds',
      notes: `[49:00 – 50:00 · WORKFORCE IMPACT SNAPSHOT]\nSAY: "Does this actually work in a busy NHS Trust? Look at Oxford Health’s own data: eighty-two per cent first-time pass rate on Level 2 Maths once adult coaching removes the anxiety — while keeping clinical standards at one hundred per cent."`,
      html: () => `
        <h2 class="slide-title" style="margin-top: 20px;">Why neuro-inclusion pays back</h2>
        <div class="s17-grid">
          <div class="kpi-card">
            <div class="kpi-big">15–20%</div>
            <div class="kpi-label">of UK workforce is neurodivergent</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-big" data-count-to="0" data-prefix="£">£0</div>
            <div class="kpi-label">cost of 80%+ of effective tweaks</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-big" data-count-to="82" data-suffix="%">82%</div>
            <div class="kpi-label">Oxford Health L2 Maths 1st-time pass rate</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-big" data-count-to="100" data-suffix="%">100%</div>
            <div class="kpi-label">clinical &amp; operational standards kept</div>
          </div>
        </div>
      `
    },

    // 19. Watch Out For (Gotchas)
    {
      section: 'GOTCHAS',
      hudTitle: 'WATCH OUT FOR',
      transition: 'iris',
      notes: `[50:00 – 51:00 · FIVE QUICK GOTCHAS]\nSAY: "Watch out for these five classic manager traps — especially the last one! Don’t wait until exam week to tell us a learner struggles with reading or timing; Pearson and JCQ rules need adjustments declared at the very start of their Skills journey."`,
      html: () => `
        <div class="split-stage" style="grid-template-columns: 1fr 480px; gap: 36px;">
          <div class="split-left" style="padding-left: 16px;">
            <h2 class="slide-title" style="font-size:58px; margin-bottom: 30px;">Watch out for</h2>
            <ul class="diamond-list">
              <li>Waiting for a formal diagnosis before helping</li>
              <li>Cold-calling staff to read aloud or do mental maths</li>
              <li>Quietly removing duties instead of fixing workflows</li>
              <li>Informal promises that vanish when staff rotate</li>
              <li>Leaving Skills referrals too late for exam adjustments</li>
            </ul>
          </div>
          <div class="split-right">
            <div class="polaroid-frame" style="transform: rotate(-2.2deg); width: 455px;">
              <img src="assets/conversation-bridge.webp" alt="Two NHS colleagues in a supportive 1-to-1"/>
            </div>
          </div>
        </div>
      `
    },

    // 20. Case Lab 01: Sam (★ APPA CLIP 3)
    {
      section: 'ACT 03 · CASE LAB · 1 OF 3',
      hudTitle: 'CASE LAB 01 · SAM',
      transition: 'cube',
      notes: `[51:00 – 53:00 · CASE LAB 01: SAM · CUBE TRANSITION]\nSAY: "Over to you! Meet Sam — brilliant in crisis, slipping on audit spreadsheets after noisy open-plan days. Drop 1, 2 or 3 in Teams chat — and tell me WHY in one line."\n\n[PAUSE · COHORT CONTRIBUTION — 1.5 mins: Vote in chat, click their chosen option to show immediate evaluation, then hit 'Reveal Level 5 Synthesis'.]\n\n[TRANSITION → Case 02 via Cube!]`,
      html: () => `
        <div class="split-stage" style="grid-template-columns: 470px 1fr;">
          <div class="split-left">
            <div style="font-size:44px; font-weight:700; color:var(--red); letter-spacing:-0.04em;">01</div>
            <h2 class="app-title" style="font-size:46px;">Sam — Band 5 Lead</h2>
            <p class="app-desc" style="font-size:16.5px;">Brilliant with patients in crisis, but submits audit spreadsheets late and looks drained after open-plan office days. Hasn’t mentioned any diagnosis.</p>
            <div class="interactive-zone" style="margin-top:20px;">
              <button class="swiss-btn primary" data-synth-btn="sam">Reveal Level 5 Synthesis</button>
              <div class="case-synth" id="synth-sam">
                <strong>Level 5 Synthesis:</strong> Pair <em>Compassionate Leadership</em> (Michael West) with <em>UDL templates + quiet admin block</em> + a <em>Health &amp; Wellbeing Passport</em>. Standards stay 100% high; friction drops.
              </div>
            </div>
          </div>
          <div class="split-right" style="height:auto;">
            ${buildCaseAppHtml('sam', 'case_lab_sam.app', [
              { text: '1. Put Sam on an informal capability plan for missed deadlines so standards stay clear.' },
              { text: '2. Hold a Curiosity-First 1-to-1 asking what drains energy, agree quiet focus blocks & structured templates, and review in 4 weeks.' },
              { text: '3. Quietly take the audit spreadsheet off Sam and hand it to another Band 5 permanently.' }
            ])}
          </div>
        </div>
      `
    },

    // 21. Case Lab 02: Priya
    {
      section: 'ACT 03 · CASE LAB · 2 OF 3',
      hudTitle: 'CASE LAB 02 · PRIYA',
      transition: 'cube',
      notes: `[53:00 – 55:00 · CASE LAB 02: PRIYA · CUBE TRANSITION]\nSAY: "Meet Priya — nine years of extraordinary ward care, pulling back from a Nursing Associate apprenticeship purely out of fear of maths and English exams. What’s your move: 1, 2, or 3?"\n\n[PAUSE · COHORT CONTRIBUTION — 1.5 mins: Let cohort respond in chat, click option #1, reveal Synthesis -> direct bridge to Taniya & Abdul's Skills for Life 1-to-1s!]`,
      html: () => `
        <div class="split-stage" style="grid-template-columns: 470px 1fr;">
          <div class="split-left">
            <div style="font-size:44px; font-weight:700; color:var(--red); letter-spacing:-0.04em;">02</div>
            <h2 class="app-title" style="font-size:46px;">Priya — Senior HCSW</h2>
            <p class="app-desc" style="font-size:16.5px;">9 years of outstanding ward care. Wants to apply for the Nursing Associate apprenticeship, but keeps pulling out: <em>“I’m terrified of the maths &amp; English tests.”</em></p>
            <div class="interactive-zone" style="margin-top:20px;">
              <button class="swiss-btn primary" data-synth-btn="priya">Reveal Level 5 Synthesis</button>
              <div class="case-synth" id="synth-priya">
                <strong>Level 5 Synthesis:</strong> Warm-refer Priya early to <em>functionalskills@oxfordhealth.nhs.uk</em> (Entry 3 fast-track or L1/L2 1-to-1 with Taniya &amp; Abdul) + protected study time so she passes legitimately.
              </div>
            </div>
          </div>
          <div class="split-right" style="height:auto;">
            ${buildCaseAppHtml('priya', 'case_lab_priya.app', [
              { text: '1. Normalise adult learning anxiety, reassure her Level 2 is achievable, and warm-refer to Skills for Life 1-to-1s + protected study time.' },
              { text: '2. Tell her Nursing Associate isn’t for everyone and suggest staying in her Band 3 comfort zone.' },
              { text: '3. Write her apprenticeship personal statement for her so she gets past the application stage.' }
            ])}
          </div>
        </div>
      `
    },

    // 22. Case Lab 03: Marcus
    {
      section: 'ACT 03 · CASE LAB · 3 OF 3',
      hudTitle: 'CASE LAB 03 · MARCUS',
      transition: 'cube',
      notes: `[55:00 – 55:45 · CASE LAB 03: MARCUS · RAPID DEBRIEF]\nSAY: "Last one — rapid fire! Marcus has dyslexia and ESOL, great with patients, losing track in fast verbal huddles. Drop 1, 2 or 3 in chat!" [30s pause, click Option 2] "Fix the meeting format once and you lift the whole community hub!"`,
      html: () => `
        <div class="split-stage" style="grid-template-columns: 470px 1fr;">
          <div class="split-left">
            <div style="font-size:44px; font-weight:700; color:var(--red); letter-spacing:-0.04em;">03</div>
            <h2 class="app-title" style="font-size:46px;">Marcus — Hub Coord</h2>
            <p class="app-desc" style="font-size:16.5px;">Disclosed dyslexia and uses ESOL. Thrives on calls with families, but struggles to capture fast verbal actions in busy weekly team huddles.</p>
            <div class="interactive-zone" style="margin-top:20px;">
              <button class="swiss-btn primary" data-synth-btn="marcus">Reveal Level 5 Synthesis</button>
              <div class="case-synth" id="synth-marcus">
                <strong>Level 5 Synthesis:</strong> Universal Design fixes the system once (shared 3-bullet agenda, live captions, 60s written recap) and pairs cleanly with Access to Work / Skills for Life.
              </div>
            </div>
          </div>
          <div class="split-right" style="height:auto;">
            ${buildCaseAppHtml('marcus', 'case_lab_marcus.app', [
              { text: '1. Require Marcus to stay 30 minutes late each day to rewrite his huddle notes neatly.' },
              { text: '2. Move huddles to a 3-bullet shared Teams agenda + live captions + 60-second written action recap + Dictate/Read Aloud.' },
              { text: '3. Tell Marcus to just ask colleagues afterwards if he forgets what was decided.' }
            ])}
          </div>
        </div>
      `
    },

    // 23. Oxford Health Support Map
    {
      section: 'SIGNPOSTING',
      hudTitle: 'OXFORD HEALTH SUPPORT MAP',
      transition: 'rise',
      notes: `[55:45 – 56:45 · OXFORD HEALTH SUPPORT MAP]\nSAY: "Nobody expects you to carry all of this solo. Click any of these four tiles behind every Oxford Health manager — Wellbeing Passports, 1-to-1 Skills for Life with Taniya and me, Occupational Health plus DWP Access to Work, and our Trust EDI networks."`,
      html: () => `
        <h2 class="slide-title" style="font-size:44px; margin-top: 8px;">You don’t carry this alone</h2>
        <div style="display:flex; align-items:flex-end; gap: 22px; margin-top: 14px;">
          <div style="font-size:64px; font-weight:700; letter-spacing:-0.05em; line-height:0.9; color:var(--red); white-space:nowrap;">4 Pathways</div>
          <div style="padding-bottom: 4px;">
            <div style="font-size:20px; font-weight:700; line-height:1.25;">sitting right behind every Oxford Health manager</div>
            <div style="font-family:var(--font-mono); font-size:11.5px; color:var(--ink-muted); margin-top:6px;">Trust-wide · Free · Confidential · Click any card to view manager action</div>
          </div>
        </div>
        <div class="support-grid-4 interactive-zone">
          <div class="support-tile">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:19px;">01 · Health &amp; Wellbeing Passport</strong>
              <span class="tag-chip">Trust-Wide</span>
            </div>
            <p style="font-size:14.5px; color:var(--ink-muted); margin-top:8px;">Portable record of agreed adjustments moving with staff across teams.</p>
            <div class="support-tile-detail"><strong>Manager action:</strong> Co-complete during 1-to-1 and store with consent so staff never have to re-disclose on rotation.</div>
          </div>

          <div class="support-tile">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:19px;">02 · Skills for Life (1-to-1)</strong>
              <span class="tag-chip accent-red">Free · Shift-Friendly</span>
            </div>
            <p style="font-size:14.5px; color:var(--ink-muted); margin-top:8px;">Confidential 1-to-1 online coaching in Maths, English &amp; Digital with Taniya &amp; Abdul.</p>
            <div class="support-tile-detail"><strong>Manager action:</strong> Refer staff unlocking Nursing Associate / Registered Nurse (RN) / L5 apprenticeships or building everyday confidence via <strong>functionalskills@oxfordhealth.nhs.uk</strong>.</div>
          </div>

          <div class="support-tile">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:19px;">03 · Occupational Health &amp; Access to Work</strong>
              <span class="tag-chip">Assessments &amp; Tech</span>
            </div>
            <p style="font-size:14.5px; color:var(--ink-muted); margin-top:8px;">Workplace needs assessments + government-funded assistive tech &amp; coaching.</p>
            <div class="support-tile-detail"><strong>Manager action:</strong> Submit an Occupational Health referral collaboratively and flag Access to Work (DWP) early — £0 tweaks run immediately while waiting.</div>
          </div>

          <div class="support-tile">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:19px;">04 · EDI &amp; Freedom to Speak Up</strong>
              <span class="tag-chip">Peer &amp; Safe Voice</span>
            </div>
            <p style="font-size:14.5px; color:var(--ink-muted); margin-top:8px;">Disability &amp; Neurodiversity Staff Networks, Allyship sessions &amp; FTSU Guardians.</p>
            <div class="support-tile-detail"><strong>Manager action:</strong> Protect roster time so staff can join network events and turn policy into lived team culture.</div>
          </div>
        </div>
      `
    },

    // 24. Hidden Budget & Funding Wins (from 1 Dec SfL Strategy!)
    {
      section: 'MANAGER BUDGET SAVERS',
      hudTitle: 'HIDDEN NHS FUNDING WINS',
      transition: 'push',
      notes: `[56:45 – 57:45 · THREE BUDGET GEMS]\nSAY: "Three funding wins most managers don’t realise exist:\n1. Access to Work 6-week rule: 100% DWP-funded equipment & software for new starters or promoted staff in their first 6 weeks — zero cost to your ward — plus 100% funded neurodiversity coaching at any time.\n2. £724 per Functional Skills aim with zero Trust Apprenticeship Levy deduction.\n3. £150 a month in Learning Support Funding when apprentices need dyslexia, ADHD or dyscalculia coaching — again, £0 off your ward budget."`,
      html: () => `
        <h2 class="slide-title" style="font-size:46px; margin-top: 14px;">Funding most NHS managers don’t know exists</h2>
        <div class="funding-grid">
          <div class="funding-card top-red">
            <div>
              <div class="mono-eyebrow text-red">01 · ACCESS TO WORK (6-WEEK RULE)</div>
              <div style="font-size:74px; font-weight:700; letter-spacing:-0.05em; color:var(--red); margin:24px 0 8px; line-height:0.95;" data-count-to="100" data-suffix="%">100%</div>
              <div style="font-size:18px; font-weight:700;">DWP-funded (£0 Trust cost)</div>
            </div>
            <p style="font-size:15px; line-height:1.45; color:var(--ink-muted);">New starters or newly promoted staff applying within <strong>6 weeks</strong> get 100% funded assistive tech — plus <strong>100% funded ADHD/dyslexia coaching</strong> at any point in service.</p>
          </div>

          <div class="funding-card top-green">
            <div>
              <div class="mono-eyebrow text-green">02 · APPRENTICE FUNCTIONAL SKILLS</div>
              <div style="font-size:74px; font-weight:700; letter-spacing:-0.05em; color:var(--green); margin:24px 0 8px; line-height:0.95;">£724</div>
              <div style="font-size:18px; font-weight:700;">per aim (£0 Levy deduction)</div>
            </div>
            <p style="font-size:15px; line-height:1.45; color:var(--ink-muted);">19+ apprentices can opt in to Maths &amp; English on their training plan with <strong>zero cost to your ward or Levy pot</strong> — unlocking Band 4/5 &amp; Registered Nurse (RN) progression.</p>
          </div>

          <div class="funding-card top-blue">
            <div>
              <div class="mono-eyebrow" style="color:var(--blue);">03 · LEARNING SUPPORT FUNDING</div>
              <div style="font-size:74px; font-weight:700; letter-spacing:-0.05em; color:var(--blue); margin:24px 0 8px; line-height:0.95;">£150<span style="font-size:28px;">/mo</span></div>
              <div style="font-size:18px; font-weight:700;">dedicated support (£0 Levy)</div>
            </div>
            <p style="font-size:15px; line-height:1.45; color:var(--ink-muted);">Already-funded <strong>CognAssist</strong> screening + monthly ILP support unlocks £150/month for apprentices with dyslexia, ADHD, or dyscalculia.</p>
          </div>
        </div>
      `
    },

    // 25. Promoting Skills for Life (Referral Engine)
    {
      section: 'PROMOTING SKILLS FOR LIFE',
      hudTitle: 'SKILLS FOR LIFE REFERRAL HUB',
      transition: 'zoom',
      notes: `[57:45 – 58:30 · SKILLS FOR LIFE REFERRAL HUB]\nSAY: "Here’s our home team — Taniya, Jayne and me in Oxford Health L&D Skills for Life! Whether it’s a quick 6-to-10-week Entry 3 confidence win, Level 1 or 2 Maths and English for Registered Nurse progression, or our Digital Functional Skills trial, send interested staff to functionalskills@oxfordhealth.nhs.uk early — 100% online and built around shift patterns."`,
      html: () => `
        <div class="split-stage" style="grid-template-columns: 455px 1fr;">
          <div class="split-left">
            <div class="mono-eyebrow text-muted">OFSTED “GOOD” · APAR EMPLOYER-PROVIDER</div>
            <div style="font-size:78px; font-weight:700; letter-spacing:-0.055em; line-height:0.95; color:var(--red); margin-top:8px;">1-to-1</div>
            <div style="font-size:25px; font-weight:700; letter-spacing:-0.025em; margin-top:6px;">Maths, English &amp; Digital</div>
            <p class="app-desc" style="font-size:15.5px; margin-top:8px;">100% online, shift-friendly, dyslexia-friendly coaching with <strong>Taniya &amp; Abdul</strong> — supported by Jayne.</p>
            <div class="interactive-zone" style="margin-top:14px;">
              <button class="swiss-btn primary" data-copy="functionalskills@oxfordhealth.nhs.uk">functionalskills@oxfordhealth.nhs.uk 📋</button>
            </div>
            <!-- OPTIONAL CARTOON TEAM BADGE — delete this div anytime if no longer needed -->
            <div class="sfl-team-cartoon-wrap" id="sfl-team-cartoon">
              <img src="assets/sfl-team-cartoon.webp" alt="Cartoon illustration of Taniya, Abdul, and Jayne from Oxford Health Skills for Life" />
              <div class="sfl-team-cartoon-footer">
                <svg class="sfl-ant-svg" viewBox="0 0 48 28" width="46" height="27" aria-hidden="true">
                  <!-- Stationary body & 6 legs -->
                  <g class="ant-body" fill="none" stroke="#17161b" stroke-linecap="round" stroke-linejoin="round">
                    <!-- Abdomen & petiole & thorax -->
                    <ellipse cx="10.5" cy="14.5" rx="6.2" ry="4.5" fill="#17161b"/>
                    <circle cx="18.2" cy="15.2" r="1.6" fill="#17161b"/>
                    <ellipse cx="23.5" cy="13.8" rx="3.8" ry="2.7" fill="#17161b"/>
                    <!-- 6 stationary legs firmly planted at y=24.5 -->
                    <polyline points="20.8,15.5 16.5,19.2 13.5,24.5" stroke-width="1.6"/>
                    <polyline points="23.2,16.0 21.8,20.2 20.5,24.5" stroke-width="1.6"/>
                    <polyline points="25.5,15.5 27.6,19.8 29.5,24.5" stroke-width="1.6"/>
                    <!-- Far-side subtle legs -->
                    <polyline points="20.2,14.8 15.2,17.8 11.2,23.2" stroke-width="1.2" opacity="0.65"/>
                    <polyline points="22.8,15.2 24.4,19.5 25.4,24.0" stroke-width="1.2" opacity="0.65"/>
                    <polyline points="25.8,14.8 29.8,18.8 32.5,23.8" stroke-width="1.2" opacity="0.65"/>
                  </g>
                  <!-- Head & antennae (nods gently around neck pivot 28, 13.5) -->
                  <g class="ant-head">
                    <ellipse cx="32.2" cy="12.8" rx="4.2" ry="3.4" fill="#17161b"/>
                    <circle cx="33.8" cy="11.7" r="0.9" fill="#faf9f5"/>
                    <path d="M35.2 10.2 Q38.5 5.2 42.5 6.8" fill="none" stroke="#17161b" stroke-width="1.4" stroke-linecap="round"/>
                    <path d="M34.0 9.6 Q36.2 4.2 39.8 4.4" fill="none" stroke="#17161b" stroke-width="1.4" stroke-linecap="round"/>
                  </g>
                </svg>
                <div class="sfl-team-cartoon-cap">Taniya · Abdul · Jayne — Skills for Life L&amp;D</div>
              </div>
            </div>
          </div>

          <div class="split-right" style="height:auto;">
            <div class="mac-win">
              <div class="mac-bar">
                <div class="mac-dots"><span></span><span></span><span></span></div>
                <span>skills_for_life_referral_hub.app</span>
                <span>69% COMPLETION · 82% L2 MATHS PASS</span>
              </div>
              <div class="mac-body" style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
                <div style="background:#faf9f5; border:1px solid var(--hairline-light); border-top:3px solid var(--red); padding:16px;">
                  <div class="mono-eyebrow text-red">FAST-TRACK CONFIDENCE</div>
                  <div style="font-size:19px; font-weight:700; margin-top:6px;">Entry 3 Maths (6–10 wks)</div>
                  <p style="font-size:13.5px; color:var(--ink-muted); margin-top:6px; line-height:1.42;">Quick, recognised qualification for Band 2/3 staff and CareNotes/drug-calc confidence — fastest win before L1/L2.</p>
                </div>

                <div style="background:#faf9f5; border:1px solid var(--hairline-light); border-top:3px solid var(--green); padding:16px;">
                  <div class="mono-eyebrow text-green">CAREER UNLOCK</div>
                  <div style="font-size:19px; font-weight:700; margin-top:6px;">Level 1 &amp; 2 Maths / English</div>
                  <p style="font-size:13.5px; color:var(--ink-muted); margin-top:6px; line-height:1.42;">Prerequisite for Nursing Associate, RN, and Level 5 apprenticeships. Refer early before cohorts close!</p>
                </div>

                <div style="background:#faf9f5; border:1px solid var(--hairline-light); border-top:3px solid var(--blue); padding:16px;">
                  <div class="mono-eyebrow" style="color:var(--blue);">TRUST TRIAL</div>
                  <div style="font-size:19px; font-weight:700; margin-top:6px;">Digital Functional Skills</div>
                  <p style="font-size:13.5px; color:var(--ink-muted); margin-top:6px; line-height:1.42;">Hands-on confidence with M365, Teams, Outlook Dictate/Read Aloud, HealthRoster, and online safety.</p>
                </div>

                <div style="background:#faf9f5; border:1px solid var(--hairline-light); border-top:3px solid var(--ink); padding:16px;">
                  <div class="mono-eyebrow text-muted">YOUTH &amp; RETENTION</div>
                  <div style="font-size:19px; font-weight:700; margin-top:6px;">18–24 Starters &amp; 10% Study</div>
                  <p style="font-size:13.5px; color:var(--ink-muted); margin-top:6px; line-height:1.42;">Embed into Band 2 HCSW onboarding and protect 10% off-the-job study hours so learners finish strong.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      `
    },

    // 26. Everyday Inclusive Habits (Pill Grid — Brandon S21)
    {
      section: 'QUICK WINS',
      hudTitle: '26 ZERO-COST HABITS',
      transition: 'rise',
      notes: `[58:30 – 58:45 · PUNCHY 26-HABIT VISUAL WALL]\nSAY: "Twenty-six zero-cost habits sitting right in your M365 toolkit and 1-to-1s. Don’t try all twenty-six on Monday — you only need ONE."`,
      html: () => `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-top: 18px;">
          <h2 style="font-size:46px; font-weight:700; letter-spacing:-0.04em; line-height:1.08;">
            Small habits that remove<br/>
            <span class="text-red">friction for everyone.</span>
          </h2>
          <div style="text-align:right;">
            <div style="font-size:40px; font-weight:700; color:var(--red); line-height:1;">£0 Cost</div>
            <div style="font-size:34px; font-weight:700; color:var(--ink); line-height:1.15; margin-top:4px;">5 Minutes</div>
            <div style="font-family:var(--font-mono); font-size:11px; color:var(--ink-muted); letter-spacing:0.12em; margin-top:6px;">BUILT INTO M365, TEAMS &amp; 1-TO-1S</div>
          </div>
        </div>
        <div class="lang-grid">
          ${QUICK_HABITS.map(h => `<span class="lang-pill">${h}</span>`).join('')}
        </div>
      `
    },

    // 27. Closing Manifesto (Brandon S39 Floating Orbit, 2 steps)
    {
      hudTitle: 'DESIGN FOR THE EDGES',
      transition: 'zoom',
      hideHeader: true,
      steps: 2,
      notes: `[58:45 – 59:00 · CLOSING MANIFESTO]\nSAY: "Remember our core rule:"\n[STEP 1]: "Design for the edges, and you unlock the whole team."\n[STEP 2]: "Clear systems, safe spaces, high standards for everyone."`,
      html: () => `
        <div class="s39-orbit">
          ${closingOrbitHtml()}
          <div class="s39-step" data-step="0">
            <div class="mono-eyebrow text-muted" style="margin-bottom:16px;">YOUR MONDAY START</div>
            <h1 style="font-size:84px; font-weight:700; letter-spacing:-0.045em; line-height:1.02;">
              Design for the edges,<br/>
              <span class="text-red">unlock the whole team!</span>
            </h1>
          </div>
          <div class="s39-step" data-step="1">
            <h1 style="font-size:66px; font-weight:700; letter-spacing:-0.045em; line-height:1.06;">
              Clear systems, safe spaces,<br/>
              <span class="text-red">high standards for all.</span>
            </h1>
            <div class="hero-meta" style="justify-content:center; margin-top:28px;">
              <span>Abdul Saboor</span>
              <span>Skills for Life</span>
              <span>functionalskills@oxfordhealth.nhs.uk</span>
            </div>
          </div>
        </div>
      `,
      onStep: (el, step) => {
        el.querySelectorAll('.s39-step').forEach((s, i) => s.classList.toggle('is-active', i === step));
      }
    },

    // 28. Commitment & 60-Second Feedback (Brandon S40 Finale)
    {
      section: 'NEXT STEPS',
      hudTitle: 'ONE COMMITMENT & FEEDBACK',
      transition: 'blinds',
      notes: `[59:00 – 60:00 · ONE COMMITMENT & 60-SECOND QR SURVEY]\nSAY: "Last 60 seconds — don’t leave empty-handed! Click your favourite Monday habit on the left and drop it straight into Teams chat, then point your phone camera at that QR code (or click the link in chat) for our 60-second feedback form.\n\nThank you so much for jumping in today — email us anytime at functionalskills@oxfordhealth.nhs.uk!"\n\n[PAUSE · COHORT CONTRIBUTION — Watch Monday commitments & live MS Forms responses roll in!]`,
      html: () => `
        <div class="hire-grid" style="grid-template-columns: 1.15fr 0.85fr; gap: 60px;">
          <div style="padding-left: 14px;">
            <h2 class="slide-title" style="font-size:48px;">Pick your Monday habit</h2>
            <p style="font-size:15px; color:var(--ink-muted); margin-top:8px;">Click any commitment to copy it straight into the Teams chat:</p>
            <div class="hire-rows interactive-zone" id="habit-rows" style="margin-top:18px;">
              <button class="habit-row" data-copy="My Monday habit: Send meeting agendas 48h early with 3 bold action bullets."><span>01</span>Send agendas 48h early + 3 bold actions</button>
              <button class="habit-row" data-copy="My Monday habit: Ask 'What helps you do your best work?' in my next 1-to-1."><span>02</span>Ask “What helps you do your best work?”</button>
              <button class="habit-row" data-copy="My Monday habit: Flag 6-week Access to Work & Wellbeing Passports in inductions."><span>03</span>Flag 6-week Access to Work &amp; Passports</button>
              <button class="habit-row" data-copy="My Monday habit: Refer interested staff early to Skills for Life (Entry 3–L2)."><span>04</span>Warm-refer staff to Skills for Life early</button>
            </div>
            <div class="interactive-zone" style="margin-top:22px; display:flex; align-items:center; gap:14px; flex-wrap:wrap;">
              <button class="swiss-btn primary" data-copy="functionalskills@oxfordhealth.nhs.uk" style="font-size:14px; padding:11px 18px;">functionalskills@oxfordhealth.nhs.uk 📋</button>
              <span id="copy-toast" style="font-family:var(--font-mono); font-size:12px; color:var(--green); font-weight:600;"></span>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap: 30px;">
            <div>
              <div class="hire-stat-big text-red" style="font-size:96px;" data-count-to="100" data-suffix="%">100%</div>
              <div class="hire-stat-sub">practical tools · zero jargon · ready Monday</div>
            </div>
            <div class="qr-card interactive-zone">
              <div id="feedback-qr-box" style="width:110px; height:110px; flex-shrink:0;"></div>
              <div>
                <div class="mono-eyebrow text-red">60-SECOND FEEDBACK</div>
                <div style="font-size:18px; font-weight:700; margin-top:4px;">How was today’s session?</div>
                <p id="feedback-url-label" style="font-size:12.5px; color:var(--ink-muted); margin-top:4px;">Link pasted in Teams chat</p>
                <button class="swiss-btn" id="open-survey-btn" style="margin-top:10px;">Preview 5 Questions</button>
              </div>
            </div>
          </div>
        </div>
      `
    }
  ];

  // Interactive Hooks for all slides
  window.DeckHooks = window.DeckHooks || {};
  window.DeckHooks.initAll = function (root, cfg) {
    // 1. Slide 3: Manager Pulse Check
    const pulseToast = (word, zone) => {
      const target = root.querySelector(`#pulse-z-${zone}`);
      if (!target || !word.trim()) return;
      const span = document.createElement('span');
      span.className = 'dropped-tag';
      span.textContent = word.trim();
      target.appendChild(span);
    };
    root.querySelectorAll('#pulse-chips .swiss-chip').forEach(btn => {
      btn.addEventListener('click', () => pulseToast(btn.dataset.word, btn.dataset.zone));
    });
    const pulseInput = root.querySelector('#pulse-input');
    const pulseSel = root.querySelector('#pulse-zone-sel');
    root.querySelector('#pulse-add-btn')?.addEventListener('click', () => {
      pulseToast(pulseInput.value, pulseSel.value);
      pulseInput.value = '';
      pulseInput.focus();
    });
    pulseInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        pulseToast(pulseInput.value, pulseSel.value);
        pulseInput.value = '';
      }
    });
    root.querySelector('#pulse-reset-btn')?.addEventListener('click', () => {
      ['high', 'mid', 'low'].forEach(z => {
        const el = root.querySelector(`#pulse-z-${z}`);
        if (el) el.innerHTML = '';
      });
    });

    // 2. Slide 8: 15-Second Cognitive Load Lab (Covered until start + in-text highlights)
    let simTimer = null;
    let simSec = 15;
    let simMode = 'unadapted';
    const simBadge = root.querySelector('#sim-timer-badge');
    const simToasts = root.querySelector('#sim-toasts');
    const simStartBtn = root.querySelector('#sim-start-btn');
    const simAnsBox = root.querySelector('#sim-answer-box');
    const simCover = root.querySelector('#sim-cover');
    const simWall = root.querySelector('#sim-wall-text');
    const simUnadapted = root.querySelector('#sim-panel-unadapted');
    const simInclusive = root.querySelector('#sim-panel-inclusive');
    const mockAlerts = {
      12: 'Teams · Urgent: Bed huddle moved to 14:15!',
      8: 'Outlook · Reminder: Appraisal sign-off overdue',
      4: 'Phone · Ward 2 asking if you got their email?'
    };
    const stopSim = (resetCover = false) => {
      if (simTimer) { clearInterval(simTimer); simTimer = null; }
      if (simStartBtn) simStartBtn.textContent = '▶ Start 15s Challenge';
      if (resetCover) {
        simCover?.classList.remove('is-uncovered');
        simWall?.classList.remove('show-highlights');
        simAnsBox?.classList.remove('is-open');
        if (simToasts) simToasts.innerHTML = '';
        if (simBadge) {
          simBadge.classList.remove('urgent');
          simBadge.textContent = '15s';
        }
      }
    };
    window.SLIDES_1_14[7].onLeave = () => stopSim(true);
    root.querySelectorAll('#sim-mode-tabs .swiss-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        simMode = btn.dataset.mode;
        root.querySelectorAll('#sim-mode-tabs .swiss-btn').forEach(b => b.classList.toggle('active', b === btn));
        if (simUnadapted) simUnadapted.style.display = simMode === 'unadapted' ? 'block' : 'none';
        if (simInclusive) simInclusive.style.display = simMode === 'inclusive' ? 'block' : 'none';
        if (simMode === 'inclusive' && simToasts) simToasts.innerHTML = '';
      });
    });
    simStartBtn?.addEventListener('click', () => {
      if (simTimer) { stopSim(false); return; }
      simMode = 'unadapted';
      root.querySelectorAll('#sim-mode-tabs .swiss-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === 'unadapted'));
      if (simUnadapted) simUnadapted.style.display = 'block';
      if (simInclusive) simInclusive.style.display = 'none';
      simCover?.classList.add('is-uncovered');
      simWall?.classList.remove('show-highlights');
      simAnsBox?.classList.remove('is-open');
      simSec = 15;
      if (simToasts) simToasts.innerHTML = '';
      simBadge.classList.remove('urgent');
      simBadge.textContent = '15s';
      simStartBtn.textContent = '⏹ Stop Timer';
      simTimer = setInterval(() => {
        simSec -= 1;
        simBadge.textContent = simSec > 0 ? `${simSec}s` : 'TIME UP';
        if (simSec <= 5) simBadge.classList.add('urgent');
        if (simMode === 'unadapted' && mockAlerts[simSec] && simToasts) {
          const d = document.createElement('div');
          d.className = 'sim-toast';
          d.textContent = mockAlerts[simSec];
          simToasts.appendChild(d);
        }
        if (simSec <= 0) {
          stopSim(false);
          simAnsBox?.classList.add('is-open');
        }
      }, 1000);
    });
    root.querySelector('#sim-answer-btn')?.addEventListener('click', () => {
      simCover?.classList.add('is-uncovered');
      const nowShown = simWall?.classList.toggle('show-highlights');
      simAnsBox?.classList.toggle('is-open', !!nowShown);
    });

    // 3. Slide 10: Interactive Truth Table
    root.querySelectorAll('#truth-table .truth-row').forEach(row => {
      row.addEventListener('click', () => {
        const revealed = row.dataset.revealed === '1';
        const cells = row.querySelectorAll('td');
        if (!revealed) {
          row.dataset.revealed = '1';
          cells[1].innerHTML = `<span class="truth-badge ${row.dataset.type === 'true' ? 'is-true' : 'is-myth'}">${row.dataset.verdict}</span>`;
          cells[2].textContent = row.dataset.note;
          cells[2].style.color = 'var(--ink)';
        } else {
          row.dataset.revealed = '0';
          cells[1].innerHTML = `<span class="truth-badge is-hidden-tag">Reveal →</span>`;
          cells[2].textContent = 'Click row to check';
          cells[2].style.color = 'var(--ink-muted)';
        }
      });
    });

    // 4. Slide 12: Exclusive Big Spotlight Four Pillars
    const pillarsData = [
      {
        num: '01',
        tag: 'PILLAR 01 · AMY EDMONDSON (1999)',
        title: 'Psychological Safety',
        img: 'assets/pillar-safety.webp',
        alt: 'Psychological safety in a clinical supervision meeting',
        theory: 'Staff raise barriers, errors, and questions early without fear of shame or blame.',
        suggestion: 'Normalise saying <strong>“What helps you do your best work?”</strong> or <em>“I learn better with a checklist”</em> from day one of induction — so people never wait until crisis point.'
      },
      {
        num: '02',
        tag: 'PILLAR 02 · ROSE & MEYER (2002)',
        title: 'Universal Design (UDL)',
        img: 'assets/pillar-udl.webp',
        alt: 'Universal Design curb-cut inclusive NHS workplace',
        theory: 'Design workflows for varied minds upfront instead of bolting on emergency fixes later.',
        suggestion: 'Build <strong>48-hour agendas, bold action bullets, and clear templates</strong> into every team routine — cutting cognitive friction for the entire ward at once.'
      },
      {
        num: '03',
        tag: 'PILLAR 03 · EQUALITY ACT 2010',
        title: 'Anticipatory Duty',
        img: 'assets/pillar-adjustments.webp',
        alt: 'Anticipatory reasonable adjustments and wellbeing passport',
        theory: 'Legal and ethical duty triggered by functional day-to-day need — never waiting on a GP label.',
        suggestion: 'Put <strong>£0 tweaks live on Monday morning</strong> and capture them in a portable <strong>Health &amp; Wellbeing Passport</strong> so staff never have to re-explain on rotation.'
      },
      {
        num: '04',
        tag: 'PILLAR 04 · PROFESSOR MICHAEL WEST',
        title: 'Compassionate Culture',
        img: 'assets/pillar-compassion.webp',
        alt: 'Compassionate leadership retaining skilled NHS staff',
        theory: 'Curiosity over blame protects patient safety, dignity, and long-term NHS retention.',
        suggestion: 'When slips happen, pause and ask: <strong>“What in our workflow set this person up to stumble?”</strong> before ever jumping to informal capability.'
      }
    ];
    let activePillar = null;
    const renderPillarStage = () => {
      const stage = root.querySelector('#pillar-stage');
      if (!stage) return;
      root.querySelectorAll('#pillar-tabs .pillar-tab').forEach((btn, i) => {
        btn.classList.toggle('is-active', activePillar === i);
      });
      if (activePillar === null) {
        stage.innerHTML = `
          <div class="pillar-overview-grid">
            ${pillarsData.map((p, idx) => `
              <div class="pillar-overview-card" data-pillar-card="${idx}">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="mono-eyebrow text-red">${p.tag}</span>
                  <span style="font-family:var(--font-mono); font-size:12px; font-weight:700; color:var(--green);">Click to expand big →</span>
                </div>
                <div style="font-size:28px; font-weight:700; letter-spacing:-0.03em; margin-top:8px;">${p.num} · ${p.title}</div>
                <p style="font-size:16px; color:var(--ink-muted); line-height:1.45; margin-top:6px;">${p.theory}</p>
              </div>
            `).join('')}
          </div>
        `;
        stage.querySelectorAll('[data-pillar-card]').forEach(c => {
          c.addEventListener('click', (e) => {
            e.stopPropagation();
            activePillar = parseInt(c.dataset.pillarCard, 10);
            renderPillarStage();
          });
        });
      } else {
        const p = pillarsData[activePillar];
        stage.innerHTML = `
          <div class="pillar-spotlight-card">
            <div class="pillar-spotlight-img-wrap">
              <img src="${p.img}" alt="${p.alt}" />
            </div>
            <div class="pillar-spotlight-body">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
                <span class="mono-eyebrow bar-red text-red">${p.tag}</span>
                <button class="swiss-btn" id="pillar-close-btn" style="padding:5px 10px; font-size:11px;">Overview</button>
              </div>
              <h3 class="pillar-spotlight-title">${p.num} · ${p.title}</h3>
              <p class="pillar-spotlight-theory">${p.theory}</p>
              <div class="pillar-spotlight-suggestion">${p.suggestion}</div>
            </div>
          </div>
        `;
        stage.querySelector('#pillar-close-btn')?.addEventListener('click', (e) => {
          e.stopPropagation();
          activePillar = null;
          renderPillarStage();
        });
      }
    };
    root.querySelectorAll('#pillar-tabs .pillar-tab').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.dataset.pillar, 10);
        activePillar = (activePillar === idx) ? null : idx;
        renderPillarStage();
      });
    });
    renderPillarStage();

    // 5. Slide 14: Tall & Scannable Inclusive Comms Rewriter
    const commsData = {
      email: {
        after: {
          title: 'Action-First, Low Cognitive Load Email',
          badge: '✓ INCLUSIVE VERSION',
          subject: 'Subject: ACTION NEEDED by Thu 15:00 — 2 Rota Gaps on Page 1',
          html: `
            <p>Hi team — two quick checks needed for next week’s ward rota:</p>
            <ul>
              <li><strong>Action needed (by Thu 15:00):</strong> Open Page 1 of the attached sheet and reply with any availability for the <strong>2 yellow highlighted gaps</strong>.</li>
              <li><strong>No action needed:</strong> Pages 2–4 are reference only for next month.</li>
            </ul>
          `,
          takeaway: '✓ Clear subject · Bold deadline · Single concrete ask · Exact page guide'
        },
        before: {
          title: 'Buried Ask & Ambiguous Wall of Text',
          badge: '✕ HIGH COGNITIVE LOAD',
          subject: 'Subject: FW: Governance & Q4 Planning Updates / Rota',
          html: `
            <p>“Hi all, following on from Tuesday’s governance catch-up attached are several updated spreadsheets for Q4 staffing and planning alongside some reminders from Ops — please take a proper look through everything asap and let me know your thoughts when you get a chance, thanks.”</p>
          `,
          takeaway: '✕ No clear deadline · Multiple vague files · Forces working-memory guessing'
        }
      },
      feedback: {
        after: {
          title: 'Specific, Safe & Side-by-Side Coaching Model',
          badge: '✓ INCLUSIVE VERSION',
          subject: '1-to-1 Supervision Note · Written Reports',
          html: `
            <p>“Your clinical assessment on Ward 4 was thorough and kept the patient really safe. For the written summary, try using these <strong>3 headings</strong>:</p>
            <ul>
              <li><strong>1. Situation</strong> (2 lines) · <strong>2. Risk</strong> (bullet) · <strong>3. Next Step</strong> (who &amp; when)</li>
            </ul>
            <p>Here is a worked example side-by-side — let’s adapt it together in Outlook.”</p>
          `,
          takeaway: '✓ Affirms strength first · Visual structure · Reduces masking & anxiety'
        },
        before: {
          title: 'Vague Critique (Triggers Shame & Masking)',
          badge: '✕ HIGH COGNITIVE LOAD',
          subject: '1-to-1 Supervision Note · Performance Warning',
          html: `
            <p>“Your written reports are still too disorganised and hard to follow. Several senior staff mentioned them again this week. You really need to pay closer attention to structure, tone and spelling going forward.”</p>
          `,
          takeaway: '✕ Zero actionable model · Blurs effort vs workflow · Erodes psychological safety'
        }
      },
      meeting: {
        after: {
          title: 'Predictable & Accessible Teams Invite',
          badge: '✓ INCLUSIVE VERSION',
          subject: 'Invite: Community Hub Sync (25 mins) · Agenda Sent 48h Ahead',
          html: `
            <ul>
              <li><strong>3 Agenda Items Attached:</strong> 1) Discharge flow, 2) Duty cover, 3) Quick wins.</li>
              <li><strong>Participation:</strong> Share thoughts aloud OR drop points in Teams chat — zero cold-calling.</li>
              <li><strong>Follow-up:</strong> Cameras optional if fatigued; 3 bold action bullets sent within 24h.</li>
            </ul>
          `,
          takeaway: '✓ Prep time protected · Multi-modal participation · Written recap stops errors'
        },
        before: {
          title: 'Surprise Ambush Meeting Invite',
          badge: '✕ HIGH COGNITIVE LOAD',
          subject: 'Invite: Quick Team Sync @ 14:00 (Today)',
          html: `
            <p>“Dial in at 2pm for a quick catch-up — no agenda attached. Going round the table one by one for verbal updates, live mental numbers review, and fast verbal actions given only at the end with no follow-up note.”</p>
          `,
          takeaway: '✕ Triggers acute anxiety · Excludes slow processors · Actions get lost by 3pm'
        }
      }
    };
    let commsScene = 'email';
    let commsMode = 'after';
    const renderComms = () => {
      const box = root.querySelector('#comms-output');
      if (!box) return;
      const item = commsData[commsScene][commsMode];
      const badgeCls = commsMode === 'after' ? 'is-true' : 'is-myth';
      box.innerHTML = `
        <div class="comms-box ${commsMode === 'after' ? 'is-after' : 'is-before'}">
          <div>
            <div class="comms-hdr-row">
              <div class="comms-title-lg">${item.title}</div>
              <span class="truth-badge ${badgeCls}">${item.badge}</span>
            </div>
            <div class="comms-subject" style="margin-top:12px;">${item.subject}</div>
            <div class="comms-content-lg" style="margin-top:14px;">${item.html}</div>
          </div>
          <div class="comms-takeaway">${item.takeaway}</div>
        </div>
      `;
    };
    root.querySelectorAll('#comms-scene-tabs .swiss-btn').forEach(b => {
      b.addEventListener('click', () => {
        root.querySelectorAll('#comms-scene-tabs .swiss-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        commsScene = b.dataset.scene;
        renderComms();
      });
    });
    root.querySelectorAll('#comms-mode-tabs .swiss-btn').forEach(b => {
      b.addEventListener('click', () => {
        root.querySelectorAll('#comms-mode-tabs .swiss-btn').forEach(x => x.classList.remove('green', 'primary'));
        commsMode = b.dataset.mode;
        b.classList.add(commsMode === 'after' ? 'green' : 'primary');
        renderComms();
      });
    });
    renderComms();

    // 6. Slide 15: Reasonable Adjustments Visual Tweak Carousel
    const adjData = {
      reports: {
        pathway: 'NHS Pathway: Health & Wellbeing Passport + Access to Work (DWP 100% funded within 6 weeks of new role!).',
        tweaks: [
          {
            title: 'Tweak 1 (£0) · Built-in Word & Outlook Dictate + Read Aloud',
            desc: 'Free on every Trust Windows laptop — speak clinical notes first, then hear your draft read back to catch skipped words.',
            visualHtml: `
              <div class="ui-shot">
                <div class="ui-shot-ribbon"><span>Microsoft Word · Oxford Health NHS Laptop (M365)</span><span>HOME TAB</span></div>
                <div class="ui-shot-toolbar">
                  <span class="ui-tool-pill">Paste</span>
                  <span class="ui-tool-pill">Heading 1</span>
                  <span class="ui-tool-pill hi-blue">🎙 Dictate</span>
                  <span class="ui-tool-pill hi-green">🔊 Read Aloud</span>
                  <span class="ui-tool-pill">Immersive Reader</span>
                </div>
                <div class="ui-shot-canvas">
                  <div class="ui-card" style="flex:1; justify-content:space-between;">
                    <h5>LIVE VOICE-TO-TEXT SHIFT HANDOVER DRAFT</h5>
                    <p style="font-size:14.5px; line-height:1.5;"><em>“Patient calmer after morning walk with support worker. Agreed to attend afternoon OT music group at 14:00. Follow-up bloods booked for Friday.”</em></p>
                    <div style="display:flex; justify-content:space-between; align-items:center; background:#eff6ff; padding:7px 11px; border-radius:4px; border-left:3px solid #2563eb;">
                      <span style="font-size:12px; font-weight:700; color:#1d4ed8;">🎙 Dictation active — 3x faster than cold typing</span>
                      <span style="font-size:12px; font-weight:700; color:#15803d;">🔊 Play back before saving to CareNotes</span>
                    </div>
                  </div>
                </div>
              </div>
            `
          },
          {
            title: 'Tweak 2 (£0) · 3-Heading Report Template + Worked Example',
            desc: 'Never hand a colleague a blank page — pair a clear 3-box skeleton beside one completed NHS worked model.',
            visualHtml: `
              <div class="ui-shot">
                <div class="ui-shot-ribbon" style="background:#165b48;"><span>Clinical Shift Summary · Standard UDL Template</span><span>SIDE-BY-SIDE MODEL</span></div>
                <div class="ui-shot-canvas">
                  <div class="ui-split-2">
                    <div class="ui-card" style="border-top:3px solid #2563eb;">
                      <h5>BLANK 3-HEADING TEMPLATE</h5>
                      <p><strong>1. Situation:</strong> What happened today? (1–2 lines)</p>
                      <p><strong>2. Safety / Risk:</strong> Any change or alert? (Yes/No + fact)</p>
                      <p><strong>3. Next Step:</strong> Who does what by when?</p>
                      <p style="margin-top:auto; font-size:11.5px; color:#64748b;">No essay guessing · Same headings every shift</p>
                    </div>
                    <div class="ui-card" style="border-top:3px solid #16a34a; background:#f0fdf4;">
                      <h5>WORKED EXAMPLE (OAK WARD)</h5>
                      <p><strong>1. Situation:</strong> J.S. slept 6h; took morning meds at 08:30 with no nausea.</p>
                      <p><strong>2. Safety / Risk:</strong> Low appetite at breakfast; fluids encouraged (600ml).</p>
                      <p><strong>3. Next Step:</strong> Day HCSW to re-offer lunch &amp; log chart at 13:00.</p>
                      <p style="margin-top:auto; font-size:11.5px; color:#15803d; font-weight:700;">✓ Clear, brief, zero jargon, audit-ready</p>
                    </div>
                  </div>
                </div>
              </div>
            `
          },
          {
            title: 'Tweak 3 (£0) · Soft Cream Background & Protected Proofing Buffer',
            desc: 'Switching harsh white Word pages to soft cream cuts visual glare; adding a 15-min review check prevents rushing errors.',
            visualHtml: `
              <div class="ui-shot">
                <div class="ui-shot-ribbon" style="background:#334155;"><span>Word · Design &gt; Page Colour + Review Buffer</span><span>VISUAL STRESS RELIEF</span></div>
                <div class="ui-shot-canvas">
                  <div class="ui-split-2">
                    <div class="ui-card" style="background:#ffffff; border-left:4px solid #ef4444;">
                      <h5 style="color:#b91c1c;">BEFORE · HARSH PURE WHITE</h5>
                      <p style="font-size:13.5px; line-height:1.5;">Pure #FFFFFF + bright ceiling lights causes words to shimmer or “swim” for many dyslexic and migraine-prone staff.</p>
                    </div>
                    <div class="ui-card" style="background:#faf3dd; border-left:4px solid #16a34a;">
                      <h5 style="color:#15803d;">AFTER · SOFT CREAM (#FAF3DD) + 15M CHECK</h5>
                      <p style="font-size:13.5px; line-height:1.5;">Warm cream page colour + 12pt Arial/Inter + 15-minute quiet proofing slot before final clinical sign-off.</p>
                    </div>
                  </div>
                </div>
              </div>
            `
          }
        ]
      },
      sensory: {
        pathway: 'NHS Pathway: Occupational Health sensory assessment + Centre-delegated exam ear defenders & supervised breaks.',
        tweaks: [
          {
            title: 'Tweak 1 (£0) · Bookable Quiet Pod or Side Room for Admin Blocks',
            desc: 'Protect a quiet glass pod or clinic side room so intense report-writing happens away from corridor chatter and call bells.',
            visualHtml: `
              <img class="adj-visual-img" src="assets/adj-quiet-pod.webp" alt="Calm bookable NHS quiet admin pod off hospital corridor" />
              <div class="adj-img-caption-pill">✓ QUIET ADMIN POD · RESERVED FOR CLINICAL NOTES &amp; AUDITS</div>
            `
          },
          {
            title: 'Tweak 2 (£0–£20) · Discreet Acoustic Ear Loops During Non-Clinical Admin',
            desc: 'Allow discreet acoustic ear loops or over-ear defenders when typing notes in busy shared admin hubs.',
            visualHtml: `
              <img class="adj-visual-img" src="assets/adj-ear-loops.webp" alt="Discreet acoustic ear loops beside laptop and NHS lanyard" />
              <div class="adj-img-caption-pill">✓ ACOUSTIC EAR LOOPS · REDUCES OPEN-PLAN STATIC WITHOUT ISOLATION</div>
            `
          },
          {
            title: 'Tweak 3 (£0) · Natural Daylight Desk & Switch Off Harsh Strip Glare',
            desc: 'Seat sensory-sensitive colleagues beside natural windows with a warm task lamp rather than directly beneath buzzing strips.',
            visualHtml: `
              <img class="adj-visual-img" src="assets/adj-natural-light.webp" alt="NHS office desk beside bright natural window away from overhead glare" />
              <div class="adj-img-caption-pill">✓ WINDOW DESK + TASK LAMP · ZERO GLARE &amp; FEWER SENSORY HEADACHES</div>
            `
          }
        ]
      },
      meetings: {
        pathway: 'NHS Pathway: Universal team standard — cuts cognitive anxiety and missed actions across the entire hub.',
        tweaks: [
          {
            title: 'Tweak 1 (£0) · 48-Hour 3-Item Agenda (Zero Cold-Calling)',
            desc: 'Send 3 clear prompts 48 hours early so thinkers who process deeply aren’t ambushed round the table.',
            visualHtml: `
              <div class="ui-shot">
                <div class="ui-shot-ribbon" style="background:#0f766e;"><span>Outlook Calendar Invite · Community Hub Huddle</span><span>SENT 48H AHEAD</span></div>
                <div class="ui-shot-canvas">
                  <div class="ui-card" style="flex:1; justify-content:space-between;">
                    <h5>THURSDAY 09:30 AGENDA · 3 ITEMS ONLY</h5>
                    <p><strong>1. Discharges:</strong> Two patients ready for home-visit handover (Sam leading).</p>
                    <p><strong>2. Duty Roster:</strong> Evening cover check for Saturday 21 Dec.</p>
                    <p><strong>3. Quick Win:</strong> One thing slowing admin down this week.</p>
                    <div style="background:#ecfdf5; border-left:3px solid #165b48; padding:6px 10px; font-size:12px; font-weight:700; color:#165b48;">✓ No surprise cold-calling · Written thoughts in Teams chat always welcome</div>
                  </div>
                </div>
              </div>
            `
          },
          {
            title: 'Tweak 2 (£0) · Teams Live Captions + Chat Replies Enabled',
            desc: 'One click turns on live captions and lets colleagues respond in written chat without fighting over fast audio.',
            visualHtml: `
              <div class="ui-shot">
                <div class="ui-shot-ribbon" style="background:#4f46e5;"><span>Microsoft Teams · Live Meeting Accessibility</span><span>CAPTIONS ON</span></div>
                <div class="ui-shot-canvas">
                  <div class="ui-split-2" style="grid-template-columns:1.3fr 0.7fr;">
                    <div class="ui-card" style="background:#1e293b; color:#f8fafc; justify-content:space-between;">
                      <h5 style="color:#38bdf8;">LIVE VIDEO STAGE</h5>
                      <p style="color:#cbd5e1; font-size:12.5px;">Cameras optional · Calm pacing</p>
                      <div style="background:#0f172a; border:1px solid #334155; padding:8px 10px; border-radius:4px; font-size:12.5px; color:#f8fafc;">
                        <strong style="color:#38bdf8;">CC Live Captions:</strong> “Marcus — feel free to drop your Ward 4 figures into chat rather than reading out loud.”
                      </div>
                    </div>
                    <div class="ui-card">
                      <h5>MEETING CHAT</h5>
                      <p><strong>Marcus:</strong> Happy to lead Ward 4 prep — checklist attached ✓</p>
                      <p style="color:#15803d; font-weight:700; margin-top:auto;">Multi-modal input works for everyone!</p>
                    </div>
                  </div>
                </div>
              </div>
            `
          },
          {
            title: 'Tweak 3 (£0) · 24-Hour 3-Bullet Action Recap (Who / What / When)',
            desc: 'Replace long minutes with a 3-line summary table showing exact owner and deadline.',
            visualHtml: `
              <div class="ui-shot">
                <div class="ui-shot-ribbon" style="background:#17161b;"><span>Teams Recap Post · Action-First Follow-Up</span><span>WITHIN 24H</span></div>
                <div class="ui-shot-canvas">
                  <div class="ui-card" style="flex:1; justify-content:space-around;">
                    <h5>DECISIONS &amp; ACTIONS (60-SECOND READ)</h5>
                    <div style="display:grid; grid-template-columns:110px 1fr 120px; gap:8px; font-size:13px; border-bottom:1px solid #e2e8f0; padding-bottom:6px; font-weight:700;">
                      <span>WHO</span><span>WHAT</span><span>BY WHEN</span>
                    </div>
                    <div style="display:grid; grid-template-columns:110px 1fr 120px; gap:8px; font-size:13px;">
                      <strong>Sam</strong><span>Upload Oak Ward audit summary</span><span style="color:#15803d; font-weight:700;">Fri 14:00</span>
                    </div>
                    <div style="display:grid; grid-template-columns:110px 1fr 120px; gap:8px; font-size:13px;">
                      <strong>Marcus</strong><span>Send 3-item agenda for next Thursday</span><span style="color:#15803d; font-weight:700;">Tue 09:30</span>
                    </div>
                  </div>
                </div>
              </div>
            `
          }
        ]
      },
      rotas: {
        pathway: 'NHS Pathway: Flexible Working request / Occupational Health shift-pattern guidance.',
        tweaks: [
          {
            title: 'Tweak 1 (£0) · Advance Predictable Rotas (Zero Sudden Shift Flips)',
            desc: 'Publish rotas 4+ weeks ahead and avoid late-to-early whipsaw transitions that wreck sleep and executive focus.',
            visualHtml: `
              <div class="ui-shot">
                <div class="ui-shot-ribbon" style="background:#0369a1;"><span>HealthRoster · Predictable 4-Week Pattern</span><span>ADVANCE NOTICE</span></div>
                <div class="ui-shot-canvas">
                  <div class="ui-card" style="flex:1; justify-content:space-around;">
                    <h5>PROTECTED CIRCADIAN RHYTHM BLOCKS</h5>
                    <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:6px; text-align:center; font-size:12px;">
                      <div style="background:#dbeafe; padding:10px 4px; border-radius:4px;"><strong>MON</strong><br/>Early 07:30</div>
                      <div style="background:#dbeafe; padding:10px 4px; border-radius:4px;"><strong>TUE</strong><br/>Early 07:30</div>
                      <div style="background:#dbeafe; padding:10px 4px; border-radius:4px;"><strong>WED</strong><br/>Early 07:30</div>
                      <div style="background:#f1f5f9; padding:10px 4px; border-radius:4px;"><strong>THU</strong><br/>Rest Day</div>
                      <div style="background:#dcfce7; padding:10px 4px; border-radius:4px;"><strong>FRI</strong><br/>Quiet Admin</div>
                    </div>
                    <p style="font-size:12.5px; color:#0369a1; font-weight:700;">✓ No sudden 21:30-late into 07:00-early flips · Published 4 weeks upfront</p>
                  </div>
                </div>
              </div>
            `
          },
          {
            title: 'Tweak 2 (£0) · 10-Minute Decompression Buffer Between Clinic & Admin',
            desc: 'Protect a brief 10-minute reset gap after intense ward sessions so staff switch gears cleanly without burnout.',
            visualHtml: `
              <img class="adj-visual-img" src="assets/adj-decompression.webp" alt="Calm 10-minute NHS decompression corner between clinical shift and admin" />
              <div class="adj-img-caption-pill">✓ 10-MIN RESET BUFFER · REDUCES TASK-SWITCHING OVERLOAD</div>
            `
          },
          {
            title: 'Tweak 3 (£0) · Colour-Coded Visual Handover Checklist',
            desc: 'Anchor end-of-shift steps with a crisp visual Red / Amber / Green wall card rather than relying on tired memory.',
            visualHtml: `
              <div class="ui-shot">
                <div class="ui-shot-ribbon" style="background:#165b48;"><span>Ward Station · End-of-Shift Visual Checklist</span><span>COLOUR-CODED</span></div>
                <div class="ui-shot-canvas">
                  <div class="ui-card" style="border-left:5px solid #dc2626; background:#fef2f2;"><p><strong>RED · DO FIRST:</strong> Controlled drug count signed by 2 nurses.</p></div>
                  <div class="ui-card" style="border-left:5px solid #d97706; background:#fffbeb;"><p><strong>AMBER · CHECK NEXT:</strong> Log obs &amp; fluid chart on CareNotes.</p></div>
                  <div class="ui-card" style="border-left:5px solid #16a34a; background:#f0fdf4;"><p><strong>GREEN · HANDOVER READY:</strong> Flag 1 priority item for incoming lead.</p></div>
                </div>
              </div>
            `
          }
        ]
      },
      fs: {
        pathway: 'NHS Pathway: Oxford Health Skills for Life (functionalskills@oxfordhealth.nhs.uk) — Entry 3, L1/L2 & Digital.',
        tweaks: [
          {
            title: 'Tweak 1 (£0) · Never Cold-Call Staff to Read Aloud or Do Mental Maths',
            desc: 'Keep ward huddles psychologically safe: use a shared visual screen or volunteer pairing rather than putting anyone on the spot.',
            visualHtml: `
              <div class="ui-shot">
                <div class="ui-shot-ribbon" style="background:#b91c1c;"><span>Safe Huddle Standard · Literacy &amp; Numeracy Confidence</span><span>ZERO EMBARRASSMENT</span></div>
                <div class="ui-shot-canvas">
                  <div class="ui-split-2">
                    <div class="ui-card" style="background:#fef2f2; border-top:3px solid #dc2626;">
                      <h5 style="color:#b91c1c;">✗ TRIGGERS SHAME</h5>
                      <p>“Priya, read page 3 of the policy aloud to the huddle and convert those ml/hr percentages in your head.”</p>
                    </div>
                    <div class="ui-card" style="background:#f0fdf4; border-top:3px solid #16a34a;">
                      <h5 style="color:#15803d;">✓ SAFE TEAM PRACTICE</h5>
                      <p>Share the visual chart on screen, talk through the key figure together, and keep calculators &amp; reference cards normal.</p>
                    </div>
                  </div>
                </div>
              </div>
            `
          },
          {
            title: 'Tweak 2 (£0) · Visual Pocket Quick-Reference Cards',
            desc: 'Laminate simple step-by-step CareNotes icons and unit conversion prompts so every shift member has a reliable memory aid.',
            visualHtml: `
              <div class="ui-shot">
                <div class="ui-shot-ribbon" style="background:#0f766e;"><span>Laminated Pocket Card · Everyday Clinical Maths &amp; CareNotes</span><span>VISUAL MEMORY AID</span></div>
                <div class="ui-shot-canvas">
                  <div class="ui-split-2">
                    <div class="ui-card">
                      <h5>QUICK CONVERSIONS</h5>
                      <p><strong>1,000 ml</strong> = 1 Litre</p>
                      <p><strong>1,000 mg</strong> = 1 g · <strong>1,000 mcg</strong> = 1 mg</p>
                      <p><strong>Rate:</strong> Total Volume ÷ Hours</p>
                    </div>
                    <div class="ui-card">
                      <h5>CARENOTES 3-STEP LOG</h5>
                      <p>1. Click <strong>Progress Note</strong></p>
                      <p>2. Paste <strong>3-Heading Template</strong></p>
                      <p>3. Run <strong>Read Aloud</strong> &amp; Save ✓</p>
                    </div>
                  </div>
                </div>
              </div>
            `
          },
          {
            title: 'Tweak 3 (£0 Levy) · Protect 10% Study Time & Refer Early',
            desc: 'Ring-fence apprenticeship study hours on the roster and refer to Skills for Life early so Pearson exam adjustments are logged upfront.',
            visualHtml: `
              <div class="ui-shot">
                <div class="ui-shot-ribbon" style="background:#17161b;"><span>Skills for Life Referral &amp; Protected Study Block</span><span>82% L2 MATHS PASS RATE</span></div>
                <div class="ui-shot-canvas">
                  <div class="ui-card" style="flex:1; justify-content:space-between;">
                    <h5>WEEKLY APPRENTICE &amp; STAFF STUDY TRACKER</h5>
                    <p><strong>Protected 10% Slot:</strong> Every Friday 13:00–15:30 off-ward online with Taniya &amp; Abdul.</p>
                    <p><strong>Early Access:</strong> Extra 25% time, coloured background, or quiet room declared at enrolment.</p>
                    <div style="background:#ecfdf5; padding:7px 11px; border-left:3px solid #165b48; font-size:12px; font-weight:700; color:#165b48;">Refer anytime: functionalskills@oxfordhealth.nhs.uk (Entry 3 · L1/L2 · Digital)</div>
                  </div>
                </div>
              </div>
            `
          }
        ]
      }
    };
    let activeBarrier = 'reports';
    let activeTweakIdx = 0;
    const renderAdj = () => {
      const d = adjData[activeBarrier];
      const stage = root.querySelector('#adj-stage');
      const path = root.querySelector('#adj-pathway');
      if (!d || !stage || !path) return;
      const tweak = d.tweaks[activeTweakIdx] || d.tweaks[0];
      root.querySelectorAll('#adj-tweak-dots .adj-dot-btn').forEach((dot, i) => {
        dot.classList.toggle('is-active', i === activeTweakIdx);
      });
      stage.innerHTML = `
        <div class="adj-visual-box">${tweak.visualHtml}</div>
        <div class="adj-tweak-meta">
          <div class="adj-tweak-title">${tweak.title}</div>
          <div class="adj-tweak-desc">${tweak.desc}</div>
        </div>
      `;
      path.textContent = d.pathway;
    };
    root.querySelectorAll('#adj-barrier-pills .swiss-btn').forEach(b => {
      b.addEventListener('click', () => {
        root.querySelectorAll('#adj-barrier-pills .swiss-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        activeBarrier = b.dataset.barrier;
        activeTweakIdx = 0;
        renderAdj();
      });
    });
    root.querySelectorAll('#adj-tweak-dots .adj-dot-btn').forEach(dot => {
      dot.addEventListener('click', () => {
        activeTweakIdx = parseInt(dot.dataset.tweak, 10);
        renderAdj();
      });
    });
    root.querySelector('#adj-prev-btn')?.addEventListener('click', () => {
      activeTweakIdx = (activeTweakIdx + 2) % 3;
      renderAdj();
    });
    root.querySelector('#adj-next-btn')?.addEventListener('click', () => {
      activeTweakIdx = (activeTweakIdx + 1) % 3;
      renderAdj();
    });
    renderAdj();

    // 7. Slide 16: Clickable 4-Step Curiosity First Diamonds
    root.querySelectorAll('.slide-16 .ac-step').forEach(st => {
      st.addEventListener('click', () => {
        window.DeckGoStep(parseInt(st.dataset.c1, 10));
      });
    });

    // 8. Slides 20-22: Case Lab Evaluators & Synthesis Buttons
    const caseFeedback = {
      sam: [
        { cls: 'sel-risk', msg: '<strong>Risk — Punitive & Misses Root Cause:</strong> Jumps straight to capability without checking cognitive/environmental friction. Damages psychological safety.' },
        { cls: 'sel-best', msg: '<strong>Strongest Level 5 Practice ✓:</strong> Applies Social Model & Anticipatory Duty (no diagnosis needed), keeps audit standards intact, and protects retention.' },
        { cls: 'sel-warn', msg: '<strong>Partial — Over-Compensating:</strong> Removes Sam’s growth without fixing the environment or asking what actually helps.' }
      ],
      priya: [
        { cls: 'sel-best', msg: '<strong>Strongest Level 5 Practice ✓:</strong> Pairs Psychological Safety with Oxford Health Skills for Life (Entry 3–L2) + protected study time. Unlocks Band 4/5 progression!' },
        { cls: 'sel-risk', msg: '<strong>Risk — Blocks Social Mobility:</strong> Confuses adult maths/English anxiety with clinical capability, worsening NHS workforce retention.' },
        { cls: 'sel-warn', msg: '<strong>Partial — Compromises Integrity:</strong> Doesn’t prepare Priya for the required Level 2 assessments or university writing.' }
      ],
      marcus: [
        { cls: 'sel-risk', msg: '<strong>Risk — Unfair Penalty:</strong> Penalises a dyslexic worker with unpaid overtime instead of fixing an inaccessible meeting workflow.' },
        { cls: 'sel-best', msg: '<strong>Strongest Level 5 Practice ✓:</strong> Textbook Curb-Cut Effect & UDL! Improves clarity across the entire community hub at £0 cost.' },
        { cls: 'sel-warn', msg: '<strong>Partial — High Social Friction:</strong> Forces repeated public disclosure instead of building a reliable shared system.' }
      ]
    };
    root.querySelectorAll('[data-case-app]').forEach(app => {
      const key = app.dataset.caseApp;
      const fb = app.querySelector('.case-fb');
      const btns = app.querySelectorAll('.case-opt-btn');
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          const i = parseInt(btn.dataset.optIdx, 10);
          btns.forEach(b => b.classList.remove('sel-best', 'sel-warn', 'sel-risk'));
          const item = caseFeedback[key][i];
          btn.classList.add(item.cls);
          fb.innerHTML = item.msg;
          fb.classList.add('is-open');
        });
      });
    });
    root.querySelectorAll('[data-synth-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        root.querySelector(`#synth-${btn.dataset.synthBtn}`)?.classList.toggle('is-open');
      });
    });

    // 9. Slide 23: Support Map Expanders
    root.querySelectorAll('.support-tile').forEach(t => {
      t.addEventListener('click', () => t.classList.toggle('is-open'));
    });

    // 10. Slide 25 & 28: Clipboard Copy & Monday Habits + QR Feedback
    const toastEl = root.querySelector('#copy-toast');
    const copyText = async (txt, el) => {
      try { await navigator.clipboard.writeText(txt); } catch {}
      if (toastEl) {
        toastEl.textContent = `Copied: "${txt.slice(0, 42)}${txt.length > 42 ? '…' : ''}" ✓`;
        setTimeout(() => { if (toastEl) toastEl.textContent = ''; }, 2400);
      } else if (el) {
        const orig = el.textContent;
        el.textContent = 'Copied! ✓';
        setTimeout(() => { el.textContent = orig; }, 1600);
      }
    };
    root.querySelectorAll('#habit-rows .habit-row').forEach(r => {
      r.addEventListener('click', () => {
        root.querySelectorAll('#habit-rows .habit-row').forEach(x => x.classList.remove('is-picked'));
        r.classList.add('is-picked');
        copyText(r.dataset.copy, r);
      });
    });
    root.querySelectorAll('[data-copy]:not(.habit-row)').forEach(btn => {
      btn.addEventListener('click', () => copyText(btn.dataset.copy, btn));
    });

    const qrBox = root.querySelector('#feedback-qr-box');
    const urlLbl = root.querySelector('#feedback-url-label');
    if (qrBox) {
      if (cfg.FEEDBACK_FORM_URL) {
        qrBox.innerHTML = `<img src="assets/feedback-qr.png" alt="MS Forms Feedback QR Code" style="width:110px; height:110px; border:1px solid var(--hairline-light); border-radius:4px; display:block;"/>`;
        if (urlLbl) urlLbl.innerHTML = `<a href="${cfg.FEEDBACK_FORM_URL}" target="_blank" rel="noopener" style="color:var(--red); font-weight:600; text-decoration:none;">Open 60-Second Survey ↗</a>`;
      } else {
        qrBox.innerHTML = `
          <svg viewBox="0 0 100 100" width="110" height="110" aria-label="MS Forms QR placeholder">
            <rect x="4" y="4" width="28" height="28" fill="none" stroke="#17161b" stroke-width="5"/>
            <rect x="12" y="12" width="12" height="12" fill="#ed4229"/>
            <rect x="68" y="4" width="28" height="28" fill="none" stroke="#17161b" stroke-width="5"/>
            <rect x="76" y="12" width="12" height="12" fill="#17161b"/>
            <rect x="4" y="68" width="28" height="28" fill="none" stroke="#17161b" stroke-width="5"/>
            <rect x="12" y="76" width="12" height="12" fill="#165b48"/>
            <rect x="42" y="10" width="14" height="14" fill="#17161b"/>
            <rect x="42" y="42" width="16" height="16" fill="#ed4229"/>
            <rect x="68" y="44" width="12" height="12" fill="#17161b"/>
            <rect x="44" y="72" width="12" height="12" fill="#17161b"/>
            <rect x="70" y="70" width="22" height="22" fill="none" stroke="#17161b" stroke-width="4"/>
          </svg>
        `;
      }
    }
    root.querySelector('#open-survey-btn')?.addEventListener('click', () => {
      if (typeof window.openSurveyModal === 'function') window.openSurveyModal();
    });
  };
})();
