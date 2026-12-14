/** Session marker is set before playback, so refresh/interruption cannot replay it. */
export const INTRO_SESSION_KEY = "ruba:intro:seen";
export const INTRO_DURATION_MS = 2600;
/** First-party, dependency-free bootstrap. Runs before the page shell is parsed.
 * CSS draws the mark; native dialog supplies modality. No resource waits. */
export const introBootstrap = String.raw`(()=>{
 const root=document.documentElement,dialog=document.getElementById('brand-intro');
 if(!dialog)return;
 const preference=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');
 try{if(sessionStorage.getItem('ruba:intro:seen')){root.dataset.brandIntro='seen';return;}sessionStorage.setItem('ruba:intro:seen','1');}
 catch(_){root.dataset.brandIntro='unavailable';return;}
 if(!preference||preference.matches||typeof dialog.showModal!=='function'){root.dataset.brandIntro='reduced';return;}
 const skip=dialog.querySelector('button'),art=new Image();art.onload=()=>{dialog.dataset.artReady='true';};art.src='/brand/ruba-symbol.webp';let finished=false,revealed=false,watchdog,revealTimer,completeTimer;
 const reveal=()=>{if(revealed)return;revealed=true;performance.mark('ruba-intro-reveal');window.dispatchEvent(new Event('ruba:intro:reveal'));};
 const finish=(reason)=>{
  if(finished)return;finished=true;art.onload=null;clearTimeout(watchdog);clearTimeout(revealTimer);clearTimeout(completeTimer);
  dialog.removeEventListener('cancel',cancel);dialog.removeEventListener('keydown',keyboard);dialog.removeEventListener('close',closed);
  skip&&skip.removeEventListener('click',skipped);document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',interrupted);
  preference.removeEventListener&&preference.removeEventListener('change',changed);
  const hadFocus=dialog.contains(document.activeElement);if(dialog.open)dialog.close();
  root.dataset.brandIntro='complete';dialog.dataset.reason=reason;reveal();performance.mark('ruba-intro-complete');
  window.dispatchEvent(new CustomEvent('ruba:intro:complete',{detail:{reason}}));
  if(hadFocus&&reason!=='interrupted')document.getElementById('main')?.focus({preventScroll:true});
 };
 const skipped=()=>finish('skip'),cancel=e=>{e.preventDefault();finish('escape');},closed=()=>finish('closed');
 const keyboard=e=>{if(e.key==='Tab'){e.preventDefault();skip&&skip.focus();}};
 const visibility=()=>{if(document.hidden)finish('interrupted');},interrupted=()=>finish('interrupted'),changed=e=>{if(e.matches)finish('reduced');};
 // This guard is installed before opening, independently of React/GSAP hydration.
 watchdog=setTimeout(()=>finish('watchdog'),2800);
 try{
  root.dataset.brandIntro='active';dialog.dataset.playing='true';performance.mark('ruba-intro-start');
  skip&&skip.addEventListener('click',skipped);dialog.addEventListener('cancel',cancel);dialog.addEventListener('keydown',keyboard);dialog.addEventListener('close',closed);
  document.addEventListener('visibilitychange',visibility);window.addEventListener('pagehide',interrupted);preference.addEventListener&&preference.addEventListener('change',changed);
  dialog.showModal();revealTimer=setTimeout(reveal,2000);completeTimer=setTimeout(()=>finish('complete'),2600);
 }catch(_){finish('fallback');}
})();`;
