/**
 * ============================================================================
 * GESTOR DE PROGRESO EN LOCALSTORAGE: src/js/storage.js
 * Persiste procesos completados (Módulo 1 y Módulo 2), sub-lecciones,
 * respuestas de laboratorios, simuladores, notas de cuestionario y apuntes.
 * ============================================================================
 */

(function () {
  const STORAGE_KEY = 'g4_ciber_2026_local_static_progress_v2';
  const REGISTRY_KEY = 'g4_ciber_2026_local_profiles_registry_v1';
  const ACTIVE_ID_KEY = 'g4_ciber_2026_local_active_id_v1';

  const DEFAULT_STATE = {
    activeView: {
      type: 'dashboard', // 'dashboard' | 'section-0' | 'module-1' | 'module-2' | 'module-3' | 'module-4' | 'final-exam' | 'closure'
      processId: 'inicia',
      lessonId: 'leccion-1-1',
    },
    sectionZeroCompleted: false,
    activeOrientationCardId: 'como-funciona',
    diagnosticAnswers: {},

    // MÓDULO 1
    completedProcesses: {
      inicia: false,
      aprende: false,
      observa: false,
      explora: false,
      practica: false,
      aplica: false,
      comprueba: false,
      recuerda: false,
    },
    completedLessons: {
      'leccion-1-1': false,
      'leccion-1-2': false,
      'leccion-1-3': false,
      'leccion-1-4': false,
    },
    lessonNotes: {
      'leccion-1-1': '',
      'leccion-1-2': '',
      'leccion-1-3': '',
      'leccion-1-4': '',
    },
    selectedClauseNumber: 'Cláusula 4',
    showOnlySyllabusFeaturedControls: false,
    selectedHashtagFilter: 'TODOS',
    iniciaSelectedOption: null,
    activeSoaStep: 1,
    expandedNcCaseIds: {
      'nc-1': true,
      'nc-2': false,
      'nc-3': false,
      'nc-4': false,
    },
    observaCheckpoints: {},
    soaDownloaded: false,
    practicaAct1Answers: {},
    practicaAct2Answers: {},
    aplicaSelectedOption: null,
    quizAnswers: {},
    quizSubmitted: false,
    quizScore: null,
    selectedRecuerdaPillarId: 'pilar-1',
    module1CompletedBanner: false,

    // MÓDULO 2 (NIST CSF 2.0)
    completedProcessesMod2: {
      inicia: false,
      aprende: false,
      observa: false,
      explora: false,
      practica: false,
      aplica: false,
      comprueba: false,
      recuerda: false,
    },
    completedLessonsMod2: {
      'leccion-2-1': false,
      'leccion-2-2': false,
      'leccion-2-3': false,
      'leccion-2-4': false,
    },
    lessonNotesMod2: {
      'leccion-2-1': '',
      'leccion-2-2': '',
      'leccion-2-3': '',
      'leccion-2-4': '',
    },
    mod2SelectedNistFnCode: 'GV',
    mod2IniciaSelectedOption: null,
    mod2SelectedHierarchyId: 'hier-pr-aa',
    mod2SelectedTimelineId: 'tl-1',
    mod2ObservaCheckpoints: {},
    mod2ActiveProfileStep: 1,
    mod2CoreMatrixDownloaded: false,
    mod2PracticaAct1Answers: {},
    mod2PracticaAct2SelectedTier: null,
    mod2AplicaSelectedOption: null,
    mod2QuizAnswers: {},
    mod2QuizSubmitted: false,
    mod2QuizScore: null,
    mod2SelectedRecuerdaPillarId: 'm2-pilar-1',
    module2CompletedBanner: false,

    // MÓDULO 3 (CIS CONTROLS v8.1)
    completedProcessesMod3: {
      inicia: false,
      aprende: false,
      observa: false,
      explora: false,
      practica: false,
      aplica: false,
      comprueba: false,
      recuerda: false,
    },
    completedLessonsMod3: {
      'leccion-3-1': false,
      'leccion-3-2': false,
      'leccion-3-3': false,
      'leccion-3-4': false,
    },
    lessonNotesMod3: {
      'leccion-3-1': '',
      'leccion-3-2': '',
      'leccion-3-3': '',
      'leccion-3-4': '',
    },
    mod3ControlsGroupFilter: 'TODOS',
    mod3ControlsSearch: '',
    mod3IniciaSelectedOption: null,
    mod3ObservaCheckpoints: {},
    mod3ActiveIg1Phase: 1,
    mod3ChecklistIgFilter: 'TODOS',
    mod3ChecklistDownloaded: false,
    mod3PracticaAct1Answers: {},
    mod3SequencerOrder: ['seq-3', 'seq-1', 'seq-5', 'seq-2', 'seq-4'],
    mod3SequencerChecked: false,
    mod3AplicaSelectedOption: null,
    mod3QuizAnswers: {},
    mod3QuizSubmitted: false,
    mod3QuizScore: null,
    mod3SelectedRecuerdaPillarId: 'm3-pilar-1',
    module3CompletedBanner: false,

    // MÓDULO 4 (INTEGRACIÓN Y MAPEO ISO-NIST-CIS)
    completedProcessesMod4: {
      inicia: false,
      aprende: false,
      observa: false,
      explora: false,
      practica: false,
      aplica: false,
      comprueba: false,
      recuerda: false,
    },
    completedLessonsMod4: {
      'leccion-4-1': false,
      'leccion-4-2': false,
      'leccion-4-3': false,
      'leccion-4-4': false,
      'leccion-4-5': false,
    },
    lessonNotesMod4: {
      'leccion-4-1': '',
      'leccion-4-2': '',
      'leccion-4-3': '',
      'leccion-4-4': '',
      'leccion-4-5': '',
    },
    mod4SelectedMatrixDomainId: 'dom-backups',
    mod4IniciaSelectedOption: null,
    mod4ObservaCheckpoints: {},
    mod4ReadingTabId: 'eq-directa',
    mod4MatrixDownloaded: false,
    mod4PracticaAct1Answers: {},
    mod4PracticaAct2Answers: {},
    mod4AplicaSelectedOption: null,
    mod4QuizAnswers: {},
    mod4QuizSubmitted: false,
    mod4QuizScore: null,
    mod4SelectedRecuerdaPillarId: 'm4-pilar-1',
    module4CompletedBanner: false,

    // EVALUACIÓN FINAL Y CIERRE (SECCIONES VII Y VIII)
    finalExamAnswers: {},
    finalExamSubmitted: false,
    finalExamScore: null,
    finalExamCompleted: false,
    closureSelectedLayerId: 'layer-iso',
    closureBundleDownloaded: false,
    closureInstructorPreview: false,
    closureCompleted: false,
    satisfactionSurvey: {
      didacticQuality: 0,
      labsUtility: 0,
      navigationExperience: 0,
      comments: '',
      submitted: false,
      submittedAt: null,
    },
    certificateVerificationCode: 'CERT-G4-2026-7492',

    isRegistered: false,
    accessId: '',
    studentName: 'Estudiante G4-CIBER',
    studentDni: '',
    studentEmail: '',
    studentOrganization: '',
    registeredAt: '',
    customVideoUrls: {},
    unlockedConclusions: {},
    revealedConcepts: {},
    revealedDiagramNodes: {},
    videoQuizAnswers: {},
    exploredLinks: {},
    reviewedRecuerdaPillars: {},
    lessonCompletionNotice: null,
    moduleExamResultNotice: null,
    moduleResetNotice: null,
    attemptsUsed: {},
    violationCount: 0,
    activeExamId: null,
    isCourseInvalidated: false,
    lastAnnulledNotice: null,
    examStrikeCounts: {},
    examTerminatedByViolation: {},
    examSecurityLogs: [],
    desktopSidebarCollapsed: false,
    dashboardExpandedStage: 2,
    sidebarExpanded: {
      module1: true,
      aprendeSubmenu: true,
      module2: true,
      mod2AprendeSubmenu: true,
      module3: true,
      mod3AprendeSubmenu: true,
      module4: true,
      mod4AprendeSubmenu: true,
      lockedModuleId: 'evaluacion-final',
    },
  };

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function mergeWithDefault(parsed) {
    const def = cloneDefaultState();
    return {
      ...def,
      ...parsed,
      activeView: {
        ...def.activeView,
        ...(parsed.activeView || {}),
      },
      completedProcesses: {
        ...def.completedProcesses,
        ...(parsed.completedProcesses || {}),
      },
      completedLessons: {
        ...def.completedLessons,
        ...(parsed.completedLessons || {}),
      },
      lessonNotes: {
        ...def.lessonNotes,
        ...(parsed.lessonNotes || {}),
      },
      expandedNcCaseIds: {
        ...def.expandedNcCaseIds,
        ...(parsed.expandedNcCaseIds || {}),
      },
      completedProcessesMod2: {
        ...def.completedProcessesMod2,
        ...(parsed.completedProcessesMod2 || {}),
      },
      completedLessonsMod2: {
        ...def.completedLessonsMod2,
        ...(parsed.completedLessonsMod2 || {}),
      },
      lessonNotesMod2: {
        ...def.lessonNotesMod2,
        ...(parsed.lessonNotesMod2 || {}),
      },
      completedProcessesMod3: {
        ...def.completedProcessesMod3,
        ...(parsed.completedProcessesMod3 || {}),
      },
      completedLessonsMod3: {
        ...def.completedLessonsMod3,
        ...(parsed.completedLessonsMod3 || {}),
      },
      lessonNotesMod3: {
        ...def.lessonNotesMod3,
        ...(parsed.lessonNotesMod3 || {}),
      },
      completedProcessesMod4: {
        ...def.completedProcessesMod4,
        ...(parsed.completedProcessesMod4 || {}),
      },
      completedLessonsMod4: {
        ...def.completedLessonsMod4,
        ...(parsed.completedLessonsMod4 || {}),
      },
      lessonNotesMod4: {
        ...def.lessonNotesMod4,
        ...(parsed.lessonNotesMod4 || {}),
      },
      satisfactionSurvey: {
        ...def.satisfactionSurvey,
        ...(parsed.satisfactionSurvey || {}),
      },
      customVideoUrls: {
        ...def.customVideoUrls,
        ...(parsed.customVideoUrls || {}),
      },
      unlockedConclusions: {
        ...def.unlockedConclusions,
        ...(parsed.unlockedConclusions || {}),
      },
      revealedConcepts: {
        ...def.revealedConcepts,
        ...(parsed.revealedConcepts || {}),
      },
      revealedDiagramNodes: {
        ...def.revealedDiagramNodes,
        ...(parsed.revealedDiagramNodes || {}),
      },
      videoQuizAnswers: {
        ...def.videoQuizAnswers,
        ...(parsed.videoQuizAnswers || {}),
      },
      exploredLinks: {
        ...def.exploredLinks,
        ...(parsed.exploredLinks || {}),
      },
      reviewedRecuerdaPillars: {
        ...def.reviewedRecuerdaPillars,
        ...(parsed.reviewedRecuerdaPillars || {}),
      },
      lessonCompletionNotice: null,
      moduleExamResultNotice: null,
      moduleResetNotice: parsed.moduleResetNotice || null,
      attemptsUsed: {
        ...def.attemptsUsed,
        ...(parsed.attemptsUsed || {}),
      },
      violationCount:
        typeof parsed.violationCount === 'number' ? parsed.violationCount : 0,
      activeExamId:
        typeof parsed.activeExamId === 'string' && parsed.activeExamId.trim()
          ? parsed.activeExamId
          : null,
      isCourseInvalidated: Boolean(parsed.isCourseInvalidated),
      lastAnnulledNotice: parsed.lastAnnulledNotice || null,
      examStrikeCounts: {
        ...def.examStrikeCounts,
        ...(parsed.examStrikeCounts || {}),
      },
      examTerminatedByViolation: {
        ...def.examTerminatedByViolation,
        ...(parsed.examTerminatedByViolation || {}),
      },
      examSecurityLogs: Array.isArray(parsed.examSecurityLogs)
        ? parsed.examSecurityLogs
        : [],
      sidebarExpanded: {
        ...def.sidebarExpanded,
        ...(parsed.sidebarExpanded || {}),
      },
    };
  }

  const EXAM_TITLES_BY_KEY = {
    'mod1-comprueba': 'Cuestionario Formativo — Módulo 1 (ISO 27001/27002)',
    'mod2-comprueba': 'Cuestionario Formativo — Módulo 2 (NIST CSF 2.0)',
    'mod3-comprueba': 'Cuestionario Formativo — Módulo 3 (CIS Controls v8.1)',
    'mod4-comprueba': 'Cuestionario Formativo — Módulo 4 (Integración y Mapeo)',
    'final-exam': 'Evaluación Final Certificable (20 Preguntas)',
  };

  function getExamTitleByKey(examKey) {
    return EXAM_TITLES_BY_KEY[examKey] || examKey || 'Evaluación Protegida';
  }

  function resetExamFieldsByKey(stateObj, examKey, recordedScore) {
    const targetScore = typeof recordedScore === 'number' ? recordedScore : null;
    if (examKey === 'mod1-comprueba') {
      stateObj.quizAnswers = {};
      stateObj.quizSubmitted = false;
      stateObj.quizScore = targetScore;
      stateObj.completedProcesses = {
        ...stateObj.completedProcesses,
        comprueba: false,
      };
    } else if (examKey === 'mod2-comprueba') {
      stateObj.mod2QuizAnswers = {};
      stateObj.mod2QuizSubmitted = false;
      stateObj.mod2QuizScore = targetScore;
      stateObj.completedProcessesMod2 = {
        ...stateObj.completedProcessesMod2,
        comprueba: false,
      };
    } else if (examKey === 'mod3-comprueba') {
      stateObj.mod3QuizAnswers = {};
      stateObj.mod3QuizSubmitted = false;
      stateObj.mod3QuizScore = targetScore;
      stateObj.completedProcessesMod3 = {
        ...stateObj.completedProcessesMod3,
        comprueba: false,
      };
    } else if (examKey === 'mod4-comprueba') {
      stateObj.mod4QuizAnswers = {};
      stateObj.mod4QuizSubmitted = false;
      stateObj.mod4QuizScore = targetScore;
      stateObj.completedProcessesMod4 = {
        ...stateObj.completedProcessesMod4,
        comprueba: false,
      };
    } else if (examKey === 'final-exam') {
      stateObj.finalExamAnswers = {};
      stateObj.finalExamSubmitted = false;
      stateObj.finalExamScore = targetScore;
      stateObj.finalExamCompleted = false;
    }
  }

  const MODULE_DIAGRAM_NODE_IDS = {
    'module-1': ['m1-phva', 'm1-org', 'm1-per', 'm1-fis', 'm1-tec'],
    'module-2': ['m2-gv', 'm2-id', 'm2-pr', 'm2-de', 'm2-rs', 'm2-rc'],
    'module-3': ['m3-ig1', 'm3-ig2', 'm3-ig3'],
    'module-4': ['m4-iso', 'm4-nist', 'm4-cis', 'm4-map'],
  };

  function getModuleDataByKey(moduleId) {
    const d = window.LMS_DATA || {};
    if (moduleId === 'module-1') return d.MODULE_1_DATA;
    if (moduleId === 'module-2') return d.MODULE_2_DATA;
    if (moduleId === 'module-3') return d.MODULE_3_DATA;
    return d.MODULE_4_DATA;
  }

  function getModuleIdByExamKey(examKey) {
    if (examKey === 'mod1-comprueba') return 'module-1';
    if (examKey === 'mod2-comprueba') return 'module-2';
    if (examKey === 'mod3-comprueba') return 'module-3';
    if (examKey === 'mod4-comprueba') return 'module-4';
    return null;
  }

  function getExamKeyByModuleId(moduleId) {
    if (moduleId === 'module-1') return 'mod1-comprueba';
    if (moduleId === 'module-2') return 'mod2-comprueba';
    if (moduleId === 'module-3') return 'mod3-comprueba';
    return 'mod4-comprueba';
  }

  function getModuleNumber(moduleId) {
    if (moduleId === 'module-1') return 1;
    if (moduleId === 'module-2') return 2;
    if (moduleId === 'module-3') return 3;
    return 4;
  }

  function getLessonPrefix(moduleId) {
    if (moduleId === 'module-1') return 'm1';
    if (moduleId === 'module-2') return 'm2';
    if (moduleId === 'module-3') return 'm3';
    return 'm4';
  }

  function stripPrefixKeys(map, prefixes) {
    const next = {};
    Object.keys(map || {}).forEach((k) => {
      if (!prefixes.some((p) => k.startsWith(p))) {
        next[k] = map[k];
      }
    });
    return next;
  }

  function getLessonTouchablesProgress(moduleId, lessonId, st) {
    const s = st || currentState;
    const modData = getModuleDataByKey(moduleId);
    const nodeIds = MODULE_DIAGRAM_NODE_IDS[moduleId] || [];
    const lesson =
      modData && Array.isArray(modData.aprende)
        ? modData.aprende.find((l) => l.id === lessonId)
        : null;
    const prefix = getLessonPrefix(moduleId);
    const conceptKeys = lesson && Array.isArray(lesson.keyConcepts)
      ? lesson.keyConcepts.map((_, idx) => `${prefix}-${lesson.id}-${idx}`)
      : [];

    const revNodes = s.revealedDiagramNodes || {};
    const revConcepts = s.revealedConcepts || {};
    const unlocked = s.unlockedConclusions || {};

    const nodeDoneCount = nodeIds.filter((nid) =>
      Boolean(revNodes[`${moduleId}:${lessonId}:${nid}`])
    ).length;
    const conceptDoneCount = conceptKeys.filter((ck) =>
      Boolean(revConcepts[ck])
    ).length;
    const conclusionDone = unlocked[lessonId] ? 1 : 0;

    const total = nodeIds.length + conceptKeys.length + 1;
    const completed = Math.min(total, nodeDoneCount + conceptDoneCount + conclusionDone);
    return {
      completed: completed,
      total: total,
      isComplete: total > 0 && completed >= total,
    };
  }

  function computeProcessTouchableProgress(moduleId, processId, st) {
    const s = st || currentState;
    const modData = getModuleDataByKey(moduleId) || {};

    if (processId === 'inicia') {
      const chosen =
        moduleId === 'module-1'
          ? Boolean(s.iniciaSelectedOption)
          : moduleId === 'module-2'
          ? Boolean(s.mod2IniciaSelectedOption)
          : moduleId === 'module-3'
          ? Boolean(s.mod3IniciaSelectedOption)
          : Boolean(s.mod4IniciaSelectedOption);
      return {
        completed: chosen ? 1 : 0,
        total: 1,
        isComplete: chosen,
        counterLabel: 'Elementos completados',
      };
    }

    if (processId === 'aprende') {
      const lessons = Array.isArray(modData.aprende) ? modData.aprende : [];
      const doneMap =
        moduleId === 'module-1'
          ? s.completedLessons || {}
          : moduleId === 'module-2'
          ? s.completedLessonsMod2 || {}
          : moduleId === 'module-3'
          ? s.completedLessonsMod3 || {}
          : s.completedLessonsMod4 || {};
      const completed = lessons.filter((l) => Boolean(doneMap[l.id])).length;
      const total = lessons.length;
      return {
        completed: completed,
        total: total,
        isComplete: total > 0 && completed >= total,
        counterLabel: 'Lecciones completadas',
      };
    }

    if (processId === 'observa') {
      const questions = Array.isArray(modData.videoQuizQuestions)
        ? modData.videoQuizQuestions
        : [];
      const ans = (s.videoQuizAnswers && s.videoQuizAnswers[moduleId]) || {};
      const completed = questions.filter((q) => typeof ans[q.id] === 'number').length;
      const total = questions.length;
      return {
        completed: completed,
        total: total,
        isComplete: total > 0 && completed >= total,
        counterLabel: 'Elementos completados',
      };
    }

    if (processId === 'explora') {
      const docs =
        modData.explora && Array.isArray(modData.explora.officialDocuments)
          ? modData.explora.officialDocuments
          : [];
      const csvDone =
        moduleId === 'module-1'
          ? Boolean(s.soaDownloaded)
          : moduleId === 'module-2'
          ? Boolean(s.mod2CoreMatrixDownloaded)
          : moduleId === 'module-3'
          ? Boolean(s.mod3ChecklistDownloaded)
          : Boolean(s.mod4MatrixDownloaded);
      const linksMap = (s.exploredLinks && s.exploredLinks[moduleId]) || {};
      const docsDone = docs.filter((d) => Boolean(linksMap[d.id])).length;
      const total = docs.length + 1;
      const completed = docsDone + (csvDone ? 1 : 0);
      return {
        completed: completed,
        total: total,
        isComplete: total > 0 && completed >= total,
        counterLabel: 'Recursos explorados',
      };
    }

    if (processId === 'practica') {
      const pr = modData.practica || {};
      if (moduleId === 'module-1') {
        const items = pr.classificationItems || [];
        const cases = pr.scopeCases || [];
        const a1 = s.practicaAct1Answers || {};
        const a2 = s.practicaAct2Answers || {};
        const total = items.length + cases.length;
        const completed =
          items.filter((i) => Boolean(a1[i.id])).length +
          cases.filter((c) => Boolean(a2[c.id])).length;
        return {
          completed: completed,
          total: total,
          isComplete: total > 0 && completed >= total,
          counterLabel: 'Elementos completados',
        };
      }
      if (moduleId === 'module-2') {
        const items = pr.classificationItems || [];
        const a1 = s.mod2PracticaAct1Answers || {};
        const total = items.length + 1;
        const completed =
          items.filter((i) => Boolean(a1[i.id])).length +
          (s.mod2PracticaAct2SelectedTier ? 1 : 0);
        return {
          completed: completed,
          total: total,
          isComplete: total > 0 && completed >= total,
          counterLabel: 'Elementos completados',
        };
      }
      if (moduleId === 'module-3') {
        const items = pr.classificationItems || [];
        const a1 = s.mod3PracticaAct1Answers || {};
        const total = items.length + 1;
        const completed =
          items.filter((i) => Boolean(a1[i.id])).length +
          (s.mod3SequencerChecked ? 1 : 0);
        return {
          completed: completed,
          total: total,
          isComplete: total > 0 && completed >= total,
          counterLabel: 'Elementos completados',
        };
      }
      const ch = pr.tripleChallenges || [];
      const gaps = pr.auditGapCases || [];
      const a1 = s.mod4PracticaAct1Answers || {};
      const a2 = s.mod4PracticaAct2Answers || {};
      const total = ch.length + gaps.length;
      const completed =
        ch.filter((c) => Boolean(a1[c.id])).length +
        gaps.filter((g) => Boolean(a2[g.id])).length;
      return {
        completed: completed,
        total: total,
        isComplete: total > 0 && completed >= total,
        counterLabel: 'Elementos completados',
      };
    }

    if (processId === 'aplica') {
      const chosen =
        moduleId === 'module-1'
          ? Boolean(s.aplicaSelectedOption)
          : moduleId === 'module-2'
          ? Boolean(s.mod2AplicaSelectedOption)
          : moduleId === 'module-3'
          ? Boolean(s.mod3AplicaSelectedOption)
          : Boolean(s.mod4AplicaSelectedOption);
      return {
        completed: chosen ? 1 : 0,
        total: 1,
        isComplete: chosen,
        counterLabel: 'Elementos completados',
      };
    }

    if (processId === 'comprueba') {
      const passed =
        moduleId === 'module-1'
          ? Boolean(s.quizSubmitted && (s.quizScore || 0) >= 70)
          : moduleId === 'module-2'
          ? Boolean(s.mod2QuizSubmitted && (s.mod2QuizScore || 0) >= 70)
          : moduleId === 'module-3'
          ? Boolean(s.mod3QuizSubmitted && (s.mod3QuizScore || 0) >= 70)
          : Boolean(s.mod4QuizSubmitted && (s.mod4QuizScore || 0) >= 70);
      return {
        completed: passed ? 1 : 0,
        total: 1,
        isComplete: passed,
        counterLabel: 'Evaluación aprobada (≥ 70%)',
      };
    }

    const pillars = (modData.recuerda && modData.recuerda.pillars) || [];
    const revMap = (s.reviewedRecuerdaPillars && s.reviewedRecuerdaPillars[moduleId]) || {};
    const completed = pillars.filter((p) => Boolean(revMap[p.id])).length;
    const total = pillars.length;
    return {
      completed: completed,
      total: total,
      isComplete: total > 0 && completed >= total,
      counterLabel: 'Tarjetas resumen revisadas',
    };
  }

  function applyResetModuleFields(stateObj, moduleId) {
    const examKey = getExamKeyByModuleId(moduleId);
    const shortPrefix = getLessonPrefix(moduleId) + '-';
    const modData = getModuleDataByKey(moduleId) || {};
    const lessons = Array.isArray(modData.aprende) ? modData.aprende : [];

    const nextUnlocked = { ...(stateObj.unlockedConclusions || {}) };
    lessons.forEach((l) => {
      delete nextUnlocked[l.id];
    });
    stateObj.unlockedConclusions = nextUnlocked;
    stateObj.revealedConcepts = stripPrefixKeys(stateObj.revealedConcepts, [shortPrefix]);
    stateObj.revealedDiagramNodes = stripPrefixKeys(stateObj.revealedDiagramNodes, [
      `${moduleId}:`,
      shortPrefix,
    ]);
    stateObj.videoQuizAnswers = {
      ...(stateObj.videoQuizAnswers || {}),
      [moduleId]: {},
    };
    stateObj.exploredLinks = {
      ...(stateObj.exploredLinks || {}),
      [moduleId]: {},
    };
    stateObj.reviewedRecuerdaPillars = {
      ...(stateObj.reviewedRecuerdaPillars || {}),
      [moduleId]: {},
    };
    stateObj.attemptsUsed = {
      ...(stateObj.attemptsUsed || {}),
      [examKey]: 0,
    };
    stateObj.examStrikeCounts = {
      ...(stateObj.examStrikeCounts || {}),
      [examKey]: 0,
    };
    stateObj.examTerminatedByViolation = {
      ...(stateObj.examTerminatedByViolation || {}),
      [examKey]: false,
    };
    if (stateObj.activeExamId === examKey) stateObj.activeExamId = null;
    if (stateObj.lastAnnulledNotice && stateObj.lastAnnulledNotice.examKey === examKey) {
      stateObj.lastAnnulledNotice = null;
    }
    if (stateObj.lessonCompletionNotice && stateObj.lessonCompletionNotice.moduleId === moduleId) {
      stateObj.lessonCompletionNotice = null;
    }
    if (stateObj.moduleExamResultNotice && stateObj.moduleExamResultNotice.moduleId === moduleId) {
      stateObj.moduleExamResultNotice = null;
    }

    const def = cloneDefaultState();
    if (moduleId === 'module-1') {
      stateObj.completedProcesses = def.completedProcesses;
      stateObj.completedLessons = def.completedLessons;
      stateObj.lessonNotes = def.lessonNotes;
      stateObj.iniciaSelectedOption = null;
      stateObj.observaCheckpoints = {};
      stateObj.soaDownloaded = false;
      stateObj.practicaAct1Answers = {};
      stateObj.practicaAct2Answers = {};
      stateObj.aplicaSelectedOption = null;
      stateObj.quizAnswers = {};
      stateObj.quizSubmitted = false;
      stateObj.quizScore = null;
    } else if (moduleId === 'module-2') {
      stateObj.completedProcessesMod2 = def.completedProcessesMod2;
      stateObj.completedLessonsMod2 = def.completedLessonsMod2;
      stateObj.lessonNotesMod2 = def.lessonNotesMod2;
      stateObj.mod2IniciaSelectedOption = null;
      stateObj.mod2ObservaCheckpoints = {};
      stateObj.mod2CoreMatrixDownloaded = false;
      stateObj.mod2PracticaAct1Answers = {};
      stateObj.mod2PracticaAct2SelectedTier = null;
      stateObj.mod2AplicaSelectedOption = null;
      stateObj.mod2QuizAnswers = {};
      stateObj.mod2QuizSubmitted = false;
      stateObj.mod2QuizScore = null;
    } else if (moduleId === 'module-3') {
      stateObj.completedProcessesMod3 = def.completedProcessesMod3;
      stateObj.completedLessonsMod3 = def.completedLessonsMod3;
      stateObj.lessonNotesMod3 = def.lessonNotesMod3;
      stateObj.mod3IniciaSelectedOption = null;
      stateObj.mod3ObservaCheckpoints = {};
      stateObj.mod3ChecklistDownloaded = false;
      stateObj.mod3PracticaAct1Answers = {};
      stateObj.mod3SequencerOrder = def.mod3SequencerOrder;
      stateObj.mod3SequencerChecked = false;
      stateObj.mod3AplicaSelectedOption = null;
      stateObj.mod3QuizAnswers = {};
      stateObj.mod3QuizSubmitted = false;
      stateObj.mod3QuizScore = null;
    } else {
      stateObj.completedProcessesMod4 = def.completedProcessesMod4;
      stateObj.completedLessonsMod4 = def.completedLessonsMod4;
      stateObj.lessonNotesMod4 = def.lessonNotesMod4;
      stateObj.mod4IniciaSelectedOption = null;
      stateObj.mod4ObservaCheckpoints = {};
      stateObj.mod4MatrixDownloaded = false;
      stateObj.mod4PracticaAct1Answers = {};
      stateObj.mod4PracticaAct2Answers = {};
      stateObj.mod4AplicaSelectedOption = null;
      stateObj.mod4QuizAnswers = {};
      stateObj.mod4QuizSubmitted = false;
      stateObj.mod4QuizScore = null;
    }
    return stateObj;
  }

  function applyExamAnnulment(stateObj, examKey, examTitle, reason) {
    const prevExamAttempts =
      (stateObj.attemptsUsed && stateObj.attemptsUsed[examKey]) || 0;
    const nextExamAttempts = prevExamAttempts + 1;
    const moduleId = getModuleIdByExamKey(examKey);

    const logEntry = {
      id: `${examKey}-${Date.now()}`,
      examKey: examKey,
      examTitle: examTitle || getExamTitleByKey(examKey),
      strikeNumber: nextExamAttempts,
      reason: reason || 'Abandono de pantalla completa o cambio de foco',
      terminatedByViolation: true,
      timestamp: new Date().toISOString(),
    };
    stateObj.examSecurityLogs = [
      logEntry,
      ...(Array.isArray(stateObj.examSecurityLogs) ? stateObj.examSecurityLogs : []),
    ].slice(0, 50);

    if (moduleId) {
      if (nextExamAttempts >= 3) {
        applyResetModuleFields(stateObj, moduleId);
        stateObj.moduleResetNotice = {
          moduleId: moduleId,
          moduleNumber: getModuleNumber(moduleId),
          reason:
            'Agotaste los 3 intentos permitidos tras ser anulado tu tercer intento por salida de pantalla completa o cambio de pestaña.',
        };
        return stateObj;
      }

      resetExamFieldsByKey(stateObj, examKey, 0);
      stateObj.activeExamId = null;
      stateObj.attemptsUsed = {
        ...(stateObj.attemptsUsed || {}),
        [examKey]: nextExamAttempts,
      };
      stateObj.examStrikeCounts = {
        ...(stateObj.examStrikeCounts || {}),
        [examKey]: nextExamAttempts,
      };
      stateObj.examTerminatedByViolation = {
        ...(stateObj.examTerminatedByViolation || {}),
        [examKey]: false,
      };
      stateObj.lastAnnulledNotice = {
        examKey: examKey,
        examTitle: logEntry.examTitle,
        attemptNumber: nextExamAttempts,
        remainingAttempts: Math.max(0, 3 - nextExamAttempts),
        reason: logEntry.reason,
        timestamp: logEntry.timestamp,
      };
      return stateObj;
    }

    const prevGlobalViolations = Number(stateObj.violationCount || 0);
    const nextGlobalViolations = prevGlobalViolations + 1;
    const reachedLimit = nextGlobalViolations >= 3 || nextExamAttempts >= 3;
    const remainingAttempts = Math.max(0, 3 - Math.max(nextGlobalViolations, nextExamAttempts));

    resetExamFieldsByKey(stateObj, examKey, 0);
    stateObj.activeExamId = null;
    stateObj.attemptsUsed = {
      ...(stateObj.attemptsUsed || {}),
      [examKey]: nextExamAttempts,
    };
    stateObj.examStrikeCounts = {
      ...(stateObj.examStrikeCounts || {}),
      [examKey]: nextExamAttempts,
    };
    stateObj.examTerminatedByViolation = {
      ...(stateObj.examTerminatedByViolation || {}),
      [examKey]: reachedLimit,
    };
    stateObj.violationCount = nextGlobalViolations;
    stateObj.isCourseInvalidated = Boolean(
      stateObj.isCourseInvalidated || reachedLimit
    );
    stateObj.lastAnnulledNotice = reachedLimit
      ? null
      : {
          examKey: examKey,
          examTitle: logEntry.examTitle,
          attemptNumber: nextGlobalViolations,
          remainingAttempts: remainingAttempts,
          reason: logEntry.reason,
          timestamp: logEntry.timestamp,
        };
    return stateObj;
  }

  function applyModuleExamSubmit(stateObj, moduleId, score, passed) {
    const examKey = getExamKeyByModuleId(moduleId);
    const prevAttempts = (stateObj.attemptsUsed && stateObj.attemptsUsed[examKey]) || 0;

    if (passed) {
      if (moduleId === 'module-1') {
        stateObj.quizSubmitted = true;
        stateObj.quizScore = score;
        stateObj.completedProcesses.comprueba = true;
      } else if (moduleId === 'module-2') {
        stateObj.mod2QuizSubmitted = true;
        stateObj.mod2QuizScore = score;
        stateObj.completedProcessesMod2.comprueba = true;
      } else if (moduleId === 'module-3') {
        stateObj.mod3QuizSubmitted = true;
        stateObj.mod3QuizScore = score;
        stateObj.completedProcessesMod3.comprueba = true;
      } else {
        stateObj.mod4QuizSubmitted = true;
        stateObj.mod4QuizScore = score;
        stateObj.completedProcessesMod4.comprueba = true;
      }
      stateObj.activeExamId = null;
      stateObj.lastAnnulledNotice = null;
      stateObj.moduleExamResultNotice = {
        moduleId: moduleId,
        score: score,
        passed: true,
        attemptsUsed: Math.min(3, prevAttempts + 1),
        remainingAttempts: Math.max(0, 3 - prevAttempts),
      };
      return stateObj;
    }

    const nextAttempts = prevAttempts + 1;
    if (nextAttempts >= 3) {
      applyResetModuleFields(stateObj, moduleId);
      stateObj.moduleResetNotice = {
        moduleId: moduleId,
        moduleNumber: getModuleNumber(moduleId),
        reason: `Obtuviste ${score}% en el tercer intento (mínimo requerido: 70%).`,
      };
      return stateObj;
    }

    if (moduleId === 'module-1') {
      stateObj.quizSubmitted = true;
      stateObj.quizScore = score;
    } else if (moduleId === 'module-2') {
      stateObj.mod2QuizSubmitted = true;
      stateObj.mod2QuizScore = score;
    } else if (moduleId === 'module-3') {
      stateObj.mod3QuizSubmitted = true;
      stateObj.mod3QuizScore = score;
    } else {
      stateObj.mod4QuizSubmitted = true;
      stateObj.mod4QuizScore = score;
    }
    stateObj.activeExamId = null;
    stateObj.lastAnnulledNotice = null;
    stateObj.attemptsUsed = {
      ...(stateObj.attemptsUsed || {}),
      [examKey]: nextAttempts,
    };
    stateObj.moduleExamResultNotice = {
      moduleId: moduleId,
      score: score,
      passed: false,
      attemptsUsed: nextAttempts,
      remainingAttempts: Math.max(0, 3 - nextAttempts),
    };
    return stateObj;
  }

  function recoverInterruptedExamOnBoot(merged, registry) {
    if (
      merged &&
      merged.isRegistered &&
      merged.activeExamId &&
      !merged.isCourseInvalidated
    ) {
      const interruptedKey = merged.activeExamId;
      applyExamAnnulment(
        merged,
        interruptedKey,
        getExamTitleByKey(interruptedKey),
        'Recarga o cierre de ventana detectado durante examen activo (F5 / cierre de pestaña)'
      );
      if (merged.accessId && registry) {
        registry[merged.accessId] = merged;
        writeRegistry(registry);
      }
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      } catch (e) {
        // ignore quota errors
      }
    }
    return merged;
  }

  function readRegistry() {
    try {
      const raw = window.localStorage.getItem(REGISTRY_KEY);
      if (!raw) return {};
      return JSON.parse(raw) || {};
    } catch (e) {
      return {};
    }
  }

  function writeRegistry(registry) {
    try {
      window.localStorage.setItem(REGISTRY_KEY, JSON.stringify(registry));
    } catch (e) {
      // ignore quota errors
    }
  }

  function loadState() {
    try {
      const registry = readRegistry();
      const activeId = window.localStorage.getItem(ACTIVE_ID_KEY);
      if (activeId && registry[activeId]) {
        const merged = mergeWithDefault({ ...registry[activeId], isRegistered: true });
        return recoverInterruptedExamOnBoot(merged, registry);
      }
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaultState();
      const parsed = JSON.parse(raw);
      if (parsed && parsed.isRegistered && parsed.accessId) {
        const merged = mergeWithDefault(parsed);
        registry[parsed.accessId] = merged;
        writeRegistry(registry);
        window.localStorage.setItem(ACTIVE_ID_KEY, parsed.accessId);
        return recoverInterruptedExamOnBoot(merged, registry);
      }
      return cloneDefaultState();
    } catch (err) {
      console.warn('Error leyendo localStorage, usando estado inicial:', err);
      return cloneDefaultState();
    }
  }

  let currentState = loadState();
  const listeners = [];

  function syncActiveProfileToRegistry() {
    if (currentState.isRegistered && currentState.accessId) {
      const reg = readRegistry();
      reg[currentState.accessId] = currentState;
      writeRegistry(reg);
      try {
        window.localStorage.setItem(ACTIVE_ID_KEY, currentState.accessId);
      } catch (e) {
        // ignore
      }
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState));
      syncActiveProfileToRegistry();
    } catch (err) {
      console.warn('No se pudo guardar en localStorage:', err);
    }
    listeners.forEach((fn) => fn(currentState));
  }

  function getMetrics() {
    const completedProcessesCount = Object.values(
      currentState.completedProcesses
    ).filter(Boolean).length;
    const completedProcessesMod2Count = Object.values(
      currentState.completedProcessesMod2
    ).filter(Boolean).length;
    const completedProcessesMod3Count = Object.values(
      currentState.completedProcessesMod3
    ).filter(Boolean).length;
    const completedProcessesMod4Count = Object.values(
      currentState.completedProcessesMod4
    ).filter(Boolean).length;
    const totalTrackableUnits = 35; // Sec 0 (1) + Mód 1-4 (32) + Eval Final (1) + Cierre (1)
    const completedUnits =
      (currentState.sectionZeroCompleted ? 1 : 0) +
      completedProcessesCount +
      completedProcessesMod2Count +
      completedProcessesMod3Count +
      completedProcessesMod4Count +
      (currentState.finalExamCompleted ? 1 : 0) +
      (currentState.closureCompleted ? 1 : 0);
    const progressPercentage = Math.round(
      (completedUnits / totalTrackableUnits) * 100
    );

    return {
      completedProcessesCount,
      completedProcessesMod2Count,
      completedProcessesMod3Count,
      completedProcessesMod4Count,
      totalTrackableUnits,
      completedUnits,
      progressPercentage,
    };
  }

  window.LMS_STORAGE = {
    getState: function () {
      return currentState;
    },

    getMetrics: getMetrics,

    subscribe: function (callback) {
      listeners.push(callback);
    },

    setActiveView: function (viewObj) {
      currentState.activeView = {
        ...currentState.activeView,
        ...viewObj,
      };
      saveState();
    },

    setOrientationCard: function (cardId) {
      currentState.activeOrientationCardId = cardId;
      saveState();
    },

    saveDiagnosticAnswer: function (questionId, optionIndex) {
      currentState.diagnosticAnswers[questionId] = optionIndex;
      saveState();
    },

    markSectionZeroCompleted: function (completed) {
      currentState.sectionZeroCompleted =
        typeof completed === 'boolean' ? completed : true;
      saveState();
    },

    toggleSidebarSection: function (key, value) {
      if (key === 'lockedModuleId') {
        currentState.sidebarExpanded.lockedModuleId =
          currentState.sidebarExpanded.lockedModuleId === value ? null : value;
      } else {
        currentState.sidebarExpanded[key] =
          typeof value === 'boolean'
            ? value
            : !currentState.sidebarExpanded[key];
      }
      saveState();
    },

    // --- MÓDULO 1 ---
    toggleProcessCompleted: function (processId, forceVal) {
      const nextVal =
        typeof forceVal === 'boolean'
          ? forceVal
          : !currentState.completedProcesses[processId];
      currentState.completedProcesses[processId] = nextVal;
      saveState();
    },

    markLessonCompleted: function (lessonId, forceVal) {
      const nextVal =
        typeof forceVal === 'boolean'
          ? forceVal
          : !currentState.completedLessons[lessonId];
      currentState.completedLessons[lessonId] = nextVal;
      if (nextVal) {
        if (!currentState.unlockedConclusions) currentState.unlockedConclusions = {};
        currentState.unlockedConclusions[lessonId] = true;
      }
      const allDone = Object.values(currentState.completedLessons).every(Boolean);
      if (allDone) {
        currentState.completedProcesses.aprende = true;
      }
      saveState();
    },

    saveLessonNote: function (lessonId, text) {
      currentState.lessonNotes[lessonId] = text;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState));
      } catch (e) {
        // Silencioso durante escritura
      }
    },

    setSelectedClause: function (clauseNumber) {
      currentState.selectedClauseNumber = clauseNumber;
      saveState();
    },

    setSyllabusFeaturedFilter: function (onlyFeatured) {
      currentState.showOnlySyllabusFeaturedControls = Boolean(onlyFeatured);
      saveState();
    },

    setHashtagFilter: function (tag) {
      currentState.selectedHashtagFilter = tag;
      saveState();
    },

    selectIniciaOption: function (optionId) {
      currentState.iniciaSelectedOption = optionId;
      saveState();
    },

    setActiveSoaStep: function (stepNum) {
      currentState.activeSoaStep = Number(stepNum);
      saveState();
    },

    toggleNcCaseAccordion: function (caseId) {
      currentState.expandedNcCaseIds[caseId] =
        !currentState.expandedNcCaseIds[caseId];
      saveState();
    },

    saveObservaCheckpoint: function (videoId, optionIndex) {
      currentState.observaCheckpoints[videoId] = Number(optionIndex);
      saveState();
    },

    markSoaDownloaded: function () {
      currentState.soaDownloaded = true;
      saveState();
    },

    savePracticaAct1Answer: function (itemId, domain) {
      currentState.practicaAct1Answers[itemId] = domain;
      saveState();
    },

    resetPracticaAct1: function () {
      currentState.practicaAct1Answers = {};
      saveState();
    },

    savePracticaAct2Answer: function (caseId, optionId) {
      currentState.practicaAct2Answers[caseId] = optionId;
      saveState();
    },

    resetPracticaAct2: function () {
      currentState.practicaAct2Answers = {};
      saveState();
    },

    selectAplicaOption: function (optionId) {
      currentState.aplicaSelectedOption = optionId;
      saveState();
    },

    saveQuizAnswer: function (questionId, optionIndex) {
      currentState.quizAnswers[questionId] = Number(optionIndex);
      saveState();
    },

    submitQuiz: function (score, passed) {
      applyModuleExamSubmit(currentState, 'module-1', score, passed);
      saveState();
    },

    resetQuiz: function () {
      currentState.quizAnswers = {};
      currentState.quizSubmitted = false;
      currentState.quizScore = null;
      saveState();
    },

    setRecuerdaPillar: function (pillarId) {
      currentState.selectedRecuerdaPillarId = pillarId;
      saveState();
    },

    completeAllModule1: function () {
      currentState.sectionZeroCompleted = true;
      Object.keys(currentState.completedProcesses).forEach((k) => {
        currentState.completedProcesses[k] = true;
      });
      Object.keys(currentState.completedLessons).forEach((k) => {
        currentState.completedLessons[k] = true;
      });
      currentState.module1CompletedBanner = true;
      saveState();
    },

    // --- MÓDULO 2 ---
    toggleMod2ProcessCompleted: function (processId, forceVal) {
      const nextVal =
        typeof forceVal === 'boolean'
          ? forceVal
          : !currentState.completedProcessesMod2[processId];
      currentState.completedProcessesMod2[processId] = nextVal;
      saveState();
    },

    markMod2LessonCompleted: function (lessonId, forceVal) {
      const nextVal =
        typeof forceVal === 'boolean'
          ? forceVal
          : !currentState.completedLessonsMod2[lessonId];
      currentState.completedLessonsMod2[lessonId] = nextVal;
      if (nextVal) {
        if (!currentState.unlockedConclusions) currentState.unlockedConclusions = {};
        currentState.unlockedConclusions[lessonId] = true;
      }
      const allDone = Object.values(currentState.completedLessonsMod2).every(
        Boolean
      );
      if (allDone) {
        currentState.completedProcessesMod2.aprende = true;
      }
      saveState();
    },

    saveMod2LessonNote: function (lessonId, text) {
      currentState.lessonNotesMod2[lessonId] = text;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState));
      } catch (e) {
        // Silencioso durante escritura
      }
    },

    setMod2NistFnCode: function (fnCode) {
      currentState.mod2SelectedNistFnCode = fnCode;
      saveState();
    },

    selectMod2IniciaOption: function (optionId) {
      currentState.mod2IniciaSelectedOption = optionId;
      currentState.completedProcessesMod2.inicia = true;
      saveState();
    },

    setMod2HierarchyId: function (hierId) {
      currentState.mod2SelectedHierarchyId = hierId;
      saveState();
    },

    setMod2TimelineId: function (tlId) {
      currentState.mod2SelectedTimelineId = tlId;
      saveState();
    },

    saveMod2ObservaCheckpoint: function (videoId, optionIndex) {
      currentState.mod2ObservaCheckpoints[videoId] = Number(optionIndex);
      saveState();
    },

    setMod2ProfileStep: function (stepNum) {
      currentState.mod2ActiveProfileStep = Number(stepNum);
      saveState();
    },

    markMod2CoreMatrixDownloaded: function () {
      currentState.mod2CoreMatrixDownloaded = true;
      saveState();
    },

    saveMod2PracticaAct1Answer: function (itemId, fnCode) {
      currentState.mod2PracticaAct1Answers[itemId] = fnCode;
      saveState();
    },

    resetMod2PracticaAct1: function () {
      currentState.mod2PracticaAct1Answers = {};
      saveState();
    },

    selectMod2PracticaAct2Tier: function (tier) {
      currentState.mod2PracticaAct2SelectedTier = tier;
      saveState();
    },

    resetMod2PracticaAct2: function () {
      currentState.mod2PracticaAct2SelectedTier = null;
      saveState();
    },

    selectMod2AplicaOption: function (optionId) {
      currentState.mod2AplicaSelectedOption = optionId;
      const opt = (window.LMS_DATA.MODULE_2_DATA.aplica.options || []).find(
        (o) => o.id === optionId
      );
      if (opt && opt.isCorrect) {
        currentState.completedProcessesMod2.aplica = true;
      }
      saveState();
    },

    saveMod2QuizAnswer: function (questionId, optionIndex) {
      currentState.mod2QuizAnswers[questionId] = Number(optionIndex);
      saveState();
    },

    submitMod2Quiz: function (score, passed) {
      applyModuleExamSubmit(currentState, 'module-2', score, passed);
      saveState();
    },

    resetMod2Quiz: function () {
      currentState.mod2QuizAnswers = {};
      currentState.mod2QuizSubmitted = false;
      currentState.mod2QuizScore = null;
      saveState();
    },

    setMod2RecuerdaPillar: function (pillarId) {
      currentState.mod2SelectedRecuerdaPillarId = pillarId;
      saveState();
    },

    completeAllModule2: function () {
      Object.keys(currentState.completedProcessesMod2).forEach((k) => {
        currentState.completedProcessesMod2[k] = true;
      });
      Object.keys(currentState.completedLessonsMod2).forEach((k) => {
        currentState.completedLessonsMod2[k] = true;
      });
      currentState.module2CompletedBanner = true;
      saveState();
    },

    // --- MÓDULO 3 ---
    toggleMod3ProcessCompleted: function (processId, forceVal) {
      const nextVal =
        typeof forceVal === 'boolean'
          ? forceVal
          : !currentState.completedProcessesMod3[processId];
      currentState.completedProcessesMod3[processId] = nextVal;
      saveState();
    },

    markMod3LessonCompleted: function (lessonId, forceVal) {
      const nextVal =
        typeof forceVal === 'boolean'
          ? forceVal
          : !currentState.completedLessonsMod3[lessonId];
      currentState.completedLessonsMod3[lessonId] = nextVal;
      if (nextVal) {
        if (!currentState.unlockedConclusions) currentState.unlockedConclusions = {};
        currentState.unlockedConclusions[lessonId] = true;
      }
      const allDone = Object.values(currentState.completedLessonsMod3).every(
        Boolean
      );
      if (allDone) {
        currentState.completedProcessesMod3.aprende = true;
      }
      saveState();
    },

    saveMod3LessonNote: function (lessonId, text) {
      currentState.lessonNotesMod3[lessonId] = text;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState));
      } catch (e) {
        // Silencioso durante escritura
      }
    },

    setMod3ControlsGroupFilter: function (groupName) {
      currentState.mod3ControlsGroupFilter = groupName;
      saveState();
    },

    setMod3ControlsSearch: function (text) {
      currentState.mod3ControlsSearch = text;
      saveState();
    },

    selectMod3IniciaOption: function (optionId) {
      currentState.mod3IniciaSelectedOption = optionId;
      currentState.completedProcessesMod3.inicia = true;
      saveState();
    },

    saveMod3ObservaCheckpoint: function (videoId, optionIndex) {
      currentState.mod3ObservaCheckpoints[videoId] = Number(optionIndex);
      saveState();
    },

    setMod3Ig1Phase: function (phaseNum) {
      currentState.mod3ActiveIg1Phase = Number(phaseNum);
      saveState();
    },

    setMod3ChecklistIgFilter: function (ig) {
      currentState.mod3ChecklistIgFilter = ig;
      saveState();
    },

    markMod3ChecklistDownloaded: function () {
      currentState.mod3ChecklistDownloaded = true;
      saveState();
    },

    saveMod3PracticaAct1Answer: function (itemId, igGroup) {
      currentState.mod3PracticaAct1Answers[itemId] = igGroup;
      saveState();
    },

    resetMod3PracticaAct1: function () {
      currentState.mod3PracticaAct1Answers = {};
      saveState();
    },

    moveMod3SequencerItem: function (index, direction) {
      const arr = currentState.mod3SequencerOrder.slice();
      const targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= arr.length) return;
      const temp = arr[index];
      arr[index] = arr[targetIdx];
      arr[targetIdx] = temp;
      currentState.mod3SequencerOrder = arr;
      currentState.mod3SequencerChecked = false;
      saveState();
    },

    checkMod3Sequencer: function () {
      currentState.mod3SequencerChecked = true;
      saveState();
    },

    resetMod3Sequencer: function () {
      currentState.mod3SequencerOrder = ['seq-3', 'seq-1', 'seq-5', 'seq-2', 'seq-4'];
      currentState.mod3SequencerChecked = false;
      saveState();
    },

    selectMod3AplicaOption: function (optionId) {
      currentState.mod3AplicaSelectedOption = optionId;
      const opt = (window.LMS_DATA.MODULE_3_DATA.aplica.options || []).find(
        (o) => o.id === optionId
      );
      if (opt && opt.isCorrect) {
        currentState.completedProcessesMod3.aplica = true;
      }
      saveState();
    },

    saveMod3QuizAnswer: function (questionId, optionIndex) {
      currentState.mod3QuizAnswers[questionId] = Number(optionIndex);
      saveState();
    },

    submitMod3Quiz: function (score, passed) {
      applyModuleExamSubmit(currentState, 'module-3', score, passed);
      saveState();
    },

    resetMod3Quiz: function () {
      currentState.mod3QuizAnswers = {};
      currentState.mod3QuizSubmitted = false;
      currentState.mod3QuizScore = null;
      saveState();
    },

    setMod3RecuerdaPillar: function (pillarId) {
      currentState.mod3SelectedRecuerdaPillarId = pillarId;
      saveState();
    },

    completeAllModule3: function () {
      Object.keys(currentState.completedProcessesMod3).forEach((k) => {
        currentState.completedProcessesMod3[k] = true;
      });
      Object.keys(currentState.completedLessonsMod3).forEach((k) => {
        currentState.completedLessonsMod3[k] = true;
      });
      currentState.module3CompletedBanner = true;
      saveState();
    },

    // --- MÓDULO 4 ---
    toggleMod4ProcessCompleted: function (processId, forceVal) {
      const nextVal =
        typeof forceVal === 'boolean'
          ? forceVal
          : !currentState.completedProcessesMod4[processId];
      currentState.completedProcessesMod4[processId] = nextVal;
      saveState();
    },

    markMod4LessonCompleted: function (lessonId, forceVal) {
      const nextVal =
        typeof forceVal === 'boolean'
          ? forceVal
          : !currentState.completedLessonsMod4[lessonId];
      currentState.completedLessonsMod4[lessonId] = nextVal;
      if (nextVal) {
        if (!currentState.unlockedConclusions) currentState.unlockedConclusions = {};
        currentState.unlockedConclusions[lessonId] = true;
      }
      const allDone = Object.values(currentState.completedLessonsMod4).every(
        Boolean
      );
      if (allDone) {
        currentState.completedProcessesMod4.aprende = true;
      }
      saveState();
    },

    saveMod4LessonNote: function (lessonId, text) {
      currentState.lessonNotesMod4[lessonId] = text;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState));
      } catch (e) {
        // Silencioso durante escritura
      }
    },

    setMod4MatrixDomainId: function (domainId) {
      currentState.mod4SelectedMatrixDomainId = domainId;
      saveState();
    },

    selectMod4IniciaOption: function (optionId) {
      currentState.mod4IniciaSelectedOption = optionId;
      currentState.completedProcessesMod4.inicia = true;
      saveState();
    },

    saveMod4ObservaCheckpoint: function (videoId, optionIndex) {
      currentState.mod4ObservaCheckpoints[videoId] = Number(optionIndex);
      saveState();
    },

    setMod4ReadingTabId: function (tabId) {
      currentState.mod4ReadingTabId = tabId;
      saveState();
    },

    markMod4MatrixDownloaded: function () {
      currentState.mod4MatrixDownloaded = true;
      saveState();
    },

    saveMod4PracticaAct1Answer: function (challengeId, optionId) {
      currentState.mod4PracticaAct1Answers[challengeId] = optionId;
      saveState();
    },

    resetMod4PracticaAct1: function () {
      currentState.mod4PracticaAct1Answers = {};
      saveState();
    },

    saveMod4PracticaAct2Answer: function (gapCaseId, frameworkName) {
      currentState.mod4PracticaAct2Answers[gapCaseId] = frameworkName;
      saveState();
    },

    resetMod4PracticaAct2: function () {
      currentState.mod4PracticaAct2Answers = {};
      saveState();
    },

    selectMod4AplicaOption: function (optionId) {
      currentState.mod4AplicaSelectedOption = optionId;
      const opt = (window.LMS_DATA.MODULE_4_DATA.aplica.options || []).find(
        (o) => o.id === optionId
      );
      if (opt && opt.isCorrect) {
        currentState.completedProcessesMod4.aplica = true;
      }
      saveState();
    },

    saveMod4QuizAnswer: function (questionId, optionIndex) {
      currentState.mod4QuizAnswers[questionId] = Number(optionIndex);
      saveState();
    },

    submitMod4Quiz: function (score, passed) {
      applyModuleExamSubmit(currentState, 'module-4', score, passed);
      saveState();
    },

    resetMod4Quiz: function () {
      currentState.mod4QuizAnswers = {};
      currentState.mod4QuizSubmitted = false;
      currentState.mod4QuizScore = null;
      saveState();
    },

    setMod4RecuerdaPillar: function (pillarId) {
      currentState.mod4SelectedRecuerdaPillarId = pillarId;
      saveState();
    },

    completeAllModule4: function () {
      Object.keys(currentState.completedProcessesMod4).forEach((k) => {
        currentState.completedProcessesMod4[k] = true;
      });
      Object.keys(currentState.completedLessonsMod4).forEach((k) => {
        currentState.completedLessonsMod4[k] = true;
      });
      currentState.module4CompletedBanner = true;
      saveState();
    },

    // --- EVALUACIÓN FINAL Y CIERRE ---
    saveFinalExamAnswer: function (questionId, optionIndex) {
      currentState.finalExamAnswers[questionId] = Number(optionIndex);
      saveState();
    },

    submitFinalExam: function (score, passed) {
      currentState.activeExamId = null;
      currentState.lastAnnulledNotice = null;
      currentState.finalExamSubmitted = true;
      currentState.finalExamScore = score;
      if (passed) {
        currentState.finalExamCompleted = true;
        currentState.closureCompleted = true;
      }
      saveState();
    },

    resetFinalExam: function () {
      currentState.finalExamAnswers = {};
      currentState.finalExamSubmitted = false;
      currentState.finalExamScore = null;
      saveState();
    },

    setClosureSelectedLayer: function (layerId) {
      currentState.closureSelectedLayerId = layerId;
      saveState();
    },

    markClosureBundleDownloaded: function () {
      currentState.closureBundleDownloaded = true;
      saveState();
    },

    toggleClosureInstructorPreview: function () {
      currentState.closureInstructorPreview =
        !currentState.closureInstructorPreview;
      saveState();
    },

    setSurveyRating: function (field, stars) {
      currentState.satisfactionSurvey[field] = Number(stars);
      saveState();
    },

    setSurveyComments: function (text) {
      currentState.satisfactionSurvey.comments = text;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState));
      } catch (e) {
        // silent while typing
      }
    },

    submitSatisfactionSurvey: function () {
      currentState.satisfactionSurvey.submitted = true;
      currentState.satisfactionSurvey.submittedAt = new Date().toISOString();
      currentState.closureCompleted = true;
      saveState();
    },

    markClosureCompleted: function () {
      currentState.closureCompleted = true;
      saveState();
    },

    setStudentName: function (name) {
      currentState.studentName = name;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState));
        syncActiveProfileToRegistry();
      } catch (e) {
        // ignore
      }
    },

    getSavedProfiles: function () {
      const reg = readRegistry();
      return Object.values(reg).map((p) => ({
        accessId: p.accessId,
        studentName: p.studentName,
        studentDni: p.studentDni,
        studentEmail: p.studentEmail,
        studentOrganization: p.studentOrganization,
        registeredAt: p.registeredAt,
      }));
    },

    createParticipantProfile: function (payload) {
      const reg = readRegistry();
      let newId = '';
      do {
        const rnd = Math.floor(1000 + Math.random() * 9000);
        newId = `G4-2026-${rnd}`;
      } while (reg[newId]);

      const certDigits = Math.floor(1000 + Math.random() * 9000);
      const profile = cloneDefaultState();
      profile.activeView = { type: 'dashboard', processId: 'inicia', lessonId: 'leccion-1-1' };
      profile.isRegistered = true;
      profile.accessId = newId;
      profile.studentName = String(payload.fullName || '').trim();
      profile.studentDni = String(payload.dni || '').trim();
      profile.studentEmail = String(payload.email || '').trim();
      profile.studentOrganization = String(payload.organization || '').trim();
      profile.registeredAt = new Date().toISOString();
      profile.certificateVerificationCode = `CERT-G4-2026-${certDigits}`;

      reg[newId] = profile;
      writeRegistry(reg);
      return { accessId: newId };
    },

    loginWithAccessId: function (rawId) {
      const normalized = String(rawId || '').trim().toUpperCase();
      if (!normalized) {
        return { ok: false, error: 'Ingresa tu número identificador de progreso.' };
      }
      const reg = readRegistry();
      const found = reg[normalized];
      if (!found) {
        return {
          ok: false,
          error: `No encontramos ningún perfil registrado con el ID "${normalized}" en este navegador.`,
        };
      }
      const mergedLogin = mergeWithDefault({
        ...found,
        isRegistered: true,
        activeView: { type: 'dashboard', processId: 'inicia', lessonId: 'leccion-1-1' },
      });
      currentState = recoverInterruptedExamOnBoot(mergedLogin, reg);
      saveState();
      return { ok: true };
    },

    logoutToLanding: function () {
      try {
        window.localStorage.removeItem(ACTIVE_ID_KEY);
      } catch (e) {
        // ignore
      }
      currentState.isRegistered = false;
      saveState();
    },

    toggleDesktopSidebar: function (forceVal) {
      currentState.desktopSidebarCollapsed =
        typeof forceVal === 'boolean'
          ? forceVal
          : !currentState.desktopSidebarCollapsed;
      saveState();
    },

    toggleAllSidebarModules: function () {
      const s = currentState.sidebarExpanded;
      const allOpen = s.module1 && s.module2 && s.module3 && s.module4;
      const next = !allOpen;
      s.module1 = next;
      s.module2 = next;
      s.module3 = next;
      s.module4 = next;
      saveState();
    },

    setDashboardExpandedStage: function (stageNum) {
      const num = Number(stageNum);
      currentState.dashboardExpandedStage =
        currentState.dashboardExpandedStage === num ? null : num;
      saveState();
    },

    saveCustomVideoUrl: function (videoKey, urlOrId) {
      if (!currentState.customVideoUrls) currentState.customVideoUrls = {};
      currentState.customVideoUrls[videoKey] = String(urlOrId || '').trim();
      saveState();
    },

    resetCustomVideoUrl: function (videoKey) {
      if (currentState.customVideoUrls && currentState.customVideoUrls[videoKey]) {
        delete currentState.customVideoUrls[videoKey];
        saveState();
      }
    },

    markConceptRevealed: function (conceptKey) {
      if (!currentState.revealedConcepts) currentState.revealedConcepts = {};
      if (currentState.revealedConcepts[conceptKey]) return;
      currentState.revealedConcepts[conceptKey] = true;
      saveState();
    },

    markDiagramNodeRevealed: function (nodeKey) {
      if (!currentState.revealedDiagramNodes) currentState.revealedDiagramNodes = {};
      if (currentState.revealedDiagramNodes[nodeKey]) return;
      currentState.revealedDiagramNodes[nodeKey] = true;
      saveState();
    },

    startProtectedExamAttempt: function (examKey) {
      if (currentState.isCourseInvalidated) return;
      currentState.activeExamId = examKey;
      currentState.lastAnnulledNotice = null;
      saveState();
    },

    annulExamAttempt: function (examKey, examTitle, reason) {
      applyExamAnnulment(
        currentState,
        examKey,
        examTitle || getExamTitleByKey(examKey),
        reason
      );
      saveState();
      return {
        isCourseInvalidated: currentState.isCourseInvalidated,
        lastAnnulledNotice: currentState.lastAnnulledNotice,
        violationCount: currentState.violationCount,
      };
    },

    acknowledgeAnnulmentAndRetry: function () {
      currentState.lastAnnulledNotice = null;
      currentState.activeExamId = null;
      saveState();
    },

    resetInstructorAttempts: function () {
      currentState.attemptsUsed = {};
      currentState.violationCount = 0;
      currentState.activeExamId = null;
      currentState.isCourseInvalidated = false;
      currentState.lastAnnulledNotice = null;
      currentState.examStrikeCounts = {};
      currentState.examTerminatedByViolation = {};
      currentState.examSecurityLogs = [];
      saveState();
    },

    recordExamStrike: function (examKey, examTitle, isThirdStrike) {
      if (!currentState.examStrikeCounts) currentState.examStrikeCounts = {};
      if (!currentState.examTerminatedByViolation) {
        currentState.examTerminatedByViolation = {};
      }
      if (!Array.isArray(currentState.examSecurityLogs)) {
        currentState.examSecurityLogs = [];
      }
      const nextCount = (currentState.examStrikeCounts[examKey] || 0) + 1;
      currentState.examStrikeCounts[examKey] = nextCount;
      if (isThirdStrike) {
        currentState.examTerminatedByViolation[examKey] = true;
      }
      currentState.examSecurityLogs.unshift({
        id: `${examKey}-${Date.now()}`,
        examKey: examKey,
        examTitle: examTitle,
        strikeNumber: nextCount,
        terminatedByViolation: Boolean(isThirdStrike),
        timestamp: new Date().toISOString(),
      });
      if (currentState.examSecurityLogs.length > 50) {
        currentState.examSecurityLogs = currentState.examSecurityLogs.slice(0, 50);
      }
      saveState();
    },

    clearExamSecurityForExam: function (examKey) {
      if (!currentState.examStrikeCounts) currentState.examStrikeCounts = {};
      if (!currentState.examTerminatedByViolation) {
        currentState.examTerminatedByViolation = {};
      }
      currentState.examStrikeCounts[examKey] = 0;
      currentState.examTerminatedByViolation[examKey] = false;
      saveState();
    },

    getLessonTouchablesProgress: function (moduleId, lessonId, st) {
      return getLessonTouchablesProgress(moduleId, lessonId, st);
    },

    computeProcessTouchableProgress: function (moduleId, processId, st) {
      return computeProcessTouchableProgress(moduleId, processId, st);
    },

    touchAprendeLessonItem: function (moduleId, lessonId, itemType, itemKey) {
      const doneMap =
        moduleId === 'module-1'
          ? currentState.completedLessons
          : moduleId === 'module-2'
          ? currentState.completedLessonsMod2
          : moduleId === 'module-3'
          ? currentState.completedLessonsMod3
          : currentState.completedLessonsMod4;
      const wasDone = Boolean(doneMap && doneMap[lessonId]);

      if (itemType === 'diagram') {
        if (!currentState.revealedDiagramNodes) currentState.revealedDiagramNodes = {};
        currentState.revealedDiagramNodes[`${moduleId}:${lessonId}:${itemKey}`] = true;
        currentState.revealedDiagramNodes[itemKey] = true;
      } else if (itemType === 'concept') {
        if (!currentState.revealedConcepts) currentState.revealedConcepts = {};
        currentState.revealedConcepts[itemKey] = true;
      } else {
        if (!currentState.unlockedConclusions) currentState.unlockedConclusions = {};
        currentState.unlockedConclusions[lessonId] = true;
      }

      const prog = getLessonTouchablesProgress(moduleId, lessonId, currentState);
      if (!prog.isComplete) {
        saveState();
        return;
      }

      const modData = getModuleDataByKey(moduleId) || {};
      const lessonsList = Array.isArray(modData.aprende) ? modData.aprende : [];
      const lessonIdx = lessonsList.findIndex((l) => l.id === lessonId);
      const lessonMeta = lessonIdx >= 0 ? lessonsList[lessonIdx] : null;
      const nextLesson =
        lessonIdx >= 0 && lessonIdx < lessonsList.length - 1
          ? lessonsList[lessonIdx + 1]
          : null;

      if (moduleId === 'module-1') {
        currentState.completedLessons[lessonId] = true;
        if (Object.values(currentState.completedLessons).every(Boolean)) {
          currentState.completedProcesses.aprende = true;
        }
      } else if (moduleId === 'module-2') {
        currentState.completedLessonsMod2[lessonId] = true;
        if (Object.values(currentState.completedLessonsMod2).every(Boolean)) {
          currentState.completedProcessesMod2.aprende = true;
        }
      } else if (moduleId === 'module-3') {
        currentState.completedLessonsMod3[lessonId] = true;
        if (Object.values(currentState.completedLessonsMod3).every(Boolean)) {
          currentState.completedProcessesMod3.aprende = true;
        }
      } else {
        currentState.completedLessonsMod4[lessonId] = true;
        if (Object.values(currentState.completedLessonsMod4).every(Boolean)) {
          currentState.completedProcessesMod4.aprende = true;
        }
      }

      if (!wasDone && lessonMeta) {
        currentState.lessonCompletionNotice = {
          moduleId: moduleId,
          lessonId: lessonId,
          lessonCode: lessonMeta.code,
          lessonTitle: lessonMeta.title,
          nextLessonId: nextLesson ? nextLesson.id : null,
        };
      }
      saveState();
    },

    dismissLessonCompletionNotice: function () {
      currentState.lessonCompletionNotice = null;
      saveState();
    },

    answerVideoQuizQuestion: function (moduleId, questionId, optionIndex) {
      if (!currentState.videoQuizAnswers) currentState.videoQuizAnswers = {};
      if (!currentState.videoQuizAnswers[moduleId]) {
        currentState.videoQuizAnswers[moduleId] = {};
      }
      if (typeof currentState.videoQuizAnswers[moduleId][questionId] === 'number') {
        return;
      }
      currentState.videoQuizAnswers[moduleId][questionId] = Number(optionIndex);

      const modData = getModuleDataByKey(moduleId) || {};
      const qList = Array.isArray(modData.videoQuizQuestions)
        ? modData.videoQuizQuestions
        : [];
      const ans = currentState.videoQuizAnswers[moduleId];
      const allAnswered =
        qList.length > 0 && qList.every((q) => typeof ans[q.id] === 'number');
      if (allAnswered) {
        if (moduleId === 'module-1') currentState.completedProcesses.observa = true;
        else if (moduleId === 'module-2') currentState.completedProcessesMod2.observa = true;
        else if (moduleId === 'module-3') currentState.completedProcessesMod3.observa = true;
        else currentState.completedProcessesMod4.observa = true;
      }
      saveState();
    },

    markExploredLink: function (moduleId, resourceId) {
      if (!currentState.exploredLinks) currentState.exploredLinks = {};
      if (!currentState.exploredLinks[moduleId]) currentState.exploredLinks[moduleId] = {};
      if (currentState.exploredLinks[moduleId][resourceId]) return;
      currentState.exploredLinks[moduleId][resourceId] = true;
      saveState();
    },

    markRecuerdaPillarReviewed: function (moduleId, pillarId) {
      if (!currentState.reviewedRecuerdaPillars) currentState.reviewedRecuerdaPillars = {};
      if (!currentState.reviewedRecuerdaPillars[moduleId]) {
        currentState.reviewedRecuerdaPillars[moduleId] = {};
      }
      currentState.reviewedRecuerdaPillars[moduleId][pillarId] = true;

      const modData = getModuleDataByKey(moduleId) || {};
      const pillars = (modData.recuerda && modData.recuerda.pillars) || [];
      const revMap = currentState.reviewedRecuerdaPillars[moduleId];
      const allReviewed =
        pillars.length > 0 && pillars.every((p) => Boolean(revMap[p.id]));
      if (allReviewed) {
        if (moduleId === 'module-1') currentState.completedProcesses.recuerda = true;
        else if (moduleId === 'module-2') currentState.completedProcessesMod2.recuerda = true;
        else if (moduleId === 'module-3') currentState.completedProcessesMod3.recuerda = true;
        else currentState.completedProcessesMod4.recuerda = true;
      }
      saveState();
    },

    retryModuleExam: function (moduleId) {
      const examKey = getExamKeyByModuleId(moduleId);
      resetExamFieldsByKey(currentState, examKey, false);
      currentState.activeExamId = null;
      currentState.lastAnnulledNotice = null;
      currentState.moduleExamResultNotice = null;
      saveState();
    },

    dismissModuleExamResultNotice: function () {
      currentState.moduleExamResultNotice = null;
      saveState();
    },

    dismissModuleResetNotice: function (goToStart) {
      const targetMod =
        currentState.moduleResetNotice && currentState.moduleResetNotice.moduleId;
      currentState.moduleResetNotice = null;
      if (goToStart !== false && targetMod) {
        currentState.activeView = {
          type: targetMod,
          processId: 'inicia',
        };
      }
      saveState();
    },

    resetEntireModule: function (moduleId) {
      applyResetModuleFields(currentState, moduleId);
      saveState();
    },

    computeModuleCertificates: function (st) {
      const s = st || currentState;
      const baseCode = s.certificateVerificationCode || 'CERT-G4-2026-7492';
      const specs = [
        {
          moduleId: 'module-1',
          moduleNumber: 1,
          code: 'MÓDULO 1',
          title: 'SGSI: ISO/IEC 27001:2022 y 27002:2022',
          frameworkBadge: 'ISO/IEC 27001 & 27002:2022',
          hoursLabel: '4 Horas Académicas',
          processesMap: s.completedProcesses || {},
          score: s.quizScore,
          submitted: Boolean(s.quizSubmitted),
        },
        {
          moduleId: 'module-2',
          moduleNumber: 2,
          code: 'MÓDULO 2',
          title: 'Gestión y Respuesta a Riesgos con NIST CSF 2.0',
          frameworkBadge: 'NIST CSF 2.0',
          hoursLabel: '4 Horas Académicas',
          processesMap: s.completedProcessesMod2 || {},
          score: s.mod2QuizScore,
          submitted: Boolean(s.mod2QuizSubmitted),
        },
        {
          moduleId: 'module-3',
          moduleNumber: 3,
          code: 'MÓDULO 3',
          title: 'Ciberdefensa Práctica y Priorizada con CIS Controls v8.1',
          frameworkBadge: 'CIS Controls v8.1',
          hoursLabel: '4 Horas Académicas',
          processesMap: s.completedProcessesMod3 || {},
          score: s.mod3QuizScore,
          submitted: Boolean(s.mod3QuizSubmitted),
        },
        {
          moduleId: 'module-4',
          moduleNumber: 4,
          code: 'MÓDULO 4',
          title: 'Integración Multimarco y Mapeo Cruzado (ISO + NIST + CIS)',
          frameworkBadge: 'Integración ISO + NIST + CIS',
          hoursLabel: '4 Horas Académicas',
          processesMap: s.completedProcessesMod4 || {},
          score: s.mod4QuizScore,
          submitted: Boolean(s.mod4QuizSubmitted),
        },
      ];
      return specs.map((sp) => {
        const completedProcessesCount = Object.values(sp.processesMap).filter(Boolean).length;
        const totalProcessesCount = 8;
        const passedExam = Boolean(sp.submitted && sp.score !== null && sp.score >= 70);
        const isUnlocked = completedProcessesCount >= totalProcessesCount && passedExam;
        return {
          moduleId: sp.moduleId,
          moduleNumber: sp.moduleNumber,
          code: sp.code,
          title: sp.title,
          frameworkBadge: sp.frameworkBadge,
          hoursLabel: sp.hoursLabel,
          completedProcessesCount: completedProcessesCount,
          totalProcessesCount: totalProcessesCount,
          score: sp.score,
          passedExam: passedExam,
          isUnlocked: isUnlocked,
          verificationCode: `${baseCode}-M${sp.moduleNumber}`,
        };
      });
    },

    computeFinalCourseCertificateStatus: function (st) {
      const s = st || currentState;
      const modules = window.LMS_STORAGE.computeModuleCertificates(s);
      const completedModulesCount = modules.filter(
        (m) => m.completedProcessesCount >= m.totalProcessesCount
      ).length;
      const allModulesDone = completedModulesCount === 4;
      const allModulesPassed = modules.every((m) => m.passedExam);
      const finalExamPassed = Boolean(
        s.finalExamCompleted && s.finalExamScore !== null && s.finalExamScore >= 70
      );
      const sectionZeroDone = Boolean(s.sectionZeroCompleted);
      const isUnlocked = sectionZeroDone && allModulesDone && finalExamPassed;
      return {
        isUnlocked: isUnlocked,
        sectionZeroDone: sectionZeroDone,
        allModulesDone: allModulesDone,
        allModulesPassed: allModulesPassed,
        finalExamPassed: finalExamPassed,
        finalExamScore: s.finalExamScore,
        completedModulesCount: completedModulesCount,
        hoursLabel: '24 Horas Académicas',
        verificationCode: s.certificateVerificationCode || 'CERT-G4-2026-7492',
      };
    },

    resetAllProgress: function () {
      const fresh = cloneDefaultState();
      fresh.isRegistered = currentState.isRegistered;
      fresh.accessId = currentState.accessId;
      fresh.studentName = currentState.studentName;
      fresh.studentDni = currentState.studentDni;
      fresh.studentEmail = currentState.studentEmail;
      fresh.studentOrganization = currentState.studentOrganization;
      fresh.registeredAt = currentState.registeredAt;
      fresh.certificateVerificationCode = currentState.certificateVerificationCode;
      fresh.activeExamId = null;
      currentState = fresh;
      saveState();
    },
  };
})();
