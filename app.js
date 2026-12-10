document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. TEMA CLARO / OSCURO CON PERSISTENCIA
     ======================================================================== */
  const themeToggle = document.getElementById("theme-toggle");
  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  };

  const savedTheme = localStorage.getItem("salud-al-dia-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("salud-al-dia-theme", next);
  });

  /* ========================================================================
     2. HEADER, MENÚ HAMBURGUESA Y POPOVER DE PERFIL
     ======================================================================== */
  const siteHeader = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  const profileBtn = document.getElementById("profile-btn");
  const profilePopover = document.getElementById("profile-popover");

  window.addEventListener(
    "scroll",
    () => {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
    },
    { passive: true }
  );

  const closeMobileMenu = () => {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú de navegación");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación");
  });

  profileBtn.addEventListener("click", () => {
    const isHidden = profilePopover.hasAttribute("hidden");
    if (isHidden) {
      profilePopover.removeAttribute("hidden");
      profileBtn.setAttribute("aria-expanded", "true");
    } else {
      profilePopover.setAttribute("hidden", "");
      profileBtn.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("click", (event) => {
    if (
      !profilePopover.hasAttribute("hidden") &&
      !profilePopover.contains(event.target) &&
      !profileBtn.contains(event.target)
    ) {
      profilePopover.setAttribute("hidden", "");
      profileBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* ========================================================================
     3. NAVEGACIÓN ENTRE LAS 5 VISTAS SIN RECARGAR PÁGINA
     ======================================================================== */
  const views = {
    horarios: document.getElementById("view-horarios"),
    avisos: document.getElementById("view-avisos"),
    reservas: document.getElementById("view-reservas"),
    historial: document.getElementById("view-historial"),
    carnet: document.getElementById("view-carnet")
  };

  const navLinks = document.querySelectorAll(".nav-link[data-view-link]");
  const allViewTriggers = document.querySelectorAll("[data-view-link]");

  const switchView = (viewKey) => {
    if (!views[viewKey]) return;

    Object.entries(views).forEach(([key, section]) => {
      const active = key === viewKey;
      section.hidden = !active;
      section.classList.toggle("is-active", active);
    });

    navLinks.forEach((link) => {
      const isCurrent = link.dataset.viewLink === viewKey;
      link.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    closeMobileMenu();
    profilePopover.setAttribute("hidden", "");
    profileBtn.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  allViewTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const targetView = trigger.dataset.viewLink;
      switchView(targetView);
    });
  });

  /* ========================================================================
     4. VISTA 1: HORARIOS (SELECTOR DE MES + 4 BLOQUES SEM 1..4 X 6 DÍAS)
     ======================================================================== */
  const monthSelect = document.getElementById("month-select");
  const selectedMonthDisplay = document.getElementById("selected-month-display");
  const weeksContainer = document.getElementById("weeks-container");

  const bookingSpecialtySelect = document.getElementById("booking-specialty");
  const bookingDatetimeInput = document.getElementById("booking-datetime");
  const bookingReasonInput = document.getElementById("booking-reason");

  const daysOfWeek = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

  const weeklyScheduleTemplate = [
    {
      weekLabel: "SEM 1:",
      days: [
        [
          { time: "08:30 AM", specialty: "Medicina General" },
          { time: "11:00 AM", specialty: "Pediatría" }
        ],
        [
          { time: "09:00 AM", specialty: "Cardiología" },
          { time: "03:30 PM", specialty: "Dermatología" }
        ],
        [
          { time: "10:00 AM", specialty: "Oftalmología" }
        ],
        [
          { time: "08:00 AM", specialty: "Medicina General" },
          { time: "04:00 PM", specialty: "Odontología" }
        ],
        [
          { time: "09:30 AM", specialty: "Dermatología" }
        ],
        [
          { time: "09:00 AM", specialty: "Medicina General" }
        ]
      ]
    },
    {
      weekLabel: "SEM 2:",
      days: [
        [
          { time: "09:00 AM", specialty: "Dermatología" }
        ],
        [
          { time: "08:30 AM", specialty: "Medicina General" },
          { time: "02:30 PM", specialty: "Oftalmología" }
        ],
        [
          { time: "10:30 AM", specialty: "Cardiología" }
        ],
        [
          { time: "09:30 AM", specialty: "Cardiología" },
          { time: "04:30 PM", specialty: "Pediatría" }
        ],
        [
          { time: "11:00 AM", specialty: "Odontología" }
        ],
        [
          { time: "10:00 AM", specialty: "Medicina General" }
        ]
      ]
    },
    {
      weekLabel: "SEM 3:",
      days: [
        [
          { time: "08:00 AM", specialty: "Cardiología" },
          { time: "03:00 PM", specialty: "Medicina General" }
        ],
        [
          { time: "10:00 AM", specialty: "Pediatría" }
        ],
        [
          { time: "09:00 AM", specialty: "Dermatología" },
          { time: "04:00 PM", specialty: "Oftalmología" }
        ],
        [
          { time: "08:30 AM", specialty: "Medicina General" }
        ],
        [
          { time: "10:30 AM", specialty: "Cardiología" }
        ],
        [
          { time: "09:30 AM", specialty: "Odontología" }
        ]
      ]
    },
    {
      weekLabel: "SEM 4:",
      days: [
        [
          { time: "09:30 AM", specialty: "Oftalmología" }
        ],
        [
          { time: "08:30 AM", specialty: "Medicina General" }
        ],
        [
          { time: "11:00 AM", specialty: "Cardiología" },
          { time: "03:30 PM", specialty: "Dermatología" }
        ],
        [
          { time: "10:00 AM", specialty: "Odontología" }
        ],
        [
          { time: "08:30 AM", specialty: "Pediatría" },
          { time: "02:00 PM", specialty: "Medicina General" }
        ],
        [
          { time: "09:00 AM", specialty: "Cardiología" }
        ]
      ]
    }
  ];

  const renderScheduleGrid = (monthName) => {
    selectedMonthDisplay.textContent = `${monthName} 2026`;
    weeksContainer.innerHTML = "";

    weeklyScheduleTemplate.forEach((week, weekIndex) => {
      const rowBlock = document.createElement("article");
      rowBlock.className = "row-block";

      const labelBox = document.createElement("div");
      labelBox.className = "row-label-box";
      const labelText = document.createElement("span");
      labelText.className = "row-label-text";
      labelText.textContent = week.weekLabel;
      labelBox.appendChild(labelText);

      const sixCols = document.createElement("div");
      sixCols.className = "week-six-cols";

      daysOfWeek.forEach((dayName, dayIndex) => {
        const dayCol = document.createElement("div");
        dayCol.className = "day-column";

        const dayHeader = document.createElement("div");
        dayHeader.className = "day-column-header";
        dayHeader.textContent = dayName;

        const slotsWrap = document.createElement("div");
        slotsWrap.className = "day-slots";

        const dayNumber = weekIndex * 7 + dayIndex + 1;
        const slots = week.days[dayIndex] || [];

        slots.forEach((slot) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "slot-trigger";

          const timeSpan = document.createElement("span");
          timeSpan.className = "slot-time";
          timeSpan.textContent = slot.time;

          const specSpan = document.createElement("span");
          specSpan.className = "slot-specialty";
          specSpan.textContent = slot.specialty;

          btn.appendChild(timeSpan);
          btn.appendChild(specSpan);

          btn.addEventListener("click", () => {
            bookingSpecialtySelect.value = slot.specialty;
            bookingDatetimeInput.value = `${dayName} ${dayNumber} de ${monthName} - ${slot.time}`;
            switchView("reservas");
            setTimeout(() => bookingReasonInput.focus(), 200);
          });

          slotsWrap.appendChild(btn);
        });

        dayCol.appendChild(dayHeader);
        dayCol.appendChild(slotsWrap);
        sixCols.appendChild(dayCol);
      });

      rowBlock.appendChild(labelBox);
      rowBlock.appendChild(sixCols);
      weeksContainer.appendChild(rowBlock);
    });
  };

  renderScheduleGrid(monthSelect.value);

  monthSelect.addEventListener("change", () => {
    renderScheduleGrid(monthSelect.value);
  });

  /* ========================================================================
     5. VISTA 2: AVISOS Y ACTUALIZACIÓN DEL CONTADOR EN EL HEADER
     ======================================================================== */
  const navUnreadCount = document.getElementById("nav-unread-count");
  const markAllReadBtn = document.getElementById("mark-all-read-btn");
  const newNoticesList = document.getElementById("new-notices-list");

  const updateUnreadCounter = () => {
    const unreadItems = newNoticesList.querySelectorAll(".notice-entry.is-unread");
    const count = unreadItems.length;
    navUnreadCount.textContent = String(count);

    if (count === 0) {
      markAllReadBtn.disabled = true;
      markAllReadBtn.textContent = "Todos los avisos revisados";
    }
  };

  const markNoticeAsRead = (entry) => {
    if (!entry || !entry.classList.contains("is-unread")) return;
    entry.classList.remove("is-unread");

    const actionBtn = entry.querySelector(".notice-read-btn");
    if (actionBtn) {
      const stateSpan = document.createElement("span");
      stateSpan.className = "notice-state-text";
      stateSpan.textContent = "Revisado";
      actionBtn.replaceWith(stateSpan);
    }

    updateUnreadCounter();
  };

  newNoticesList.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-mark-read]");
    if (!btn) return;
    const entry = btn.closest(".notice-entry");
    markNoticeAsRead(entry);
  });

  markAllReadBtn.addEventListener("click", () => {
    const unreadEntries = newNoticesList.querySelectorAll(".notice-entry.is-unread");
    unreadEntries.forEach((entry) => markNoticeAsRead(entry));
  });

  /* ========================================================================
     6. VISTA 3: RESERVAS (VALIDACIÓN + LISTADO DE CITAS AGENDADAS)
     ======================================================================== */
  const bookingForm = document.getElementById("booking-form");
  const specialtyError = document.getElementById("specialty-error");
  const datetimeError = document.getElementById("datetime-error");
  const reasonError = document.getElementById("reason-error");
  const bookingFeedback = document.getElementById("booking-feedback");
  const bookedList = document.getElementById("booked-list");

  const scheduledAppointments = [
    {
      id: "cita-1",
      specialty: "Cardiología",
      datetime: "Jueves 17 de Diciembre - 09:30 AM",
      reason: "Control preventivo semestral"
    }
  ];

  const renderBookedAppointments = () => {
    bookedList.innerHTML = "";
    if (scheduledAppointments.length === 0) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "booked-item-meta";
      emptyLi.textContent = "Aún no tienes citas agendadas.";
      bookedList.appendChild(emptyLi);
      return;
    }

    scheduledAppointments.forEach((item) => {
      const li = document.createElement("li");
      li.className = "booked-item";

      const info = document.createElement("div");
      const title = document.createElement("p");
      title.className = "booked-item-title";
      title.textContent = item.specialty;

      const meta = document.createElement("p");
      meta.className = "booked-item-meta";
      meta.textContent = `${item.datetime} · Motivo: ${item.reason}`;

      info.appendChild(title);
      info.appendChild(meta);

      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "cancel-item-btn";
      cancelBtn.textContent = "Anular";
      cancelBtn.addEventListener("click", () => {
        const index = scheduledAppointments.findIndex((appt) => appt.id === item.id);
        if (index !== -1) {
          scheduledAppointments.splice(index, 1);
          renderBookedAppointments();
        }
      });

      li.appendChild(info);
      li.appendChild(cancelBtn);
      bookedList.appendChild(li);
    });
  };

  renderBookedAppointments();

  const setFieldError = (control, errorEl, message) => {
    control.setAttribute("aria-invalid", "true");
    errorEl.textContent = message;
  };

  const clearFieldError = (control, errorEl) => {
    control.setAttribute("aria-invalid", "false");
    errorEl.textContent = "";
  };

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    bookingFeedback.hidden = true;

    const specialtyVal = bookingSpecialtySelect.value.trim();
    const datetimeVal = bookingDatetimeInput.value.trim();
    const reasonVal = bookingReasonInput.value.trim();

    let isValid = true;

    if (!specialtyVal) {
      setFieldError(bookingSpecialtySelect, specialtyError, "Selecciona una especialidad médica.");
      isValid = false;
    } else {
      clearFieldError(bookingSpecialtySelect, specialtyError);
    }

    if (datetimeVal.length < 5) {
      setFieldError(bookingDatetimeInput, datetimeError, "Indica la fecha y hora de tu consulta.");
      isValid = false;
    } else {
      clearFieldError(bookingDatetimeInput, datetimeError);
    }

    if (reasonVal.length < 5) {
      setFieldError(bookingReasonInput, reasonError, "Describe brevemente el motivo de tu cita (mínimo 5 caracteres).");
      isValid = false;
    } else {
      clearFieldError(bookingReasonInput, reasonError);
    }

    if (!isValid) return;

    scheduledAppointments.unshift({
      id: `cita-${Date.now()}`,
      specialty: specialtyVal,
      datetime: datetimeVal,
      reason: reasonVal
    });

    renderBookedAppointments();
    bookingForm.reset();

    bookingFeedback.textContent = `Reserva confirmada en ${specialtyVal} para ${datetimeVal}.`;
    bookingFeedback.hidden = false;
  });

  /* ========================================================================
     7. VISTA 4: FILTRO EN HISTORIAL MÉDICO
     ======================================================================== */
  const historyFilter = document.getElementById("history-specialty-filter");
  const historyItems = document.querySelectorAll(".history-item");

  historyFilter.addEventListener("change", () => {
    const selected = historyFilter.value;
    historyItems.forEach((item) => {
      const match = selected === "todas" || item.dataset.specialty === selected;
      item.hidden = !match;
    });
  });

  /* ========================================================================
     8. 3 BOTONES FLOTANTES Y MODALES SIMULADOS (ASESOR, CHAT, IA)
     ======================================================================== */
  const modals = {
    advisor: document.getElementById("modal-advisor"),
    chat: document.getElementById("modal-chat"),
    ai: document.getElementById("modal-ai")
  };

  let lastTriggerButton = null;

  const openModal = (modalEl, triggerBtn) => {
    Object.values(modals).forEach((m) => m.setAttribute("hidden", ""));
    lastTriggerButton = triggerBtn;
    modalEl.removeAttribute("hidden");
    const firstInput = modalEl.querySelector("input, textarea, button:not(.modal-close)");
    if (firstInput) firstInput.focus();
  };

  const closeAllModals = () => {
    Object.values(modals).forEach((m) => m.setAttribute("hidden", ""));
    if (lastTriggerButton) {
      lastTriggerButton.focus();
      lastTriggerButton = null;
    }
  };

  document.getElementById("fab-advisor").addEventListener("click", (e) => {
    openModal(modals.advisor, e.currentTarget);
  });

  document.getElementById("fab-chat").addEventListener("click", (e) => {
    openModal(modals.chat, e.currentTarget);
  });

  document.getElementById("fab-ai").addEventListener("click", (e) => {
    openModal(modals.ai, e.currentTarget);
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  Object.values(modals).forEach((backdrop) => {
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAllModals();
  });

  /* Interacción Modal Asesor */
  const requestCallbackBtn = document.getElementById("request-callback-btn");
  const advisorStatus = document.getElementById("advisor-status");

  requestCallbackBtn.addEventListener("click", () => {
    advisorStatus.textContent = "Solicitud enviada. El Lic. Diego Cáceres se comunicará a tu número registrado en menos de 5 minutos.";
  });

  /* Interacción Modal Chat */
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatFeed = document.getElementById("chat-feed");

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const messageText = chatInput.value.trim();
    if (!messageText) return;

    const userMsg = document.createElement("div");
    userMsg.className = "chat-msg is-user";
    const userP = document.createElement("p");
    userP.textContent = messageText;
    userMsg.appendChild(userP);
    chatFeed.appendChild(userMsg);

    chatInput.value = "";
    chatFeed.scrollTop = chatFeed.scrollHeight;

    setTimeout(() => {
      const replyMsg = document.createElement("div");
      replyMsg.className = "chat-msg is-agent";
      const replyP = document.createElement("p");
      replyP.textContent = "Gracias por escribirnos. Hemos verificado tu Carnet VT activo; puedes gestionar tu horario directamente en la pestaña Reservas o seguir escribiendo aquí.";
      replyMsg.appendChild(replyP);
      chatFeed.appendChild(replyMsg);
      chatFeed.scrollTop = chatFeed.scrollHeight;
    }, 450);
  });

  /* Interacción Modal Mini-Asistente IA */
  const aiForm = document.getElementById("ai-form");
  const aiSymptomsInput = document.getElementById("ai-symptoms-input");
  const aiResultBox = document.getElementById("ai-result-box");
  const aiResultSpecialty = document.getElementById("ai-result-specialty");
  const aiResultExplanation = document.getElementById("ai-result-explanation");
  const aiBookRecommendedBtn = document.getElementById("ai-book-recommended-btn");

  let recommendedSpecialty = "Medicina General";

  const evaluateSymptoms = (text) => {
    const normalized = text.toLowerCase();

    if (/pecho|coraz[oó]n|palpitaci|presi[oó]n|mareo/.test(normalized)) {
      return {
        specialty: "Cardiología",
        explanation: "Por los síntomas cardiovasculares mencionados, recomendamos una evaluación con Cardiología para control de presión y ritmo cardíaco."
      };
    }
    if (/piel|mancha|alergia|sarpullido|acn[eé]|lunar|picaz[oó]n/.test(normalized)) {
      return {
        specialty: "Dermatología",
        explanation: "Las molestias cutáneas requieren valoración clínica en Dermatología para indicar el tratamiento tópico adecuado."
      };
    }
    if (/ojo|vista|visi[oó]n|borros|lente|lagrimeo/.test(normalized)) {
      return {
        specialty: "Oftalmología",
        explanation: "Para síntomas oculares o fatiga visual, la especialidad indicada es Oftalmología."
      };
    }
    if (/diente|muela|enc[ií]a|caries|mand[ií]bula/.test(normalized)) {
      return {
        specialty: "Odontología",
        explanation: "Para dolor dental o revisión bucal preventiva, te sugerimos agendar en Odontología."
      };
    }
    if (/ni[ñn]o|ni[ñn]a|beb[eé]|hijo|hija|pediatr/.test(normalized)) {
      return {
        specialty: "Pediatría",
        explanation: "Para atención infantil y control de crecimiento, recomendamos consulta en Pediatría."
      };
    }

    return {
      specialty: "Medicina General",
      explanation: "Para una evaluación clínica inicial integral y derivación precisa si hace falta, te recomendamos iniciar con Medicina General."
    };
  };

  aiForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const symptoms = aiSymptomsInput.value.trim();
    if (!symptoms) return;

    const recommendation = evaluateSymptoms(symptoms);
    recommendedSpecialty = recommendation.specialty;

    aiResultSpecialty.textContent = `Especialidad recomendada: ${recommendation.specialty}`;
    aiResultExplanation.textContent = recommendation.explanation;
    aiResultBox.hidden = false;
  });

  aiBookRecommendedBtn.addEventListener("click", () => {
    bookingSpecialtySelect.value = recommendedSpecialty;
    bookingReasonInput.value = aiSymptomsInput.value.trim();
    closeAllModals();
    switchView("reservas");
    setTimeout(() => bookingDatetimeInput.focus(), 200);
  });
});
