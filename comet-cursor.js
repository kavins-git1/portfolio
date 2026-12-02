(() => {
  const root = document.documentElement;
  const svg = document.querySelector('.comet-pointer');
  const wake = svg.querySelector('.comet-wake');
  const core = svg.querySelector('.comet-core');
  const gradient = svg.querySelector('#comet-tail');
  const finePointer = matchMedia('(any-pointer:fine)');
  const lifetime = 410;
  const points = [];
  let frame = 0;
  const enabled = () => root.dataset.motion === 'on' && finePointer.matches && !document.hidden;
  const dist = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
  const xy = ({x,y}) => x.toFixed(1) + ' ' + y.toFixed(1);
  function clear() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    points.length = 0;
    wake.removeAttribute('d');
    svg.removeAttribute('data-active');
  }
  function edge(list, start) {
    let d = start + xy(list[0]);
    for (let i = 1; i < list.length - 1; i++) {
      const a = list[i], b = list[i + 1];
      d += ' Q' + xy(a) + ' ' + xy({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
    }
    return d + ' L' + xy(list[list.length - 1]);
  }
  function draw(now) {
    frame = 0;
    if (!enabled()) return clear();
    const head = points.at(-1);
    if (!head) return;
    while (points.length > 1 && now - points[0].t > lifetime) points.shift();
    core.setAttribute('cx', head.x);
    core.setAttribute('cy', head.y);
    svg.dataset.active = '';
    if (points.length < 2) {
      wake.removeAttribute('d');
      return;
    }
    const tail = points[0];
    const left = [], right = [];
    let traveled = 0;
    const lengths = points.map((point,i) => i === 0 ? 0 : (traveled += dist(points[i-1],point)));
    const age = Math.max(0, Math.min(1, 1 - (now - head.t) / lifetime));
    points.forEach((point, i) => {
      const prev = points[Math.max(i-1,0)], next = points[Math.min(i+1,points.length-1)];
      let dx = next.x-prev.x, dy = next.y-prev.y;
      if (Math.hypot(dx,dy)<.5) {dx=point.x-prev.x;dy=point.y-prev.y;}
      const length = Math.hypot(dx,dy) || 1;
      const radius = 4.1 * Math.pow(lengths[i] / (traveled || 1), 1.45);
      const ox = -dy/length*radius, oy = dx/length*radius;
      left.push({x:point.x+ox,y:point.y+oy});
      right.push({x:point.x-ox,y:point.y-oy});
    });
    gradient.setAttribute('x1',tail.x); gradient.setAttribute('y1',tail.y);
    gradient.setAttribute('x2',dist(head,tail)<4 ? head.x+80 : head.x); gradient.setAttribute('y2',head.y);
    wake.setAttribute('d',edge(left,'M')+edge(right.reverse(),' L')+' Z');
    wake.style.opacity = String(Math.pow(age,.85));
    frame = requestAnimationFrame(draw);
  }
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !enabled()) { if(points.length) clear(); return; }
    const next = {x:event.clientX,y:event.clientY,t:performance.now()};
    let last = points.at(-1);
    if (last && next.t - last.t > lifetime) { points.length = 0; last = null; }
    if (last) {
      const gap = dist(last,next);
      if (gap < 2) return;
      // Interpolate sparse mouse input but cap any one jump to a short tail.
      const pieces = Math.min(12, Math.ceil(gap/12));
      if (gap>210) points.length=0;
      for(let j=1;j<pieces;j++){
        const f=j/pieces;
        if((1-f)*gap > 180)continue;
        points.push({x:last.x+(next.x-last.x)*f,y:last.y+(next.y-last.y)*f,t:next.t});
      }
    }
    points.push(next);
    while(points.length>27)points.shift();
    if (!frame) frame = requestAnimationFrame(draw);
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave',clear);
  window.addEventListener('blur',clear);
  document.addEventListener('visibilitychange',() => {if(document.hidden)clear();});
  finePointer.addEventListener('change',clear);
  new MutationObserver(() => {if(!enabled())clear();}).observe(root,{attributes:true,attributeFilter:['data-motion']});
})();
