document.addEventListener("DOMContentLoaded", async () => {
  if (document.body.dataset.page !== "feedback") {
    return;
  }

  const icon = window.SafeMinuteUI.getIcon;

  const user = await window.SafeMinuteApi.ensureAuthenticated();

  if (!user) {
    return;
  }

  document.querySelectorAll("[data-feedback-icon]").forEach((node) => {
    node.innerHTML = icon(node.dataset.feedbackIcon);
  });

  window.SafeMinuteUI.renderTopbar({
    title: "How do you feel now?",
    subtitle: "A quick check-in helps Shvasa learn what works for you.",
    backHref: "/pages/dashboard.html"
  });

  const activeSession = window.SafeMinuteApi.getActiveSession();
  const responseBox = document.getElementById("feedback-response");

  if (!activeSession?.id) {
    responseBox.innerHTML = `
      <div class="glass-card rounded-[2rem] p-6 text-center">
        <p class="text-sm text-slate-600">There is no active calm session right now.</p>
        <a href="/pages/dashboard.html" class="mt-4 inline-flex rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white">Back to dashboard</a>
      </div>
    `;
    return;
  }

  const supportiveCopy = {
    better: "That matters. Even a small drop in intensity counts.",
    same: "Thank you for checking in honestly. We can keep tuning what works best for you.",
    worse: "I am sorry this still feels heavy. Please use your crisis plan or reach out to a trusted person if you need immediate support."
  };

  document.querySelectorAll("[data-feedback-option]").forEach((button) => {
    button.addEventListener("click", async () => {
      const feedback = button.dataset.feedbackOption;

      try {
        window.SafeMinuteUI.setButtonLoading(button, true, "Saving...");
        await window.SafeMinuteApi.saveFeedback(activeSession.id, {
          feedback
        });
        window.SafeMinuteApi.clearActiveSession();
        responseBox.innerHTML = `
          <div class="glass-card rounded-[2rem] p-6 text-left">
            <p class="text-sm uppercase tracking-[0.24em] text-slate-500">Recorded</p>
            <div class="mt-3 flex items-center gap-3">
              <span class="calm-option-icon h-12 w-12">${icon(feedback === "better" ? "check" : feedback === "same" ? "wave" : "rain")}</span>
              <h3 class="text-2xl font-semibold text-slate-950">${feedback.charAt(0).toUpperCase() + feedback.slice(1)}</h3>
            </div>
            <p class="mt-3 text-sm leading-7 text-slate-600">${supportiveCopy[feedback]}</p>
            <div class="mt-6 flex flex-wrap gap-3">
              <a href="/pages/progress.html" class="primary-button rounded-2xl px-5 py-3 text-sm font-semibold text-white">View progress</a>
              <a href="/pages/dashboard.html" class="secondary-button rounded-2xl px-5 py-3 text-sm font-semibold text-slate-700">Back home</a>
            </div>
          </div>
        `;
      } catch (error) {
        window.SafeMinuteUI.showToast(error.message, "error");
      } finally {
        window.SafeMinuteUI.setButtonLoading(button, false);
      }
    });
  });
});
