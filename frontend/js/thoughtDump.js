document.addEventListener("DOMContentLoaded", async () => {
  if (document.body.dataset.page !== "thought-dump") {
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

  const mode = window.SafeMinuteUI.getQueryParam("mode") || "overthinking";
  const configMap = {
    overthinking: {
      title: "Let the loop loosen",
      subtitle: "We are shrinking the noise into one small decision.",
      method: "thought-dump",
      secondaryRoute: "/pages/sand-therapy.html?mode=release",
      steps: [
        {
          label: "Name the loop",
          prompt: "Which thought shape fits this moment best?",
          support: "Choose the closest fit. Perfect wording can wait.",
          choices: [
            { label: "What if", note: "Future spiraling and imagined outcomes." },
            { label: "I messed up", note: "Replaying a mistake or a hard moment." },
            { label: "Too much at once", note: "Everything feels stacked on top of everything." },
            { label: "They think badly of me", note: "A social or relational loop." },
            { label: "I cannot switch off", note: "The mind just keeps spinning." }
          ]
        },
        {
          label: "Find control",
          prompt: "What is still inside your control in the next 10 minutes?",
          support: "Pick the smallest real thing you still own.",
          choices: [
            { label: "My breath", note: "Slow the body first." },
            { label: "One message", note: "Reply, delay, or ask for time." },
            { label: "One tiny task", note: "Move one piece, not the whole problem." },
            { label: "A short break", note: "Step away and reduce the input." },
            { label: "Nothing yet", note: "Stabilize first. Action can wait." }
          ]
        },
        {
          label: "Choose a next move",
          prompt: "What would help your next 10 minutes feel a little lighter?",
          support: "Choose the next move that feels most doable, not most impressive.",
          choices: [
            { label: "Write one line", note: "Get the thought out of your head." },
            { label: "Drink water", note: "Give the body a simple reset." },
            { label: "Put one thing away", note: "Shrink the visual noise." },
            { label: "Do the first two minutes", note: "Start tiny, then stop if needed." },
            { label: "Open the sand garden", note: "Use a quieter tactile reset." }
          ]
        }
      ]
    },
    "work-stress": {
      title: "Shrink the next step",
      subtitle: "We are turning pressure into one manageable move.",
      method: "task-reset",
      secondaryRoute: "/pages/sand-therapy.html?mode=focus",
      steps: [
        {
          label: "Locate the pressure",
          prompt: "Where is the weight coming from right now?",
          support: "Choose the tightest pressure point instead of the whole pile.",
          choices: [
            { label: "A deadline", note: "Something time-sensitive is looming." },
            { label: "Too many tasks", note: "Everything feels equally urgent." },
            { label: "Studying or revision", note: "The volume is making it hard to start." },
            { label: "Messages and email", note: "Communication is draining the focus." },
            { label: "Perfection pressure", note: "The standard feels heavier than the task." }
          ]
        },
        {
          label: "Choose what can wait",
          prompt: "What can stay unfinished for the next 10 minutes?",
          support: "A short pause on something is allowed.",
          choices: [
            { label: "The less urgent task", note: "Let one item fall back on the list." },
            { label: "The perfect version", note: "Good enough can be enough." },
            { label: "Answering everyone", note: "Not every message needs you right now." },
            { label: "Multitasking", note: "One thing is kinder to your brain." },
            { label: "All of it for a minute", note: "Reset first, then re-enter." }
          ]
        },
        {
          label: "Pick one small move",
          prompt: "What is the smallest useful next step?",
          support: "Tiny and real beats ambitious and avoided.",
          choices: [
            { label: "Open the document", note: "Just get the work in front of you." },
            { label: "Write the first bullet", note: "Start with the smallest visible progress." },
            { label: "Set a 10-minute timer", note: "Contain the task instead of the whole day." },
            { label: "Clear one distraction", note: "Reduce the friction before you begin." },
            { label: "Open the sand garden", note: "Reset your nervous system first." }
          ]
        }
      ]
    }
  };

  const config = configMap[mode] || configMap.overthinking;
  const startTime = Date.now();
  let stepIndex = 0;
  let isSaving = false;
  const selections = [];

  window.SafeMinuteUI.renderTopbar({
    title: config.title,
    subtitle: config.subtitle,
    backHref: "/pages/calm.html",
    currentPage: "calm"
  });

  document.getElementById("thought-title").textContent = config.title;
  document.getElementById("thought-subtitle").textContent = config.subtitle;
  const stage = document.getElementById("thought-stage");
  const progress = document.getElementById("thought-progress");
  const stepLabel = document.getElementById("thought-step-label");
  const prompt = document.getElementById("thought-prompt");
  const support = document.getElementById("thought-support");
  const choiceGrid = document.getElementById("thought-choice-grid");
  const stepPill = document.getElementById("thought-step-pill");
  const stepDots = document.getElementById("thought-step-dots");
  const summary = document.getElementById("thought-summary");
  const nextButton = document.getElementById("thought-next");
  const skipButton = document.getElementById("thought-skip");
  const completion = document.getElementById("thought-complete");
  const feedbackLink = document.getElementById("thought-feedback-link");
  const sandLink = document.getElementById("thought-sand-link");

  const renderStepDots = () => {
    stepDots.innerHTML = Array.from({ length: config.steps.length })
      .map((_, index) => `<span class="cycle-dot ${index === stepIndex ? "is-active" : ""}"></span>`)
      .join("");
  };

  const updateSummary = () => {
    const current = selections[stepIndex];

    summary.textContent = current?.choice
      ? `Chosen: ${current.choice}`
      : "Pick the closest option. A good-enough answer is enough.";
  };

  const renderChoices = () => {
    const step = config.steps[stepIndex];
    const currentChoice = selections[stepIndex]?.choice || "";

    choiceGrid.innerHTML = step.choices
      .map(
        (choice) => `
          <button type="button" data-thought-choice="${window.SafeMinuteUI.escapeHtml(choice.label)}" class="guided-choice ${currentChoice === choice.label ? "is-selected" : ""}">
            <span class="guided-choice-label">${window.SafeMinuteUI.escapeHtml(choice.label)}</span>
            <span class="guided-choice-note">${window.SafeMinuteUI.escapeHtml(choice.note)}</span>
          </button>
        `
      )
      .join("");

    choiceGrid.querySelectorAll("[data-thought-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        const stepState = step.choices.find((choice) => choice.label === button.dataset.thoughtChoice);
        selections[stepIndex] = {
          step: step.label,
          prompt: step.prompt,
          choice: button.dataset.thoughtChoice,
          note: stepState?.note || ""
        };
        renderStep();
      });
    });
  };

  const renderStep = () => {
    const step = config.steps[stepIndex];
    const current = selections[stepIndex];
    progress.textContent = `Step ${stepIndex + 1} of ${config.steps.length}`;
    stepLabel.textContent = step.label;
    stepPill.textContent = `Step ${stepIndex + 1} of ${config.steps.length}`;
    prompt.textContent = step.prompt;
    support.textContent = step.support;
    nextButton.textContent = stepIndex === config.steps.length - 1 ? "Finish this reset" : "Continue";
    nextButton.disabled = !current?.choice;
    nextButton.classList.toggle("opacity-75", !current?.choice);
    nextButton.classList.toggle("cursor-not-allowed", !current?.choice);
    updateSummary();
    renderStepDots();
    renderChoices();
  };

  const saveAndComplete = async () => {
    if (isSaving) {
      return;
    }

    try {
      isSaving = true;
      window.SafeMinuteUI.setButtonLoading(nextButton, true, "Saving...");
      skipButton.disabled = true;
      await window.SafeMinuteApi.saveExercise(session.id, {
        method: config.method,
        durationSeconds: Math.max(60, Math.round((Date.now() - startTime) / 1000)),
        notes: {
          mode,
          selections
        }
      });

      stage.classList.add("hidden");
      completion.classList.remove("hidden");
      feedbackLink.href = "/pages/session-feedback.html";

      if (config.secondaryRoute) {
        sandLink.href = config.secondaryRoute;
        sandLink.classList.remove("hidden");
      } else {
        sandLink.classList.add("hidden");
      }
    } catch (error) {
      isSaving = false;
      skipButton.disabled = false;
      window.SafeMinuteUI.setButtonLoading(nextButton, false);
      window.SafeMinuteUI.showToast(error.message, "error");
    }
  };

  nextButton.addEventListener("click", async () => {
    if (isSaving) {
      return;
    }

    if (stepIndex === config.steps.length - 1) {
      await saveAndComplete();
      return;
    }

    stepIndex += 1;
    renderStep();
  });

  skipButton.addEventListener("click", async () => {
    selections[stepIndex] = {
      step: config.steps[stepIndex].label,
      prompt: config.steps[stepIndex].prompt,
      choice: "",
      note: "",
      skipped: true
    };

    if (stepIndex === config.steps.length - 1) {
      await saveAndComplete();
      return;
    }

    stepIndex += 1;
    renderStep();
  });

  renderStep();
});
