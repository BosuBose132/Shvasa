document.addEventListener("DOMContentLoaded", async () => {
  if (document.body.dataset.page !== "settings") {
    return;
  }

  const user = await window.SafeMinuteApi.ensureAuthenticated();

  if (!user) {
    return;
  }

  window.SafeMinuteUI.renderTopbar({
    title: "Profile and settings",
    subtitle: "Tune the app around your steadier moments.",
    backHref: "/pages/dashboard.html"
  });
  window.SafeMinuteUI.renderBottomNav("settings");

  const form = document.getElementById("settings-form");
  form.name.value = user.name || "";
  form.preferredName.value = user.preferredName || "";
  form.preferredHomeMode.value = user.settings?.preferredHomeMode || "balanced";
  form.sleepFocusAtNight.checked = Boolean(user.settings?.sleepFocusAtNight);
  form.reducedMotion.checked = Boolean(user.settings?.reducedMotion);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');

    try {
      window.SafeMinuteUI.setButtonLoading(submitButton, true, "Saving...");
      await window.SafeMinuteApi.updateCurrentUser({
        name: form.name.value.trim(),
        preferredName: form.preferredName.value.trim(),
        settings: {
          preferredHomeMode: form.preferredHomeMode.value,
          sleepFocusAtNight: form.sleepFocusAtNight.checked,
          reducedMotion: form.reducedMotion.checked
        }
      });
      window.SafeMinuteUI.showToast("Settings updated.", "success");
    } catch (error) {
      window.SafeMinuteUI.showToast(error.message, "error");
    } finally {
      window.SafeMinuteUI.setButtonLoading(submitButton, false);
    }
  });

  document.getElementById("settings-logout").addEventListener("click", async () => {
    try {
      await window.SafeMinuteApi.logout();
      window.location.href = "/pages/login.html";
    } catch (error) {
      window.SafeMinuteUI.showToast(error.message, "error");
    }
  });
});

