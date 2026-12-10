(() => {
  const byId = id => document.getElementById(id);
  const canvas = byId('world');
  const root = byId('flight');
  const instruction = byId('instruction');
  const exercise = byId('exercise');
  const choices = byId('choices');
  const action = byId('action');
  const progress = byId('progress');
  const feedback = byId('feedback');
  const carried = byId('carried');
  let renderer;
  try {
    renderer = FlightScene.create(canvas);
  } catch (error) {
    console.error(error);
  }
  if (!renderer) {
    instruction.textContent = 'इस ब्राउज़र में 3D उड़ान का दृश्य नहीं खुल पाया।';
    root.querySelector('.touch-controls').hidden = true;
    return;
  }

  const assets = '../../HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Audio/';
  const boards = [
    {id:7, text:'बस अड्डा कहाँ है', wrong:'।', answer:'?', x:-13, z:-20},
    {id:8, text:'शहर में बहुत ऊँची इमारतें हैं', wrong:'?', answer:'।', x:12, z:-34}
  ];
  for (const board of boards) {
    board.element = document.createElement('div');
    board.element.className = 'world-board';
    board.element.textContent = board.text + ' ' + board.wrong;
    byId('boards').append(board.element);
  }

  const craft = {x:0,y:6,z:16,heading:Math.PI,roll:0,vx:0,vz:0,vy:0};
  const camera = {yaw:0,pitch:.36, distance:13,eye:null,look:null};
  const keys = new Set();
  const pointers = new Map();
  const motionKeys = new Set(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD','KeyR','KeyF','KeyQ','KeyE']);
  const optionButtons = [...choices.querySelectorAll('button')];
  let drag = null;
  let active = null;
  let phase = 'flight';
  let selected = '';
  let dwell = 0;
  let previousCandidate = null;
  let postponed = null;
  let returnAt = 0;
  let liftedAt = 0;
  let audio = null;
  const clamp = (value, min, max) => Math.max(min, Math.min(max,value));
  const toward = (value,target,rate,dt) => value+(target-value)*(1-Math.exp(-rate*dt));
  const near = board => Math.hypot(craft.x-board.x,craft.z-board.z) < 6.8 && craft.y < 8.8;
  const keyActive = (...codes) => codes.some(code => keys.has(code) || [...pointers.values()].includes(code));
  const axis = (positive,negative) => Number(positive)-Number(negative);

  function setInstruction(message) {
    if (instruction.textContent !== message) instruction.textContent = message;
  }

  function say(id) {
    if (audio) audio.pause();
    audio = new Audio(assets + id + '.ogg');
    audio.play().catch(() => {});
  }

  function showQuestion(board) {
    active = board;
    phase = 'lift';
    selected = '';
    keys.clear();
    pointers.clear();
    craft.vx = craft.vz = craft.vy = 0;
    byId('words').textContent = board.text;
    exercise.hidden = false;
    root.dataset.answering = '';
    showPhase();
    action.focus({preventScroll:true});
  }

  function showPhase(message) {
    byId('mark').textContent = phase === 'lift' ? active.wrong : '＿';
    choices.hidden = phase === 'lift';
    optionButtons.forEach(button => {
      const chosen = button.dataset.mark === selected;
      button.classList.toggle('selected',chosen);
      button.setAttribute('aria-pressed',String(chosen));
    });
    action.hidden = phase === 'choose';
    action.textContent = phase === 'lift' ? 'उठाइए ↑' : 'गिराइए ↓';
    setInstruction(message || ({lift:'गलत चिह्न उठाइए।',choose:'सही चिह्न चुनिए।',drop:'चिह्न गिराइए।'})[phase]);
  }

  function leaveQuestion() {
    postponed = active;
    active = null;
    phase = 'flight';
    selected = '';
    dwell = 0;
    exercise.hidden = true;
    delete root.dataset.answering;
    setInstruction('शहर में उड़िए और वाक्य खोजिए।');
  }

  function finishQuestion() {
    active.done = true;
    active.element.classList.add('done');
    active.element.textContent = '✓ ' + active.text + active.answer;
    say('vo_gm_full'+active.id);
    const total = boards.filter(board => board.done).length;
    progress.value = total + ' / ' + boards.length;
    leaveQuestion();
    feedback.hidden = false;
    feedback.textContent = total === boards.length ? 'शाबाश! दोनों वाक्य सही हो गए।' : 'शाबाश! अब अगला वाक्य खोजिए।';
    returnAt = performance.now() + 3300;
  }

  action.addEventListener('click', () => {
    if (phase === 'lift') {
      liftedAt = performance.now();
      phase = 'choose';
      showPhase();
      optionButtons[0].focus();
    } else if (phase === 'drop') {
      if (selected === active.answer) {
        finishQuestion();
      } else {
        selected = '';
        phase = 'choose';
        showPhase('फिर से चिह्न चुनिए।');
        optionButtons[0].focus();
      }
    }
  });
  optionButtons.forEach(button => button.addEventListener('click', () => {
    selected = button.dataset.mark;
    phase = 'drop';
    showPhase();
  }));
  byId('listen').addEventListener('click', () => {
    if (active) say('vo_gm_read'+active.id);
  });
  byId('leave').addEventListener('click',leaveQuestion);

  window.addEventListener('keydown', event => {
    if (event.code === 'Escape' && active) leaveQuestion();
    if (active || event.altKey || event.metaKey || event.ctrlKey) return;
    if (motionKeys.has(event.code)) {
      keys.add(event.code);
      event.preventDefault();
    }
  });
  window.addEventListener('keyup',event => keys.delete(event.code));
  window.addEventListener('blur', () => { keys.clear(); pointers.clear(); drag = null; });
  for (const button of root.querySelectorAll('[data-hold]')) {
    button.addEventListener('pointerdown', event => {
      if (active) return;
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId,button.dataset.hold);
    });
    for (const event of ['pointerup','pointercancel','lostpointercapture']) {
      button.addEventListener(event, e => pointers.delete(e.pointerId));
    }
    button.addEventListener('keydown', event => {
      if (!active && ['Space','Enter'].includes(event.code)) keys.add(button.dataset.hold);
    });
    button.addEventListener('keyup', () => keys.delete(button.dataset.hold));
  }

  canvas.addEventListener('pointerdown', event => {
    if (active || drag || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    drag = {id:event.pointerId,x:event.clientX,y:event.clientY};
  });
  canvas.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId || active) return;
    camera.yaw -= (event.clientX-drag.x)*.0085;
    camera.pitch = clamp(camera.pitch+(event.clientY-drag.y)*.004,.13,.88);
    drag.x = event.clientX;
    drag.y = event.clientY;
  });
  for (const event of ['pointerup','pointercancel','lostpointercapture']) {
    canvas.addEventListener(event, e => { if (drag?.id === e.pointerId) drag = null; });
  }

  function overlaps(x,y,z) {
    return FlightScene.buildings.some(building =>
      Math.abs(x-building.x)<building.w/2+1.5 && Math.abs(z-building.z)<building.d/2+1.5 &&
      y<building.h+2.25);
  }

  function fly(dt) {
    const forward = axis(keyActive('ArrowUp','KeyW'),keyActive('ArrowDown','KeyS'));
    const sideways = axis(keyActive('ArrowRight','KeyD'),keyActive('ArrowLeft','KeyA'));
    const altitude = axis(keyActive('KeyR'),keyActive('KeyF'));
    camera.yaw += axis(keyActive('KeyE'),keyActive('KeyQ'))*1.48*dt;
    const speed = 11.3 / Math.max(1,Math.hypot(forward,sideways));
    const sin = Math.sin(camera.yaw), cos = Math.cos(camera.yaw);
    craft.vx = toward(craft.vx,(sideways*cos-forward*sin)*speed,5,dt);
    craft.vz = toward(craft.vz,(-sideways*sin-forward*cos)*speed,5,dt);
    craft.vy = toward(craft.vy,altitude*6.6,5,dt);
    const x = clamp(craft.x+craft.vx*dt,-60,60);
    const y = clamp(craft.y+craft.vy*dt,3.3,31);
    const z = clamp(craft.z+craft.vz*dt,-72,46);
    if (!overlaps(craft.x,y,craft.z)) craft.y = y;
    if (!overlaps(x,craft.y,craft.z)) craft.x = x;
    if (!overlaps(craft.x,craft.y,z)) craft.z = z;
    if (forward || sideways) {
      const heading = Math.atan2(craft.vx,craft.vz);
      const turn = Math.atan2(Math.sin(heading-craft.heading),Math.cos(heading-craft.heading));
      craft.heading += turn*(1-Math.exp(-4.8*dt));
    }
    craft.roll = toward(craft.roll,sideways*.18,5,dt);
  }

  function moveCamera(dt) {
    const distance = toward(camera.distance,active ? 9.8 : 14,3.2,dt);
    camera.distance = distance;
    const flat = Math.cos(camera.pitch)*distance;
    const sin = Math.sin(camera.yaw), cos = Math.cos(camera.yaw);
    const anchor = [craft.x,craft.y+.65,craft.z];
    const farEye = [craft.x+flat*sin,craft.y+Math.sin(camera.pitch)*distance+1.25,craft.z+flat*cos];
    const nearestWall = Math.min(1,...FlightScene.buildings.map(building => intersection(anchor,farEye,building,.6)));
    const cameraTravel = nearestWall < 1 ? Math.max(.1,nearestWall-.025) : 1;
    const desiredEye = anchor.map((value,i) => value+(farEye[i]-value)*cameraTravel);
    const desiredLook = active
      ? [craft.x+(active.x-craft.x)*.32,craft.y-.72,craft.z+(active.z-craft.z)*.32]
      : [craft.x-sin*4.5,craft.y-1.55,craft.z-cos*4.5];
    camera.eye = camera.eye?.map((value,i) => toward(value,desiredEye[i],6.5,dt)) || desiredEye;
    camera.look = camera.look?.map((value,i) => toward(value,desiredLook[i],7.5,dt)) || desiredLook;
  }

  function intersection(origin, point, building, margin = 0) {
    let low = 0, high = 1;
    const limits = [
      [building.x-building.w*.5-margin,building.x+building.w*.5+margin],
      [0,building.h+margin],
      [building.z-building.d*.5-margin,building.z+building.d*.5+margin]
    ];
    for (let i = 0; i < 3; i++) {
      const travel = point[i]-origin[i], [min,max] = limits[i];
      if (Math.abs(travel)<.00001) {
        if (origin[i]<min || origin[i]>max) return 1;
        continue;
      }
      const first = (min-origin[i])/travel, last = (max-origin[i])/travel;
      low = Math.max(low,Math.min(first,last));
      high = Math.min(high,Math.max(first,last));
      if (high<low) return 1;
    }
    return low;
  }

  function clearLine(board) {
    // A screen-space label disappears behind the same city blocks as the camera.
    const point = [board.x,3.2,board.z];
    return !FlightScene.buildings.some(building => intersection(camera.eye,point,building)<.98);
  }

  function showBoards() {
    for (const board of boards) {
      const point = renderer.project([board.x,3.2,board.z]);
      const visible = !active && point && point.depth<68 && point.x>.06 && point.x<.94 &&
        point.y>.12 && point.y<.89 && clearLine(board);
      board.element.hidden = !visible;
      if (!visible) continue;
      board.element.style.left = (point.x*100)+'%';
      board.element.style.top = (point.y*100)+'%';
      board.element.classList.toggle('near',!board.done && near(board));
    }
  }

  let before = performance.now();
  function frame(now) {
    const dt = Math.min(.05,(now-before)/1000);
    before = now;
    if (!active) {
      fly(dt);
      if (postponed && !near(postponed)) postponed = null;
      const candidate = boards.find(board => !board.done && board !== postponed && near(board));
      if (candidate && Math.hypot(craft.vx,craft.vz,craft.vy)<1.1) {
        dwell = previousCandidate === candidate ? dwell+dt : 0;
        if (dwell>.62) showQuestion(candidate);
      } else dwell = 0;
      previousCandidate = candidate;
      if (!active) {
        setInstruction(boards.every(board => board.done) ? 'दोनों वाक्य सही हो गए।'
          : candidate ? 'वाक्य के पास थोड़ी देर रुकिए।' : 'शहर में उड़िए और वाक्य खोजिए।');
      }
    }
    if (returnAt && now>returnAt) { feedback.hidden = true; returnAt = 0; }
    moveCamera(dt);
    renderer.render(camera.eye,camera.look,{...craft,y:craft.y+.08*Math.sin(now*.003)},now/1000);
    showBoards();
    const lifting = active && phase === 'choose' && now-liftedAt < 460;
    if (lifting || phase === 'drop') {
      const rise = lifting ? Math.max(0,1-(now-liftedAt)/460) : 0;
      const point = renderer.project([craft.x,craft.y-1.53-2.3*rise,craft.z]);
      if (point) {
        carried.textContent = lifting ? active.wrong : selected;
        carried.style.left = (point.x*100)+'%';
        carried.style.top = (point.y*100)+'%';
        carried.style.opacity = lifting ? String(Math.min(1,rise*3)) : '1';
      }
      carried.hidden = !point;
    } else carried.hidden = true;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
