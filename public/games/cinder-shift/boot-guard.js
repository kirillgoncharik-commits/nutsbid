// Generated from the active locale catalogs by scripts/check-i18n.mjs --export.
(()=>{
const catalogs={"en":{"accessibility.ability":"Ground impulse","accessibility.crouch":"Crouch","accessibility.energy":"Battery charge","accessibility.fire":"Fire cutter","accessibility.game":"Game field. Controls are available in Settings.","accessibility.interact":"Interact","accessibility.jump":"Jump","accessibility.left":"Move left","accessibility.pause":"Pause the game","accessibility.progress":"Resource loading progress","accessibility.right":"Move right","accessibility.touch":"Touch controls","common.pause":"Pause","common.settings":"Settings","common.title":"Cinder Shift 64","errors.load":"Resources could not be loaded. Reload to try again.","errors.retry":"Reload","errors.title":"Restart required","hud.battery":"ENERGY","hud.cellCarried":"CELL","hud.critical":"LOW BATTERY","hud.impulse":"Impulse","loading.assets":"Loading resources · {percent}%","loading.initial":"Loading suit systems…","meta.description":"Cinder Shift 64 — a playable emergency shift on Caldera 7. Nuts Games.","mission.transition":"ROOM TRANSFER","settings.muteOff":"Sound: on","touch.ability":"IMPULSE","touch.context":"ACTION","touch.fire":"FIRE","touch.jump":"JUMP"},"ru":{"accessibility.ability":"Маневровый импульс","accessibility.crouch":"Присесть","accessibility.energy":"Заряд батареи","accessibility.fire":"Огонь из резака","accessibility.game":"Игровое поле. Управление доступно в настройках.","accessibility.interact":"Взаимодействовать","accessibility.jump":"Прыжок","accessibility.left":"Влево","accessibility.pause":"Пауза игры","accessibility.progress":"Прогресс загрузки ресурсов","accessibility.right":"Вправо","accessibility.touch":"Сенсорное управление","common.pause":"Пауза","common.settings":"Настройки","common.title":"Cinder Shift 64","errors.load":"Не удалось загрузить ресурсы. Обновите страницу, чтобы попробовать снова.","errors.retry":"Повторить загрузку","errors.title":"Нужен перезапуск","hud.battery":"ЭНЕРГИЯ","hud.cellCarried":"ЭНЕРГОЯЧЕЙКА","hud.critical":"НИЗКИЙ ЗАРЯД","hud.impulse":"Импульс","loading.assets":"Загрузка ресурсов · {percent}%","loading.initial":"Загрузка систем костюма…","meta.description":"Cinder Shift 64 — аварийная смена на Кальдере 7. Игровое превью Nuts Games.","mission.transition":"ПЕРЕХОД МЕЖДУ ОТСЕКАМИ","settings.muteOff":"Звук: вкл","touch.ability":"ИМПУЛЬС","touch.context":"ДЕЙСТВИЕ","touch.fire":"ОГОНЬ","touch.jump":"ПРЫЖОК"},"ar":{"accessibility.ability":"نبضة أرضية","accessibility.crouch":"انحنِ","accessibility.energy":"شحن البطارية","accessibility.fire":"أطلق القاطع","accessibility.game":"ساحة اللعب. يمكنك مراجعة أزرار التحكم من الإعدادات.","accessibility.interact":"تفاعل","accessibility.jump":"اقفز","accessibility.left":"تحرّك يساراً","accessibility.pause":"إيقاف اللعب مؤقتاً","accessibility.progress":"تقدم تحميل الموارد","accessibility.right":"تحرّك يميناً","accessibility.touch":"أزرار اللمس","common.pause":"إيقاف مؤقت","common.settings":"الإعدادات","common.title":"Cinder Shift 64","errors.load":"تعذّر تحميل الموارد. أعد تحميل الصفحة للمحاولة مجدداً.","errors.retry":"إعادة التحميل","errors.title":"يلزم إعادة التحميل","hud.battery":"البطارية","hud.cellCarried":"خلية الطاقة معك","hud.critical":"البطارية ضعيفة","hud.impulse":"نبضة","loading.assets":"جارٍ تحميل الموارد · {percent}٪","loading.initial":"جارٍ تحميل أنظمة البدلة…","meta.description":"خض وردية الطوارئ في منشأة كالديرا 7 في Cinder Shift 64 من Nuts Games.","mission.transition":"الانتقال إلى غرفة أخرى","settings.muteOff":"الصوت مفعّل","touch.ability":"نبضة","touch.context":"إجراء","touch.fire":"أطلق","touch.jump":"اقفز"}};
function chooseLanguage(){
  const normalise=value=>Object.keys(catalogs).find(id=>id.toLowerCase()===value?.toLowerCase())||Object.keys(catalogs).find(id=>id===value?.toLowerCase().split('-')[0]);
  try{const saved=normalise(localStorage.getItem('cinder-shift-language-v1'));if(saved)return saved;}catch{}
  return (navigator.languages??[navigator.language]).map(normalise).find(Boolean)||'en';
}
const locale=chooseLanguage();
const t=key=>catalogs[locale][key];
document.documentElement.lang=locale;
document.documentElement.dir=['ar','fa','he','ur'].includes(locale.split('-')[0])?'rtl':'ltr';
document.title=t('common.title')+' · Nuts Games';
document.querySelector('meta[name=description]')?.setAttribute('content',t('meta.description'));
document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.i18nAria)));
let recoveryShown=false;
function retry(code){
  if(recoveryShown||window.__CINDER__?.().state!==undefined)return;
  recoveryShown=true;
  window.dispatchEvent(new CustomEvent('cinder:boot-error',{detail:code}));
  const overlay=document.getElementById('overlay');overlay.replaceChildren();
  const panel=document.createElement('section');panel.className='panel';
  const title=document.createElement('h2');title.id='screen-title';title.textContent=t('errors.title');
  const body=document.createElement('p');body.textContent=t('errors.load');
  const button=document.createElement('button');button.className='primary';button.textContent=t('errors.retry');button.onclick=()=>location.reload();
  panel.append(title,body,button);overlay.append(panel);overlay.hidden=false;
}
setTimeout(()=>retry('bootstrap_timeout'),15000);
window.addEventListener('error',event=>{if(event.target instanceof HTMLScriptElement&&event.target.type==='module')retry('module_load_error');},true);
})();
