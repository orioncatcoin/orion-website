(() => {
  const BEHAVIOR_PLAYBOOK = [
    {
      id: "reels-burst",
      title: "Reels Burst",
      tags: ["reels", "launch", "reach", "video"],
      description: "Ship 2 short edits/day with one clear CTA and one proof artifact to maximize discovery and trust.",
    },
    {
      id: "trust-loop",
      title: "Trust Loop",
      tags: ["trust", "audit", "docs", "credibility"],
      description: "Pair each hype post with one measurable protocol signal: cadence score, gate status, or test evidence.",
    },
    {
      id: "game-retention",
      title: "Game Retention Loop",
      tags: ["game", "retention", "arcade", "engagement"],
      description: "Run mission windows and leaderboard refresh bursts at fixed UTC slots to create repeat play behavior.",
    },
    {
      id: "holder-convert",
      title: "Holder Conversion",
      tags: ["convert", "holders", "community", "cta"],
      description: "Route traffic from social clips into one owned funnel page with wallet-connect and docs links.",
    },
    {
      id: "ama-cycle",
      title: "AMA Cycle",
      tags: ["community", "ama", "social", "discord"],
      description: "Anchor weekly AMA cadence to roadmap checkpoints and publish post-AMA summary receipts.",
    },
  ];

  const SCENARIO_NOTES = {
    ignite: [
      "Scenario pulse: creator-collab spike with strict anti-scam message pinned.",
      "Scenario pulse: mission challenge weekend driving replay loops into docs funnel.",
      "Scenario pulse: short-form burst with same-day transparency receipt follow-up.",
    ],
    stabilize: [
      "Scenario pulse: trust-first week with cadence score recap and gate-change explainer.",
      "Scenario pulse: audit-progress narrative paired with proof links and AMA slots.",
      "Scenario pulse: slower posting tempo, higher evidence density, lower churn risk.",
    ],
    convert: [
      "Scenario pulse: conversion sprint routing social traffic into one controlled action page.",
      "Scenario pulse: hold-focused campaign with risk notice + utility path in same CTA block.",
      "Scenario pulse: game leaderboard event bridged into docs and buy flow sequence.",
    ],
  };

  const defaults = {
    brand: "ORION Cat Coin",
    ticker: "ORCAT",
    prefix: "$ORCAT",
    chain: "Base",
    chainId: 8453,
    supply: "1,000,000,000",
    tax: "0%",
    minting: "Disabled",
    contractAddress: "TBD_AFTER_DEPLOY",
    poolAddress: "TBD_AFTER_DEPLOY",
    links: {
      dex: "#",
      lpLockProof: "#",
      startHere: "./start-here.html",
      howToBuy: "./how-to-buy.html",
      antiScam: "./anti-scam.html",
      risk: "./risk.html",
      impact: "./impact.html",
      contractPools: "./contract-and-pools.html",
      whitepaper: "../../orion-protocol/docs/whitepaper/orion-whitepaper-v1.md",
      arcade: "../../orion-protocol/apps/orion-arcade/index.html",
      docs: "./docs.html",
      launchPlan: "../../orion-protocol/docs/launch/orion-launch-plan.md",
      readiness: "../../orion-protocol/docs/launch/orion-launch-readiness-2026-02-22.md",
      litepaper: "../02-Token/litepaper.md",
      factSheet: "../02-Token/fact-sheet.md",
      x: "https://x.com/orioncatcoin",
      instagram: "https://instagram.com/orioncatcoin",
      telegram: "https://t.me/orioncatcoin",
      discord: "https://discord.gg/orioncatcoin",
    },
  };

  const external = window.ORION_SITE_CONFIG || {};
  const links = { ...defaults.links, ...(external.links || {}) };
  const config = { ...defaults, ...external, links };
  const ADDRESS_REGEX = /^0x[a-fA-F0-9]{40}$/;
  const ZERO_ADDRESS_REGEX = /^0x0{40}$/i;

  function isLiveAddress(value) {
    return ADDRESS_REGEX.test(String(value || "")) && !ZERO_ADDRESS_REGEX.test(String(value || ""));
  }

  function bindText(name, value) {
    document.querySelectorAll(`[data-bind="${name}"]`).forEach((el) => {
      el.textContent = value;
    });
  }

  function setHref(id, value) {
    const el = document.getElementById(id);
    if (!el || !value) return;
    el.setAttribute("href", value);
    if (/^https?:\/\//.test(value)) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noreferrer");
    }
  }

  function wireLinks() {
    const map = {
      navStartHereLink: config.links.startHere,
      navHowToBuyLink: config.links.howToBuy,
      navAntiScamLink: config.links.antiScam,
      navRiskLink: config.links.risk,
      navImpactLink: config.links.impact,
      startHereNavCtaLink: config.links.startHere,
      storyImpactLink: config.links.impact,
      storyRescueLink: config.links.arcade ? `${config.links.arcade.replace(/index\.html$/, "")}rescue-governance.html` : "",
      heroDexLink: config.links.dex,
      heroWhitepaperLink: config.links.whitepaper,
      heroArcadeLink: config.links.arcade,
      navDocsLink: config.links.docs,
      docsLink: config.links.docs,
      factSheetLink: config.links.factSheet,
      litepaperLink: config.links.litepaper,
      tokenHowToBuyLink: config.links.howToBuy,
      launchPlanLink: config.links.launchPlan,
      readinessLink: config.links.readiness,
      xLink: config.links.x,
      instagramLink: config.links.instagram,
      telegramLink: config.links.telegram,
      discordLink: config.links.discord,
      docsWhitepaperLink: config.links.whitepaper,
      docsFactSheetLink: config.links.factSheet,
      docsRiskLink: config.links.risk,
      docsLaunchPlanLink: config.links.launchPlan,
      docsReadinessLink: config.links.readiness,
      docsLitepaperLink: config.links.litepaper,
      docsArcadeLink: config.links.arcade,
      docsStartHereLink: config.links.startHere,
      docsHowToBuyLink: config.links.howToBuy,
      docsAntiScamLink: config.links.antiScam,
      docsImpactLink: config.links.impact,
      docsContractPoolsLink: config.links.contractPools,
      startHereBuyLink: config.links.dex,
      startHereDocsLink: config.links.docs,
      startHereHowToBuyLink: config.links.howToBuy,
      startHereContractPoolsLink: config.links.contractPools,
      startHereLaunchPlanLink: config.links.launchPlan,
      startHereArcadeLink: config.links.arcade,
      startHereRiskLink: config.links.risk,
      startHereAntiScamLink: config.links.antiScam,
      startHereImpactLink: config.links.impact,
      startHereXLink: config.links.x,
      startHereInstagramLink: config.links.instagram,
      startHereTelegramLink: config.links.telegram,
      startHereDiscordLink: config.links.discord,
      howToBuyStartHereLink: config.links.startHere,
      howToBuyContractPoolsLink: config.links.contractPools,
      howToBuyDexLink: config.links.dex,
      howToBuyRiskLink: config.links.risk,
      antiScamStartHereLink: config.links.startHere,
      antiScamHowToBuyLink: config.links.howToBuy,
      antiScamContractPoolsLink: config.links.contractPools,
      antiScamSecurityLink: "mailto:security@orioncatcoin.com",
      riskStartHereLink: config.links.startHere,
      riskHowToBuyLink: config.links.howToBuy,
      riskDocsLink: config.links.docs,
      impactStartHereLink: config.links.startHere,
      impactRescueLink: config.links.arcade ? `${config.links.arcade.replace(/index\.html$/, "")}rescue-governance.html` : "",
      impactDocsLink: config.links.docs,
      impactRiskLink: config.links.risk,
      contractPoolsStartHereLink: config.links.startHere,
      contractPoolsHowToBuyLink: config.links.howToBuy,
      contractPoolsBuyLink: config.links.dex,
      contractPoolsBuyLinkRow: config.links.dex,
      contractPoolsLpLockLink: config.links.lpLockProof,
      contractPoolsRiskLink: config.links.risk,
      contractPoolsExplorerLink: isLiveAddress(config.contractAddress)
        ? `https://basescan.org/address/${config.contractAddress}`
        : "https://basescan.org",
    };

    Object.entries(map).forEach(([id, href]) => setHref(id, href));
  }

  function markActiveNav() {
    const current = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".site-nav a[href]").forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (!href || href.startsWith("#")) return;
      const target = href.split("/").pop();
      if (target === current) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function wireMenu() {
    const button = document.getElementById("menuToggle");
    const header = document.querySelector(".site-header");
    if (!button || !header) return;

    button.addEventListener("click", () => {
      const open = header.classList.toggle("nav-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });

    header.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("nav-open");
        button.setAttribute("aria-expanded", "false");
      });
    });
  }

  function wireCopyContract() {
    const button = document.getElementById("copyContractBtn");
    const toast = document.getElementById("copyToast");
    const label = document.getElementById("contractAddress");
    if (!button || !toast || !label) return;

    button.addEventListener("click", async () => {
      const contract = (config.contractAddress || label.textContent || "").trim();
      if (!contract || contract === "TBD_AFTER_DEPLOY") {
        toast.textContent = "Set contract address in config.js first.";
        return;
      }

      try {
        await navigator.clipboard.writeText(contract);
        toast.textContent = "Contract copied.";
      } catch {
        toast.textContent = "Clipboard blocked. Copy manually.";
      }
    });
  }

  function wireReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    nodes.forEach((node) => observer.observe(node));
  }

  function clampMetric(value) {
    return Math.max(0, Math.min(100, Math.round(value)));
  }

  function computeBehaviorMetrics(mode, heat) {
    const heatOffset = heat - 50;

    if (mode === "ignite") {
      return {
        reach: clampMetric(68 + heatOffset * 0.55),
        trust: clampMetric(61 - Math.max(0, heatOffset) * 0.32 + Math.max(0, -heatOffset) * 0.18),
        conversion: clampMetric(48 + heatOffset * 0.18),
      };
    }

    if (mode === "stabilize") {
      return {
        reach: clampMetric(52 + heatOffset * 0.2),
        trust: clampMetric(76 + Math.max(0, -heatOffset) * 0.24 - Math.max(0, heatOffset) * 0.1),
        conversion: clampMetric(51 + heatOffset * 0.14),
      };
    }

    return {
      reach: clampMetric(57 + heatOffset * 0.24),
      trust: clampMetric(66 - Math.max(0, heatOffset) * 0.15 + Math.max(0, -heatOffset) * 0.12),
      conversion: clampMetric(71 + heatOffset * 0.34),
    };
  }

  function pickScenario(mode, randomize = false) {
    const pool = SCENARIO_NOTES[mode] || SCENARIO_NOTES.ignite;
    if (!pool.length) return "";
    if (randomize) {
      return pool[Math.floor(Math.random() * pool.length)];
    }
    return pool[0];
  }

  function renderBehaviorSteps(mode, heat) {
    if (mode === "ignite") {
      if (heat >= 70) {
        return [
          "Keep post velocity high but pin one anti-scam and one proof-of-cadence artifact.",
          "Run creator collabs with strict brand-safe link policy.",
          "Schedule reactive clips within 2 hours of major community spikes.",
        ];
      }
      return [
        "Use 2 short-form clips/day and one carousel for distribution consistency.",
        "Push one gameplay challenge prompt every 24h to seed loop behavior.",
        "Attach every promotional post to a docs/whitepaper source link.",
      ];
    }

    if (mode === "stabilize") {
      return [
        "Shift to proof-first content ratio: 60% transparency, 40% hype.",
        "Publish cadence score and launch gate movement on a fixed weekly clock.",
        "Highlight reliability controls (bond, timelock, claim gating) in plain language.",
      ];
    }

    return [
      "Drive social traffic to one conversion surface (buy link + docs + risk disclaimer).",
      "Use urgency windows tied to missions/leaderboard events, not price claims.",
      "Retarget high-intent users with trust artifacts before conversion prompts.",
    ];
  }

  function computeBehaviorMessage(mode, heat) {
    if (mode === "ignite") {
      if (heat >= 75) {
        return {
          headline: "Ignite mode with high momentum.",
          summary:
            "Keep energy aggressive but pair every viral post with hard proof signals to avoid trust decay during acceleration.",
        };
      }
      return {
        headline: "Ignite mode with medium momentum.",
        summary:
          "Build attention through repeated short-form loops while preserving protocol trust through visible, consistent receipts.",
      };
    }

    if (mode === "stabilize") {
      return {
        headline: "Stabilize mode engaged.",
        summary:
          "Bias toward operational clarity and reliability evidence. This mode reduces churn when hype cycles cool down.",
      };
    }

    return {
      headline: "Convert mode optimized.",
      summary:
        "Focus on converting attention into durable holders using one clear funnel and credibility checkpoints at each step.",
    };
  }

  function wireBehaviorConsole() {
    const heatInput = document.getElementById("behaviorHeat");
    const heatLabel = document.getElementById("behaviorHeatLabel");
    const modeSelect = document.getElementById("behaviorMode");
    const headline = document.getElementById("behaviorHeadline");
    const summary = document.getElementById("behaviorSummary");
    const scenarioNote = document.getElementById("behaviorScenarioNote");
    const scenarioBtn = document.getElementById("behaviorScenarioBtn");
    const copyBriefBtn = document.getElementById("behaviorCopyBriefBtn");
    const stepsNode = document.getElementById("behaviorSteps");
    const reachLabel = document.getElementById("behaviorReachLabel");
    const trustLabel = document.getElementById("behaviorTrustLabel");
    const conversionLabel = document.getElementById("behaviorConversionLabel");
    const reachBar = document.getElementById("behaviorReachBar");
    const trustBar = document.getElementById("behaviorTrustBar");
    const conversionBar = document.getElementById("behaviorConversionBar");
    if (
      !heatInput ||
      !heatLabel ||
      !modeSelect ||
      !headline ||
      !summary ||
      !stepsNode ||
      !scenarioNote ||
      !scenarioBtn ||
      !copyBriefBtn ||
      !reachLabel ||
      !trustLabel ||
      !conversionLabel ||
      !reachBar ||
      !trustBar ||
      !conversionBar
    ) return;

    const readStepText = () =>
      Array.from(stepsNode.querySelectorAll(".behavior-step"))
        .map((node, index) => `${index + 1}. ${node.textContent}`)
        .join("\n");

    const copyBrief = async () => {
      const lines = [
        `[ORION Strategy Brief]`,
        `Mode: ${modeSelect.value}`,
        `Heat: ${heatInput.value}/100`,
        `Headline: ${headline.textContent}`,
        `Summary: ${summary.textContent}`,
        `Scenario: ${scenarioNote.textContent}`,
        `Reach: ${reachLabel.textContent}`,
        `Trust: ${trustLabel.textContent}`,
        `Conversion: ${conversionLabel.textContent}`,
        `Actions:\n${readStepText()}`,
      ];
      const brief = lines.join("\n");
      try {
        await navigator.clipboard.writeText(brief);
        copyBriefBtn.textContent = "Copied";
        window.setTimeout(() => {
          copyBriefBtn.textContent = "Copy Strategy Brief";
        }, 1200);
      } catch {
        copyBriefBtn.textContent = "Copy Failed";
        window.setTimeout(() => {
          copyBriefBtn.textContent = "Copy Strategy Brief";
        }, 1200);
      }
    };

    const render = (randomScenario = false) => {
      const heat = Number(heatInput.value || 0);
      const mode = modeSelect.value || "ignite";
      heatLabel.textContent = String(heat);

      const message = computeBehaviorMessage(mode, heat);
      headline.textContent = message.headline;
      summary.textContent = message.summary;
      scenarioNote.textContent = pickScenario(mode, randomScenario);

      const steps = renderBehaviorSteps(mode, heat);
      stepsNode.innerHTML = steps.map((step) => `<div class="behavior-step">${step}</div>`).join("");

      const metrics = computeBehaviorMetrics(mode, heat);
      reachLabel.textContent = String(metrics.reach);
      trustLabel.textContent = String(metrics.trust);
      conversionLabel.textContent = String(metrics.conversion);
      reachBar.style.width = `${metrics.reach}%`;
      trustBar.style.width = `${metrics.trust}%`;
      conversionBar.style.width = `${metrics.conversion}%`;
    };

    heatInput.addEventListener("input", () => render(false));
    modeSelect.addEventListener("change", () => render(true));
    scenarioBtn.addEventListener("click", () => render(true));
    copyBriefBtn.addEventListener("click", () => {
      void copyBrief();
    });
    render(false);
  }

  function wireBehaviorSearch() {
    const input = document.getElementById("behaviorSearchInput");
    const tagFilters = document.getElementById("behaviorTagFilters");
    const results = document.getElementById("behaviorSearchResults");
    if (!input || !results || !tagFilters) return;

    const uniqueTags = Array.from(new Set(BEHAVIOR_PLAYBOOK.flatMap((item) => item.tags))).sort();
    tagFilters.innerHTML = [`<button type="button" class="behavior-tag" data-tag="">all</button>`]
      .concat(uniqueTags.map((tag) => `<button type="button" class="behavior-tag" data-tag="${tag}">${tag}</button>`))
      .join("");

    const render = () => {
      const query = (input.value || "").trim().toLowerCase();
      const matches = BEHAVIOR_PLAYBOOK.filter((item) => {
        if (!query) return true;
        const haystack = `${item.title} ${item.description} ${item.tags.join(" ")}`.toLowerCase();
        return haystack.includes(query);
      });

      if (!matches.length) {
        results.innerHTML = "<div class='behavior-card'><p>No matching pattern. Try keywords like trust, reels, game.</p></div>";
        return;
      }

      results.innerHTML = matches
        .map(
          (item) => `
            <article class="behavior-card">
              <h4>${item.title}</h4>
              <p>${item.description}</p>
            </article>
          `
        )
        .join("");
    };

    input.addEventListener("input", render);
    tagFilters.addEventListener("click", (event) => {
      const target = event.target.closest(".behavior-tag");
      if (!target) return;
      input.value = target.dataset.tag || "";
      render();
    });
    render();
  }

  function init() {
    bindText("brand", config.brand);
    bindText("ticker", config.ticker);
    bindText("prefix", config.prefix);
    bindText("chain", config.chain);
    bindText("supply", config.supply);
    bindText("tax", config.tax);
    bindText("minting", config.minting);
    bindText("contractAddress", config.contractAddress);
    bindText("poolAddress", config.poolAddress);

    const year = document.getElementById("yearLabel");
    if (year) {
      year.textContent = new Date().getFullYear().toString();
    }

    wireLinks();
    markActiveNav();
    wireMenu();
    wireCopyContract();
    wireReveal();
    wireBehaviorConsole();
    wireBehaviorSearch();
  }

  init();
})();
