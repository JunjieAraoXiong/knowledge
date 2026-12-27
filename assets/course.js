// The static pages remain readable with scripting or browser storage disabled.
(() => {
  'use strict';
  // Stable lecture and lesson IDs, shared with the original math199-done checkboxes.
  const chapters = [
    {"num": "01", "title": "Measure and integration", "file": "01-measure-and-integration.html", "pdf": "pdf/lecture-01-measure-and-integration.pdf", "description": "Length, measurable sets, the Lebesgue integral and when limits pass through it.", "lessons": [{"id": "01", "title": "Length, overlap and covers", "core": true}, {"id": "02", "title": "Why the rationals have length zero", "core": true}, {"id": "03", "title": "Which sets can we measure?", "core": true}, {"id": "04", "title": "What countable additivity buys us", "core": true}, {"id": "05", "title": "From outer measure to Lebesgue measure", "core": true}, {"id": "06", "title": "Two ways to integrate a function", "core": true}, {"id": "07", "title": "When a limit can pass through an integral", "core": true}, {"id": "08", "title": "Weighted sums and iterated integrals", "core": true}]},
    {"num": "02", "title": "Vector spaces and Hilbert geometry", "file": "02-vector-spaces-and-hilbert-geometry.html", "pdf": "pdf/lecture-02-vector-spaces-and-hilbert-geometry.pdf", "description": "Banach spaces, inner products, completeness and closest points.", "lessons": [{"id": "09", "title": "From symmetries to vector spaces", "core": true}, {"id": "10", "title": "Norms, metrics and Cauchy sequences", "core": true}, {"id": "11", "title": "How inner products give lengths", "core": true}, {"id": "12", "title": "Using Cauchy–Schwarz", "core": true}, {"id": "13", "title": "Recovering inner products from norms", "core": true}, {"id": "14", "title": "Completeness of the square-integrable space", "core": true}, {"id": "15", "title": "Closest points and orthogonal projection", "core": true}, {"id": "16", "title": "Coordinates in a Hilbert space", "core": true}]},
    {"num": "03", "title": "Fourier series and transforms", "file": "03-fourier-series-and-transforms.html", "pdf": "pdf/lecture-03-fourier-series-and-transforms.pdf", "description": "Series as projections, transforms, convolution and filters.", "lessons": [{"id": "17", "title": "Fourier series as orthogonal projections", "core": false}, {"id": "18", "title": "Two series from Parseval’s identity", "core": false}, {"id": "19", "title": "Why a jump gives the midpoint", "core": false}, {"id": "20", "title": "From a series to a continuous spectrum", "core": false}, {"id": "21", "title": "Symmetry and the rectangular pulse", "core": false}, {"id": "22", "title": "A cosine heard for three cycles", "core": false}, {"id": "23", "title": "Shifts, scaling and differentiation", "core": false}, {"id": "24", "title": "Convolution and time-invariant filters", "core": false}, {"id": "25", "title": "How averaging changes a signal", "core": false}]},
    {"num": "04", "title": "Probability and distributions", "file": "04-probability-and-distributions.html", "pdf": "pdf/lecture-04-probability-and-distributions.pdf", "description": "Random variables, independence, bounds and laws.", "lessons": [{"id": "26", "title": "From outcomes to random variables", "core": true}, {"id": "27", "title": "Independence on coins and intervals", "core": true}, {"id": "28", "title": "Which events keep happening?", "core": true}, {"id": "29", "title": "Expectation, variance and sums", "core": true}, {"id": "30", "title": "Probability bounds and independence", "core": true}, {"id": "31", "title": "Laws, densities and distribution functions", "core": true}]},
    {"num": "05", "title": "Conditional expectation and martingales", "file": "05-conditional-expectation-and-martingales.html", "pdf": "pdf/lecture-05-conditional-expectation-and-martingales.pdf", "description": "Forecasts as projections, fair games and when to stop them.", "lessons": [{"id": "32", "title": "What mean-square convergence buys you", "core": true}, {"id": "33", "title": "Information grows by splitting events", "core": true}, {"id": "34", "title": "Conditional expectation as a projection", "core": true}, {"id": "35", "title": "How to verify a martingale", "core": true}, {"id": "36", "title": "Stopping a fair game", "core": false}, {"id": "37", "title": "Gambler’s ruin and expected duration", "core": false}, {"id": "38", "title": "Martingale limits and maximum excursions", "core": false}, {"id": "39", "title": "How a two-branch tree represents a payoff", "core": false}]},
    {"num": "06", "title": "Markov chains, stopping and renewal", "file": "06-markov-chains-stopping-and-renewal.html", "pdf": "pdf/lecture-06-markov-chains-stopping-and-renewal.pdf", "description": "Absorption, return, continuous time, queues and detailed balance.", "lessons": [{"id": "40", "title": "Differential equations and recurrences", "core": false}, {"id": "41", "title": "Reading a transition matrix", "core": false}, {"id": "42", "title": "Absorption probabilities and waiting times", "core": false}, {"id": "43", "title": "When a random walk returns", "core": false}, {"id": "44", "title": "Extinction and lattice walks", "core": false}, {"id": "45", "title": "Continuous time and transition rates", "core": false}, {"id": "46", "title": "Birth, death and explosion", "core": false}, {"id": "47", "title": "When should you stop?", "core": false}, {"id": "48", "title": "Renewal times and the inspection paradox", "core": false}, {"id": "49", "title": "Arrival times and a single-server queue", "core": false}, {"id": "50", "title": "Time reversal and detailed balance", "core": false}]},
    {"num": "07", "title": "Random walks and Brownian motion", "file": "07-random-walks-and-brownian-motion.html", "pdf": "pdf/lecture-07-random-walks-and-brownian-motion.pdf", "description": "From scaled walks to Brownian paths, reflection and the heat equation.", "lessons": [{"id": "51", "title": "Why a walk scales like the square root of time", "core": false}, {"id": "52", "title": "Brownian motion from its covariance", "core": false}, {"id": "53", "title": "Building a continuous Gaussian path", "core": false}, {"id": "54", "title": "How rough is a Brownian path?", "core": false}, {"id": "55", "title": "Reflection and the first time a path hits a level", "core": false}, {"id": "56", "title": "Zero crossings, scaling and time inversion", "core": false}, {"id": "57", "title": "The heat equation as a moving average", "core": false}, {"id": "58", "title": "Returning to a ball in different dimensions", "core": false}, {"id": "59", "title": "Drift by changing weights", "core": false}]},
    {"num": "08", "title": "Jump processes and harmonic functions", "file": "08-jump-processes-and-harmonic-functions.html", "pdf": "pdf/lecture-08-jump-processes-and-harmonic-functions.pdf", "description": "Jumps, stable laws, boundary values and changes of clock.", "lessons": [{"id": "60", "title": "Independent increments and jumps", "core": false}, {"id": "61", "title": "Compound jumps and changes of rate", "core": false}, {"id": "62", "title": "How infinitely many jumps can add up", "core": false}, {"id": "63", "title": "Stable laws and the scale of a sum", "core": false}, {"id": "64", "title": "Fractional Brownian motion", "core": false}, {"id": "65", "title": "Harmonic functions and boundary values", "core": false}, {"id": "66", "title": "Conditioning and changing the clock", "core": false}]},
    {"num": "09", "title": "Itô calculus", "file": "09-ito-calculus.html", "pdf": "pdf/lecture-09-ito-calculus.pdf", "description": "Quadratic variation, Itô’s lemma, stochastic integrals and diffusion models.", "lessons": [{"id": "67", "title": "Quadratic variation", "core": false}, {"id": "68", "title": "Itô’s lemma", "core": false}, {"id": "69", "title": "The integral of BdB", "core": false}, {"id": "70", "title": "Itô and Stratonovich", "core": false}, {"id": "71", "title": "Geometric Brownian motion", "core": false}, {"id": "72", "title": "Itô isometry", "core": false}, {"id": "73", "title": "From Itô to diffusion models", "core": false}]},
    {"num": "10", "title": "Lᵖ and Hilbert spaces for AI", "file": "10-lp-and-hilbert-spaces-for-ai.html", "pdf": "pdf/lecture-10-lp-and-hilbert-spaces-for-ai.pdf", "description": "How norms shape prediction, optimization, kernels and embeddings.", "lessons": [{"id": "74", "title": "What the exponent p cares about", "core": true}, {"id": "75", "title": "Duality turns a norm into an optimizer", "core": true}, {"id": "76", "title": "Kernels: functions you can evaluate", "core": true}, {"id": "77", "title": "Low rank: from L2 to embeddings", "core": true}, {"id": "78", "title": "Is latent space a Hilbert space?", "core": true}]},
    {"num": "11", "title": "Construction and extension of measures", "file": "11-construction-and-extension-of-measures.html", "pdf": "pdf/lecture-11-construction-and-extension-of-measures.pdf", "description": "Uniqueness on generators, extension from an algebra and laws from distribution functions.", "lessons": [{"id": "79", "title": "When do test sets determine a measure?", "core": false}, {"id": "80", "title": "From an algebra to monotone limits", "core": false}, {"id": "81", "title": "Premeasures and countable covers", "core": false}, {"id": "82", "title": "The Carathéodory extension theorem", "core": false}, {"id": "83", "title": "When is an extension unique?", "core": false}, {"id": "84", "title": "Building a law from a distribution function", "core": false}]},
    {"num": "12", "title": "Product measures and iterated integration", "file": "12-product-measures-and-iterated-integration.html", "pdf": "pdf/lecture-12-product-measures-and-iterated-integration.pdf", "description": "Measurable sections, product measures and proofs of Tonelli and Fubini.", "lessons": [{"id": "85", "title": "Measurable sections", "core": false}, {"id": "86", "title": "Constructing the product measure", "core": false}, {"id": "87", "title": "Tonelli’s theorem", "core": false}, {"id": "88", "title": "Fubini’s theorem", "core": false}, {"id": "89", "title": "When the order changes the answer", "core": false}]},
    {"num": "13", "title": "Modes of convergence", "file": "13-modes-of-convergence.html", "pdf": "pdf/lecture-13-modes-of-convergence.pdf", "description": "Limits in measure, almost everywhere convergence, regularity and uniform integrability.", "lessons": [{"id": "90", "title": "Convergence in measure", "core": false}, {"id": "91", "title": "Almost everywhere along a subsequence", "core": false}, {"id": "92", "title": "Egorov’s theorem", "core": false}, {"id": "93", "title": "Regularity of Lebesgue measure", "core": false}, {"id": "94", "title": "Lusin’s theorem", "core": false}, {"id": "95", "title": "Uniform integrability and Vitali’s theorem", "core": false}]},
    {"num": "14", "title": "Signed measures and decomposition", "file": "14-signed-measures-and-decomposition.html", "pdf": "pdf/lecture-14-signed-measures-and-decomposition.pdf", "description": "Hahn and Jordan decompositions, variation and singular continuous distributions.", "lessons": [{"id": "96", "title": "Finite signed measures", "core": false}, {"id": "97", "title": "Hahn decomposition", "core": false}, {"id": "98", "title": "Jordan decomposition and total variation", "core": false}, {"id": "99", "title": "Absolute continuity and mutual singularity", "core": false}, {"id": "100", "title": "Lebesgue decomposition", "core": false}, {"id": "101", "title": "The Cantor distribution", "core": false}]},
    {"num": "15", "title": "Differentiation and absolute continuity", "file": "15-differentiation-and-absolute-continuity.html", "pdf": "pdf/lecture-15-differentiation-and-absolute-continuity.pdf", "description": "Maximal averages, differentiation, bounded variation and the fundamental theorem of calculus.", "lessons": [{"id": "102", "title": "Selecting disjoint intervals", "core": false}, {"id": "103", "title": "The maximal function", "core": false}, {"id": "104", "title": "Recovering a function from its averages", "core": false}, {"id": "105", "title": "Measuring the variation of a function", "core": false}, {"id": "106", "title": "Differentiating a singular measure", "core": false}, {"id": "107", "title": "Absolute continuity and the fundamental theorem", "core": false}]},
    {"num": "16", "title": "Advanced Lᵖ spaces and duality", "file": "16-advanced-lp-spaces-and-duality.html", "pdf": "pdf/lecture-16-advanced-lp-spaces-and-duality.pdf", "description": "Completeness, approximation, bounded linear functionals and weak convergence.", "lessons": [{"id": "108", "title": "Why the p-norm obeys the triangle inequality", "core": false}, {"id": "109", "title": "Completeness of Lp", "core": false}, {"id": "110", "title": "Approximating by smooth functions", "core": false}, {"id": "111", "title": "All bounded linear tests on Lp", "core": false}, {"id": "112", "title": "Extending a functional and finding its measure", "core": false}, {"id": "113", "title": "Weak and weak-star convergence", "core": false}]},
  ];

  const kind = document.body.dataset.site;
  const site = kind === 'home' ? 'lectures/' : '';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const byId = id => document.getElementById(id);
  const lessons = chapters.flatMap(c => c.lessons.map(l => ({...l, chapter:c})));
  const allById = new Map(lessons.map(l => [l.id,l]));
  const core = lessons.filter(l => l.core);
  const path = () => (kind === 'catalog' ? location.hash === '#foundations' :
    new URLSearchParams(location.search).get('path') === 'foundations') ? 'foundations' : 'all';
  const route = () => path() === 'foundations' ? core : lessons;
  const indexUrl = () => site + 'index.html#' + path();
  const historyKey = 'math199-recent-v1';
  const local = 'localStorage', session = 'sessionStorage';
  function read(area,key) {
    try { return JSON.parse(window[area].getItem(key)); } catch { return null; }
  }
  function write(area,key,value) {
    try { window[area].setItem(key,JSON.stringify(value)); } catch { /* Private browsing. */ }
  }
  function visited() {
    const data = read(local,historyKey);
    return Array.isArray(data) ? data.filter(item => item && allById.has(item.id)
      && (item.path === 'all' || (item.path === 'foundations' && allById.get(item.id).core))) : [];
  }
  function lessonUrl(lesson,track,restore=false) {
    const query = new URLSearchParams();
    if (track === 'foundations' && lesson.core) query.set('path','foundations');
    if (restore) query.set('resume','1');
    return site + lesson.chapter.file + (query.size ? '?' + query : '') + '#L' + lesson.id;
  }
  function makeLink(url,text,css) {
    const a = document.createElement('a');
    a.href = url;
    a.textContent = text;
    if (css) a.className = css;
    return a;
  }
  function setProgress() {
    const done = read(local,'math199-done') || {};
    const recent = visited();
    const list = $('#recent-list');
    list.replaceChildren();
    if (!recent.length) list.textContent = 'Open a lesson to save your place in this browser.';
    for (const item of recent) {
      const l = allById.get(item.id);
      const a = makeLink(lessonUrl(l,item.path,true),l.title);
      const tag = document.createElement('small');
      tag.textContent = (item.path === 'foundations' ? 'AI foundations' : 'Lecture ' + l.chapter.num) + ' / Lesson ' + l.id;
      a.prepend(tag);
      list.append(a);
    }
    const first = recent.find(entry => kind === 'home' || entry.path === path());
    const resume = $('#home-resume, .course-catalog #resume');
    if (resume) {
      const next = route().find(l => !done[l.id]);
      const target = first ? allById.get(first.id) : next || route()[0];
      resume.href = lessonUrl(target, first?.path || path(), !!first);
      resume.textContent = (first ? 'Continue' : next ? 'Start' : 'Review') + ' lesson ' + target.id;
      if (kind === 'home') {
        $('#last-lesson').hidden = !first;
        $('#last-lesson').textContent = (first?.path === 'foundations' ? 'AI foundations' : 'Lecture ' + target.chapter.num) + ' / ' + target.title;
      }
    }
    const count = route().filter(l => done[l.id]).length;
    if (kind === 'home') {
      $('#home-count').textContent = count + ' of ' + lessons.length;
      $('#home-progress').value = count;
      for (const el of $$('[data-numbers]')) {
        const ids = el.dataset.numbers.split(',');
        const n = ids.filter(id => done[id]).length;
        el.textContent = n === ids.length ? '✓ Complete' : n ? n + ' of ' + ids.length : ids.length + ' lessons';
      }
    }
    if (kind === 'catalog') {
      for (const a of $$('.lecs a[data-l]')) {
        const mark = a.querySelector('i');
        mark.textContent = done[a.dataset.l] ? '✓' : '';
        mark.setAttribute('aria-label', done[a.dataset.l] ? 'Completed' : '');
      }
      $('#book-progress').max = route().length;
      $('#book-progress').value = count;
      $('#book-count').textContent = count + ' of ' + route().length + ' complete';
    }
  }
  // One set of destinations on all surfaces, including the short route.
  function setPathLinks() {
    const guide = kind === 'home' && location.hash === '#study-guide';
    const menu = $('#site-links');
    menu.querySelector('[data-page=catalog]').href = indexUrl();
    const short = path() === 'foundations';
    menu.querySelector('[data-page=sources]').href = site + 'sources.html' + (short ? '?path=foundations' : '');
    for (const tab of $$('.reference-tabs a')) tab.search = short ? '?path=foundations' : '';
    menu.querySelector('[data-page=lab]').href = site + 'proof-lab.html' + (path() === 'foundations' ? '?path=foundations#order' : '');
    if (kind === 'home') {
      menu.querySelector('[aria-current]')?.removeAttribute('aria-current');
      menu.querySelector(guide ? '[data-page=guide]' : '[data-page=home]').setAttribute('aria-current','page');
    }
  }
  const toggle = $('#menu-toggle');
  function closeMenus() {
    toggle.setAttribute('aria-expanded','false');
    $('#site-links').classList.remove('shown');
    $('.recent').open = false;
  }
  toggle.onclick = () => {
    const next = toggle.getAttribute('aria-expanded') === 'false';
    closeMenus();
    toggle.setAttribute('aria-expanded', String(next));
    $('#site-links').classList.toggle('shown',next);
  };
  document.addEventListener('click', e => {
    if (e.target.closest('.recent summary')) {
      if (!$('.recent').open) { closeMenus(); setProgress(); }
    } else if (!toggle.contains(e.target)) closeMenus();
    const side = $('nav.side details');
    if (side && !e.target.closest('nav.side') && matchMedia('(max-width:1020px)').matches) side.open=false;
  });
  document.addEventListener('keydown',e => {
    if (e.key !== 'Escape') return;
    if ($('.recent').open) $('.recent summary').focus();
    if ($('#site-links').classList.contains('shown')) toggle.focus();
    closeMenus();
    const d = $('nav.side details');
    if (d?.open && matchMedia('(max-width:1020px)').matches) { d.open=false; d.querySelector('summary').focus(); }
  });
  $('.recent').addEventListener('toggle',() => {
    if ($('.recent').open) setProgress();
  });
  if (kind === 'home') {
    const input = $('#rectangles');
    function rectangles() {
      const n = Number(input.value);
      const bars = [];
      let area = 0;
      for (let j=1;j<=n;j++) {
        const height = (j/n)**2;
        area += height/n;
        const r = document.createElementNS('http://www.w3.org/2000/svg','rect');
        r.setAttribute('x',39+410*(j-1)/n);
        r.setAttribute('y',197-182*height);
        r.setAttribute('width',410/n);
        r.setAttribute('height',182*height);
        bars.push(r);
      }
      $('#bars').replaceChildren(...bars);
      $('#rect-count').value = n;
      $('#area-output').textContent = 'Right sum  ' + area.toFixed(4) + '    /    Area  ⅓';
    }
    input.addEventListener('input',rectangles);
    rectangles();
  }

  // The catalog has an independent folder/search state for each reading order.
  const fold = s => s.normalize('NFKD').replace(/π/g,'pi').replace(/σ/g,'sigma').replace(/λ/g,'lambda').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9\u3400-\u9fff]+/g,' ').trim();
  let catalog = null;
  function createCatalog() {
    const field = $('#filter-lessons');
    const expand = $('#expand');
    const groups = $$('.lecs > li').map((row,i) => {
      const c=chapters[i], d=row.querySelector('details'), heading=row.querySelector('h2 a');
      const links=[...d.querySelectorAll('a[data-l]')];
      const caption=document.createElement('p');
      caption.className='course-caption';
      caption.textContent=c.description;
      heading.parentNode.after(caption);
      const pdf=makeLink(c.pdf,'PDF','file-link');
      pdf.setAttribute('aria-label','Lecture ' + c.num + ' PDF');
      d.querySelector('summary').after(pdf);
      heading.querySelector('.no').textContent=c.num;
      return {row,c,d,heading,caption,links};
    });
    let open = new Set();
    const state = () => ({query:field.value,open:[...open],example:$('#integral-example').open});
    const visible = () => groups.filter(g => !g.row.hidden);
    const button = () => {
      expand.disabled=!visible().length || !!field.value.trim();
      expand.textContent=visible().length && visible().every(g=>g.d.open) ? 'Collapse all' : 'Expand all';
    };
    function render() {
      const plan = path() === 'foundations';
      const text = fold(field.value);
      const number = text.match(/^(?:(?:lesson|l|第)\s*)?0*(\d+)\s*课?$/);
      const lecture = text.match(/^(?:lecture|第)\s*0*(\d+)\s*章?$/);
      const words = text.split(' ');
      let results=0;
      for (const {row,c,d,heading,caption,links} of groups) {
        const eligible = c.lessons.filter(l => !plan || l.core);
        const goal = row.querySelector('.goal');
        if (goal) goal.hidden=!plan;
        caption.hidden=plan;
        heading.href=c.file+(plan?'?path=foundations':'');
        let n=0;
        for (const a of links) {
          const lesson=allById.get(a.dataset.l);
          const corpus=fold([c.title,lesson.title, 'lecture '+Number(c.num), a.dataset.search || '', a.textContent].join(' '));
          const match=number ? Number(number[1])===Number(lesson.id) :
            lecture ? Number(lecture[1])===Number(c.num) : words.every(w=>corpus.includes(w));
          const ok=(!plan || lesson.core) && match;
          a.closest('li').hidden=!ok;
          a.href=lessonUrl(lesson,path());
          if (ok) n++;
        }
        results+=n;
        row.hidden=!n;
        const summary=d.querySelector('summary');
        summary.textContent=text ? n + (n===1?' match':' matches') : eligible.length + ' lessons';
        summary.setAttribute('aria-label',c.title+', '+summary.textContent);
        d.open=!!n && (!!text || open.has(c.num));
      }
      $('#matches').textContent=!text?'':results ? results+(results===1?' matching lesson':' matching lessons') : 'No matches. Try a shorter title or switch reading order.';
      $('#plan-intro').hidden=!plan;
      $('#catalog-hint').hidden=plan;
      for (const a of $$('.course-views a')) {
        if (a.hash === '#'+path()) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
      }
      button();
    }
    for (const {d,c,row} of groups) d.addEventListener('toggle',() => {
      if (row.hidden || fold(field.value)) return;
      if (d.open) open.add(c.num); else open.delete(c.num);
      button();
    });
    expand.onclick=()=>{
      open=visible().every(g=>g.d.open)?new Set():new Set(visible().map(g=>g.c.num));
      render();
    };
    field.addEventListener('input',render);
    const restore=s=>{
      field.value=typeof s?.query==='string'?s.query:'';
      const first=visited().find(item=>item.path===path());
      open=new Set(Array.isArray(s?.open)?s.open:[allById.get(first?.id)?.chapter.num || '01']);
      $('#integral-example').open=!!s?.example;
      render();
    };
    return {state,restore};
  }
  if (kind==='catalog') catalog=createCatalog();


  // Keep the lecture as one continuous document. Explicit jumps add history
  // entries. Reading by scrolling changes the trail and the saved location only.
  const sections = $$('section.lesson');
  const chapter = chapters.find(c=>location.pathname.endsWith('/'+c.file));
  const linkTo = (l,track) => l.chapter === chapter && (track !== 'foundations' || l.core)
    ? '#L'+l.id : lessonUrl(l,track);
  const activeSection = () => sections.findLast(el => el.getBoundingClientRect().top <= Math.max(110,innerHeight*.33));
  const narrow = matchMedia('(max-width:1020px)');
  let activeId = '';
  function updateTrail() {
    const el=activeSection();
    const id=el?.id.slice(1) || '';
    if (id === activeId) return;
    activeId=id;
    const lesson = allById.get(id);
    const short = path()==='foundations' && (!lesson || lesson.core);
    const order = short?core:lessons;
    const ix=order.indexOf(lesson);
    const label = $('#trail-title');
    label.textContent=lesson?'Lesson '+id+' · '+lesson.title:chapter.title;
    label.title=label.textContent;
    const prev = $('#prev-step'), next = $('#next-step');
    const earlier = ix>0 ? order[ix-1] : null;
    const later = lesson ? order[ix+1] : order.find(l=>l.chapter===chapter);
    for (const [a,l,dir] of [[prev,earlier,'Previous'],[next,later,'Next']]) {
      const text = l ? dir+' lesson '+l.id+' · '+l.title : lesson && a===prev ? 'Lecture overview' : 'Lesson directory';
      a.href=l?linkTo(l,short?'foundations':'all'):lesson && a===prev?'#start':indexUrl();
      a.title=text;
      a.setAttribute('aria-label',text);
    }
    for (const a of $$('nav.side a[data-l]')) {
      if (a.dataset.l===id) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
    }
    const summary = $('nav.side summary');
    summary.textContent=lesson?'Lecture '+chapter.num+' / Lesson '+id:'Lecture '+chapter.num+' contents';
  }
  function initReader() {
    const intro = $('main header');
    const first = chapter.lessons[0];
    const menu = $('nav.side .lt');
    menu.replaceChildren(makeLink('#start','Lecture '+chapter.num+' · '+chapter.title));
    $('nav.side .crs').href=indexUrl();
    $('nav.side .crs').textContent=path()==='foundations'?'AI foundations':'Lessons';
    const trail=document.createElement('nav');
    trail.className='trail';
    trail.setAttribute('aria-label','Reading position');
    trail.innerHTML='<div class="rail"><a href="../index.html">Home</a><span aria-hidden="true">/</span><a id="parent-folder"></a><span aria-hidden="true">/</span><a id="chapter-top" href="#start"></a><span aria-hidden="true">/</span><span id="trail-title"></span><div class="step-links"><a id="prev-step">‹</a><a id="next-step">›</a></div></div>';
    $('.wrap').before(trail);
    $('#parent-folder').textContent=path()==='foundations'?'AI foundations':'Lessons';
    $('#parent-folder').href=indexUrl();
    $('#chapter-top').textContent='Lecture '+chapter.num;
    const actions=document.createElement('div');
    actions.className='actions';
    const jump=makeLink('#L'+first.id,'Start lesson '+first.id,'primary-action');
    actions.append(jump,makeLink('#prerequisites','Prerequisites'),makeLink(chapter.pdf,'Lecture PDF'));
    intro.append(actions);
    const ai = $$('.opening h2').find(h=>h.textContent.trim()==='Where AI uses this');
    const pre = $$('.opening h2').find(h=>h.textContent.trim()==='Before you start');
    if (pre) pre.id='prerequisites';
    if (ai && pre) {
      const note=document.createElement('details');
      note.className='ai-note';
      const caption=document.createElement('summary');
      caption.textContent=ai.textContent;
      note.append(caption);
      ai.before(note);
      while (ai.nextElementSibling && ai.nextElementSibling!==pre) note.append(ai.nextElementSibling);
      ai.remove();
    }
    // The original core-path pager already handles the jumps from 16 to 26
    // and from 35 to 74. Supply the same control for the full course.
    for (const section of sections) {
      if (section.querySelector('.path-nav')) continue;
      const lesson=allById.get(section.id.slice(1));
      const i=lessons.indexOf(lesson);
      const row=document.createElement('nav');
      row.className='path-nav';
      row.setAttribute('aria-label','Lesson '+lesson.id+' navigation');
      const prev=lessons[i-1],next=lessons[i+1];
      row.append(prev?makeLink(linkTo(prev,'all'),'← Previous · '+prev.id):makeLink('#start','Overview'),
        makeLink('index.html#all','All lessons','path-step'),
        next?makeLink(linkTo(next,'all'),'Next · '+next.id+' '+next.title+' →'):makeLink('index.html#all','Review your progress →'));
      section.append(row);
    }
    activeId=null;
    updateTrail();
    let frame=0;
    addEventListener('scroll',()=>{frame ||= requestAnimationFrame(()=>{frame=0;updateTrail();});},{passive:true});
    addEventListener('resize',updateTrail);
    $('.side').addEventListener('click',e=>{
      if (e.target.closest('a') && narrow.matches) $('nav.side details').open=false;
    });
  }
  if (kind==='reader' && chapter) initReader();

  // Persist layout relative to a specific paragraph, so reopening a disclosure
  // or changing viewport size does not move the reader to a different lesson.
  const details = kind==='reader' ? $$('main details') : [];
  const posKey = (p,id) => 'math199-place-v1:'+p+':'+id;
  const folderKey = () => 'math199-folder-v1:'+path();
  const fragment = () => {
    try {return byId(decodeURIComponent(location.hash.slice(1)));} catch {return null;}
  };
  function capture() {
    const state = {y:scrollY,hash:location.hash};
    if (catalog) state.folder=catalog.state();
    if (kind==='sources') state.sources={lecture:$('#lecture').value, query:$('#q').value};
    if (kind==='reader') {
      const section = activeSection();
      state.open=details.flatMap((item,i)=>item.open?[i]:[]);
      if (section && scrollY>=section.offsetTop-140) {
        state.id=section.id.slice(1);
        const children=[...section.children];
        const block=children.findLast(el=>el.getBoundingClientRect().top<=115 && el.getClientRects().length);
        state.block=children.indexOf(block);
        state.top=(block || section).getBoundingClientRect().top;
      }
    }
    const side = $('nav.side');
    if (side && !narrow.matches) state.side=side.scrollTop;
    return state;
  }
  let restoring=true, pending=0, token=0;
  function remember() {
    clearTimeout(pending);
    if (restoring || document.visibilityState==='prerender') return;
    const state=capture();
    try { history.replaceState({...history.state,math199:state},''); } catch { /* May be disabled for file URLs. */ }
    if (catalog) write(session,folderKey(),state);
    if (state.id) {
      const track=path()==='foundations' && allById.get(state.id)?.core?'foundations':'all';
      write(local,posKey(track,state.id),state);
      const entries=visited();
      if (entries[0]?.id!==state.id || entries[0]?.path!==track) {
        write(local,historyKey,[{id:state.id,path:track}, ...entries.filter(v=>v.id!==state.id || v.path!==track)].slice(0,6));
      }
    }
  }
  function queueSave() {
    if (restoring) return;
    clearTimeout(pending);
    pending=setTimeout(remember,120);
  }
  function moveTo(state) {
    const section = state.id && byId('L'+state.id);
    let y=state.y;
    if (section && Number.isFinite(state.top)) {
      const anchor=section.children[state.block] || section;
      y=scrollY+anchor.getBoundingClientRect().top-state.top;
    }
    if (Number.isFinite(y)) scrollTo({top:y,behavior:'instant'});
    if ($('nav.side') && !narrow.matches && Number.isFinite(state.side)) $('nav.side').scrollTop=state.side;
  }
  function position(isArrival) {
    const visit=++token;
    clearTimeout(pending);
    restoring=true;
    const url=new URL(location.href);
    let state=history.state?.math199;
    if (state?.hash!==location.hash) state=null;
    const destination=fragment();
    const folder=catalog && destination?.matches('.lecs > li') ? destination : null;
    if (!state && catalog && !destination) {
      const previous=read(session,folderKey());
      if (isArrival) state=previous;
      else if (previous) state={folder:previous.folder,y:0};
    }
    if (kind==='sources' && (state || isArrival || location.hash!=='#catalog')) {
      $('#lecture').value=state?.sources?.lecture || '';
      $('#q').value=state?.sources?.query || '';
      $('#q').dispatchEvent(new Event('input'));
    }
    if (kind==='reader' && url.searchParams.get('resume')==='1') {
      const id=url.hash.slice(2);
      if (chapter.lessons.some(l=>l.id===id)) state ||= read(local,posKey(path(),id));
      url.searchParams.delete('resume');
      try { history.replaceState(history.state,'',url); } catch { }
    }
    if (catalog) {
      const number=folder?.id.split('-')[1].padStart(2,'0');
      catalog.restore(state?.folder || (number ? {open:[number]} : undefined));
    }
    if (Array.isArray(state?.open)) {
      const expanded=new Set(state.open);
      details.forEach((d,i)=>d.open=expanded.has(i));
    }
    setPathLinks();
    setProgress();
    const to=destination;
    if (!state && to) {
      for (let d=to.closest('details'); d; d=d.parentElement.closest('details')) d.open=true;
    }
    // Canvases and video posters occupy real height after the math fonts load.
    // Wait for that layout, but never fight a reader who has already moved.
    const draw=()=>{
      if (visit!==token || !restoring) return;
      if (state) moveTo(state);
      else if (kind==='lab' || (catalog && !to)) scrollTo({top:0,behavior:'instant'});
      else if (to) to.scrollIntoView({block:'start',behavior:'instant'});
      else if (!location.hash) scrollTo({top:0,behavior:'instant'});
      if (kind==='reader') updateTrail();
    };
    draw();
    (document.fonts?.ready || Promise.resolve()).then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if (visit!==token || !restoring) return;
      draw();
      restoring=false;
      remember();
    })));
  }
  if ('scrollRestoration' in history) history.scrollRestoration='manual';
  function userMoved() {
    if (restoring) {restoring=false; queueSave();}
  }
  for (const e of ['pointerdown','keydown','wheel','touchmove']) addEventListener(e,userMoved,{passive:true});
  addEventListener('scroll',queueSave,{passive:true});
  document.addEventListener('toggle',queueSave,true);
  document.addEventListener('input',queueSave);
  document.addEventListener('click',e=>{
    if (e.target.closest('a[href]')) remember();
    else queueSave();
    if (kind==='lab') requestAnimationFrame(setPathLinks);
  },true);
  addEventListener('pagehide',remember);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden) remember();
  });
  addEventListener('storage',setProgress);
  addEventListener('pageshow',e=>{
    setProgress();
    if (e.persisted) position(false);
  });
  let address=location.href;
  addEventListener('popstate',()=>{position(false);address=location.href;});
  addEventListener('hashchange',()=>{
    if (location.href!==address) {position(false);address=location.href;}
  });
  position(true);
  address=location.href;
})();
