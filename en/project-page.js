"use strict";
(() => {
 const copy = document.querySelector('#copy-project');
 copy.hidden = false;
 copy.addEventListener('click', async () => {
  const url = document.querySelector('link[rel="canonical"]').href;
  try { await navigator.clipboard.writeText(url); document.querySelector('#share-status').textContent = "Link copied."; }
  catch { document.querySelector('#share-status').textContent = "Shareable link: " + url; }
 });
 const controls = document.querySelector('.walkthrough-controls');
 if (!controls) return;
 controls.hidden = false;
 const play = document.querySelector('#play-walkthrough');
 const pause = document.querySelector('#pause-walkthrough');
 const stop = document.querySelector('#stop-walkthrough');
 const scenes = [...document.querySelectorAll('.demo-scene')];
 const steps = [...document.querySelectorAll('[data-demo-step]')];
 const titles = [...document.querySelectorAll('.walkthrough-steps h3')];
 const status = document.querySelector('#walkthrough-status');
 const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelector('.demo-navigation').hidden = false;
 let timer = null, index = 0, remaining = 6000, started = 0;
 function show(i) {
  index = i;
  scenes.forEach((scene,n) => { scene.hidden = n !== i; });
  steps.forEach((step,n) => step.setAttribute('aria-pressed', String(n === i)));
  status.textContent = `Step ${i+1} of 3: ${titles[i].textContent}. Simulation with fictional data.`;
 }
 function halt() { clearTimeout(timer); timer = null; play.disabled = false; pause.hidden = true; }
 function schedule() {
  play.disabled = true; pause.hidden = false; stop.hidden = false; started = Date.now();
  timer = setTimeout(() => {
   timer = null; remaining = 6000;
   if (index === scenes.length-1) { halt(); play.textContent = "Replay walkthrough"; status.textContent = "Walkthrough complete. No real operation was performed."; }
   else { show(index+1); schedule(); }
  }, remaining);
 }
 play.addEventListener('click', () => {
  if (timer) return;
  if (play.textContent !== "Resume") { remaining = 6000; show(0); }
  play.textContent = "Playing…"; schedule();
 });
 function pausePlayback() {
  if (!timer) return;
  remaining = Math.max(1,remaining-(Date.now()-started)); halt(); play.textContent = "Resume";
  status.textContent = `Paused, step ${index+1} of 3. You can resume or choose another step.`;
 }
 pause.addEventListener('click', pausePlayback);
 stop.addEventListener('click', () => { halt(); remaining = 6000; show(0); play.textContent = "Start walkthrough"; stop.hidden = true; });
 steps.forEach((step,i) => step.addEventListener('click', () => { halt(); remaining=6000;show(i);play.textContent="Resume";stop.hidden=false; }));
 document.addEventListener('visibilitychange', () => { if (document.hidden) pausePlayback(); });
 window.addEventListener('pagehide', halt);
 reduced.addEventListener('change', () => { if (reduced.matches) pausePlayback(); });
 show(0);
 if (reduced.matches) status.textContent = "Reduced motion: use the three steps to explore at your own pace or start the walkthrough.";
})();
