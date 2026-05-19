document.addEventListener("DOMContentLoaded", async () => {
  if (document.body.dataset.page !== "calm") {
    return;
  }

  const user = await window.SafeMinuteApi.ensureAuthenticated();

  if (!user) {
    return;
  }

  window.SafeMinuteUI.renderTopbar({
    title: "What are you feeling right now?",
    subtitle: "You're not alone.",
    backHref: "/pages/dashboard.html",
    currentPage: "calm"
  });
  window.SafeMinuteUI.renderBottomNav("calm");

  const optionIcons = {
    heart_racing: "heart",
    overthinking: "spiral",
    panic: "compass",
    crying: "drop",
    lonely: "people",
    cannot_sleep: "moon",
    work_stress: "spark",
    unsure: "shield"
  };

  document.querySelectorAll("[data-calm-icon]").forEach((node) => {
    node.innerHTML = window.SafeMinuteUI.getIcon(node.dataset.calmIcon);
  });

  document.querySelectorAll("[data-calm-option-icon]").forEach((node) => {
    node.innerHTML = window.SafeMinuteUI.getIcon(optionIcons[node.dataset.calmOptionIcon] || "spark");
  });

  document.querySelectorAll("[data-calm-chevron]").forEach((node) => {
    node.innerHTML = window.SafeMinuteUI.getIcon("chevron");
  });

  document.querySelectorAll("[data-anxiety-option]").forEach((button) => {
    button.addEventListener("click", async () => {
      const anxietyType = button.dataset.anxietyOption;

      try {
        window.SafeMinuteUI.setButtonLoading(button, true, "Starting...");
        const data = await window.SafeMinuteApi.createSession({
          anxietyType,
          metadata: {
            source: "calm-selection",
            platform: /Mobi|Android/i.test(navigator.userAgent) ? "mobile" : "web"
          }
        });

        window.SafeMinuteApi.saveActiveSession({
          id: data.session.id,
          anxietyType: data.session.anxietyType,
          startedAt: data.session.startedAt
        });

        if (data.crisisEscalated) {
          window.location.href = "/pages/crisis-support.html";
          return;
        }

        window.location.href = data.recommendation.route;
      } catch (error) {
        window.SafeMinuteUI.showToast(error.message, "error");
        window.SafeMinuteUI.setButtonLoading(button, false);
      }
    });
  });
});
