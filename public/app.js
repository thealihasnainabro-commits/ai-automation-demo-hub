(function () {
  "use strict";

  var ICON = {
    pass: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.4 3.5L13 4.5"/></svg>',
    fail: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>'
  };
  var OUTCOME = { pass: "Pass", fail: "Fail" };
  var STATE = { ok: "OK", flag: "Flagged", missed: "Missed" };
  var STEP_MS = 850;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  var explorers = {};

  function count(list, outcome) {
    return list.filter(function (c) { return c.outcome === outcome; }).length;
  }

  /* ---------- Case markup ---------- */

  function conversation(c) {
    return '<ol class="talk">' + c.steps.map(function (s) {
      return '<li data-step class="' + (s[0] === "Agent" ? "is-agent" : "is-person") + '"><b>' + s[0] + "</b><p>" + s[1] + "</p></li>";
    }).join("") + "</ol>";
  }

  function ticket(c) {
    return '<div class="ticket" data-step><h5>What reaches the front desk</h5><dl>' + c.ticket.map(function (t) {
      return "<div><dt>" + t[0] + "</dt><dd>" + t[1] + "</dd></div>";
    }).join("") + "</dl></div>";
  }

  function documentTable(c) {
    return '<table class="fields"><caption>Synthetic referral packet</caption><thead><tr><th scope="col">Field</th><th scope="col">Value read</th><th scope="col">Finding</th></tr></thead><tbody>' +
      c.fields.map(function (f) {
        return '<tr data-step class="is-' + f[3] + '"><th scope="row">' + f[0] + "</th><td>" + f[1] + "</td><td><b>" + STATE[f[3]] + "</b> " + f[2] + "</td></tr>";
      }).join("") + '</tbody></table><p class="decision" data-step><span>Scripted decision</span> ' + c.decision + "</p>";
  }

  function caseMarkup(c, demo, open) {
    var evidence = demo.kind === "document" ? documentTable(c) : conversation(c) + (c.ticket ? ticket(c) : "");
    return '<details class="case" id="' + c.id.toLowerCase() + '"' + (open ? " open" : "") + ">" +
      '<summary><span class="case-id">' + c.id + '</span><h4>' + c.title + '</h4><span class="case-cat">' + c.category +
      '</span><span class="badge ' + c.outcome + '">' + ICON[c.outcome] + OUTCOME[c.outcome] + "</span></summary>" +
      '<div class="case-body"><p class="expected"><b>Expected behavior</b> ' + c.expected + "</p>" +
      '<div class="evidence"><div class="evidence-head"><h5>' + (demo.kind === "document" ? "Scripted document check" : "Scripted conversation") + "</h5>" +
      '<button type="button" class="replay">Replay step by step</button></div>' + evidence + "</div>" +
      '<div class="verdict"><h5>Checks</h5><ul>' + c.checks.map(function (k) {
        var r = k[1] ? "pass" : "fail";
        return '<li data-step class="' + r + '">' + ICON[r] + '<span><span class="sr">' + OUTCOME[r] + ": </span>" + k[0] + "</span></li>";
      }).join("") + '</ul><div class="takeaway" data-step><h5>' + (c.outcome === "pass" ? "Why it matters" : "What to fix") + "</h5><p>" + c.takeaway + "</p></div>" +
      '<p class="synthetic-line">Synthetic result, written in advance</p></div></div></details>';
  }

  /* ---------- Explorer with filters ---------- */

  function filterGroup(label, key, options) {
    return '<div class="filter" role="group" aria-label="' + label + '"><span aria-hidden="true">' + label + "</span>" + options.map(function (o, i) {
      return '<button type="button" data-key="' + key + '" data-value="' + o[0] + '" aria-pressed="' + (i === 0) + '">' + o[1] + "</button>";
    }).join("") + "</div>";
  }

  function buildExplorer(demo) {
    var root = document.querySelector('[data-explorer="' + demo.id + '"]');
    var filters = { outcome: "all", category: "all" };
    var categories = demo.cases.map(function (c) { return c.category; }).filter(function (c, i, all) { return all.indexOf(c) === i; });

    root.innerHTML = '<div class="filters">' +
      filterGroup("Outcome", "outcome", [["all", "All"], ["pass", "Pass"], ["fail", "Fail"]]) +
      filterGroup("Topic", "category", [["all", "All"]].concat(categories.map(function (c) { return [c, c]; }))) +
      '<p class="count" role="status"></p></div><div class="cases">' +
      demo.cases.map(function (c, i) { return caseMarkup(c, demo, i === 0); }).join("") +
      '</div><div class="empty" hidden><p>No case matches both filters.</p><button type="button" class="reset">Show all cases</button></div>';

    function apply() {
      var shown = 0;
      demo.cases.forEach(function (c) {
        var match = (filters.outcome === "all" || c.outcome === filters.outcome) &&
          (filters.category === "all" || c.category === filters.category);
        document.getElementById(c.id.toLowerCase()).hidden = !match;
        if (match) shown += 1;
      });
      root.querySelectorAll("[data-key]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(filters[b.dataset.key] === b.dataset.value));
      });
      root.querySelector(".count").textContent = "Showing " + shown + " of " + demo.cases.length + " cases";
      root.querySelector(".empty").hidden = shown > 0;
    }

    function reset() {
      filters.outcome = filters.category = "all";
      apply();
    }

    root.addEventListener("click", function (e) {
      var button = e.target.closest("button");
      if (!button) return;
      if (button.dataset.key) {
        filters[button.dataset.key] = button.dataset.value;
        apply();
      } else if (button.classList.contains("reset")) {
        reset();
        root.querySelector("[data-key]").focus();
      } else if (button.classList.contains("replay")) {
        replay(button);
      }
    });

    apply();
    explorers[demo.id] = reset;
  }

  /* ---------- Replay: reveals the fixed script in order ---------- */

  function replay(button) {
    var body = button.closest(".case-body");
    var steps = Array.prototype.slice.call(body.querySelectorAll("[data-step]"));
    if (body._timer) {
      finish();
      return;
    }
    steps.forEach(function (s) { s.classList.add("waiting"); });
    button.textContent = "Show everything";
    body._timer = setInterval(next, STEP_MS);
    next();

    function next() {
      var step = steps.shift();
      if (step) step.classList.remove("waiting");
      if (!steps.length) finish();
    }
    function finish() {
      clearInterval(body._timer);
      body._timer = null;
      body.querySelectorAll(".waiting").forEach(function (s) { s.classList.remove("waiting"); });
      button.textContent = "Replay step by step";
    }
  }

  /* ---------- Result board in the hero ---------- */

  function buildBoard() {
    document.querySelector("[data-board]").innerHTML = window.DEMOS.map(function (d) {
      return '<div class="board-row"><h3><a href="#' + d.id + '">' + d.name + "</a></h3><p>" + count(d.cases, "pass") + " pass, " + count(d.cases, "fail") + ' fail</p><ul>' +
        d.cases.map(function (c) {
          return '<li><a class="cell ' + c.outcome + '" href="#' + c.id.toLowerCase() + '" title="' + c.title + '" aria-label="' + c.id + ", " + OUTCOME[c.outcome] + ": " + c.title + '">' + ICON[c.outcome] + "</a></li>";
        }).join("") + "</ul></div>";
    }).join("");
  }

  /* ---------- Deep links such as #rv-02 ---------- */

  function openFromHash() {
    var id = window.location.hash.slice(1);
    var target = id && document.getElementById(id);
    if (!target || !target.classList.contains("case")) return;
    if (target.hidden) explorers[target.closest("[data-explorer]").dataset.explorer]();
    target.open = true;
    target.scrollIntoView();
    target.querySelector("summary").focus({ preventScroll: true });
  }

  window.DEMOS.forEach(buildExplorer);
  buildBoard();
  if (calm.matches) document.documentElement.classList.add("calm");
  window.addEventListener("hashchange", openFromHash);
  // Clicking the same board cell twice does not fire hashchange.
  document.querySelector("[data-board]").addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (a && a.hash === window.location.hash) openFromHash();
  });
  openFromHash();
})();
