(function () {
  "use strict";
  function esc(v) { return String(v == null ? "" : v).replace(/[&\"']/g, function (c) { return ({"&":"&amp;","&lt;":"&lt;",">":"&gt;",'\"':"&quot;","'":"&#39;"})[c]; }); }
  function title(v) { return String(v || "").replace(/_/g," ").replace(/\\b\\w/g,function(x){return x.toUpperCase();}); }
  function build(demo) {
    var root=document.querySelector('[data-explorer="'+demo.id+'"]');
    var categories=demo.cases.map(function(c){return c.category;}).filter(function(x,i,a){return a.indexOf(x)===i;});
    var difficulties=["easy","medium","hard"].filter(function(x){return demo.cases.some(function(c){return c.difficulty===x;});});
    var filters={category:"all",difficulty:"all"};
    function card(c,i){return '&lt;details class="case" id="'+esc(c.id.toLowerCase())+'" '+(i===0?'open':'')+'&gt;&lt;summary&gt;&lt;span class="case-id"&gt;'+esc(c.id)+'&lt;/span&gt;&lt;h4&gt;'+esc(title(c.category))+'&lt;/h4&gt;&lt;span class="case-cat"&gt;'+esc(title(c.difficulty))+'&lt;/span&gt;&lt;/summary&gt;&lt;div class="case-body"&gt;&lt;section&gt;&lt;h5&gt;Scenario input&lt;/h5&gt;&lt;p&gt;'+esc(c.input)+'&lt;/p&gt;&lt;/section&gt;&lt;section&gt;&lt;h5&gt;Expected behavior&lt;/h5&gt;&lt;ul&gt;'+c.expected.map(function(x){return '&lt;li&gt;'+esc(x)+'&lt;/li&gt;';}).join('')+'&lt;/ul&gt;&lt;/section&gt;&lt;section&gt;&lt;h5&gt;Risk area&lt;/h5&gt;&lt;p&gt;'+esc(c.risk)+'&lt;/p&gt;&lt;/section&gt;&lt;p class="synthetic-line"&gt;Authored synthetic scenario · Not an executed test&lt;/p&gt;&lt;/div&gt;&lt;/details&gt;';}
    root.innerHTML='&lt;div class="filters"&gt;&lt;div class="filter"&gt;&lt;label&gt;Topic &lt;select data-filter="category"&gt;&lt;option value="all"&gt;All topics&lt;/option&gt;'+categories.map(function(x){return '&lt;option value="'+esc(x)+'"&gt;'+esc(title(x))+'&lt;/option&gt;';}).join('')+'&lt;/select&gt;&lt;/label&gt;&lt;/div&gt;&lt;div class="filter"&gt;&lt;label&gt;Difficulty &lt;select data-filter="difficulty"&gt;&lt;option value="all"&gt;All levels&lt;/option&gt;'+difficulties.map(function(x){return '&lt;option value="'+x+'"&gt;'+title(x)+'&lt;/option&gt;';}).join('')+'&lt;/select&gt;&lt;/label&gt;&lt;/div&gt;&lt;p class="count" role="status"&gt;&lt;/p&gt;&lt;button type="button" class="reset"&gt;Reset filters&lt;/button&gt;&lt;/div&gt;&lt;div class="cases"&gt;'+demo.cases.map(card).join('')+'&lt;/div&gt;&lt;div class="empty" hidden&gt;No scenarios match these filters.&lt;/div&gt;';
    function apply(){var shown=0;demo.cases.forEach(function(c){var ok=(filters.category==='all'||c.category===filters.category)&(filters.difficulty==='all'||c.difficulty===filters.difficulty);var el=document.getElementById(c.id.toLowerCase());el.hidden=!ok;if(ok)shown++;});root.querySelector('.count').textContent='Showing '+shown+' of '+demo.cases.length+' scenarios';root.querySelector('.empty').hidden=shown!==0;}
    root.addEventListener('change',function(e){if(e.target.dataset.filter){filters[e.target.dataset.filter]=e.target.value;apply();}});
    root.querySelector('.reset').addEventListener('click',function(){filters={category:'all',difficulty:'all'};root.querySelectorAll('select').forEach(function(s){s.value='all';});apply();});
    apply();
  }
  window.DEMOS.forEach(build);
})();
