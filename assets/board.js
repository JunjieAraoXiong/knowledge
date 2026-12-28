// A local notebook. Store each gesture as a single edit, independent of screen resolution.
(() => {
  'use strict';
  const mobile = matchMedia('(max-width: 760px)');
  const drafts = new Map();
  const icons = {
    pen: 'M4 16 15 5l4 4L8 20l-5 1 1-5ZM13 7l4 4M15 5l2-2q1-1 2 0l2 2q1 1 0 2l-2 2',
    erase: 'M9 20 3 14q-1-1 0-2l9-9q1-1 2 0l7 7q1 1 0 2l-8 8H9ZM7 8l9 9M12 20h9',
    type: 'M5 7V4h14v3M12 4v16M8 20h8',
    undo: 'M9 5 3 11l6 6M4 11h10q7 0 7 8',
    redo: 'M15 5l6 6-6 6M20 11H10q-7 0-7 8',
    move: 'M8 6l-5 6 5 6M16 6l5 6-5 6M3 12h18',
    export: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    close: 'M5 5l14 14M5 19 19 5'
  };
  function button(action,label) {
    return `<button type="button" data-tool="${action}" aria-label="${label}" title="${label}">
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
      <path d="${icons[action]}"/></svg></button>`;
  }
  let active;
  window.openMathBoard = ({id = 'blank', title = '', layout} = {}) => {
    if (active?.id === id) return active.focus();
    const opener = document.activeElement;
    active?.close(false);
    const key = 'math199-board-v1-' + id;
    const dialog = document.createElement('dialog');
    dialog.id = 'math-board';
    dialog.setAttribute('aria-labelledby','mb-title');
    dialog.innerHTML = `
      <div class="mb-head">
        <div><small></small><strong id="mb-title"></strong></div>
        ${button('move','Switch sides')}
        ${button('export','Download PNG')}
        ${button('close','Close whiteboard')}
      </div>
      <div class="mb-tools" role="group" aria-label="Whiteboard tools">
        ${button('pen','Pen')}${button('erase','Eraser')}${button('type','Type text')}
        <span></span>${button('undo','Undo')}${button('redo','Redo')}
      </div>
      <div class="mb-paper">
        <canvas tabindex="0" aria-label="Drawing area. Draw with a pen, mouse or finger. Select Type text to use the keyboard."></canvas>
        <input hidden type="text" autocomplete="off" spellcheck="false" aria-label="Text to place on the page" placeholder="Type a line" maxlength="160">
      </div>
      <div class="mb-status" role="status"></div>`;
    const $ = selector => dialog.querySelector(selector);
    const tools = Object.fromEntries([...dialog.querySelectorAll('button')].map(b=>[b.dataset.tool,b]));
    $('small').textContent = id === 'blank' ? 'Whiteboard' : 'Whiteboard · Lesson ' + id;
    $('#mb-title').textContent = title || 'Scratch paper';
    $('#mb-title').title = $('#mb-title').textContent;
    const paper = $('.mb-paper'), canvas = $('canvas'), ctx = canvas.getContext('2d');
    const input = $('input'), status = $('.mb-status');
    const redo = [];
    let edits = drafts.get(key) || [], failed = drafts.has(key), tool = 'pen', stroke, pointer, note;
    let width, height, zoom, saveTimer;
    if (!drafts.has(key)) {
      try {
        const stored = JSON.parse(localStorage.getItem(key) || '[]');
        if (Array.isArray(stored)) edits = stored;
      } catch { failed = true; }
    }
    function update() {
      tools.undo.disabled = !edits.length;
      tools.redo.disabled = !redo.length;
      status.textContent = failed ? 'Not saved locally. Download a copy to keep it.' :
        tool === 'type' ? 'Tap to place text. Enter adds a line.' :
        edits.length ? 'Saved in this browser' : 'Saves in this browser only';
    }

    // Work in CSS pixels. Fit earlier marks without stretching them on rotation or resize.
    function draw(edit) {
      if (edit.lines) {
        ctx.fillStyle = '#172e45';
        ctx.font = '18px Georgia, serif';
        edit.lines.forEach((line,i)=>ctx.fillText(line,edit.x,edit.y+18+24*i));
        return;
      }
      const p = edit.p;
      ctx.globalCompositeOperation = edit.erase ? 'destination-out' : 'source-over';
      ctx.strokeStyle = ctx.fillStyle = '#172e45';
      ctx.lineWidth = edit.erase ? 23 : 2.4;
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.beginPath();
      if (p.length === 2) {
        ctx.arc(p[0],p[1],ctx.lineWidth/2,0,2*Math.PI);
        ctx.fill();
      } else {
        ctx.moveTo(p[0],p[1]);
        for (let i=2; i+3<p.length; i+=2) {
          ctx.quadraticCurveTo(p[i],p[i+1],(p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2);
        }
        ctx.lineTo(p[p.length-2],p[p.length-1]);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    function paint() {
      ctx.clearRect(0,0,width/zoom+1,height/zoom+1);
      edits.forEach(draw);
      if (stroke) draw(stroke);
    }
    function fit() {
      width = paper.clientWidth;
      height = paper.clientHeight;
      if (!width || !height) return;
      const dpr = Math.max(2, Math.min(devicePixelRatio,3));
      canvas.width = Math.round(width*dpr);
      canvas.height = Math.round(height*dpr);
      zoom = edits.reduce((z,e)=>Math.min(z,width/e.w,height/e.h),1);
      ctx.setTransform(canvas.width/width*zoom,0,0,canvas.height/height*zoom,0,0);
      paint();
      if (note) placeInput();
    }

    function save() {
      clearTimeout(saveTimer);
      const items = edits.slice();
      const draft = note && textEdit();
      if (draft) items.push(draft);
      if (stroke) items.push(stroke);
      try {
        if (items.length) localStorage.setItem(key,JSON.stringify(items));
        else localStorage.removeItem(key);
        drafts.delete(key);
        failed = false;
      } catch {
        drafts.set(key,items);
        failed = true;
      }
      update();
    }
    function commit(edit) {
      edits.push(edit);
      redo.length = 0;
      save();
    }
    function textEdit() {
      const text = input.value.trim();
      if (!text) return;
      ctx.font = '18px Georgia, serif';
      const lines = [''];
      const maxWidth = width/zoom-note.x-8;
      for (const ch of text) {
        const i = lines.length-1;
        if (ctx.measureText(lines[i]+ch).width > maxWidth) lines.push(ch);
        else lines[i] += ch;
      }
      const y = Math.max(0,Math.min(note.y,height/zoom-lines.length*24));
      return {lines,x:note.x,y,w:note.x+Math.max(...lines.map(t=>ctx.measureText(t).width))+6,h:y+24*lines.length};
    }
    function placeInput() {
      const left = Math.max(6,Math.min(note.x*zoom,width-144));
      input.style.left = left+'px';
      input.style.width = width-left-6+'px';
      input.style.top = Math.min(note.y*zoom,height-38)+'px';
    }
    function typeAt(x=14,y=edits.reduce((top,e)=>e.lines?Math.max(top,e.h):top,14)) {
      note = {x:Math.max(0,Math.min(x,(width-144)/zoom)),y:Math.min(y,(height-38)/zoom)};
      input.hidden = false;
      placeInput();
      input.focus({preventScroll:true});
    }
    function finishText() {
      if (!note) return;
      const edit = textEdit();
      note = null;
      input.hidden = true;
      input.value = '';
      if (edit) { commit(edit); fit(); }
      else save();
    }
    function select(name) {
      tool = name;
      paper.dataset.mode = name;
      for (const t of ['pen','erase','type']) tools[t].setAttribute('aria-pressed', t === name);
      update();
    }
    function point(e) {
      const r = canvas.getBoundingClientRect();
      return [Math.round((e.clientX-r.left)/zoom),Math.round((e.clientY-r.top)/zoom)];
    }
    function extend(e) {
      if (!stroke || pointer !== e.pointerId) return;
      const p = stroke.p, start = p.length-2;
      const samples = e.getCoalescedEvents?.();
      for (const sample of samples?.length ? samples : [e]) {
        const [x,y] = point(sample);
        if (p[p.length-2]===x && p[p.length-1]===y) continue;
        p.push(x,y);
        stroke.w = Math.min(width/zoom,Math.max(stroke.w,x+2));
        stroke.h = Math.min(height/zoom,Math.max(stroke.h,y+2));
      }
      // Paint only the new segment while the pointer moves. Smooth the complete path once.
      if (p.length>start+2) draw({erase:stroke.erase,p:p.slice(start)});
    }
    function finishStroke() {
      if (!stroke) return;
      const edit = stroke;
      stroke = null;
      pointer = null;
      commit(edit);
      paint();
    }
    canvas.onpointerdown = e => {
      if (stroke || !e.isPrimary || (e.button!==0 && e.button!==5)) return;
      e.preventDefault();
      finishText();
      const [x,y] = point(e);
      if (tool === 'type') return typeAt(x,y);
      canvas.focus({preventScroll:true});
      pointer = e.pointerId;
      canvas.setPointerCapture(pointer);
      stroke = {erase:tool==='erase'||e.button===5,p:[x,y],w:Math.min(width/zoom,x+2),h:Math.min(height/zoom,y+2)};
      draw(stroke);
    };
    canvas.onpointermove = extend;
    canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = e => {
      if (pointer !== e.pointerId) return;
      if (e.type==='pointerup') extend(e);
      finishStroke();
    };
    input.oninput = () => { clearTimeout(saveTimer); saveTimer = setTimeout(save,350); };
    input.onblur = finishText;
    input.onkeydown = e => {
      if (e.key!=='Enter' || e.isComposing) return;
      e.preventDefault();
      const last = note;
      finishText();
      const row = edits.at(-1);
      const nextY = last.y+24*(row?.lines?.length||1);
      if (nextY*zoom < height-38) typeAt(last.x,nextY);
      else canvas.focus();
    };
    function historyStep(back) {
      finishStroke(); finishText();
      const from = back ? edits : redo;
      if (!from.length) return;
      (back ? redo : edits).push(from.pop());
      fit(); save();
      if (!from.length || !dialog.contains(document.activeElement)) canvas.focus({preventScroll:true});
    }
    function download() {
      const image = document.createElement('canvas');
      image.width = canvas.width;
      image.height = canvas.height;
      const out = image.getContext('2d');
      out.fillStyle = 'white';
      out.fillRect(0,0,image.width,image.height);
      out.scale(image.width/width,image.height/height);
      out.fillStyle = '#c8d9d8';
      for (let x=11;x<width;x+=22) for (let y=11;y<height;y+=22) {
        out.beginPath(); out.arc(x,y,1,0,Math.PI*2); out.fill();
      }
      out.drawImage(canvas,0,0,width,height);
      image.toBlob(blob=>{
        if (!blob) {status.textContent='Could not prepare the PNG.';return;}
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'math199-whiteboard-'+id+'.png';
        link.click();
        setTimeout(()=>URL.revokeObjectURL(link.href),30000);
      });
    }
    dialog.onclick = event => {
      const action = event.target.closest('button')?.dataset.tool;
      if (!action) return;
      finishStroke(); finishText();
      if (action==='close') close();
      else if (action==='move') {
        dialog.classList.toggle('mb-right');
        placeBoard();
      }
      else if (action==='export') download();
      else if (action==='undo'||action==='redo') historyStep(action==='undo');
      else {
        select(action);
        if (action==='type') typeAt();
      }
    };
    function keydown(e) {
      if (e.isComposing || e.defaultPrevented) return;
      if (e.key==='Escape') {
        e.preventDefault(); e.stopPropagation();
        if (note) {finishText(); canvas.focus();} else close();
      } else if (dialog.contains(e.target) && e.target!==input) {
        if ((e.metaKey||e.ctrlKey) && ['z','y'].includes(e.key.toLowerCase())) {
          e.preventDefault();
          historyStep(e.key.toLowerCase()==='z' && !e.shiftKey);
        } else if (e.target===canvas && e.key==='Enter') {
          e.preventDefault(); select('type'); typeAt();
        }
      }
    }
    const size = new ResizeObserver(fit);
    function placeBoard() {
      layout?.(mobile.matches?null:dialog.classList.contains('mb-right')?'right':'left');
    }
    function show() {
      if (dialog.open) dialog.close();
      if (mobile.matches) dialog.showModal();
      else dialog.show();
      placeBoard();
      fit();
      tools.pen.focus({preventScroll:true});
    }
    function flush() { finishStroke(); finishText(); }
    function close(restore=true) {
      flush();
      clearTimeout(saveTimer);
      size.disconnect();
      mobile.removeEventListener('change',show);
      window.removeEventListener('pagehide',flush);
      document.removeEventListener('keydown',keydown,true);
      dialog.close();
      dialog.remove();
      layout?.(null);
      active = null;
      if (restore && opener?.isConnected) opener.focus({preventScroll:true});
    }
    active = { id, close, focus:()=>tools.pen.focus({preventScroll:true}) };
    dialog.oncancel = e => {e.preventDefault();close();};
    document.body.append(dialog);
    select('pen');
    show();
    size.observe(paper);
    mobile.addEventListener('change',show);
    window.addEventListener('pagehide',flush);
    document.addEventListener('keydown',keydown,true);
  };
})();
