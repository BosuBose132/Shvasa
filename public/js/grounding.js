document.addEventListener("DOMContentLoaded", async () => {
  if (document.body.dataset.page !== "grounding") {
    return;
  }

  const user = await window.SafeMinuteApi.ensureAuthenticated();

  if (!user) {
    return;
  }

  const session = window.SafeMinuteApi.getActiveSession();

  if (!session?.id) {
    window.location.href = "/pages/calm.html";
    return;
  }

  const mode = window.SafeMinuteUI.getQueryParam("mode") || "reset";
  const prompts = [
    {
      count: 5,
      sense: "see",
      label: "Seeing",
      prompt: "Look for five real things your eyes can settle on.",
      cues: [
        "Start with light, shape, or color. Nothing needs to be meaningful.",
        "Let your eyes land on the nearest edges or shadows.",
        "A screen corner, a ceiling line, or the floor all count."
      ],
      suggestions: ["Window light", "Shadow", "Ceiling edge", "Plant", "Door handle", "Screen corner"]
    },
    {
      count: 4,
      sense: "feel",
      label: "Feeling",
      prompt: "Notice four physical sensations touching your body.",
      cues: [
        "Try fabric, temperature, pressure, or the chair under you.",
        "The floor under your feet counts. Air on your skin counts too.",
        "You are not chasing calm. You are just noticing what is already here."
      ],
      suggestions: ["Cool air", "Fabric", "Chair support", "Feet on floor", "Hands together", "Shoulders dropping"]
    },
    {
      count: 3,
      sense: "hear",
      label: "Hearing",
      prompt: "Listen for three sounds that are happening right now.",
      cues: [
        "Pick the far sound, the near sound, and the quietest one.",
        "A hum, a fan, footsteps, or your own breathing all count.",
        "The goal is just to re-enter the room through sound."
      ],
      suggestions: ["Fan or AC", "Footsteps", "Birds", "Traffic", "Your breath", "Room hum"]
    },
    {
      count: 2,
      sense: "smell",
      label: "Smell",
      prompt: "Find two scents or traces of scent in the space around you.",
      cues: [
        "If smell is faint, notice the clean, warm, or cool quality of the air.",
        "Soap, tea, fabric, or outside air still count.",
        "A subtle answer is still an answer."
      ],
      suggestions: ["Soap", "Tea or coffee", "Fresh air", "Fabric", "Paper", "Nothing strong, just clean air"]
    },
    {
      count: 1,
      sense: "taste",
      label: "Taste",
      prompt: "Notice one taste or mouth sensation that is here right now.",
      cues: [
        "Water, toothpaste, dry mouth, or the last thing you drank all count.",
        "This last one is just a gentle finishing detail.",
        "Small and simple is perfect."
      ],
      suggestions: ["Water", "Mint", "Dry mouth", "Tea", "Fresh air", "A neutral taste"]
    }
  ];

  const modeConfig = {
    panic: {
      title: "Come back into the room",
      subtitle: "We are lowering the intensity by noticing what is real around you."
    },
    "panic-followup": {
      title: "Stay with what is real",
      subtitle: "A few quiet observations can keep the wave from climbing again."
    },
    reset: {
      title: "Use your senses to steady yourself",
      subtitle: "No typing. No perfect answers. Just one sense at a time."
    }
  };

  const config = modeConfig[mode] || modeConfig.reset;

  window.SafeMinuteUI.renderTopbar({
    title: config.title,
    subtitle: config.subtitle,
    backHref: "/pages/calm.html",
    currentPage: "calm"
  });

  const title = document.getElementById("grounding-title");
  const subtitle = document.getElementById("grounding-subtitle");
  const progress = document.getElementById("grounding-progress");
  const senseLabel = document.getElementById("grounding-sense");
  const promptLabel = document.getElementById("grounding-prompt");
  const supportLabel = document.getElementById("grounding-support");
  const selectedBox = document.getElementById("grounding-selected");
  const suggestionsRoot = document.getElementById("grounding-suggestions");
  const countDots = document.getElementById("grounding-count-dots");
  const stepDots = document.getElementById("grounding-step-dots");
  const stepPill = document.getElementById("grounding-step-pill");
  const markButton = document.getElementById("grounding-mark");
  const softenButton = document.getElementById("grounding-soften");
  const skipButton = document.getElementById("grounding-skip");
  const completion = document.getElementById("grounding-complete");
  const continueButton = document.getElementById("grounding-continue");
  const stage = document.getElementById("grounding-stage");
  const supportActions = document.querySelector(".guided-shell .mt-6.grid.gap-3");
  const supportLink = document.querySelector(".guided-support-link");
  const progressPill = document.querySelector(".guided-shell .cycle-pill");

  title.textContent = config.title;
  subtitle.textContent = config.subtitle;

  const responses = [];
  let stepIndex = 0;
  let cueIndex = 0;
  let isFinishing = false;
  const startedAt = Date.now();

  const getStepState = () => {
    const step = prompts[stepIndex];
    const current = responses[stepIndex] || {
      sense: step.sense,
      label: step.label,
      prompt: step.prompt,
      items: [],
      completedCount: 0,
      skipped: false
    };
    responses[stepIndex] = current;
    return current;
  };

  const renderCountDots = (total, activeCount) => {
    countDots.innerHTML = Array.from({ length: total })
      .map((_, index) => `<span class="guided-pip ${index < activeCount ? "is-active" : ""}"></span>`)
      .join("");
  };

  const renderStepDots = () => {
    stepDots.innerHTML = Array.from({ length: prompts.length })
      .map((_, index) => `<span class="cycle-dot ${index === stepIndex ? "is-active" : ""}"></span>`)
      .join("");
  };

  const updateSelectedBox = () => {
    const current = getStepState();

    if (!current.items.length) {
      selectedBox.textContent = "Tap a suggestion when you notice one, or just mark it silently.";
      return;
    }

    selectedBox.textContent = `You noticed: ${current.items.join(", ")}.`;
  };

  const renderSuggestions = () => {
    const step = prompts[stepIndex];
    const current = getStepState();
    const rotated = step.suggestions
      .slice(cueIndex)
      .concat(step.suggestions.slice(0, cueIndex))
      .slice(0, 6);

    suggestionsRoot.innerHTML = rotated
      .map((suggestion) => {
        const selected = current.items.includes(suggestion);
        return `
          <button type="button" data-grounding-choice="${window.SafeMinuteUI.escapeHtml(suggestion)}" class="guided-choice ${selected ? "is-selected" : ""}">
            <span class="guided-choice-label">${window.SafeMinuteUI.escapeHtml(suggestion)}</span>
          </button>
        `;
      })
      .join("");

    suggestionsRoot.querySelectorAll("[data-grounding-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        const choice = button.dataset.groundingChoice;
        const currentStep = getStepState();

        if (currentStep.items.includes(choice) || currentStep.completedCount >= prompts[stepIndex].count || isFinishing) {
          return;
        }

        currentStep.items.push(choice);
        currentStep.completedCount += 1;
        updateStepState();
      });
    });
  };

  const updateStepState = () => {
    const step = prompts[stepIndex];
    const current = getStepState();

    progress.textContent = `Step ${stepIndex + 1} of ${prompts.length}`;
    stepPill.textContent = `Sense ${stepIndex + 1} of ${prompts.length}`;
    senseLabel.textContent = `${step.label} · ${current.completedCount} of ${step.count}`;
    promptLabel.textContent = step.prompt;
    supportLabel.textContent = step.cues[cueIndex] || step.cues[0];
    renderCountDots(step.count, current.completedCount);
    renderStepDots();
    updateSelectedBox();
    renderSuggestions();

    if (current.completedCount >= step.count && !isFinishing) {
      markButton.disabled = true;
      markButton.classList.add("opacity-75", "cursor-not-allowed");
      window.setTimeout(() => {
        advance(false);
      }, 360);
      return;
    }

    markButton.disabled = false;
    markButton.classList.remove("opacity-75", "cursor-not-allowed");
  };

  const advance = (skipped = false) => {
    const current = getStepState();

    if (skipped) {
      current.skipped = true;
    }

    stepIndex += 1;

    if (stepIndex >= prompts.length) {
      finishFlow();
      return;
    }

    cueIndex = 0;
    updateStepState();
  };

  const finishFlow = async () => {
    if (isFinishing) {
      return;
    }

    try {
      isFinishing = true;
      markButton.disabled = true;
      softenButton.disabled = true;
      skipButton.disabled = true;

      await window.SafeMinuteApi.saveExercise(session.id, {
        method: "grounding",
        durationSeconds: Math.max(60, Math.round((Date.now() - startedAt) / 1000)),
        notes: {
          mode,
          responses
        }
      });

      const nextHref = mode === "panic" ? "/pages/breathing.html?mode=panic-followup" : "/pages/session-feedback.html";
      if (mode === "panic") {
        continueButton.href = nextHref;
        continueButton.textContent = "Continue to slow breathing";
      } else {
        continueButton.href = nextHref;
        continueButton.textContent = "Go to feedback";
      }

      stage.classList.add("hidden");
      progressPill?.classList.add("hidden");
      supportActions?.classList.add("hidden");
      supportLink?.classList.add("hidden");
      completion.classList.remove("hidden");
      completion.scrollIntoView({ behavior: "smooth", block: "start" });

      window.setTimeout(() => {
        window.location.href = nextHref;
      }, 450);
    } catch (error) {
      isFinishing = false;
      markButton.disabled = false;
      softenButton.disabled = false;
      skipButton.disabled = false;
      window.SafeMinuteUI.showToast(error.message, "error");
    }
  };

  markButton.innerHTML = `${window.SafeMinuteUI.getIcon("check")}<span>I found one</span>`;

  markButton.addEventListener("click", () => {
    const current = getStepState();

    if (current.completedCount >= prompts[stepIndex].count || isFinishing) {
      return;
    }

    current.completedCount += 1;
    updateStepState();
  });

  softenButton.addEventListener("click", () => {
    const step = prompts[stepIndex];
    cueIndex = (cueIndex + 1) % step.cues.length;
    updateStepState();
  });

  skipButton.addEventListener("click", () => {
    advance(true);
  });

  updateStepState();
});
