document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("[data-auth-form]");

  if (!form) {
    return;
  }

  const mode = form.dataset.authForm;

  if (window.SafeMinuteApi.getToken()) {
    window.location.href = "/pages/dashboard.html";
    return;
  }

  document.querySelectorAll("[data-auth-icon]").forEach((node) => {
    node.innerHTML = window.SafeMinuteUI.getIcon(node.dataset.authIcon);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const formError = document.querySelector("[data-form-error]");
    formError.textContent = "";

    const payload = {
      name: form.name?.value?.trim(),
      email: form.email.value.trim(),
      password: form.password.value
    };

    if (mode === "signup" && payload.password !== form.confirmPassword.value) {
      formError.textContent = "Passwords do not match.";
      return;
    }

    try {
      window.SafeMinuteUI.setButtonLoading(submitButton, true, "Please wait...");

      if (mode === "signup") {
        await window.SafeMinuteApi.register(payload);
        window.SafeMinuteUI.showToast("Account created.", "success");
      } else {
        await window.SafeMinuteApi.login({
          email: payload.email,
          password: payload.password
        });
        window.SafeMinuteUI.showToast("You are signed in.", "success");
      }

      window.location.href = "/pages/dashboard.html";
    } catch (error) {
      const detailMessage = Array.isArray(error.details) && error.details.length
        ? error.details.map((item) => item.message).join(" ")
        : "";
      formError.textContent = detailMessage || error.message;
    } finally {
      window.SafeMinuteUI.setButtonLoading(submitButton, false);
    }
  });
});
