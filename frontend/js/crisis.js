document.addEventListener("DOMContentLoaded", async () => {
  if (document.body.dataset.page !== "crisis") {
    return;
  }

  if (window.SafeMinuteApi.getToken()) {
    await window.SafeMinuteApi.ensureAuthenticated("/pages/login.html");
  }

  window.SafeMinuteUI.renderTopbar({
    title: "Get immediate human support",
    subtitle: "This app cannot handle emergency or crisis situations.",
    backHref: "/pages/dashboard.html"
  });
});
