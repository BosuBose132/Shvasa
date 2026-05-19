document.addEventListener("DOMContentLoaded", async () => {
  if (document.body.dataset.page !== "sand-therapy") {
    return
  }

  const user = await window.SafeMinuteApi.ensureAuthenticated()

  if (!user) {
    return
  }

  const mode = window.SafeMinuteUI.getQueryParam("mode") || "reset"
  const configMap = {
    reset: {
      title: "Trace the sand slowly.",
      subtitle: "No words. No fixing. Just motion, texture, and one quieter minute.",
      support: "Draw until your shoulders soften a little."
    },
    release: {
      title: "Let the loop leave your hands.",
      subtitle: "Use motion instead of thinking for the next minute.",
      support: "You do not have to solve the thought while you are tracing it out."
    },
    focus: {
      title: "Clear one small path.",
      subtitle: "A tactile reset can make the next task feel smaller.",
      support: "Smooth the surface, then choose one tool and keep the motion steady."
    },
    gentle: {
      title: "Make the space feel softer.",
      subtitle: "Stay with this slow visual rhythm before you decide what comes next.",
      support: "A calm pattern is enough. You do not need a plan yet."
    }
  }

  const config = configMap[mode] || configMap.reset
  const title = document.getElementById("sand-title")
  const subtitle = document.getElementById("sand-subtitle")
  const supportNote = document.getElementById("sand-support-note")
  const strokesLabel = document.getElementById("sand-strokes")
  const mostUsedLabel = document.getElementById("sand-most-used")
  const rhythmLabel = document.getElementById("sand-rhythm")
  const hintLabel = document.getElementById("sand-tool-hint")
  const finishButton = document.getElementById("sand-finish")
  const resetButton = document.getElementById("sand-reset")
  const toolButtons = document.querySelectorAll("[data-sand-tool]")

  title.textContent = config.title
  subtitle.textContent = config.subtitle
  supportNote.textContent = config.support

  window.SafeMinuteUI.renderTopbar({
    title: config.title,
    subtitle: config.subtitle,
    backHref: "/pages/dashboard.html",
    currentPage: "calm"
  })

  const startedAt = Date.now()
  let session = window.SafeMinuteApi.getActiveSession()

  if (!session?.id) {
    const created = await window.SafeMinuteApi.createSession({
      anxietyType: "unsure",
      metadata: {
        source: "sand-garden-direct",
        platform: /Mobi|Android/i.test(navigator.userAgent) ? "mobile" : "web"
      }
    })

    session = {
      id: created.session.id,
      anxietyType: created.session.anxietyType,
      startedAt: created.session.startedAt
    }
    window.SafeMinuteApi.saveActiveSession(session)
  }

  if (!window.ShvasaSandTherapy?.createSandTherapy) {
    supportNote.textContent = "The sand garden could not load right now."
    return
  }

  const toolLabels = {
    rake: "Rake",
    rings: "Rings",
    dune: "Lift",
    smooth: "Smooth"
  }

  let lastStats = {
    strokes: 0,
    mostUsedTool: "rake",
    rhythm: "Slow"
  }

  const controller = window.ShvasaSandTherapy.createSandTherapy(document.getElementById("sand-canvas"), {
    initialTool: "rake",
    onHintChange: (hint) => {
      hintLabel.textContent = hint
    },
    onStatsChange: (stats) => {
      lastStats = stats
      strokesLabel.textContent = String(stats.strokes)
      mostUsedLabel.textContent = toolLabels[stats.mostUsedTool] || "Rake"
      rhythmLabel.textContent = stats.rhythm
    }
  })

  toolButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const tool = button.dataset.sandTool
      controller.setTool(tool)
      toolButtons.forEach((node) => node.classList.toggle("is-active", node === button))
    })
  })

  resetButton.addEventListener("click", () => {
    controller.resetSurface()
  })

  finishButton.addEventListener("click", async () => {
    try {
      window.SafeMinuteUI.setButtonLoading(finishButton, true, "Saving...")
      await window.SafeMinuteApi.saveExercise(session.id, {
        method: "sand-garden",
        durationSeconds: Math.max(60, Math.round((Date.now() - startedAt) / 1000)),
        notes: {
          mode,
          ...controller.getSummary(),
          lastStats
        }
      })
      window.location.href = "/pages/session-feedback.html"
    } catch (error) {
      window.SafeMinuteUI.setButtonLoading(finishButton, false)
      window.SafeMinuteUI.showToast(error.message, "error")
    }
  })

  window.addEventListener(
    "pagehide",
    () => {
      controller.destroy()
    },
    { once: true }
  )
})
