document.addEventListener("DOMContentLoaded", () => {
  if (document.body.dataset.page !== "landing") {
    return;
  }

  if (window.SafeMinuteApi.getToken()) {
    window.location.href = "/pages/dashboard.html";
    return;
  }

  document.querySelectorAll("[data-landing-icon]").forEach((node) => {
    node.innerHTML = window.SafeMinuteUI.getIcon(node.dataset.landingIcon);
  });
});
