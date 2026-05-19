(function attachShvasaUI() {
  const CRISIS_KEYWORDS = [
    "suicide",
    "kill myself",
    "hurt myself",
    "harm myself",
    "self harm",
    "end my life",
    "i want to die",
    "i do not want to live",
    "overdose",
    "cut myself"
  ];

  const navItems = [
    { key: "dashboard", label: "Home", href: "/pages/dashboard.html", icon: "home", matchKeys: ["dashboard"] },
    { key: "progress", label: "Journal", href: "/pages/progress.html", icon: "book", matchKeys: ["progress"] },
    { key: "calm", label: "Tools", href: "/pages/calm.html", icon: "grid", matchKeys: ["calm", "contacts"] },
    { key: "settings", label: "Me", href: "/pages/settings.html", icon: "user", matchKeys: ["settings"] }
  ];

  const iconLibrary = {
    lotus:
      '<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="shvasa-ring" x1="60" y1="10" x2="60" y2="110" gradientUnits="userSpaceOnUse"><stop stop-color="#F5E8D8"/><stop offset="0.48" stop-color="#D9B999"/><stop offset="1" stop-color="#BA9A7E"/></linearGradient><linearGradient id="shvasa-lotus" x1="60" y1="30" x2="60" y2="93" gradientUnits="userSpaceOnUse"><stop stop-color="#F5EADF"/><stop offset="1" stop-color="#D8B898"/></linearGradient><radialGradient id="chakra-violet" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(60 23) rotate(90) scale(5.2)"><stop stop-color="#FFF8FF"/><stop offset="0.45" stop-color="#C88BFF"/><stop offset="1" stop-color="#8D63C8"/></radialGradient><radialGradient id="chakra-indigo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(60 36) rotate(90) scale(5.2)"><stop stop-color="#FCFEFF"/><stop offset="0.45" stop-color="#98A0FF"/><stop offset="1" stop-color="#656BC5"/></radialGradient><radialGradient id="chakra-blue" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(60 49) rotate(90) scale(5.2)"><stop stop-color="#F9FEFF"/><stop offset="0.45" stop-color="#8FE5FF"/><stop offset="1" stop-color="#5CB6D1"/></radialGradient><radialGradient id="chakra-green" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(60 62) rotate(90) scale(5.2)"><stop stop-color="#FBFFF8"/><stop offset="0.45" stop-color="#A4E29B"/><stop offset="1" stop-color="#6FB168"/></radialGradient><radialGradient id="chakra-yellow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(60 75) rotate(90) scale(5.2)"><stop stop-color="#FFFDF6"/><stop offset="0.45" stop-color="#FFD774"/><stop offset="1" stop-color="#D1A94D"/></radialGradient><radialGradient id="chakra-orange" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(60 88) rotate(90) scale(5.2)"><stop stop-color="#FFF8F2"/><stop offset="0.45" stop-color="#FFBD69"/><stop offset="1" stop-color="#D89546"/></radialGradient><radialGradient id="chakra-rose" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(60 101) rotate(90) scale(5.2)"><stop stop-color="#FFF7F8"/><stop offset="0.45" stop-color="#FF9BAE"/><stop offset="1" stop-color="#D56A81"/></radialGradient></defs><circle cx="60" cy="60" r="43.5" stroke="url(#shvasa-ring)" stroke-width="1.5" opacity="0.95"/><path d="M28 61C28 39.9 42.3 22.8 62.1 18.7" stroke="url(#shvasa-ring)" stroke-width="1.5" stroke-linecap="round" opacity="0.95"/><path d="M92 61C92 39.9 77.7 22.8 57.9 18.7" stroke="url(#shvasa-ring)" stroke-width="1.5" stroke-linecap="round" opacity="0.95"/><path d="M46.2 101.4C50 103.1 54.1 104 58.4 104.2" stroke="url(#shvasa-ring)" stroke-width="1.5" stroke-linecap="round" opacity="0.95"/><path d="M73.8 101.4C70 103.1 65.9 104 61.6 104.2" stroke="url(#shvasa-ring)" stroke-width="1.5" stroke-linecap="round" opacity="0.95"/><circle cx="60" cy="60" r="34.5" stroke="url(#shvasa-ring)" stroke-width="1" stroke-dasharray="1.2 5.2" opacity="0.48"/><path d="M60 13.6L61.9 18.1L66.4 20L61.9 21.9L60 26.4L58.1 21.9L53.6 20L58.1 18.1L60 13.6Z" fill="url(#shvasa-ring)"/><path d="M60 104.4L61.6 108.2L65.4 109.8L61.6 111.4L60 115.2L58.4 111.4L54.6 109.8L58.4 108.2L60 104.4Z" fill="url(#shvasa-ring)" opacity="0.9"/><path d="M22.5 58.4L24 61.8L27.4 63.3L24 64.8L22.5 68.2L21 64.8L17.6 63.3L21 61.8L22.5 58.4Z" fill="url(#shvasa-ring)" opacity="0.88"/><path d="M97.5 58.4L99 61.8L102.4 63.3L99 64.8L97.5 68.2L96 64.8L92.6 63.3L96 61.8L97.5 58.4Z" fill="url(#shvasa-ring)" opacity="0.88"/><path d="M60 27V101" stroke="url(#shvasa-ring)" stroke-width="1.35" stroke-linecap="round" opacity="0.7"/><path d="M60 101.4C56.7 92.6 50.6 87.2 41.6 85.1C44.8 91.3 49.7 95.7 56.4 98.1" stroke="url(#shvasa-lotus)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/><path d="M60 101.4C63.3 92.6 69.4 87.2 78.4 85.1C75.2 91.3 70.3 95.7 63.6 98.1" stroke="url(#shvasa-lotus)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/><path d="M60 96.6C55.1 82.4 45.4 72.6 31.3 67.2C36.7 82 46.3 91.8 60 96.6Z" stroke="url(#shvasa-lotus)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/><path d="M60 96.6C64.9 82.4 74.6 72.6 88.7 67.2C83.3 82 73.7 91.8 60 96.6Z" stroke="url(#shvasa-lotus)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/><path d="M60 91.2C56 74.1 49.2 62 39.4 54.8C40.4 70.5 47.3 82.6 60 91.2Z" stroke="url(#shvasa-lotus)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/><path d="M60 91.2C64 74.1 70.8 62 80.6 54.8C79.6 70.5 72.7 82.6 60 91.2Z" stroke="url(#shvasa-lotus)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/><path d="M60 85.8C58.2 66.3 58.2 53.4 60 47.1C61.8 53.4 61.8 66.3 60 85.8Z" stroke="url(#shvasa-lotus)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/><circle cx="60" cy="23" r="3.8" fill="url(#chakra-violet)"/><circle cx="60" cy="36" r="3.8" fill="url(#chakra-indigo)"/><circle cx="60" cy="49" r="3.8" fill="url(#chakra-blue)"/><circle cx="60" cy="62" r="3.8" fill="url(#chakra-green)"/><circle cx="60" cy="75" r="3.8" fill="url(#chakra-yellow)"/><circle cx="60" cy="88" r="3.8" fill="url(#chakra-orange)"/><circle cx="60" cy="101" r="3.8" fill="url(#chakra-rose)"/><path d="M60 20.4L61 22.5L63.1 23.5L61 24.5L60 26.6L59 24.5L56.9 23.5L59 22.5L60 20.4Z" fill="#FFF7FF"/><path d="M60 33.4L61 35.5L63.1 36.5L61 37.5L60 39.6L59 37.5L56.9 36.5L59 35.5L60 33.4Z" fill="#F8FBFF"/><path d="M60 46.4L61 48.5L63.1 49.5L61 50.5L60 52.6L59 50.5L56.9 49.5L59 48.5L60 46.4Z" fill="#F5FDFF"/><path d="M60 59.4L61 61.5L63.1 62.5L61 63.5L60 65.6L59 63.5L56.9 62.5L59 61.5L60 59.4Z" fill="#FBFFF8"/><path d="M60 72.4L61 74.5L63.1 75.5L61 76.5L60 78.6L59 76.5L56.9 75.5L59 74.5L60 72.4Z" fill="#FFFDF5"/><path d="M60 85.4L61 87.5L63.1 88.5L61 89.5L60 91.6L59 89.5L56.9 88.5L59 87.5L60 85.4Z" fill="#FFF8F3"/><path d="M60 98.4L61 100.5L63.1 101.5L61 102.5L60 104.6L59 102.5L56.9 101.5L59 100.5L60 98.4Z" fill="#FFF7F8"/></svg>',
    home:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 10.5 8.5-6.5 8.5 6.5"></path><path d="M6 9.4V20h12V9.4"></path></svg>',
    book:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H20v15.5A2.5 2.5 0 0 0 17.5 17H4z"></path><path d="M6.5 4A2.5 2.5 0 0 0 4 6.5V20"></path></svg>',
    grid:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6" height="6" rx="1.5"></rect><rect x="14" y="4" width="6" height="6" rx="1.5"></rect><rect x="4" y="14" width="6" height="6" rx="1.5"></rect><rect x="14" y="14" width="6" height="6" rx="1.5"></rect></svg>',
    user:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20a6 6 0 0 0-12 0"></path><circle cx="12" cy="9" r="3.5"></circle></svg>',
    menu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7.5h16"></path><path d="M4 12h12"></path><path d="M4 16.5h16"></path></svg>',
    bell:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M15 17H5.5a1 1 0 0 1-.8-1.6L6 13.7V10a6 6 0 0 1 12 0v3.7l1.3 1.7a1 1 0 0 1-.8 1.6H15"></path><path d="M10 19a2 2 0 0 0 4 0"></path></svg>',
    info:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 10v6"></path><path d="M12 7h.01"></path></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m6 6 12 12"></path><path d="M18 6 6 18"></path></svg>',
    music:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V7.5L19 5v10.5"></path><circle cx="6.5" cy="18" r="2.5"></circle><circle cx="16.5" cy="15.5" r="2.5"></circle></svg>',
    play:
      '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M8 6.5c0-1.16 1.26-1.88 2.26-1.28l8.56 5.5c.95.61.95 1.95 0 2.56l-8.56 5.5C9.26 19.38 8 18.66 8 17.5v-11Z"/></svg>',
    pause:
      '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><rect x="7" y="5" width="4" height="14" rx="1.5"/><rect x="13" y="5" width="4" height="14" rx="1.5"/></svg>',
    back:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 5.5-7 6.5 7 6.5"></path></svg>',
    chevron:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m10 6 6 6-6 6"></path></svg>',
    heart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.4A4 4 0 0 1 19 10c0 5.7-7 10-7 10Z"></path></svg>',
    breath:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 13.5c2.8 0 2.8-4 5.6-4 2.8 0 2.8 4 5.6 4 2.8 0 2.8-4 5.6-4"></path><path d="M3 9.5c2.2 0 2.2-3 4.4-3 2.2 0 2.2 3 4.4 3"></path></svg>',
    spiral:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 6a6 6 0 1 0 6 6 3 3 0 1 1-3-3"></path></svg>',
    homeSafe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m4 11 8-6 8 6"></path><path d="M6 10v9h12v-9"></path><path d="m10 12 2 2 4-4"></path></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6.5V12c0 5 3.1 8.1 7 9 3.9-.9 7-4 7-9V6.5L12 3Z"></path></svg>',
    moon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 1 1 11.5 4a6.8 6.8 0 0 0 8.5 10.5Z"></path></svg>',
    compass:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"></circle><path d="m10 14 1.5-4.5L16 8l-1.5 4.5L10 14Z"></path></svg>',
    drop:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3 4 5.5 7 5.5 10a5.5 5.5 0 1 1-11 0c0-3 2.5-6 5.5-10Z"></path></svg>',
    people:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16 19a4 4 0 0 0-8 0"></path><circle cx="12" cy="9" r="3"></circle></svg>',
    logout:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 7V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2"></path><path d="M10 12h11"></path><path d="m18 7 5 5-5 5"></path></svg>',
    spark:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 1.5 4.7L18 8.4l-4.5 1.7L12 15l-1.5-4.9L6 8.4l4.5-1.7L12 2Z"></path></svg>',
    dune:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16c1.8-1.7 3.8-2.5 6-2.5s4.4.8 6.5 2.5c1.6 1.3 3.4 2 5.5 2"></path><path d="M3 11c1.4-1.2 3-1.8 4.8-1.8 2.1 0 3.9.8 5.6 2.3"></path></svg>',
    rain:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 17a4.5 4.5 0 1 1 .4-9A6 6 0 0 1 19.2 9 3.8 3.8 0 1 1 19 17Z"></path><path d="m9 19-1 2"></path><path d="m13 19-1 2"></path></svg>',
    wave:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 14c2.5 0 2.5-4 5-4s2.5 4 5 4 2.5-4 5-4 2.5 4 5 4"></path></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4 10-10"></path></svg>'
  };

  let activePanelCleanup = null;
  let activePanelKey = "";
  let soundPanelHandler = null;

  const getIcon = (name, className = "") =>
    `<span class="inline-icon ${className}" aria-hidden="true">${iconLibrary[name] || iconLibrary.spark}</span>`;

  const escapeHtml = (value) =>
    String(value || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const ensureToastRoot = () => {
    let root = document.getElementById("toast-root");

    if (!root) {
      root = document.createElement("div");
      root.id = "toast-root";
      document.body.appendChild(root);
    }

    root.className = "fixed inset-x-4 bottom-4 z-[70] space-y-3 md:left-auto md:right-6 md:w-96";

    return root;
  };

  const showToast = (message, type = "info") => {
    const palette = {
      info: "border-white/60 bg-white/90 text-slate-800",
      success: "border-emerald-200 bg-emerald-50 text-emerald-900",
      error: "border-rose-200 bg-rose-50 text-rose-900"
    };

    const toast = document.createElement("div");
    toast.className = `toast-slide rounded-[1.65rem] border px-4 py-3 text-sm font-medium shadow-xl backdrop-blur ${palette[type] || palette.info}`;
    toast.innerHTML = `
      <div class="flex items-start gap-3">
        <span class="calm-option-icon h-10 w-10 shrink-0">${getIcon(type === "error" ? "shield" : type === "success" ? "check" : "spark")}</span>
        <p class="pt-1 leading-6">${escapeHtml(message)}</p>
      </div>
    `;
    ensureToastRoot().appendChild(toast);

    window.setTimeout(() => {
      toast.remove();
    }, 3200);
  };

  const ensurePanelRoot = () => {
    let root = document.getElementById("panel-root");

    if (!root) {
      root = document.createElement("div");
      root.id = "panel-root";
      document.body.appendChild(root);
    }

    return root;
  };

  const handlePanelKeydown = (event) => {
    if (event.key === "Escape") {
      closePanel();
    }
  };

  function closePanel() {
    const root = document.getElementById("panel-root");

    if (!root) {
      return;
    }

    document.body.classList.remove("is-sheet-open");
    document.removeEventListener("keydown", handlePanelKeydown);

    if (typeof activePanelCleanup === "function") {
      activePanelCleanup();
    }

    activePanelCleanup = null;
    activePanelKey = "";
    root.innerHTML = "";
  }

  const openPanel = ({ key = "", eyebrow = "", title = "", description = "", bodyHtml = "", actions = [], mount = null, className = "" }) => {
    if (key && activePanelKey === key) {
      closePanel();
      return;
    }

    closePanel();
    activePanelKey = key;

    const root = ensurePanelRoot();
    root.innerHTML = `
      <div class="ui-sheet-root">
        <button type="button" class="ui-sheet-backdrop" data-sheet-close aria-label="Close panel"></button>
        <div class="ui-sheet-shell">
          <section class="ui-sheet ${className}" data-sheet>
            <div class="ui-sheet-header">
              <div class="ui-sheet-heading">
                ${eyebrow ? `<p class="ui-sheet-eyebrow">${escapeHtml(eyebrow)}</p>` : ""}
                ${title ? `<h2 class="ui-sheet-title display-font">${escapeHtml(title)}</h2>` : ""}
                ${description ? `<p class="ui-sheet-description">${escapeHtml(description)}</p>` : ""}
              </div>
              <button type="button" class="icon-button ui-sheet-close" data-sheet-close aria-label="Close panel">${getIcon("close")}</button>
            </div>
            <div class="ui-sheet-content" data-sheet-content>${bodyHtml}</div>
            ${
              actions.length
                ? `<div class="ui-sheet-actions">
                    ${actions
                      .map(
                        (action, index) => `
                          <button type="button" data-sheet-action="${index}" class="ui-sheet-action ${action.variant ? `is-${action.variant}` : ""}">
                            <span class="ui-sheet-action-icon">${getIcon(action.icon || "spark")}</span>
                            <span class="ui-sheet-action-copy">
                              <span class="ui-sheet-action-label">${escapeHtml(action.label)}</span>
                              ${action.description ? `<span class="ui-sheet-action-description">${escapeHtml(action.description)}</span>` : ""}
                            </span>
                            ${action.trailing === false ? "" : `<span class="ui-sheet-action-trail">${getIcon(action.trailingIcon || "chevron")}</span>`}
                          </button>
                        `
                      )
                      .join("")}
                  </div>`
                : ""
            }
          </section>
        </div>
      </div>
    `;

    document.body.classList.add("is-sheet-open");
    document.removeEventListener("keydown", handlePanelKeydown);
    document.addEventListener("keydown", handlePanelKeydown);

    root.querySelectorAll("[data-sheet-close]").forEach((button) => {
      button.addEventListener("click", closePanel);
    });

    root.querySelectorAll("[data-sheet-action]").forEach((button) => {
      button.addEventListener("click", async () => {
        const action = actions[Number(button.dataset.sheetAction)];

        if (!action) {
          return;
        }

        try {
          if (typeof action.onClick === "function") {
            await action.onClick({ closePanel, openPanel, showToast });
          }

          if (action.keepOpen) {
            return;
          }

          if (action.href) {
            closePanel();
            window.location.href = action.href;
            return;
          }

          closePanel();
        } catch (error) {
          showToast(error.message || "Something went wrong.", "error");
        }
      });
    });

    if (typeof mount === "function") {
      const cleanup = mount({
        root,
        panel: root.querySelector("[data-sheet]"),
        content: root.querySelector("[data-sheet-content]"),
        closePanel,
        getIcon,
        showToast
      });
      activePanelCleanup = typeof cleanup === "function" ? cleanup : null;
    }
  };

  const getFriendlyName = () => {
    const user = window.SafeMinuteApi?.getUser?.();
    const name = user?.preferredName || user?.name || "";
    return name ? name.split(" ")[0] : "You";
  };

  const openMenuSheet = () => {
    const name = getFriendlyName();

    openPanel({
      eyebrow: "Shvasa menu",
      title: "Keep the next step simple",
      description: `${name}, choose the place that feels most useful right now.`,
      actions: [
        {
          label: "Calm Me Now",
          description: "Start a short support flow right away.",
          href: "/pages/calm.html",
          icon: "heart",
          variant: "primary"
        },
        {
          label: "Trusted contacts",
          description: "Save or copy a message to someone safe.",
          href: "/pages/contacts.html",
          icon: "people"
        },
        {
          label: "Sand garden",
          description: "Use a tactile visual reset when words feel like too much.",
          href: "/pages/sand-therapy.html?mode=reset",
          icon: "dune"
        },
        {
          label: "Journal and progress",
          description: "See what time, trigger, or practice shows up most.",
          href: "/pages/progress.html",
          icon: "book"
        },
        {
          label: "Settings",
          description: "Adjust motion, sleep focus, and your preferred home mode.",
          href: "/pages/settings.html",
          icon: "user"
        },
        {
          label: "Logout",
          description: "Sign out of Shvasa on this device.",
          icon: "logout",
          trailing: false,
          variant: "danger",
          onClick: async () => {
            await window.SafeMinuteApi.logout();
            window.location.href = "/pages/login.html";
          }
        }
      ]
    });
  };

  const openCheckInSheet = () => {
    openPanel({
      eyebrow: "Gentle check-in",
      title: "What would help most right now?",
      description: "This is a quick support tray, not a notification center.",
      bodyHtml: `
        <div class="ui-sheet-note">
          <p>Use this space when you want a soft nudge back into the app without searching around.</p>
        </div>
      `,
      actions: [
        {
          label: "Start Calm Me Now",
          description: "Go straight into a 60 to 180 second flow.",
          href: "/pages/calm.html",
          icon: "spark",
          variant: "primary"
        },
        {
          label: "Reach a trusted contact",
          description: "Open your contact list and ready-to-send messages.",
          href: "/pages/support-circle.html?mode=lonely",
          icon: "people"
        },
        {
          label: "Open sand garden",
          description: "Trace a calm pattern when you need a softer reset.",
          href: "/pages/sand-therapy.html?mode=gentle",
          icon: "dune"
        },
        {
          label: "Open journal",
          description: "Review what has been helping lately.",
          href: "/pages/progress.html",
          icon: "book"
        }
      ]
    });
  };

  const openCalmInfoSheet = () => {
    const page = document.body.dataset.page || "calm";
    const panelMap = {
      calm: {
        key: "info-calm",
        eyebrow: "How Shvasa works",
        title: "Pick the closest feeling, not the perfect one",
        description: "Shvasa matches the moment first, then guides you into the shortest helpful reset.",
        bodyHtml: `
          <div class="ui-sheet-list">
            <article class="ui-sheet-point">
              <span class="ui-sheet-point-icon">${getIcon("breath")}</span>
              <div>
                <h3>Breathing</h3>
                <p>Use this when your body feels loud, fast, or hard to settle.</p>
              </div>
            </article>
            <article class="ui-sheet-point">
              <span class="ui-sheet-point-icon">${getIcon("compass")}</span>
              <div>
                <h3>Grounding</h3>
                <p>Use this when panic makes the room feel far away or unreal.</p>
              </div>
            </article>
            <article class="ui-sheet-point">
              <span class="ui-sheet-point-icon">${getIcon("spark")}</span>
              <div>
                <h3>Thought reset</h3>
                <p>Use this when your mind is looping or work pressure feels too big.</p>
              </div>
            </article>
            <article class="ui-sheet-point">
              <span class="ui-sheet-point-icon">${getIcon("dune")}</span>
              <div>
                <h3>Sand garden</h3>
                <p>Use this when words feel tiring and you need a slower, visual reset.</p>
              </div>
            </article>
            <article class="ui-sheet-point">
              <span class="ui-sheet-point-icon">${getIcon("people")}</span>
              <div>
                <h3>Support reach-out</h3>
                <p>Use this when you want a ready message or a softer way to reach someone safe.</p>
              </div>
            </article>
          </div>
          <div class="ui-sheet-note">
            <p>Tap outside this panel or tap the info icon again to close it.</p>
          </div>
        `,
        actions: [
          {
            label: "Open trusted contacts",
            description: "Save people and copy a ready message.",
            href: "/pages/contacts.html",
            icon: "people"
          },
          {
            label: "Crisis support",
            description: "Use urgent human support resources right away.",
            href: "/pages/crisis-support.html",
            icon: "shield"
          }
        ]
      },
      grounding: {
        key: "info-grounding",
        eyebrow: "Grounding guide",
        title: "This is not a test. It is a return to the room.",
        description: "The goal is to notice what is real around you, not to get every step perfect.",
        bodyHtml: `
          <div class="ui-sheet-list">
            <article class="ui-sheet-point">
              <span class="ui-sheet-point-icon">${getIcon("compass")}</span>
              <div>
                <h3>One sense at a time</h3>
                <p>If your mind races ahead, come back to just the one sense shown on screen.</p>
              </div>
            </article>
            <article class="ui-sheet-point">
              <span class="ui-sheet-point-icon">${getIcon("spark")}</span>
              <div>
                <h3>Good-enough answers count</h3>
                <p>A shadow, cool air, a hum, or even a neutral taste all count here.</p>
              </div>
            </article>
            <article class="ui-sheet-point">
              <span class="ui-sheet-point-icon">${getIcon("shield")}</span>
              <div>
                <h3>Skip if needed</h3>
                <p>If a sense feels hard right now, skip it and keep the flow moving gently.</p>
              </div>
            </article>
          </div>
          <div class="ui-sheet-note">
            <p>Tap outside this panel or tap the info icon again to close it.</p>
          </div>
        `,
        actions: []
      },
      "thought-dump": {
        key: "info-thought-reset",
        eyebrow: "Reset guide",
        title: "Choose the closest answer and keep moving",
        description: "This flow is here to shrink overwhelm into one small next step.",
        bodyHtml: `
          <div class="ui-sheet-list">
            <article class="ui-sheet-point">
              <span class="ui-sheet-point-icon">${getIcon("spark")}</span>
              <div>
                <h3>Closest is enough</h3>
                <p>You do not need the perfect label. Pick the option that feels nearest.</p>
              </div>
            </article>
            <article class="ui-sheet-point">
              <span class="ui-sheet-point-icon">${getIcon("breath")}</span>
              <div>
                <h3>Small beats impressive</h3>
                <p>The best next step is the one your body can actually do in the next few minutes.</p>
              </div>
            </article>
            <article class="ui-sheet-point">
              <span class="ui-sheet-point-icon">${getIcon("dune")}</span>
              <div>
                <h3>Use sand garden if words feel heavy</h3>
                <p>You can switch into a quieter visual reset if thinking is becoming too loud.</p>
              </div>
            </article>
          </div>
          <div class="ui-sheet-note">
            <p>Tap outside this panel or tap the info icon again to close it.</p>
          </div>
        `,
        actions: []
      },
      "support-circle": {
        key: "info-support-circle",
        eyebrow: "Support guide",
        title: "You do not have to phrase this perfectly",
        description: "This space helps you reach out with less effort when words feel hard.",
        bodyHtml: `
          <div class="ui-sheet-list">
            <article class="ui-sheet-point">
              <span class="ui-sheet-point-icon">${getIcon("people")}</span>
              <div>
                <h3>Copy and send if needed</h3>
                <p>The message cards are meant to lower the effort of asking for company.</p>
              </div>
            </article>
            <article class="ui-sheet-point">
              <span class="ui-sheet-point-icon">${getIcon("shield")}</span>
              <div>
                <h3>You can ask for presence, not advice</h3>
                <p>It is okay to want someone with you without asking them to fix the moment.</p>
              </div>
            </article>
          </div>
          <div class="ui-sheet-note">
            <p>Tap outside this panel or tap the info icon again to close it.</p>
          </div>
        `,
        actions: []
      }
    };

    openPanel(panelMap[page] || panelMap.calm);
  };

  const bindTopbarActions = (topbar) => {
    topbar.querySelector('[data-topbar-action="menu"]')?.addEventListener("click", openMenuSheet);
    topbar.querySelector('[data-topbar-action="checkin"]')?.addEventListener("click", openCheckInSheet);
    topbar.querySelector('[data-topbar-action="info"]')?.addEventListener("click", openCalmInfoSheet);
    topbar.querySelector('[data-topbar-action="sound"]')?.addEventListener("click", () => {
      if (typeof soundPanelHandler === "function") {
        soundPanelHandler();
        return;
      }

      showToast("Calming audio is getting ready.", "info");
    });
  };

  const renderDashboardTopbar = (topbar) => {
    topbar.innerHTML = `
      <div class="topbar-minimal">
        <button type="button" class="icon-button" data-topbar-action="menu" aria-label="Open menu">${getIcon("menu")}</button>
        <div class="wordmark-wrap opacity-0 select-none">Shvasa</div>
        <button type="button" class="icon-button" data-topbar-action="checkin" aria-label="Open gentle check-in">${getIcon("bell")}</button>
      </div>
    `;
    bindTopbarActions(topbar);
  };

  const renderCalmTopbar = (topbar, backHref) => {
    topbar.innerHTML = `
      <div class="topbar-minimal">
        <a href="${backHref}" class="icon-button" aria-label="Back">${getIcon("back")}</a>
        <div class="wordmark-wrap opacity-0 select-none">Shvasa</div>
        <button type="button" class="icon-button" data-topbar-action="info" aria-label="How this flow works">${getIcon("info")}</button>
      </div>
    `;
    bindTopbarActions(topbar);
  };

  const renderBreathingTopbar = (topbar, backHref) => {
    topbar.innerHTML = `
      <div class="topbar-minimal">
        <a href="${backHref}" class="icon-button" aria-label="Close">${getIcon("close")}</a>
        <div class="wordmark-wrap opacity-0 select-none">Shvasa</div>
        <button type="button" class="icon-button" data-topbar-action="sound" aria-label="Open calming audio">${getIcon("music")}</button>
      </div>
    `;
    bindTopbarActions(topbar);
  };

  const renderDefaultTopbar = (topbar, { title, subtitle = "", backHref = "", showLogout = false, currentPage = "" }) => {
    topbar.innerHTML = `
      <div class="glass-card fade-up rounded-[2rem] px-5 py-4">
        <div class="flex items-start justify-between gap-4">
          <div class="flex items-start gap-3">
            ${
              backHref
                ? `<a href="${backHref}" class="icon-button" aria-label="Back">${getIcon("back")}</a>`
                : `<a href="${currentPage === "dashboard" ? "#" : "/pages/dashboard.html"}" class="lotus-halo h-12 w-12">${getIcon("lotus")}</a>`
            }
            <div>
              <p class="brand-label text-[10px]">${backHref ? "Return softly" : "Shvasa"}</p>
              <p class="display-font text-[2rem] leading-none font-semibold text-slate-950">${escapeHtml(title)}</p>
              <p class="mt-1 max-w-xl text-sm text-slate-600">${escapeHtml(subtitle)}</p>
            </div>
          </div>
          ${
            showLogout
              ? `<button type="button" data-logout class="secondary-button inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-slate-700">${getIcon("logout")}<span>Logout</span></button>`
              : `<div class="surface-chip hidden items-center gap-2 rounded-full px-4 py-3 text-xs font-semibold text-slate-500 md:inline-flex">${getIcon("spark")}<span>You are safe</span></div>`
          }
        </div>
      </div>
    `;
  };

  const renderTopbar = ({ title, subtitle = "", backHref = "", showLogout = false, currentPage = "" }) => {
    const topbar = document.querySelector("[data-topbar]");

    if (!topbar) {
      return;
    }

    if (currentPage === "dashboard") {
      renderDashboardTopbar(topbar);
      return;
    }

    if (currentPage === "calm") {
      renderCalmTopbar(topbar, backHref || "/pages/dashboard.html");
      return;
    }

    if (currentPage === "breathing") {
      renderBreathingTopbar(topbar, backHref || "/pages/calm.html");
      return;
    }

    renderDefaultTopbar(topbar, {
      title,
      subtitle,
      backHref,
      showLogout,
      currentPage
    });

    const logoutButton = topbar.querySelector("[data-logout]");

    if (logoutButton) {
      logoutButton.addEventListener("click", async () => {
        try {
          await window.SafeMinuteApi.logout();
          window.location.href = "/pages/login.html";
        } catch (error) {
          showToast(error.message, "error");
        }
      });
    }
  };

  const renderBottomNav = (currentPage) => {
    const navRoot = document.querySelector("[data-bottom-nav]");

    if (!navRoot) {
      return;
    }

    navRoot.innerHTML = `
      <nav class="nav-shell fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-md items-center justify-between rounded-[1.8rem] px-3 py-3">
        ${navItems
          .map((item) => {
            const isActive = item.matchKeys.includes(currentPage);
            return `
              <a href="${item.href}" class="nav-link ${isActive ? "is-active" : ""} flex min-w-[66px] flex-col items-center gap-1 rounded-[1.3rem] px-3 py-2 text-[11px] font-semibold transition hover:-translate-y-0.5">
                <span class="nav-icon">${getIcon(item.icon)}</span>
                <span>${escapeHtml(item.label)}</span>
              </a>
            `;
          })
          .join("")}
      </nav>
    `;
  };

  const setButtonLoading = (button, isLoading, label = "Working...") => {
    if (!button) {
      return;
    }

    if (!button.dataset.originalLabel) {
      button.dataset.originalLabel = button.innerHTML;
    }

    button.disabled = isLoading;
    button.classList.toggle("opacity-75", isLoading);
    button.classList.toggle("cursor-not-allowed", isLoading);
    button.innerHTML = isLoading ? escapeHtml(label) : button.dataset.originalLabel;
  };

  const renderSkeleton = (container, rows = 3) => {
    if (!container) {
      return;
    }

    container.innerHTML = Array.from({ length: rows })
      .map(
        () => `
          <div class="glass-card rounded-[1.75rem] p-4">
            <div class="skeleton h-4 w-1/3 rounded-full"></div>
            <div class="skeleton mt-4 h-4 w-full rounded-full"></div>
            <div class="skeleton mt-3 h-4 w-2/3 rounded-full"></div>
          </div>
        `
      )
      .join("");
  };

  const formatDateTime = (value) =>
    new Date(value).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });

  const getQueryParam = (key) => new URLSearchParams(window.location.search).get(key);

  const copyText = async (value) => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
    } else {
      const helper = document.createElement("textarea");
      helper.value = value;
      helper.setAttribute("readonly", "readonly");
      helper.style.position = "absolute";
      helper.style.left = "-9999px";
      document.body.appendChild(helper);
      helper.select();
      document.execCommand("copy");
      helper.remove();
    }

    showToast("Copied to clipboard.", "success");
  };

  const containsCrisisLanguage = (input) => {
    const text = String(input || "").toLowerCase().replace(/\s+/g, " ").trim();
    return CRISIS_KEYWORDS.some((keyword) => text.includes(keyword));
  };

  const setSoundPanelHandler = (handler) => {
    soundPanelHandler = handler;
  };

  window.SafeMinuteUI = {
    closePanel,
    containsCrisisLanguage,
    copyText,
    escapeHtml,
    formatDateTime,
    getIcon,
    getQueryParam,
    openPanel,
    renderBottomNav,
    renderSkeleton,
    renderTopbar,
    setButtonLoading,
    setSoundPanelHandler,
    showToast
  };
})();
