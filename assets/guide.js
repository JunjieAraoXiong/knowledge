// Search is an enhancement. Section lists, lessons and math are static HTML.
(() => {
  'use strict';
  const input=document.getElementById('guide-search');
  // Keep the course return link when following a proof or a related guide section.
  const slug=new URLSearchParams(location.search).get('course');
  const course=window.studyCourses?.find(c=>c.slug===slug);
  const back=document.querySelector('.guide-bar a');
  if(course && back){
    if(back.getAttribute('href')==='proof.html'){
      back.search='?course='+course.slug;
    }else{
      back.href='../index.html#course-'+course.slug;
      back.textContent='← '+course.code;
    }
    for(const link of document.querySelectorAll('main a[href]')){
      if(/^(?:\d{2}|proofs-[0-8M]|proof(?:-practice|-\d{2})?)\.html(?:#|$)/.test(link.getAttribute('href'))){
        link.search='?course='+course.slug;
      }
    }
  }
  // Only equations and tables wider than the reading column need a tab stop.
  const panels=document.querySelectorAll('.katex-display,.table-scroll');
  const setScrollable=()=>{
    for(const panel of panels){
      const wide=panel.scrollWidth>panel.clientWidth+1;
      panel.classList.toggle('can-scroll',wide);
      if(wide){
        panel.tabIndex=0;
        panel.setAttribute('role','group');
        panel.setAttribute('aria-label',panel.matches('.table-scroll')?'Scrollable table':'Scrollable equation');
      }else{
        panel.removeAttribute('tabindex');
        panel.removeAttribute('role');
        panel.removeAttribute('aria-label');
      }
    }
  };
  if(panels.length){
    document.fonts.ready.then(setScrollable);
    new ResizeObserver(setScrollable).observe(document.querySelector('main'));
  }
  if(!input)return;
  const catalog=document.getElementById('guide-catalog');
  const results=document.getElementById('guide-results');
  const clean=s=>s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.]+/g,' ').trim();
  const rows=Array.from(results.querySelectorAll('li'),li=>{
    const [id,title]=li.querySelector('a').children;
    return {li,id:clean(id.textContent),text:clean(id.textContent+' '+title.firstChild.textContent+' '+title.lastChild.textContent)};
  });
  function render(){
    const query=clean(input.value).replace(/\b(math|cs)(?=\d)/g,'$1 ');
    const code=query.match(/^(?:lesson |g)?0*(\d+)$/);
    const proof=query.match(/^(?:proof |p)([m0-8]\.\d+)$/);
    const words=query.split(' ');
    let count=0;
    for(const row of rows){
      const match=code ? row.id==='g'+code[1].padStart(2,'0') :
        proof ? row.id==='p'+proof[1] : words.every(word=>row.text.includes(word));
      row.li.hidden=!match;
      if(match)count++;
    }
    results.querySelector('[role=status]').textContent=count ? count+(count===1?' result':' results') :
      'No matches. Try a topic, a lesson number such as G07, or a proof such as P1.2.';
    results.hidden=!query;
    catalog.hidden=!!query;
  }
  input.parentElement.hidden=false;
  input.addEventListener('input',render);
  input.addEventListener('keydown',e=>{
    if(e.isComposing)return;
    if(e.key==='Escape'){input.value='';render();}
    if(e.key==='Enter'&&!results.hidden){
      const matches=results.querySelectorAll('li:not([hidden]) a');
      if(matches.length===1)matches[0].click();
    }
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.target!==input){
      e.preventDefault();
      input.focus();
      input.select();
    }
  });
  addEventListener('pageshow',render);
  render();
})();
