(function () {
  "use strict";

  var STORAGE_KEY = "0xdnd-theme";
  var LIGHT_THEME_COLOR = "#ffffff";
  var DARK_THEME_COLOR = "#040a15";
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var MIN_MESSAGE_LENGTH = 10;

  document.documentElement.dataset.js = "ready";

  function readSavedTheme() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === "dark" || saved === "light" ? saved : null;
    } catch (_err) {
      return null;
    }
  }

  function writeSavedTheme(theme) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (_err) {
      /* Ignore storage quota/privacy mode errors */
    }
  }

  function applyTheme(theme, button) {
    var isDark = theme === "dark";
    var normalized = isDark ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", normalized);

    if (button) {
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        "content",
        isDark ? DARK_THEME_COLOR : LIGHT_THEME_COLOR
      );
    }
  }

  function initTheme() {
    var button = document.getElementById("themeBtn");
    applyTheme(readSavedTheme() || "light", button);

    if (!button) {
      return;
    }

    button.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";
      applyTheme(next, button);
      writeSavedTheme(next);
    });
  }

  function initMobileNav() {
    var toggle = document.getElementById("navToggle");
    var drawer = document.getElementById("primaryNav");
    var navEl = document.querySelector("nav");

    if (!toggle || !drawer) {
      return;
    }

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("data-open", String(open));
    }

    setOpen(false);

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    drawer.addEventListener("click", function (event) {
      if (event.target && event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        navEl &&
        !navEl.contains(event.target)
      ) {
        setOpen(false);
      }
    });
  }

  function initTerminalCopy() {
    var copyBtn = document.getElementById("copyProfileBtn");
    var termBody = document.getElementById("termProfileBody");
    var resetTimer = null;

    if (!copyBtn || !termBody) {
      return;
    }

    copyBtn.addEventListener("click", function () {
      var text = (termBody.textContent || "").trim();
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
        copyBtn.textContent = "Copy unavailable";
        return;
      }

      navigator.clipboard
        .writeText(text)
        .then(function () {
          copyBtn.textContent = "Copied";
          copyBtn.setAttribute("aria-label", "Security profile summary copied");
          if (resetTimer) {
            window.clearTimeout(resetTimer);
          }
          resetTimer = window.setTimeout(function () {
            copyBtn.textContent = "Copy";
            copyBtn.setAttribute("aria-label", "Copy security profile summary");
          }, 1800);
        })
        .catch(function () {
          copyBtn.textContent = "Copy blocked";
        });
    });
  }

  function bindRovingArrows(list, onSelect) {
    list.forEach(function (el, idx) {
      el.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
          return;
        }
        event.preventDefault();
        var delta = event.key === "ArrowRight" ? 1 : -1;
        var nextIdx = (idx + delta + list.length) % list.length;
        var target = list[nextIdx];
        if (target) {
          onSelect(target.getAttribute("data-zone-trigger"));
          target.focus();
        }
      });
    });
  }

  function initTopology() {
    var root = document.querySelector("[data-topology]");
    if (!root) {
      return;
    }

    var triggers = Array.prototype.slice.call(
      root.querySelectorAll("[data-zone-trigger]")
    );
    var tabTriggers = Array.prototype.slice.call(
      root.querySelectorAll(".zone-tab[data-zone-trigger]")
    );
    var svgTriggers = Array.prototype.slice.call(
      root.querySelectorAll(".topo-zone[data-zone-trigger]")
    );
    var panels = Array.prototype.slice.call(
      root.querySelectorAll("[data-zone-panel]")
    );

    function selectZone(zone) {
      triggers.forEach(function (trigger) {
        var active = trigger.getAttribute("data-zone-trigger") === zone;
        trigger.setAttribute("aria-pressed", String(active));
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-zone-panel") !== zone;
      });
    }

    triggers.forEach(function (trigger) {
      var zone = trigger.getAttribute("data-zone-trigger");
      trigger.addEventListener("click", function () {
        selectZone(zone);
      });

      if (trigger.tagName.toLowerCase() !== "button") {
        trigger.addEventListener("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            selectZone(zone);
          }
        });
      }
    });

    bindRovingArrows(tabTriggers, selectZone);
    bindRovingArrows(svgTriggers, selectZone);
  }

  function initTranscriptFilter() {
    var root = document.querySelector("[data-transcript]");
    if (!root) {
      return;
    }

    var buttons = Array.prototype.slice.call(
      root.querySelectorAll("[data-module-filter]")
    );
    var items = Array.prototype.slice.call(
      root.querySelectorAll("[data-module-cat]")
    );
    var status = document.getElementById("moduleFilterStatus");
    var labels = {
      all: "all categories",
      web: "Web & AppSec",
      netpentest: "Network & Pentest",
      core: "Core & Defense"
    };

    function applyFilter(filterKey) {
      var visible = 0;
      buttons.forEach(function (btn) {
        btn.setAttribute(
          "aria-pressed",
          String(btn.getAttribute("data-module-filter") === filterKey)
        );
      });

      items.forEach(function (item) {
        var match =
          filterKey === "all" || item.getAttribute("data-module-cat") === filterKey;
        item.hidden = !match;
        if (match) {
          visible += 1;
        }
      });

      if (status) {
        status.textContent =
          filterKey === "all"
            ? "Showing " + visible + " of " + items.length + " completed modules."
            : "Showing " +
              visible +
              " of " +
              items.length +
              " completed modules in " +
              (labels[filterKey] || filterKey) +
              ".";
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyFilter(btn.getAttribute("data-module-filter") || "all");
      });
    });
  }

  function setFieldError(input, errorEl, message) {
    if (errorEl) {
      errorEl.textContent = message;
    }
    if (input) {
      if (message) {
        input.setAttribute("aria-invalid", "true");
      } else {
        input.removeAttribute("aria-invalid");
      }
    }
  }

  function validateFields(nameInput, emailInput, msgInput, errors) {
    var firstInvalid = null;

    if (!nameInput.value.trim()) {
      setFieldError(nameInput, errors.name, "Please enter your name.");
      firstInvalid = firstInvalid || nameInput;
    } else {
      setFieldError(nameInput, errors.name, "");
    }

    var emailVal = emailInput.value.trim();
    if (!emailVal || !EMAIL_PATTERN.test(emailVal)) {
      setFieldError(emailInput, errors.email, "Please enter a valid email address.");
      firstInvalid = firstInvalid || emailInput;
    } else {
      setFieldError(emailInput, errors.email, "");
    }

    if (msgInput.value.trim().length < MIN_MESSAGE_LENGTH) {
      setFieldError(
        msgInput,
        errors.msg,
        "Please include a short message (at least 10 characters)."
      );
      firstInvalid = firstInvalid || msgInput;
    } else {
      setFieldError(msgInput, errors.msg, "");
    }

    return firstInvalid;
  }

  function submitForm(form, submitBtn, status) {
    submitBtn.disabled = true;
    submitBtn.setAttribute("aria-busy", "true");
    status.dataset.state = "sending";
    status.textContent = "Sending...";

    window
      .fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
      .then(function (res) {
        if (res.ok) {
          status.dataset.state = "success";
          status.textContent = "Message sent. Thanks for reaching out.";
          form.reset();
          return;
        }
        status.dataset.state = "error";
        status.textContent =
          "Sending failed. You can reach me via GitHub or LinkedIn.";
      })
      .catch(function () {
        status.dataset.state = "error";
        status.textContent =
          "Sending failed. You can reach me via GitHub or LinkedIn.";
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");
      });
  }

  function initContactForm() {
    var form = document.getElementById("contactForm");
    if (!form) {
      return;
    }
    form.noValidate = true;

    var nameInput = document.getElementById("cfName");
    var emailInput = document.getElementById("cfEmail");
    var msgInput = document.getElementById("cfMsg");
    var submitBtn = document.getElementById("submitBtn");
    var status = document.getElementById("formStatus");
    var errors = {
      name: document.getElementById("errName"),
      email: document.getElementById("errEmail"),
      msg: document.getElementById("errMsg")
    };

    [
      [nameInput, errors.name],
      [emailInput, errors.email],
      [msgInput, errors.msg]
    ].forEach(function (pair) {
      if (pair[0]) {
        pair[0].addEventListener("input", function () {
          if (pair[0].getAttribute("aria-invalid") === "true") {
            setFieldError(pair[0], pair[1], "");
          }
        });
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var invalid = validateFields(nameInput, emailInput, msgInput, errors);
      if (invalid) {
        status.dataset.state = "error";
        status.textContent = "Please check the highlighted fields before sending.";
        invalid.focus();
        return;
      }

      var trap = form.querySelector('input[name="_gotcha"]');
      if (trap && trap.value.trim() !== "") {
        status.dataset.state = "success";
        status.textContent = "Message sent. Thanks for reaching out.";
        form.reset();
        return;
      }

      submitForm(form, submitBtn, status);
    });
  }

  function initNavPolish() {
    var navLinks = Array.prototype.slice.call(
      document.querySelectorAll('.nav-links a[href^="#"]')
    );

    function syncScrolled() {
      document.documentElement.dataset.scrolled =
        window.scrollY > 12 ? "true" : "false";
    }

    syncScrolled();
    window.addEventListener("scroll", syncScrolled, { passive: true });

    if (!navLinks.length) {
      return;
    }

    var targets = [];
    navLinks.forEach(function (link) {
      var hash = link.getAttribute("href");
      if (!hash || hash.length < 2) {
        return;
      }
      var section = document.getElementById(hash.slice(1));
      if (section) {
        targets.push({ id: section.id, el: section, link: link });
      }
    });

    function setActive(activeId) {
      navLinks.forEach(function (link) {
        var href = link.getAttribute("href");
        if (activeId && href === "#" + activeId) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    if ("IntersectionObserver" in window && targets.length) {
      var visibleIds = {};
      var observer = new window.IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            visibleIds[entry.target.id] = entry.isIntersecting;
          });

          if (window.scrollY < 140) {
            setActive("");
            return;
          }

          var firstVisible = "";
          for (var i = 0; i < targets.length; i += 1) {
            if (visibleIds[targets[i].id]) {
              firstVisible = targets[i].id;
              break;
            }
          }
          if (firstVisible) {
            setActive(firstVisible);
          }
        },
        { rootMargin: "-22% 0px -58% 0px", threshold: 0 }
      );

      targets.forEach(function (item) {
        observer.observe(item.el);
      });
    }

    window.addEventListener(
      "scroll",
      function () {
        if (window.scrollY < 140) {
          setActive("");
        }
      },
      { passive: true }
    );
  }

  initTheme();
  initMobileNav();
  initNavPolish();
  initTerminalCopy();
  initTopology();
  initTranscriptFilter();
  initContactForm();
})();
