document.addEventListener("DOMContentLoaded", async () => {
  if (document.body.dataset.page !== "contacts") {
    return;
  }

  const user = await window.SafeMinuteApi.ensureAuthenticated();

  if (!user) {
    return;
  }

  const mode = window.SafeMinuteUI.getQueryParam("mode");
  const lonelyMode = mode === "lonely";
  const templates = [
    "Hey, I am feeling anxious right now. Can you stay with me for a few minutes?",
    "I do not need advice right now. I just need someone to talk to.",
    "Can you check on me when you get a chance?",
    "I am having a hard moment. A simple reply would really help."
  ];

  window.SafeMinuteUI.renderTopbar({
    title: lonelyMode ? "Reach for support" : "Trusted contacts",
    subtitle: lonelyMode ? "You do not have to carry this moment alone." : "Save a few people you can reach quickly.",
    backHref: lonelyMode ? "/pages/calm.html" : "/pages/dashboard.html"
  });
  window.SafeMinuteUI.renderBottomNav("contacts");

  const contactList = document.getElementById("contact-list");
  const form = document.getElementById("contact-form");
  const templateList = document.getElementById("template-list");
  const finishButton = document.getElementById("lonely-finish");
  const lonelyPanel = document.getElementById("lonely-panel");

  if (lonelyMode) {
    lonelyPanel.classList.remove("hidden");
    finishButton.classList.remove("hidden");
  }

  let copiedTemplate = "";

  const renderTemplates = (contacts = []) => {
    const leadName = contacts[0]?.name ? `${contacts[0].name}, ` : "";
    templateList.innerHTML = templates
      .map(
        (template) => `
          <article class="glass-card rounded-[1.75rem] p-4">
            <p class="text-sm leading-6 text-slate-700">${window.SafeMinuteUI.escapeHtml(`${leadName}${template}`)}</p>
            <button type="button" data-template-copy="${window.SafeMinuteUI.escapeHtml(`${leadName}${template}`)}" class="mt-4 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">Copy message</button>
          </article>
        `
      )
      .join("");

    templateList.querySelectorAll("[data-template-copy]").forEach((button) => {
      button.addEventListener("click", async () => {
        copiedTemplate = button.dataset.templateCopy;
        await window.SafeMinuteUI.copyText(copiedTemplate);
      });
    });
  };

  const renderContacts = (contacts = []) => {
    contactList.innerHTML = contacts.length
      ? contacts
          .map(
            (contact) => `
              <article class="glass-card rounded-[1.75rem] p-5">
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <h3 class="text-base font-semibold text-slate-950">${window.SafeMinuteUI.escapeHtml(contact.name)}</h3>
                    <p class="mt-1 text-sm text-slate-500">${window.SafeMinuteUI.escapeHtml(contact.relationship || "Support person")}</p>
                  </div>
                  <button type="button" data-contact-delete="${contact._id}" class="rounded-2xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">Delete</button>
                </div>
                <div class="mt-4 space-y-2 text-sm text-slate-600">
                  ${contact.phone ? `<p>Phone: ${window.SafeMinuteUI.escapeHtml(contact.phone)}</p>` : ""}
                  ${contact.email ? `<p>Email: ${window.SafeMinuteUI.escapeHtml(contact.email)}</p>` : ""}
                  ${contact.note ? `<p>${window.SafeMinuteUI.escapeHtml(contact.note)}</p>` : ""}
                </div>
              </article>
            `
          )
          .join("")
      : `
          <article class="glass-card rounded-[1.75rem] p-5 text-sm text-slate-600">
            Save one or two people you trust so support is easier to reach in a hard moment.
          </article>
        `;

    contactList.querySelectorAll("[data-contact-delete]").forEach((button) => {
      button.addEventListener("click", async () => {
        try {
          await window.SafeMinuteApi.deleteContact(button.dataset.contactDelete);
          window.SafeMinuteUI.showToast("Contact removed.", "success");
          await loadContacts();
        } catch (error) {
          window.SafeMinuteUI.showToast(error.message, "error");
        }
      });
    });
  };

  const loadContacts = async () => {
    window.SafeMinuteUI.renderSkeleton(contactList, 2);

    const data = await window.SafeMinuteApi.getContacts();
    renderContacts(data.contacts);
    renderTemplates(data.contacts);
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');

    try {
      window.SafeMinuteUI.setButtonLoading(submitButton, true, "Saving...");
      await window.SafeMinuteApi.createContact({
        name: form.name.value.trim(),
        relationship: form.relationship.value.trim(),
        phone: form.phone.value.trim(),
        email: form.email.value.trim(),
        preferredChannel: form.preferredChannel.value,
        note: form.note.value.trim()
      });
      form.reset();
      window.SafeMinuteUI.showToast("Trusted contact saved.", "success");
      await loadContacts();
    } catch (error) {
      window.SafeMinuteUI.showToast(error.message, "error");
    } finally {
      window.SafeMinuteUI.setButtonLoading(submitButton, false);
    }
  });

  finishButton.addEventListener("click", async () => {
    const activeSession = window.SafeMinuteApi.getActiveSession();

    if (!activeSession?.id) {
      window.location.href = "/pages/session-feedback.html";
      return;
    }

    try {
      await window.SafeMinuteApi.saveExercise(activeSession.id, {
        method: copiedTemplate ? "contact-message" : "support-message",
        durationSeconds: 75,
        notes: {
          copiedTemplate
        }
      });
      window.location.href = "/pages/session-feedback.html";
    } catch (error) {
      window.SafeMinuteUI.showToast(error.message, "error");
    }
  });

  try {
    await loadContacts();
  } catch (error) {
    window.SafeMinuteUI.showToast(error.message, "error");
  }
});

