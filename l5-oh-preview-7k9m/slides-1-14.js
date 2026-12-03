/* Slides 1 – 14: Opening, Strengths, Hidden Friction, Cognitive Load Lab, Myths, Pillars & Tool 01 */
(function () {
  function memphisSvg(includeTopFigure) {
    return `
      <svg class="memphis-bg-svg" viewBox="0 0 1440 776" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M168 -4 C182 28, 206 28, 224 8 C242 -12, 266 -12, 286 14 C298 28, 314 26, 326 10" stroke="#f08069" stroke-width="11" stroke-linecap="round" opacity="0.85"/>
        <path d="M862 56 C878 30, 898 30, 916 54 C934 78, 956 78, 976 50 C988 34, 1002 36, 1012 46" stroke="#f18b7e" stroke-width="11" stroke-linecap="round" opacity="0.85"/>
        <polyline points="345,752 380,716 415,752 450,716 485,752 520,716 555,752" stroke="#bcb4f2" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
        <circle cx="195" cy="182" r="5" fill="#7cd8cb" opacity="0.7"/>
        <circle cx="420" cy="40" r="6" fill="#f3c5c0" opacity="0.75"/>
        <circle cx="804" cy="46" r="5" fill="#f7987e" opacity="0.75"/>
        <circle cx="808" cy="566" r="5" fill="#bbb4e8" opacity="0.7"/>
        <circle cx="358" cy="645" r="5" fill="#f2b2aa" opacity="0.75"/>
        <circle cx="662" cy="616" r="4" fill="#d9d1f4" opacity="0.8"/>

        <path d="M12 776 A92 92 0 0 1 196 776 Z" fill="#f9d876" opacity="0.88"/>
        <path d="M88 730 C44 680, 12 630, 0 580 C45 605, 82 652, 98 725 Z" fill="#46ba9f"/>
        <path d="M98 732 C128 655, 168 615, 224 585 C195 645, 152 695, 112 742 Z" fill="#32a48a"/>

        <g transform="translate(46, 290)">
          <rect x="28" y="218" width="22" height="190" fill="#0d9b77"/>
          <rect x="58" y="218" width="22" height="190" fill="#088062"/>
          <ellipse cx="35" cy="410" rx="16" ry="7" fill="#17161b"/>
          <ellipse cx="67" cy="410" rx="16" ry="7" fill="#17161b"/>
          <path d="M22 108 C22 92, 86 92, 86 108 L88 220 L20 220 Z" fill="#ffd23f"/>
          <path d="M52 52 C34 55, 16 74, 18 98 C28 84, 42 74, 52 70 Z" fill="#1c2238"/>
          <circle cx="58" cy="62" r="17" fill="#c93632"/>
          <path d="M42 54 C46 42, 68 42, 74 54 C66 50, 52 50, 42 54 Z" fill="#1c2238"/>
          <path d="M30 112 C8 148, 22 186, 62 192 L66 174 C38 170, 32 146, 46 122 Z" fill="#e64536"/>
          <polygon points="88,154 146,144 134,198 76,204" fill="#2c3e78"/>
          <polygon points="94,160 138,152 129,192 84,196" fill="#9cd9fa"/>
        </g>

        ${includeTopFigure ? `
        <circle cx="1220" cy="188" r="118" fill="#f9d876" opacity="0.82"/>
        <g transform="translate(1018, 88)">
          <rect x="16" y="138" width="160" height="106" rx="10" fill="#223268"/>
          <rect x="26" y="148" width="140" height="84" rx="4" fill="#82c4f8"/>
          <polygon points="36,232 96,162 156,232" fill="#f9d876"/>
          <rect x="4" y="242" width="184" height="10" rx="4" fill="#162149"/>
          <path d="M84 142 L36 254 L56 260 L98 164 L132 254 L152 248 L114 142 Z" fill="#0d9b77"/>
          <ellipse cx="44" cy="258" rx="16" ry="7" fill="#17161b"/>
          <ellipse cx="144" cy="254" rx="16" ry="7" fill="#17161b"/>
          <rect x="78" y="76" width="38" height="72" rx="14" fill="#f15b38"/>
          <path d="M80 84 C54 96, 36 112, 22 132 L34 142 C48 126, 62 114, 82 104 Z" fill="#6332f5"/>
          <path d="M114 82 C136 68, 150 48, 152 24 L166 28 C164 58, 148 82, 120 98 Z" fill="#6332f5"/>
          <circle cx="98" cy="54" r="14" fill="#223268"/>
          <circle cx="96" cy="56" r="11" fill="#d97254"/>
        </g>` : ''}

        <g transform="translate(1228, 304)">
          <g transform="translate(-80, -34)">
            <rect x="0" y="0" width="114" height="86" rx="10" fill="#ffffff" filter="drop-shadow(0 8px 18px rgba(0,0,0,0.08))"/>
            <rect x="16" y="48" width="14" height="24" fill="#7c98f5"/>
            <rect x="38" y="38" width="14" height="34" fill="#4f46e5"/>
            <rect x="60" y="28" width="14" height="44" fill="#22c55e"/>
            <rect x="82" y="18" width="14" height="54" fill="#ef4444"/>
            <polyline points="14,34 46,24 72,18 98,6" stroke="#17161b" stroke-width="2.5" fill="none"/>
            <polyline points="90,5 98,6 96,14" stroke="#17161b" stroke-width="2.5" fill="none"/>
          </g>
          <polygon points="62,216 86,216 74,430 50,430" fill="#1b2266"/>
          <polygon points="94,216 118,216 132,430 108,430" fill="#171c54"/>
          <ellipse cx="62" cy="432" rx="18" ry="7" fill="#17161b"/>
          <ellipse cx="120" cy="432" rx="18" ry="7" fill="#17161b"/>
          <path d="M56 106 C28 84, 24 54, 48 36 L60 48 C46 58, 48 76, 66 92 Z" fill="#14a772"/>
          <path d="M120 110 C142 138, 142 168, 126 188 L112 178 C124 162, 124 142, 108 124 Z" fill="#14a772"/>
          <rect x="116" y="156" width="24" height="30" rx="4" fill="#ffffff"/>
          <path d="M124 142 Q128 134 124 126 M132 142 Q136 134 132 126" stroke="#f08069" stroke-width="2" stroke-linecap="round"/>
          <rect x="54" y="100" width="72" height="122" rx="14" fill="#f15b38"/>
          <polygon points="90,104 98,104 102,158 94,170 86,158" fill="#ffd23f"/>
          <circle cx="90" cy="70" r="17" fill="#148a5c"/>
          <path d="M74 64 C78 50, 102 50, 106 64 C96 58, 82 58, 74 64 Z" fill="#17161b"/>
        </g>
      </svg>
    `;
  }

  window.SLIDES_1_14 = [
    // 1. Hero
    {
      hudTitle: 'NEURO-INCLUSIVE MANAGEMENT',
      transition: 'fade',
      hideHeader: true,
      notes: `[00:00 – 01:30 · OPEN PUNCHY & WARM]\nSAY: "Afternoon everyone — huge thank you to Peter for having me join your Level 5 session. I’m Abdul from Oxford Health’s Skills for Life team.\n\nWe’ve got a brisk 60 minutes today, and I promise not to drown you in HR policy. This is about practical, zero-cost habits you can drop straight into Monday morning’s 1-to-1s so brilliant staff stop getting tripped up by preventable friction — without ever lowering standards.\n\nQuick housekeeping: keep Teams chat open, because I’m going to put you to work in about two minutes!"\n\n[TRANSITION → Slide 02: Push right into why this is already in every room we manage.]`,
      html: () => `
        <div class="s01-wrap">
          <div class="hero-box-badge">OXFORD HEALTH NHS · LEVEL 5 OPERATIONAL MANAGER</div>
          <h1 class="hero-h1">Neuro-Inclusive<span class="line2">Management</span></h1>
          <div class="hero-meta">
            <span>Abdul Saboor</span>
            <span>Level 5 Workshop (Peter Dwyer)</span>
            <span>December 17, 2026</span>
          </div>
          <div class="hero-accent-line"></div>
        </div>
      `
    },

    // 2. Why This Matters (3 Cards)
    {
      section: 'WHY THIS MATTERS',
      hudTitle: 'EVERY NHS TEAM IS NEURODIVERSE',
      transition: 'push',
      notes: `[01:30 – 02:45 · SWIFT SCALE CHECK]\nSAY: "Here’s the headline before any theory. Across the UK workforce, roughly one in seven people are neurodivergent — and in real NHS teams, once you add adults quietly carrying maths, writing or English confidence gaps, you’re easily looking at fifteen to twenty per cent of your rota.\n\nNotice the middle number: zero pounds. More than four in five workplace tweaks cost nothing at all. Not a new budget line, not a three-month wait — just small design shifts we’ll build together over the next hour."\n\n[TRANSITION → Slide 03: Put the room on the spot with a real 1-to-1 scenario.]`,
      html: () => `
        <h2 class="slide-title" style="margin-top: 26px;">Every NHS team is neurodiverse</h2>
        <div class="s02-grid">
          <div class="stat-card">
            <div class="stat-card-top">
              <div class="stat-card-kicker"><b>01</b> · Workforce</div>
              <canvas class="mini-poly" data-shape="icosahedron" width="54" height="54"></canvas>
            </div>
            <div class="stat-card-num">
              <span class="big" style="font-size:66px; white-space:nowrap;">1 in 7</span>
              <span class="unit">people</span>
            </div>
            <div class="stat-card-label">Neurodivergent across<br/>the UK workforce</div>
          </div>

          <div class="stat-card">
            <div class="stat-card-top">
              <div class="stat-card-kicker"><b>02</b> · Adjustments</div>
              <canvas class="mini-poly" data-shape="cube" width="54" height="54"></canvas>
            </div>
            <div class="stat-card-num">
              <span class="big" data-count-to="0" data-prefix="£">£0</span>
              <span class="unit">cost</span>
            </div>
            <div class="stat-card-label">For 80%+ of effective<br/>workplace tweaks</div>
          </div>

          <div class="stat-card">
            <div class="stat-card-top">
              <div class="stat-card-kicker"><b>03</b> · Today</div>
              <canvas class="mini-poly" data-shape="tetrahedron" width="54" height="54"></canvas>
            </div>
            <div class="stat-card-num">
              <span class="big" data-count-to="60">60</span>
              <span class="unit">mins</span>
            </div>
            <div class="stat-card-label">Zero-jargon tools for<br/>Monday morning</div>
          </div>
        </div>
      `
    },

    // 3. Manager Pulse Check
    {
      section: 'ACT 01 · MANAGER PULSE CHECK',
      hudTitle: 'MANAGER PULSE CHECK',
      transition: 'iris',
      notes: `[02:45 – 07:00 · INTERACTIVE THERMOMETER · ★ KEEP BRISK & SAFE]\nSAY: "Imagine a capable team member closes the door in supervision tomorrow and says: 'I’m really falling behind on written reports — I think I might have dyslexia.' Give me one honest gut-reaction word in Teams chat."\n\n[PAUSE · COHORT CONTRIBUTION — 2 mins: Read chat answers aloud & click chips / type phrases straight into the thermometer zones.]\n\nSAY: "Look at how honest that spread is. Notice 'walking on eggshells' or 'short on time' — Amy Edmondson’s work on psychological safety cuts both ways! Managers worry about saying the wrong thing too. Let’s take the guesswork out of it — starting with what people bring when the fit is right."`,
      html: () => `
        <div class="split-stage" style="grid-template-columns: 495px 1fr; gap: 34px;">
          <div class="split-left" style="padding-left:0;">
            <div class="mono-eyebrow bar-red text-red">PSYCHOLOGICAL SAFETY · EDMONDSON (1999)</div>
            <h2 style="font-size:40px; font-weight:700; letter-spacing:-0.04em; line-height:1.08; margin-top:10px;">How confident do you feel right now?</h2>
            <p style="font-size:15.5px; line-height:1.45; color:var(--ink-muted); margin-top:12px;">
              A colleague says in a 1-to-1: <em>“I’m struggling with written reports — I think I might have dyslexia.”</em> Drop your honest gut reaction in Teams chat.
            </p>
            <div class="interactive-zone" style="margin-top:14px; display:flex; flex-wrap:wrap; gap:7px;" id="pulse-chips">
              <button class="swiss-chip" data-word="Keen to support" data-zone="high">Keen to support</button>
              <button class="swiss-chip" data-word="Curious" data-zone="high">Curious</button>
              <button class="swiss-chip" data-word="Confident" data-zone="high">Confident</button>
              <button class="swiss-chip" data-word="Unsure what to ask" data-zone="mid">Unsure what to ask</button>
              <button class="swiss-chip" data-word="Short on time" data-zone="mid">Short on time</button>
              <button class="swiss-chip" data-word="Walking on eggshells" data-zone="low">Walking on eggshells</button>
              <button class="swiss-chip" data-word="Fear of saying it wrong" data-zone="low">Fear of saying it wrong</button>
              <button class="swiss-chip" data-word="Overwhelmed" data-zone="low">Overwhelmed</button>
            </div>
            <div class="interactive-zone" style="display:flex; gap:8px; margin-top:14px;">
              <input class="swiss-input" id="pulse-input" type="text" placeholder="Type phrase from Teams chat..." style="flex:1;"/>
              <select class="swiss-select" id="pulse-zone-sel">
                <option value="low">Hesitant</option>
                <option value="mid">Need Tools</option>
                <option value="high">Confident</option>
              </select>
              <button class="swiss-btn primary" id="pulse-add-btn">Add</button>
              <button class="swiss-btn" id="pulse-reset-btn">Reset</button>
            </div>
          </div>

          <div class="split-right" style="height:auto;">
            <div class="mac-win interactive-zone">
              <div class="mac-bar">
                <div class="mac-dots"><span></span><span></span><span></span></div>
                <span>manager_pulse_thermometer.app</span>
                <span>LIVE ROOM</span>
              </div>
              <div class="mac-body">
                <div class="pulse-zones">
                  <div class="pulse-zone z-high">
                    <div class="pulse-zone-lbl">Confident / Ready</div>
                    <div class="pulse-tags" id="pulse-z-high"></div>
                  </div>
                  <div class="pulse-zone z-mid">
                    <div class="pulse-zone-lbl">Mixed / Need Tools</div>
                    <div class="pulse-tags" id="pulse-z-mid"></div>
                  </div>
                  <div class="pulse-zone z-low">
                    <div class="pulse-zone-lbl">Hesitant / Walking on Eggshells</div>
                    <div class="pulse-tags" id="pulse-z-low"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `
    },

    // 4. Strengths When Environments Fit (Frutiger Aero 4-tab Carousel)
    {
      hudTitle: 'WHEN ENVIRONMENTS FIT',
      theme: 'theme-aero',
      transition: 'fade',
      hideHeader: true,
      steps: 4,
      className: 'aero-slide',
      notes: `[07:00 – 09:30 · STRENGTHS FIRST · 4 QUICK TABS]\nSAY: "Whenever a team talks about neurodiversity, notice how quickly people jump to what's broken. Flip that lens first."\n[CLICK tabs 01 → 04 quickly:]\n- "01 Big Picture: dyslexic thinkers connecting whole care pathways other people can't see.\n- 02 Calm in Crisis: ADHD colleagues locking into laser focus when a ward shifts fast.\n- 03 Sharp Patterns: autistic colleagues spotting the rota error or safety gap three weeks early.\n- 04 Deep Empathy: staff who’ve struggled themselves connecting brilliantly with anxious patients."\n\n[PAUSE · COHORT CONTRIBUTION — 45 secs: "Drop one strength you've seen in your own team into chat."]`,
      html: () => `
        <h1 class="aero-h1" style="font-size: 50px;">When environments fit, strengths shine</h1>
        <div class="s04-tabs">
          <button class="s04-tab" data-step="0" onclick="DeckGoStep(0)">01 &nbsp;BIG PICTURE</button>
          <button class="s04-tab" data-step="1" onclick="DeckGoStep(1)">02 &nbsp;CALM IN CRISIS</button>
          <button class="s04-tab" data-step="2" onclick="DeckGoStep(2)">03 &nbsp;SHARP PATTERNS</button>
          <button class="s04-tab" data-step="3" onclick="DeckGoStep(3)">04 &nbsp;DEEP EMPATHY</button>
        </div>
        <div class="s04-viewport">
          <div class="s04-track">
            <div class="s04-panel" data-panel="0">
              <div class="retro-polaroid" style="left:110px; top:38px; width:460px; transform:rotate(-2deg); padding:10px;">
                <img src="assets/strength-bigpicture.webp" alt="Big-picture systems thinking" style="width:100%; height:270px; object-fit:cover; display:block;"/>
              </div>
              <div class="retro-polaroid" style="left:600px; top:68px; width:335px; padding:28px 26px; transform:rotate(2deg); text-align:left; align-items:flex-start;">
                <div class="mono-eyebrow text-red">DOYLE (2020) · 01</div>
                <div style="font-size:28px; font-weight:700; letter-spacing:-0.03em; margin-top:8px;">Big-Picture Systems Thinking</div>
                <p style="font-size:16px; line-height:1.45; color:var(--ink-muted); margin-top:10px;">Dyslexic and neurodivergent thinkers often spot connections across whole pathways and see service improvements others miss.</p>
              </div>
            </div>

            <div class="s04-panel" data-panel="1">
              <div class="retro-polaroid" style="left:110px; top:38px; width:460px; transform:rotate(-1.8deg); padding:10px;">
                <img src="assets/strength-focus.webp" alt="Calm crisis hyper-focus" style="width:100%; height:270px; object-fit:cover; display:block;"/>
              </div>
              <div class="retro-polaroid" style="left:600px; top:68px; width:335px; padding:28px 26px; transform:rotate(2deg); text-align:left; align-items:flex-start;">
                <div class="mono-eyebrow text-red">DOYLE (2020) · 02</div>
                <div style="font-size:28px; font-weight:700; letter-spacing:-0.03em; margin-top:8px;">Calm Laser Focus Under Pressure</div>
                <p style="font-size:16px; line-height:1.45; color:var(--ink-muted); margin-top:10px;">Many ADHD colleagues bring remarkable calm clarity and creative agility in fast-moving clinical moments when tasks are clear.</p>
              </div>
            </div>

            <div class="s04-panel" data-panel="2">
              <div class="retro-polaroid" style="left:110px; top:38px; width:460px; transform:rotate(-2deg); padding:10px;">
                <img src="assets/strength-patterns.webp" alt="Pattern recognition" style="width:100%; height:270px; object-fit:cover; display:block;"/>
              </div>
              <div class="retro-polaroid" style="left:600px; top:68px; width:335px; padding:28px 26px; transform:rotate(1.8deg); text-align:left; align-items:flex-start;">
                <div class="mono-eyebrow text-red">DOYLE (2020) · 03</div>
                <div style="font-size:28px; font-weight:700; letter-spacing:-0.03em; margin-top:8px;">Sharp Pattern &amp; Detail Detection</div>
                <p style="font-size:16px; line-height:1.45; color:var(--ink-muted); margin-top:10px;">Autistic and detail-oriented staff frequently catch subtle rota anomalies, safety patterns, or process gaps early — a safety superpower.</p>
              </div>
            </div>

            <div class="s04-panel" data-panel="3">
              <div class="retro-polaroid" style="left:110px; top:38px; width:460px; transform:rotate(-2deg); padding:10px;">
                <img src="assets/strength-empathy.webp" alt="Deep empathy and lived insight" style="width:100%; height:270px; object-fit:cover; display:block;"/>
              </div>
              <div class="retro-polaroid" style="left:600px; top:68px; width:335px; padding:28px 26px; transform:rotate(2deg); text-align:left; align-items:flex-start;">
                <div class="mono-eyebrow text-red">DOYLE (2020) · 04</div>
                <div style="font-size:28px; font-weight:700; letter-spacing:-0.03em; margin-top:8px;">Deep Empathy &amp; Lived Insight</div>
                <p style="font-size:16px; line-height:1.45; color:var(--ink-muted); margin-top:10px;">Personal experience of navigating barriers builds extraordinary rapport with neurodivergent patients, carers, and learners.</p>
              </div>
            </div>
          </div>
        </div>
      `,
      onStep: (el, step) => {
        el.querySelectorAll('.s04-tab').forEach((t, i) => t.classList.toggle('is-active', i === step));
        el.querySelectorAll('.s04-panel').forEach((p, i) => {
          p.classList.remove('pos-center', 'pos-left', 'pos-right', 'pos-far-left', 'pos-far-right');
          const d = i - step;
          if (d === 0) p.classList.add('pos-center');
          else if (d === -1) p.classList.add('pos-left');
          else if (d === 1) p.classList.add('pos-right');
          else if (d < -1) p.classList.add('pos-far-left');
          else p.classList.add('pos-far-right');
        });
      }
    },

    // 5. Everyday Friction Builds Up (Memphis 4-step)
    {
      hudTitle: 'WHAT MANAGERS OFTEN MISS',
      theme: 'theme-memphis',
      transition: 'rise',
      hideHeader: true,
      steps: 4,
      notes: `[09:30 – 12:30 · WHAT MANAGERS MISS · 4 BEATS]\nSAY: "So if the talent is huge, why do people burn out? Because four invisible drains happen every shift:"\n[STEP 01→04 SWIFTLY:]\n- "01 Masking: spending half your brain battery just trying to look effortless on camera.\n- 02 Working memory: four rapid corridor requests with zero follow-up note — capable people start looking chaotic.\n- 03 Hidden skills fear: incredible senior HCSWs turning down Band 4/5 or apprenticeships purely because they fear a maths or English exam.\n- 04 Sensory static: strip glare, open-plan chatter and ward bells draining focus before clinical work even starts."`,
      html: () => `
        <div class="memphis-stage">
          ${memphisSvg(true)}
          <div class="memphis-head">
            <h1>Then everyday friction builds up</h1>
            <div class="memphis-pill">
              <div class="main">Supporting staff!*</div>
              <div class="sub">*via 14-page PDF</div>
            </div>
          </div>

          <div class="s05-beat" data-beat="0">
            <div class="s05-beat-split">
              <div class="s05-copy">
                <div class="s05-num">01</div>
                <h2 class="s05-h2">Masking &amp;<br/>fatigue</h2>
                <p class="s05-desc">Huge mental energy spent appearing calm in meetings — then hitting quiet exhaustion.</p>
              </div>
              <div class="memphis-card-polaroid" style="width:410px; transform:rotate(-2deg); padding:10px;">
                <img src="assets/miss-masking.webp" alt="Masking fatigue" style="width:100%; height:260px; object-fit:cover; display:block;"/>
              </div>
            </div>
          </div>

          <div class="s05-beat" data-beat="1">
            <div class="s05-beat-split">
              <div class="s05-copy">
                <div class="s05-num">02</div>
                <h2 class="s05-h2">Working memory<br/>overload</h2>
                <p class="s05-desc">Four rapid corridor instructions make capable clinicians look disorganised.</p>
              </div>
              <div class="memphis-card-polaroid" style="width:410px; transform:rotate(2deg); padding:10px;">
                <img src="assets/miss-memory.webp" alt="Working memory overload" style="width:100%; height:260px; object-fit:cover; display:block;"/>
              </div>
            </div>
          </div>

          <div class="s05-beat" data-beat="2">
            <div class="s05-beat-split">
              <div class="s05-copy">
                <div class="s05-num">03</div>
                <h2 class="s05-h2">Hidden learning<br/>barriers</h2>
                <p class="s05-desc">Skilled staff turn down Band 4/5 or apprenticeships out of fear of maths &amp; English tests.</p>
              </div>
              <div class="memphis-card-polaroid" style="width:410px; transform:rotate(-2deg); padding:10px;">
                <img src="assets/miss-hidden.webp" alt="Hidden Functional Skills barriers" style="width:100%; height:260px; object-fit:cover; display:block;"/>
              </div>
            </div>
          </div>

          <div class="s05-beat" data-beat="3">
            <div class="s05-beat-split">
              <div class="s05-copy">
                <div class="s05-num">04</div>
                <h2 class="s05-h2">Sensory &amp;<br/>ward static</h2>
                <p class="s05-desc">Fluorescent glare, open-plan noise, and call bells drain focus before work begins.</p>
              </div>
              <div class="memphis-card-polaroid" style="width:410px; transform:rotate(2deg); padding:10px;">
                <img src="assets/miss-sensory.webp" alt="Sensory overload" style="width:100%; height:260px; object-fit:cover; display:block;"/>
              </div>
            </div>
          </div>
        </div>
      `,
      onStep: (el, step) => {
        el.querySelectorAll('.s05-beat').forEach((b, i) => b.classList.toggle('is-active', i === step));
      }
    },

    // 6. What Gets Lost -> Spiky Profile Dictionary Card (Memphis 3-step)
    {
      hudTitle: 'WHAT GETS LOST',
      theme: 'theme-memphis',
      transition: 'fade',
      hideHeader: true,
      steps: 3,
      notes: `[12:30 – 14:30 · WHAT GETS LOST · 3 BEATS]\nSAY: "Add those four drains together and two painful things happen:"\n[STEP 1]: "We mistake workplace friction for sloppy performance."\n[STEP 2]: "And we watch brilliant clinical staff walk out quietly through burnout."\n[STEP 3]: "Nancy Doyle calls this a Spiky Profile — huge strengths in patient care right alongside sudden friction with admin walls. That’s normal human wiring, not incompetence — and it brings us straight to the single shift at the heart of today."`,
      html: () => `
        <div class="memphis-stage">
          ${memphisSvg(false)}
          <div class="memphis-pill" style="position:absolute; left:105px; top:128px; z-index:4;">
            <div class="main">Just read the policy :)*</div>
            <div class="sub">*page 42</div>
          </div>
          <div class="memphis-pill" style="position:absolute; right:175px; top:118px; z-index:4;">
            <div class="main">Got a GP letter?*</div>
            <div class="sub">*2-year waitlist</div>
          </div>

          <div class="s06-step" data-step="0">
            <div class="s06-headline">
              We misread<br/>
              <span class="muted">environmental friction</span><br/>
              as poor <span style="position:relative; display:inline-block;">performance.
                <svg style="position:absolute; left:-4px; bottom:-12px; width:104%; height:14px;" viewBox="0 0 320 16" fill="none"><path d="M4 10 Q160 2 316 11" stroke="#ed4229" stroke-width="4.5" stroke-linecap="round"/></svg>
              </span>
            </div>
          </div>

          <div class="s06-step" data-step="1">
            <div class="s06-headline">
              We lose brilliant<br/>
              <span class="muted">clinical talent</span><br/>
              to quiet burnout.
            </div>
          </div>

          <div class="s06-step" data-step="2">
            <div class="dict-card">
              <div class="dict-word">spik·y pro·file</div>
              <div class="dict-phonetic">/ˈspaɪ.ki ˈprəʊ.faɪl/ <em>noun</em></div>
              <div class="dict-rule"></div>
              <div class="dict-def">
                <span class="num">1.</span>
                <span>high strengths in some areas alongside unexpected friction in others — normal across neurodivergent minds (Doyle, 2020).</span>
              </div>
            </div>
          </div>
        </div>
      `,
      onStep: (el, step) => {
        el.querySelectorAll('.s06-step').forEach((s, i) => s.classList.toggle('is-active', i === step));
      }
    },

    // 7. The Core Shift (Social Model 3-step)
    {
      section: 'SOCIAL MODEL',
      hudTitle: 'THE CORE SHIFT',
      transition: 'shutter',
      steps: 3,
      notes: `[14:30 – 16:30 · SOCIAL MODEL CORE SHIFT · 3 BEATS]\nSAY: "Mike Oliver summed this up back in 1983:"\n[STEP 1]: "Staff aren’t disabled by how their brains work."\n[STEP 2]: "They’re disabled when we design every rota, email and meeting for only one type of brain."\n[STEP 3]: "Fix the friction in the workflow — and keep patient safety and operational standards at one hundred per cent. Don’t take my word for it though — let’s feel what overload actually does to your brain in real time!"`,
      html: () => `
        <div class="s07-wrap">
          <div class="hero-box-badge" style="margin-bottom:28px;">OLIVER (1983) · SOCIAL MODEL OF DISABILITY</div>
          <h1 class="s07-h1" data-step="0">People aren’t disabled by<br/><span class="text-red">how their brains are wired.</span></h1>
          <h1 class="s07-h1" data-step="1">They’re disabled by workflows<br/><span class="text-red">built for only one mind.</span></h1>
          <h1 class="s07-h1" data-step="2"><span class="text-red">Remove the friction.</span><br/>Keep standards 100% high.</h1>
        </div>
      `,
      onStep: (el, step) => {
        el.querySelectorAll('.s07-h1').forEach((h, i) => h.classList.toggle('is-active', i === step));
      }
    },

    // 8. The 15-Second Cognitive Load Lab (★ APPA CLIP 1)
    {
      section: 'ACT 02 · EXPERIENTIAL SIMULATION',
      hudTitle: 'THE COGNITIVE LOAD LAB',
      transition: 'cube',
      notes: `[16:30 – 22:30 · ★ COGNITIVE LOAD LAB · CUBE TRANSITION]\nSAY: "Notice the text is covered on purpose so nobody cheats! When I hit Start, you’ve got just 15 seconds between ward handovers to scan this shift brief and fire two things into Teams chat: (1) all three deadlines, and (2) which ward needs cover. Ready? Three, two, one..."\n\n[CLICK: ▶ Start 15s Challenge — text uncovers & Teams/Outlook alerts pop in at 12s, 8s, 4s.]\n[PAUSE · COHORT CONTRIBUTION — 2 mins: Let them race, then laugh at how brutal those pop-ups felt!]\n[CLICK: Check Answers — lights up all 3 buried facts directly inside the paragraph!]\n\nSAY: "Look how hidden those dates were! Now switch tabs to UDL Neuro-Inclusive Brief — exact same clinical requirements, zero lowered standards, readable in three seconds."`,
      html: () => `
        <div class="split-stage" style="grid-template-columns: 445px 1fr; gap: 30px;">
          <div class="split-left">
            <div class="ghost-num accent-red">01</div>
            <div class="mono-eyebrow bar-red text-red">SWELLER (1988) · ROSE &amp; MEYER (2002)</div>
            <h2 class="app-title" style="font-size:48px;">Cognitive Load Lab</h2>
            <p class="app-desc" style="font-size:17px;">You have <strong>15 seconds</strong> between ward handovers. Scan the brief and type into Teams chat: <strong>(1) the 3 deadlines</strong> and <strong>(2) which ward needs cover!</strong></p>
            <div class="interactive-zone" style="display:flex; flex-wrap:wrap; gap:10px; margin-top:18px;">
              <button class="swiss-btn primary" id="sim-start-btn">▶ Start 15s Challenge</button>
              <button class="swiss-btn" id="sim-answer-btn">Check Answers</button>
            </div>
            <div class="sim-answer-box" id="sim-answer-box">
              <strong>3 buried facts:</strong> (1) Mandatory training by <strong>Fri 16:00</strong>, (2) Leave requests by <strong>Tue 12:00</strong>, (3) Bank cover for <strong>Ward 4 (Oak)</strong>. Now toggle to the UDL version!
            </div>
          </div>

          <div class="split-right" style="height:auto;">
            <div class="mac-win interactive-zone">
              <div class="mac-bar">
                <div class="mac-dots"><span></span><span></span><span></span></div>
                <span>shift_brief_simulator.app</span>
                <span class="sim-timer-pill" id="sim-timer-badge">15s</span>
              </div>
              <div class="mac-body">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
                  <div class="seg-tabs" id="sim-mode-tabs">
                    <button class="swiss-btn active" data-mode="unadapted">Unadapted Shift Brief</button>
                    <button class="swiss-btn" data-mode="inclusive">UDL Neuro-Inclusive Brief ✓</button>
                  </div>
                </div>
                <div class="sim-toast-wrap" id="sim-toasts"></div>
                <div id="sim-panel-unadapted">
                  <div class="sim-unadapted-wrap">
                    <div class="sim-cover" id="sim-cover">
                      <div class="sim-cover-badge">15-SECOND CHALLENGE READY</div>
                      <h4>Shift brief hidden until timer starts</h4>
                      <p>Press <strong>▶ Start 15s Challenge</strong> on the left to uncover the email, start the countdown, and simulate ward interruptions.</p>
                    </div>
                    <div class="sim-wall" id="sim-wall-text">
                      Pursuant to Q3 operational workforce governance alignment and ongoing Trust-wide statutory compliance auditing across all clinical directorates, please be advised that all substantive band 5/6 staff must ensure completion of any outstanding mandatory e-learning modules on the Learning Hub prior to <mark class="sim-hl" data-n="1">16:00 this Friday</mark> without exception whilst simultaneously noting that due to unforeseen short-notice sickness absence impacting evening shift skill-mix ratios on <mark class="sim-hl" data-n="2">Ward 4 (Oak)</mark>, expressions of interest for bank shift cover should be directed to the central staffing desk immediately, and additionally, in accordance with updated annual leave allocation protocols for Q1, all projected leave requests for February must be logged onto HealthRoster no later than <mark class="sim-hl" data-n="3">12:00 next Tuesday</mark> to avoid automated system deferral, alongside reviewing the attached 14-page Estates Fire Safety addendum before Monday’s huddle.
                    </div>
                  </div>
                </div>
                <div id="sim-panel-inclusive" style="display:none;">
                  <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:10px; border-bottom:1px solid var(--hairline);">
                    <strong style="font-size:18px;">3 Quick Actions for This Week</strong>
                    <span class="truth-badge is-true">UDL · 15-SECOND READ</span>
                  </div>
                  <div class="udl-cards">
                    <div class="udl-card"><h4>1 · URGENT COVER</h4><p><strong>Ward 4 (Oak)</strong> needs evening bank cover — reply to Staffing Desk today.</p></div>
                    <div class="udl-card"><h4>2 · THIS FRI 16:00</h4><p>Finish any overdue mandatory modules on the <strong>Learning Hub</strong>.</p></div>
                    <div class="udl-card"><h4>3 · NEXT TUE 12:00</h4><p>Log February annual leave requests on <strong>HealthRoster</strong>.</p></div>
                  </div>
                  <p style="font-size:13.5px; color:var(--ink-muted); margin-top:12px;"><strong>Optional reading:</strong> 1-page Estates Fire Safety summary attached (no action needed before Monday).</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      `
    },

    // 9. Myth Buster 01 — Monumental No. (★ APPA CLIP 2)
    {
      section: 'MYTH BUSTER · 01 OF 03',
      hudTitle: 'DO STAFF NEED A DIAGNOSIS?',
      transition: 'rise',
      notes: `[22:30 – 24:30 · MYTH BUSTER 01]\nSAY: "Fast myth-check before we build our toolkit. True or Myth in chat: 'A colleague must show a formal diagnosis before we can offer reasonable adjustments.'" [15s pause] "Huge NO. Under the Equality Act 2010, duty is triggered by day-to-day need, never by waiting two years for a GP letter. Most £0 tweaks can start on Monday."`,
      html: () => `
        <div style="flex:1; display:flex; flex-direction:column; justify-content:center; padding-left: 34px;">
          <div style="font-size:44px; font-weight:700; letter-spacing:-0.035em; color:var(--ink-muted); max-width:960px; line-height:1.12;">
            Do staff need a formal diagnosis for reasonable adjustments?
          </div>
          <div style="position:relative; display:inline-block; align-self:flex-start; margin-top:8px;">
            <span style="font-size:205px; font-weight:700; letter-spacing:-0.055em; line-height:0.9; color:var(--red);">No.</span>
            <svg style="position:absolute; left:0; bottom:-14px; width:100%; height:24px;" viewBox="0 0 360 24" fill="none">
              <path d="M8 14 Q180 2 350 15" stroke="#17161b" stroke-width="9" stroke-linecap="round"/>
            </svg>
          </div>
          <div style="font-family:var(--font-mono); font-size:13px; color:var(--ink-muted); margin-top:36px; letter-spacing:0.06em;">
            EQUALITY ACT 2010 · BASED ON FUNCTIONAL NEED, NOT A MEDICAL LABEL · £0 TWEAKS START TODAY
          </div>
        </div>
      `
    },

    // 10. Myth Buster 02 — Interactive Truth Table
    {
      section: 'MYTH BUSTER · 02 OF 03',
      hudTitle: 'MYTH VS REALITY',
      transition: 'flip',
      notes: `[24:30 – 29:00 · QUICKFIRE MYTH VS REALITY]\nSAY: "Let’s rattle through five classics together. Call out TRUE or MYTH in chat as I go down the table — and I’ll flip each badge live."\n\n[PAUSE · COHORT CONTRIBUTION — 3 mins: Read each line briskly, let 2–3 replies hit chat, click row to reveal badge + NHS reality, and highlight #2 ('glasses for safe chart reading' — changing the route, never lowering the clinical standard!).]`,
      html: () => `
        <div class="split-stage" style="grid-template-columns: 370px 1fr; gap: 36px;">
          <div class="split-left">
            <h2 style="font-size:52px; font-weight:700; letter-spacing:-0.04em; line-height:1.05;">Myth vs<br/><span class="text-red">Reality</span></h2>
            <p style="font-size:17.5px; color:var(--ink-muted); margin-top:14px; line-height:1.45;">Vote <strong>TRUE</strong> or <strong>MYTH</strong> in Teams chat, then click any row to reveal the NHS &amp; Equality Act reality.</p>
          </div>
          <div class="split-right" style="height:auto;">
            <table class="cmp-table interactive-zone" id="truth-table">
              <thead>
                <tr><th>STATEMENT</th><th style="width:140px;">VERDICT</th><th style="width:340px; text-align:left;">NHS REALITY</th></tr>
              </thead>
              <tbody>
                <tr class="truth-row" data-verdict="TRUE" data-type="true" data-note="Dyslexia, ADHD, autism &amp; dyscalculia affect ~15–20% — plus unspoken maths/English anxiety.">
                  <td style="font-size:15.5px; font-weight:600;">Every NHS team already includes neurodivergent staff.</td>
                  <td><span class="truth-badge is-hidden-tag">Reveal →</span></td>
                  <td style="font-size:13.5px; color:var(--ink-muted); text-align:left;">Click row to check</td>
                </tr>
                <tr class="truth-row" data-verdict="MYTH" data-type="myth" data-note="Adjustments change the route, not the standard — like glasses for safe chart reading.">
                  <td style="font-size:15.5px; font-weight:600;">Adjustments mean lowering clinical or operational standards.</td>
                  <td><span class="truth-badge is-hidden-tag">Reveal →</span></td>
                  <td style="font-size:13.5px; color:var(--ink-muted); text-align:left;">Click row to check</td>
                </tr>
                <tr class="truth-row" data-verdict="MYTH" data-type="myth" data-note="Often working twice as hard: masking overload or fearing exposure of a Functional Skills gap.">
                  <td style="font-size:15.5px; font-weight:600;">Forgetting verbal instructions means a colleague is careless.</td>
                  <td><span class="truth-badge is-hidden-tag">Reveal →</span></td>
                  <td style="font-size:13.5px; color:var(--ink-muted); text-align:left;">Click row to check</td>
                </tr>
                <tr class="truth-row" data-verdict="TRUE" data-type="true" data-note="The Curb-Cut Effect: clear agendas and bulleted briefs cut errors across the whole shift.">
                  <td style="font-size:15.5px; font-weight:600;">Clearer workflows for neurodivergent staff help everyone.</td>
                  <td><span class="truth-badge is-hidden-tag">Reveal →</span></td>
                  <td style="font-size:13.5px; color:var(--ink-muted); text-align:left;">Click row to check</td>
                </tr>
                <tr class="truth-row" data-verdict="TRUE" data-type="true" data-note="Your job is curiosity, everyday tweaks, and warm signposting — never medical diagnosing.">
                  <td style="font-size:15.5px; font-weight:600;">Managers don’t need clinical training to lead inclusively.</td>
                  <td><span class="truth-badge is-hidden-tag">Reveal →</span></td>
                  <td style="font-size:13.5px; color:var(--ink-muted); text-align:left;">Click row to check</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      `
    },

    // 11. The Curb-Cut Effect
    {
      section: 'UNIVERSAL DESIGN',
      hudTitle: 'THE CURB-CUT EFFECT',
      transition: 'zoom',
      notes: `[29:00 – 30:30 · CURB-CUT EFFECT]\nSAY: "Look at the picture. Dropped kerbs were built for wheelchair users — yet parents with prams, porters with beds, and tired night-shift staff roll right over them too. Clearer NHS workflows do the exact same thing for the whole ward."`,
      html: () => `
        <div class="split-stage" style="grid-template-columns: 540px 1fr;">
          <div class="split-left">
            <h2 style="font-size:64px; font-weight:700; letter-spacing:-0.045em; line-height:1.04;">
              Clearer systems<br/>
              <span class="text-red" style="position:relative; display:inline-block;">help everyone
                <svg style="position:absolute; left:-4px; bottom:-12px; width:104%; height:14px;" viewBox="0 0 340 16" fill="none"><path d="M4 10 Q170 3 336 10" stroke="#ed4229" stroke-width="5" stroke-linecap="round"/></svg>
              </span>
            </h2>
            <p class="app-desc" style="margin-top:28px; max-width:460px;">Just like a dropped kerb helps wheelchair users, pushchairs, and ward trolleys, UDL briefs and clear expectations reduce mistakes for the entire NHS team.</p>
          </div>
          <div class="split-right">
            <div class="polaroid-frame" style="transform:rotate(2deg); width:530px;">
              <img src="assets/pillar-udl.webp" alt="Universal Design curb-cut accessible entrance"/>
            </div>
          </div>
        </div>
      `
    },

    // 12. Four Pillars of Inclusive Leadership (Exclusive Big Spotlight Switcher)
    {
      section: 'UNIT 2 FRAMEWORK',
      hudTitle: 'FOUR PILLARS OF INCLUSION',
      transition: 'push',
      notes: `[30:30 – 34:00 · LEVEL 5 UNIT 2 FOUR PILLARS · CLICK 01 → 04]\nSAY: "If you’re mapping this straight into your Level 5 Unit 2 portfolio, hang your whole argument on these four clean pillars:"\n[CLICK 01]: "Safety first (Edmondson) — make 'how do you learn best?' a day-one habit."\n[CLICK 02]: "Universal Design (Rose & Meyer) — fix the team template once instead of patching crises later."\n[CLICK 03]: "Anticipatory Duty (Equality Act 2010) — zero-cost tweaks from day one, logged in a portable passport."\n[CLICK 04]: "Compassionate Culture (Michael West) — ask 'what in our system tripped them up?' before reaching for capability plans."`,
      html: () => `
        <h2 class="slide-title" style="margin-top: 4px; font-size:42px;">Four pillars of inclusive leadership:</h2>
        <div class="pillar-tabs-row interactive-zone" id="pillar-tabs">
          <button class="pillar-tab" data-pillar="0">
            <span class="pillar-tab-num">01</span>
            <span class="pillar-tab-title">Psychological Safety</span>
          </button>
          <button class="pillar-tab" data-pillar="1">
            <span class="pillar-tab-num">02</span>
            <span class="pillar-tab-title">Universal Design (UDL)</span>
          </button>
          <button class="pillar-tab" data-pillar="2">
            <span class="pillar-tab-num">03</span>
            <span class="pillar-tab-title">Anticipatory Duty</span>
          </button>
          <button class="pillar-tab" data-pillar="3">
            <span class="pillar-tab-num">04</span>
            <span class="pillar-tab-title">Compassionate Culture</span>
          </button>
        </div>

        <div class="pillar-spotlight-stage interactive-zone" id="pillar-stage"></div>
      `
    },

    // 13. Divider: The Manager Toolkit
    {
      hudTitle: 'THE MANAGER TOOLKIT',
      transition: 'iris',
      hideHeader: true,
      notes: `[34:00 – 34:30 · CRISP BRIDGE TO TOOLKIT]\nSAY: "Right — theory done! Now let’s put three practical, Monday-morning tools straight into your toolkit. Watch the screen flip..." [Transition forward via cube into Slide 14!]`,
      html: () => `
        <div style="position:relative; flex:1; display:flex; flex-direction:column; justify-content:space-between; padding: 36px 24px 36px;">
          <svg width="450" height="270" viewBox="0 0 450 270" fill="none" style="margin-left: 36px;">
            <circle cx="155" cy="135" r="78" stroke="#17161b" stroke-width="1.3"/>
            <circle cx="245" cy="135" r="78" stroke="#17161b" stroke-width="1.3"/>
            <circle cx="200" cy="78" r="42" stroke="#ed4229" stroke-width="1.3"/>
          </svg>
          <div class="s25-line"></div>
          <div style="padding-left: 44px; margin-bottom: 18px; z-index:3;">
            <div class="mono-eyebrow text-muted">FROM THEORY TO MONDAY MORNING</div>
            <h1 style="font-size:80px; font-weight:700; letter-spacing:-0.045em; line-height:1.03; margin-top:12px;">The Manager Toolkit</h1>
          </div>
        </div>
      `
    },

    // 14. Tool 01: Inclusive Communication
    {
      section: 'MANAGER TOOLKIT · 01 OF 03',
      hudTitle: 'TOOL 01 · INCLUSIVE COMMS',
      transition: 'cube',
      notes: `[34:30 – 38:30 · TOOL 01: INCLUSIVE COMMS · CUBE TRANSITION]\nSAY: "Tool one: Inclusive Comms. Notice every Microsoft 365 tool you already have supports this at zero cost."\n[CLICK through Delegation Email, 1-to-1 Feedback, and Meeting Invite — toggle High-Friction vs Inclusive:]\n- "Emails: stop hiding Monday deadlines in paragraph four. Put bold 'Action needed by Thursday 3pm' right at the top."\n- "1-to-1 Feedback: 'Your reports are disorganised' triggers pure anxiety. Show a three-heading template side by side instead — borrowed straight from how we coach Functional Skills."\n\n[PAUSE · COHORT CONTRIBUTION — 1 min: Ask which message type causes the most confusion in their team.]`,
      html: () => `
        <div class="split-stage">
          <div class="split-left">
            <div class="ghost-num accent-red">01</div>
            <div class="mono-eyebrow bar-red text-red">FEEDBACK LITERACY · BDA STYLE</div>
            <h2 class="app-title" style="font-size:54px;">Inclusive Comms</h2>
            <p class="app-desc">Plain English, bold action bullets, and side-by-side feedback cut cognitive load immediately — helping dyslexic, ADHD, and ESOL staff thrive.</p>
            <div class="tag-row">
              <span class="tag-chip">Action-First</span>
              <span class="tag-chip">Agenda 48h</span>
              <span class="tag-chip">Written + Verbal</span>
              <span class="tag-chip accent-red">£0 Cost</span>
            </div>
          </div>

          <div class="split-right">
            <div class="mac-win interactive-zone">
              <div class="mac-bar">
                <div class="mac-dots"><span></span><span></span><span></span></div>
                <span>inclusive_comms_rewriter.app</span>
                <span>M365 READY</span>
              </div>
              <div class="mac-body">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                  <div class="seg-tabs" id="comms-scene-tabs">
                    <button class="swiss-btn active" data-scene="email">Delegation Email</button>
                    <button class="swiss-btn" data-scene="feedback">1-to-1 Feedback</button>
                    <button class="swiss-btn" data-scene="meeting">Meeting Invite</button>
                  </div>
                  <div class="seg-tabs" id="comms-mode-tabs">
                    <button class="swiss-btn green" data-mode="after">Inclusive ✓</button>
                    <button class="swiss-btn" data-mode="before">High-Friction ✗</button>
                  </div>
                </div>
                <div id="comms-output"></div>
              </div>
            </div>
          </div>
        </div>
      `
    }
  ];
})();
