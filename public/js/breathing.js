document.addEventListener("DOMContentLoaded", async () => {
  if (document.body.dataset.page !== "breathing") {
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
  const configMap = {
    "heart-racing": {
      title: "Breathe in",
      subtitle: "Match the circle. Nothing else to solve right now.",
      support: "Your body is trying to protect you. We are only asking it to soften a little.",
      method: "breathing",
      rounds: 6
    },
    panic: {
      title: "Breathe in",
      subtitle: "The goal is not to force calm. It is to create a little more space.",
      support: "Panic feels loud, but it passes in waves. We can ride this one slowly.",
      method: "breathing",
      rounds: 6
    },
    "panic-followup": {
      title: "Breathe in",
      subtitle: "You already grounded yourself. This is the gentle finish.",
      support: "Even a small drop in intensity counts right now.",
      method: "breathing",
      rounds: 4
    },
    crying: {
      title: "Breathe in",
      subtitle: "You do not need to stop the feeling. Just let your body be held.",
      support: "It is okay to be overwhelmed. A calm minute is still progress.",
      method: "safe-space",
      rounds: 5
    },
    sleep: {
      title: "Breathe in",
      subtitle: "Dim the pace. Keep your jaw loose and your shoulders heavy.",
      support: "You are not trying to force sleep. You are only helping your body feel safer.",
      method: "sleep-reset",
      rounds: 5
    },
    reset: {
      title: "Breathe in",
      subtitle: "Let the circle set the pace.",
      support: "Short and steady is enough.",
      method: "breathing",
      rounds: 6
    }
  };

  const config = configMap[mode] || configMap.reset;
  window.SafeMinuteUI.renderTopbar({
    title: config.title,
    subtitle: config.subtitle,
    backHref: "/pages/calm.html",
    currentPage: "breathing"
  });

  const circle = document.getElementById("breath-circle");
  const cue = document.getElementById("breathing-cue");
  const title = document.getElementById("breathing-title");
  const timing = document.getElementById("breathing-timing");
  const subtitle = document.getElementById("breathing-subtitle");
  const support = document.getElementById("breathing-support");
  const progressLabel = document.getElementById("breathing-progress");
  const finishButton = document.getElementById("breathing-finish");
  const secondaryButton = document.getElementById("breathing-secondary");
  const dotsRoot = document.getElementById("breathing-dots");

  title.textContent = config.title;
  subtitle.textContent = config.subtitle;
  support.textContent = config.support;
  timing.textContent = "4s inhale • 2s hold • 6s exhale";
  finishButton.innerHTML = `${window.SafeMinuteUI.getIcon("wave")}<span>End Session</span>`;

  dotsRoot.innerHTML = Array.from({ length: config.rounds })
    .map((_, index) => `<span class="cycle-dot ${index === 0 ? "is-active" : ""}"></span>`)
    .join("");

  const reducedMotion = Boolean(user.settings?.reducedMotion);
  const inhaleScale = reducedMotion ? 1.06 : 1.1;
  const exhaleScale = reducedMotion ? 0.97 : 0.94;
  const tonePresets = [
    {
      id: "432",
      label: "Soft Focus",
      frequency: 432,
      description: "A rounded tone for steadying your breathing."
    },
    {
      id: "528",
      label: "Lift",
      frequency: 528,
      description: "A brighter tone for a lighter, clearer mood."
    },
    {
      id: "396",
      label: "Ground",
      frequency: 396,
      description: "A lower tone that feels slower and more anchored."
    },
    {
      id: "174",
      label: "Night Drift",
      frequency: 174,
      description: "A deeper tone for unwinding into quieter energy."
    }
  ];
  const sequence = [
    { label: "Breathe in", className: "is-expanded", scale: inhaleScale, duration: 4000 },
    { label: "Hold", className: "is-hold", scale: inhaleScale, duration: 2000 },
    { label: "Breathe out", className: "is-contract", scale: exhaleScale, duration: 6000 }
  ];

  let activeTimer = null;
  let currentRound = 0;
  let currentStep = 0;
  let startedAt = Date.now();
  let saved = false;
  let audioContext = null;
  let masterGain = null;
  let activeTone = null;
  let toneVolume = 0.14;

  const ensureAudioContext = async () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
      throw new Error("This browser does not support calming audio.");
    }

    if (!audioContext) {
      audioContext = new AudioContextClass();
      masterGain = audioContext.createGain();
      masterGain.gain.value = toneVolume;
      masterGain.connect(audioContext.destination);
    }

    if (audioContext.state === "suspended") {
      await audioContext.resume();
    }
  };

  const setToneVolume = (value) => {
    toneVolume = value;

    if (audioContext && masterGain) {
      const now = audioContext.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(toneVolume, now + 0.18);
    }
  };

  const stopTone = () => {
    if (!activeTone || !audioContext) {
      activeTone = null;
      return;
    }

    const toneToStop = activeTone;
    const now = audioContext.currentTime;

    toneToStop.output.gain.cancelScheduledValues(now);
    toneToStop.output.gain.setValueAtTime(Math.max(toneToStop.output.gain.value || 0.42, 0.18), now);
    toneToStop.output.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    toneToStop.oscillators.forEach((oscillator) => {
      try {
        oscillator.stop(now + 0.32);
      } catch (error) {
        // Ignore repeated stop calls during quick toggles.
      }
    });

    if (toneToStop.lfo) {
      try {
        toneToStop.lfo.stop(now + 0.32);
      } catch (error) {
        // Ignore repeated stop calls during quick toggles.
      }
    }

    window.setTimeout(() => {
      toneToStop.oscillators.forEach((oscillator) => oscillator.disconnect());
      toneToStop.oscillatorGains.forEach((gainNode) => gainNode.disconnect());
      toneToStop.output.disconnect();
      toneToStop.lfoDepth?.disconnect();
      toneToStop.lfo?.disconnect();
    }, 420);

    activeTone = null;
  };

  const playTone = async (preset) => {
    const wasActive = activeTone?.id === preset.id;
    await ensureAudioContext();

    if (wasActive) {
      stopTone();
      return false;
    }

    stopTone();

    const now = audioContext.currentTime;
    const output = audioContext.createGain();
    output.gain.setValueAtTime(0.0001, now);
    output.gain.exponentialRampToValueAtTime(0.58, now + 1.6);
    output.connect(masterGain);

    const baseOscillator = audioContext.createOscillator();
    baseOscillator.type = preset.frequency <= 200 ? "triangle" : "sine";
    baseOscillator.frequency.value = preset.frequency;

    const shimmerOscillator = audioContext.createOscillator();
    shimmerOscillator.type = "sine";
    shimmerOscillator.frequency.value = preset.frequency * 2;

    const baseGain = audioContext.createGain();
    baseGain.gain.value = 0.92;

    const shimmerGain = audioContext.createGain();
    shimmerGain.gain.value = preset.frequency <= 200 ? 0.08 : 0.14;

    const lfo = audioContext.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.07;

    const lfoDepth = audioContext.createGain();
    lfoDepth.gain.value = 0.08;

    baseOscillator.connect(baseGain);
    shimmerOscillator.connect(shimmerGain);
    baseGain.connect(output);
    shimmerGain.connect(output);
    lfo.connect(lfoDepth);
    lfoDepth.connect(output.gain);

    baseOscillator.start(now);
    shimmerOscillator.start(now);
    lfo.start(now);

    activeTone = {
      id: preset.id,
      oscillators: [baseOscillator, shimmerOscillator],
      oscillatorGains: [baseGain, shimmerGain],
      output,
      lfo,
      lfoDepth
    };

    return true;
  };

  const openSoundPanel = () => {
    const supportsAudio = Boolean(window.AudioContext || window.webkitAudioContext);

    window.SafeMinuteUI.openPanel({
      eyebrow: "Calming audio",
      title: "Frequency tones",
      description: "Optional ambient tones for calming, focus, or sleep support.",
      bodyHtml: `
        <div class="ui-sheet-note">
          <p>These tones can support mood and relaxation. They are not medical treatment or emergency care.</p>
        </div>
        <div class="ui-tone-controls">
          <div class="ui-tone-grid" id="tone-grid"></div>
          <div class="ui-tone-range-wrap">
            <label for="tone-volume">
              <span>Volume</span>
              <span id="tone-volume-value">${Math.round(toneVolume * 100)}%</span>
            </label>
            <input
              id="tone-volume"
              class="ui-tone-range"
              type="range"
              min="0.04"
              max="0.24"
              step="0.01"
              value="${toneVolume.toFixed(2)}"
            />
          </div>
          <button type="button" id="tone-stop" class="ui-tone-stop">
            ${window.SafeMinuteUI.getIcon(activeTone ? "pause" : "wave")}
            <span>${activeTone ? "Stop audio" : "No audio playing"}</span>
          </button>
        </div>
      `,
      mount: ({ content }) => {
        const grid = content.querySelector("#tone-grid");
        const stopButton = content.querySelector("#tone-stop");
        const volumeInput = content.querySelector("#tone-volume");
        const volumeValue = content.querySelector("#tone-volume-value");

        const updateStopButton = () => {
          stopButton.innerHTML = activeTone
            ? `${window.SafeMinuteUI.getIcon("pause")}<span>Stop audio</span>`
            : `${window.SafeMinuteUI.getIcon("wave")}<span>No audio playing</span>`;
        };

        const renderToneButtons = () => {
          grid.innerHTML = tonePresets
            .map(
              (preset) => `
                <button type="button" class="ui-tone-button ${activeTone?.id === preset.id ? "is-active" : ""}" data-tone-id="${preset.id}">
                  <span class="ui-tone-label">${window.SafeMinuteUI.escapeHtml(preset.label)}</span>
                  <span class="ui-tone-frequency">${window.SafeMinuteUI.escapeHtml(String(preset.frequency))} Hz</span>
                  <span class="ui-tone-description">${window.SafeMinuteUI.escapeHtml(preset.description)}</span>
                </button>
              `
            )
            .join("");

          grid.querySelectorAll("[data-tone-id]").forEach((button) => {
            button.addEventListener("click", async () => {
              if (!supportsAudio) {
                window.SafeMinuteUI.showToast("This browser does not support calming audio.", "error");
                return;
              }

              const preset = tonePresets.find((item) => item.id === button.dataset.toneId);

              if (!preset) {
                return;
              }

              try {
                const didStart = await playTone(preset);
                renderToneButtons();
                updateStopButton();
                window.SafeMinuteUI.showToast(didStart ? `${preset.label} started.` : `${preset.label} stopped.`, "success");
              } catch (error) {
                window.SafeMinuteUI.showToast(error.message, "error");
              }
            });
          });
        };

        renderToneButtons();
        updateStopButton();

        volumeInput.addEventListener("input", () => {
          const nextVolume = Number(volumeInput.value);
          setToneVolume(nextVolume);
          volumeValue.textContent = `${Math.round(nextVolume * 100)}%`;
        });

        stopButton.addEventListener("click", () => {
          if (!activeTone) {
            window.SafeMinuteUI.showToast("Pick a tone to begin.", "info");
            return;
          }

          stopTone();
          renderToneButtons();
          updateStopButton();
          window.SafeMinuteUI.showToast("Audio stopped.", "success");
        });
      }
    });
  };

  window.SafeMinuteUI.setSoundPanelHandler(openSoundPanel);
  window.addEventListener("beforeunload", stopTone);

  const updateCycleUI = () => {
    progressLabel.textContent = `Cycle ${Math.min(currentRound + 1, config.rounds)} of ${config.rounds}`;
    [...dotsRoot.children].forEach((dot, index) => {
      dot.classList.toggle("is-active", index === Math.min(currentRound, config.rounds - 1));
    });
  };

  const persistExercise = async () => {
    if (saved) {
      return;
    }

    saved = true;
    const durationSeconds = Math.max(60, Math.round((Date.now() - startedAt) / 1000));
    await window.SafeMinuteApi.saveExercise(session.id, {
      method: config.method,
      durationSeconds,
      notes: {
        mode,
        roundsCompleted: Math.max(currentRound, 1)
      }
    });
  };

  const showCompletion = () => {
    cue.textContent = "You are safe here";
    title.textContent = "A little softer now";
    progressLabel.textContent = `Completed ${config.rounds} cycles`;
    [...dotsRoot.children].forEach((dot) => dot.classList.add("is-active"));
    finishButton.innerHTML = `${window.SafeMinuteUI.getIcon("check")}<span>Continue</span>`;

    if (mode === "panic") {
      secondaryButton.classList.remove("hidden");
      secondaryButton.classList.add("inline-flex");
      secondaryButton.href = "/pages/grounding.html?mode=panic-followup";
      secondaryButton.innerHTML = `${window.SafeMinuteUI.getIcon("compass")}<span>Need more grounding?</span>`;
    }
  };

  const runStep = () => {
    const step = sequence[currentStep];
    cue.textContent = step.label;
    title.textContent = step.label;
    circle.style.transform = `scale(${step.scale})`;
    circle.classList.remove("is-expanded", "is-hold", "is-contract");
    circle.classList.add(step.className);

    activeTimer = window.setTimeout(() => {
      currentStep += 1;

      if (currentStep === sequence.length) {
        currentStep = 0;
        currentRound += 1;
        updateCycleUI();
      }

      if (currentRound >= config.rounds) {
        persistExercise()
          .then(showCompletion)
          .catch((error) => {
            saved = false;
            window.SafeMinuteUI.showToast(error.message, "error");
          });
        return;
      }

      runStep();
    }, step.duration);
  };

  updateCycleUI();
  window.setTimeout(runStep, 450);

  finishButton.addEventListener("click", async () => {
    if (activeTimer) {
      clearTimeout(activeTimer);
    }

    stopTone();

    try {
      await persistExercise();
      window.location.href = "/pages/session-feedback.html";
    } catch (error) {
      saved = false;
      window.SafeMinuteUI.showToast(error.message, "error");
    }
  });

  secondaryButton.addEventListener("click", async (event) => {
    if (secondaryButton.classList.contains("hidden")) {
      return;
    }

    try {
      await persistExercise();
    } catch (error) {
      saved = false;
      event.preventDefault();
      window.SafeMinuteUI.showToast(error.message, "error");
    }
  });
});
