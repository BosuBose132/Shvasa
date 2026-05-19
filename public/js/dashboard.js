document.addEventListener("DOMContentLoaded", async () => {
  const page = document.body.dataset.page;
  const icon = window.SafeMinuteUI.getIcon;

  if (!["dashboard", "progress"].includes(page)) {
    return;
  }

  const user = await window.SafeMinuteApi.ensureAuthenticated();

  if (!user) {
    return;
  }

  const topbarConfig =
    page === "dashboard"
      ? {
          title: "Shvasa",
          subtitle: "You are safe.",
          currentPage: "dashboard",
          showLogout: false
        }
      : {
          title: "Your journal",
          subtitle: "Patterns, wins, and what is helping most.",
          backHref: "/pages/dashboard.html"
        };

  window.SafeMinuteUI.renderTopbar(topbarConfig);
  window.SafeMinuteUI.renderBottomNav(page);

  try {
    if (page === "dashboard") {
      const quickStartRoutes = {
        heart_racing: "/pages/breathing.html?mode=heart-racing",
        overthinking: "/pages/thought-dump.html?mode=overthinking",
        panic: "/pages/grounding.html?mode=panic",
        crying: "/pages/breathing.html?mode=crying",
        lonely: "/pages/support-circle.html?mode=lonely",
        cannot_sleep: "/pages/breathing.html?mode=sleep",
        work_stress: "/pages/thought-dump.html?mode=work-stress",
        unsure: "/pages/sand-therapy.html?mode=reset"
      };

      document.querySelectorAll("[data-home-icon]").forEach((node) => {
        const iconName = node.dataset.homeIcon;
        node.innerHTML = icon(iconName);
      });

      document.querySelectorAll("[data-quick-start]").forEach((link) => {
        link.addEventListener("click", async (event) => {
          event.preventDefault();
          const anxietyType = link.dataset.quickStart;

          try {
            link.classList.add("pointer-events-none", "opacity-75");
            const data = await window.SafeMinuteApi.createSession({
              anxietyType,
              metadata: {
                source: "dashboard-quick-action",
                platform: /Mobi|Android/i.test(navigator.userAgent) ? "mobile" : "web"
              }
            });

            window.SafeMinuteApi.saveActiveSession({
              id: data.session.id,
              anxietyType: data.session.anxietyType,
              startedAt: data.session.startedAt
            });

            window.location.href = link.dataset.quickRoute || quickStartRoutes[anxietyType] || data.recommendation.route;
          } catch (error) {
            link.classList.remove("pointer-events-none", "opacity-75");
            window.SafeMinuteUI.showToast(error.message, "error");
          }
        });
      });

      const progress = await window.SafeMinuteApi.getProgressDashboard();
      const recommendation = await window.SafeMinuteApi.getRecommendation(progress.summary.mostCommonTriggerKey || "unsure");
      const recommendationLink = document.getElementById("dashboard-recommendation-link");
      const recommendationTrigger = progress.summary.mostCommonTriggerKey || "unsure";
      const recommendationRoute = recommendation.recommendation.route;

      const firstName = user.preferredName || user.name.split(" ")[0];
      document.getElementById("dashboard-support-quote").textContent =
        recommendation.recommendation.reasons[0] || `${firstName}, this feeling is not forever. You are stronger than you think.`;
      document.getElementById("dashboard-recommendation-title").textContent = recommendation.recommendation.primaryMethod.label;
      document.getElementById("dashboard-recommendation-copy").textContent = recommendation.recommendation.supportiveCopy;
      recommendationLink.href = recommendationRoute;

      recommendationLink.addEventListener("click", async (event) => {
        event.preventDefault();

        try {
          window.SafeMinuteUI.setButtonLoading(recommendationLink, true, "Opening...");
          const data = await window.SafeMinuteApi.createSession({
            anxietyType: recommendationTrigger,
            metadata: {
              source: "dashboard-recommendation",
              platform: /Mobi|Android/i.test(navigator.userAgent) ? "mobile" : "web"
            }
          });

          window.SafeMinuteApi.saveActiveSession({
            id: data.session.id,
            anxietyType: data.session.anxietyType,
            startedAt: data.session.startedAt
          });

          window.location.href = recommendationRoute;
        } catch (error) {
          window.SafeMinuteUI.setButtonLoading(recommendationLink, false);
          window.SafeMinuteUI.showToast(error.message, "error");
        }
      });

      const summaryMethodWords = progress.summary.mostEffectiveMethod.split(" ").slice(0, 2).join(" ");
      document.getElementById("dashboard-insights").innerHTML = `
        <article class="mini-stat rounded-[1.45rem] p-4">
          <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Sessions</p>
          <p class="mt-2 text-lg font-semibold text-slate-900">${progress.summary.totalCalmSessions}</p>
        </article>
        <article class="mini-stat rounded-[1.45rem] p-4">
          <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Trigger</p>
          <p class="mt-2 text-sm font-semibold text-slate-900">${window.SafeMinuteUI.escapeHtml(progress.summary.mostCommonTrigger)}</p>
        </article>
        <article class="mini-stat rounded-[1.45rem] p-4">
          <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Best fit</p>
          <p class="mt-2 text-sm font-semibold text-slate-900">${window.SafeMinuteUI.escapeHtml(summaryMethodWords || "Grounding")}</p>
        </article>
      `;
    }

    if (page === "progress") {
      const chart = document.getElementById("weekly-chart");
      const hints = document.getElementById("pattern-hints");
      const recent = document.getElementById("progress-recent");

      window.SafeMinuteUI.renderSkeleton(chart, 1);
      window.SafeMinuteUI.renderSkeleton(hints, 2);
      window.SafeMinuteUI.renderSkeleton(recent, 3);

      const progress = await window.SafeMinuteApi.getProgressDashboard();

      document.getElementById("summary-total").textContent = progress.summary.totalCalmSessions;
      document.getElementById("summary-trigger").textContent = progress.summary.mostCommonTrigger;
      document.getElementById("summary-method").textContent = progress.summary.mostEffectiveMethod;
      document.getElementById("summary-time").textContent = progress.summary.timeOfDay;

      const maxCount = Math.max(...progress.weeklyProgress.map((item) => item.count), 1);
      chart.innerHTML = `
        <div class="glass-card rounded-[2rem] p-5">
          <div class="flex h-44 items-end gap-3">
            ${progress.weeklyProgress
              .map((item) => {
                const percentage = Math.max((item.count / maxCount) * 100, item.count ? 18 : 6);
                return `
                  <div class="flex flex-1 flex-col items-center gap-3">
                    <div class="flex h-full w-full items-end">
                      <div class="w-full rounded-t-[1.25rem] bg-gradient-to-t from-[#8da8ff] via-[#b6b8ff] to-[#c2f0f1]" style="height: ${percentage}%"></div>
                    </div>
                    <div class="text-center">
                      <p class="text-sm font-semibold text-slate-900">${item.count}</p>
                      <p class="text-xs text-slate-500">${item.label}</p>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;

      hints.innerHTML = progress.patternHints
        .map(
          (hint) => `
            <li class="glass-card night-note rounded-[1.5rem] px-4 py-4 text-sm text-slate-600">${window.SafeMinuteUI.escapeHtml(hint)}</li>
          `
        )
        .join("");

      recent.innerHTML = progress.recentSessions.length
        ? progress.recentSessions
            .map(
              (session) => `
                <article class="glass-card rounded-[1.75rem] p-5">
                  <div class="flex items-center justify-between gap-4">
                    <div>
                      <p class="text-sm text-slate-500">${window.SafeMinuteUI.formatDateTime(session.createdAt)}</p>
                      <h3 class="mt-1 text-base font-semibold text-slate-950">${window.SafeMinuteUI.escapeHtml(session.anxietyType)}</h3>
                    </div>
                    <p class="text-sm text-slate-500">${session.durationSeconds}s</p>
                  </div>
                  <p class="mt-4 text-sm text-slate-600">${window.SafeMinuteUI.escapeHtml(session.methods.join(" / ") || "No exercises saved yet.")}</p>
                </article>
              `
            )
            .join("")
        : `
            <article class="glass-card rounded-[1.75rem] p-5 text-sm text-slate-600">
              Finish a few calm sessions to unlock pattern tracking.
            </article>
          `;
    }
  } catch (error) {
    window.SafeMinuteUI.showToast(error.message, "error");
  }
});
