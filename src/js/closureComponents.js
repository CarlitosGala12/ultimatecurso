/**
 * ============================================================================
 * COMPONENTES DE EVALUACIÓN FINAL Y CIERRE (SECCIONES VII Y VIII):
 * src/js/closureComponents.js
 * ============================================================================
 */

(function () {
  function escapeHtml(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function renderFinalExamView(state) {
    const exam = window.LMS_DATA.FINAL_EXAM_DATA;
    const answers = state.finalExamAnswers || {};
    const totalAnswered = exam.questions.filter(
      (q) => answers[q.id] !== undefined
    ).length;
    const passed =
      state.finalExamScore !== null && state.finalExamScore >= exam.passingScore;

    const resultBanner =
      state.finalExamSubmitted && state.finalExamScore !== null
        ? `
      <div class="rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        passed
          ? 'bg-emerald-950/45 border-emerald-500/50 text-emerald-100'
          : 'bg-rose-950/40 border-rose-500/50 text-rose-100'
      }">
        <div class="flex items-center gap-3">
          <i data-lucide="trophy" class="w-8 h-8 ${
            passed ? 'text-emerald-400' : 'text-rose-400'
          } shrink-0"></i>
          <div>
            <div class="text-lg font-extrabold">
              Resultado Final: ${state.finalExamScore}% (Nota mínima aprobatoria: ${
            exam.passingScore
          }%)
            </div>
            <p class="text-xs sm:text-sm opacity-90">
              ${
                passed
                  ? '¡Felicitaciones! Aprobaste la Evaluación Final Certificable. Tu Certificado Digital ya está desbloqueado en la sección de Cierre.'
                  : 'No alcanzaste el 70% requerido. Revisa la retroalimentación y vuelve a intentarlo.'
              }
            </p>
          </div>
        </div>
        ${
          passed
            ? `
          <button
            type="button"
            data-action="select-closure"
            class="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold cursor-pointer shrink-0"
          >
            Ir a Cierre y Certificado Digital
          </button>
        `
            : ''
        }
      </div>
    `
        : '';

    const questionsHtml = exam.questions
      .map((q) => {
        const chosen = answers[q.id];
        const isCorrect = chosen === q.correctIndex;

        const optsHtml = q.options
          .map((opt, idx) => {
            const isChosen = chosen === idx;
            let cls =
              'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600';
            if (state.finalExamSubmitted) {
              if (idx === q.correctIndex) {
                cls =
                  'bg-emerald-950/50 border-emerald-500 text-emerald-200 font-semibold';
              } else if (isChosen) {
                cls = 'bg-rose-950/50 border-rose-500 text-rose-200';
              }
            } else if (isChosen) {
              cls = 'bg-amber-500/20 border-amber-400 text-white font-semibold';
            }

            return `
              <button
                type="button"
                ${state.finalExamSubmitted ? 'disabled' : ''}
                data-action="select-final-exam-answer"
                data-question-id="${q.id}"
                data-option-index="${idx}"
                class="w-full text-left p-3 rounded-lg border text-xs sm:text-sm transition-all cursor-pointer ${cls}"
              >
                ${escapeHtml(opt)}
              </button>
            `;
          })
          .join('');

        return `
          <div class="rounded-xl border border-slate-800 bg-slate-950/75 p-4 sm:p-5 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold text-amber-400">
                Pregunta ${q.number} de ${exam.questions.length}
              </span>
              <span class="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-cyan-300">
                ${escapeHtml(q.category)}
              </span>
            </div>
            <p class="text-sm sm:text-base font-bold text-white">${escapeHtml(
              q.question
            )}</p>
            <div class="space-y-2">${optsHtml}</div>
            ${
              state.finalExamSubmitted
                ? `
              <div class="p-3 rounded-lg border text-xs sm:text-sm leading-relaxed ${
                isCorrect
                  ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-200'
                  : 'bg-amber-950/35 border-amber-500/40 text-amber-200'
              }">
                <strong>Sustento Normativo: </strong>${escapeHtml(q.explanation)}
              </div>
            `
                : ''
            }
          </div>
        `;
      })
      .join('');

    const innerHtml = `
      <div class="max-w-5xl mx-auto space-y-6 pb-12">
        <div class="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 p-5 sm:p-6 shadow-xl">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span class="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Sección VII • Evaluación Sumativa
              </span>
              <h1 class="text-xl sm:text-2xl font-extrabold text-white mt-2">${escapeHtml(
                exam.title
              )}</h1>
              <p class="text-sm text-slate-300 mt-1">${escapeHtml(
                exam.subtitle
              )}</p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="text-xs font-bold px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200">
                Respondidas: ${totalAnswered}/${exam.questions.length}
              </span>
              ${
                state.finalExamSubmitted
                  ? `
                <button
                  type="button"
                  data-action="reset-final-exam"
                  class="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
                >
                  <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
                  Reintentar
                </button>
              `
                  : ''
              }
            </div>
          </div>
        </div>

        ${resultBanner}

        <div class="space-y-4">${questionsHtml}</div>

        ${
          !state.finalExamSubmitted
            ? `
          <div class="flex justify-end pt-2">
            <button
              type="button"
              ${totalAnswered < exam.questions.length ? 'disabled' : ''}
              data-action="submit-final-exam"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-slate-950 text-sm font-extrabold cursor-pointer"
            >
              <i data-lucide="clipboard-check" class="w-4 h-4"></i>
              Enviar Evaluación Final (${totalAnswered}/${exam.questions.length})
            </button>
          </div>
        `
            : ''
        }
      </div>
    `;
    return window.LMS_CAMPUS_VIEWS.renderExamSecurityWrapper(
      'final-exam',
      'Evaluación Final Certificable (20 Preguntas)',
      state.finalExamSubmitted,
      state,
      innerHtml
    );
  }

  function renderClosureView(state, uiState) {
    const closure = window.LMS_DATA.CLOSURE_DATA;
    const uState = uiState || {};
    const selectedLayerId = state.closureSelectedLayerId || 'layer-iso';
    const activeLayer =
      closure.ecosystemLayers.find((l) => l.id === selectedLayerId) ||
      closure.ecosystemLayers[0];

    const layerColors = {
      amber: {
        border: 'border-amber-500/60 bg-amber-950/30',
        badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
        title: 'text-amber-300',
      },
      cyan: {
        border: 'border-cyan-500/60 bg-cyan-950/30',
        badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
        title: 'text-cyan-300',
      },
      emerald: {
        border: 'border-emerald-500/60 bg-emerald-950/30',
        badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
        title: 'text-emerald-300',
      },
    };

    const layersButtonsHtml = closure.ecosystemLayers
      .map((layer) => {
        const isSel = layer.id === activeLayer.id;
        const theme = layerColors[layer.colorTheme] || layerColors.amber;
        return `
          <button
            type="button"
            data-action="select-closure-layer"
            data-layer-id="${layer.id}"
            class="w-full text-left p-4 sm:p-5 rounded-xl border transition-all cursor-pointer ${
              isSel
                ? `${theme.border} shadow-lg ring-1 ring-white/10`
                : 'bg-slate-950/75 border-slate-800 hover:border-slate-700'
            }"
          >
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span class="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                  theme.badge
                }">
                  ${escapeHtml(layer.layerTitle)}
                </span>
                <h3 class="text-base sm:text-lg font-extrabold text-white mt-1.5">${escapeHtml(
                  layer.frameworkName
                )}</h3>
              </div>
              <span class="text-xs font-mono font-bold ${theme.title} shrink-0">
                ${escapeHtml(layer.roleQuestion)}
              </span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-2 mt-3">
              ${layer.highlights
                .map(
                  (h) => `
                <div class="text-xs text-slate-300 bg-slate-900/80 border border-slate-800/80 rounded-lg p-2.5 flex items-start gap-1.5">
                  <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5"></i>
                  <span>${escapeHtml(h)}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </button>
        `;
      })
      .join('');

    const skillsHtml = closure.skillsAchieved
      .map(
        (sk) => `
        <div class="rounded-xl border border-slate-800 bg-slate-950/75 p-5 space-y-2.5">
          <span class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-500/15 text-cyan-300 border border-cyan-500/30">
            Competencia ${sk.number} • ${escapeHtml(sk.frameworkBadge)}
          </span>
          <h3 class="text-base font-bold text-white">${escapeHtml(
            sk.title
          )}</h3>
          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${escapeHtml(
            sk.description
          )}</p>
        </div>
      `
      )
      .join('');

    const bibHtml = closure.bibliography
      .map(
        (b) => `
        <div class="rounded-xl border border-slate-800 bg-slate-950/75 p-4 flex flex-col justify-between space-y-3">
          <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">${escapeHtml(
            b.citation
          )}</p>
          <div class="flex flex-wrap gap-2 pt-1">
            <a
              href="${b.primaryUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-cyan-300"
            >
              ${escapeHtml(b.primaryUrlLabel)}
              <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            </a>
            ${
              b.toolUrl
                ? `
              <a
                href="${b.toolUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/50 hover:bg-emerald-900/50 border border-emerald-500/30 text-xs font-bold text-emerald-300"
              >
                ${escapeHtml(b.toolLabel)}
                <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
              </a>
            `
                : ''
            }
          </div>
        </div>
      `
      )
      .join('');

    // Encuesta de satisfacción
    const survey = state.satisfactionSurvey || {};
    const surveyRowsHtml = closure.surveyQuestions
      .map((sq) => {
        const currentVal = Number(survey[sq.id] || 0);
        const starsHtml = [1, 2, 3, 4, 5]
          .map((star) => {
            const filled = star <= currentVal;
            return `
              <button
                type="button"
                data-action="set-survey-rating"
                data-field="${sq.id}"
                data-stars="${star}"
                aria-label="Calificar con ${star} estrellas"
                class="p-1.5 rounded-lg transition-transform hover:scale-110 cursor-pointer ${
                  filled ? 'text-amber-400' : 'text-slate-600 hover:text-slate-400'
                }"
              >
                <i data-lucide="star" class="w-6 h-6 ${
                  filled ? 'fill-amber-400' : ''
                }"></i>
              </button>
            `;
          })
          .join('');

        return `
          <div class="rounded-xl border border-slate-800 bg-slate-950/75 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span class="text-sm font-semibold text-white">${escapeHtml(
              sq.label
            )}</span>
            <div class="flex items-center gap-1 shrink-0">
              ${starsHtml}
              <span class="ml-2 text-xs font-mono text-amber-300">${currentVal}/5</span>
            </div>
          </div>
        `;
      })
      .join('');

    // Estado de Certificados Modulares y Final (sin vista previa hasta terminar)
    const moduleCerts = window.LMS_STORAGE.computeModuleCertificates(state);
    const finalStatus = window.LMS_STORAGE.computeFinalCourseCertificateStatus(state);
    const activeModCert =
      moduleCerts.find(
        (m) => m.moduleId === uState.closureSelectedModCertId && m.isUnlocked
      ) || null;
    const issueDate = new Date().toLocaleDateString('es-PE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const moduleCertCardsHtml = moduleCerts
      .map(
        (mc) => `
        <div class="rounded-xl border p-4 space-y-3 ${
          mc.isUnlocked
            ? 'bg-emerald-950/25 border-emerald-500/45'
            : 'bg-slate-950/75 border-slate-800'
        }">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              ${escapeHtml(mc.code)} • ${escapeHtml(mc.hoursLabel)}
            </span>
            ${
              mc.isUnlocked
                ? `<span class="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-400"><i data-lucide="check-circle-2" class="w-4 h-4"></i><span>Aprobado (${mc.score}%)</span></span>`
                : `<span class="inline-flex items-center gap-1 text-xs font-bold text-slate-400"><i data-lucide="lock" class="w-3.5 h-3.5 text-amber-400"></i><span>Bloqueado</span></span>`
            }
          </div>
          <h3 class="text-sm font-extrabold text-white">${escapeHtml(mc.title)}</h3>
          <div class="text-xs text-slate-300 flex items-center justify-between">
            <span>Procesos: ${mc.completedProcessesCount}/8</span>
            <span>Nota: ${mc.score !== null ? `${mc.score}%` : 'Pendiente (≥ 70%)'}</span>
          </div>
          ${
            mc.isUnlocked
              ? `<button type="button" data-action="select-closure-mod-cert" data-module-id="${escapeHtml(mc.moduleId)}" class="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold cursor-pointer inline-flex items-center justify-center gap-2"><i data-lucide="shield-check" class="w-4 h-4"></i><span>Ver e Imprimir Certificado (${escapeHtml(mc.code)})</span></button>`
              : `<button type="button" data-action="go-to-module-from-cert" data-module-id="${escapeHtml(mc.moduleId)}" class="w-full py-2 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold cursor-pointer">Ir a completar ${escapeHtml(mc.code)} →</button>`
          }
        </div>
      `
      )
      .join('');

    const activeModCertSectionHtml = activeModCert
      ? `
      <div class="space-y-4 pt-2">
        <div class="no-print flex flex-wrap items-center justify-between gap-3">
          <span class="text-xs font-bold uppercase tracking-wider text-emerald-300">
            Certificado Modular Oficial — ${escapeHtml(activeModCert.code)} (${escapeHtml(activeModCert.hoursLabel)})
          </span>
          <button type="button" data-action="print-closure-diploma" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold cursor-pointer">
            <i data-lucide="printer" class="w-4 h-4"></i>
            <span>Imprimir / Guardar PDF (${escapeHtml(activeModCert.code)})</span>
          </button>
        </div>
        ${window.LMS_CAMPUS_VIEWS.renderCyberCertificateCard({
          id: 'closure-module-diploma-printable',
          nameDisplayId: 'closure-diploma-name-display',
          certificateTitle: `CERTIFICADO DE APROBACIÓN — ${activeModCert.code}`,
          subtitlePrefix: `POR HABER COMPLETADO Y APROBADO SATISFACTORIAMENTE EL ${activeModCert.code} DEL PROGRAMA DE CIBERSEGURIDAD (G4-CIBER-2026):`,
          programTitle: `${activeModCert.title} (${activeModCert.frameworkBadge})`,
          studentName: state.studentName,
          studentDni: state.studentDni,
          studentOrganization: state.studentOrganization,
          hoursLabel: activeModCert.hoursLabel,
          gradePercent: activeModCert.score,
          verificationCode: activeModCert.verificationCode,
          issueDate: issueDate,
          frameworkMetrics: [
            { label: `MOD${activeModCert.moduleNumber}`, value: activeModCert.score ?? 100, color: '#0284C7' },
            { label: 'PROC', value: 100, color: '#0D9488' },
            { label: 'HRS', value: 100, color: '#D97706' },
            { label: 'NOTA', value: activeModCert.score ?? 100, color: '#059669' },
          ],
        })}
      </div>
    `
      : '';

    const certificateSectionHtml = finalStatus.isUnlocked
      ? `
      <div class="space-y-5">
        <div class="no-print flex flex-col md:flex-row md:items-end justify-between gap-4 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
          <div class="flex-1 space-y-1.5">
            <label for="closure-student-name-input" class="block text-xs font-bold uppercase tracking-wider text-amber-300">
              Nombre y Apellidos Completos del Participante (en tiempo real)
            </label>
            <input
              id="closure-student-name-input"
              type="text"
              data-action="closure-student-name-input"
              value="${escapeHtml(state.studentName || '')}"
              placeholder="Ej. María Fernanda Torres Mendoza"
              class="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
            />
          </div>

          <button
            type="button"
            data-action="print-closure-diploma"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold shadow-lg shadow-amber-500/20 cursor-pointer shrink-0"
          >
            <i data-lucide="printer" class="w-4 h-4"></i>
            Descargar / Imprimir Certificado Final en PDF
          </button>
        </div>

        ${window.LMS_CAMPUS_VIEWS.renderCyberCertificateCard({
          id: 'closure-diploma-printable',
          nameDisplayId: 'closure-diploma-name-display',
          certificateTitle: 'CERTIFICADO DE APROBACIÓN',
          subtitlePrefix:
            'POR HABER CULMINADO Y APROBADO SATISFACTORIAMENTE EL PROGRAMA ESPECIALIZADO EN CIBERSEGURIDAD (G4-CIBER-2026):',
          programTitle:
            'MARCOS Y BUENAS PRÁCTICAS DE CIBERSEGURIDAD: ISO/IEC 27001/27002:2022, NIST CSF 2.0 Y CIS CONTROLS v8.1',
          studentName: state.studentName,
          studentDni: state.studentDni,
          studentOrganization: state.studentOrganization,
          hoursLabel: finalStatus.hoursLabel,
          gradePercent: finalStatus.finalExamScore,
          verificationCode: finalStatus.verificationCode,
          issueDate: issueDate,
          frameworkMetrics: [
            { label: 'ISO', value: state.quizScore ?? 100, color: '#0284C7' },
            { label: 'NIST', value: state.mod2QuizScore ?? 100, color: '#0D9488' },
            { label: 'CIS', value: state.mod3QuizScore ?? 100, color: '#D97706' },
            { label: 'FINAL', value: finalStatus.finalExamScore ?? 100, color: '#059669' },
          ],
        })}
      </div>
    `
      : `
      <div id="closure-final-locked" class="no-print rounded-2xl border-2 border-amber-500/35 bg-slate-950/90 p-6 sm:p-8 text-center space-y-5">
        <div class="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center mx-auto">
          <i data-lucide="lock" class="w-8 h-8"></i>
        </div>
        <div class="space-y-2 max-w-xl mx-auto">
          <span class="inline-block text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Certificado Final Bloqueado • Sin Vista Previa
          </span>
          <h3 class="text-lg sm:text-xl font-extrabold text-white">
            Disponible únicamente al finalizar todo el curso (100%)
          </h3>
          <p class="text-sm text-slate-300">
            Completa la Sección 0, los 4 módulos (8/8 procesos cada uno) y aprueba la Evaluación Final con al menos 70% para desbloquear tu Certificado Final.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto text-left text-xs">
          <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div class="flex items-center justify-between font-bold text-slate-200">
              <span>Sección 0</span>
              <i data-lucide="check-circle-2" class="w-4 h-4 ${finalStatus.sectionZeroDone ? 'text-emerald-400' : 'text-slate-600'}"></i>
            </div>
            <p class="text-slate-400">${finalStatus.sectionZeroDone ? 'Completada' : 'Pendiente'}</p>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div class="flex items-center justify-between font-bold text-slate-200">
              <span>Módulos 1 al 4</span>
              <i data-lucide="check-circle-2" class="w-4 h-4 ${finalStatus.allModulesDone ? 'text-emerald-400' : 'text-slate-600'}"></i>
            </div>
            <p class="text-slate-400">${finalStatus.completedModulesCount} / 4 completados</p>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div class="flex items-center justify-between font-bold text-slate-200">
              <span>Evaluación Final</span>
              <i data-lucide="check-circle-2" class="w-4 h-4 ${finalStatus.finalExamPassed ? 'text-emerald-400' : 'text-slate-600'}"></i>
            </div>
            <p class="text-slate-400">${
              finalStatus.finalExamScore !== null
                ? `${finalStatus.finalExamScore}% (mín. 70%)`
                : 'Pendiente por rendir'
            }</p>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3">
          <button type="button" data-action="select-final-exam" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-extrabold cursor-pointer">
            <i data-lucide="clipboard-check" class="w-4 h-4"></i>
            Ir a Rendir el Examen Final
          </button>
          <button type="button" data-action="select-dashboard" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer">
            <i data-lucide="award" class="w-4 h-4 text-cyan-400"></i>
            Volver al Panel de Módulos
          </button>
        </div>
      </div>
    `;

    return `
      <div class="max-w-6xl mx-auto space-y-8 pb-12">
        <!-- Encabezado de Sección Final -->
        <div class="no-print rounded-2xl border border-amber-500/35 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 p-6 shadow-xl">
          <span class="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Secciones VII y VIII • Cierre del Programa
          </span>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-white mt-2">${escapeHtml(
            closure.title
          )}</h1>
          <p class="text-sm text-slate-300 mt-1.5">${escapeHtml(
            closure.subtitle
          )}</p>
        </div>

        <!-- 1. DIAGRAMA INTEGRAL INTERACTIVO DE 3 CAPAS -->
        <section class="no-print rounded-2xl border border-slate-800 bg-slate-900/90 p-5 sm:p-6 space-y-5">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-cyan-400">
              1. Arquitectura Visual del Ecosistema
            </span>
            <h2 class="text-xl font-bold text-white mt-1">
              Diagrama Integral Interactivo en 3 Capas Conectadas
            </h2>
            <p class="text-sm text-slate-400 mt-1">
              Haz clic en cada capa para inspeccionar cómo fluye un control de punta a punta entre Gobernanza (ISO), Riesgo (NIST) y Ejecución Técnica (CIS).
            </p>
          </div>

          <div class="space-y-3">${layersButtonsHtml}</div>

          <div class="rounded-xl border border-cyan-500/35 bg-slate-950/85 p-5 space-y-3">
            <div class="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Detalle de Flujo en Capa Seleccionada: ${escapeHtml(
                activeLayer.frameworkName
              )}
            </div>
            <p class="text-sm text-slate-200 leading-relaxed">${escapeHtml(
              activeLayer.flowDetail
            )}</p>
            <div class="p-3.5 rounded-lg bg-slate-900 border border-slate-800 text-xs sm:text-sm text-amber-200">
              <strong class="text-amber-300">Traza Completa Punta a Punta: </strong>
              ${escapeHtml(closure.endToEndExample)}
            </div>
          </div>
        </section>

        <!-- 2. HABILIDADES DESARROLLADAS Y PAQUETE DE RECURSOS -->
        <section class="no-print rounded-2xl border border-slate-800 bg-slate-900/90 p-5 sm:p-6 space-y-5">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-emerald-400">
                2. Perfil de Egreso y Herramientas Reutilizables
              </span>
              <h2 class="text-xl font-bold text-white mt-1">
                Habilidades Desarrolladas y Paquete Consolidado de Plantillas
              </h2>
            </div>

            <button
              type="button"
              data-action="download-closure-bundle-csv"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-extrabold shadow-lg shadow-emerald-500/20 cursor-pointer shrink-0"
            >
              <i data-lucide="download" class="w-4 h-4"></i>
              Descargar Paquete Completo de Plantillas (.CSV compatible con Excel)
            </button>
          </div>

          ${
            state.closureBundleDownloaded
              ? `
            <div class="p-3 rounded-xl bg-emerald-950/45 border border-emerald-500/40 text-xs sm:text-sm text-emerald-200 flex items-center gap-2">
              <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-400 shrink-0"></i>
              <span>Paquete Consolidado (.CSV UTF-8 con BOM) descargado con las 3 secciones unificadas: Matriz Cruzada ISO-NIST-CIS, Checklist IG1 y Modelo SoA ISO 27001.</span>
            </div>
          `
              : ''
          }

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">${skillsHtml}</div>
        </section>

        <!-- 3. BIBLIOGRAFÍA OFICIAL Y HERRAMIENTAS GRATUITAS -->
        <section class="no-print rounded-2xl border border-slate-800 bg-slate-900/90 p-5 sm:p-6 space-y-5">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-violet-400">
              3. Sección VIII del Sílabo
            </span>
            <h2 class="text-xl font-bold text-white mt-1">
              Bibliografía Oficial y Herramientas Gratuitas para Continuar Aprendiendo
            </h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${bibHtml}</div>
        </section>

        <!-- 4. ENCUESTA BREVE DE SATISFACCIÓN -->
        <section class="no-print rounded-2xl border border-slate-800 bg-slate-900/90 p-5 sm:p-6 space-y-5">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-amber-400">
              4. Mejora Continua del Programa
            </span>
            <h2 class="text-xl font-bold text-white mt-1">
              Encuesta Breve de Satisfacción y Retroalimentación
            </h2>
            <p class="text-sm text-slate-400 mt-1">
              Evalúa de 1 a 5 estrellas tu experiencia en el curso. Tus respuestas quedan guardadas en localStorage.
            </p>
          </div>

          <div class="space-y-3">${surveyRowsHtml}</div>

          <div class="space-y-2">
            <label for="closure-survey-comments" class="block text-xs font-bold uppercase tracking-wider text-slate-400">
              Sugerencias de mejora (Opcional)
            </label>
            <textarea
              id="closure-survey-comments"
              data-action="closure-survey-comments-input"
              rows="3"
              placeholder="¿Qué te pareció más útil y qué mejorarías para futuras ediciones del curso G4-CIBER?"
              class="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
            >${escapeHtml(survey.comments || '')}</textarea>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              data-action="submit-closure-survey"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold cursor-pointer"
            >
              <i data-lucide="send" class="w-4 h-4"></i>
              Enviar Retroalimentación
            </button>

            ${
              survey.submitted
                ? `
              <span class="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-300">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-400"></i>
                ¡Gracias! Retroalimentación guardada exitosamente en tu navegador.
              </span>
            `
                : ''
            }
          </div>
        </section>

        <!-- 5. CERTIFICADOS POR MÓDULO (4 HORAS C/U) -->
        <section class="rounded-2xl border border-cyan-500/35 bg-slate-900/90 p-5 sm:p-6 space-y-5">
          <div class="no-print flex flex-wrap items-center justify-between gap-3">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-cyan-400">
                5. Acreditación Modular Independiente (4 Horas c/u)
              </span>
              <h2 class="text-xl font-bold text-white mt-1">
                Certificados por Módulo Completado y Aprobado
              </h2>
              <p class="text-xs sm:text-sm text-slate-400 mt-1">
                Cada módulo completado (8/8 procesos) y aprobado (≥ 70% en Comprueba) desbloquea su propio certificado oficial con horas académicas y nota obtenida.
              </p>
            </div>
            <span class="px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shrink-0">
              Desbloqueados: ${moduleCerts.filter((m) => m.isUnlocked).length} / 4
            </span>
          </div>

          <div class="no-print grid grid-cols-1 md:grid-cols-2 gap-4">${moduleCertCardsHtml}</div>
          ${activeModCertSectionHtml}
        </section>

        <!-- 6. CERTIFICADO FINAL DEL CURSO (BLOQUEADO HASTA FINALIZAR EL CURSO - SIN VISTA PREVIA) -->
        <section class="rounded-2xl border border-amber-500/35 bg-slate-900/90 p-5 sm:p-6 space-y-5">
          <div class="no-print">
            <span class="text-xs font-bold uppercase tracking-wider text-amber-400">
              6. Acreditación Final Oficial del Programa (24 Horas Académicas)
            </span>
            <h2 class="text-xl font-bold text-white mt-1">
              Certificado Final de Culminación y Aprobación
            </h2>
          </div>

          ${certificateSectionHtml}
        </section>
      </div>
    `;
  }

  window.LMS_CLOSURE_COMPONENTS = {
    renderFinalExamView: renderFinalExamView,
    renderClosureView: renderClosureView,
  };
})();
