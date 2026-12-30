'use strict';

/* =========================================================
   ISET Radès — semester data (credits and coefficients)
   Source: "Tronc Commun" semester tables (Semestre 1, Semestre 2)
   ========================================================= */
const SEMESTERS = {
  1: {
    id: 1,
    label: 'Semester 1',
    totalCredits: 30,
    totalCoef: 15,
    ues: [
      {
        code: 'UEF110', name: 'Mathématiques fondamentales', type: 'Core', credits: 5, coef: 2.5,
        ecues: [
          { code: 'ECUEF111', name: 'Mathématiques', credits: 3, coef: 1.5 },
          { code: 'ECUEF112', name: 'Atelier Mathématiques', credits: 2, coef: 1 }
        ]
      },
      {
        code: 'UEF120', name: 'Algorithmique et Programmation 1', type: 'Core', credits: 6, coef: 3,
        ecues: [
          { code: 'ECUEF121', name: 'Algorithmique et Structures de Données 1', credits: 3, coef: 1.5 },
          { code: 'ECUEF122', name: 'Atelier Programmation 1', credits: 3, coef: 1.5 }
        ]
      },
      {
        code: 'UEF130', name: 'Architecture et Systèmes', type: 'Core', credits: 6, coef: 3,
        ecues: [
          { code: 'ECUEF131', name: "Les Fondamentaux de l'IT", credits: 3, coef: 1.5 },
          { code: 'ECUEF132', name: "Atelier Système d'exploitation 1", credits: 3, coef: 1.5 }
        ]
      },
      {
        code: 'UEF140', name: 'Développement Web front end', type: 'Core', credits: 5, coef: 2.5,
        ecues: [
          { code: 'ECUEF141', name: 'Langages web côté client', credits: 2, coef: 1 },
          { code: 'ECUEF142', name: 'Atelier Développement Web 1', credits: 3, coef: 1.5 }
        ]
      },
      {
        code: 'UET110', name: 'Savoir Agir 1', type: 'Transversal', credits: 4, coef: 2,
        ecues: [
          { code: 'ECUET111', name: 'Français', credits: 1, coef: 0.5 },
          { code: 'ECUET112', name: 'Study Skills', credits: 2, coef: 1 },
          { code: 'ECUET113', name: 'Digital Skills 1', credits: 1, coef: 0.5 }
        ]
      },
      {
        code: 'UEO110', name: 'Unité Optionnelle', type: 'Optional', credits: 4, coef: 2,
        ecues: [
          { code: 'ECUEO111', name: 'Électronique', credits: 2, coef: 1 },
          { code: 'ECUEO112', name: 'Atelier Programmation Python', credits: 2, coef: 1 }
        ]
      }
    ]
  },
  2: {
    id: 2,
    label: 'Semester 2',
    totalCredits: 30,
    totalCoef: 15,
    ues: [
      {
        code: 'UEF210', name: 'Algorithmes et Mathématiques appliquées', type: 'Core', credits: 4, coef: 2,
        ecues: [
          { code: 'ECUEF211', name: 'Théorie et algorithmique des graphes', credits: 2, coef: 1 },
          { code: 'ECUEF212', name: 'Statistiques et probabilités', credits: 2, coef: 1 }
        ]
      },
      {
        code: 'UEF220', name: 'Algorithmique et Programmation 2', type: 'Core', credits: 4, coef: 2,
        ecues: [
          { code: 'ECUEF221', name: 'Algorithmique et Structures de Données 2', credits: 2, coef: 1 },
          { code: 'ECUEF222', name: 'Atelier Programmation 2', credits: 2, coef: 1 }
        ]
      },
      {
        code: 'UEF230', name: 'Programmation Orientée Objet', type: 'Core', credits: 4, coef: 2,
        ecues: [
          { code: 'ECUEF231', name: 'Programmation Orientée Objet', credits: 2, coef: 1 },
          { code: 'ECUEF232', name: 'Atelier Programmation Orienté Objet', credits: 2, coef: 1 }
        ]
      },
      {
        code: 'UEF240', name: 'Système et Réseaux informatiques', type: 'Core', credits: 4, coef: 2,
        ecues: [
          { code: 'ECUEF241', name: 'Fondements réseaux informatiques', credits: 1, coef: 0.5 },
          { code: 'ECUEF242', name: 'Atelier réseaux informatiques', credits: 1, coef: 0.5 },
          { code: 'ECUEF243', name: "Atelier Système d'exploitation 2", credits: 2, coef: 1 }
        ]
      },
      {
        code: 'UEF250', name: 'Développement Web Back End', type: 'Core', credits: 5, coef: 2.5,
        ecues: [
          { code: 'ECUEF251', name: 'Atelier Développement web côté serveur', credits: 2, coef: 1 },
          { code: 'ECUEF252', name: 'Bases de données', credits: 2, coef: 1 },
          { code: 'ECUEF253', name: 'Atelier Bases de données', credits: 1, coef: 0.5 }
        ]
      },
      {
        code: 'UET210', name: 'Savoir Agir 2', type: 'Transversal', credits: 4, coef: 2,
        ecues: [
          { code: 'ECUET211', name: 'Study Skills', credits: 2, coef: 1 },
          { code: 'ECUET212', name: 'Français', credits: 1, coef: 0.5 },
          { code: 'ECUET213', name: 'Anglais', credits: 1, coef: 0.5 }
        ]
      },
      {
        code: 'UEO210', name: 'Unité Optionnelle', type: 'Optional', credits: 5, coef: 2.5,
        ecues: [
          { code: 'ECUEO211', name: 'Fondements Cloud Computing', credits: 2, coef: 1 },
          { code: 'ECUEO212', name: 'Atelier Fondements IA', credits: 2, coef: 1 },
          { code: 'ECUEO213', name: "Droit de l'informatique et propriété intellectuelle", credits: 1, coef: 0.5 }
        ]
      }
    ]
  }
};

