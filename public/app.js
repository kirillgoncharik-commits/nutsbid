
  // Send a clean page address; campaign labels are separate from contact/form query strings.
  function analyticsContext() {
    const context = {
      page_location: location.origin + location.pathname,
      page_referrer: '',
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    };
    try { const ref = new URL(document.referrer); context.page_referrer = ref.origin + ref.pathname; } catch (_) {}
    const query = new URLSearchParams(location.search);
    for (const [utm, field] of Object.entries({utm_source:'campaign_source', utm_medium:'campaign_medium', utm_campaign:'campaign_name', utm_content:'campaign_content', utm_term:'campaign_term'})) {
      const value = query.get(utm);
      if (value && /^[a-zA-Z0-9_. -]{1,100}$/.test(value) && !/\d{7}/.test(value)) context[field] = value;
    }
    if (query.get('codex_test') === 'seo_20261107') { context.debug_mode = true; context.test_run = 'seo_20261107'; }
    return context;
  }
  function analyticsPage() {
    return {site: location.hostname.replace(/^www\./, ''), language: document.documentElement.lang || 'en', page_path: location.pathname};
  }
(() => {
  const config = window.__NUTS__ || {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const consentKey = "nuts_analytics_consent_v1";
  const squirrelKey = "nuts_squirrel_seen_v1";
  const gaId = document.querySelector('meta[name="ga-measurement-id"]')?.content.trim();

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", {
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied", wait_for_update: 500
  });

  let analyticsLoaded = false;
  const readConsent = () => { try { return localStorage.getItem(consentKey); } catch (_) { return null; } };
  const loadAnalytics = () => {
    if (!gaId || readConsent() !== "granted") return;
    window["ga-disable-" + gaId] = false;
    window.gtag("consent", "update", { analytics_storage: "granted" });
    if (analyticsLoaded) return;
    analyticsLoaded = true;
    window.gtag("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.append(script);
    window.gtag("js", new Date());
    window.gtag("config", gaId, { ...analyticsContext(), anonymize_ip: true, send_page_view: true, locale: config.locale || "en" });
  };
  const track = (name, params = {}) => {
    if (readConsent() !== "granted") return;
    loadAnalytics();
    window.gtag("event", name, { ...analyticsPage(), locale: config.locale || "en", ...params });
  };

  const cookie = document.querySelector("[data-cookie]");
  if (cookie && !readConsent()) cookie.hidden = false;
  document.querySelectorAll("[data-consent]").forEach((button) => button.addEventListener("click", () => {
    const value = button.dataset.consent;
    try { localStorage.setItem(consentKey, value); } catch (_) { /* Remain opted out without storage. */ }
    if (cookie) cookie.hidden = true;
    if (value === "granted") loadAnalytics();
    else { window["ga-disable-" + gaId] = true; window.gtag("consent", "update", { analytics_storage: "denied" }); }
  }));
  loadAnalytics();
  const settings = document.querySelector("[data-settings]");
  settings?.addEventListener("click", () => {
    if (cookie) { cookie.hidden = false; cookie.querySelector("button")?.focus(); }
  });
  const menu = document.querySelector(".languages");
  const hamburger = document.querySelector(".hamburger");
  const nav = document.querySelector("#nav");
  const setNav = open => {
    hamburger?.setAttribute("aria-expanded",String(open));
    nav?.classList.toggle("open",open);
    if (open) menu.open = false;
  };
  hamburger?.addEventListener("click", () => setNav(!nav.classList.contains("open")));
  document.addEventListener("click", e => {
    if (!menu.contains(e.target)) menu.open = false;
    if (!hamburger?.contains(e.target)) setNav(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
    if (nav?.classList.contains("open")) { setNav(false); hamburger.focus(); }
  });

  const updateLanguageLinks = () => {
    const target = document.getElementById(location.hash.slice(1));
    const suffix = target && document.querySelector("main")?.contains(target) ? location.hash : "";
    document.querySelectorAll("[data-locale-link]").forEach(link => {link.hash = suffix;});
  };
  document.querySelectorAll("[data-locale-link]").forEach(link => {
    link.addEventListener("click", () => track("language_change", {from_locale:config.locale,to_locale:link.hreflang}));
  });
  const openTopic = id => {
    const topic = document.getElementById(id);
    if (!topic?.matches("details.topic")) return;
    document.querySelectorAll("details.topic").forEach(other => {other.open = other === topic;});
  };
  const syncHash = () => { openTopic(location.hash.slice(1)); updateLanguageLinks(); };
  window.addEventListener("hashchange",syncHash);
  syncHash();
  document.querySelectorAll("[data-topic]").forEach(link => link.addEventListener("click", () => {
    openTopic(link.dataset.topic);
    track("mandate_view", {section_id:link.dataset.topic});
  }));
  if ("IntersectionObserver" in window) {
    const sections = new IntersectionObserver(entries => entries.forEach(({target,isIntersecting}) => {
      if (!isIntersecting) return;
      track(target.dataset.trackSection === "portfolio" ? "portfolio_view" : "service_section_view", {section_id:target.id});
      sections.unobserve(target);
    }), {threshold:.12});
    document.querySelectorAll("[data-track-section]").forEach(el => sections.observe(el));
  }
  document.querySelectorAll("[data-event]").forEach(link => link.addEventListener("click", () => track(link.dataset.event)));

  const stage = document.querySelector("[data-squirrel-stage]");
  if (stage) {
    let timer;
    const run = replay => {
      if (reducedMotion && !replay) return;
      clearTimeout(timer);
      stage.hidden = false;
      stage.classList.remove("running");
      requestAnimationFrame(() => stage.classList.add("running"));
      timer = setTimeout(() => {stage.hidden = true;}, reducedMotion ? 1300 : 2650);
      track(replay ? "squirrel_replay" : "squirrel_intro");
    };
    document.querySelector("[data-squirrel-replay]")?.addEventListener("click", () => run(true));
    try {
      if (!localStorage.getItem(squirrelKey)) {
        localStorage.setItem(squirrelKey, "1");
        run(false);
      }
    } catch (_) { /* The footer replay also works with blocked storage. */ }
  }

  const form = document.querySelector("[data-contact-form]");
  if (form) {
    const loadedAt = form.elements.namedItem("loadedAt");
    if (loadedAt) loadedAt.value = String(Date.now());
    const details = form.elements.namedItem("details");
    details.addEventListener("input", () => {
      details.setCustomValidity(details.value.trim().length < details.minLength ? details.dataset.minMessage : "");
    });
    let started = false;
    let submitting = false;
    form.addEventListener("input", () => { if (!started) { started = true; track("contact_start"); } }, { once: true });
    const project = form.elements.namedItem("project");
    const showExample = () => {
      details.placeholder = project.selectedOptions[0]?.dataset.hint || "";
    };
    project.addEventListener("change", showExample);
    window.addEventListener("pageshow", showExample);
    showExample();
    const supported = new Set([...project.options].map(option=>option.value).filter(Boolean));
    document.querySelectorAll("[data-project]").forEach(link => link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      project.value = link.dataset.project;
      showExample();
      track("brief_select", {project_type:project.value});
    }));
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (submitting) return;
      const status = form.querySelector("[data-form-status]");
      status.classList.remove("is-error");
      if (!form.reportValidity()) return;
      submitting = true;
      const button = form.querySelector("button[type=submit]");
      const buttonLabel = button.innerHTML;
      button.disabled = true; button.textContent = config.form.sending;
      const payload = Object.fromEntries(new FormData(form).entries());
      try {
        const response = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json", "accept": "application/json" }, body: JSON.stringify(payload) });
        const result = await response.json().catch(() => null);
        if (!response.ok || result?.ok !== true) throw new Error(`HTTP ${response.status}`);
        status.textContent = config.form.success; form.reset();
        showExample();
        loadedAt.value = String(Date.now());
        if (!payload.website) track("generate_lead", { project_type: supported.has(payload.project) ? payload.project : "unknown" });
      } catch {
        status.textContent = config.form.error; status.classList.add("is-error");
      } finally {
        submitting = false;
        button.disabled = false; button.innerHTML = buttonLabel;
      }
    });
  }
})();

