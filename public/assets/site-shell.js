(function () {
  function translateUi(value) {
    return window.__COOLYNE_TRANSLATE__ ? window.__COOLYNE_TRANSLATE__(value) : value;
  }

  window.__COOLYNE_LOCALIZE_NATIVE__ = function () {
    document.querySelectorAll(".hsa-expert-modal, .hsa-sales-modal, .hsa-cookie-banner, .hsa-home-robot-status, .hsa-home-robot-hint").forEach(localizeInsertedContent);
  };

  function localizeInsertedContent(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement.closest("script, style, svg, .material-symbols-outlined")) {
        node.nodeValue = translateUi(node.nodeValue);
      }
    }
    root.querySelectorAll("[placeholder], [aria-label], [data-success-message], a[href], [data-success-redirect]").forEach(function (element) {
      ["placeholder", "aria-label", "data-success-message"].forEach(function (name) {
        if (element.hasAttribute(name)) element.setAttribute(name, translateUi(element.getAttribute(name)));
      });
      ["href", "data-success-redirect"].forEach(function (name) {
        if (element.hasAttribute(name) && window.__COOLYNE_HREF__) element.setAttribute(name, window.__COOLYNE_HREF__(element.getAttribute(name)));
      });
    });
  }

  function route(key) {
    return (window.__SITE_ROUTES__ || {})[key] || "#";
  }

  function goto(key) {
    window.location.href = route(key);
  }

  function normalize(text) {
    return (text || "").replace(/\s+/g, " ").trim().toLowerCase();
  }

  function iconHtml(name, className) {
    var classes = className || "hsa-shell-icon";

    if (name === "close") {
      return '<svg class="' + classes + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6 18 18"></path><path d="m18 6-12 12"></path></svg>';
    }

    if (name === "mail") {
      return '<svg class="' + classes + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2.4"></rect><path d="m4.8 7 7.2 5.7L19.2 7"></path></svg>';
    }

    if (name === "call") {
      return '<svg class="' + classes + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.9 4.5h2.4l1.4 4.3-1.8 1.8a13.7 13.7 0 0 0 4.5 4.5l1.8-1.8 4.3 1.4v2.4c0 .8-.6 1.5-1.5 1.5h-.8C10.2 18.6 5.4 13.8 5.4 7V6c0-.8.7-1.5 1.5-1.5Z"></path></svg>';
    }

    if (name === "wechat") {
      return '<svg class="' + classes + '" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.12 4.25c-3.45 0-6.24 2.25-6.24 5.03 0 1.58.92 2.99 2.35 3.91L3.38 16l2.93-1.47c.58.13 1.18.2 1.81.2.19 0 .39-.01.58-.03-.05-.28-.08-.56-.08-.86 0-3.24 3.05-5.88 6.82-5.88.21 0 .42.01.63.03-.58-2.16-3.28-3.74-6.13-3.74Z" fill="currentColor"></path><path d="M15.56 8.72c-3.04 0-5.5 1.94-5.5 4.34 0 1.35.78 2.56 2 3.39l-.72 2.33 2.52-1.26c.52.12 1.07.18 1.63.18 3.03 0 5.49-1.94 5.49-4.33 0-2.4-2.46-4.35-5.42-4.35Z" fill="currentColor"></path><circle cx="6.24" cy="9.21" r="0.78" fill="#0d1a34"></circle><circle cx="10.11" cy="9.21" r="0.78" fill="#0d1a34"></circle><circle cx="13.61" cy="12.94" r="0.72" fill="#0d1a34"></circle><circle cx="17.22" cy="12.94" r="0.72" fill="#0d1a34"></circle></svg>';
    }

    return '<svg class="' + classes + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 13.5V12a4.5 4.5 0 1 1 9 0v1.5"></path><rect x="5.5" y="12.5" width="13" height="7" rx="2.5"></rect><path d="M12 16v.1"></path><path d="M9 9.5a3 3 0 0 1 6 0"></path></svg>';
  }

  function showToast(msg) {
    var toast = document.querySelector(".hsa-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "hsa-toast";
      document.body.appendChild(toast);
    }

    toast.textContent = translateUi(msg);
    toast.classList.add("show");
    window.clearTimeout(window.__hsaToastTimer);
    window.__hsaToastTimer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 2600);
  }

  var trackingState = {
    initialized: false,
    visitorId: "",
    sessionId: "",
    pageviewId: "",
    pageStartedAt: 0,
    finalized: false
  };

  function randomId() {
    var bytes = new Uint8Array(12);
    var i;

    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(bytes);
    } else {
      for (i = 0; i < bytes.length; i += 1) {
        bytes[i] = Math.floor(Math.random() * 256);
      }
    }

    return Array.prototype.map.call(bytes, function (byte) {
      return byte.toString(16).padStart(2, "0");
    }).join("");
  }

  function safeStorageGet(storage, key) {
    try {
      return storage.getItem(key) || "";
    } catch (error) {
      return "";
    }
  }

  function safeStorageSet(storage, key, value) {
    try {
      storage.setItem(key, value);
    } catch (error) {
      return;
    }
  }

  function safeStorageRemove(storage, key) {
    try {
      storage.removeItem(key);
    } catch (error) {
      return;
    }
  }

  function getTrackingIds() {
    var visitorId = safeStorageGet(window.localStorage, "hsa-visitor-id");
    var sessionId = safeStorageGet(window.sessionStorage, "hsa-session-id");

    if (!visitorId) {
      visitorId = randomId();
      safeStorageSet(window.localStorage, "hsa-visitor-id", visitorId);
    }

    if (!sessionId) {
      sessionId = randomId();
      safeStorageSet(window.sessionStorage, "hsa-session-id", sessionId);
    }

    return {
      visitorId: visitorId,
      sessionId: sessionId
    };
  }

  function getTrackingPageMeta() {
    return {
      pageTitle: document.title || "",
      pagePath: window.location.pathname || "/",
      pageUrl: window.location.href || "",
      referrer: document.referrer || "",
      utmSource: new URL(window.location.href).searchParams.get("utm_source") || "",
      utmMedium: new URL(window.location.href).searchParams.get("utm_medium") || ""
    };
  }

  function postJson(url, payload, keepalive) {
    return fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload || {}),
      keepalive: Boolean(keepalive)
    }).then(function (response) {
      return response.json().catch(function () {
        return {};
      }).then(function (result) {
        if (!response.ok || !result.ok) {
          throw new Error(result.details || result.error || "Tracking request failed.");
        }
        return result;
      });
    });
  }

  function trackConversion(label, metadata) {
    if (!trackingState.visitorId || !trackingState.sessionId) {
      return;
    }

    postJson("/api/track/conversion", {
      visitorId: trackingState.visitorId,
      sessionId: trackingState.sessionId,
      label: label,
      pageTitle: document.title || "",
      pagePath: window.location.pathname || "/",
      pageUrl: window.location.href || "",
      createdAt: new Date().toISOString(),
      metadata: metadata || {}
    }, true).catch(function () {});
  }

  function finalizeTrackedPageview() {
    var durationSeconds;
    var payload;
    var body;

    if (trackingState.finalized || !trackingState.pageviewId) {
      return;
    }

    trackingState.finalized = true;
    durationSeconds = Math.max(
      1,
      Math.round((Date.now() - trackingState.pageStartedAt) / 1000)
    );
    payload = {
      visitorId: trackingState.visitorId,
      sessionId: trackingState.sessionId,
      pageviewId: trackingState.pageviewId,
      endedAt: new Date().toISOString(),
      durationSeconds: durationSeconds
    };
    body = JSON.stringify(payload);

    if (navigator.sendBeacon) {
      navigator.sendBeacon(
        "/api/track/pageview-complete",
        new Blob([body], { type: "application/json" })
      );
      return;
    }

    fetch("/api/track/pageview-complete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: body,
      keepalive: true
    }).catch(function () {});
  }

  function initVisitorTracking() {
    var ids;
    var payload;

    if (trackingState.initialized) {
      return;
    }

    trackingState.initialized = true;
    ids = getTrackingIds();
    trackingState.visitorId = ids.visitorId;
    trackingState.sessionId = ids.sessionId;
    trackingState.pageStartedAt = Date.now();
    payload = getTrackingPageMeta();
    payload.visitorId = trackingState.visitorId;
    payload.sessionId = trackingState.sessionId;
    payload.startedAt = new Date(trackingState.pageStartedAt).toISOString();
    payload.userAgent = navigator.userAgent || "";

    postJson("/api/track/visit", payload)
      .then(function (result) {
        trackingState.pageviewId = result && result.visit ? result.visit.pageviewId : "";
      })
      .catch(function () {});

    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") {
        finalizeTrackedPageview();
      }
    });

    window.addEventListener("pagehide", finalizeTrackedPageview);
  }

  function trimValue(value) {
    return (typeof value === "string" ? value : "").replace(/\s+/g, " ").trim();
  }

  function trimMultilineValue(value) {
    return (typeof value === "string" ? value : "")
      .replace(/\r\n?/g, "\n")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function cleanLabel(text) {
    return trimValue((text || "").replace(/\*/g, ""));
  }

  function getSubmitButton(form) {
    return form.querySelector('button[type="submit"], input[type="submit"]');
  }

  function getStatusBaseClass(form) {
    return form.classList.contains("hsa-expert-modal__form")
      ? "hsa-expert-modal__status"
      : "hsa-form-status";
  }

  function ensureStatusNode(form) {
    var status = form.__hsaStatusNode;
    var submitButton;

    if (status && status.parentNode) {
      return status;
    }

    status = form.querySelector(".hsa-expert-modal__status, .hsa-form-status");
    if (status) {
      form.__hsaStatusNode = status;
      return status;
    }

    status = document.createElement("p");
    status.className = getStatusBaseClass(form);
    status.setAttribute("aria-live", "polite");

    if (form.classList.contains("hsa-expert-modal__form")) {
      submitButton = getSubmitButton(form);
      if (submitButton && submitButton.parentNode) {
        submitButton.parentNode.insertBefore(status, submitButton);
      } else {
        form.appendChild(status);
      }
    } else if (form.parentNode) {
      form.parentNode.insertBefore(status, form.nextSibling);
    } else {
      form.appendChild(status);
    }

    form.__hsaStatusNode = status;
    return status;
  }

  function setFormStatus(form, message, tone) {
    var status = ensureStatusNode(form);
    var baseClass = getStatusBaseClass(form);

    if (!status) {
      return;
    }

    status.textContent = translateUi(message || "");
    status.className = baseClass + (tone ? " is-" + tone : "");
  }

  function getFieldLabel(field, form) {
    var label;
    var previous;

    if (field.dataset && field.dataset.label) {
      return cleanLabel(field.dataset.label);
    }

    label = field.closest("label");
    if (label) {
      return cleanLabel(label.textContent);
    }

    previous = field.previousElementSibling;
    if (previous && previous.tagName === "LABEL") {
      return cleanLabel(previous.textContent);
    }

    if (field.id) {
      label = form.querySelector('label[for="' + field.id + '"]');
      if (label) {
        return cleanLabel(label.textContent);
      }
    }

    return cleanLabel(field.name || "Field");
  }

  function getFieldValue(field) {
    var selected;

    if (field.type === "checkbox") {
      if (field.checked) {
        return field.value && field.value !== "on" ? trimValue(field.value) : "Yes";
      }
      return "No";
    }

    if (field.type === "radio") {
      return field.checked ? trimValue(field.value) : "";
    }

    if (field.tagName === "TEXTAREA") {
      return trimMultilineValue(field.value);
    }

    if (field.tagName === "SELECT" && field.multiple) {
      selected = Array.prototype.slice.call(field.options)
        .filter(function (option) {
          return option.selected;
        })
        .map(function (option) {
          return trimValue(option.value || option.textContent);
        })
        .filter(Boolean);
      return selected.join(", ");
    }

    return trimValue(field.value);
  }

  function buildFormPayload(form) {
    var fields = [];
    var replyTo = "";
    var elements = form.querySelectorAll("input[name], select[name], textarea[name]");
    var i;
    var field;
    var type;
    var value;
    var payloadField;

    for (i = 0; i < elements.length; i += 1) {
      field = elements[i];
      type = (field.type || field.tagName || "text").toLowerCase();

      if (field.disabled || type === "submit" || type === "button" || type === "reset") {
        continue;
      }

      value = getFieldValue(field);

      if (!value && !field.required && type !== "checkbox") {
        continue;
      }

      payloadField = {
        name: field.name,
        label: getFieldLabel(field, form),
        value: value,
        required: Boolean(field.required),
        type: type
      };

      fields.push(payloadField);

      if ((type === "email" || field.name.toLowerCase() === "email") && value) {
        replyTo = value;
      }
    }

    return {
      formType: form.dataset.formType || "general",
      formLabel: form.dataset.formLabel || "Website Form",
      pageTitle: document.title || "",
      pagePath: window.location.pathname || "",
      pageUrl: window.location.href || "",
      submittedAt: new Date().toISOString(),
      replyTo: replyTo,
      fields: fields
    };
  }

  function validatePayload(payload) {
    var i;
    var field;

    if (!payload.fields.length) {
      return "This form is not configured correctly.";
    }

    for (i = 0; i < payload.fields.length; i += 1) {
      field = payload.fields[i];

      if (field.required && (!field.value || field.value === "No")) {
        return "Please complete the required fields.";
      }

      if ((field.type === "email" || field.name.toLowerCase() === "email") && field.value && !isValidEmail(field.value)) {
        return "Please enter a valid email address.";
      }
    }

    return "";
  }

  var analyticsState = {
    configPromise: null,
    scriptPromise: null,
    measurementId: "",
    initialized: false,
    pageviewBound: false
  };

  function fetchAnalyticsConfig() {
    if (analyticsState.configPromise) {
      return analyticsState.configPromise;
    }

    analyticsState.configPromise = fetch("/api/analytics-config")
      .then(function (response) {
        return response.json().catch(function () {
          return { ok: false, enabled: false, measurementId: "" };
        });
      })
      .catch(function () {
        return { ok: false, enabled: false, measurementId: "" };
      });

    return analyticsState.configPromise;
  }

  function loadAnalyticsScript(measurementId) {
    if (window.gtag && analyticsState.measurementId === measurementId) {
      return Promise.resolve(window.gtag);
    }

    if (analyticsState.scriptPromise) {
      return analyticsState.scriptPromise;
    }

    analyticsState.scriptPromise = new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[data-ga4-script="true"]');
      var script = existing || document.createElement("script");

      function onLoad() {
        resolve(window.gtag || null);
      }

      function onError(error) {
        reject(error || new Error("Unable to load Google Analytics."));
      }

      if (existing) {
        existing.addEventListener("load", onLoad, { once: true });
        existing.addEventListener("error", onError, { once: true });
        return;
      }

      script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
      script.async = true;
      script.dataset.ga4Script = "true";
      script.addEventListener("load", onLoad, { once: true });
      script.addEventListener("error", onError, { once: true });
      document.head.appendChild(script);
    });

    return analyticsState.scriptPromise;
  }

  function trackGaEvent(eventName, params) {
    if (!analyticsState.measurementId || typeof window.gtag !== "function") {
      return;
    }

    window.gtag("event", eventName, params || {});
  }

  function trackGaLeadEvent(params, onComplete) {
    var completed = false;
    var startedAt = Date.now();
    var payload = Object.assign({}, params || {});

    function finish() {
      var elapsed;
      var remaining;

      if (completed) {
        return;
      }

      elapsed = Date.now() - startedAt;
      remaining = 1500 - elapsed;

      if (remaining > 0) {
        window.setTimeout(finish, remaining);
        return;
      }

      completed = true;
      if (typeof onComplete === "function") {
        onComplete();
      }
    }

    if (!analyticsState.measurementId || typeof window.gtag !== "function") {
      finish();
      return;
    }

    payload.event_callback = finish;
    payload.event_timeout = 1200;
    window.gtag("event", "generate_lead", payload);
    window.setTimeout(finish, 1400);
  }

  function getPendingLeadStorageKey() {
    return "hsa-pending-lead";
  }

  function getCurrentPagePath() {
    return (window.location.pathname || "/") + (window.location.search || "");
  }

  function storePendingLead(params) {
    var payload;

    if (!window.sessionStorage) {
      return;
    }

    payload = Object.assign({}, params || {}, {
      storedAt: Date.now()
    });

    safeStorageSet(window.sessionStorage, getPendingLeadStorageKey(), JSON.stringify(payload));
  }

  function readPendingLead() {
    var rawValue;
    var parsed;

    if (!window.sessionStorage) {
      return null;
    }

    rawValue = safeStorageGet(window.sessionStorage, getPendingLeadStorageKey());
    if (!rawValue) {
      return null;
    }

    try {
      parsed = JSON.parse(rawValue);
    } catch (error) {
      safeStorageRemove(window.sessionStorage, getPendingLeadStorageKey());
      return null;
    }

    if (!parsed || typeof parsed !== "object") {
      safeStorageRemove(window.sessionStorage, getPendingLeadStorageKey());
      return null;
    }

    if (parsed.storedAt && Date.now() - parsed.storedAt > 30 * 60 * 1000) {
      safeStorageRemove(window.sessionStorage, getPendingLeadStorageKey());
      return null;
    }

    return parsed;
  }

  function clearPendingLead() {
    if (!window.sessionStorage) {
      return;
    }

    safeStorageRemove(window.sessionStorage, getPendingLeadStorageKey());
  }

  function maybeTrackPendingLead() {
    var normalizedPathname;
    var pendingLead;

    normalizedPathname = (window.location.pathname || "/").replace(/\/+$/, "") || "/";
    if (normalizedPathname.replace(/^\/(fr|de|es)(?=\/|$)/, "") !== "/thanks") {
      return;
    }

    pendingLead = readPendingLead();
    if (!pendingLead) {
      return;
    }

    clearPendingLead();
    trackGaEvent("generate_lead", {
      form_type: pendingLead.form_type || "general",
      form_label: pendingLead.form_label || "Website Form",
      page_path: pendingLead.page_path || document.referrer || getCurrentPagePath()
    });
  }

  function trackGaPageView() {
    var pagePath = getCurrentPagePath();

    trackGaEvent("page_view", {
      page_title: document.title || "",
      page_location: window.location.href || "",
      page_path: pagePath
    });
  }

  function getDownloadFileName(url) {
    var pathname;
    var segments;

    if (!url || !url.pathname) {
      return "";
    }

    pathname = url.pathname;
    segments = pathname.split("/");
    return decodeURIComponent(segments[segments.length - 1] || "");
  }

  function getDownloadExtension(fileName) {
    var lastDotIndex;

    if (!fileName) {
      return "";
    }

    lastDotIndex = fileName.lastIndexOf(".");

    if (lastDotIndex < 0) {
      return "";
    }

    return fileName.slice(lastDotIndex + 1).toLowerCase();
  }

  function isTrackableDownloadLink(anchor) {
    var url;
    var extension;
    var trackableExtensions = {
      pdf: true,
      doc: true,
      docx: true,
      xls: true,
      xlsx: true,
      csv: true,
      ppt: true,
      pptx: true,
      zip: true,
      rar: true,
      "7z": true
    };

    if (!anchor || !anchor.href) {
      return false;
    }

    try {
      url = new URL(anchor.href, window.location.href);
    } catch (error) {
      return false;
    }

    if (url.origin !== window.location.origin) {
      return false;
    }

    if (anchor.hasAttribute("download")) {
      return true;
    }

    extension = getDownloadExtension(getDownloadFileName(url));
    return Boolean(trackableExtensions[extension]);
  }

  function bindFileDownloads() {
    if (document.documentElement.dataset.hsaFileDownloadsBound) {
      return;
    }

    document.documentElement.dataset.hsaFileDownloadsBound = "1";
    document.addEventListener("click", function (event) {
      var anchor = event.target && event.target.closest ? event.target.closest("a[href]") : null;
      var url;
      var fileName;
      var fileExtension;

      if (!anchor || !isTrackableDownloadLink(anchor)) {
        return;
      }

      try {
        url = new URL(anchor.href, window.location.href);
      } catch (error) {
        return;
      }

      fileName = getDownloadFileName(url);
      fileExtension = getDownloadExtension(fileName);

      trackGaEvent("file_download", {
        file_name: fileName,
        file_extension: fileExtension,
        page_path: (window.location.pathname || "/") + (window.location.search || ""),
        link_url: url.pathname
      });
    });
  }

  function bindAnalyticsPageviews() {
    var originalPushState;
    var originalReplaceState;

    if (analyticsState.pageviewBound || typeof window === "undefined") {
      return;
    }

    analyticsState.pageviewBound = true;
    originalPushState = window.history && window.history.pushState;
    originalReplaceState = window.history && window.history.replaceState;

    if (typeof originalPushState === "function") {
      window.history.pushState = function () {
        var result = originalPushState.apply(window.history, arguments);
        window.setTimeout(trackGaPageView, 0);
        return result;
      };
    }

    if (typeof originalReplaceState === "function") {
      window.history.replaceState = function () {
        var result = originalReplaceState.apply(window.history, arguments);
        window.setTimeout(trackGaPageView, 0);
        return result;
      };
    }

    window.addEventListener("popstate", function () {
      window.setTimeout(trackGaPageView, 0);
    });
  }

  function initAnalytics() {
    fetchAnalyticsConfig()
      .then(function (config) {
        var measurementId = trimValue(config && config.measurementId, 64);

        if (!measurementId) {
          return false;
        }

        return loadAnalyticsScript(measurementId).then(function () {
          window.dataLayer = window.dataLayer || [];
          window.gtag =
            window.gtag ||
            function () {
              window.dataLayer.push(arguments);
            };

          if (!analyticsState.initialized || analyticsState.measurementId !== measurementId) {
            window.gtag("js", new Date());
            window.gtag("config", measurementId, { send_page_view: false });
            analyticsState.initialized = true;
          }

          analyticsState.measurementId = measurementId;
          window.__hsaTrackGaEvent = trackGaEvent;
          bindAnalyticsPageviews();
          trackGaPageView();
          maybeTrackPendingLead();
          return true;
        });
      })
      .catch(function () {
        return false;
      });
  }

  function bindManagedForm(form) {
    if (!form || form.dataset.hsaFormBound) {
      return;
    }

    form.dataset.hsaFormBound = "1";
    form.setAttribute("novalidate", "novalidate");
    ensureStatusNode(form);

    form.addEventListener("submit", function (ev) {
      var submitButton = getSubmitButton(form);
      var payload;
      var validationMessage;
      var originalLabel;

      ev.preventDefault();
      payload = buildFormPayload(form);
      validationMessage = validatePayload(payload);

      if (validationMessage) {
        setFormStatus(form, validationMessage, "error");
        return;
      }

      setFormStatus(form, "Sending...", "pending");

      if (submitButton) {
        originalLabel = submitButton.dataset.originalLabel || submitButton.textContent;
        submitButton.dataset.originalLabel = originalLabel;
        submitButton.disabled = true;
        submitButton.textContent = translateUi(form.dataset.sendingLabel || "Sending...");
      }

      fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      })
        .then(function (response) {
          return response.json().catch(function () {
            return {};
          }).then(function (result) {
            if (!response.ok || !result.ok) {
              throw new Error(result.error || "Unable to send right now.");
            }

            form.reset();
            trackConversion("琛ㄥ崟", {
              formType: payload.formType,
              formLabel: payload.formLabel,
              submissionId: result.id || ""
            });
            setFormStatus(
              form,
              form.dataset.successMessage || "Thanks, your form has been sent successfully.",
              "success"
            );
            showToast(form.dataset.successMessage || "Form sent successfully.");
            if (form.dataset.successRedirect) {
              storePendingLead({
                form_type: payload.formType || "general",
                form_label: payload.formLabel || "Website Form",
                page_path: getCurrentPagePath()
              });
              window.location.href = form.dataset.successRedirect;
            } else {
              trackGaLeadEvent({
                form_type: payload.formType || "general",
                form_label: payload.formLabel || "Website Form",
                page_path: getCurrentPagePath()
              });
            }

            if (form.classList.contains("hsa-expert-modal__form")) {
              window.setTimeout(function () {
                setExpertModal(false);
                setFormStatus(form, "", "");
              }, 1200);
            }
          });
        })
        .catch(function (error) {
          setFormStatus(
            form,
            error && error.message ? error.message : "Unable to send right now. Please try again in a moment.",
            "error"
          );
          showToast("Unable to send right now. Please try again.");
        })
        .finally(function () {
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = submitButton.dataset.originalLabel || "Submit";
          }
        });
    });
  }

  function ensureExpertModal() {
    var modal = document.querySelector(".hsa-expert-modal");
    if (modal) {
      return modal;
    }

    modal = document.createElement("div");
    modal.className = "hsa-expert-modal";
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML =
      '<div class="hsa-expert-modal__backdrop" data-hsa-close-modal></div>' +
      '<div class="hsa-expert-modal__panel" role="dialog" aria-modal="true" aria-labelledby="hsa-expert-modal-title">' +
        '<button class="hsa-expert-modal__close" type="button" aria-label="Close dialog" data-hsa-close-modal>' +
          iconHtml("close") +
        "</button>" +
        '<div class="hsa-expert-modal__header">' +
          '<h3 id="hsa-expert-modal-title">Get in Touch</h3>' +
          "<p>Our team will respond within 24 hours</p>" +
        "</div>" +
        '<form class="hsa-expert-modal__form" data-hsa-form data-form-type="consultation" data-form-label="Expert Modal Inquiry" data-success-message="Thanks, your request has been emailed to our team." data-success-redirect="/thanks/" novalidate>' +
          '<div class="hsa-expert-modal__grid">' +
            '<label class="hsa-expert-modal__field">' +
              "<span>Full Name</span>" +
              '<input type="text" name="fullName" placeholder="John Smith" maxlength="120" />' +
            "</label>" +
            '<label class="hsa-expert-modal__field">' +
              "<span>Company</span>" +
              '<input type="text" name="company" placeholder="Acme Logistics" maxlength="160" />' +
            "</label>" +
          "</div>" +
          '<label class="hsa-expert-modal__field">' +
            "<span>Email <em>*</em></span>" +
            '<input type="email" name="email" placeholder="john@company.com" maxlength="254" required />' +
          "</label>" +
          '<label class="hsa-expert-modal__field">' +
            "<span>Phone / WhatsApp</span>" +
            '<input type="text" name="phone" placeholder="+86 135 1081 6743" maxlength="40" />' +
          "</label>" +
          '<label class="hsa-expert-modal__field">' +
            "<span>Message <em>*</em></span>" +
            '<textarea name="message" rows="5" maxlength="4000" placeholder="Tell us about your warehouse automation needs..." required></textarea>' +
          "</label>" +
          '<p class="hsa-expert-modal__status" aria-live="polite"></p>' +
          '<button class="hsa-expert-modal__submit" type="submit">Send Message</button>' +
        "</form>" +
      "</div>";

    localizeInsertedContent(modal);
    document.body.appendChild(modal);
    return modal;
  }

  function ensureSalesModal() {
    var modal = document.querySelector(".hsa-sales-modal");

    if (modal) {
      return modal;
    }

    modal = document.createElement("div");
    modal.className = "hsa-sales-modal";
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML =
      '<div class="hsa-sales-modal__backdrop" data-hsa-close-sales-modal></div>' +
      '<div class="hsa-sales-modal__panel" role="dialog" aria-modal="true" aria-labelledby="hsa-sales-modal-title">' +
        '<button class="hsa-sales-modal__close" type="button" aria-label="Close dialog" data-hsa-close-sales-modal>' +
          iconHtml("close") +
        "</button>" +
        '<div class="hsa-sales-modal__body">' +
        '<img class="hsa-sales-modal__qr" src="' + route("home").replace(/index\.html$/, "") + 'assets/images/wechat-qr.jpg" alt="WeChat QR code" />' +
        '<h3 id="hsa-sales-modal-title" class="hsa-sales-modal__title">WeChat</h3>' +
        "</div>" +
      "</div>";

    localizeInsertedContent(modal);
    document.body.appendChild(modal);
    return modal;
  }

  function setExpertModal(open) {
    var modal = ensureExpertModal();
    localizeInsertedContent(modal);
    var panel = modal.querySelector(".hsa-expert-modal__panel");
    var firstInput = modal.querySelector("input, textarea");

    if (open) {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("hsa-modal-open");
      setFormStatus(modal.querySelector(".hsa-expert-modal__form"), "", "");
      window.setTimeout(function () {
        if (firstInput) {
          firstInput.focus();
        }
      }, 60);
      return;
    }

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("hsa-modal-open");
    if (panel) {
      panel.scrollTop = 0;
    }
  }

  function setSalesModal(open) {
    var modal = ensureSalesModal();
    localizeInsertedContent(modal);

    if (open) {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("hsa-modal-open");
      return;
    }

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("hsa-modal-open");
  }

  function bindExpertModal() {
    var modal = ensureExpertModal();
    localizeInsertedContent(modal);

    document.querySelectorAll(".hsa-cta").forEach(function (cta) {
      if (cta.dataset.hsaModalBound) {
        return;
      }
      cta.dataset.hsaModalBound = "1";
      cta.addEventListener("click", function (ev) {
        ev.preventDefault();
        setExpertModal(true);
      });
    });

    document.addEventListener("click", function (ev) {
      if (ev.target.closest("[data-hsa-open-expert-modal]")) {
        ev.preventDefault();
        setExpertModal(true);
      }
    });

    modal.addEventListener("click", function (ev) {
      if (ev.target.closest("[data-hsa-close-modal]")) {
        setExpertModal(false);
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && modal.classList.contains("is-open")) {
        setExpertModal(false);
      }
    });
  }

  function bindSalesModal() {
    var modal = ensureSalesModal();
    localizeInsertedContent(modal);

    document.addEventListener("click", function (ev) {
      if (ev.target.closest("[data-hsa-open-sales-modal]")) {
        ev.preventDefault();
        setSalesModal(true);
        return;
      }

      if (ev.target.closest("[data-hsa-close-sales-modal]")) {
        setSalesModal(false);
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && modal.classList.contains("is-open")) {
        setSalesModal(false);
      }
    });
  }

  function bindForms() {
    document.querySelectorAll("form").forEach(function (form) {
      if (form.classList.contains("hsa-expert-modal__form") || form.hasAttribute("data-hsa-form")) {
        bindManagedForm(form);
      }
    });
  }

  var CONTACT_INTENT_PRESETS = {
    quote: {
      fieldValue: "Quick Quote",
      formType: "quote-request",
      formLabel: "Contact Page Quote Request",
      successMessage: "Thanks, your quote request has been emailed to our team.",
      heading: "Quotation Briefing",
      description:
        "Share your target payload, aisle constraints, throughput goals, and timeline so our engineering team can prepare a scoped quotation path.",
      buttonLabel: "Request Quote",
      message:
        "I would like to request a quotation.\nPayload:\nLift height:\nAisle width:\nBattery preference:\nDaily throughput target:\nTarget deployment timeline:"
    },
    "site-visit": {
      fieldValue: "Site Visit",
      formType: "site-visit-request",
      formLabel: "Contact Page Site Visit Request",
      successMessage: "Thanks, your site visit request has been emailed to our team.",
      heading: "Site Visit Planning",
      description:
        "Share your facility location, operating constraints, and preferred visit window so we can prepare the right engineering review before the first call.",
      buttonLabel: "Schedule Site Visit",
      message:
        "I would like to schedule a site visit.\nFacility location:\nCurrent process or warehouse type:\nMain bottlenecks:\nPreferred visit window:\nProject stage:"
    }
  };

  function isContactPath(pathname) {
    return pathname === "/contact" || pathname === "/contact/";
  }

  function ensureHiddenField(form, name, label) {
    var field = form.querySelector('input[type="hidden"][name="' + name + '"]');

    if (!field) {
      field = document.createElement("input");
      field.type = "hidden";
      field.name = name;
      form.insertBefore(field, form.firstChild);
    }

    if (label) {
      field.setAttribute("data-label", label);
    }

    return field;
  }

  function ensureIntentNotice(container) {
    var notice = container.querySelector("[data-hsa-intent-notice]");

    if (notice) {
      return notice;
    }

    notice = document.createElement("div");
    notice.setAttribute("data-hsa-intent-notice", "true");
    notice.className =
      "mt-5 inline-flex items-center gap-3 border border-secondary/20 bg-secondary/8 px-4 py-3 text-[11px] font-black uppercase tracking-[0.16em] text-secondary";

    container.appendChild(notice);
    return notice;
  }

  function applyContactIntentPrefill() {
    var params;
    var intentKey;
    var preset;
    var form;
    var panel;
    var intro;
    var heading;
    var copy;
    var notice;
    var submitButton;
    var messageField;
    var intentField;

    if (!isContactPath(window.location.pathname || "/")) {
      return;
    }

    params = new URL(window.location.href).searchParams;
    intentKey = trimValue(params.get("intent") || "").toLowerCase();
    preset = CONTACT_INTENT_PRESETS[intentKey];

    if (!preset) {
      return;
    }

    form = document.querySelector('form[data-form-label="Contact Page Project Briefing"]');

    if (!form) {
      return;
    }

    panel = form.closest(".bg-white");
    intro = panel ? panel.querySelector(".mb-12") : null;
    heading = intro ? intro.querySelector("h2") : null;
    copy = intro ? intro.querySelector("p") : null;
    submitButton = getSubmitButton(form);
    messageField = form.querySelector('textarea[name="message"]');
    intentField = ensureHiddenField(form, "intent", "Intent");

    form.dataset.formType = preset.formType;
    form.dataset.formLabel = preset.formLabel;
    form.dataset.successMessage = preset.successMessage;
    intentField.value = preset.fieldValue;

    if (heading) {
      heading.textContent = translateUi(preset.heading);
    }

    if (copy) {
      copy.textContent = translateUi(preset.description);
      notice = ensureIntentNotice(intro);
      notice.textContent = translateUi("Intent detected: ") + translateUi(preset.fieldValue);
    }

    if (submitButton) {
      submitButton.textContent = translateUi(preset.buttonLabel);
    }

    if (messageField && !trimMultilineValue(messageField.value)) {
      messageField.value = preset.message;
    }
  }

  function bindJourneyConversions() {
    document.addEventListener("click", function (ev) {
      var link = ev.target.closest("a[href], button[data-hsa-open-sales-modal]");
      var href = "";
      var label = "";

      if (!link) {
        return;
      }

      if (link.hasAttribute("data-hsa-open-sales-modal")) {
        label = "WeChat";
      } else {
        href = link.getAttribute("href") || "";

        if (href.indexOf("https://wa.me/") === 0) {
          label = "WhatsApp";
        } else if (href.indexOf("mailto:") === 0) {
          label = "閭";
        } else if (href.indexOf("tel:") === 0) {
          label = "鐢佃瘽";
        }
      }

      if (label) {
        trackConversion(label, {
          href: href || "",
          text: trimValue(link.textContent || "")
        });
        trackGaEvent("contact_click", {
          contact_type: label,
          href: href || "",
          text: trimValue(link.textContent || "")
        });
      }
    });
  }

  function makeClickable(el, key) {
    if (!el || el.dataset.hsaLinked) {
      return;
    }

    el.dataset.hsaLinked = "1";
    el.classList.add("hsa-card-linked");
    el.addEventListener("click", function (ev) {
      if (ev.target.closest("a,button,input,textarea,label,summary")) {
        return;
      }
      goto(key);
    });
  }

  function bindTextTargets() {
    var map = [
      ["speak with an expert", "contact"],
      ["expert consultation", "contact"],
      ["request demo", "contact"],
      ["start your consultation", "contact"],
      ["consult our architects", "contact"],
      ["consult with an expert", "contact"],
      ["connect with our experts", "contact"],
      ["explore solutions", "solutions"],
      ["view all case studies", "case-studies"],
      ["all case studies", "case-studies"],
      ["about", "about"],
      ["home", "home"]
    ];

    document.querySelectorAll('a[href="#"], a:not([href]), button').forEach(function (el) {
      var text = normalize(el.textContent);
      var i;

      for (i = 0; i < map.length; i += 1) {
        if (text && text.indexOf(map[i][0]) !== -1) {
          if (el.tagName === "A") {
            el.setAttribute("href", route(map[i][1]));
          } else if (el.getAttribute("type") !== "submit") {
            el.addEventListener("click", function (targetKey) {
              return function () {
                goto(targetKey);
              };
            }(map[i][1]));
          }
          break;
        }
      }
    });
  }

  function bindOverviewCards() {
    var cards = [
      ["agv forklift", "products-agv-forklift"],
      ["lifting agv", "products-lifting-agv"],
      ["storage agv", "products-storage-agv"],
      ["agv roller", "products-agv-roller"],
      ["composite mobile robot", "products-composite-mobile-robot"],
      ["asrs", "solutions-asrs"],
      ["material handling", "solutions-material-handling"],
      ["picking", "solutions-picking"],
      ["software", "solutions-software"],
      ["automated warehouse upgrade", "case-studies-project-warehouse-upgrade"],
      ["warehouse automation solutions for an electronics manufacturer", "case-studies-picking"],
      ["mini load automated storage", "case-studies-asrs"],
      ["unit load asrs", "case-studies-asrs"],
      ["workshop intralogistics", "case-studies-material-handling"],
      ["smart home manufacturing", "case-studies-material-handling"]
    ];

    cards.forEach(function (pair) {
      document.querySelectorAll("h2,h3,h4").forEach(function (head) {
        if (normalize(head.textContent).indexOf(pair[0]) !== -1) {
          var wrapper = head.closest("article, .group, .kinetic-card, .cursor-pointer, .p-8, .p-10, .p-12");
          if (wrapper) {
            makeClickable(wrapper, pair[1]);
          }
        }
      });
    });
  }

  function bindBrandCarousel() {
    var track = document.querySelector("[data-hsa-brand-carousel-track]");
    var prev = document.querySelector("[data-hsa-brand-carousel-prev]");
    var next = document.querySelector("[data-hsa-brand-carousel-next]");

    if (!track || !prev || !next) {
      return;
    }

    function getStep() {
      var firstCard = track.firstElementChild;
      if (!firstCard) {
        return 320;
      }

      return firstCard.getBoundingClientRect().width + 24;
    }

    prev.addEventListener("click", function () {
      track.scrollBy({
        left: -getStep() * 2,
        behavior: "smooth"
      });
    });

    next.addEventListener("click", function () {
      track.scrollBy({
        left: getStep() * 2,
        behavior: "smooth"
      });
    });
  }

  function bindTrustShowcase() {
    var track = document.querySelector("[data-hsa-trust-showcase]");
    if (!track) {
      return;
    }

    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var originalCount = parseInt(track.getAttribute("data-hsa-trust-showcase-count") || "0", 10);
    var isPointerDown = false;
    var isPaused = false;
    var resumeTimer = null;
    var rafId = null;
    var pointerStartX = 0;
    var scrollStartX = 0;
    var lastTs = 0;
    var speed = 0.05;

    function getLoopWidth() {
      var children = track.children;
      if (!originalCount || children.length < originalCount) {
        return Math.max(0, track.scrollWidth / 2);
      }

      var firstCard = children[0];
      var lastOriginalCard = children[originalCount - 1];
      if (!firstCard || !lastOriginalCard) {
        return Math.max(0, track.scrollWidth / 2);
      }

      return Math.max(
        0,
        lastOriginalCard.offsetLeft +
          lastOriginalCard.getBoundingClientRect().width -
          firstCard.offsetLeft
      );
    }

    function clearResumeTimer() {
      if (resumeTimer) {
        window.clearTimeout(resumeTimer);
        resumeTimer = null;
      }
    }

    function pauseAutoScroll() {
      isPaused = true;
      clearResumeTimer();
    }

    function resumeAutoScroll(delay) {
      clearResumeTimer();
      resumeTimer = window.setTimeout(function () {
        isPaused = false;
      }, typeof delay === "number" ? delay : 1400);
    }

    function tick(ts) {
      if (!lastTs) {
        lastTs = ts;
      }

      var dt = ts - lastTs;
      lastTs = ts;

      if (!reducedMotion && !isPaused && !isPointerDown) {
        var loopWidth = getLoopWidth();
        if (loopWidth > 12) {
          track.scrollLeft += dt * speed;

          if (track.scrollLeft >= loopWidth) {
            track.scrollLeft -= loopWidth;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function onPointerMove(event) {
      if (!isPointerDown) {
        return;
      }

      var delta = event.clientX - pointerStartX;
      track.scrollLeft = scrollStartX - delta;
    }

    function stopDragging() {
      if (!isPointerDown) {
        return;
      }

      isPointerDown = false;
      track.classList.remove("is-dragging");
      if (track.releasePointerCapture && track.__hsaPointerId != null) {
        try {
          track.releasePointerCapture(track.__hsaPointerId);
        } catch (error) {
        }
      }
      track.__hsaPointerId = null;
      resumeAutoScroll();
    }

    track.style.cursor = "grab";

    track.addEventListener("pointerdown", function (event) {
      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }

      isPointerDown = true;
      pauseAutoScroll();
      pointerStartX = event.clientX;
      scrollStartX = track.scrollLeft;
      track.__hsaPointerId = event.pointerId;
      track.classList.add("is-dragging");
      track.style.cursor = "grabbing";
      if (track.setPointerCapture) {
        track.setPointerCapture(event.pointerId);
      }
    });

    track.addEventListener("pointermove", onPointerMove);
    track.addEventListener("pointerup", function () {
      track.style.cursor = "grab";
      stopDragging();
    });
    track.addEventListener("pointercancel", function () {
      track.style.cursor = "grab";
      stopDragging();
    });
    track.addEventListener("wheel", function () {
      pauseAutoScroll();
      resumeAutoScroll();
    }, { passive: true });

    rafId = window.requestAnimationFrame(tick);

    window.addEventListener("beforeunload", function () {
      clearResumeTimer();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    }, { once: true });
  }

  function runAfterFirstPaint(callback, timeout) {
    var delay = typeof timeout === "number" ? timeout : 0;

    window.setTimeout(function () {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(function () {
          callback();
        }, { timeout: 1200 });
        return;
      }

      window.requestAnimationFrame(function () {
        callback();
      });
    }, delay);
  }

  function bindDesktopMenus() {
    var groups = Array.prototype.slice.call(document.querySelectorAll(".hsa-top-group"));
    if (!groups.length) {
      return;
    }

    function closeOthers(current) {
      groups.forEach(function (group) {
        if (group !== current) {
          window.clearTimeout(group.__hsaCloseTimer);
          group.removeAttribute("open");
          group.__hsaClickedOpen = false;
        }
      });
    }

    function clearCloseTimer(group) {
      window.clearTimeout(group.__hsaCloseTimer);
      group.__hsaCloseTimer = null;
    }

    function scheduleClose(group) {
      clearCloseTimer(group);
      group.__hsaCloseTimer = window.setTimeout(function () {
        group.removeAttribute("open");
        group.__hsaClickedOpen = false;
      }, 220);
    }

    function closeAll() {
      groups.forEach(function (group) {
        clearCloseTimer(group);
        group.removeAttribute("open");
        group.__hsaClickedOpen = false;
      });
    }

    groups.forEach(function (group) {
      var summary = group.querySelector("summary");
      var dropdown = group.querySelector(".hsa-dropdown");
      group.addEventListener("toggle", function () {
        if (group.open) {
          closeOthers(group);
        }
      });

      group.addEventListener("pointerenter", function () {
        clearCloseTimer(group);
        closeOthers(group);
        group.setAttribute("open", "open");
      });

      group.addEventListener("pointerleave", function () {
        scheduleClose(group);
      });

      if (summary) {
        summary.addEventListener("pointerenter", function () {
          clearCloseTimer(group);
          closeOthers(group);
          group.setAttribute("open", "open");
        });

        summary.addEventListener("click", function (ev) {
          ev.preventDefault();
          clearCloseTimer(group);
          if (group.open && group.__hsaClickedOpen) {
            group.removeAttribute("open");
            group.__hsaClickedOpen = false;
          } else {
            closeOthers(group);
            group.setAttribute("open", "open");
            group.__hsaClickedOpen = true;
          }
        });
      }

      if (dropdown) {
        dropdown.addEventListener("pointerenter", function () {
          clearCloseTimer(group);
          group.setAttribute("open", "open");
        });

        dropdown.addEventListener("pointerleave", function () {
          scheduleClose(group);
        });
      }
    });

    document.addEventListener("click", function (ev) {
      if (ev.target.closest(".hsa-top-group")) {
        return;
      }

      closeAll();
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key !== "Escape") {
        return;
      }

      closeAll();
    });
  }

  function bindMobile() {
    var btn = document.querySelector(".hsa-mobile-toggle");
    var menu = document.querySelector(".hsa-mobile-menu");
    if (!btn || !menu) {
      return;
    }

    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function enhanceFooters() {
    document.querySelectorAll(".hsa-footer").forEach(function (footer) {
      var oldNews = footer.querySelector(".hsa-footer-news");
      var inner = footer.querySelector(".hsa-footer-inner");
      var introCol;
      var contact;
      var news;

      if (oldNews) {
        oldNews.remove();
      }

      if (!inner || inner.querySelector(".hsa-footer-signup")) {
        return;
      }

      introCol = inner.firstElementChild;
      if (introCol && !introCol.querySelector(".hsa-footer-contact")) {
        contact = document.createElement("div");
        contact.className = "hsa-footer-contact";
          contact.innerHTML =
            '<a class="hsa-footer-contact-link" href="mailto:sales@robotlyne.com" aria-label="Email">' +
              iconHtml("mail") +
          "</a>" +
          '<a class="hsa-footer-contact-link" href="https://wa.me/8613510816743?text=Hello%20there!" aria-label="WhatsApp" target="_blank" rel="noreferrer">' +
            '<span class="hsa-footer-contact-icon-svg" aria-hidden="true">' +
              '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                '<path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.56 0 .26 5.29.26 11.79c0 2.08.54 4.1 1.58 5.89L0 24l6.49-1.71a11.8 11.8 0 0 0 5.58 1.42h.01c6.51 0 11.8-5.29 11.8-11.79 0-3.15-1.22-6.11-3.36-8.44Z" fill="currentColor"/>' +
                '<path d="M12.08 21.71h-.01a9.86 9.86 0 0 1-5.02-1.37l-.36-.21-3.85 1.01 1.03-3.76-.23-.39a9.8 9.8 0 0 1-1.49-5.2c0-5.4 4.4-9.79 9.82-9.79 2.62 0 5.08 1.02 6.93 2.88a9.74 9.74 0 0 1 2.88 6.92c0 5.39-4.41 9.79-9.8 9.79Z" fill="#fff"/>' +
                '<path d="M8.17 6.76c-.2 0-.42.01-.64.52-.21.49-.79 1.9-.79 2.05 0 .16-.02.34.1.51.11.18.82 1.33 1.97 2.38 1.48 1.34 2.74 1.76 3.12 1.95.38.2.61.17.83-.1.23-.28.94-1.09 1.19-1.46.25-.36.5-.3.85-.18.35.12 2.22 1.05 2.6 1.24.38.18.63.27.72.42.1.16.1.9-.21 1.78-.31.87-1.79 1.67-2.48 1.74-.64.06-1.46.09-2.35-.19-.54-.17-1.23-.4-2.13-.77-3.75-1.52-6.2-5.18-6.39-5.43-.18-.25-1.52-1.99-1.52-3.8 0-1.8.96-2.69 1.3-3.06.34-.36.74-.46.99-.46h.71c.23 0 .54-.1.85.63.31.74 1.05 2.55 1.14 2.73.09.18.15.39.03.63-.12.25-.18.4-.36.61-.18.21-.38.46-.54.62-.18.18-.36.38-.15.73.2.34.91 1.49 1.95 2.42 1.35 1.21 2.49 1.58 2.84 1.76.35.18.56.16.77-.09.21-.24.89-1.03 1.12-1.38.23-.35.47-.3.8-.18.33.11 2.08.97 2.44 1.15.36.18.6.27.69.42.09.15.09.87-.2 1.72-.3.86-1.71 1.64-2.38 1.72-.67.08-1.53.11-2.47-.19-.58-.18-1.31-.43-2.27-.82-4.01-1.64-6.62-5.63-6.82-5.91-.2-.28-1.66-2.19-1.66-4.18s1.06-2.97 1.44-3.38c.38-.42.84-.52 1.11-.52h.48Z" fill="currentColor"/>' +
              "</svg>" +
            "</span>" +
          "</a>" +
          '<a class="hsa-footer-contact-link" href="tel:8613510816743" aria-label="Phone">' +
            iconHtml("call") +
          "</a>" +
          '<button class="hsa-footer-contact-link hsa-footer-contact-trigger" type="button" aria-label="WeChat QR" data-hsa-open-sales-modal>' +
            iconHtml("wechat") +
          "</button>";
        introCol.appendChild(contact);
      }

      news = document.createElement("div");
      news.className = "hsa-footer-signup";
      news.innerHTML =
        '<h4 class="hsa-footer-signup-title">Newsletter signup</h4>' +
        '<p class="hsa-footer-signup-copy">Get monthly updates on warehouse automation systems, software releases, and new case studies.</p>' +
        '<form class="hsa-news-form" data-hsa-form data-form-type="newsletter" data-form-label="Footer Newsletter Signup" data-success-message="Thanks, your newsletter signup has been emailed to our team.">' +
          '<label class="hsa-news-label" for="hsa-news-email">Email</label>' +
          '<input id="hsa-news-email" class="hsa-news-input" type="email" name="email" placeholder="Email" required />' +
          '<label class="hsa-news-check">' +
            '<input type="checkbox" name="consent" value="Yes" checked />' +
            '<span>Yes, I agree to receive monthly newsletter content from coolyne.</span>' +
          "</label>" +
          '<button class="hsa-news-submit" type="submit">Subscription</button>' +
        "</form>" +
        '<div class="hsa-social">' +
          '<div class="hsa-social-links">' +
            '<a class="hsa-social-link" href="https://www.facebook.com/people/Robotlyne/61585733840584/" aria-label="Facebook" target="_blank" rel="noreferrer">' +
              '<span class="hsa-social-icon" aria-hidden="true">' +
                '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
                  '<path d="M13.37 20.5v-7.53h2.54l.38-2.94h-2.92V8.15c0-.85.23-1.43 1.45-1.43H16V4.09c-.56-.06-1.12-.09-1.68-.09-2.5 0-4.2 1.53-4.2 4.33v1.7H7.5v2.94h2.62v7.53h3.25Z" fill="currentColor"/>' +
                "</svg>" +
              "</span>" +
            "</a>" +
            '<a class="hsa-social-link" href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noreferrer">' +
              '<span class="hsa-social-icon" aria-hidden="true">' +
                '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
                  '<path d="M6.43 8.56a1.86 1.86 0 1 1 0-3.72 1.86 1.86 0 0 1 0 3.72Zm-1.6 11.1h3.19V9.83H4.83v9.83ZM10.4 9.83h3.06v1.34h.04c.43-.8 1.47-1.65 3.02-1.65 3.23 0 3.82 2.13 3.82 4.9v5.24h-3.18V15c0-1.1-.02-2.53-1.54-2.53-1.54 0-1.78 1.2-1.78 2.44v4.75H10.4V9.83Z" fill="currentColor"/>' +
                "</svg>" +
              "</span>" +
            "</a>" +
            '<a class="hsa-social-link" href="https://www.youtube.com/@Robotlyne" aria-label="YouTube" target="_blank" rel="noreferrer">' +
              '<span class="hsa-social-icon" aria-hidden="true">' +
                '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' +
                  '<path d="M19.62 7.24a2.48 2.48 0 0 0-1.74-1.75C16.34 5 12 5 12 5s-4.34 0-5.88.49A2.48 2.48 0 0 0 4.38 7.24 25.7 25.7 0 0 0 4 12a25.7 25.7 0 0 0 .38 4.76 2.48 2.48 0 0 0 1.74 1.75C7.66 19 12 19 12 19s4.34 0 5.88-.49a2.48 2.48 0 0 0 1.74-1.75A25.7 25.7 0 0 0 20 12a25.7 25.7 0 0 0-.38-4.76ZM10.5 15.5v-7l6 3.5-6 3.5Z" fill="currentColor"/>' +
                "</svg>" +
              "</span>" +
            "</a>" +
          "</div>" +
        "</div>";

      localizeInsertedContent(news);
      inner.appendChild(news);
      if (introCol) {
        var social = news.querySelector(".hsa-social");
        if (social) introCol.appendChild(social);
      }
    });
  }

  function initCookieConsent() {
    var storageKey = "hsa-cookie-consent";
    var banner;
    var panel;
    var acceptBtn;
    var essentialBtn;
    var closeBtn;
    var state = safeStorageGet(window.localStorage, storageKey);

    if (state === "accepted" || state === "essential") {
      return;
    }

    if (document.querySelector(".hsa-cookie-banner")) {
      return;
    }

    banner = document.createElement("div");
    banner.className = "hsa-cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-live", "polite");
    banner.setAttribute("aria-label", "Cookie preferences");

    panel = document.createElement("div");
    panel.className = "hsa-cookie-banner__panel";
    panel.innerHTML =
      '<div class="hsa-cookie-banner__inner">' +
        '<div class="hsa-cookie-banner__content">' +
          '<div class="hsa-cookie-banner__eyebrow">Privacy Settings</div>' +
          '<h3 class="hsa-cookie-banner__title">We use cookies to improve your browsing experience.</h3>' +
          '<p class="hsa-cookie-banner__copy">coolyne uses cookies to keep the site reliable, measure performance, and personalize key interactions.</p>' +
        "</div>" +
        '<div class="hsa-cookie-banner__actions">' +
          '<button class="hsa-cookie-banner__btn hsa-cookie-banner__btn--secondary" type="button" data-hsa-cookie-essential>Only necessary</button>' +
          '<button class="hsa-cookie-banner__btn hsa-cookie-banner__btn--primary" type="button" data-hsa-cookie-accept>Accept cookies</button>' +
        "</div>" +
        '<button class="hsa-cookie-banner__close" type="button" aria-label="Close cookie notice" data-hsa-cookie-close>&times;</button>' +
      "</div>";

    localizeInsertedContent(panel);
    banner.appendChild(panel);
    document.body.appendChild(banner);

    acceptBtn = panel.querySelector("[data-hsa-cookie-accept]");
    essentialBtn = panel.querySelector("[data-hsa-cookie-essential]");
    closeBtn = panel.querySelector("[data-hsa-cookie-close]");

    function closeBanner(consentValue, msg) {
      if (consentValue) {
        safeStorageSet(window.localStorage, storageKey, consentValue);
      }
      banner.classList.add("is-closing");
      window.setTimeout(function () {
        if (banner && banner.parentNode) {
          banner.parentNode.removeChild(banner);
        }
      }, 180);
      if (msg) {
        showToast(msg);
      }
    }

    if (acceptBtn) {
      acceptBtn.addEventListener("click", function () {
        closeBanner("accepted", "Cookie preferences saved.");
      });
    }

    if (essentialBtn) {
      essentialBtn.addEventListener("click", function () {
        closeBanner("essential", "Essential cookies only.");
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        closeBanner("essential");
      });
    }
  }

  function initSiteShell() {
    if (window.__hsaShellInitialized) {
      return;
    }

    window.__hsaShellInitialized = true;
    initAnalytics();
    initVisitorTracking();
    bindExpertModal();
    bindSalesModal();
    bindDesktopMenus();
    bindMobile();
    bindForms();
    applyContactIntentPrefill();
    bindJourneyConversions();
    bindFileDownloads();
    bindTextTargets();
    bindOverviewCards();
    bindBrandCarousel();
    runAfterFirstPaint(enhanceFooters, 1200);
    runAfterFirstPaint(bindTrustShowcase, 1600);
    runAfterFirstPaint(initCookieConsent, 2200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSiteShell, { once: true });
  } else {
    initSiteShell();
  }
}());
