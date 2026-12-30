(function () {
  "use strict";
  function node(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function title(value) {
    return String(value || "").replace(/\_/g, " ").replace(/\b\w/g, function (x) { return x.toUpperCase(); });
  }
  function build(demo) {
    var root = document.querySelector('[data-explorer="' + demo.id + '"]');
    if (!root) return;
    var categories = demo.cases.map(function (c) { return c.category; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
    var difficulties = ["easy", "medium", "hard"].filter(function (x) { return demo.cases.some(function (c) { return c.difficulty === x; }); });
    var filters = { category: "all", difficulty: "all" };
    root.textContent = "";
    var bar = node("div", "filters");
    function makeFilter(label, key, values) {
      var wrap = node("div", "filter");
      var lab = node("label", "", label + " ");
      var select = node("select");
      select.dataset.filter = key;
      var all = node("option", "", key === "category" ? "All topics" : "All levels");
      all.value = "all";
      select.appendChild(all);
      values.forEach(function (v) {
        var option = node("option", "", title(v));
        option.value = v;
        select.appendChild(option);
      });
      lab.appendChild(select);
      wrap.appendChild(lab);
      bar.appendChild(wrap);
    }
    makeFilter("Topic", "category", categories);
    makeFilter("Difficulty", "difficulty", difficulties);
    var count = node("p", "count");
    count.setAttribute("role", "status");
    bar.appendChild(count);
    var reset = node("button", "reset", "Reset filters");
    reset.type = "button";
    bar.appendChild(reset);
    root.appendChild(bar);
    var list = node("div", "cases");
    var cards = {};
    demo.cases.forEach(function (c, i) {
      var details = node("details", "case");
      details.id = c.id.toLowerCase();
      if (i === 0) details.open = true;
      var summary = node("summary");
      summary.appendChild(node("span", "case-id", c.id));
      summary.appendChild(node("h4", "", title(c.category)));
      summary.appendChild(node("span", "case-cat", title(c.difficulty)));
      details.appendChild(summary);
      var body = node("div", "case-body");
      body.appendChild(node("h5", "", "Scenario input"));
      body.appendChild(node("p", "", c.input));
      body.appendChild(node("h5", "", "Expected behavior"));
      var expected = node("ul");
      c.expected.forEach(function (item) { expected.appendChild(node("li", "", item)); });
      body.appendChild(expected);
      body.appendChild(node("h5", "", "Risk area"));
      body.appendChild(node("p", "", c.risk));
      body.appendChild(node("p", "synthetic-line", "Authored synthetic scenario · Not an executed test"));
      details.appendChild(body);
      list.appendChild(details);
      cards[c.id] = details;
    });
    root.appendChild(list);
    var empty = node("p", "empty", "No scenarios match these filters.");
    empty.hidden = true;
    root.appendChild(empty);
    function apply() {
      var shown = 0;
      demo.cases.forEach(function (c) {
        var match = (filters.category === "all" || c.category === filters.category) &&
          (filters.difficulty === "all" || c.difficulty === filters.difficulty);
        cards[c.id].hidden = !match;
        if (match) shown += 1;
      });
      count.textContent = "Showing " + shown + " of " + demo.cases.length + " scenarios";
      empty.hidden = shown !== 0;
    }
    bar.addEventListener("change", function (event) {
      var key = event.target.dataset.filter;
      if (key) { filters[key] = event.target.value; apply(); }
    });
    reset.addEventListener("click", function () {
      filters = { category: "all", difficulty: "all" };
      bar.querySelectorAll("select").forEach(function (select) { select.value = "all"; });
      apply();
    });
    apply();
  }
  function init() {
    document.title = "AI Automation Demo Hub | 36 synthetic workflow scenarios";
    
    var heroH1 = document.querySelector('.hero-copy h1');
    if (heroH1) {
      heroH1.textContent = "See how an AI workflow should behave before it meets a customer.";
    }
    
    var heroCopy = document.querySelector('.hero-copy');
    if (heroCopy) {
      var paragraphs = heroCopy.querySelectorAll('p');
      if (paragraphs.length > 1) {
        paragraphs[1].textContent = "Explore 36 authored synthetic scenarios across three business workflows: hospitality voice support, dental front-desk operations and referral-document validation.";
      }
    }
    
    var boardH2 = document.querySelector('.board h2');
    if (boardH2) {
      boardH2.textContent = "Three workflow concepts";
    }
    
    var board = document.querySelector('[data-board]');
    if (board) {
      board.textContent = "";
      if (window.DEMOS) {
        window.DEMOS.forEach(function(demo) {
          var row = node("div", "board-row");
          var link = node("a", "", demo.name);
          link.href = "#" + demo.id;
          row.appendChild(link);
          
          var desc = node("p", "", demo.cases.length + " authored synthetic scenarios");
          row.appendChild(desc);
          
          board.appendChild(row);
        });
      }
    }
    
    var boardNote = document.querySelector('.board-note');
    if (boardNote) {
      boardNote.textContent = "These are authored examples, not executed tests or measured product results.";
    }
    
    var reading = document.querySelector('.reading');
    if (reading) {
      reading.remove();
    }
    
    var sourceDownload = document.querySelector('.source-download');
    if (sourceDownload) {
      sourceDownload.remove();
    }
    
    if (window.DEMOS) window.DEMOS.forEach(build);
  }
  if (window.DEMOS) init();
  else window.addEventListener("demo-data-ready", init, { once: true });
})();
