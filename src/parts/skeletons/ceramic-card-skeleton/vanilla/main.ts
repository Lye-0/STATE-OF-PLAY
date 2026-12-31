import {init} from './init';
const root=document.querySelector<HTMLElement>('[data-demo]');
if(!root)throw new Error('Missing demo root.');
const controller=init(root);

// Demo only. Applications pass their actual loading state to the controller.
const toggle=document.createElement('button');
toggle.type='button';
toggle.textContent='読み込み後を表示';
toggle.style.cssText='margin:0 0 16px;min-height:44px;padding:0 16px;border:1px solid #66736f;border-radius:8px;background:#222b2b;color:#edf5ee;cursor:pointer';
toggle.addEventListener('click',()=>{
  const loading=!controller.getState().loading;
  controller.update({loading});
  toggle.textContent=loading?'読み込み後を表示':'待機表示に戻す';
});
root.before(toggle);
window.addEventListener('pagehide',()=>{
  toggle.remove();
  controller.destroy();
},{once:true});
