(() => {
  const cfg = window.SITE_CONFIG;
  let currentLang = localStorage.getItem('liyi_lang') || 'en';
  if (!cfg.i18n[currentLang]) currentLang = 'en';

  let canvasMode = 'ridge'; // 'ridge' | 'flat'
  let comsolMetric = 'shear'; // 'shear' | 'peel'

  // ---------- 1. Sticky Topbar ----------
  const topbar = document.getElementById('topbar');
  window.addEventListener('scroll', () => {
    topbar.classList.toggle('scrolled', window.scrollY > 14);
  }, { passive: true });

  // ---------- 2. Links ----------
  function wireLinks() {
    const p = cfg.profile;
    const mailHref = `mailto:${p.email}`;
    const ghHref = `https://github.com/${p.githubUsername}`;

    ['link-email-top', 'link-email-bottom'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.href = mailHref;
        el.textContent = p.email;
      }
    });
    ['link-github-top', 'link-github-bottom'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = ghHref;
    });

    const toggleOptional = (id, url) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (url) el.href = url;
      else el.style.display = 'none';
    };
    toggleOptional('link-cv-top', p.cvUrl);
    toggleOptional('link-linkedin-bottom', p.linkedinUrl);
    toggleOptional('link-scholar-bottom', p.scholarUrl);
  }

  // ---------- 3. Native Dark-Mode Vector COMSOL Plot (Fig. 2) ----------
  function buildComsolFigureHTML(dict) {
    const cf = dict.comsolFig;
    return `
      <figure class="comsol-figure">
        <div class="comsol-head">
          <div class="comsol-tabs" role="group">
            <button class="comsol-tab ${comsolMetric === 'shear' ? 'active' : ''}" data-cmetric="shear">${cf.tabShear}</button>
            <button class="comsol-tab ${comsolMetric === 'peel' ? 'active' : ''}" data-cmetric="peel">${cf.tabPeel}</button>
          </div>
          <div class="comsol-readout" id="comsol-readout"></div>
        </div>
        <div class="comsol-svg-wrap" id="comsol-svg-wrap"></div>
        <div class="comsol-stats">
          ${cf.stats.map(s => `
            <div>
              <div class="cstat-label">${s.label}</div>
              <div class="cstat-val">${s.val}</div>
              <div class="cstat-vs">${s.vs}</div>
            </div>
          `).join('')}
        </div>
        <figcaption class="comsol-caption">${cf.caption}</figcaption>
      </figure>
    `;
  }

  function renderComsolSVG() {
    const wrap = document.getElementById('comsol-svg-wrap');
    const readout = document.getElementById('comsol-readout');
    if (!wrap) return;

    const dict = cfg.i18n[currentLang].comsolFig;
    const pts = cfg.comsolStage1.points;
    const isShear = comsolMetric === 'shear';
    const yMax = isShear ? 460 : 2.8;
    const unit = isShear ? 'kPa' : 'MPa';

    const W = 620, H = 205;
    const padL = 44, padR = 16, padT = 22, padB = 30;
    const pw = W - padL - padR;
    const ph = H - padT - padB;

    const sx = x => padL + (x / 100) * pw;
    const sy = y => padT + ph - (y / yMax) * ph;

    // Curve path
    const ridgePath = pts.map((p, i) => {
      const yVal = isShear ? p[1] : p[2];
      return `${i === 0 ? 'M' : 'L'}${sx(p[0]).toFixed(1)},${sy(yVal).toFixed(1)}`;
    }).join(' ');

    const areaPath = `${ridgePath} L${sx(100).toFixed(1)},${sy(0).toFixed(1)} L${sx(0).toFixed(1)},${sy(0).toFixed(1)} Z`;
    const flatY = isShear ? 0 : cfg.comsolStage1.flatSigmaMPa;

    const yTicks = isShear ? [0, 200, 400] : [0, 1.0, 2.0, 2.5];
    const xTicks = [0, 20, 35, 50, 65, 80, 100];

    const defaultPeak = isShear
      ? 'x = 35.5 μm · Ridge: 435.2 kPa · Flat: ~0 kPa'
      : 'x = 50.0 μm · Ridge: 2.51 MPa · Flat: 1.51 MPa';
    if (readout) readout.textContent = defaultPeak;

    wrap.innerHTML = `
      <svg id="comsol-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="ridgeFillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#eb765e" stop-opacity="0.34" />
            <stop offset="100%" stop-color="#eb765e" stop-opacity="0.01" />
          </linearGradient>
        </defs>

        <!-- Shaded Rigid Ridge Region (35–65 μm) -->
        <rect x="${sx(35)}" y="${padT}" width="${sx(65) - sx(35)}" height="${ph}" fill="rgba(114, 180, 234, 0.09)" />
        <text x="${sx(50)}" y="${padT + 13}" text-anchor="middle" fill="rgba(114, 180, 234, 0.72)" font-family="JetBrains Mono, monospace" font-size="9.5">${dict.ridgeRegion}</text>

        <!-- Horizontal hairlines & Y ticks -->
        ${yTicks.map(v => `
          <line x1="${padL}" y1="${sy(v)}" x2="${W - padR}" y2="${sy(v)}" stroke="rgba(238,232,220,0.09)" stroke-dasharray="2,3" />
          <text x="${padL - 8}" y="${sy(v) + 3}" text-anchor="end" fill="#736f68" font-family="JetBrains Mono, monospace" font-size="9.5">${v}</text>
        `).join('')}

        <!-- X axis & ticks -->
        <line x1="${padL}" y1="${sy(0)}" x2="${W - padR}" y2="${sy(0)}" stroke="rgba(238,232,220,0.22)" />
        ${xTicks.map(v => `
          <text x="${sx(v)}" y="${H - 10}" text-anchor="middle" fill="#736f68" font-family="JetBrains Mono, monospace" font-size="9.5">${v}</text>
        `).join('')}
        <text x="${W - padR}" y="${H - 10}" text-anchor="end" fill="#736f68" font-family="JetBrains Mono, monospace" font-size="9">x (μm)</text>
        <text x="${padL}" y="${padT - 8}" fill="#a6a198" font-family="JetBrains Mono, monospace" font-size="9.5">${isShear ? '|τ_xy| (kPa)' : '|σ_y| (MPa)'}</text>

        <!-- Legend (top right) -->
        <line x1="${W - 258}" y1="${padT - 11}" x2="${W - 242}" y2="${padT - 11}" stroke="#eb765e" stroke-width="2" />
        <text x="${W - 237}" y="${padT - 8}" fill="#eee8dc" font-family="JetBrains Mono, monospace" font-size="9">${dict.legendRidge}</text>
        <line x1="${W - 112}" y1="${padT - 11}" x2="${W - 96}" y2="${padT - 11}" stroke="#72b4ea" stroke-width="1.6" stroke-dasharray="4,3" />
        <text x="${W - 91}" y="${padT - 8}" fill="#a6a198" font-family="JetBrains Mono, monospace" font-size="9">${dict.legendFlat}</text>

        <!-- Flat 30 μm PDMS baseline -->
        <line x1="${sx(0)}" y1="${sy(flatY)}" x2="${sx(100)}" y2="${sy(flatY)}" stroke="#72b4ea" stroke-width="1.6" stroke-dasharray="5,4" opacity="0.85" />

        <!-- Ridge + 3 μm LIT area & curve -->
        <path d="${areaPath}" fill="url(#ridgeFillGrad)" />
        <path d="${ridgePath}" fill="none" stroke="#eb765e" stroke-width="2.1" stroke-linejoin="round" />

        <!-- Interactive hover markers -->
        <line id="c-cross" x1="0" y1="${padT}" x2="0" y2="${sy(0)}" stroke="rgba(227,172,82,0.55)" stroke-width="1" stroke-dasharray="2,2" opacity="0" />
        <circle id="c-dot" cx="0" cy="0" r="3.6" fill="#e3ac52" stroke="#111317" stroke-width="1.5" opacity="0" />
      </svg>
    `;

    // Bind interactive hover
    const svg = document.getElementById('comsol-svg');
    const cross = document.getElementById('c-cross');
    const dot = document.getElementById('c-dot');

    svg.addEventListener('mousemove', e => {
      const rect = svg.getBoundingClientRect();
      const svgX = ((e.clientX - rect.left) / rect.width) * W;
      const xUm = Math.max(0, Math.min(100, ((svgX - padL) / pw) * 100));
      let best = pts[0], bestDist = 999;
      for (const p of pts) {
        const d = Math.abs(p[0] - xUm);
        if (d < bestDist) { bestDist = d; best = p; }
      }
      const val = isShear ? best[1] : best[2];
      const cx = sx(best[0]);
      const cy = sy(val);
      cross.setAttribute('x1', cx);
      cross.setAttribute('x2', cx);
      cross.setAttribute('opacity', '1');
      dot.setAttribute('cx', cx);
      dot.setAttribute('cy', cy);
      dot.setAttribute('opacity', '1');
      if (readout) {
        const flatTxt = isShear ? '~0 kPa' : '1.51 MPa';
        readout.textContent = `x = ${best[0].toFixed(1)} μm · Ridge: ${val.toFixed(isShear ? 1 : 2)} ${unit} · Flat: ${flatTxt}`;
      }
    });

    svg.addEventListener('mouseleave', () => {
      cross.setAttribute('opacity', '0');
      dot.setAttribute('opacity', '0');
      if (readout) readout.textContent = defaultPeak;
    });
  }

  // ---------- 4. Trilingual Renderer ----------
  function getPath(obj, path) {
    return path.split('.').reduce((a, k) => (a ? a[k] : undefined), obj);
  }

  function renderLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('liyi_lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;

    const dict = cfg.i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = getPath(dict, el.dataset.i18n);
      if (typeof v === 'string') el.textContent = v;
    });

    document.getElementById('hero-headline').innerHTML = dict.hero.headline;

    const displayName = lang === 'en' ? cfg.profile.nameEn : cfg.profile.nameNative;
    document.getElementById('brand-name').textContent = displayName;
    document.getElementById('footer-copy').textContent = `© ${new Date().getFullYear()} ${displayName}`;

    document.querySelectorAll('.lang-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Research dossiers
    const rList = document.getElementById('research-list');
    rList.innerHTML = cfg.research.map(item => `
      <article class="dossier accent-${item.accent}">
        <div class="dossier-meta">
          <span class="dossier-period">${item.period}</span>
          <span class="dossier-place">${item.place[lang]}</span>
          <span class="dossier-role">${item.role[lang]}</span>
        </div>
        <div class="dossier-body">
          <h3 class="dossier-title">${item.title[lang]}</h3>
          <p class="dossier-summary">${item.summary[lang]}</p>
          ${item.progress ? `<p class="dossier-progress">${item.progress[lang]}</p>` : ''}
          ${item.hasComsolPlot ? buildComsolFigureHTML(dict) : ''}
          <div class="dossier-keywords">
            ${item.tags.map(t => `<span>${t}</span>`).join('<span>·</span>')}
          </div>
          ${item.hasPatent ? `
            <div class="patent-entry">
              <span class="patent-label">${dict.patent.label}</span>
              <div class="patent-title">${dict.patent.title}</div>
              <div class="patent-meta">${dict.patent.meta}</div>
            </div>
          ` : ''}
        </div>
      </article>
    `).join('');

    // Bind COMSOL metric tabs and draw SVG
    rList.querySelectorAll('.comsol-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        comsolMetric = btn.dataset.cmetric;
        rList.querySelectorAll('.comsol-tab').forEach(b => b.classList.toggle('active', b.dataset.cmetric === comsolMetric));
        renderComsolSVG();
      });
    });
    renderComsolSVG();

    // Education ledger
    document.getElementById('edu-list').innerHTML = cfg.education.map(ed => `
      <li>
        <div class="edu-period">${ed.period}</div>
        <div class="edu-school">${ed.school[lang]}</div>
        <div class="edu-degree">${ed.degree[lang]}</div>
        <div class="edu-note">${ed.note[lang]}</div>
      </li>
    `).join('');

    // Skills definition list
    document.getElementById('skill-list').innerHTML = cfg.skills.map(sk => `
      <div class="skill-row">
        <dt>${sk.label[lang]}</dt>
        <dd>${sk.value}</dd>
      </div>
    `).join('');

    updateFigureMetric();
  }

  document.querySelectorAll('.lang-item').forEach(btn => {
    btn.addEventListener('click', () => renderLanguage(btn.dataset.lang));
  });

  // ---------- 5. Live Tokyo Clock ----------
  function updateClock() {
    const el = document.getElementById('tokyo-clock');
    if (!el) return;
    try {
      const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Tokyo',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date());
      el.textContent = `Tokyo ${fmt} JST`;
    } catch (e) {
      el.textContent = 'Tokyo, JST';
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  // ---------- 6. Interactive Acoustic-Wave × LIT Interface Sketch (Fig. 1) ----------
  const canvas = document.getElementById('lit-canvas');
  const ctx = canvas.getContext('2d');
  const metricEl = document.getElementById('fig-metric');

  let W = 500, H = 290, dpr = Math.min(window.devicePixelRatio || 1, 2);
  let pulses = [];
  let time = 0;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    W = Math.max(300, rect.width);
    H = Math.max(220, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnPulse(xNorm = 0.08) {
    pulses.push({ x: xNorm * W, birth: time, speed: W * 0.34 });
    if (pulses.length > 5) pulses.shift();
  }

  function updateFigureMetric() {
    if (!metricEl) return;
    const isRidge = canvasMode === 'ridge';
    if (currentLang === 'zh') {
      metricEl.textContent = isRidge
        ? '模式：刚性微脊导波 → 顶角剪切应力集中（431 kPa）→ 沿超薄 LIT（3 μm）裂纹扩展'
        : '模式：厚软涂层（高 tan δ）→ 声波在界面下方粘弹性衰减，界面剪应力趋近 0 kPa';
    } else if (currentLang === 'ja') {
      metricEl.textContent = isRidge
        ? 'モード：剛性リッジ導波 → 角部せん断応力集中（431 kPa）→ 極薄 LIT 界面亀裂進展'
        : 'モード：厚膜ソフト被膜（高 tan δ）→ 粘弾性減衰により氷界面せん断応力はほぼ 0 kPa';
    } else {
      metricEl.textContent = isRidge
        ? 'Ridge-coupled: acoustic energy focuses shear stress (431 kPa) → crack tunneling along 3 μm LIT'
        : 'Flat thick elastomer: viscoelastic damping attenuates wave → interfacial shear ≈ 0 kPa';
    }
  }

  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      canvasMode = btn.dataset.mode;
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === canvasMode));
      updateFigureMetric();
      spawnPulse(0.06);
    });
  });

  document.getElementById('btn-pulse').addEventListener('click', () => spawnPulse(0.06));
  canvas.addEventListener('click', e => {
    const rect = canvas.getBoundingClientRect();
    const xNorm = Math.max(0.04, Math.min(0.88, (e.clientX - rect.left) / rect.width));
    spawnPulse(xNorm);
  });

  const PAL = {
    iceFill: 'rgba(114, 180, 234, 0.16)',
    iceStroke: 'rgba(154, 206, 248, 0.48)',
    iceFacet: 'rgba(186, 224, 255, 0.14)',
    litFill: 'rgba(106, 192, 165, 0.22)',
    litStroke: 'rgba(106, 192, 165, 0.56)',
    ridgeFill: 'rgba(238, 232, 220, 0.17)',
    ridgeStroke: 'rgba(238, 232, 220, 0.52)',
    subFill: 'rgba(238, 232, 220, 0.055)',
    subLine: 'rgba(238, 232, 220, 0.22)',
    wave: '#72b4ea',
    stress: '235, 118, 94',
    label: 'rgba(238, 232, 220, 0.66)',
    crack: '#e3ac52'
  };

  function waveEnvelope(x, pulse) {
    const dt = time - pulse.birth;
    const center = pulse.x + dt * pulse.speed;
    const dx = x - center;
    const sigma = 44;
    return Math.exp(-(dx * dx) / (2 * sigma * sigma)) * Math.sin(dx * 0.14 - dt * 11) * Math.exp(-dt * 0.42);
  }

  function totalWaveAt(x) {
    let sum = 0;
    for (const p of pulses) sum += waveEnvelope(x, p);
    return sum + 0.16 * Math.sin(x * 0.045 - time * 2.8);
  }

  function drawScene(ts) {
    time = ts * 0.001;
    if (pulses.length === 0 || time - pulses[pulses.length - 1].birth > 3.6) spawnPulse(0.05);
    pulses = pulses.filter(p => time - p.birth < 5.5);

    ctx.clearRect(0, 0, W, H);

    const yIceTop = H * 0.14;
    const yInterface = H * 0.44;
    const yLitTop = yInterface + (canvasMode === 'ridge' ? 8 : 54);
    const ySubTop = H * 0.67;
    const ySubBot = H * 0.90;

    // 1. Ice layer
    ctx.beginPath();
    ctx.moveTo(0, yIceTop);
    ctx.lineTo(W, yIceTop);
    ctx.lineTo(W, yInterface);
    for (let x = W; x >= 0; x -= 6) {
      const w = totalWaveAt(x);
      ctx.lineTo(x, yInterface + (canvasMode === 'ridge' ? w * 3.8 : w * 0.55));
    }
    ctx.closePath();
    ctx.fillStyle = PAL.iceFill;
    ctx.fill();

    ctx.strokeStyle = PAL.iceFacet;
    ctx.lineWidth = 1;
    for (let i = 0; i < 7; i++) {
      const fx = (i + 0.4) * (W / 7);
      ctx.beginPath();
      ctx.moveTo(fx - 14, yIceTop + 14);
      ctx.lineTo(fx + 10, yInterface - 16);
      ctx.lineTo(fx + 28, yIceTop + 26);
      ctx.stroke();
    }

    // 2. Coating architecture
    if (canvasMode === 'ridge') {
      ctx.fillStyle = PAL.litFill;
      ctx.fillRect(0, yInterface, W, ySubTop - yInterface);

      const count = 5;
      const pitch = W / count;
      const ridgeW = pitch * 0.34;
      const ridgeTop = yLitTop;

      for (let i = 0; i < count; i++) {
        const cx = (i + 0.5) * pitch;
        const w = totalWaveAt(cx);
        const x0 = cx - ridgeW / 2 + w * 3.2;
        const x1 = cx + ridgeW / 2 + w * 3.2;

        ctx.beginPath();
        ctx.moveTo(x0, ySubTop);
        ctx.lineTo(x0, ridgeTop + 4);
        ctx.quadraticCurveTo(x0, ridgeTop, x0 + 4, ridgeTop);
        ctx.lineTo(x1 - 4, ridgeTop);
        ctx.quadraticCurveTo(x1, ridgeTop, x1, ridgeTop + 4);
        ctx.lineTo(x1, ySubTop);
        ctx.closePath();
        ctx.fillStyle = PAL.ridgeFill;
        ctx.fill();
        ctx.strokeStyle = PAL.ridgeStroke;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        const stressAmp = Math.min(1, Math.abs(w) * 1.15);
        if (stressAmp > 0.12) {
          [x0, x1].forEach(cornerX => {
            const grad = ctx.createRadialGradient(cornerX, yInterface, 1, cornerX, yInterface, 26 * stressAmp + 8);
            grad.addColorStop(0, `rgba(${PAL.stress}, ${0.74 * stressAmp})`);
            grad.addColorStop(0.55, `rgba(${PAL.stress}, ${0.25 * stressAmp})`);
            grad.addColorStop(1, `rgba(${PAL.stress}, 0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(cornerX, yInterface, 26 * stressAmp + 8, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      }

      ctx.beginPath();
      for (let x = 0; x <= W; x += 5) {
        const y = yInterface + totalWaveAt(x) * 3.8;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = PAL.litStroke;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      for (const p of pulses) {
        const dt = time - p.birth;
        const cx = p.x + dt * p.speed;
        const alpha = Math.max(0, 1 - dt * 0.45);
        if (cx > 0 && cx < W && alpha > 0.05) {
          ctx.beginPath();
          ctx.moveTo(cx - 28, yInterface - 0.5);
          ctx.lineTo(cx + 28, yInterface - 0.5);
          ctx.strokeStyle = PAL.crack;
          ctx.globalAlpha = alpha * 0.85;
          ctx.lineWidth = 2.2;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    } else {
      ctx.fillStyle = PAL.litFill;
      ctx.fillRect(0, yInterface, W, ySubTop - yInterface);

      for (let row = 1; row <= 4; row++) {
        const frac = row / 5;
        const yBase = ySubTop - frac * (ySubTop - yInterface);
        const atten = Math.exp(-frac * 3.1);
        ctx.beginPath();
        for (let x = 0; x <= W; x += 6) {
          const w = totalWaveAt(x) * atten * 6.5;
          if (x === 0) ctx.moveTo(x, yBase + w);
          else ctx.lineTo(x, yBase + w);
        }
        ctx.strokeStyle = PAL.litStroke;
        ctx.globalAlpha = 0.55 * atten;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      ctx.beginPath();
      ctx.moveTo(0, yInterface);
      ctx.lineTo(W, yInterface);
      ctx.strokeStyle = PAL.iceStroke;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // 3. Substrate + wave streamline
    ctx.fillStyle = PAL.subFill;
    ctx.fillRect(0, ySubTop, W, ySubBot - ySubTop);

    ctx.beginPath();
    ctx.moveTo(0, ySubTop);
    ctx.lineTo(W, ySubTop);
    ctx.strokeStyle = PAL.subLine;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    const yWaveBase = (ySubTop + ySubBot) * 0.52;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 4) {
      const y = yWaveBase + totalWaveAt(x) * 10.5;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = PAL.wave;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // 4. Direct scientific annotations
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = PAL.label;
    ctx.fillText('ICE LAYER (-10 °C)', 10, yIceTop + 18);
    ctx.fillText(
      canvasMode === 'ridge' ? 'ULTRA-THIN LIT (~3 μm) + RIGID RIDGES' : 'THICK SOFT ELASTOMER (HIGH DAMPING)',
      10,
      yInterface + 16
    );
    ctx.fillText('SUBSTRATE · ELASTIC WAVE (SAW / LAMB)', 10, ySubBot - 8);

    requestAnimationFrame(drawScene);
  }

  // ---------- Init ----------
  wireLinks();
  renderLanguage(currentLang);
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  spawnPulse(0.08);
  requestAnimationFrame(drawScene);
})();
