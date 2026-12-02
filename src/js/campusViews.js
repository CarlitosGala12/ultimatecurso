/**
 * ============================================================================
 * VISTAS CAMPUS ROMERO Y REPRODUCTOR YOUTUBE: src/js/campusViews.js
 * 1. Onboarding / Registro con DNI + Login con ID sin contraseña
 * 2. Panel del Participante (Vista 1)
 * 3. Vista de Clase / Proceso Activo (Vista 2 header y píldora flotante)
 * 4. Reproductor YouTube robusto (Error 153 fix + personalización)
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

  function extractYouTubeId(urlOrId) {
    const trimmed = String(urlOrId || '').trim();
    if (!trimmed) return 'inWWhr5tnEA';
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

    const patterns = [
      /[?&]v=([a-zA-Z0-9_-]{11})/,
      /youtu\.be\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
      /youtube-nocookie\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    ];
    for (let i = 0; i < patterns.length; i++) {
      const m = trimmed.match(patterns[i]);
      if (m && m[1]) return m[1];
    }
    return 'inWWhr5tnEA';
  }

  function renderYouTubeEmbedPlayer(opts) {
    const videoKey = opts.videoKey;
    const customUrl =
      (opts.customUrls && opts.customUrls[videoKey]) || '';
    const activeSrc = customUrl.trim() ? customUrl : opts.defaultUrlOrId;
    const cleanId = extractYouTubeId(activeSrc);
    const embedSrc = `https://www.youtube.com/embed/${cleanId}?rel=0&modestbranding=1&playsinline=1`;
    const watchUrl = `https://www.youtube.com/watch?v=${cleanId}`;
    const isOpen = Boolean(
      window.LMS_YT_EDITORS_OPEN && window.LMS_YT_EDITORS_OPEN[videoKey]
    );

    return `
      <div class="space-y-2.5">
        <div class="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-950 shadow-sm">
          <iframe
            src="${embedSrc}"
            title="${escapeHtml(opts.title || 'Video Educativo')}"
            class="w-full h-full border-0"
            referrerpolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          ></iframe>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 px-1">
          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-action="toggle-yt-editor"
              data-video-key="${escapeHtml(videoKey)}"
              class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#C13B2A] px-2.5 py-1 rounded-full bg-slate-100 hover:bg-[#FDF2F0] border border-slate-200 transition-colors cursor-pointer"
            >
              <i data-lucide="video" class="w-3.5 h-3.5"></i>
              <span>${
                isOpen ? 'Ocultar editor de video' : 'Cambiar video de YouTube'
              }</span>
            </button>

            ${
              customUrl
                ? `
              <span class="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <i data-lucide="check-circle-2" class="w-3 h-3"></i>
                Video personalizado guardado
              </span>
            `
                : ''
            }
          </div>

          <div class="flex items-center gap-3">
            <a
              href="${watchUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#C13B2A]"
            >
              Abrir en YouTube
              <i data-lucide="external-link" class="w-3 h-3"></i>
            </a>
            ${
              opts.fallbackSearchUrl
                ? `
              <a
                href="${opts.fallbackSearchUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#C13B2A]"
              >
                Videos alternativos
                <i data-lucide="external-link" class="w-3 h-3"></i>
              </a>
            `
                : ''
            }
          </div>
        </div>

        ${
          isOpen
            ? `
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <p class="text-xs text-slate-600">
              Pega cualquier URL de YouTube (<code class="text-[#C13B2A]">watch?v=...</code>, <code class="text-[#C13B2A]">youtu.be/...</code> o ID de 11 caracteres) para reproducir ese video en esta clase:
            </p>
            <div class="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                id="yt-custom-input-${escapeHtml(videoKey)}"
                value="${escapeHtml(customUrl)}"
                placeholder="https://www.youtube.com/watch?v=..."
                class="flex-1 px-3 py-2 rounded-lg bg-white border border-slate-300 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#C13B2A]"
              />
              <button
                type="button"
                data-action="save-yt-custom"
                data-video-key="${escapeHtml(videoKey)}"
                class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#C13B2A] hover:bg-[#A63122] text-white text-xs font-bold shrink-0 cursor-pointer"
              >
                <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i>
                Guardar video
              </button>
              ${
                customUrl
                  ? `
                <button
                  type="button"
                  data-action="reset-yt-custom"
                  data-video-key="${escapeHtml(videoKey)}"
                  class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-semibold shrink-0 cursor-pointer"
                >
                  Restaurar original
                </button>
              `
                  : ''
              }
            </div>
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  function renderOnboardingView(savedProfiles, uiState) {
    const tab = uiState.authTab || 'register';
    const generatedId = uiState.generatedAccessId || null;
    const formError = uiState.formError || '';
    const loginError = uiState.loginError || '';
    const copiedId = Boolean(uiState.copiedId);
    const regInfo = uiState.lastRegisteredMeta || {};

    const savedProfilesHtml =
      savedProfiles.length > 0
        ? `
      <div class="pt-4 border-t border-slate-200 space-y-2.5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
          Perfiles guardados en este navegador:
        </div>
        <div class="space-y-2 max-h-48 overflow-y-auto">
          ${savedProfiles
            .map(
              (prof) => `
            <button
              type="button"
              data-action="quick-login-id"
              data-access-id="${escapeHtml(prof.accessId)}"
              class="w-full text-left p-3 rounded-xl bg-[#FAF8F6] hover:bg-[#FDF2F0] border border-slate-200 hover:border-[#C13B2A]/40 transition-all flex items-center justify-between gap-2 cursor-pointer"
            >
              <div class="min-w-0">
                <div class="text-xs font-bold text-[#1E293B] truncate">${escapeHtml(
                  prof.studentName
                )}</div>
                <div class="text-[11px] text-[#64748B] font-mono">
                  ${escapeHtml(prof.accessId)} • DNI ${escapeHtml(
                prof.studentDni || '—'
              )}
                </div>
              </div>
              <span class="text-xs font-bold text-[#C13B2A] shrink-0">Entrar →</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `
        : '';

    const rightCardBody =
      tab === 'register'
        ? generatedId
          ? `
          <div class="space-y-5 text-center">
            <div class="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
              <i data-lucide="check-circle-2" class="w-8 h-8"></i>
            </div>
            <div class="space-y-1.5">
              <span class="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                ¡Registro Completado!
              </span>
              <h3 class="text-xl font-extrabold text-[#1E293B]">
                Este es tu ID de Progreso Sin Contraseña
              </h3>
              <p class="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                Guarda este código identificador. Con él podrás ingresar en cualquier momento sin contraseña y recuperar todo tu avance y tu certificado.
              </p>
            </div>

            <div class="p-5 rounded-2xl bg-[#FDF2F0] border-2 border-[#C13B2A]/30 space-y-2">
              <div class="text-[11px] font-bold uppercase tracking-wider text-[#C13B2A]">
                Tu Número Identificador Único
              </div>
              <div class="text-2xl sm:text-3xl font-black font-mono tracking-wider text-[#1E293B]">
                ${escapeHtml(generatedId)}
              </div>
              <div class="text-xs text-[#64748B]">
                Participante: <strong class="text-[#1E293B]">${escapeHtml(
                  regInfo.fullName || ''
                )}</strong> • DNI: <strong class="text-[#1E293B]">${escapeHtml(
            regInfo.dni || ''
          )}</strong>
              </div>
            </div>

            <div class="flex flex-col gap-2.5">
              <button
                type="button"
                data-action="copy-generated-id"
                data-access-id="${escapeHtml(generatedId)}"
                class="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-300 text-[#1E293B] text-xs sm:text-sm font-bold cursor-pointer"
              >
                <i data-lucide="copy" class="w-4 h-4 text-[#C13B2A]"></i>
                <span>${
                  copiedId ? '¡ID Copiado al Portapapeles!' : 'Copiar mi ID'
                }</span>
              </button>

              <button
                type="button"
                data-action="quick-login-id"
                data-access-id="${escapeHtml(generatedId)}"
                class="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C13B2A] hover:bg-[#A63122] text-white text-sm font-bold shadow-md cursor-pointer"
              >
                Empecemos — Entrar al Panel del Participante →
              </button>
            </div>
          </div>
        `
          : `
          <form id="form-register-participant" class="space-y-4">
            <div>
              <h3 class="text-lg font-extrabold text-[#1E293B]">
                Registro de Datos para Certificación
              </h3>
              <p class="text-xs text-[#64748B] mt-1">
                Estos datos saldrán impresos en tu Certificado Digital al aprobar el curso. No necesitas contraseña.
              </p>
            </div>

            <div class="space-y-1.5">
              <label for="reg-fullname" class="block text-xs font-bold text-[#1E293B]">
                Nombres y Apellidos Completos *
              </label>
              <input
                id="reg-fullname"
                type="text"
                required
                placeholder="Ej. Carlos Alberto Mendoza Quispe"
                class="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F6] border border-slate-200 text-sm text-[#1E293B] placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#C13B2A]"
              />
            </div>

            <div class="space-y-1.5">
              <label for="reg-dni" class="block text-xs font-bold text-[#1E293B]">
                DNI / Documento de Identidad *
              </label>
              <input
                id="reg-dni"
                type="text"
                required
                placeholder="Ej. 74859210"
                class="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F6] border border-slate-200 text-sm text-[#1E293B] placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#C13B2A]"
              />
            </div>

            <div class="space-y-1.5">
              <label for="reg-email" class="block text-xs font-bold text-[#1E293B]">
                Correo Electrónico *
              </label>
              <input
                id="reg-email"
                type="email"
                required
                placeholder="tu.nombre@correo.com"
                class="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F6] border border-slate-200 text-sm text-[#1E293B] placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#C13B2A]"
              />
            </div>

            <div class="space-y-1.5">
              <label for="reg-org" class="block text-xs font-bold text-[#1E293B]">
                Empresa / Institución o Cargo (Opcional)
              </label>
              <input
                id="reg-org"
                type="text"
                placeholder="Ej. Analista TI / Universidad / Grupo Romero"
                class="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F6] border border-slate-200 text-sm text-[#1E293B] placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#C13B2A]"
              />
            </div>

            ${
              formError
                ? `<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">${escapeHtml(
                    formError
                  )}</div>`
                : ''
            }

            <button
              type="submit"
              class="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C13B2A] hover:bg-[#A63122] text-white text-sm font-bold shadow-md cursor-pointer"
            >
              Registrarme y Generar mi ID de Progreso →
            </button>
          </form>
        `
        : `
          <div class="space-y-5">
            <div>
              <h3 class="text-lg font-extrabold text-[#1E293B]">
                Ingresa con tu ID de Progreso
              </h3>
              <p class="text-xs text-[#64748B] mt-1 leading-relaxed">
                Introduce el número identificador que recibiste al registrarte (ej. <code class="text-[#C13B2A] font-bold">G4-2026-4812</code>). Sin contraseña.
              </p>
            </div>

            <form id="form-login-id" class="space-y-4">
              <div class="space-y-1.5">
                <label for="login-access-id" class="block text-xs font-bold text-[#1E293B]">
                  Número Identificador (ID)
                </label>
                <input
                  id="login-access-id"
                  type="text"
                  required
                  placeholder="G4-2026-XXXX"
                  class="w-full px-4 py-3 rounded-xl bg-[#FAF8F6] border border-slate-200 text-sm font-mono uppercase text-[#1E293B] placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#C13B2A]"
                />
              </div>

              ${
                loginError
                  ? `<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">${escapeHtml(
                      loginError
                    )}</div>`
                  : ''
              }

              <button
                type="submit"
                class="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C13B2A] hover:bg-[#A63122] text-white text-sm font-bold shadow-md cursor-pointer"
              >
                Continuar con mi Progreso →
              </button>
            </form>

            ${savedProfilesHtml}
          </div>
        `;

    return `
      <div class="min-h-screen bg-[#FAF8F6] text-[#1E293B] flex flex-col">
        <header class="bg-white border-b border-slate-200/80 sticky top-0 z-30">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-[#C13B2A] text-white flex items-center justify-center shadow-sm">
                <i data-lucide="shield-check" class="w-6 h-6"></i>
              </div>
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-[#C13B2A]">
                  Campus Virtual • G4-CIBER-2026
                </span>
                <h1 class="text-sm sm:text-base font-extrabold text-[#1E293B] leading-tight">
                  Marcos y Buenas Prácticas de Ciberseguridad
                </h1>
              </div>
            </div>
            <span class="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
              100% Asíncrono • Acceso Abierto
            </span>
          </div>
        </header>

        <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div class="lg:col-span-7 space-y-6">
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FDF2F0] border border-[#C13B2A]/20 text-[#C13B2A] text-xs font-bold">
                <i data-lucide="sparkles" class="w-4 h-4"></i>
                Programa Especializado Autogestionado (20–24 Horas Académicas)
              </div>

              <div class="space-y-4">
                <h2 class="text-3xl sm:text-4xl font-black text-[#1E293B] tracking-tight leading-tight">
                  Domina los Marcos Internacionales de <span class="text-[#C13B2A]">Ciberseguridad Empresarial</span>
                </h2>
                <p class="text-base sm:text-lg text-[#64748B] leading-relaxed">
                  Bienvenido a nuestro curso virtual interactivo. Aprenderás a gobernar, evaluar riesgos y ejecutar controles técnicos auditables conectando de punta a punta <strong class="text-[#1E293B]">ISO/IEC 27001 &amp; 27002:2022</strong>, <strong class="text-[#1E293B]">NIST CSF 2.0</strong> y <strong class="text-[#1E293B]">CIS Critical Security Controls v8.1</strong>.
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  data-action="hero-empecemos"
                  class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C13B2A] hover:bg-[#A63122] text-white text-sm sm:text-base font-bold shadow-md cursor-pointer"
                >
                  Empecemos ahora
                  <i data-lucide="arrow-right" class="w-5 h-5"></i>
                </button>
                <button
                  type="button"
                  data-action="switch-auth-tab"
                  data-tab="login"
                  class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-[#1E293B] text-sm font-bold shadow-sm cursor-pointer"
                >
                  <i data-lucide="key-round" class="w-4 h-4 text-[#C13B2A]"></i>
                  Ya tengo un ID de progreso
                </button>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-2">
                  <div class="w-10 h-10 rounded-full bg-[#FDF2F0] text-[#C13B2A] flex items-center justify-center">
                    <i data-lucide="layers" class="w-5 h-5"></i>
                  </div>
                  <h3 class="text-sm font-extrabold text-[#1E293B]">4 Módulos + 8 Procesos Pedagógicos</h3>
                  <p class="text-xs sm:text-sm text-[#64748B]">Inicia, Aprende, Observa con videos, Explora plantillas CSV, Practica, Aplica, Comprueba y Recuerda.</p>
                </div>

                <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-2">
                  <div class="w-10 h-10 rounded-full bg-[#FDF2F0] text-[#C13B2A] flex items-center justify-center">
                    <i data-lucide="key-round" class="w-5 h-5"></i>
                  </div>
                  <h3 class="text-sm font-extrabold text-[#1E293B]">Acceso con ID Único Sin Contraseña</h3>
                  <p class="text-xs sm:text-sm text-[#64748B]">Al registrar tu DNI y datos recibirás un identificador único para ingresar siempre y conservar tu progreso.</p>
                </div>

                <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-2">
                  <div class="w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <i data-lucide="award" class="w-5 h-5"></i>
                  </div>
                  <h3 class="text-sm font-extrabold text-[#1E293B]">Certificado Digital con DNI Verificable</h3>
                  <p class="text-xs sm:text-sm text-[#64748B]">Al aprobar la Evaluación Final (≥ 70%) emite tu diploma PDF horizontal A4 con nombre completo y DNI.</p>
                </div>

                <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-2">
                  <div class="w-10 h-10 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center">
                    <i data-lucide="clock" class="w-5 h-5"></i>
                  </div>
                  <h3 class="text-sm font-extrabold text-[#1E293B]">100% A Distancia y Autogestionado</h3>
                  <p class="text-xs sm:text-sm text-[#64748B]">Incluye simuladores clínicos, matrices SoA/NIST/CIS descargables y cuestionarios formativos.</p>
                </div>
              </div>
            </div>

            <div class="lg:col-span-5" id="onboarding-auth-card">
              <div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
                <div class="grid grid-cols-2 border-b border-slate-200 bg-slate-50/70">
                  <button
                    type="button"
                    data-action="switch-auth-tab"
                    data-tab="register"
                    class="py-3.5 px-4 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 border-b-2 cursor-pointer ${
                      tab === 'register'
                        ? 'border-[#C13B2A] text-[#C13B2A] bg-white'
                        : 'border-transparent text-[#64748B]'
                    }"
                  >
                    <i data-lucide="user-plus" class="w-4 h-4"></i>
                    Registrarme
                  </button>
                  <button
                    type="button"
                    data-action="switch-auth-tab"
                    data-tab="login"
                    class="py-3.5 px-4 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 border-b-2 cursor-pointer ${
                      tab === 'login'
                        ? 'border-[#C13B2A] text-[#C13B2A] bg-white'
                        : 'border-transparent text-[#64748B]'
                    }"
                  >
                    <i data-lucide="log-in" class="w-4 h-4"></i>
                    Ingresar con ID
                  </button>
                </div>
                <div class="p-6 sm:p-7">${rightCardBody}</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    `;
  }

  function computeNextActivity(state) {
    const data = window.LMS_DATA;
    if (!state.sectionZeroCompleted) {
      return {
        stageName: 'Etapa 1 • Bienvenida y Diagnóstico',
        label: 'Bienvenida, Orientación y Diagnóstico Inicial',
        actionAttr: 'data-action="select-section-0"',
      };
    }

    const modules = [
      {
        type: 'module-1',
        stageName: 'Etapa 2 • Módulo 1 (ISO 27001/27002:2022)',
        doneMap: state.completedProcesses,
        metas: data.MODULE_1_DATA.processesMeta,
        actionName: 'select-process',
      },
      {
        type: 'module-2',
        stageName: 'Etapa 3 • Módulo 2 (NIST CSF 2.0)',
        doneMap: state.completedProcessesMod2,
        metas: data.MODULE_2_DATA.processesMeta,
        actionName: 'select-mod2-process',
      },
      {
        type: 'module-3',
        stageName: 'Etapa 4 • Módulo 3 (CIS Controls v8.1)',
        doneMap: state.completedProcessesMod3,
        metas: data.MODULE_3_DATA.processesMeta,
        actionName: 'select-mod3-process',
      },
      {
        type: 'module-4',
        stageName: 'Etapa 5 • Módulo 4 (Integración y Mapeo)',
        doneMap: state.completedProcessesMod4,
        metas: data.MODULE_4_DATA.processesMeta,
        actionName: 'select-mod4-process',
      },
    ];

    for (let i = 0; i < modules.length; i++) {
      const m = modules[i];
      for (let j = 0; j < m.metas.length; j++) {
        const p = m.metas[j];
        if (!m.doneMap[p.id]) {
          return {
            stageName: m.stageName,
            label: p.title,
            actionAttr: `data-action="${m.actionName}" data-process-id="${p.id}"`,
          };
        }
      }
    }

    if (!state.finalExamCompleted) {
      return {
        stageName: 'Etapa 6 • Evaluación Final',
        label: 'Examen Final Certificable (20 Preguntas)',
        actionAttr: 'data-action="select-final-exam"',
      };
    }

    return {
      stageName: 'Etapa 6 • Cierre y Certificación',
      label: 'Cierre, Encuesta de Satisfacción y Certificado Digital',
      actionAttr: 'data-action="select-closure"',
    };
  }

  function renderDashboardView(state, metrics, uiState) {
    const data = window.LMS_DATA;
    const nextAct = computeNextActivity(state);
    const expandedStage = state.dashboardExpandedStage;
    const copiedId = Boolean(uiState && uiState.copiedHeaderId);

    const mod1Done = metrics.completedProcessesCount || 0;
    const mod2Done = metrics.completedProcessesMod2Count || 0;
    const mod3Done = metrics.completedProcessesMod3Count || 0;
    const mod4Done = metrics.completedProcessesMod4Count || 0;
    const stage6Done =
      (state.finalExamCompleted ? 1 : 0) + (state.closureCompleted ? 1 : 0);

    const stages = [
      {
        num: 1,
        title: 'Bienvenida, Orientación y Diagnóstico',
        subtitle:
          'Introducción al programa G4-CIBER-2026 y evaluación diagnóstica inicial',
        pct: state.sectionZeroCompleted ? 100 : 0,
        isComplete: Boolean(state.sectionZeroCompleted),
        primaryAttr: 'data-action="select-section-0"',
        items: [
          {
            title: 'Orientación General, Video de Bienvenida y Test Diagnóstico',
            done: Boolean(state.sectionZeroCompleted),
            attr: 'data-action="select-section-0"',
          },
        ],
      },
      {
        num: 2,
        title: 'Módulo 1: SGSI ISO/IEC 27001:2022 y 27002:2022',
        subtitle:
          'Ciclo PHVA, Cláusulas 4–10, 93 Controles, Atributos y Declaración de Aplicabilidad (SoA)',
        pct: Math.round((mod1Done / 8) * 100),
        isComplete: mod1Done === 8,
        primaryAttr: `data-action="select-process" data-process-id="${
          (data.MODULE_1_DATA.processesMeta.find(
            (p) => !state.completedProcesses[p.id]
          ) || { id: 'inicia' }).id
        }"`,
        items: data.MODULE_1_DATA.processesMeta.map((p) => ({
          title: `${p.title} (${p.duration})`,
          done: Boolean(state.completedProcesses[p.id]),
          attr: `data-action="select-process" data-process-id="${p.id}"`,
        })),
      },
      {
        num: 3,
        title: 'Módulo 2: Gestión y Respuesta a Riesgos con NIST CSF 2.0',
        subtitle:
          'Función central GOVERN, ciclo operativo 6 funciones, Perfiles y Tiers de madurez',
        pct: Math.round((mod2Done / 8) * 100),
        isComplete: mod2Done === 8,
        primaryAttr: `data-action="select-mod2-process" data-process-id="${
          (data.MODULE_2_DATA.processesMeta.find(
            (p) => !state.completedProcessesMod2[p.id]
          ) || { id: 'inicia' }).id
        }"`,
        items: data.MODULE_2_DATA.processesMeta.map((p) => ({
          title: `${p.title} (${p.duration})`,
          done: Boolean(state.completedProcessesMod2[p.id]),
          attr: `data-action="select-mod2-process" data-process-id="${p.id}"`,
        })),
      },
      {
        num: 4,
        title: 'Módulo 3: Ciberdefensa Práctica con CIS Controls v8.1',
        subtitle:
          '18 Controles Críticos, 153 Salvaguardas y Grupos de Implementación IG1–IG3',
        pct: Math.round((mod3Done / 8) * 100),
        isComplete: mod3Done === 8,
        primaryAttr: `data-action="select-mod3-process" data-process-id="${
          (data.MODULE_3_DATA.processesMeta.find(
            (p) => !state.completedProcessesMod3[p.id]
          ) || { id: 'inicia' }).id
        }"`,
        items: data.MODULE_3_DATA.processesMeta.map((p) => ({
          title: `${p.title} (${p.duration})`,
          done: Boolean(state.completedProcessesMod3[p.id]),
          attr: `data-action="select-mod3-process" data-process-id="${p.id}"`,
        })),
      },
      {
        num: 5,
        title: 'Módulo 4: Integración y Mapeo (Requisito ↔ Función ↔ Control)',
        subtitle:
          'Matriz viva de trazabilidad cruzada ISO 27001 ↔ NIST CSF 2.0 ↔ CIS v8.1',
        pct: Math.round((mod4Done / 8) * 100),
        isComplete: mod4Done === 8,
        primaryAttr: `data-action="select-mod4-process" data-process-id="${
          (data.MODULE_4_DATA.processesMeta.find(
            (p) => !state.completedProcessesMod4[p.id]
          ) || { id: 'inicia' }).id
        }"`,
        items: data.MODULE_4_DATA.processesMeta.map((p) => ({
          title: `${p.title} (${p.duration})`,
          done: Boolean(state.completedProcessesMod4[p.id]),
          attr: `data-action="select-mod4-process" data-process-id="${p.id}"`,
        })),
      },
      {
        num: 6,
        title: 'Evaluación Final, Encuesta y Certificado Digital',
        subtitle:
          'Examen sumativo de 20 preguntas, bibliografía oficial, encuesta y diploma PDF',
        pct: Math.round((stage6Done / 2) * 100),
        isComplete: Boolean(state.finalExamCompleted && state.closureCompleted),
        primaryAttr: state.finalExamCompleted
          ? 'data-action="select-closure"'
          : 'data-action="select-final-exam"',
        items: [
          {
            title: 'Evaluación Final Certificable (20 Preguntas • Nota mín. 70%)',
            done: Boolean(state.finalExamCompleted),
            attr: 'data-action="select-final-exam"',
          },
          {
            title:
              'Cierre, Encuesta de Satisfacción y Generador de Certificado PDF',
            done: Boolean(state.closureCompleted),
            attr: 'data-action="select-closure"',
          },
        ],
      },
    ];

    const completedStages = stages.filter((s) => s.isComplete).length;
    const pendingStages = stages.length - completedStages;
    const certApproved =
      state.finalExamScore !== null && state.finalExamScore >= 70;

    const timelineHtml = stages
      .map((st) => {
        const isExp = expandedStage === st.num;
        const circleCls = st.isComplete
          ? 'bg-emerald-600 border-emerald-600 text-white'
          : st.pct > 0
          ? 'bg-[#C13B2A] border-[#C13B2A] text-white'
          : 'bg-white border-slate-300 text-[#1E293B]';

        const subHtml = isExp
          ? `
          <div class="border-t border-slate-100 bg-[#FAF8F6]/70 p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${st.items
              .map(
                (it) => `
              <button
                type="button"
                ${it.attr}
                class="text-left p-3 rounded-xl bg-white hover:bg-[#FDF2F0] border border-slate-200/80 hover:border-[#C13B2A]/30 transition-all flex items-center justify-between gap-2.5 cursor-pointer"
              >
                <div class="flex items-center gap-2.5 min-w-0">
                  <i data-lucide="${
                    it.done ? 'check-circle-2' : 'circle'
                  }" class="w-4 h-4 ${
                  it.done ? 'text-emerald-600' : 'text-slate-300'
                } shrink-0"></i>
                  <span class="text-xs font-semibold text-[#1E293B] truncate">${escapeHtml(
                    it.title
                  )}</span>
                </div>
                <i data-lucide="play-circle" class="w-4 h-4 text-[#C13B2A] shrink-0"></i>
              </button>
            `
              )
              .join('')}
          </div>
        `
          : '';

        return `
          <div class="relative flex items-start gap-4">
            <div class="relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 mt-4 border-2 ${circleCls}">
              ${st.isComplete ? '✓' : st.num}
            </div>
            <div class="flex-1 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div class="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  data-action="toggle-dashboard-stage"
                  data-stage-num="${st.num}"
                  class="flex-1 text-left flex items-start gap-3 min-w-0 cursor-pointer"
                >
                  <div class="w-10 h-10 rounded-xl bg-[#FDF2F0] text-[#C13B2A] flex items-center justify-center shrink-0">
                    <i data-lucide="${
                      st.num === 1
                        ? 'compass'
                        : st.num === 6
                        ? 'award'
                        : 'book-open'
                    }" class="w-5 h-5"></i>
                  </div>
                  <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-2">
                      <h3 class="text-sm sm:text-base font-extrabold text-[#1E293B]">${escapeHtml(
                        st.title
                      )}</h3>
                      <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FDF2F0] text-[#C13B2A] border border-[#C13B2A]/20">${
                        st.pct
                      }%</span>
                      ${
                        st.isComplete
                          ? '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">✓ Completado</span>'
                          : ''
                      }
                    </div>
                    <p class="text-xs text-[#64748B] mt-1">${escapeHtml(
                      st.subtitle
                    )}</p>
                  </div>
                </button>

                <div class="flex items-center gap-3 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    ${st.primaryAttr}
                    class="inline-flex items-center gap-1 text-xs font-extrabold text-[#C13B2A] hover:text-[#A63122] px-3 py-1.5 rounded-full bg-[#FDF2F0] cursor-pointer"
                  >
                    ${st.pct > 0 ? 'Continuar &gt;' : 'Iniciar &gt;'}
                  </button>
                  <button
                    type="button"
                    data-action="toggle-dashboard-stage"
                    data-stage-num="${st.num}"
                    class="p-1.5 rounded-lg text-[#64748B] hover:bg-slate-100 cursor-pointer"
                  >
                    <i data-lucide="${
                      isExp ? 'chevron-down' : 'chevron-right'
                    }" class="w-5 h-5"></i>
                  </button>
                </div>
              </div>
              ${subHtml}
            </div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="max-w-6xl mx-auto space-y-8 pb-16">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div class="space-y-2">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
              <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
              ${
                metrics.progressPercentage === 100
                  ? '✓ Programa completado'
                  : '• En progreso activo'
              }
            </div>
            <h1 class="text-2xl sm:text-3xl font-black text-[#1E293B] tracking-tight">
              Panel del participante
            </h1>
            <p class="text-sm text-[#64748B]">
              Supervisa tus avances, próximas actividades y continúa con tu plan de estudio.
            </p>
          </div>

          ${
            state.accessId
              ? `
            <div class="bg-white rounded-2xl border border-slate-200/90 px-4 py-3 shadow-sm flex items-center gap-3 self-start md:self-auto">
              <div class="min-w-0">
                <div class="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  Participante • DNI ${escapeHtml(state.studentDni || '—')}
                </div>
                <div class="text-sm font-extrabold text-[#1E293B] truncate">${escapeHtml(
                  state.studentName
                )}</div>
                <div class="text-xs font-mono text-[#C13B2A] font-bold">ID Progreso: ${escapeHtml(
                  state.accessId
                )}</div>
              </div>
              <button
                type="button"
                data-action="copy-active-id"
                class="px-3 py-1.5 rounded-full bg-[#FAF8F6] hover:bg-[#FDF2F0] border border-slate-200 text-xs font-bold text-[#1E293B] inline-flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <i data-lucide="copy" class="w-3.5 h-3.5 text-[#C13B2A]"></i>
                ${copiedId ? 'Copiado' : 'Copiar ID'}
              </button>
            </div>
          `
              : ''
          }
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
            <div class="w-12 h-12 rounded-full bg-[#FDF2F0] text-[#C13B2A] flex items-center justify-center shrink-0">
              <i data-lucide="trending-up" class="w-6 h-6"></i>
            </div>
            <div>
              <div class="text-xs font-semibold text-[#64748B]">Progreso del curso</div>
              <div class="text-2xl font-black text-[#1E293B] mt-0.5">${
                metrics.progressPercentage
              }% completado</div>
              <div class="text-xs text-[#64748B] mt-0.5">${
                metrics.completedUnits
              } de ${metrics.totalTrackableUnits} actividades logradas</div>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
            <div class="w-12 h-12 rounded-full bg-slate-100 text-[#1E293B] flex items-center justify-center shrink-0">
              <i data-lucide="layers" class="w-6 h-6"></i>
            </div>
            <div>
              <div class="text-xs font-semibold text-[#64748B]">Etapas completadas</div>
              <div class="text-2xl font-black text-[#1E293B] mt-0.5">${completedStages} de 6 etapas</div>
              <div class="text-xs text-[#64748B] mt-0.5">${
                pendingStages === 0
                  ? 'Todas las etapas completadas'
                  : `${pendingStages} ${
                      pendingStages === 1 ? 'etapa pendiente' : 'etapas pendientes'
                    }`
              }</div>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
            <div class="w-12 h-12 rounded-full ${
              certApproved
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-amber-50 text-amber-700'
            } flex items-center justify-center shrink-0">
              <i data-lucide="award" class="w-6 h-6"></i>
            </div>
            <div>
              <div class="text-xs font-semibold text-[#64748B]">Estado de certificación</div>
              <div class="text-xl font-black text-[#1E293B] mt-0.5">${
                certApproved
                  ? `Aprobado (${state.finalExamScore}%)`
                  : state.finalExamScore !== null
                  ? `Nota: ${state.finalExamScore}%`
                  : 'Nota mín. 70%'
              }</div>
              <div class="text-xs text-[#64748B] mt-0.5">${
                certApproved
                  ? 'Certificado digital desbloqueado'
                  : 'Requiere ≥ 70% en Evaluación Final'
              }</div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col justify-between">
            <div class="bg-gradient-to-r from-[#1E293B] via-[#273549] to-[#C13B2A] p-6 text-white">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 text-white">
                  G4-CIBER-2026 • 100% Asíncrono
                </span>
                <i data-lucide="shield-check" class="w-6 h-6 text-white/90"></i>
              </div>
              <h2 class="text-xl sm:text-2xl font-extrabold mt-3 leading-snug">
                Marcos y Buenas Prácticas de Ciberseguridad
              </h2>
            </div>
            <div class="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <p class="text-sm text-[#64748B] leading-relaxed">
                Curso especializado en gobernanza auditable, gestión dinámica de riesgos y ciberdefensa técnica priorizada integrando <strong class="text-[#1E293B]">ISO/IEC 27001 y 27002:2022</strong>, <strong class="text-[#1E293B]">NIST CSF 2.0</strong> y <strong class="text-[#1E293B]">CIS Controls v8.1</strong>.
              </p>
              <div class="flex flex-wrap items-center gap-2 text-xs font-bold text-[#475569]">
                <span class="px-3 py-1 rounded-full bg-[#FAF8F6] border border-slate-200">
                  4 Módulos • 8 Procesos c/u
                </span>
                <span class="px-3 py-1 rounded-full bg-[#FAF8F6] border border-slate-200">
                  ${metrics.completedUnits} / ${metrics.totalTrackableUnits} actividades (${metrics.progressPercentage}%)
                </span>
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 bg-[#FDF6F5] rounded-2xl border border-[#C13B2A]/20 p-6 shadow-sm flex flex-col justify-between space-y-5">
            <div class="space-y-3">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                En progreso activo
              </span>
              <div>
                <h3 class="text-lg font-extrabold text-[#C13B2A]">Tu siguiente actividad</h3>
                <p class="text-xs font-bold uppercase tracking-wider text-[#64748B] mt-2">${escapeHtml(
                  nextAct.stageName
                )}</p>
                <p class="text-base sm:text-lg font-bold text-[#1E293B] mt-1 leading-snug">${escapeHtml(
                  nextAct.label
                )}</p>
              </div>
            </div>
            <div class="space-y-2.5">
              <button
                type="button"
                ${nextAct.actionAttr}
                class="w-full py-3.5 px-6 rounded-full bg-[#C13B2A] hover:bg-[#A63122] text-white text-sm font-bold shadow-md cursor-pointer"
              >
                Continuar →
              </button>
              <button
                type="button"
                data-action="select-closure"
                class="w-full py-2.5 px-5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-[#1E293B] text-xs font-bold cursor-pointer"
              >
                Ver estado de Certificado y Cierre
              </button>
            </div>
          </div>
        </div>

        <div class="space-y-4">
          <div>
            <h2 class="text-xl font-extrabold text-[#1E293B]">Ruta de aprendizaje</h2>
            <p class="text-xs sm:text-sm text-[#64748B]">Haz clic en cualquier etapa del 1 al 6 para desplegar sus procesos y entrar directamente.</p>
          </div>
          <div class="relative pl-4 sm:pl-6 space-y-4">
            <div class="absolute left-[31px] sm:left-[39px] top-6 bottom-6 border-l-2 border-dashed border-slate-300 pointer-events-none"></div>
            ${timelineHtml}
          </div>
        </div>
      </div>
    `;
  }

  function buildFlatStepInfo(state) {
    const data = window.LMS_DATA;
    const steps = [
      {
        key: 'section-0',
        breadcrumb: 'Bienvenida / Orientación',
        title: 'Bienvenida, Orientación y Diagnóstico',
        actionAttr: 'data-action="select-section-0"',
        toggleAttr: 'data-action="toggle-sec0-complete"',
        isDone: Boolean(state.sectionZeroCompleted),
      },
    ];

    const mods = [
      {
        type: 'module-1',
        label: 'Módulo 1',
        metas: data.MODULE_1_DATA.processesMeta,
        doneMap: state.completedProcesses,
        selAction: 'select-process',
        togAction: 'toggle-process-completed',
      },
      {
        type: 'module-2',
        label: 'Módulo 2',
        metas: data.MODULE_2_DATA.processesMeta,
        doneMap: state.completedProcessesMod2,
        selAction: 'select-mod2-process',
        togAction: 'toggle-mod2-process-completed',
      },
      {
        type: 'module-3',
        label: 'Módulo 3',
        metas: data.MODULE_3_DATA.processesMeta,
        doneMap: state.completedProcessesMod3,
        selAction: 'select-mod3-process',
        togAction: 'toggle-mod3-process-completed',
      },
      {
        type: 'module-4',
        label: 'Módulo 4',
        metas: data.MODULE_4_DATA.processesMeta,
        doneMap: state.completedProcessesMod4,
        selAction: 'select-mod4-process',
        togAction: 'toggle-mod4-process-completed',
      },
    ];

    mods.forEach((m) => {
      m.metas.forEach((meta) => {
        steps.push({
          key: `${m.type}-${meta.id}`,
          breadcrumb: `${m.label} / ${meta.shortTitle || meta.id.toUpperCase()}`,
          title: meta.title,
          actionAttr: `data-action="${m.selAction}" data-process-id="${meta.id}"`,
          toggleAttr: `data-action="${m.togAction}" data-process-id="${meta.id}"`,
          isDone: Boolean(m.doneMap[meta.id]),
        });
      });
    });

    steps.push({
      key: 'final-exam',
      breadcrumb: 'Sección VII / Evaluación Final',
      title: 'Evaluación Final Certificable (20 Preguntas)',
      actionAttr: 'data-action="select-final-exam"',
      toggleAttr: 'data-action="select-closure"',
      isDone: Boolean(state.finalExamCompleted),
    });

    steps.push({
      key: 'closure',
      breadcrumb: 'Sección VIII / Certificado',
      title: 'Cierre, Encuesta de Satisfacción y Certificado Digital',
      actionAttr: 'data-action="select-closure"',
      toggleAttr: 'data-action="mark-closure-done"',
      isDone: Boolean(state.closureCompleted),
    });

    let activeKey = 'section-0';
    if (state.activeView.type === 'section-0') activeKey = 'section-0';
    else if (state.activeView.type === 'final-exam') activeKey = 'final-exam';
    else if (state.activeView.type === 'closure') activeKey = 'closure';
    else if (state.activeView.type !== 'dashboard') {
      activeKey = `${state.activeView.type}-${state.activeView.processId || 'inicia'}`;
    }

    const idx = steps.findIndex((s) => s.key === activeKey);
    return {
      current: idx >= 0 ? steps[idx] : steps[0],
      prev: idx > 0 ? steps[idx - 1] : null,
      next: idx >= 0 && idx < steps.length - 1 ? steps[idx + 1] : null,
    };
  }

  function isExamActive(state) {
    return Boolean(state && state.activeExamId && !state.isCourseInvalidated);
  }

  const MODULE_DIAGRAM_NODES = {
    'module-1': [
      {
        id: 'm1-phva',
        badge: 'Núcleo SGSI',
        label: 'Ciclo PHVA (Cláusulas 4–10)',
        description:
          'Planificar (alcance, riesgos, SoA), Hacer (operar controles), Verificar (auditoría interna y métricas) y Actuar (mejora continua).',
        highlights: 'Exige evidencia auditable en Cláusulas 4 a 10 de ISO/IEC 27001:2022.',
      },
      {
        id: 'm1-org',
        badge: 'Dominio 5',
        label: 'Organizacional (5.x • 37 controles)',
        description:
          'Políticas, roles, proveedores, inteligencia de amenazas (5.7), seguridad en la nube (5.23) y continuidad ICT (5.30).',
        highlights: 'Incluye nuevos controles 2022 orientados a gobernanza y terceros.',
      },
      {
        id: 'm1-per',
        badge: 'Dominio 6',
        label: 'Personas (6.x • 8 controles)',
        description:
          'Verificación previa al empleo, acuerdos de confidencialidad (NDA), concienciación continua y proceso disciplinario.',
        highlights: 'Evita fugas internas por error humano o ausencia de compromisos.',
      },
      {
        id: 'm1-fis',
        badge: 'Dominio 7',
        label: 'Físico (7.x • 14 controles)',
        description:
          'Perímetros físicos, acceso a centros de datos, monitoreo de seguridad física (7.4) y protección ambiental.',
        highlights: 'Asegura infraestructura local, cableado y soportes físicos.',
      },
      {
        id: 'm1-tec',
        badge: 'Dominio 8',
        label: 'Tecnológico (8.x • 34 controles)',
        description:
          'Gestión de accesos, DLP (8.12), configuración segura (8.9), enmascaramiento (8.11), monitoreo (8.16) y código seguro (8.28).',
        highlights: 'Concentra controles técnicos y 5 atributos ISO 27002:2022.',
      },
    ],
    'module-2': [
      {
        id: 'm2-gv',
        badge: 'Novedad CSF 2.0',
        label: 'GOVERN (GV) • Centro Transversal',
        description:
          'Establece estrategia, apetito de riesgo, roles, políticas y gestión de riesgos en la cadena de suministro (GV.SC).',
        highlights: 'Conecta la alta dirección con la operación técnica de ciberseguridad.',
      },
      {
        id: 'm2-id',
        badge: 'Activos y Riesgos',
        label: 'IDENTIFY (ID)',
        description:
          'Inventario de activos físicos/lógicos, evaluación de riesgos, entorno de negocio y mejora continua.',
        highlights: 'Base para saber qué activos críticos debes proteger primero.',
      },
      {
        id: 'm2-pr',
        badge: 'Salvaguardas',
        label: 'PROTECT (PR)',
        description:
          'Control de identidades y MFA, capacitación, seguridad de datos en reposo/tránsito y resiliencia.',
        highlights: 'Reduce la probabilidad e impacto de incidentes antes de que ocurran.',
      },
      {
        id: 'm2-de',
        badge: 'Monitoreo',
        label: 'DETECT (DE)',
        description:
          'Monitoreo continuo de redes/endpoints y análisis temprano de eventos anómalos mediante SIEM/SOC.',
        highlights: 'Acorta drásticamente el tiempo medio de detección (MTTD).',
      },
      {
        id: 'm2-rs',
        badge: 'Contención',
        label: 'RESPOND (RS)',
        description:
          'Gestión de incidentes, triaje, análisis forense, comunicación y mitigación activa durante un ataque.',
        highlights: 'Evita que un incidente aislado escale en impacto operacional.',
      },
      {
        id: 'm2-rc',
        badge: 'Resiliencia',
        label: 'RECOVER (RC)',
        description:
          'Ejecución verificada de planes de recuperación, restauración de respaldos inmutables y lecciones aprendidas.',
        highlights: 'Restablece operaciones críticas dentro del RTO y RPO acordados.',
      },
    ],
    'module-3': [
      {
        id: 'm3-ig1',
        badge: 'Base Obligatoria',
        label: 'IG1 — Ciberhigiene Esencial (56 salvaguardas)',
        description:
          'Línea base universal aplicable a cualquier organización: inventario de activos/software, MFA, respaldos y parches críticos.',
        highlights: 'Controles CIS 1, 2, 4, 5, 6 y 11 son prioridad inmediata.',
      },
      {
        id: 'm3-ig2',
        badge: 'Operación Madura',
        label: 'IG2 — Riesgo Moderado/Complejo (130 acum.)',
        description:
          'Organizaciones con personal TI especializado: gestión centralizada de logs, segmentación y gestión de vulnerabilidades.',
        highlights: 'Suma 74 salvaguardas técnicas y de supervisión operativa.',
      },
      {
        id: 'm3-ig3',
        badge: 'Defensa Avanzada',
        label: 'IG3 — Entornos Críticos/Regulados (153 acum.)',
        description:
          'Empresas con activos críticos o alta exposición: detección automatizada de amenazas, pentesting y respuesta 24/7.',
        highlights: 'Cobertura total de los 18 Controles Críticos CIS v8.1.',
      },
    ],
    'module-4': [
      {
        id: 'm4-iso',
        badge: 'Requisito Auditable',
        label: 'Capa 1: ISO/IEC 27001/27002 (El QUÉ)',
        description:
          'Define las cláusulas obligatorias del SGSI y los controles aplicables en la SoA que exigirá el auditor externo.',
        highlights: 'Responde qué política, evidencia y responsabilidad debe existir.',
      },
      {
        id: 'm4-nist',
        badge: 'Función de Riesgo',
        label: 'Capa 2: NIST CSF 2.0 (CUÁNDO y DÓNDE)',
        description:
          'Ubica cada iniciativa en el ciclo de vida de riesgo y mide madurez mediante Perfiles y Tiers.',
        highlights: 'Traduce el lenguaje técnico a gestión ejecutiva del riesgo.',
      },
      {
        id: 'm4-cis',
        badge: 'Control Técnico',
        label: 'Capa 3: CIS Controls v8.1 (El CÓMO)',
        description:
          'Prescribe la configuración verificable paso a paso (ej. MFA, cifrado, retención de logs y respaldos aislados).',
        highlights: 'Aporta métricas concretas para demostrar cumplimiento en ISO y NIST.',
      },
      {
        id: 'm4-map',
        badge: 'Evidencia Única',
        label: 'Flechas de Trazabilidad Cruzada',
        description:
          'Una sola implementación técnica bien documentada genera evidencia simultánea para CIS, NIST e ISO sin duplicar auditorías.',
        highlights: 'Ejemplo: Backups inmutables (CIS 11.4) = PR.DS-11/RC.RP (NIST) = Control 8.13 (ISO).',
      },
    ],
  };

  function getModuleLessonsAndPrefix(moduleId) {
    const d = window.LMS_DATA;
    if (moduleId === 'module-1') return { lessons: d.MODULE_1_DATA.aprende, prefix: 'm1', compFlag: 'completedProcesses' };
    if (moduleId === 'module-2') return { lessons: d.MODULE_2_DATA.aprende, prefix: 'm2', compFlag: 'completedProcessesMod2' };
    if (moduleId === 'module-3') return { lessons: d.MODULE_3_DATA.aprende, prefix: 'm3', compFlag: 'completedProcessesMod3' };
    return { lessons: d.MODULE_4_DATA.aprende, prefix: 'm4', compFlag: 'completedProcessesMod4' };
  }

  function computeAprendeStats(moduleId, state) {
    const cfg = getModuleLessonsAndPrefix(moduleId);
    const nodes = MODULE_DIAGRAM_NODES[moduleId] || [];
    const revNodes = (state && state.revealedDiagramNodes) || {};
    const revConcepts = (state && state.revealedConcepts) || {};
    const allConceptKeys = [];
    cfg.lessons.forEach((les) => {
      (les.keyConcepts || []).forEach((_, idx) => {
        allConceptKeys.push(`${cfg.prefix}-${les.id}-${idx}`);
      });
    });
    const diagramExplored = nodes.filter((n) => revNodes[n.id]).length;
    const conceptsExplored = allConceptKeys.filter((k) => revConcepts[k]).length;
    const exploredCount = diagramExplored + conceptsExplored;
    const totalCount = nodes.length + allConceptKeys.length;
    return {
      nodes,
      prefix: cfg.prefix,
      diagramExplored,
      exploredCount,
      totalCount,
      allExplored: totalCount > 0 && exploredCount >= totalCount,
    };
  }

  function renderInteractiveConceptExplorer(moduleId, activeLesson, state) {
    const stats = computeAprendeStats(moduleId, state);
    const revNodes = (state && state.revealedDiagramNodes) || {};
    const revConcepts = (state && state.revealedConcepts) || {};
    const lessonTouch =
      window.LMS_STORAGE && window.LMS_STORAGE.getLessonTouchablesProgress
        ? window.LMS_STORAGE.getLessonTouchablesProgress(moduleId, activeLesson.id, state)
        : { completed: 0, total: stats.nodes.length + (activeLesson.keyConcepts || []).length + 1, isComplete: false };

    window.LMS_ACTIVE_DIAGRAM_NODE = window.LMS_ACTIVE_DIAGRAM_NODE || {};
    const selectedId =
      window.LMS_ACTIVE_DIAGRAM_NODE[moduleId] || stats.nodes[0].id;
    const activeNode =
      stats.nodes.find((n) => n.id === selectedId) || stats.nodes[0];

    const isNodeDone = (id) => Boolean(revNodes[`${moduleId}:${activeLesson.id}:${id}`]);
    const diagramDoneCount = stats.nodes.filter((n) => isNodeDone(n.id)).length;
    const nCol = (id) => {
      const done = isNodeDone(id);
      const sel = selectedId === id;
      if (done) return sel ? '#059669' : '#10B981';
      return sel ? '#A63122' : '#C13B2A';
    };
    const nCls = (id) => (isNodeDone(id) ? '' : 'animate-pulse');

    let svgHtml = '';
    if (moduleId === 'module-1') {
      const boxes = [
        { id: 'm1-org', x: 35, y: 35, w: 170, h: 70, title: 'Organizacional (5.x)', sub: '37 controles' },
        { id: 'm1-per', x: 315, y: 35, w: 170, h: 70, title: 'Personas (6.x)', sub: '8 controles' },
        { id: 'm1-fis', x: 35, y: 205, w: 170, h: 70, title: 'Físico (7.x)', sub: '14 controles' },
        { id: 'm1-tec', x: 315, y: 205, w: 170, h: 70, title: 'Tecnológico (8.x)', sub: '34 controles' },
      ];
      svgHtml = `
        <svg viewBox="0 0 520 310" class="w-full max-w-[520px] h-auto">
          <line x1="260" y1="155" x2="120" y2="75" stroke="#CBD5E1" stroke-width="2.5" stroke-dasharray="5 4" />
          <line x1="260" y1="155" x2="400" y2="75" stroke="#CBD5E1" stroke-width="2.5" stroke-dasharray="5 4" />
          <line x1="260" y1="155" x2="120" y2="235" stroke="#CBD5E1" stroke-width="2.5" stroke-dasharray="5 4" />
          <line x1="260" y1="155" x2="400" y2="235" stroke="#CBD5E1" stroke-width="2.5" stroke-dasharray="5 4" />
          ${boxes
            .map(
              (b) => `
            <g data-action="touch-diagram-node" data-module-id="${moduleId}" data-lesson-id="${escapeHtml(activeLesson.id)}" data-node-id="${b.id}" class="cursor-pointer">
              <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="14" fill="${nCol(b.id)}" stroke="#FFFFFF" stroke-width="2.5" class="${nCls(b.id)}" />
              <text x="${b.x + b.w / 2}" y="${b.y + 30}" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">${b.title}</text>
              <text x="${b.x + b.w / 2}" y="${b.y + 50}" text-anchor="middle" fill="#FFFFFF" font-size="11" opacity="0.92">${isNodeDone(b.id) ? '✓ ' + b.sub : 'Tocar • ' + b.sub}</text>
            </g>`
            )
            .join('')}
          <g data-action="touch-diagram-node" data-module-id="${moduleId}" data-lesson-id="${escapeHtml(activeLesson.id)}" data-node-id="m1-phva" class="cursor-pointer">
            <circle cx="260" cy="155" r="58" fill="${nCol('m1-phva')}" stroke="#FFFFFF" stroke-width="4" class="${nCls('m1-phva')}" />
            <text x="260" y="150" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">CICLO PHVA</text>
            <text x="260" y="168" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">${isNodeDone('m1-phva') ? '✓ Cláusulas 4–10' : 'Tocar SGSI'}</text>
          </g>
        </svg>
      `;
    } else if (moduleId === 'module-2') {
      const fns = [
        { id: 'm2-id', cx: 260, cy: 52, title: 'IDENTIFY (ID)' },
        { id: 'm2-pr', cx: 425, cy: 135, title: 'PROTECT (PR)' },
        { id: 'm2-de', cx: 365, cy: 270, title: 'DETECT (DE)' },
        { id: 'm2-rs', cx: 155, cy: 270, title: 'RESPOND (RS)' },
        { id: 'm2-rc', cx: 95, cy: 135, title: 'RECOVER (RC)' },
      ];
      svgHtml = `
        <svg viewBox="0 0 520 330" class="w-full max-w-[520px] h-auto">
          ${fns
            .map(
              (f) => `<line x1="260" y1="168" x2="${f.cx}" y2="${f.cy}" stroke="#CBD5E1" stroke-width="2.5" stroke-dasharray="5 4" />`
            )
            .join('')}
          <circle cx="260" cy="168" r="115" fill="none" stroke="#E2E8F0" stroke-width="2" />
          ${fns
            .map(
              (f) => `
            <g data-action="touch-diagram-node" data-module-id="${moduleId}" data-lesson-id="${escapeHtml(activeLesson.id)}" data-node-id="${f.id}" class="cursor-pointer">
              <rect x="${f.cx - 66}" y="${f.cy - 26}" width="132" height="52" rx="26" fill="${nCol(f.id)}" stroke="#FFFFFF" stroke-width="2.5" class="${nCls(f.id)}" />
              <text x="${f.cx}" y="${f.cy - 2}" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="800">${f.title}</text>
              <text x="${f.cx}" y="${f.cy + 15}" text-anchor="middle" fill="#FFFFFF" font-size="9.5">${isNodeDone(f.id) ? '✓ Explorado' : 'Tocar función'}</text>
            </g>`
            )
            .join('')}
          <g data-action="touch-diagram-node" data-module-id="${moduleId}" data-lesson-id="${escapeHtml(activeLesson.id)}" data-node-id="m2-gv" class="cursor-pointer">
            <circle cx="260" cy="168" r="62" fill="${nCol('m2-gv')}" stroke="#FFFFFF" stroke-width="4" class="${nCls('m2-gv')}" />
            <text x="260" y="162" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="900">GOVERN (GV)</text>
            <text x="260" y="180" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">${isNodeDone('m2-gv') ? '✓ Centro CSF 2.0' : 'Tocar núcleo'}</text>
          </g>
        </svg>
      `;
    } else if (moduleId === 'module-3') {
      const tiers = [
        { id: 'm3-ig3', pts: '260,25 360,105 160,105', ty1: 72, ty2: 90, title: 'IG3 • 153', sub: 'Crítico / Avanzado' },
        { id: 'm3-ig2', pts: '152,115 368,115 415,190 105,190', ty1: 148, ty2: 168, title: 'IG2 • 130 Salvaguardas', sub: 'Madurez Operativa' },
        { id: 'm3-ig1', pts: '97,200 423,200 475,278 45,278', ty1: 234, ty2: 256, title: 'IG1 • 56 Salvaguardas Esenciales', sub: 'Base de Ciberhigiene' },
      ];
      svgHtml = `
        <svg viewBox="0 0 520 300" class="w-full max-w-[520px] h-auto">
          ${tiers
            .map(
              (t) => `
            <g data-action="touch-diagram-node" data-module-id="${moduleId}" data-lesson-id="${escapeHtml(activeLesson.id)}" data-node-id="${t.id}" class="cursor-pointer">
              <polygon points="${t.pts}" fill="${nCol(t.id)}" stroke="#FFFFFF" stroke-width="3" class="${nCls(t.id)}" />
              <text x="260" y="${t.ty1}" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">${t.title}</text>
              <text x="260" y="${t.ty2}" text-anchor="middle" fill="#FFFFFF" font-size="10.5">${isNodeDone(t.id) ? '✓ ' + t.sub : 'Tocar • ' + t.sub}</text>
            </g>`
            )
            .join('')}
        </svg>
      `;
    } else {
      const layers = [
        { id: 'm4-iso', y: 24, title: 'CAPA 1: ISO/IEC 27001/27002 (El QUÉ)', sub: 'Requisitos SGSI y Declaración SoA' },
        { id: 'm4-nist', y: 112, title: 'CAPA 2: NIST CSF 2.0 (CUÁNDO / DÓNDE)', sub: '6 Funciones del Riesgo y Madurez' },
        { id: 'm4-cis', y: 200, title: 'CAPA 3: CIS Controls v8.1 (El CÓMO)', sub: '153 Salvaguardas Técnicas Verificables' },
      ];
      svgHtml = `
        <svg viewBox="0 0 520 310" class="w-full max-w-[520px] h-auto">
          ${layers
            .map(
              (l) => `
            <g data-action="touch-diagram-node" data-module-id="${moduleId}" data-lesson-id="${escapeHtml(activeLesson.id)}" data-node-id="${l.id}" class="cursor-pointer">
              <rect x="30" y="${l.y}" width="350" height="66" rx="14" fill="${nCol(l.id)}" stroke="#FFFFFF" stroke-width="2.5" class="${nCls(l.id)}" />
              <text x="205" y="${l.y + 28}" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="900">${l.title}</text>
              <text x="205" y="${l.y + 48}" text-anchor="middle" fill="#FFFFFF" font-size="10.5">${isNodeDone(l.id) ? '✓ ' + l.sub : 'Tocar • ' + l.sub}</text>
            </g>`
            )
            .join('')}
          <g data-action="touch-diagram-node" data-module-id="${moduleId}" data-lesson-id="${escapeHtml(activeLesson.id)}" data-node-id="m4-map" class="cursor-pointer">
            <rect x="402" y="44" width="96" height="202" rx="16" fill="${nCol('m4-map')}" stroke="#FFFFFF" stroke-width="2.5" class="${nCls('m4-map')}" />
            <text x="450" y="130" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">MAPEO</text>
            <text x="450" y="148" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">CRUZADO</text>
            <text x="450" y="172" text-anchor="middle" fill="#FFFFFF" font-size="10">${isNodeDone('m4-map') ? '✓ Evidencia' : 'Tocar flecha'}</text>
          </g>
        </svg>
      `;
    }

    const cardsHtml = (activeLesson.keyConcepts || [])
      .map((c, idx) => {
        const key = `${stats.prefix}-${activeLesson.id}-${idx}`;
        const isRev = Boolean(revConcepts[key]);
        return `
          <button
            type="button"
            data-action="reveal-concept-card"
            data-module-id="${escapeHtml(moduleId)}"
            data-lesson-id="${escapeHtml(activeLesson.id)}"
            data-concept-key="${escapeHtml(key)}"
            class="text-left p-4 sm:p-5 rounded-2xl border transition-all space-y-2.5 cursor-pointer ${
              isRev
                ? 'bg-white border-emerald-300 shadow-xs'
                : 'bg-[#FAF8F6] hover:bg-[#FDF2F0] border-dashed border-[#C13B2A]/45'
            }"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FDF2F0] text-[#C13B2A] border border-[#C13B2A]/20">${escapeHtml(
                c.tag
              )}</span>
              ${
                isRev
                  ? `<span class="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700"><i data-lucide="check-circle-2" class="w-4 h-4"></i> ✓ Concepto revisado</span>`
                  : `<span class="inline-flex items-center gap-1 text-xs font-bold text-[#C13B2A]"><i data-lucide="eye" class="w-3.5 h-3.5"></i> Pendiente de lectura</span>`
              }
            </div>
            <h5 class="text-sm sm:text-base font-extrabold text-[#1E293B]">${escapeHtml(
              c.title
            )}</h5>
            ${
              isRev
                ? `<p class="text-xs sm:text-sm text-[#475569] leading-relaxed">${escapeHtml(
                    c.description
                  )}</p>`
                : `<p class="text-xs font-semibold text-[#C13B2A] flex items-center gap-1.5 pt-1"><i data-lucide="hand" class="w-3.5 h-3.5"></i> Toca para descubrir el concepto y registrar tu lectura →</p>`
            }
          </button>
        `;
      })
      .join('');

    return `
      <div class="space-y-6">
        <div class="rounded-2xl border border-[#C13B2A]/25 bg-[#FDF2F0] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="space-y-1">
            <div class="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#C13B2A]">
              <i data-lucide="sparkles" class="w-4 h-4"></i>
              <span>Completables Interactivos — ${escapeHtml(activeLesson.code || '')}</span>
            </div>
            <h4 class="text-base sm:text-lg font-extrabold text-[#1E293B]">
              Conceptos completados en esta lección: ${lessonTouch.completed} de ${lessonTouch.total}
            </h4>
            <p class="text-xs text-[#475569]">
              Toca cada nodo del diagrama vectorial (${diagramDoneCount}/${stats.nodes.length}), revela las tarjetas de conceptos y desbloquea la Conclusión Clave al final para completar esta lección automáticamente.
            </p>
          </div>
          <span class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-extrabold border shrink-0 ${
            lessonTouch.isComplete
              ? 'bg-emerald-600 text-white border-emerald-600'
              : 'bg-white text-[#C13B2A] border-[#C13B2A]/30'
          }">
            <i data-lucide="check-circle-2" class="w-4 h-4"></i>
            <span>${
              lessonTouch.isComplete
                ? '✓ Todos los conceptos completados'
                : `${lessonTouch.completed} / ${lessonTouch.total} completados`
            }</span>
          </span>
        </div>

        <div class="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-sm space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <i data-lucide="layers" class="w-5 h-5 text-[#C13B2A]"></i>
              <h4 class="text-base font-extrabold text-[#1E293B]">Diagrama Vectorial Interactivo del Módulo</h4>
            </div>
            <span class="text-xs font-bold text-[#64748B]">Nodos tocados: ${diagramDoneCount} / ${stats.nodes.length}</span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div class="lg:col-span-7 rounded-2xl bg-[#FAF8F6] border border-slate-200 p-4 flex items-center justify-center">
              ${svgHtml}
            </div>
            <div class="lg:col-span-5 rounded-2xl border border-slate-200 bg-[#FAF8F6] p-5 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FDF2F0] text-[#C13B2A] border border-[#C13B2A]/25">${escapeHtml(
                  activeNode.badge
                )}</span>
                <span class="text-xs font-bold ${
                  isNodeDone(activeNode.id) ? 'text-emerald-700' : 'text-[#C13B2A]'
                }">${isNodeDone(activeNode.id) ? '✓ Explorado' : 'Toca en el gráfico'}</span>
              </div>
              <h5 class="text-base font-extrabold text-[#1E293B]">${escapeHtml(
                activeNode.label
              )}</h5>
              <p class="text-xs sm:text-sm text-[#475569] leading-relaxed">${escapeHtml(
                activeNode.description
              )}</p>
              <div class="p-3 rounded-xl bg-white border border-slate-200 text-xs text-[#1E293B]">
                ${escapeHtml(activeNode.highlights)}
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-sm sm:text-base font-extrabold text-[#1E293B] flex items-center gap-2">
              <i data-lucide="eye" class="w-4 h-4 text-[#C13B2A]"></i>
              <span>Tarjetas de Conceptos Clave (${escapeHtml(
                activeLesson.code
              )}) — Toca para descubrir el concepto</span>
            </h4>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${cardsHtml}</div>
        </div>
      </div>
    `;
  }

  function renderExamSecurityWrapper(examKey, examTitle, submitted, state, innerHtml) {
    const examAttemptsUsed =
      (state.attemptsUsed && state.attemptsUsed[examKey]) || 0;
    const isFinalExam = examKey === 'final-exam';
    const totalViolations = Number(state.violationCount || 0);
    const annulledCount = isFinalExam
      ? Math.max(examAttemptsUsed, totalViolations)
      : examAttemptsUsed;
    const currentAttemptNum = Math.min(3, annulledCount + 1);
    const isFs = Boolean(document.fullscreenElement);
    const isExamRunning = Boolean(state && state.activeExamId === examKey);
    const shouldRenderQuestions = Boolean(submitted || (isExamRunning && isFs));

    if (!submitted && !shouldRenderQuestions) {
      return `
        <div id="locked-exam-gate" data-exam-key="${escapeHtml(examKey)}" class="no-print max-w-3xl mx-auto my-4 rounded-3xl bg-white border-2 border-slate-200 shadow-lg p-6 sm:p-8 space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div class="flex items-start gap-3.5">
              <div class="w-12 h-12 rounded-2xl bg-[#FDF2F0] border border-[#C13B2A]/20 text-[#C13B2A] flex items-center justify-center shrink-0">
                <i data-lucide="lock" class="w-6 h-6"></i>
              </div>
              <div class="space-y-1">
                <span class="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#C13B2A]">
                  Control de Integridad Académica • ${escapeHtml(examTitle)}
                </span>
                <h3 class="text-lg sm:text-xl font-black text-[#1E293B]">
                  🔒 Evaluación Protegida — Modo Pantalla Completa Obligatorio
                </h3>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <span class="px-3 py-1 rounded-full text-xs font-extrabold bg-[#FAF8F6] text-[#1E293B] border border-slate-200">
                Intento ${currentAttemptNum} de 3
              </span>
              ${
                annulledCount > 0
                  ? `<span class="px-3 py-1 rounded-full text-xs font-extrabold bg-rose-100 text-rose-800 border border-rose-300">
                      ${annulledCount} ${annulledCount === 1 ? 'anulado (0%)' : 'anulaciones (0%)'}
                    </span>`
                  : ''
              }
            </div>
          </div>

          <div class="rounded-2xl bg-[#FAF8F6] border border-slate-200 p-4 sm:p-5 space-y-3">
            <div class="text-xs font-extrabold uppercase tracking-wider text-[#475569]">
              Reglas de Tolerancia Cero antes de desbloquear las preguntas:
            </div>
            <ul class="space-y-2.5 text-xs sm:text-sm text-[#334155]">
              <li class="flex items-start gap-2.5">
                <i data-lucide="maximize-2" class="w-4 h-4 text-[#C13B2A] shrink-0 mt-0.5"></i>
                <span>Las preguntas y alternativas permanecerán <strong>ocultas y bloqueadas</strong> hasta activar el modo pantalla completa en tu navegador.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <i data-lucide="shield-alert" class="w-4 h-4 text-rose-600 shrink-0 mt-0.5"></i>
                <span><strong>Tolerancia Cero (1 salida = Intento Anulado):</strong> Salir de pantalla completa (<code class="px-1 py-0.5 bg-white rounded border text-[11px]">Esc</code>), cambiar de pestaña, perder el foco de ventana o recargar la página (<code class="px-1 py-0.5 bg-white rounded border text-[11px]">F5</code>) anulará de inmediato el intento con calificación <strong>0%</strong>.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <i data-lucide="ban" class="w-4 h-4 text-rose-600 shrink-0 mt-0.5"></i>
                <span>Acumular <strong>3 intentos anulados</strong> bloqueará e invalidará definitivamente tu progreso en el curso.</span>
              </li>
            </ul>
          </div>

          ${
            annulledCount > 0
              ? `<div class="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-sm text-rose-900 flex items-center gap-2.5">
                  <i data-lucide="alert-triangle" class="w-4 h-4 text-rose-600 shrink-0"></i>
                  <span>Atención: Ya registras <strong>${annulledCount} de 3</strong> infracciones anuladas. Te quedan <strong>${Math.max(0, 3 - annulledCount)}</strong> intentos antes de la invalidación del curso.</span>
                </div>`
              : ''
          }

          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <span class="text-xs text-[#64748B]">
              Al finalizar y enviar tus respuestas normalmente, saldrás de pantalla completa sin penalización.
            </span>
            <button
              type="button"
              data-action="activate-exam-fullscreen"
              data-exam-key="${escapeHtml(examKey)}"
              class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C13B2A] hover:bg-[#A63122] text-white text-sm font-extrabold shadow-md cursor-pointer shrink-0"
            >
              <i data-lucide="maximize-2" class="w-4 h-4 text-white"></i>
              <span>Activar Pantalla Completa y Desbloquear Preguntas</span>
            </button>
          </div>
        </div>
      `;
    }

    const banner = !submitted
      ? `
      <div class="no-print rounded-2xl border-2 border-emerald-500/40 bg-emerald-50/90 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div class="flex items-start sm:items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
            <i data-lucide="shield-check" class="w-5 h-5 text-white"></i>
          </div>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs sm:text-sm font-black text-emerald-950">
                🔒 Modo Evaluación Protegido Activo — Pantalla Completa Verificada
              </span>
              <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-emerald-900 border border-emerald-300">
                Intento ${currentAttemptNum} de 3
              </span>
            </div>
            <p class="text-xs text-emerald-900/90 mt-0.5">
              Tolerancia Cero activa (${escapeHtml(examTitle)}): salir de pantalla completa, cambiar de pestaña o recargar anulará este intento con 0%.
            </p>
          </div>
        </div>
      </div>`
      : '';

    return `<div class="space-y-4">${banner}${innerHtml}</div>`;
  }

  function renderExamWarningModal(notice) {
    if (!notice) return '';
    return `
      <div id="exam-annulled-modal" class="max-w-lg w-full rounded-3xl bg-white border-4 border-rose-600 p-6 sm:p-8 text-center space-y-5 shadow-2xl">
        <div class="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
          <i data-lucide="shield-alert" class="w-9 h-9"></i>
        </div>
        <div class="space-y-2">
          <div class="flex flex-wrap items-center justify-center gap-2">
            <span class="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-rose-100 text-rose-700 border border-rose-300">
              Infracción ${notice.attemptNumber || 1} de 3
            </span>
            <span class="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-900 text-white">
              Calificación de intento: 0%
            </span>
          </div>
          <h3 class="text-xl font-black text-[#1E293B]">
            🚫 Evaluación Anulada por Abandono de Pantalla
          </h3>
          <p class="text-xs font-semibold text-rose-700">
            ${escapeHtml(notice.examTitle || '')} • ${escapeHtml(notice.reason || 'Abandono de pantalla completa / pérdida de foco')}
          </p>
          <p class="text-sm text-[#475569] leading-relaxed">
            Se limpiaron todas las respuestas marcadas en este intento y se registró <strong>0%</strong>.
            <strong class="text-rose-700">Intentos restantes: ${notice.remainingAttempts} de 3</strong> antes de la invalidación definitiva del curso.
          </p>
        </div>
        <button
          type="button"
          data-action="acknowledge-annulment"
          class="w-full py-3.5 px-6 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-sm font-extrabold shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
          <span>Entendido, volver a intentar</span>
        </button>
      </div>
    `;
  }

  function renderCourseInvalidatedScreen(state) {
    const logs = Array.isArray(state.examSecurityLogs) ? state.examSecurityLogs : [];
    return `
      <div id="course-invalidated-screen" class="min-h-[70vh] flex flex-col justify-between py-6 space-y-6">
        <div class="max-w-3xl mx-auto w-full rounded-3xl bg-white border-4 border-rose-600 shadow-2xl p-6 sm:p-10 space-y-6 text-center">
          <div class="w-20 h-20 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto border-2 border-rose-300">
            <i data-lucide="ban" class="w-10 h-10"></i>
          </div>
          <div class="space-y-2">
            <span class="inline-block text-xs font-black uppercase tracking-widest px-3.5 py-1 rounded-full bg-rose-600 text-white">
              Acceso Académico Bloqueado • ${Number(state.violationCount || 3)} / 3 Infracciones
            </span>
            <h1 class="text-2xl sm:text-3xl font-black text-[#1E293B]">
              ⛔ Curso Invalidado por Infracción de Integridad Académica
            </h1>
            <p class="text-sm text-[#475569] max-w-2xl mx-auto leading-relaxed">
              Se alcanzó el límite máximo de <strong>3 intentos anulados</strong> por abandonar el modo pantalla completa, cambiar de pestaña o recargar durante evaluaciones protegidas. Todo el contenido del Aula Virtual, Ruta de Aprendizaje y Certificación ha quedado suspendido para este ID (<strong class="font-mono text-[#1E293B]">${escapeHtml(state.accessId || '')}</strong>).
            </p>
          </div>

          <div class="text-left rounded-2xl bg-[#FAF8F6] border border-slate-200 p-4 sm:p-5 space-y-3">
            <div class="text-xs font-extrabold uppercase tracking-wider text-[#475569] flex items-center justify-between">
              <span>Historial Oficial de Infracciones Registradas</span>
              <span class="text-rose-700">${logs.length} evento(s)</span>
            </div>
            <div class="space-y-2 max-h-60 overflow-y-auto">
              ${
                logs.length > 0
                  ? logs
                      .map(
                        (log) => `
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs p-3 rounded-xl bg-white border border-rose-200/80">
                    <div>
                      <div class="font-bold text-[#1E293B]">${escapeHtml(log.examTitle || log.examKey)} — Intento ${log.strikeNumber || 1} (0%)</div>
                      <div class="text-[#64748B] mt-0.5">${escapeHtml(log.reason || 'Abandono de pantalla protegida')}</div>
                    </div>
                    <span class="font-mono text-[11px] text-rose-700 shrink-0">${escapeHtml(new Date(log.timestamp).toLocaleString())}</span>
                  </div>`
                      )
                      .join('')
                  : '<div class="text-xs text-[#64748B]">Registro de violaciones persistido en sesión.</div>'
              }
            </div>
          </div>
        </div>

        <div class="flex justify-end px-2">
          <button
            type="button"
            data-action="instructor-reset-attempts"
            class="text-xs text-slate-400 hover:text-slate-600 underline cursor-pointer"
          >
            Restablecer intentos (Modo Prueba Instructor)
          </button>
        </div>
      </div>
    `;
  }

  function renderGlobalProgressBar(state, metrics) {
    const locked = isExamActive(state);
    const m1 = metrics.completedProcessesCount || 0;
    const m2 = metrics.completedProcessesMod2Count || 0;
    const m3 = metrics.completedProcessesMod3Count || 0;
    const m4 = metrics.completedProcessesMod4Count || 0;
    const fin = (state.finalExamCompleted ? 1 : 0) + (state.closureCompleted ? 1 : 0);
    const fmt = (s) => (s !== null ? `Nota Comprueba: ${s}%` : 'Comprueba pendiente');

    const segs = [
      {
        label: 'Bienvenida',
        pct: state.sectionZeroCompleted ? 100 : 0,
        done: Boolean(state.sectionZeroCompleted),
        icon: 'compass',
        viewAttr: 'data-action="select-section-0"',
        tip: state.sectionZeroCompleted
          ? 'Bienvenida y Diagnóstico: 1/1 completado'
          : 'Bienvenida y Diagnóstico: 0/1 pendiente',
      },
      {
        label: 'Módulo 1: ISO 27001/27002',
        pct: Math.round((m1 / 8) * 100),
        done: m1 === 8,
        icon: 'book-open',
        viewAttr: 'data-action="select-process" data-process-id="inicia"',
        tip: `Módulo 1: ${m1}/8 procesos completados - ${fmt(state.quizScore)}`,
      },
      {
        label: 'Módulo 2: NIST CSF 2.0',
        pct: Math.round((m2 / 8) * 100),
        done: m2 === 8,
        icon: 'shield',
        viewAttr: 'data-action="select-mod2-process" data-process-id="inicia"',
        tip: `Módulo 2: ${m2}/8 procesos completados - ${fmt(state.mod2QuizScore)}`,
      },
      {
        label: 'Módulo 3: CIS v8.1',
        pct: Math.round((m3 / 8) * 100),
        done: m3 === 8,
        icon: 'cpu',
        viewAttr: 'data-action="select-mod3-process" data-process-id="inicia"',
        tip: `Módulo 3: ${m3}/8 procesos completados - ${fmt(state.mod3QuizScore)}`,
      },
      {
        label: 'Módulo 4: Integración',
        pct: Math.round((m4 / 8) * 100),
        done: m4 === 8,
        icon: 'layers',
        viewAttr: 'data-action="select-mod4-process" data-process-id="inicia"',
        tip: `Módulo 4: ${m4}/8 procesos completados - ${fmt(state.mod4QuizScore)}`,
      },
      {
        label: 'Evaluación Final',
        pct: Math.round((fin / 2) * 100),
        done: Boolean(state.finalExamCompleted && state.closureCompleted),
        icon: 'award',
        viewAttr: 'data-action="select-final-exam"',
        tip: `Evaluación Final: ${
          state.finalExamScore !== null ? `Nota ${state.finalExamScore}%` : 'Sin rendir'
        } • Cierre: ${state.closureCompleted ? 'Completado' : 'Pendiente'}`,
      },
    ];

    const segsHtml = segs
      .map((s) => {
        const inProg = !s.done && s.pct > 0;
        return `
          <div class="relative group">
            <button
              type="button"
              ${locked ? 'disabled' : s.viewAttr}
              class="w-full text-left p-2.5 rounded-xl border transition-all ${
                s.done
                  ? 'bg-emerald-50/70 border-emerald-300 hover:border-emerald-500'
                  : inProg
                  ? 'bg-[#FDF2F0] border-[#C13B2A]/40 hover:border-[#C13B2A]'
                  : 'bg-[#FAF8F6] border-slate-200/90 hover:border-slate-300'
              } ${locked ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}"
            >
              <div class="flex items-center justify-between gap-1.5 mb-1.5">
                <div class="flex items-center gap-1.5 min-w-0">
                  <span class="w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    s.done
                      ? 'bg-[#10B981] text-white'
                      : inProg
                      ? 'bg-[#C13B2A] text-white'
                      : 'bg-slate-200 text-slate-600'
                  }">
                    <i data-lucide="${s.done ? 'check' : s.icon}" class="w-3 h-3"></i>
                  </span>
                  <span class="text-[11px] font-extrabold text-[#1E293B] truncate">${escapeHtml(
                    s.label
                  )}</span>
                </div>
                <span class="text-[10px] font-black shrink-0 ${
                  s.done ? 'text-emerald-700' : inProg ? 'text-[#C13B2A]' : 'text-[#64748B]'
                }">${s.pct}%</span>
              </div>
              <div class="w-full h-1.5 rounded-full bg-slate-200/90 overflow-hidden">
                <div class="h-full rounded-full transition-all duration-500 ${
                  s.done ? 'bg-[#10B981]' : 'bg-[#C13B2A]'
                }" style="width: ${s.pct}%"></div>
              </div>
            </button>
            <div class="hidden group-hover:block absolute left-1/2 -translate-x-1/2 top-full mt-2 z-50 w-64 p-2.5 rounded-xl bg-[#1E293B] text-white text-[11px] font-medium shadow-xl pointer-events-none">
              <div class="font-bold text-amber-300 mb-0.5">${escapeHtml(s.label)}</div>
              <div>${escapeHtml(s.tip)}</div>
              <div class="text-[10px] text-slate-300 mt-1">${
                locked
                  ? '🔒 Bloqueado mientras dura la evaluación'
                  : 'Haz clic para ir a esta etapa →'
              }</div>
            </div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="bg-white border-b border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <span class="text-xs font-extrabold uppercase tracking-wider text-[#64748B]">
                Progreso de Ruta Académica
              </span>
              <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF8F6] border border-slate-200 text-[#475569]">
                ${metrics.completedUnits} de ${metrics.totalTrackableUnits} actividades
              </span>
            </div>
            <span class="text-base sm:text-lg font-black text-[#1E293B]">
              Progreso Total: <span class="${
                metrics.progressPercentage === 100 ? 'text-emerald-600' : 'text-[#C13B2A]'
              }">${metrics.progressPercentage}%</span>
            </span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 relative">
            ${segsHtml}
          </div>
        </div>
      </div>
    `;
  }

  function renderRutaView(state, metrics) {
    const data = window.LMS_DATA;
    const exam = data.FINAL_EXAM_DATA;
    const scores = [
      state.quizScore,
      state.mod2QuizScore,
      state.mod3QuizScore,
      state.mod4QuizScore,
    ].filter((s) => s !== null && s !== undefined);
    const avgFormative =
      scores.length > 0
        ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
        : null;
    const certReady =
      (state.finalExamScore !== null && state.finalExamScore >= 70) ||
      (metrics.progressPercentage === 100 &&
        (state.quizScore === null || state.quizScore >= 70));

    window.LMS_RUTA_EXPANDED_STAGE =
      window.LMS_RUTA_EXPANDED_STAGE !== undefined
        ? window.LMS_RUTA_EXPANDED_STAGE
        : 2;
    const expStage = window.LMS_RUTA_EXPANDED_STAGE;

    const buildProcs = (metas, doneMap, selAction) => {
      let sawPending = false;
      return metas.map((p) => {
        const done = Boolean(doneMap[p.id]);
        let status = 'pending';
        if (done) status = 'completed';
        else if (!sawPending) {
          status = 'in_progress';
          sawPending = true;
        }
        return {
          title: `${p.number}. ${p.title}`,
          duration: p.duration,
          status: status,
          attr: `data-action="${selAction}" data-process-id="${p.id}"`,
        };
      });
    };

    const stages = [
      {
        num: 1,
        title: 'Sección 0: Bienvenida, Orientación y Diagnóstico',
        subtitle: 'Inducción a la plataforma y Test Diagnóstico inicial',
        done: state.sectionZeroCompleted ? 1 : 0,
        total: 1,
        score: null,
        items: [
          {
            title: 'Orientación y Test Diagnóstico',
            duration: '0.5 Hrs',
            status: state.sectionZeroCompleted ? 'completed' : 'in_progress',
            attr: 'data-action="select-section-0"',
          },
        ],
      },
      {
        num: 2,
        title: 'Módulo 1: SGSI ISO/IEC 27001:2022 y 27002:2022',
        subtitle: 'Ciclo PHVA, Cláusulas 4–10, 93 Controles y Declaración SoA',
        done: metrics.completedProcessesCount || 0,
        total: 8,
        score: state.quizScore,
        items: buildProcs(data.MODULE_1_DATA.processesMeta, state.completedProcesses, 'select-process'),
      },
      {
        num: 3,
        title: 'Módulo 2: Gestión y Respuesta a Riesgos con NIST CSF 2.0',
        subtitle: 'Función GOVERN, 6 Funciones Core, Perfiles y Tiers 1–4',
        done: metrics.completedProcessesMod2Count || 0,
        total: 8,
        score: state.mod2QuizScore,
        items: buildProcs(data.MODULE_2_DATA.processesMeta, state.completedProcessesMod2, 'select-mod2-process'),
      },
      {
        num: 4,
        title: 'Módulo 3: Ciberdefensa Práctica con CIS Controls v8.1',
        subtitle: '18 Controles Críticos, 153 Salvaguardas y Grupos IG1–IG3',
        done: metrics.completedProcessesMod3Count || 0,
        total: 8,
        score: state.mod3QuizScore,
        items: buildProcs(data.MODULE_3_DATA.processesMeta, state.completedProcessesMod3, 'select-mod3-process'),
      },
      {
        num: 5,
        title: 'Módulo 4: Integración y Mapeo Cruzado (ISO ↔ NIST ↔ CIS)',
        subtitle: 'Jerarquía Requisito-Función-Control y Matriz Maestra de Brechas',
        done: metrics.completedProcessesMod4Count || 0,
        total: 8,
        score: state.mod4QuizScore,
        items: buildProcs(data.MODULE_4_DATA.processesMeta, state.completedProcessesMod4, 'select-mod4-process'),
      },
      {
        num: 6,
        title: 'Evaluación Final, Encuesta y Certificado Digital',
        subtitle: 'Examen sumativo de 20 preguntas (≥ 70%) y emisión de diploma',
        done: (state.finalExamCompleted ? 1 : 0) + (state.closureCompleted ? 1 : 0),
        total: 2,
        score: state.finalExamScore,
        items: [
          {
            title: 'Evaluación Final Certificable (20 Preguntas)',
            duration: '2.0 Hrs',
            status: state.finalExamCompleted ? 'completed' : 'pending',
            attr: 'data-action="select-final-exam"',
          },
          {
            title: 'Cierre, Encuesta y Generador de Certificado Digital',
            duration: '1.5 Hrs',
            status: state.closureCompleted ? 'completed' : 'pending',
            attr: 'data-action="select-closure"',
          },
        ],
      },
    ];

    const timelineHtml = stages
      .map((st) => {
        const pct = Math.round((st.done / st.total) * 100);
        const complete = st.done === st.total;
        const isExp = expStage === st.num;
        return `
          <div class="relative flex items-start gap-4">
            <div class="relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 mt-4 border-2 ${
              complete
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : pct > 0
                ? 'bg-[#C13B2A] border-[#C13B2A] text-white'
                : 'bg-white border-slate-300 text-[#1E293B]'
            }">${complete ? '✓' : st.num}</div>
            <div class="flex-1 bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
              <button
                type="button"
                data-action="toggle-ruta-stage"
                data-stage-num="${st.num}"
                class="w-full text-left p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAF8F6]/70 cursor-pointer"
              >
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <h3 class="text-sm sm:text-base font-extrabold text-[#1E293B]">${escapeHtml(
                      st.title
                    )}</h3>
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FDF2F0] text-[#C13B2A] border border-[#C13B2A]/20">${st.done}/${st.total} (${pct}%)</span>
                    ${
                      st.score !== null && st.score !== undefined
                        ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Nota: ${st.score}%</span>`
                        : ''
                    }
                  </div>
                  <p class="text-xs text-[#64748B] mt-1">${escapeHtml(st.subtitle)}</p>
                </div>
                <i data-lucide="${isExp ? 'chevron-down' : 'chevron-right'}" class="w-5 h-5 text-[#64748B] shrink-0"></i>
              </button>
              ${
                isExp
                  ? `<div class="border-t border-slate-100 bg-[#FAF8F6] p-4 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      ${st.items
                        .map(
                          (it) => `
                        <div class="p-3.5 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between gap-3">
                          <div class="min-w-0 space-y-1">
                            <div class="flex items-center gap-2">
                              <i data-lucide="${
                                it.status === 'completed'
                                  ? 'check-circle-2'
                                  : it.status === 'in_progress'
                                  ? 'play-circle'
                                  : 'circle'
                              }" class="w-4 h-4 shrink-0 ${
                            it.status === 'completed'
                              ? 'text-emerald-600'
                              : it.status === 'in_progress'
                              ? 'text-[#C13B2A]'
                              : 'text-slate-300'
                          }"></i>
                              <span class="text-xs font-extrabold text-[#1E293B] truncate">${escapeHtml(
                                it.title
                              )}</span>
                            </div>
                            <div class="flex items-center gap-2 pl-6">
                              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                it.status === 'completed'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : it.status === 'in_progress'
                                  ? 'bg-[#FDF2F0] text-[#C13B2A]'
                                  : 'bg-slate-100 text-[#64748B]'
                              }">${
                            it.status === 'completed'
                              ? '✓ Completado'
                              : it.status === 'in_progress'
                              ? '● En progreso'
                              : '○ Pendiente'
                          }</span>
                              <span class="text-[10px] text-[#64748B]">${escapeHtml(
                                it.duration
                              )}</span>
                            </div>
                          </div>
                          <button type="button" ${it.attr} class="px-3 py-1.5 rounded-full bg-[#FDF2F0] hover:bg-[#C13B2A] text-[#C13B2A] hover:text-white text-[11px] font-bold transition-colors shrink-0 cursor-pointer">
                            Ir a este proceso →
                          </button>
                        </div>`
                        )
                        .join('')}
                    </div>`
                  : ''
              }
            </div>
          </div>
        `;
      })
      .join('');

    const quizRows = [
      { label: 'Módulo 1 — Comprueba (ISO/IEC 27001/27002)', score: state.quizScore, sub: state.quizSubmitted, key: 'mod1-comprueba', attr: 'data-action="select-process" data-process-id="comprueba"' },
      { label: 'Módulo 2 — Comprueba (NIST CSF 2.0)', score: state.mod2QuizScore, sub: state.mod2QuizSubmitted, key: 'mod2-comprueba', attr: 'data-action="select-mod2-process" data-process-id="comprueba"' },
      { label: 'Módulo 3 — Comprueba (CIS Controls v8.1)', score: state.mod3QuizScore, sub: state.mod3QuizSubmitted, key: 'mod3-comprueba', attr: 'data-action="select-mod3-process" data-process-id="comprueba"' },
      { label: 'Módulo 4 — Comprueba (Integración y Mapeo)', score: state.mod4QuizScore, sub: state.mod4QuizSubmitted, key: 'mod4-comprueba', attr: 'data-action="select-mod4-process" data-process-id="comprueba"' },
    ];

    const blocks = [
      { category: 'Recordar/Comprender (30%)', weight: 30 },
      { category: 'Interpretar Matrices (40%)', weight: 40 },
      { category: 'Resolver Casos (30%)', weight: 30 },
    ].map((b) => {
      const qs = exam.questions.filter((q) => q.category === b.category);
      const corr = qs.filter((q) => state.finalExamAnswers[q.id] === q.correctIndex).length;
      const pct = qs.length > 0 ? Math.round((corr / qs.length) * 100) : 0;
      const wPts = qs.length > 0 ? Math.round((corr / qs.length) * b.weight) : 0;
      return { ...b, total: qs.length, corr, pct, wPts };
    });

    const secLogs = Array.isArray(state.examSecurityLogs) ? state.examSecurityLogs : [];

    return `
      <div class="space-y-8 pb-16">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div class="space-y-1.5">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF2F0] text-[#C13B2A] border border-[#C13B2A]/20 text-xs font-extrabold uppercase tracking-wider">
              Historial Académico • ${escapeHtml(state.accessId || 'G4-CIBER-2026')}
            </span>
            <h1 class="text-2xl sm:text-3xl font-black text-[#1E293B] tracking-tight">
              Ruta de Aprendizaje y Calificaciones
            </h1>
            <p class="text-sm text-[#64748B]">
              Consulta tu progreso detallado por módulo, los 8 procesos pedagógicos y tu boletín oficial de notas.
            </p>
          </div>
          <button type="button" data-action="select-closure" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C13B2A] hover:bg-[#A63122] text-white text-xs sm:text-sm font-bold shadow-sm self-start md:self-auto cursor-pointer">
            <i data-lucide="award" class="w-4 h-4"></i>
            <span>Ir a Certificado y Cierre</span>
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-1.5">
            <div class="flex items-center justify-between text-xs font-bold text-[#64748B]"><span>Avance Global</span><i data-lucide="trending-up" class="w-4 h-4 text-[#C13B2A]"></i></div>
            <div class="text-2xl font-black text-[#1E293B]">${metrics.progressPercentage}%</div>
            <div class="text-xs text-[#64748B]">${metrics.completedUnits} de ${metrics.totalTrackableUnits} actividades logradas</div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-1.5">
            <div class="flex items-center justify-between text-xs font-bold text-[#64748B]"><span>Promedio Formativo (Mód. 1–4)</span><i data-lucide="clipboard-check" class="w-4 h-4 text-[#C13B2A]"></i></div>
            <div class="text-2xl font-black text-[#1E293B]">${avgFormative !== null ? avgFormative + '%' : '—'}</div>
            <div class="text-xs text-[#64748B]">${scores.length} de 4 cuestionarios rendidos</div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-1.5">
            <div class="flex items-center justify-between text-xs font-bold text-[#64748B]"><span>Evaluación Final (Mín. 70%)</span><i data-lucide="book-open" class="w-4 h-4 text-[#C13B2A]"></i></div>
            <div class="text-2xl font-black ${state.finalExamScore !== null && state.finalExamScore >= 70 ? 'text-emerald-600' : 'text-[#1E293B]'}">${state.finalExamScore !== null ? state.finalExamScore + '%' : 'Pendiente'}</div>
            <div class="text-xs text-[#64748B]">${state.examTerminatedByViolation && state.examTerminatedByViolation['final-exam'] ? 'Finalizado por salida de ventana' : '20 preguntas ponderadas'}</div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-1.5">
            <div class="flex items-center justify-between text-xs font-bold text-[#64748B]"><span>Estado del Certificado</span><i data-lucide="award" class="w-4 h-4 ${certReady ? 'text-emerald-600' : 'text-amber-600'}"></i></div>
            <div class="text-lg font-black ${certReady ? 'text-emerald-700' : 'text-amber-700'}">${certReady ? 'Listo para descargar' : 'Bloqueado'}</div>
            <div class="text-xs text-[#64748B]">${certReady ? 'Cumples los requisitos académicos' : 'Aprueba Evaluación Final (≥ 70%)'}</div>
          </div>
        </div>

        <div class="space-y-4">
          <div>
            <h2 class="text-xl font-extrabold text-[#1E293B]">Mapa Visual de la Ruta Completa (6 Etapas • 8 Procesos por Módulo)</h2>
            <p class="text-xs sm:text-sm text-[#64748B]">Despliega cualquier módulo para inspeccionar el estado de sus 8 procesos y entrar directo.</p>
          </div>
          <div class="relative pl-4 sm:pl-6 space-y-4">
            <div class="hidden sm:block absolute left-[39px] top-6 bottom-6 border-l-2 border-dashed border-slate-300 pointer-events-none"></div>
            ${timelineHtml}
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div class="p-5 sm:p-6 border-b border-slate-100">
            <h2 class="text-lg sm:text-xl font-extrabold text-[#1E293B]">Boletín Oficial de Calificaciones y Ponderación</h2>
            <p class="text-xs sm:text-sm text-[#64748B] mt-0.5">Cuestionarios formativos de los Módulos 1–4 y desglose de los 3 bloques ponderados de la Evaluación Final (30% / 40% / 30%).</p>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr class="bg-[#FAF8F6] text-[#475569] border-b border-slate-200 text-xs uppercase">
                  <th class="px-5 py-3.5 font-extrabold">Evaluación / Bloque</th>
                  <th class="px-4 py-3.5 font-extrabold">Estado</th>
                  <th class="px-4 py-3.5 font-extrabold">Calificación</th>
                  <th class="px-4 py-3.5 font-extrabold">Integridad</th>
                  <th class="px-5 py-3.5 font-extrabold text-right">Acción</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${quizRows
                  .map((r) => {
                    const viol = Boolean(state.examTerminatedByViolation && state.examTerminatedByViolation[r.key]);
                    const strikes = (state.examStrikeCounts && state.examStrikeCounts[r.key]) || 0;
                    const passed = r.score !== null && r.score >= 70;
                    return `
                      <tr class="hover:bg-[#FAF8F6]/60">
                        <td class="px-5 py-3.5 font-bold text-[#1E293B]">${escapeHtml(r.label)}</td>
                        <td class="px-4 py-3.5">${
                          r.sub
                            ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${passed ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">${passed ? 'Aprobado (≥ 70%)' : 'Rendido (< 70%)'}</span>`
                            : '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-[#64748B]">Pendiente</span>'
                        }</td>
                        <td class="px-4 py-3.5 font-black text-[#1E293B]">${r.score !== null && r.score !== undefined ? r.score + '%' : '—'}</td>
                        <td class="px-4 py-3.5">${
                          viol
                            ? '<span class="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Límite de anulaciones (3/3)</span>'
                            : `<span class="text-xs text-[#64748B]">Anulaciones: ${strikes}/3</span>`
                        }</td>
                        <td class="px-5 py-3.5 text-right"><button type="button" ${r.attr} class="text-xs font-bold text-[#C13B2A] hover:underline cursor-pointer">${r.sub ? 'Revisar →' : 'Rendir →'}</button></td>
                      </tr>
                    `;
                  })
                  .join('')}
                <tr class="bg-[#FDF2F0]/50 font-semibold">
                  <td class="px-5 py-3.5 font-black text-[#1E293B]">Evaluación Final Certificable (20 Preguntas • Mínimo 70%)</td>
                  <td class="px-4 py-3.5">${
                    state.finalExamSubmitted
                      ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${state.finalExamScore >= 70 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${state.finalExamScore >= 70 ? 'Aprobado' : 'Desaprobado'}</span>`
                      : '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white text-[#64748B] border border-slate-200">Pendiente</span>'
                  }</td>
                  <td class="px-4 py-3.5 font-black text-[#C13B2A]">${state.finalExamScore !== null ? state.finalExamScore + '%' : '—'}</td>
                  <td class="px-4 py-3.5">${
                    state.examTerminatedByViolation && state.examTerminatedByViolation['final-exam']
                      ? '<span class="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Límite de anulaciones (3/3)</span>'
                      : `<span class="text-xs text-[#64748B]">Anulaciones: ${(state.examStrikeCounts && state.examStrikeCounts['final-exam']) || 0}/3</span>`
                  }</td>
                  <td class="px-5 py-3.5 text-right"><button type="button" data-action="select-final-exam" class="text-xs font-extrabold text-[#C13B2A] hover:underline cursor-pointer">${state.finalExamSubmitted ? 'Ver resultado →' : 'Ir al examen →'}</button></td>
                </tr>
                ${blocks
                  .map(
                    (b) => `
                  <tr class="bg-[#FAF8F6]/40 text-xs">
                    <td class="pl-10 pr-5 py-2.5 text-[#475569] font-semibold">↳ Bloque Ponderado: ${escapeHtml(b.category)}</td>
                    <td class="px-4 py-2.5 text-[#64748B]">${state.finalExamSubmitted ? `${b.corr}/${b.total} aciertos` : `${b.total} preguntas`}</td>
                    <td class="px-4 py-2.5 font-bold text-[#1E293B]">${state.finalExamSubmitted ? `${b.pct}% (+${b.wPts}/${b.weight} pts)` : '—'}</td>
                    <td class="px-4 py-2.5 text-[#64748B]">Peso: ${b.weight}%</td>
                    <td class="px-5 py-2.5"></td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>

        ${
          secLogs.length > 0
            ? `<div class="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3">
                <div class="text-sm font-extrabold text-[#1E293B]">Registro de Alertas de Integridad Académica</div>
                <div class="space-y-2 max-h-48 overflow-y-auto">
                  ${secLogs
                    .map(
                      (log) => `
                    <div class="flex flex-wrap items-center justify-between gap-2 text-xs p-2.5 rounded-xl bg-[#FAF8F6] border border-slate-200">
                      <span class="font-bold text-[#1E293B]">${escapeHtml(log.examTitle)} — Intento ${log.strikeNumber}/3</span>
                      <div class="flex items-center gap-2">
                        ${log.terminatedByViolation ? '<span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold">Finalizado por salida de ventana</span>' : ''}
                        <span class="text-[#64748B] font-mono">${escapeHtml(new Date(log.timestamp).toLocaleString())}</span>
                      </div>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }
      </div>
    `;
  }

  function renderActiveClassHeader(stepInfo, state) {
    const curr = stepInfo.current;
    const next = stepInfo.next;
    const locked = state ? isExamActive(state) : false;

    return `
      <div class="no-print bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div class="space-y-1.5 min-w-0">
          <div class="flex items-center gap-2 text-xs font-bold text-[#64748B]">
            <button type="button" ${locked ? 'disabled' : 'data-action="select-dashboard"'} class="hover:text-[#C13B2A] disabled:opacity-50 cursor-pointer">Panel</button>
            <span>/</span>
            <span class="text-[#C13B2A]">${escapeHtml(curr.breadcrumb)}</span>
          </div>
          <div class="flex items-center gap-2.5">
            <span class="w-7 h-7 rounded-full bg-[#FDF2F0] text-[#C13B2A] flex items-center justify-center shrink-0">
              <i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i>
            </span>
            <h2 class="text-base sm:text-lg font-extrabold text-[#1E293B] truncate">${escapeHtml(
              curr.title
            )}</h2>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2.5 shrink-0">
          ${
            next
              ? `<span class="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-[#1E293B] text-white max-w-[260px] truncate">Siguiente: ${escapeHtml(
                  next.title
                )}</span>`
              : ''
          }
        </div>
      </div>
    `;
  }

  function renderAprendeLessonPillHeader(moduleId, lessons, completedMap, activeLessonId) {
    const totalLessons = lessons.length;
    const completedCount = lessons.filter((l) => Boolean(completedMap && completedMap[l.id])).length;
    const pills = lessons
      .map((les) => {
        const isSel = les.id === activeLessonId;
        const done = Boolean(completedMap && completedMap[les.id]);
        return `
          <button
            type="button"
            data-action="select-aprende-lesson-pill"
            data-module-id="${escapeHtml(moduleId)}"
            data-lesson-id="${escapeHtml(les.id)}"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
              isSel
                ? 'bg-[#C13B2A] text-white border-[#C13B2A]'
                : done
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-white text-[#475569] border-slate-200 hover:border-[#C13B2A]'
            }"
          >
            ${done ? '<i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-emerald-600"></i>' : ''}
            <span>${done && isSel ? '✓ ' : ''}${escapeHtml(les.code)}</span>
          </button>
        `;
      })
      .join('');

    return `
      <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2">${pills}</div>
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
          <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i>
          <span>${completedCount} de ${totalLessons} lecciones completadas</span>
        </span>
      </div>
    `;
  }

  function renderLessonConclusionGate(opts) {
    const moduleId = opts.moduleId;
    const lessonId = opts.lessonId;
    const lessonCode = opts.lessonCode;
    const lessonTitle = opts.lessonTitle;
    const conclusionSummary = opts.conclusionSummary || '';
    const completedMap = opts.completedMap || {};
    const unlockedMap = opts.unlockedMap || {};
    const nextLessonId = opts.nextLessonId || '';
    const state = opts.state || {};

    const isCompleted = Boolean(completedMap[lessonId]);
    const isUnlocked = Boolean(unlockedMap[lessonId] || isCompleted);
    const lessonTouch =
      window.LMS_STORAGE && window.LMS_STORAGE.getLessonTouchablesProgress
        ? window.LMS_STORAGE.getLessonTouchablesProgress(moduleId, lessonId, state)
        : { completed: 0, total: 1, isComplete: isCompleted };
    const remaining = Math.max(0, lessonTouch.total - lessonTouch.completed);
    const isLastLesson = !nextLessonId;

    const gateCardHtml = !isUnlocked
      ? `
        <div class="lesson-conclusion-locked rounded-2xl border-2 border-dashed border-[#C13B2A]/50 bg-[#FDF2F0]/60 p-6 space-y-4">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="flex items-start gap-3">
              <div class="w-11 h-11 rounded-xl bg-[#C13B2A] text-white flex items-center justify-center shrink-0 shadow-sm">
                <i data-lucide="lock" class="w-5 h-5"></i>
              </div>
              <div class="space-y-1">
                <h4 class="text-base sm:text-lg font-extrabold text-[#1E293B]">
                  🔒 Conclusión Clave de la Lección
                </h4>
                <p class="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Has llegado al final de esta lección (<strong>${escapeHtml(lessonCode)}</strong>). Presiona el botón para revelar la síntesis final y sumar este elemento completable.
                </p>
              </div>
            </div>
            <span class="px-3 py-1 rounded-full text-xs font-bold bg-white text-[#C13B2A] border border-[#C13B2A]/30 shrink-0">
              Conceptos completados en esta lección: ${lessonTouch.completed} de ${lessonTouch.total}
            </span>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span class="text-xs font-semibold text-[#9A2E20] flex items-center gap-1.5">
              <i data-lucide="lightbulb" class="w-4 h-4"></i>
              Síntesis ejecutiva lista para desbloquear (${escapeHtml(lessonCode)})
            </span>
            <button
              type="button"
              data-action="unlock-lesson-conclusion"
              data-module-id="${escapeHtml(moduleId)}"
              data-lesson-id="${escapeHtml(lessonId)}"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C13B2A] hover:bg-[#A63122] text-white text-xs sm:text-sm font-extrabold shadow-md cursor-pointer"
            >
              <i data-lucide="unlock" class="w-4 h-4"></i>
              <span>Desbloquear conclusión clave</span>
            </button>
          </div>
        </div>
      `
      : `
        <div class="lesson-conclusion-unlocked rounded-2xl border-2 border-emerald-300 bg-emerald-50/70 p-6 space-y-3 shadow-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            ${
              isCompleted
                ? `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-600 text-white shadow-xs"><i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i><span>✓ Lección completada y guardada</span></span>`
                : `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800 border border-amber-300"><i data-lucide="lightbulb" class="w-3.5 h-3.5"></i><span>Conclusión revelada (${remaining} elemento(s) por explorar arriba)</span></span>`
            }
            <span class="px-3 py-1 rounded-full text-xs font-bold bg-white text-emerald-800 border border-emerald-200">
              Conceptos completados en esta lección: ${lessonTouch.completed} de ${lessonTouch.total}
            </span>
          </div>
          <div class="space-y-1.5">
            <h4 class="text-base sm:text-lg font-extrabold text-[#1E293B] flex items-center gap-2">
              <i data-lucide="lightbulb" class="w-5 h-5 text-emerald-700 shrink-0"></i>
              <span>Conclusión Clave — ${escapeHtml(lessonCode)}</span>
            </h4>
            <p class="text-xs font-bold uppercase tracking-wider text-emerald-800">${escapeHtml(lessonTitle)}</p>
            <p class="text-xs sm:text-sm text-[#1E293B] leading-relaxed">${escapeHtml(conclusionSummary)}</p>
          </div>
        </div>
      `;

    const actionBarHtml = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div class="flex items-center gap-2 text-xs font-bold text-[#475569]">
          ${
            isCompleted
              ? '<span class="inline-flex items-center gap-1.5 text-emerald-700 font-extrabold"><i data-lucide="check-circle-2" class="w-4 h-4"></i><span>✓ Lección completada automáticamente y guardada en este dispositivo</span></span>'
              : `<span>Conceptos completados en esta lección: ${lessonTouch.completed} de ${lessonTouch.total} (completa todos para finalizar automáticamente)</span>`
          }
        </div>
        ${
          isCompleted
            ? `
          <button
            type="button"
            data-action="continue-after-lesson"
            data-module-id="${escapeHtml(moduleId)}"
            data-next-lesson-id="${escapeHtml(nextLessonId)}"
            class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer"
          >
            <span>${
              isLastLesson
                ? 'Continuar al Proceso Observa →'
                : 'Ir a la siguiente lección →'
            }</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        `
            : `
          <span class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF8F6] border border-slate-200 text-xs font-bold text-[#64748B]">
            <i data-lucide="lock" class="w-3.5 h-3.5 text-[#C13B2A]"></i>
            <span>Completa todos los nodos, tarjetas y conclusión</span>
          </span>
        `
        }
      </div>
    `;

    return `<div class="space-y-4 pt-2">${gateCardHtml}${actionBarHtml}</div>`;
  }

  function renderVideoComprehensionQuiz(moduleId, questions, answers) {
    const qList = Array.isArray(questions) ? questions : [];
    const ansMap = answers || {};
    const answeredCount = qList.filter((q) => typeof ansMap[q.id] === 'number').length;

    return `
      <div class="rounded-2xl border-2 border-[#C13B2A]/25 bg-white p-5 sm:p-7 shadow-sm space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div class="space-y-1">
            <div class="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#C13B2A]">
              <i data-lucide="clipboard-list" class="w-4 h-4"></i>
              <span>Comprobación Formativa de Videos — Sin Bloqueo de Ventana</span>
            </div>
            <h4 class="text-base sm:text-lg font-extrabold text-[#1E293B]">
              Evaluación de Comprensión del Video (${qList.length} Preguntas)
            </h4>
            <p class="text-xs text-[#475569]">
              Responde tras observar los videos. Cada pregunta se bloquea inmediatamente después de elegir tu respuesta (1 clic por pregunta) y te muestra su explicación inmediata.
            </p>
          </div>
          <span class="px-3.5 py-1.5 rounded-full text-xs font-extrabold border shrink-0 ${
            answeredCount >= qList.length
              ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
              : 'bg-[#FDF2F0] text-[#C13B2A] border-[#C13B2A]/30'
          }">
            Preguntas respondidas: ${answeredCount} de ${qList.length}
          </span>
        </div>

        <div class="space-y-5">
          ${qList
            .map((q) => {
              const chosenIdx = ansMap[q.id];
              const isAnswered = typeof chosenIdx === 'number';
              const isCorrect = isAnswered && chosenIdx === q.correctIndex;

              const optionsHtml = (q.options || [])
                .map((opt, idx) => {
                  const isSelected = chosenIdx === idx;
                  const isCorrectOpt = idx === q.correctIndex;
                  let btnClass =
                    'bg-white border-slate-200 text-[#1E293B] hover:border-[#C13B2A] hover:bg-[#FDF2F0]/40 cursor-pointer';
                  if (isAnswered) {
                    if (isCorrectOpt) {
                      btnClass =
                        'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold cursor-not-allowed';
                    } else if (isSelected) {
                      btnClass =
                        'bg-rose-50 border-rose-500 text-rose-900 font-semibold cursor-not-allowed';
                    } else {
                      btnClass =
                        'bg-white/70 border-slate-200 text-slate-400 cursor-not-allowed';
                    }
                  }
                  return `
                    <button
                      type="button"
                      ${isAnswered ? 'disabled' : ''}
                      data-action="answer-video-quiz"
                      data-module-id="${escapeHtml(moduleId)}"
                      data-question-id="${escapeHtml(q.id)}"
                      data-option-index="${idx}"
                      class="w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-start justify-between gap-3 ${btnClass}"
                    >
                      <span>${escapeHtml(opt)}</span>
                      ${
                        isAnswered && isCorrectOpt
                          ? '<i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"></i>'
                          : isAnswered && isSelected && !isCorrectOpt
                          ? '<i data-lucide="x-circle" class="w-4 h-4 text-rose-600 shrink-0 mt-0.5"></i>'
                          : ''
                      }
                    </button>
                  `;
                })
                .join('');

              const feedbackHtml = isAnswered
                ? `
                  <div class="p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-rose-50 border-rose-300 text-rose-950'
                  }">
                    <p class="font-extrabold mb-1">
                      ${
                        isCorrect
                          ? '✓ ¡Correcto!'
                          : '✗ Respuesta incorrecta — Revisa la explicación:'
                      }
                    </p>
                    <p>${escapeHtml(q.explanation || '')}</p>
                  </div>
                `
                : '';

              return `
                <div class="rounded-2xl border border-slate-200 bg-[#FAF8F6] p-4 sm:p-5 space-y-3.5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xs font-extrabold uppercase tracking-wider text-[#C13B2A]">
                      Pregunta ${q.number} de ${qList.length}
                    </span>
                    ${
                      isAnswered
                        ? `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[#475569]"><i data-lucide="lock" class="w-3 h-3"></i> Respuesta bloqueada</span>`
                        : `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FDF2F0] text-[#C13B2A] border border-[#C13B2A]/20"><i data-lucide="help-circle" class="w-3 h-3"></i> 1 intento (sin cambio tras elegir)</span>`
                    }
                  </div>
                  <p class="text-sm sm:text-base font-extrabold text-[#1E293B] leading-snug">
                    ${escapeHtml(q.question)}
                  </p>
                  <div class="grid grid-cols-1 gap-2">${optionsHtml}</div>
                  ${feedbackHtml}
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  function renderTrackedTouchableLink(opts) {
    const isExplored = Boolean(opts.isExplored);
    const cardStyle = isExplored
      ? 'border-2 border-emerald-400 bg-emerald-50/70'
      : 'border-2 border-[#C13B2A]/35 bg-[#FAF8F6] hover:border-[#C13B2A]';
    const tags = Array.isArray(opts.tags) ? opts.tags : [];

    const actionHtml = opts.isDownloadButton
      ? `
        <button
          type="button"
          data-action="${escapeHtml(opts.downloadAction || '')}"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
            isExplored
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : 'bg-[#C13B2A] hover:bg-[#A63122] text-white'
          }"
        >
          <i data-lucide="download" class="w-3.5 h-3.5"></i>
          <span>${escapeHtml(opts.actionLabel || 'Descargar')}</span>
        </button>
      `
      : `
        <a
          href="${escapeHtml(opts.href || '#')}"
          target="_blank"
          rel="noopener noreferrer"
          data-action="mark-explored-link"
          data-module-id="${escapeHtml(opts.moduleId || '')}"
          data-resource-id="${escapeHtml(opts.resourceId || '')}"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
            isExplored
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : 'bg-[#C13B2A] hover:bg-[#A63122] text-white'
          }"
        >
          <span>${escapeHtml(opts.actionLabel || 'Abrir documento oficial')}</span>
          <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
        </a>
      `;

    return `
      <div class="rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 transition-all ${cardStyle}">
        <div class="space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2 flex-wrap">
              ${
                opts.categoryBadge
                  ? `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-[#1E293B] border border-slate-200">${escapeHtml(opts.categoryBadge)}</span>`
                  : ''
              }
              ${
                opts.metaBadge
                  ? `<span class="text-[11px] font-mono text-[#64748B]">${escapeHtml(opts.metaBadge)}</span>`
                  : ''
              }
            </div>
            ${
              isExplored
                ? `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-600 text-white shadow-xs"><i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i><span>✓ Explorado</span></span>`
                : `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FDF2F0] text-[#C13B2A] border border-[#C13B2A]/30"><i data-lucide="mouse-pointer-click" class="w-3 h-3"></i><span>Pendiente de explorar (Toca para abrir)</span></span>`
            }
          </div>
          <h4 class="text-sm sm:text-base font-extrabold text-[#1E293B] leading-snug">${escapeHtml(opts.title || '')}</h4>
          ${opts.description ? `<p class="text-xs text-[#475569] leading-relaxed">${escapeHtml(opts.description)}</p>` : ''}
          ${
            tags.length > 0
              ? `<div class="flex flex-wrap gap-1.5 pt-1">${tags
                  .map(
                    (t) =>
                      `<span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-white text-[#475569] border border-slate-200">${escapeHtml(t)}</span>`
                  )
                  .join('')}</div>`
              : ''
          }
        </div>
        <div class="pt-2 border-t border-slate-200/80 flex items-center justify-end">
          ${actionHtml}
        </div>
      </div>
    `;
  }

  function renderProcessBottomBar(opts) {
    const completed = Number(opts.completedCount || 0);
    const total = Number(opts.totalCount || 0);
    const counterLabel = opts.counterLabel || 'Elementos completados';
    const isUnlocked = total > 0 && completed >= total;

    return `
      <div class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex flex-wrap items-center gap-3">
          ${
            opts.prevLabel && opts.prevActionAttr
              ? `
            <button
              type="button"
              ${opts.prevActionAttr}
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FAF8F6] hover:bg-slate-100 border border-slate-200 text-xs font-bold text-[#475569] cursor-pointer"
            >
              <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i>
              <span>${escapeHtml(opts.prevLabel)}</span>
            </button>
          `
              : ''
          }
          <span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold border ${
            isUnlocked
              ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
              : 'bg-[#FDF2F0] text-[#C13B2A] border-[#C13B2A]/30'
          }">
            <i data-lucide="${isUnlocked ? 'check-circle-2' : 'lock'}" class="w-3.5 h-3.5 ${
              isUnlocked ? 'text-emerald-600' : 'text-[#C13B2A]'
            }"></i>
            <span>${escapeHtml(counterLabel)}: ${completed} de ${total}</span>
          </span>
        </div>

        <button
          type="button"
          ${isUnlocked ? '' : 'disabled'}
          ${opts.nextActionAttr || ''}
          class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C13B2A] hover:bg-[#A63122] disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all cursor-pointer"
        >
          <span>${escapeHtml(opts.nextLabel || 'Continuar al siguiente proceso')}</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </div>
    `;
  }

  function renderLessonCompletedModal(notice) {
    if (!notice) return '';
    return `
      <div class="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
        <div id="lesson-completed-modal" class="max-w-md w-full rounded-3xl bg-white border-2 border-emerald-400 p-6 sm:p-8 text-center space-y-5 shadow-2xl">
          <div class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-300">
            <i data-lucide="check-circle-2" class="w-9 h-9"></i>
          </div>
          <div class="space-y-2">
            <span class="inline-block text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
              ${escapeHtml(notice.lessonCode || '')} • 100% Completada
            </span>
            <h3 class="text-xl font-black text-[#1E293B]">
              🎉 ¡Lección Completada!
            </h3>
            <p class="text-xs sm:text-sm font-bold text-[#475569]">
              ${escapeHtml(notice.lessonTitle || '')}
            </p>
            <p class="text-xs text-[#64748B] leading-relaxed">
              Has revisado todos los nodos del diagrama, conceptos clave y desbloqueado la conclusión final. Tu progreso fue guardado automáticamente.
            </p>
          </div>
          <div class="space-y-2.5 pt-1">
            <button
              type="button"
              data-action="modal-go-next-lesson"
              data-module-id="${escapeHtml(notice.moduleId || '')}"
              data-next-lesson-id="${escapeHtml(notice.nextLessonId || '')}"
              class="w-full py-3.5 px-5 rounded-2xl bg-[#C13B2A] hover:bg-[#A63122] text-white text-xs sm:text-sm font-extrabold shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>${
                notice.nextLessonId
                  ? 'Ir a la siguiente lección →'
                  : 'Continuar al Proceso Observa →'
              }</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
            <button
              type="button"
              data-action="dismiss-lesson-modal"
              class="w-full py-2.5 px-4 rounded-xl bg-[#FAF8F6] hover:bg-slate-100 text-[#475569] border border-slate-200 text-xs font-bold cursor-pointer"
            >
              Seguir revisando esta lección
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderModuleExamResultModal(resultNotice, resetNotice) {
    if (resetNotice) {
      return `
        <div class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div id="module-reset-modal" class="max-w-lg w-full rounded-3xl bg-white border-4 border-rose-600 p-6 sm:p-8 text-center space-y-5 shadow-2xl">
            <div class="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto border border-rose-300">
              <i data-lucide="rotate-ccw" class="w-9 h-9"></i>
            </div>
            <div class="space-y-2">
              <span class="inline-block text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-rose-600 text-white">
                3 Intentos Agotados • Reinicio Integral
              </span>
              <h3 class="text-xl font-black text-[#1E293B]">
                🔄 Módulo Reiniciado por Agotar 3 Intentos
              </h3>
              <p class="text-xs sm:text-sm font-semibold text-rose-700">
                ${escapeHtml(resetNotice.reason || '')}
              </p>
              <p class="text-xs sm:text-sm text-[#475569] leading-relaxed">
                De acuerdo con la política académica de rigor, todo el avance del <strong>Módulo ${resetNotice.moduleNumber}</strong> (lecciones, actividades, descargas y evaluación) ha sido restablecido al 0% para reforzar el dominio de los contenidos antes de volver a intentarlo.
              </p>
            </div>
            <button
              type="button"
              data-action="confirm-module-reset"
              class="w-full py-3.5 px-6 rounded-full bg-[#C13B2A] hover:bg-[#A63122] text-white text-sm font-extrabold shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Volver al inicio del Módulo ${resetNotice.moduleNumber}</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
      `;
    }

    if (!resultNotice) return '';
    const passed = Boolean(resultNotice.passed);
    const modNum =
      resultNotice.moduleId === 'module-1'
        ? 1
        : resultNotice.moduleId === 'module-2'
        ? 2
        : resultNotice.moduleId === 'module-3'
        ? 3
        : 4;

    return `
      <div class="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
        <div id="module-exam-result-modal" class="max-w-lg w-full rounded-3xl bg-white border-4 ${
          passed ? 'border-emerald-500' : 'border-amber-500'
        } p-6 sm:p-8 text-center space-y-5 shadow-2xl">
          <div class="w-16 h-16 rounded-full flex items-center justify-center mx-auto border ${
            passed
              ? 'bg-emerald-100 text-emerald-600 border-emerald-300'
              : 'bg-amber-100 text-amber-600 border-amber-300'
          }">
            <i data-lucide="${passed ? 'award' : 'alert-triangle'}" class="w-9 h-9"></i>
          </div>
          <div class="space-y-2">
            <div class="flex flex-wrap items-center justify-center gap-2">
              <span class="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border ${
                passed
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  : 'bg-amber-100 text-amber-800 border-amber-300'
              }">
                Módulo ${modNum} • Intento ${resultNotice.attemptsUsed} de 3
              </span>
              <span class="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-900 text-white">
                Calificación: ${resultNotice.score}%
              </span>
            </div>
            <h3 class="text-xl font-black text-[#1E293B]">
              ${
                passed
                  ? '🎉 ¡Evaluación del Módulo Aprobada!'
                  : '⚠️ Calificación Menor al 70% Requerido'
              }
            </h3>
            <p class="text-sm text-[#475569] leading-relaxed">
              ${
                passed
                  ? `Obtuviste ${resultNotice.score}% (mínimo aprobatorio: 70%). La fase Comprueba del Módulo ${modNum} quedó registrada como completada.`
                  : `Obtuviste ${resultNotice.score}%. Por integridad evaluativa, no se revelan las respuestas correctas. Te quedan ${resultNotice.remainingAttempts} intento(s) antes del reinicio completo del módulo.`
              }
            </p>
          </div>

          ${
            passed
              ? `
            <button
              type="button"
              data-action="modal-exam-continue-recuerda"
              data-module-id="${escapeHtml(resultNotice.moduleId)}"
              class="w-full py-3.5 px-6 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Continuar al siguiente proceso (Recuerda) →</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
          `
              : `
            <div class="space-y-2.5">
              <button
                type="button"
                data-action="modal-exam-go-aplica"
                data-module-id="${escapeHtml(resultNotice.moduleId)}"
                class="w-full py-3 px-5 rounded-2xl bg-[#FAF8F6] hover:bg-slate-100 border border-slate-300 text-[#1E293B] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <i data-lucide="arrow-left" class="w-4 h-4"></i>
                <span>← Regresar antes de la evaluación</span>
              </button>
              <button
                type="button"
                data-action="modal-exam-retry"
                data-module-id="${escapeHtml(resultNotice.moduleId)}"
                class="w-full py-3.5 px-5 rounded-2xl bg-[#C13B2A] hover:bg-[#A63122] text-white text-xs sm:text-sm font-extrabold shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
                <span>↻ Reiniciar prueba (Te quedan ${resultNotice.remainingAttempts} intentos)</span>
              </button>
            </div>
          `
          }
        </div>
      </div>
    `;
  }

  function renderCyberCertificateCard(opts) {
    const o = opts || {};
    const safeName =
      String(o.studentName || '').trim().toUpperCase() || 'PARTICIPANTE G4-CIBER-2026';
    const studentDni = String(o.studentDni || '').trim();
    const studentOrg = String(o.studentOrganization || '').trim();
    const scoreDisplay =
      o.gradePercent !== null && o.gradePercent !== undefined
        ? `${o.gradePercent}%`
        : 'APROBADO';
    const verificationCode = String(o.verificationCode || 'CERT-G4-2026-7492');
    const hoursLabel = String(o.hoursLabel || '24 Horas Académicas');
    const modalityLabel = String(o.modalityLabel || '100% Asíncrono');
    const issueDate = String(
      o.issueDate ||
        new Date().toLocaleDateString('es-PE', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
    );
    const bars = Array.isArray(o.frameworkMetrics)
      ? o.frameworkMetrics
      : [
          { label: 'ISO', value: 92, color: '#0284C7' },
          { label: 'NIST', value: 95, color: '#0D9488' },
          { label: 'CIS', value: 90, color: '#D97706' },
          { label: 'FINAL', value: o.gradePercent ?? 100, color: '#059669' },
        ];

    const barcodeWidths = [3, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 2, 3, 1, 2, 1, 3, 2, 1, 2, 3, 1];
    let barY = 4;
    const barcodeRects = barcodeWidths
      .map((w, idx) => {
        const y = barY;
        barY += w + 2.2;
        return `<rect x="4" y="${y}" width="${idx % 3 === 0 ? 38 : 32}" height="${w}" fill="#0F172A" />`;
      })
      .join('');

    const barsSvg = bars
      .slice(0, 4)
      .map((bar, idx) => {
        const val = Number(bar.value || 100);
        const pct = Math.max(15, Math.min(100, val));
        const barH = Math.round((pct / 100) * 40);
        const x = 24 + idx * 22;
        const y = 56 - barH;
        return `
          <rect x="${x}" y="${y}" width="14" height="${barH}" rx="2" fill="${bar.color}" />
          <text x="${x + 7}" y="${y - 2}" text-anchor="middle" font-size="6.5" font-weight="800" fill="#0F172A">${val}%</text>
          <text x="${x + 7}" y="66" text-anchor="middle" font-size="6.5" font-weight="800" fill="#475569">${escapeHtml(bar.label)}</text>
        `;
      })
      .join('');

    const sigsHtml = [
      {
        role: 'Decano de la Facultad',
        sealTop: 'FACULTAD DE INGENIERÍA',
        sealMid: 'DECANATO',
        sealBot: 'FISI • UNAP',
        strokePath: 'M14 26 Q28 8 42 22 T72 16 Q88 14 102 22',
      },
      {
        role: 'Secretario Académico',
        sealTop: 'SECRETARÍA ACADÉMICA',
        sealMid: 'REGISTRO',
        sealBot: 'FISI • UNAP',
        strokePath: 'M16 24 C28 10 38 30 52 16 C64 8 78 28 96 18',
      },
      {
        role: 'Coordinador de Ciberseguridad',
        sealTop: 'ESPECIALIZACIÓN CIBER',
        sealMid: 'G4-2026',
        sealBot: 'FISI • UNAP',
        strokePath: 'M12 22 Q34 10 48 24 T86 14 L102 20',
      },
    ]
      .map(
        (sig) => `
        <div class="relative flex flex-col items-center pt-2">
          <div class="relative flex items-center justify-center w-full h-14">
            <svg viewBox="0 0 116 36" class="w-28 h-9 text-[#0B1F3A]" aria-hidden="true">
              <path d="${sig.strokePath}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
            </svg>
            <svg viewBox="0 0 72 72" class="w-14 h-14 text-[#1D4ED8]/75 -ml-4 shrink-0" aria-hidden="true">
              <circle cx="36" cy="36" r="32" fill="none" stroke="currentColor" stroke-width="2.2" />
              <circle cx="36" cy="36" r="24" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 2" />
              <text x="36" y="19" text-anchor="middle" font-size="5.2" font-weight="800" fill="currentColor">${sig.sealTop}</text>
              <text x="36" y="38" text-anchor="middle" font-size="7" font-weight="900" fill="currentColor">${sig.sealMid}</text>
              <text x="36" y="55" text-anchor="middle" font-size="5.2" font-weight="800" fill="currentColor">${sig.sealBot}</text>
            </svg>
          </div>
          <div class="w-48 border-t border-[#0F172A] pt-1 text-xs font-extrabold text-[#0F172A]">
            ${sig.role}
          </div>
        </div>
      `
      )
      .join('');

    return `
      <div
        ${o.id ? `id="${escapeHtml(o.id)}"` : ''}
        class="relative rounded-2xl p-4 sm:p-6 overflow-hidden shadow-2xl select-none"
        style="background: linear-gradient(135deg, #061A33 0%, #0D3562 50%, #05162B 100%);"
      >
        <svg viewBox="0 0 1000 680" preserveAspectRatio="none" class="absolute inset-0 w-full h-full pointer-events-none opacity-35" aria-hidden="true">
          <g stroke="#22D3EE" stroke-width="2" fill="none">
            <path d="M 0 110 H 95 L 130 145 H 220" />
            <path d="M 0 185 H 65 L 95 215 H 160" />
            <path d="M 0 540 H 110 L 145 505 H 240" />
            <path d="M 1000 120 H 900 L 860 160 H 780" />
            <path d="M 1000 220 H 925 L 885 260 H 810" />
            <path d="M 1000 520 H 885 L 845 480 H 760" />
            <circle cx="130" cy="145" r="5" fill="#22D3EE" />
            <circle cx="220" cy="145" r="4" fill="#38BDF8" />
            <circle cx="860" cy="160" r="5" fill="#22D3EE" />
            <circle cx="780" cy="160" r="4" fill="#38BDF8" />
            <circle cx="845" cy="480" r="5" fill="#10B981" />
            <circle cx="145" cy="505" r="5" fill="#10B981" />
          </g>
          <g stroke="#38BDF8" stroke-width="1.5" fill="none" opacity="0.55">
            <polygon points="48,255 72,240 96,255 96,285 72,300 48,285" />
            <polygon points="904,355 928,340 952,355 952,385 928,400 904,385" />
            <circle cx="58" cy="440" r="34" stroke-dasharray="6 4" />
            <circle cx="942" cy="240" r="38" stroke-dasharray="6 4" />
          </g>
        </svg>

        <div class="relative rounded-xl border-[4px] border-[#C69C2C] bg-[#0B2A4D] p-1.5 shadow-xl">
          <div class="relative rounded-lg border-[4px] border-[#0B2A4D] bg-[#FCFDFE] text-[#0F172A] px-5 py-6 sm:px-10 sm:py-8 overflow-hidden">
            <div class="pointer-events-none absolute inset-2.5 border border-[#C69C2C]/70 rounded"></div>

            <div class="relative z-10 flex items-center justify-between gap-3 sm:gap-6">
              <div class="shrink-0 hidden sm:flex flex-col items-center">
                <svg viewBox="0 0 90 102" class="w-16 h-18 sm:w-20 sm:h-22" aria-label="Escudo Institucional">
                  <path d="M45 4 L82 18 V50 C82 74 65 90 45 98 C25 90 8 74 8 50 V18 Z" fill="#0B2E59" stroke="#C69C2C" stroke-width="4" />
                  <path d="M45 12 L74 23 V49 C74 68 60 82 45 89 C30 82 16 68 16 49 V23 Z" fill="#FFFFFF" />
                  <path d="M45 20 L65 28 V47 C65 60 56 71 45 77 C34 71 25 60 25 47 V28 Z" fill="#0B2E59" />
                  <rect x="37" y="45" width="16" height="14" rx="2" fill="#F59E0B" />
                  <path d="M40 45 V40 A5 5 0 0 1 50 40 V45" fill="none" stroke="#22D3EE" stroke-width="2.5" />
                  <circle cx="45" cy="52" r="2.2" fill="#0B2E59" />
                </svg>
              </div>

              <div class="flex-1 text-center space-y-1">
                <h3 class="text-sm sm:text-xl md:text-2xl font-black tracking-tight text-[#0B2E59] leading-tight">
                  UNIVERSIDAD NACIONAL DE LA AMAZONÍA PERUANA
                </h3>
                <p class="text-xs sm:text-base md:text-lg font-extrabold tracking-wide text-[#737618] leading-tight">
                  FACULTAD DE INGENIERÍA DE SISTEMAS E INFORMÁTICA
                </p>
                <div class="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#0B2E59]">
                  <span>Especialización en Ciberseguridad • G4-CIBER-2026</span>
                </div>
              </div>

              <div class="shrink-0 hidden sm:flex flex-col items-center">
                <svg viewBox="0 0 96 96" class="w-16 h-16 sm:w-20 sm:h-20" aria-label="Sello Ciberseguridad FISI">
                  <circle cx="48" cy="48" r="44" fill="#0B2E59" stroke="#C69C2C" stroke-width="3.5" />
                  <circle cx="48" cy="48" r="35" fill="#F8FAFC" stroke="#0284C7" stroke-width="2" />
                  <path d="M48 22 L68 30 V46 C68 59 59 69 48 74 C37 69 28 59 28 46 V30 Z" fill="#0B2E59" />
                  <text x="48" y="47" text-anchor="middle" fill="#22D3EE" font-size="11" font-weight="900">CIBER</text>
                  <text x="48" y="60" text-anchor="middle" fill="#FBBF24" font-size="8" font-weight="800">FISI-UNAP</text>
                </svg>
              </div>
            </div>

            <div class="relative z-10 mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              <div class="hidden lg:flex lg:col-span-2 flex-col items-center justify-center gap-3">
                <div class="rounded-xl border border-[#0284C7]/35 bg-[#071E3D] p-2.5 shadow-md text-center">
                  <svg viewBox="0 0 88 64" class="w-20 h-14 mx-auto" aria-hidden="true">
                    <rect x="4" y="6" width="80" height="52" rx="6" fill="#0E3460" stroke="#22D3EE" stroke-width="2" />
                    <path d="M12 20 H28 M12 32 H24 M12 44 H28 M60 20 H76 M64 32 H76 M60 44 H76" stroke="#38BDF8" stroke-width="2" />
                    <path d="M44 16 L58 22 V34 C58 43 52 49 44 52 C36 49 30 43 30 34 V22 Z" fill="#06B6D4" stroke="#FBBF24" stroke-width="1.5" />
                    <rect x="40" y="32" width="8" height="7" rx="1" fill="#061A33" />
                    <path d="M41.5 32 V29 A2.5 2.5 0 0 1 46.5 29 V32" fill="none" stroke="#061A33" stroke-width="1.8" />
                  </svg>
                  <div class="text-[8px] font-mono font-bold text-[#67E8F9] mt-1 tracking-wider">ZERO TRUST</div>
                </div>
                <div class="border border-slate-400 bg-white px-2 py-2 rounded shadow-xs flex flex-col items-center">
                  <svg viewBox="0 0 46 125" class="w-10 h-28" aria-label="Código de verificación">${barcodeRects}</svg>
                  <span class="text-[8px] font-mono font-bold text-[#0F172A] mt-1 tracking-tighter">${escapeHtml(verificationCode)}</span>
                </div>
              </div>

              <div class="lg:col-span-8 text-center space-y-2.5 sm:space-y-3">
                <h2 class="text-2xl sm:text-4xl font-bold tracking-wide text-[#0B1F3A] uppercase" style="font-family: Georgia, Cambria, serif;">
                  ${escapeHtml(o.certificateTitle || 'CERTIFICADO DE APROBACIÓN')}
                </h2>
                <p class="text-lg sm:text-2xl italic text-[#334155]" style="font-family: Georgia, Cambria, serif;">
                  Otorgado a:
                </p>
                <div class="border-b-2 border-[#C69C2C]/60 pb-2 max-w-2xl mx-auto">
                  <div ${o.nameDisplayId ? `id="${escapeHtml(o.nameDisplayId)}"` : ''} class="text-xl sm:text-3xl font-black text-[#0F172A] tracking-tight">
                    ${escapeHtml(safeName)}
                  </div>
                  ${
                    studentDni || studentOrg
                      ? `<div class="text-xs font-mono font-bold text-[#0B2E59] mt-1">${studentDni ? `DNI / DOC: ${escapeHtml(studentDni)}` : ''}${studentDni && studentOrg ? ' • ' : ''}${studentOrg ? escapeHtml(studentOrg.toUpperCase()) : ''}</div>`
                      : ''
                  }
                </div>
                <p class="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#1E293B] pt-1">
                  ${escapeHtml(o.subtitlePrefix || '')}
                </p>
                <div class="text-sm sm:text-lg md:text-xl font-black text-[#0B2E59] leading-snug max-w-2xl mx-auto px-2">
                  &ldquo;${escapeHtml(o.programTitle || '')}&rdquo;
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-center max-w-2xl mx-auto">
                  <div class="rounded-lg bg-[#F1F5F9] border border-slate-300 px-2.5 py-2">
                    <div class="text-[9px] font-bold uppercase text-slate-500">Duración</div>
                    <div class="text-xs font-extrabold text-[#0B2E59]">${escapeHtml(hoursLabel)}</div>
                  </div>
                  <div class="rounded-lg bg-[#F1F5F9] border border-slate-300 px-2.5 py-2">
                    <div class="text-[9px] font-bold uppercase text-slate-500">Modalidad</div>
                    <div class="text-xs font-extrabold text-[#0B2E59]">${escapeHtml(modalityLabel)}</div>
                  </div>
                  <div class="rounded-lg bg-[#ECFDF5] border border-emerald-400 px-2.5 py-2">
                    <div class="text-[9px] font-bold uppercase text-emerald-700">Nota Final</div>
                    <div class="text-xs font-black text-emerald-800">${escapeHtml(scoreDisplay)}</div>
                  </div>
                  <div class="rounded-lg bg-[#FEF3C7] border border-amber-400 px-2.5 py-2">
                    <div class="text-[9px] font-bold uppercase text-amber-800">Registro</div>
                    <div class="text-[11px] font-mono font-bold text-amber-950 truncate">${escapeHtml(verificationCode)}</div>
                  </div>
                </div>
                <p class="text-xs sm:text-sm font-medium text-[#334155] pt-1">
                  Iquitos, ${escapeHtml(issueDate)}
                </p>
              </div>

              <div class="hidden lg:flex lg:col-span-2 flex-col items-center justify-center gap-3">
                <div class="rounded-lg border border-slate-300 bg-white p-2 shadow-xs w-full max-w-[140px]">
                  <div class="text-[8px] font-extrabold uppercase text-center text-[#0B2E59] mb-1">Nivel Cyber (%)</div>
                  <svg viewBox="0 0 120 74" class="w-full h-auto" aria-label="Gráfico de desempeño en ciberseguridad">
                    <line x1="18" y1="10" x2="18" y2="56" stroke="#94A3B8" stroke-width="1" />
                    <line x1="18" y1="56" x2="114" y2="56" stroke="#94A3B8" stroke-width="1" />
                    ${barsSvg}
                  </svg>
                </div>
                <div class="rounded-xl border border-emerald-500/40 bg-[#071E3D] p-2.5 shadow-md text-center">
                  <svg viewBox="0 0 88 56" class="w-20 h-12 mx-auto" aria-hidden="true">
                    <rect x="6" y="6" width="76" height="44" rx="6" fill="#0E3460" stroke="#10B981" stroke-width="2" />
                    <circle cx="24" cy="28" r="7" fill="#22D3EE" />
                    <circle cx="44" cy="18" r="5" fill="#FBBF24" />
                    <circle cx="44" cy="38" r="5" fill="#10B981" />
                    <circle cx="64" cy="28" r="7" fill="#38BDF8" />
                    <path d="M30 24 L39 19 M30 32 L39 37 M49 19 L58 24 M49 37 L58 32" stroke="#E2E8F0" stroke-width="1.8" />
                  </svg>
                  <div class="text-[8px] font-mono font-bold text-emerald-300 mt-1 tracking-wider">ISO • NIST • CIS</div>
                </div>
              </div>
            </div>

            <div class="relative z-10 mt-6 pt-3 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center items-end">
              ${sigsHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderFloatingBottomNav(stepInfo, state) {
    const locked = state ? isExamActive(state) : false;
    if (locked) {
      return `
        <div class="no-print sticky bottom-5 z-20 flex justify-center pointer-events-none mt-8">
          <div class="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-rose-50/95 backdrop-blur-md shadow-lg border border-rose-200 px-5 py-2.5 text-xs font-extrabold text-rose-700">
            <i data-lucide="lock" class="w-3.5 h-3.5"></i>
            <span>Evaluación en curso: envía tus respuestas para desbloquear la navegación</span>
          </div>
        </div>
      `;
    }
    const prev = stepInfo.prev;
    const next = stepInfo.next;
    const view = (state && state.activeView) || {};
    let isNextLockedByTouchable = false;
    if (
      view.type &&
      view.type.startsWith('module-') &&
      view.processId &&
      window.LMS_STORAGE &&
      window.LMS_STORAGE.computeProcessTouchableProgress
    ) {
      const prog = window.LMS_STORAGE.computeProcessTouchableProgress(
        view.type,
        view.processId,
        state
      );
      isNextLockedByTouchable = !prog.isComplete;
    }

    return `
      <div class="no-print sticky bottom-5 z-20 flex justify-center pointer-events-none mt-8">
        <div class="pointer-events-auto inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-white/95 backdrop-blur-md shadow-lg border border-slate-200 px-3 py-2">
          <button
            type="button"
            data-action="select-dashboard"
            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-[#64748B] hover:text-[#1E293B] hover:bg-slate-100 cursor-pointer"
          >
            <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i>
            <span>Volver al panel</span>
          </button>

          <span class="h-4 w-px bg-slate-200"></span>

          <button
            type="button"
            ${prev ? prev.actionAttr : 'disabled'}
            class="inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-bold text-[#1E293B] hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
          >
            <i data-lucide="chevron-left" class="w-3.5 h-3.5"></i>
            <span>Anterior</span>
          </button>

          <button
            type="button"
            ${next && !isNextLockedByTouchable ? next.actionAttr : 'disabled'}
            class="inline-flex items-center gap-1 px-5 py-2 rounded-full bg-[#C13B2A] hover:bg-[#A63122] disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold shadow-sm cursor-pointer"
          >
            <span>Siguiente</span>
            <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    `;
  }

  window.LMS_YT_EDITORS_OPEN = {};
  window.LMS_CAMPUS_VIEWS = {
    extractYouTubeId: extractYouTubeId,
    renderYouTubeEmbedPlayer: renderYouTubeEmbedPlayer,
    renderOnboardingView: renderOnboardingView,
    renderDashboardView: renderDashboardView,
    renderRutaView: renderRutaView,
    renderGlobalProgressBar: renderGlobalProgressBar,
    computeAprendeStats: computeAprendeStats,
    renderInteractiveConceptExplorer: renderInteractiveConceptExplorer,
    isExamActive: isExamActive,
    renderExamSecurityWrapper: renderExamSecurityWrapper,
    renderExamWarningModal: renderExamWarningModal,
    renderCourseInvalidatedScreen: renderCourseInvalidatedScreen,
    buildFlatStepInfo: buildFlatStepInfo,
    renderActiveClassHeader: renderActiveClassHeader,
    renderAprendeLessonPillHeader: renderAprendeLessonPillHeader,
    renderLessonConclusionGate: renderLessonConclusionGate,
    renderVideoComprehensionQuiz: renderVideoComprehensionQuiz,
    renderTrackedTouchableLink: renderTrackedTouchableLink,
    renderProcessBottomBar: renderProcessBottomBar,
    renderLessonCompletedModal: renderLessonCompletedModal,
    renderModuleExamResultModal: renderModuleExamResultModal,
    renderCyberCertificateCard: renderCyberCertificateCard,
    renderFloatingBottomNav: renderFloatingBottomNav,
  };
})();
