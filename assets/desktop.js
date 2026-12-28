// Desktop chrome belongs only to the home library. Reading pages use the same
// links, history and saved items without the window or the dock.
window.createNotesDesktop = function({shell,files,field,items,part,makeLink,icon,read,write}){
  const body=document.body;
  const menu=document.querySelector('.course-bar .rail');
  const toolbar=files.querySelector('.file-bar');
  const footer=document.querySelector('body > footer');
  const historyMenu=menu.querySelector('details');
  const title=makeLink('#subjects','Our scholarly quest','desktop-name');
  const time=part('time','desktop-clock');
  menu.prepend(title);
  menu.append(time);
  const day=new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric'});
  const hour=new Intl.DateTimeFormat(undefined,{hour:'numeric',minute:'2-digit'});
  function showTime(){
    const now=new Date();
    time.dateTime=now.toISOString();
    time.textContent=day.format(now)+'   '+hour.format(now);
  }
  showTime();
  setInterval(showTime,15000);

  const dock=part('nav','notes-dock');
  dock.setAttribute('aria-label','Study shortcuts');
  const shortcuts=[
    ['subjects','Subjects','#subjects'],
    ['paths','Research paths','#foundations'],
    ['starred','Starred','#starred'],
    ['lessons','Lessons','lectures/index.html#outline'],
    ['lab','Proof lab','lectures/proof-lab.html'],
    ['references','References','lectures/sources.html']
  ];
  for(const [name,label,url] of shortcuts){
    const a=makeLink(url,'');
    a.setAttribute('aria-label',label);
    a.dataset.app=name;
    a.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><use href="assets/dock.svg#'+name+'"/></svg>';
    a.append(part('span',null,label));
    dock.append(a);
  }
  body.append(dock);

  function button(label,css,svg){
    const b=part('button',css);
    b.type='button';
    b.title=label;
    b.setAttribute('aria-label',label);
    b.innerHTML=svg;
    return b;
  }
  const actions=part('div','window-buttons');
  const close=button('Close notes','close-notes',icon('close'));
  const minimize=button('Minimize notes','minimize-notes','<span></span>');
  const zoom=button('Maximize notes','zoom-notes','<span></span>');
  actions.append(close,minimize,zoom);
  toolbar.prepend(actions);
  function maximize(enabled){
    body.classList.toggle('notes-maximized',enabled);
    zoom.title=enabled?'Restore window size':'Maximize notes';
    zoom.setAttribute('aria-label',zoom.title);
  }
  zoom.onclick=()=>maximize(!body.classList.contains('notes-maximized'));
  matchMedia('(max-width:960px)').addEventListener('change',()=>maximize(false));

  // Closing starts at Subjects next time. Minimizing keeps the current
  // directory and filter intact. Neither action touches stored notes.
  const reopen=button('Open notes','reopen-notes',icon('folder'));
  const resumeLabel=part('span');
  reopen.append(resumeLabel);
  document.querySelector('#main-content').after(reopen);
  reopen.hidden=true;
  let oldY=0;
  function dismiss(minimized){
    oldY=scrollY;
    const label=minimized?'Resume '+document.title.split(' · ')[0]:'Open subjects';
    reopen.setAttribute('aria-label',label);
    reopen.title=label;
    resumeLabel.textContent=label;
    reopen.hidden=false;
    body.classList.add('notes-dismissed');
    body.classList.toggle('notes-minimized',minimized);
    if(!minimized)maximize(false);
    scrollTo(0,0);
    reopen.focus({preventScroll:true});
  }
  function bringBack(restore=false){
    if(reopen.hidden)return;
    const minimized=body.classList.contains('notes-minimized');
    body.classList.remove('notes-dismissed','notes-minimized');
    reopen.hidden=true;
    if(restore){
      if(minimized)scrollTo(0,oldY);
      else {
        const reset=()=>{
          if(field.value)files.querySelector('#clear-files').click();
          scrollTo(0,0);
        };
        if(!location.hash || location.hash==='#subjects')reset();
        else {
          // The library first restores the prior search for the destination.
          addEventListener('hashchange',reset,{once:true});
          location.hash='subjects';
        }
      }
      toolbar.querySelector('.tree-show:not([hidden]), #folder-up:not([hidden]), input').focus({preventScroll:true});
    }
  }
  close.onclick=()=>dismiss(false);
  minimize.onclick=()=>dismiss(true);
  reopen.onclick=()=>bringBack(true);
  for(const region of [menu,dock])region.addEventListener('click',event=>{
    const a=event.target.closest('a');
    if(!a || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
    if(a.dataset.app==='subjects' && !reopen.hidden){
      event.preventDefault();
      bringBack(true);
    }else if(a.origin===location.origin && a.hash)bringBack();
  });

  const shortcut=part('kbd','search-key','/');
  shortcut.setAttribute('aria-hidden','true');
  field.parentNode.append(shortcut);
  field.setAttribute('aria-keyshortcuts','/');
  document.addEventListener('keydown',e=>{
    if(shell.hidden || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey ||
       e.target.closest('input,textarea,select,[contenteditable],dialog[open]'))return;
    if(e.key==='/' && !e.repeat){
      e.preventDefault();
      historyMenu.open=false;
      bringBack(true);
      field.focus();
      field.select();
    }
    if(e.key==='Escape' && reopen.hidden && !historyMenu.open && body.classList.contains('notes-maximized'))maximize(false);
  });

  const details=button('Show subject questions','show-questions',
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.5"/></svg>');
  const pref='math199-show-questions';
  function showQuestions(show){
    shell.classList.toggle('questions-visible',show);
    details.setAttribute('aria-pressed',String(show));
    details.title=show?'Hide subject questions':'Show subject questions';
  }
  showQuestions(read('localStorage',pref)===true);
  details.onclick=()=>{
    const show=!shell.classList.contains('questions-visible');
    showQuestions(show);
    write('localStorage',pref,show);
    describe();
  };
  toolbar.querySelector('.file-modes').after(details);
  const status=part('div','window-status');
  const counter=part('span','folder-status');
  status.append(counter);
  files.append(status);
  let count='';
  function describe(target){
    const question=target?.closest('.folder-item')?.querySelector('.subject-question');
    counter.textContent=question && !details.hidden && !shell.classList.contains('questions-visible')?
      question.textContent:count;
  }
  for(const event of ['mouseover','focusin'])items.addEventListener(event,e=>describe(e.target));
  for(const event of ['mouseleave','focusout'])items.addEventListener(event,()=>describe());
  const plural=(n,label)=>n+' '+label+(n===1?'':'s');
  return {
    setVisible(enabled){
      bringBack();
      body.classList.toggle('notes-desktop',enabled);
      if(enabled)status.append(footer);
      else {
        maximize(false);
        dock.before(footer);
      }
    },
    update({folders,lessons,search,modelsPage,subjects,compact}){
      details.hidden=!subjects||compact||search;
      count=search?plural(folders+lessons,'result'):
        [folders&&plural(folders,'folder'),lessons&&plural(lessons,modelsPage?'model':'lesson')].filter(Boolean).join('  ·  ')||'0 items';
      describe();
      const selected=subjects || location.hash.startsWith('#subject-')?'subjects':
        location.hash==='#starred'?'starred':
        /^#(?:foundations|path-|topics)/.test(location.hash)?'paths':null;
      for(const a of dock.children)a.classList.toggle('current',a.dataset.app===selected);
    }
  };
};