/* =========================================================
   Calculation logic
   - A UE is validated when all its ECUE grades are entered and
     its coefficient-weighted average is 10.00 or more.
   - A validated UE earns all its credits. Otherwise it earns 0.
   - Semester moyenne = average of ECUE grades weighted by ECUE
     coefficients (equal to UE averages weighted by UE coefficients).
   - Decision for one semester:
       all UEs validated + moyenne >= 10  -> validated (all credits)
       moyenne >= 10, some UE below 10   -> credits (admitted by credits)
       moyenne < 10                      -> failed
   ========================================================= */
function round2(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function formatAverage(value) {
  return value.toFixed(2);
}

function parseGrade(raw) {
  const text = String(raw == null ? '' : raw).trim().replace(',', '.');
  if (text === '') return { empty: true, valid: false, value: null };
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return { empty: false, valid: false, value: null };
  const value = Number(text);
  if (!Number.isFinite(value) || value < 0 || value > 20) {
    return { empty: false, valid: false, value: null };
  }
  return { empty: false, valid: true, value };
}

function computeResults(semesterId, grades) {
  const semester = SEMESTERS[semesterId];
  if (!semester) throw new Error('Unknown semester: ' + semesterId);
  const source = grades || {};

  let semesterPoints = 0;
  let semesterWeight = 0;
  let entered = 0;
  let totalEcues = 0;

  const ues = semester.ues.map((ue) => {
    let uePoints = 0;
    let ueWeight = 0;
    let ueEntered = 0;

    const ecues = ue.ecues.map((ecue) => {
      totalEcues += 1;
      const parsed = parseGrade(source[ecue.code]);
      let status = 'empty';
      if (parsed.valid) {
        status = 'entered';
        entered += 1;
        ueEntered += 1;
        uePoints += parsed.value * ecue.coef;
        ueWeight += ecue.coef;
        semesterPoints += parsed.value * ecue.coef;
        semesterWeight += ecue.coef;
      } else if (!parsed.empty) {
        status = 'invalid';
      }
      return {
        code: ecue.code,
        name: ecue.name,
        credits: ecue.credits,
        coef: ecue.coef,
        grade: parsed.valid ? parsed.value : null,
        status
      };
    });

    const complete = ueEntered === ue.ecues.length;
    const average = ueWeight > 0 ? round2(uePoints / ueWeight) : null;
    const validated = complete && average !== null && average >= 10;
    const failed = complete && average !== null && average < 10;

    return {
      code: ue.code,
      name: ue.name,
      type: ue.type,
      credits: ue.credits,
      coef: ue.coef,
      ecues,
      average,
      complete,
      validated,
      failed,
      status: validated ? 'validated' : failed ? 'failed' : 'pending',
      creditsEarned: validated ? ue.credits : 0
    };
  });

  const average = semesterWeight > 0 ? round2(semesterPoints / semesterWeight) : null;
  const complete = totalEcues > 0 && entered === totalEcues;
  const creditsEarned = ues.reduce((sum, ue) => sum + ue.creditsEarned, 0);
  const creditsTotal = semester.totalCredits;
  const creditsRemaining = creditsTotal - creditsEarned;
  const failedUes = ues.filter((ue) => ue.failed);
  const allUesValidated = ues.every((ue) => ue.validated);

  let decision = 'pending';
  if (complete) {
    if (average !== null && average >= 10 && allUesValidated) decision = 'validated';
    else if (average !== null && average >= 10) decision = 'credits';
    else decision = 'failed';
  }

  return {
    semesterId: semester.id,
    semester,
    ues,
    average,
    complete,
    entered,
    totalEcues,
    creditsEarned,
    creditsTotal,
    creditsRemaining,
    failedUes,
    allUesValidated,
    decision
  };
}

function getDecisionCopy(result) {
  if (result.decision === 'pending') {
    const left = result.totalEcues - result.entered;
    let text;
    if (result.entered === 0) {
      text = 'Enter your ECUE grades to see your moyenne, credits and result.';
    } else {
      const held = result.creditsEarned > 0
        ? 'Validated UEs already hold ' + result.creditsEarned + ' credits.'
        : 'Validated UEs will hold their credits here.';
      text = left + ' grade' + (left === 1 ? '' : 's') + ' left. ' + held;
    }
    return { word: 'In progress', title: 'Waiting for your grades', text, icon: '…' };
  }

  const codes = result.failedUes.map((ue) => ue.code).join(', ');

  if (result.decision === 'validated') {
    return {
      word: 'Pass · Admitted',
      title: 'Semester validated',
      text: 'Every UE is at 10.00 or above. You earn all ' + result.creditsTotal + ' credits.',
      icon: '✓'
    };
  }

  if (result.decision === 'credits') {
    return {
      word: 'Pass · Admitted by credits',
      title: 'Semester passed by credits',
      text: 'Your moyenne is 10.00 or above. Keep ' + result.creditsEarned + ' credits. Retake the ECUEs of ' + codes + '; ' + result.creditsRemaining + ' credits remain to acquire.',
      icon: '✓'
    };
  }

  const text = result.creditsEarned === 0
    ? 'Your moyenne is below 10.00 and no UE is validated. Retake all UEs: ' + codes + '.'
    : 'Your moyenne is below 10.00. You keep ' + result.creditsEarned + ' credits from validated UEs and must retake ' + codes + '.';

  return {
    word: 'Fail · Not admitted',
    title: 'Semester not validated',
    text,
    icon: '!'
  };
}

/* =========================================================
   Page behaviour
   ========================================================= */
function initApp() {
  const byId = (id) => document.getElementById(id);
  const els = {
    chooser: byId('chooser'),
    chooserTitle: byId('chooser-title'),
    calculator: byId('calculator'),
    changeSemester: byId('changeSemester'),
    headerSemester: byId('headerSemester'),
    calcEyebrow: byId('calcEyebrow'),
    calcTitle: byId('calc-title'),
    resetGrades: byId('resetGrades'),
    ueList: byId('ueList'),
    summaryCard: byId('summaryCard'),
    summaryMode: byId('summaryMode'),
    gauge: byId('gauge'),
    gaugeValue: byId('gaugeValue'),
    gaugeCaption: byId('gaugeCaption'),
    creditsEarned: byId('creditsEarned'),
    creditsRemaining: byId('creditsRemaining'),
    progressText: byId('progressText'),
    progressBar: byId('progressBar'),
    progressFill: byId('progressFill'),
    decisionCard: byId('decisionCard'),
    decisionIcon: byId('decisionIcon'),
    decisionWord: byId('decisionWord'),
    decisionTitle: byId('decisionTitle'),
    decisionText: byId('decisionText')
  };

  const state = {
    semesterId: null,
    grades: { 1: {}, 2: {} }
  };

  function syncInputState(input) {
    const parsed = parseGrade(input.value);
    const invalid = !parsed.empty && !parsed.valid;
    input.classList.toggle('is-invalid', invalid);
    input.setAttribute('aria-invalid', invalid ? 'true' : 'false');
    const error = byId('err-' + input.dataset.ecue);
    if (error) error.hidden = !invalid;
    return parsed;
  }

  function refresh() {
    if (!state.semesterId) return;
    const result = computeResults(state.semesterId, state.grades[state.semesterId]);

    result.ues.forEach((ue) => {
      const card = byId('ueCard-' + ue.code);
      const avgEl = byId('ueAvg-' + ue.code);
      const labelEl = byId('ueAvgLabel-' + ue.code);
      const badgeEl = byId('ueBadge-' + ue.code);
      if (!card || !avgEl || !badgeEl) return;

      card.classList.toggle('is-validated', ue.validated);
      card.classList.toggle('is-failed', ue.failed);
      avgEl.textContent = ue.average === null ? '—' : formatAverage(ue.average);
      if (labelEl) {
        labelEl.textContent = ue.average !== null && !ue.complete ? 'UE moyenne · partial' : 'UE moyenne';
      }

      let badgeText = 'Pending';
      let badgeClass = 'status--pending';
      if (ue.validated) {
        badgeText = 'Validated';
        badgeClass = 'status--validated';
      } else if (ue.failed) {
        badgeText = 'Below 10';
        badgeClass = 'status--failed';
      } else if (ue.ecues.some((ecue) => ecue.grade !== null)) {
        badgeText = 'In progress';
        badgeClass = 'status--partial';
      }
      badgeEl.textContent = badgeText;
      badgeEl.className = 'status-badge ' + badgeClass;
    });

    els.gaugeValue.textContent = result.average === null ? '—' : formatAverage(result.average);
    const gaugePercent = result.average === null ? 0 : Math.max(0, Math.min(100, (result.average / 20) * 100));
    els.gauge.style.setProperty('--gauge-value', gaugePercent + '%');
    els.gauge.dataset.state = result.decision;
    els.gauge.setAttribute('aria-label', result.average === null
      ? 'Semester moyenne: no grades entered'
      : 'Semester moyenne: ' + formatAverage(result.average) + ' out of 20');
    els.summaryCard.dataset.state = result.decision;

    const mode = result.complete ? 'final' : result.entered > 0 ? 'live' : 'ready';
    els.summaryMode.dataset.mode = mode;
    els.summaryMode.textContent = mode === 'final' ? 'Final' : mode === 'live' ? 'Live' : 'Ready';

    els.creditsEarned.textContent = String(result.creditsEarned);
    els.creditsRemaining.textContent = String(result.creditsRemaining);
    els.progressText.textContent = result.entered + ' / ' + result.totalEcues;
    const progress = result.totalEcues ? (result.entered / result.totalEcues) * 100 : 0;
    els.progressFill.style.width = progress + '%';
    els.progressBar.setAttribute('aria-valuenow', String(result.entered));
    els.progressBar.setAttribute('aria-valuemax', String(result.totalEcues));

    const copy = getDecisionCopy(result);
    els.decisionCard.className = 'decision decision--' + result.decision;
    els.decisionIcon.textContent = copy.icon;
    els.decisionWord.textContent = copy.word;
    els.decisionTitle.textContent = copy.title;
    els.decisionText.textContent = copy.text;

    let caption = 'Enter your grades to begin.';
    if (result.entered > 0 && !result.complete) {
      caption = 'Provisional moyenne · ' + result.entered + ' of ' + result.totalEcues + ' grades entered.';
    } else if (result.complete) {
      if (result.decision === 'validated') caption = 'Final moyenne · every UE is validated.';
      else if (result.decision === 'credits') caption = 'Final moyenne · some UEs are below 10.00.';
      else caption = 'Final moyenne · below the 10.00 pass mark.';
    }
    els.gaugeCaption.textContent = caption;
  }

  function gradeFieldTemplate(ecue) {
    return [
      '<div class="ecue-row">',
      '  <div class="ecue-info">',
      '    <div class="ecue-line">',
      '      <span class="ecue-code">' + ecue.code + '</span>',
      '      <span class="ecue-name">' + ecue.name + '</span>',
      '    </div>',
      '    <div class="ecue-tags">',
      '      <span>' + ecue.credits + ' ' + (ecue.credits === 1 ? 'credit' : 'credits') + '</span>',
      '      <span>ECUE coef ' + ecue.coef + '</span>',
      '    </div>',
      '  </div>',
      '  <div class="grade-field">',
      '    <div class="grade-wrap">',
      '      <input class="grade-input" id="grade-' + ecue.code + '" data-ecue="' + ecue.code + '" type="text" inputmode="decimal" autocomplete="off" maxlength="5" placeholder="—" aria-label="' + ecue.code + ' ' + ecue.name + ': grade out of 20" aria-describedby="err-' + ecue.code + '">',
      '      <span aria-hidden="true">/20</span>',
      '    </div>',
      '    <p class="field-error" id="err-' + ecue.code + '" hidden>Enter a number from 0 to 20.</p>',
      '  </div>',
      '</div>'
    ].join('\n');
  }

  function ueCardTemplate(ue, index) {
    return [
      '<article class="ue-card" id="ueCard-' + ue.code + '" data-ue="' + ue.code + '">',
      '  <div class="ue-head">',
      '    <div class="ue-index" aria-hidden="true">' + String(index + 1).padStart(2, '0') + '</div>',
      '    <div class="ue-title">',
      '      <div class="ue-code-row">',
      '        <span class="code-chip">' + ue.code + '</span>',
      '        <span class="type-chip">' + ue.type + '</span>',
      '      </div>',
      '      <h2>' + ue.name + '</h2>',
      '      <p class="ue-meta"><strong>' + ue.credits + ' credits</strong><span>·</span>UE coefficient ' + ue.coef + '</p>',
      '    </div>',
      '    <div class="ue-result">',
      '      <span class="ue-avg-label" id="ueAvgLabel-' + ue.code + '">UE moyenne</span>',
      '      <div class="ue-avg-line">',
      '        <strong><span id="ueAvg-' + ue.code + '">—</span><small>/20</small></strong>',
      '        <span class="status-badge status--pending" id="ueBadge-' + ue.code + '">Pending</span>',
      '      </div>',
      '    </div>',
      '  </div>',
      '  <div class="ecue-list">',
      ue.ecues.map(gradeFieldTemplate).join('\n'),
      '  </div>',
      '</article>'
    ].join('\n');
  }

  function renderSemester() {
    const semester = SEMESTERS[state.semesterId];
    const semesterGrades = state.grades[state.semesterId];

    els.headerSemester.textContent = String(semester.id);
    els.calcEyebrow.textContent = 'Semester ' + semester.id + ' · ' + semester.totalCredits + ' credits · coefficient ' + semester.totalCoef;
    els.calcTitle.innerHTML = 'Semester ' + semester.id + ' <span>grade sheet</span>';
    els.ueList.innerHTML = semester.ues.map(ueCardTemplate).join('\n');

    els.ueList.querySelectorAll('.grade-input').forEach((input) => {
      input.value = semesterGrades[input.dataset.ecue] || '';
      syncInputState(input);
    });

    refresh();
  }

  function showCalculator(semesterId) {
    state.semesterId = semesterId;
    els.chooser.hidden = true;
    els.calculator.hidden = false;
    renderSemester();
    window.scrollTo(0, 0);
    els.calcTitle.focus({ preventScroll: true });
  }

  function showChooser(focusCurrent) {
    els.calculator.hidden = true;
    els.chooser.hidden = false;
    window.scrollTo(0, 0);
    let target = els.chooserTitle;
    if (focusCurrent && state.semesterId) {
      target = document.querySelector('.semester-card[data-semester="' + state.semesterId + '"]') || target;
    }
    target.focus({ preventScroll: true });
  }

  document.querySelectorAll('.semester-card').forEach((button) => {
    button.addEventListener('click', () => {
      showCalculator(Number(button.dataset.semester));
    });
  });

  els.changeSemester.addEventListener('click', () => showChooser(true));

  els.ueList.addEventListener('input', (event) => {
    const input = event.target.closest('.grade-input');
    if (!input) return;
    syncInputState(input);
    state.grades[state.semesterId][input.dataset.ecue] = input.value;
    refresh();
  });

  els.ueList.addEventListener('focusout', (event) => {
    const input = event.target.closest('.grade-input');
    if (!input) return;
    const parsed = syncInputState(input);
    if (parsed.valid) input.value = parsed.value.toFixed(2);
    else if (parsed.empty) input.value = '';
    state.grades[state.semesterId][input.dataset.ecue] = input.value;
    refresh();
  });

  els.ueList.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const input = event.target.closest('.grade-input');
    if (!input) return;
    event.preventDefault();
    const inputs = Array.from(els.ueList.querySelectorAll('.grade-input'));
    const next = inputs[inputs.indexOf(input) + 1];
    if (next) {
      next.focus();
      next.select();
    }
  });

  els.resetGrades.addEventListener('click', () => {
    state.grades[state.semesterId] = {};
    els.ueList.querySelectorAll('.grade-input').forEach((input) => {
      input.value = '';
      syncInputState(input);
    });
    refresh();
    const firstInput = els.ueList.querySelector('.grade-input');
    if (firstInput) firstInput.focus();
  });
}

/* Exports for a quick Node check. Browsers ignore this block. */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SEMESTERS, computeResults, parseGrade, round2, getDecisionCopy };
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
}
