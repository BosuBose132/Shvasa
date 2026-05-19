document.addEventListener("DOMContentLoaded", async () => {
  if (document.body.dataset.page !== "support-circle") {
    return;
  }

  const user = await window.SafeMinuteApi.ensureAuthenticated()

  if (!user) {
    return
  }

  const session = window.SafeMinuteApi.getActiveSession()

  if (!session?.id) {
    window.location.href = "/pages/calm.html"
    return
  }

  window.SafeMinuteUI.renderTopbar({
    title: "Reach for support",
    subtitle: "You do not have to carry this moment alone.",
    backHref: "/pages/calm.html",
    currentPage: "calm"
  })

  const templates = [
    "Hey, I am feeling anxious right now. Can you stay with me for a few minutes?",
    "I do not need advice right now. I just need someone to talk to.",
    "Can you check on me when you get a chance?",
    "I am having a hard moment. A simple reply would really help."
  ]

  const contactStrip = document.getElementById("support-contact-strip")
  const templateGrid = document.getElementById("support-template-grid")
  const finishButton = document.getElementById("support-finish")
  const stage = document.getElementById("support-stage")
  const complete = document.getElementById("support-complete")
  const startedAt = Date.now()

  let copiedTemplate = ""
  let copiedIndex = -1
  let contacts = []
  let isSaving = false

  const getLeadName = () => {
    const leadName = contacts[0]?.name?.trim()
    return leadName ? `${leadName}, ` : ""
  }

  const renderContactStrip = () => {
    if (!contacts.length) {
      contactStrip.textContent = "No saved contacts yet. You can still copy a ready-to-send message and add trusted people later."
      return
    }

    const names = contacts.slice(0, 3).map((contact) => contact.name).join(", ")
    contactStrip.textContent = `Trusted people nearby: ${names}${contacts.length > 3 ? " and more." : "."}`
  }

  const renderTemplates = () => {
    const leadName = getLeadName()

    templateGrid.innerHTML = templates
      .map((template, index) => {
        const personalized = `${leadName}${template}`
        return `
          <button type="button" data-support-template="${index}" class="support-message-card ${copiedIndex === index ? "is-copied" : ""}">
            <span class="support-message-eyebrow">${copiedIndex === index ? "Copied" : "Ready to send"}</span>
            <p class="support-message-text">${window.SafeMinuteUI.escapeHtml(personalized)}</p>
          </button>
        `
      })
      .join("")

    templateGrid.querySelectorAll("[data-support-template]").forEach((button) => {
      button.addEventListener("click", async () => {
        const index = Number(button.dataset.supportTemplate)
        copiedIndex = index
        copiedTemplate = `${getLeadName()}${templates[index]}`
        renderTemplates()
        await window.SafeMinuteUI.copyText(copiedTemplate)
      })
    })
  }

  finishButton.addEventListener("click", async () => {
    if (isSaving) {
      return
    }

    try {
      isSaving = true
      window.SafeMinuteUI.setButtonLoading(finishButton, true, "Saving...")
      await window.SafeMinuteApi.saveExercise(session.id, {
        method: copiedTemplate ? "contact-message" : "support-message",
        durationSeconds: Math.max(60, Math.round((Date.now() - startedAt) / 1000)),
        notes: {
          copiedTemplate,
          contactCount: contacts.length,
          leadContact: contacts[0]?.name || ""
        }
      })

      stage.classList.add("hidden")
      complete.classList.remove("hidden")
    } catch (error) {
      isSaving = false
      window.SafeMinuteUI.showToast(error.message, "error")
      window.SafeMinuteUI.setButtonLoading(finishButton, false)
    }
  })

  try {
    const data = await window.SafeMinuteApi.getContacts()
    contacts = data.contacts || []
    renderContactStrip()
    renderTemplates()
  } catch (error) {
    contactStrip.textContent = "Your support list could not load right now, but you can still use the ready-to-send messages."
    renderTemplates()
  }
})
