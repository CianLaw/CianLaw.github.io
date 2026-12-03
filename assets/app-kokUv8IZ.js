import"./modulepreload-polyfill-P2Xu9kJm.js";import{a as e,c as t,d as n,i as r,l as i,n as a,o,s,t as c,u as l}from"./QualityManager-BeEAq0Yc.js";import{a as u,i as d,l as ee}from"./volume-BYeChR7P.js";import{c as f,o as p,s as m}from"./model-C807ob9G.js";import{n as h,t as g}from"./save-Bgftds0l.js";function te(){let e=new Map,t=(t,n)=>{let r=e.get(t);r&&(r.delete(n),r.size===0&&e.delete(t))};return{on(n,r){let i=e.get(n);return i||(i=new Set,e.set(n,i)),i.add(r),()=>t(n,r)},once(e,t){let n=this.on(e,e=>{n(),t(e)});return n},off:t,emit(t,n){let r=e.get(t);if(r)for(let e of[...r])try{e(n)}catch(e){console.error(`[EventBus] ${t}`,e)}},clear(){e.clear()}}}var _=()=>{try{if(typeof crypto<`u`&&`randomUUID`in crypto)return crypto.randomUUID()}catch{}return`land-${Date.now().toString(36)}-${Math.floor(Math.random()*1e9).toString(36)}`};function ne(){return _()}function re(){return _()}function v(e,t=`zh`){let n=1,r=new Set(e.map(e=>e.name)),i=t===`en`?`My City`:`我的城市`;for(;r.has(`${i} ${n}`);)n++;return`${i} ${n}`}function y(e){return 12+e.unlocks.extraLandSlots}function ie(e=a()){return{version:1,user:{id:ne(),name:`建筑师`,guest:!0,createdAt:Date.now()},lands:[],currentLandId:null,settings:{quality:c(e),soundOn:!0,haptics:!0},currency:{coins:120,gems:0},unlocks:{removeAds:!1,themes:[`paper`],extraLandSlots:0},membership:{plan:`free`,activatedAt:0,expiresAt:null}}}function b(e){if(!e||typeof e!=`object`)return{plan:`free`,activatedAt:0,expiresAt:null};let t=e,n=t.plan===`monthly`||t.plan===`lifetime`?t.plan:`free`;if(n===`free`)return{plan:`free`,activatedAt:0,expiresAt:null};let r=Number.isFinite(t.activatedAt)?t.activatedAt:Date.now();return{plan:n,activatedAt:r,expiresAt:n===`lifetime`?null:Number.isFinite(t.expiresAt)?t.expiresAt:r,...typeof t.token==`string`&&t.token?{token:t.token}:{}}}var ae=e=>typeof e==`string`&&l.includes(e);function oe(e){if(!e||typeof e!=`object`)return null;let t=e;if(!t.user||typeof t.user.id!=`string`||!Array.isArray(t.lands))return null;let n=c(),r=t.lands.filter(e=>!!e&&typeof e.id==`string`&&typeof e.name==`string`).map(e=>({id:e.id,name:e.name.slice(0,40)||`未命名土地`,template:e.template===`flat`?`flat`:`island`,seed:Number.isFinite(e.seed)?e.seed:1,createdAt:Number.isFinite(e.createdAt)?e.createdAt:Date.now(),updatedAt:Number.isFinite(e.updatedAt)?e.updatedAt:Date.now(),blocks:Number.isFinite(e.blocks)?Math.max(0,e.blocks):0,lastOpenedAt:Number.isFinite(e.lastOpenedAt)?e.lastOpenedAt:void 0})),i=typeof t.currentLandId==`string`&&r.some(e=>e.id===t.currentLandId)?t.currentLandId:null;return{version:1,user:{id:t.user.id,name:typeof t.user.name==`string`&&t.user.name.trim()?t.user.name.slice(0,24):`建筑师`,guest:t.user.guest!==!1,createdAt:Number.isFinite(t.user.createdAt)?t.user.createdAt:Date.now()},lands:r,currentLandId:i,settings:{quality:ae(t.settings?.quality)?t.settings.quality:n,soundOn:t.settings?.soundOn!==!1,haptics:t.settings?.haptics!==!1},currency:{coins:Number.isFinite(t.currency?.coins)?Math.max(0,t.currency.coins):120,gems:Number.isFinite(t.currency?.gems)?Math.max(0,t.currency.gems):0},unlocks:{removeAds:t.unlocks?.removeAds===!0,themes:Array.isArray(t.unlocks?.themes)?t.unlocks.themes.filter(e=>typeof e==`string`):[`paper`],extraLandSlots:Number.isFinite(t.unlocks?.extraLandSlots)?Math.max(0,t.unlocks.extraLandSlots):0},membership:b(t.membership)}}var se=class{bus;state;constructor(e,t){this.bus=e,this.state=t,e.on(`state:action`,e=>{e&&typeof e==`object`&&this.reduce(e)})}get(){return this.state}replace(e){this.state=e,this.bus.emit(`state:changed`,e)}reduce(e){let t=this.state;switch(e.type){case`user/set`:this.state={...t,user:e.user};break;case`land/add`:this.state={...t,lands:[...t.lands,e.land],currentLandId:e.land.id};break;case`land/update`:if(!t.lands.some(t=>t.id===e.id))return;this.state={...t,lands:t.lands.map(t=>t.id===e.id?{...t,...e.patch,id:t.id}:t)};break;case`land/remove`:{let n=t.lands.filter(t=>t.id!==e.id);this.state={...t,lands:n,currentLandId:t.currentLandId===e.id?null:t.currentLandId};break}case`current/set`:this.state={...t,currentLandId:e.id&&t.lands.some(t=>t.id===e.id)?e.id:null};break;case`settings/quality`:if(!i[e.tier])return;this.state={...t,settings:{...t.settings,quality:e.tier}};break;case`settings/sound`:this.state={...t,settings:{...t.settings,soundOn:e.on}};break;case`settings/haptics`:this.state={...t,settings:{...t.settings,haptics:e.on}};break;case`unlocks/grant`:e.key===`removeAds`&&(this.state={...t,unlocks:{...t.unlocks,removeAds:!0}});break;case`unlocks/theme`:t.unlocks.themes.includes(e.theme)||(this.state={...t,unlocks:{...t.unlocks,themes:[...t.unlocks.themes,e.theme]}});break;case`unlocks/landSlot`:this.state={...t,unlocks:{...t.unlocks,extraLandSlots:t.unlocks.extraLandSlots+Math.max(0,e.count)}};break;case`membership/set`:this.state={...t,membership:e.membership};break;case`currency/add`:this.state={...t,currency:{coins:Math.max(0,t.currency.coins+(e.coins??0)),gems:Math.max(0,t.currency.gems+(e.gems??0))}};break;default:return}this.bus.emit(`state:changed`,this.state)}};function ce(e,t=`zh`){try{return new Intl.DateTimeFormat(t===`en`?`en`:`zh-CN`,{month:`short`,day:`numeric`}).format(new Date(e))}catch{return new Date(e).toLocaleDateString()}}function x(){try{return window.localStorage}catch{return null}}var le=class{loadState(){let e=x()?.getItem(n.state);if(!e)return null;try{return oe(JSON.parse(e))}catch{return null}}saveState(e){try{return x()?.setItem(n.state,JSON.stringify(e)),!0}catch(e){return console.warn(`[Persistence] state could not be written`,e),!1}}loadLand(e){try{return x()?.getItem(`${n.land}${e}`)??null}catch{return null}}saveLand(e,t){try{return x()?.setItem(`${n.land}${e}`,t),!0}catch(e){return console.warn(`[Persistence] land could not be written`,e),!1}}deleteLand(e){try{x()?.removeItem(`${n.land}${e}`)}catch{}}async syncToCloud(e,t){return{ok:!1,reason:`not_configured`}}},S={ui:`audio/sfx-ui.mp3`,page:`audio/sfx-page.mp3`},C={ui:.26,page:.3},ue=class{context=null;buffers=new Map;raws=new Map;loading=null;disposed=!1;fallback={ui:new Audio(`./${S.ui}`),page:new Audio(`./${S.page}`)};onPointer=e=>{let t=e.target;t instanceof Element&&t.closest(`button`)&&this.play()};constructor(){this.fallback.ui.preload=`auto`,this.fallback.ui.volume=C.ui,this.fallback.page.preload=`auto`,this.fallback.page.volume=C.page;try{this.fallback.ui.load(),this.fallback.page.load()}catch{}this.makeContext(),this.load(),this.context&&this.decode(),document.addEventListener(`pointerdown`,this.onPointer,{capture:!0,passive:!0})}play(){this.playSound(`ui`)}page(){this.playSound(`page`)}makeContext(){if(!(this.context||this.disposed))try{let e=window.AudioContext??window.webkitAudioContext;typeof e==`function`&&(this.context=new e)}catch{this.context=null}}load(){return this.loading||=Promise.all(Object.entries(S).map(async([e,t])=>{try{let n=await fetch(`./${t}`,{cache:`force-cache`});if(!n.ok)return;this.raws.set(e,await n.arrayBuffer())}catch{}})).then(()=>void 0),this.loading}async decode(){let e=this.context;if(e){await this.load();for(let[t,n]of this.raws)if(!this.buffers.has(t))try{this.buffers.set(t,await e.decodeAudioData(n.slice(0)))}catch{}}}unlock(){if(this.disposed)return;this.makeContext();let e=this.context;if(e){try{e.state!==`running`&&e.resume()}catch{}this.load(),this.decode()}}playSound(e){if(this.disposed||!ee())return;this.unlock();let t=this.context;if(!t){this.playElement(e);return}let n=this.buffers.get(e);if(!n){this.playElement(e);return}let r=()=>{if(!this.disposed&&this.context)try{let t=this.context.createBufferSource();t.buffer=n;let r=this.context.createGain();r.gain.value=C[e],t.connect(r).connect(this.context.destination),t.start(this.context.currentTime+.001),t.addEventListener(`ended`,()=>{t.disconnect(),r.disconnect()})}catch{}};t.state===`running`?r():t.resume().then(r).catch(()=>this.playElement(e))}playElement(e){try{let t=this.fallback[e];t.currentTime=0,t.play().catch(()=>void 0)}catch{}}dispose(){this.disposed=!0,document.removeEventListener(`pointerdown`,this.onPointer,{capture:!0}),this.fallback.ui.pause(),this.fallback.page.pause(),this.context?.close(),this.context=null,this.buffers.clear(),this.raws.clear()}},w=`little-city.lang`,T=null,E=e=>e===`zh`||e===`en`;function D(){if(T)return T;try{let e=new URLSearchParams(window.location.search).get(`lang`);if(E(e))return T=e,document.documentElement.lang=T===`zh`?`zh-Hans`:`en`,T}catch{}try{let e=window.localStorage.getItem(w);E(e)&&(T=e)}catch{}return T||=(navigator.languages?.[0]??navigator.language??``).toLowerCase().startsWith(`zh`)?`zh`:`en`,document.documentElement.lang=T===`zh`?`zh-Hans`:`en`,T}function O(){return T??D()}function de(e){T=e;try{window.localStorage.setItem(w,e)}catch{}document.documentElement.lang=e===`zh`?`zh-Hans`:`en`}function k(e,t){return O()===`zh`?e:t}var A=`#3a2f2a`,j=`#fff6e3`,M=`#ffd166`,N=`#ff9a8b`,P=`#ffb7c6`,F=`#a9dcff`,I=`#b8e6a6`,L=`#cbb8ff`,R=`#fffaf0`,z=`stroke="${A}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"`;function B(e,t,n,r=M){let i=n*.18;return`<path d="M${e} ${t-n} Q${e+i} ${t-i} ${e+n} ${t} Q${e+i} ${t+i} ${e} ${t+n} Q${e-i} ${t+i} ${e-n} ${t} Q${e-i} ${t-i} ${e} ${t-n} Z" fill="${r}" stroke="none"/>`}function V(e,t,n=1){let r=e=>(e*n).toFixed(1),i=n=>`<ellipse cx="${r(e+n)}" cy="${r(t)}" rx="${r(3.1)}" ry="${r(4.1)}" fill="${A}" stroke="none"/><circle cx="${r(e+n-.8)}" cy="${r(t-1.5)}" r="${r(1.15)}" fill="${R}" stroke="none"/>`;return`<g class="lc-cute-face">`+i(-5.3)+i(5.3)+`<path d="M${r(e-1.5)} ${r(t+3.7)} Q${r(e)} ${r(t+5.2)} ${r(e+1.5)} ${r(t+3.7)}" fill="none" stroke="${A}" stroke-width="${r(.9)}" stroke-linecap="round"/><ellipse cx="${r(e-9)}" cy="${r(t+3.4)}" rx="${r(2.7)}" ry="${r(1.3)}" fill="${P}" stroke="none" opacity=".85"/><ellipse cx="${r(e+9)}" cy="${r(t+3.4)}" rx="${r(2.7)}" ry="${r(1.3)}" fill="${P}" stroke="none" opacity=".85"/></g>`}function H(){return`<ellipse cx="24" cy="43.5" rx="16" ry="2.7" fill="${A}" opacity=".12"/><path d="M9 21 L9 13 Q9 10.5 12 10.5 L17 10.5 L20.5 5 L24 2.5 L27.5 5 L31 10.5 L36 10.5 Q39 10.5 39 13 L39 38 Q39 42 35 42 L13 42 Q9 42 9 38 Z" fill="${j}" ${z}/><path d="M6.5 20.5 L24 6 L41.5 20.5 L38.5 24 L24 11 L9.5 24 Z" fill="${N}" ${z}/><path d="M31 5 L31 15 L35.3 15 L35.3 7.8 Z" fill="${N}" ${z}/><rect x="20.5" y="30" width="7" height="12" rx="3.5" fill="${M}" ${z}/><circle cx="25.6" cy="36" r="1" fill="${A}" stroke="none"/>`+V(24,25.5,.92)+B(39,6.5,3.2)+B(7.5,27,2.1,P)}function fe(){return`<ellipse cx="24" cy="27" rx="21" ry="16" fill="${F}" ${z}/><path d="M6 27 Q8 14 18 13 Q25 8 34 12 Q43 16 42 26 Q41 36 31 38 Q22 43 13 36 Q4 33 6 27 Z" fill="#f3ddb0" ${z}/><path d="M10 26 Q11 17 19 16 Q25 12 33 16 Q39 19 38 26 Q37 32 30 34 Q22 38 15 32 Q9 30 10 26 Z" fill="${I}" ${z}/><path d="M18 22 Q18 16 24 15 Q30 16 30 22 Q30 28 24 28 Q18 28 18 22 Z" fill="${R}" opacity=".82"/>`+V(24,23,.82)+`<path d="M31 15 L31.5 8.2 M31.5 9 Q35 4.4 39 6 Q37.4 10.8 32 10.5" fill="none" stroke="${A}" stroke-width="2"/><circle cx="33" cy="8" r="3.2" fill="${I}" ${z} stroke-width="1.6"/>`+B(8,10,2.4,M)+B(40,33,2.2,P)}function pe(){return`<ellipse cx="24" cy="43.5" rx="17" ry="2.7" fill="${A}" opacity=".12"/><path d="M8 21 L8 39 Q8 42 11 42 L37 42 Q40 42 40 39 L40 21 Z" fill="${j}" ${z}/><path d="M5 19 L8.5 8 L39.5 8 L43 19 Q40 24 36 19.5 Q32 24 28 19.5 Q24 24 20 19.5 Q16 24 12 19.5 Q8 24 5 19 Z" fill="${N}" ${z}/><path d="M10 8 L14 8 L11.5 19 Q8.5 23 5 19 Z" fill="${R}" opacity=".55" stroke="none"/><path d="M20.5 8 L24.5 8 L24.5 19 Q20 23 16 19.5 Z" fill="${R}" opacity=".55" stroke="none"/><path d="M30.5 8 L34.5 8 L38 19.5 Q34 23 30 19.5 Z" fill="${R}" opacity=".55" stroke="none"/><path d="M15 29 L15 36 L20 36 L20 29 Z" fill="${F}" ${z} stroke-width="1.8"/><path d="M28 29 L34 29 L34 35 L28 35 Z" fill="${F}" ${z} stroke-width="1.8"/><path d="M15 29 L15 36 L20 36" fill="none" stroke="${R}" stroke-width="1.2" opacity=".8"/>`+V(24,23.5,.84)+`<circle cx="37" cy="29" r="6.2" fill="${M}" ${z}/><path d="M37 25.5 L37 32.2 M34.7 29.8 L37 32.2 L39.4 29.8" fill="none" stroke="${A}" stroke-width="1.7"/>`+B(8,7,2.7,R)}function U(){let e=``;for(let t=0;t<8;t++)e+=`<rect x="-2.8" y="-23" width="5.6" height="8.4" rx="2.8" fill="${F}" ${z} stroke-width="1.8" transform="rotate(${t*45})"/>`;return`<g transform="translate(24 24)">${e}</g><circle cx="24" cy="24" r="14" fill="${F}" ${z}/><circle cx="24" cy="24" r="10.3" fill="${j}" stroke="${R}" stroke-width="1.4" opacity=".78"/>`+V(24,24,.8)+B(40,8,2.5,P)}function me(){return`<rect x="8" y="11" width="32" height="24" rx="7" fill="${F}" ${z}/><rect x="12" y="15" width="24" height="16" rx="4" fill="${R}" ${z} stroke-width="1.7"/><path d="M17 21 Q19 19 21 21 M27 21 Q29 19 31 21" fill="none" stroke="${A}" stroke-width="1.8" stroke-linecap="round"/><path d="M20 27 Q24 29 28 27" fill="none" stroke="${A}" stroke-width="1.5" stroke-linecap="round"/><path d="M24 8 L28 5 L31 8 L31 11" fill="none" stroke="${A}" stroke-width="1.8"/><path d="M31 9 Q37 9 39 14 Q40 18 37 21 Q34 22 32 18 Q30 14 31 9 Z" fill="${N}" ${z} stroke-width="1.8"/><path d="M35 14 Q35 12 37 13 Q36 15 35 14 Z" fill="${R}" stroke="none"/><text x="32" y="7" font-size="4" fill="${A}" stroke="none">z</text><text x="36" y="5" font-size="3" fill="${A}" stroke="none">z</text>`}function he(){return`<path d="M9 26 Q6 12 20 8 Q35 4 41 17 Q46 28 34 31 Q28 32 29 37 Q30 43 23 42 Q13 40 9 26 Z" fill="${j}" ${z}/><path d="M33 31 Q39 32 37 36 Q35 40 31 38 Q28 36 31 34 Q33 32 33 31 Z" fill="${P}" ${z} stroke-width="1.7"/><circle cx="17" cy="19" r="3.5" fill="${N}" ${z} stroke-width="1.6"/><circle cx="26" cy="15" r="3.5" fill="${F}" ${z} stroke-width="1.6"/><circle cx="20" cy="30" r="3.5" fill="${I}" ${z} stroke-width="1.6"/><circle cx="31" cy="23" r="3.5" fill="${L}" ${z} stroke-width="1.6"/><path d="M36 8 Q38 3 40 2 L42 4 Q39 7 38 11 Z" fill="${M}" ${z} stroke-width="1.6"/>`+V(22,24,.65)+B(7,8,2.4,P)}function ge(){return`<ellipse cx="24" cy="39" rx="16" ry="3" fill="${A}" opacity=".12"/><path d="M8 28 Q7 19 15 16 Q21 9 31 13 Q41 15 40 26 Q39 34 31 36 L18 36 Q10 35 8 28 Z" fill="${I}" ${z}/><path d="M9 27 Q10 22 16 20 Q22 16 30 19 Q37 21 38 27 L33 31 Q22 34 12 31 Z" fill="${R}" opacity=".45"/><path d="M17 33 L24 38 L31 33 Q31 28 24 27 Q17 28 17 33 Z" fill="#f3ddb0" ${z} stroke-width="1.8"/><path d="M21 27 L21.5 19 M21.5 20 Q25 15 29 17 Q27.6 21 22 21" fill="none" stroke="${A}" stroke-width="1.8"/><circle cx="28" cy="18" r="3" fill="${N}" ${z} stroke-width="1.5"/>`+V(24,25,.72)+`<path d="M4 35 Q2 38 4 41 Q7 44 10 41 Q12 38 10 35 Z" fill="${R}" ${z} stroke-width="1.6"/><path d="M38 5 L38 2 M36 6 L33 4 M40 6 L43 4" stroke="${M}" stroke-width="1.8" fill="none"/>`+B(42,26,2.6,M)}function _e(){return`<rect x="6" y="10" width="36" height="25" rx="7" fill="${I}" ${z}/><rect x="10" y="14" width="28" height="17" rx="4" fill="${R}" ${z} stroke-width="1.7"/><path d="M20 18.5 L29 22.5 L20 26.5 Z" fill="${M}" ${z} stroke-width="1.6"/><path d="M15 8 Q17 4 21 3 M33 8 Q31 4 27 3" fill="none" stroke="${A}" stroke-width="1.7"/>`+B(41,8,3)+`<path d="M10 39 L38 39" stroke="${A}" stroke-width="2.2" stroke-linecap="round"/>`}function ve(){return`<path d="M10 19 L38 19 L41 42 Q41 44 38 44 L10 44 Q7 44 7 42 Z" fill="${M}" ${z}/><path d="M16 20 Q16 8 24 8 Q32 8 32 20" fill="none" stroke="${A}" stroke-width="2.2"/><path d="M24 25 L24 36 M20 32 L24 36 L28 32" fill="none" stroke="${A}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`+V(24,20.5,.66)+B(38,12,2.4,N)}function ye(){return`<path d="M10 40 Q10 34 24 34 Q38 34 38 40 Q38 44 24 44 Q10 44 10 40 Z" fill="#f3ddb0" ${z}/><path d="M24 34 L24 17" stroke="${A}" stroke-width="2.4"/><path d="M24 23 Q14 22 13 12 Q24 11 24 23 Z" fill="${I}" ${z}/><path d="M24 20 Q34 19 35 9 Q24 8 24 20 Z" fill="${I}" ${z}/>`+V(24,11.8,.55)+`<path d="M9 43 Q18 46 24 43 Q30 46 39 43" fill="none" stroke="${A}" stroke-width="1.6"/>`+B(9,14,2.2,M)}function be(){return`<ellipse cx="24" cy="43" rx="15" ry="2.4" fill="${A}" opacity=".12"/><rect x="6.5" y="11" width="35" height="25" rx="5.5" fill="${j}" ${z}/><path d="M10.5 16 L24 24.8 L37.5 16" fill="none" ${z}/><rect x="29.5" y="14.5" width="8" height="8" rx="1.8" fill="${P}" ${z} stroke-width="1.5"/><path d="M33.5 16.2 Q35.4 14.5 36.4 16.6 Q37 18.6 33.5 20.6 Q30 18.6 30.6 16.6 Q31.6 14.5 33.5 16.2 Z" fill="${N}" stroke="none"/><path d="M11 27.5 Q17 26 21.5 28.2 M11 31.5 Q15 30.4 18 31.8" fill="none" stroke="${A}" stroke-width="1.5" opacity=".55"/>`+B(8,8.5,2.6)+B(41,37,2.1,P)}function xe(){return`<path d="M34 24 L12 24 M21 15 L11 24 L21 33" fill="none" stroke="${A}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="37" cy="18" r="3" fill="${P}" ${z} stroke-width="1.5"/>`+B(38,33,2.2,M)}function Se(){return`<ellipse cx="24" cy="43" rx="16" ry="2.6" fill="${A}" opacity=".12"/><path d="M13 18 L15.5 40 Q15.8 43 19 43 L29 43 Q32.2 43 32.5 40 L35 18 Z" fill="${j}" ${z}/><path d="M12 18 Q24 14 36 18 L35 23 Q24 20 13 23 Z" fill="${N}" ${z}/><path d="M35.5 25 Q43 24 42 31 Q41 37 34 36" fill="none" ${z}/><path d="M19 31 Q24 26 29 31 Q26.5 37 24 38 Q21.5 37 19 31 Z" fill="${P}" ${z} stroke-width="1.8"/><path d="M24 15 Q21 11 24 7 M29 14 Q27 10 29 6" fill="none" stroke="${A}" stroke-width="1.7" stroke-linecap="round"/>`+V(24,26.5,.64)+B(9,9,2.4,M)+B(39,8,2,P)}var Ce={lobby:H,lands:fe,shop:pe,settings:U,removeAds:me,themes:he,land:ge,ad:_e,restore:ve,grow:ye,postcard:be,coffee:Se,back:xe};function W(e){return`<svg class="lc-cute-icon lc-cute-${e}" viewBox="0 0 48 48" aria-hidden="true" focusable="false" fill="none">`+Ce[e]()+`</svg>`}var G=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),K=[`去码头边种三棵树，让风有叶子可以翻。`,`在广场留一圈路灯，晚上会有小小的光。`,`给最高的塔旁边留一条窄巷。`,`在河边放一张长椅，什么也不做。`,`让两栋房子之间长出一小片花园。`,`给小城拍一张雪景，再拍一张晴天。`,`在码头尽头放一座灯塔，让远处有方向。`,`今天只种一棵树，然后绕着它走一圈。`],q=[`Plant three trees by the dock, so the wind has leaves to turn.`,`Leave a ring of lamps around the square; at night there will be small lights.`,`Keep a narrow lane beside the tallest tower.`,`Put a bench by the river and do nothing at all.`,`Let a small garden grow between two houses.`,`Take one photo of the town in snow, then one in sun.`,`Put a lighthouse at the end of the dock, so the distance has a direction.`,`Plant just one tree today, then walk a circle around it.`],J=(e,t,n)=>`
  <g transform="translate(${e} ${t})">
    <path d="M0 8 L0 22 L18 22 L18 8 L9 2 Z" fill="${n}" stroke="#3a2f2a" stroke-width="1.4"/>
    <path d="M-2 9 L9 1 L20 9" fill="none" stroke="#3a2f2a" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="7" y="14" width="5" height="8" fill="#f2ede3" stroke="#3a2f2a" stroke-width="1"/>
  </g>`;function Y(e,t=`land-thumb-art`){let n=`#a9cdec`,r=`#b8d48e`;return e===`flat`?`<svg class="${t}" viewBox="0 0 160 108" role="img" aria-label="${k(`平地土地缩略图`,`Flat plot thumbnail`)}">
      <rect width="160" height="108" rx="10" fill="${n}"/>
      <path d="M12 20 Q8 54 14 88 L146 88 Q152 54 148 20 Z" fill="#f7f1e3" stroke="#3a2f2a" stroke-width="2"/>
      <path d="M20 27 Q16 54 20 81 L140 81 Q144 54 140 27 Z" fill="${r}" stroke="#3a2f2a" stroke-width="1.6"/>
      <path d="M24 42 H136 M24 58 H136 M24 74 H136" stroke="#93ad70" stroke-width="1" opacity=".55"/>
      ${J(60,38,`#e58b6f`)}${J(92,50,`#8fbfe2`)}
      <circle cx="36" cy="68" r="6" fill="#8fbf8b" stroke="#3a2f2a" stroke-width="1.2"/>
      <circle cx="42" cy="71" r="4" fill="#8fbf8b" stroke="#3a2f2a" stroke-width="1.1"/>
    </svg>`:`<svg class="${t}" viewBox="0 0 160 108" role="img" aria-label="${k(`小岛土地缩略图`,`Island thumbnail`)}">
    <rect width="160" height="108" rx="10" fill="${n}"/>
    <path d="M18 36 Q26 16 54 18 Q74 8 98 20 Q128 16 140 38 Q152 60 138 78 Q132 96 104 94 Q82 102 60 92 Q30 96 22 74 Q10 56 18 36 Z" fill="#ead9a8" stroke="#3a2f2a" stroke-width="2"/>
    <path d="M26 40 Q34 24 56 26 Q74 16 96 27 Q122 23 132 41 Q143 60 130 74 Q124 88 102 86 Q82 93 62 84 Q38 88 30 70 Q20 55 26 40 Z" fill="${r}" stroke="#3a2f2a" stroke-width="1.6"/>
    <path d="M92 25 Q86 42 92 55 Q90 68 96 84" fill="none" stroke="#8fc3e9" stroke-width="5" opacity=".9"/>
    <path d="M92 25 Q86 42 92 55 Q90 68 96 84" fill="none" stroke="#3a2f2a" stroke-width="1" opacity=".35"/>
    ${J(42,39,`#e58b6f`)}${J(108,48,`#f0c36a`)}${J(72,61,`#8fbfe2`)}
    <circle cx="122" cy="35" r="6" fill="#6ea36f" stroke="#3a2f2a" stroke-width="1.2"/>
    <circle cx="130" cy="32" r="4" fill="#6ea36f" stroke="#3a2f2a" stroke-width="1.1"/>
  </svg>`}var we=class{bus;root;toastRoot;pauseRoot;state=null;draftTemplate=`island`;draftName=``;renameId=null;deleteId=null;screen=`main`;lastRendered=null;arrivalTimer=null;noteIndex=new Date().getDate()%8;postcardData=null;postcardName=``;constructor(e,t,n,r){this.bus=e,this.root=t,this.toastRoot=n,this.pauseRoot=r,this.bindTapFeedback()}get currentScreen(){return this.screen}render(e,t){let n=this.lastRendered!==t;switch(this.lastRendered=t,this.state=e,this.screen=t,this.root.classList.remove(`is-hidden`),this.root.classList.add(`lobby-shell`),t){case`lands`:this.renderLands();break;case`new`:this.renderNew();break;case`settings`:this.renderSettings();break;case`shop`:this.renderSponsor();break;default:this.renderMain()}n&&this.arrive()}hide(){this.root.classList.add(`is-hidden`),this.root.replaceChildren()}bindTapFeedback(){document.addEventListener(`pointerdown`,e=>{let t=e.target?.closest?.(`button`);t&&(t.classList.remove(`is-poked`),t.getBoundingClientRect(),t.classList.add(`is-poked`),this.buzz(4),window.setTimeout(()=>t.classList.remove(`is-poked`),360))},{capture:!0,passive:!0})}arrive(){let e=this.root.querySelector(`.lobby-page`);if(!e||(this.buzz(10),e.classList.remove(`is-entering`),e.getBoundingClientRect(),e.classList.add(`is-entering`),this.arrivalTimer!==null&&clearTimeout(this.arrivalTimer),this.arrivalTimer=setTimeout(()=>e.classList.remove(`is-entering`),620),window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches))return;let t=document.createElement(`div`);t.className=`page-arrival`,t.setAttribute(`aria-hidden`,`true`);let n=[`✦`,`❤`,`✧`,`★`,`✿`,`♪`,`✦`,`✧`];for(let e=0;e<9;e++){let r=document.createElement(`span`);r.textContent=n[e%n.length],r.style.setProperty(`--x`,`${12+(e*37+11)%76}%`),r.style.setProperty(`--y`,`${18+(e*29+9)%64}%`),r.style.setProperty(`--s`,`${9+e%4*2.5}px`),r.style.setProperty(`--d`,`${e%5*.035}s`),t.append(r)}this.root.append(t),window.setTimeout(()=>t.remove(),900)}toast(e,t=`info`){let n=document.createElement(`div`);n.className=`lobby-toast is-${t}`,n.textContent=e,this.toastRoot.append(n),requestAnimationFrame(()=>n.classList.add(`is-in`)),setTimeout(()=>{n.classList.remove(`is-in`),setTimeout(()=>n.remove(),260)},3200)}renderMain(){let t=this.state,n=t.lands.find(e=>e.id===t.currentLandId)??null,i=n??t.lands[0]??null,a=this.noteIndex%K.length,o=k(K[a],q[a]),c=p(),l=k(m(c),f(c)),u=document.documentElement.dataset.edition===`pc`?`<span class="edition-chip">${k(`电脑版`,`PC edition`)}</span>`:``,d=document.documentElement.dataset.edition===`pc`?``:`<a class="pc-entry" href="pc.html?lang=${O()}">${k(`电脑版`,`PC edition`)}</a>`;this.root.innerHTML=`
      <div class="lobby-page">
        <header class="lobby-top">
          <button class="brand" data-act="screen:main" aria-label="${r} ${k(`大厅`,`lobby`)}">
            <img src="./icon-192.png" alt="" width="46" height="46" />
            <span><span class="brand-line"><b>${r}</b>${u}</span><em>${k(e,`a tiny paper town`)}</em></span>
          </button>
          <div class="lobby-top-actions">
            ${d}
            <button class="round-btn" data-act="screen:settings" aria-label="${k(`设置`,`Settings`)}">${W(`settings`)}</button>
          </div>
        </header>

        <section class="hero">
          <div class="hero-art">
            <img src="./og.jpg" alt="${k(`手绘纸板小岛上的城镇`,`A town on a hand-drawn cardboard island`)}" />
            <span class="hero-stamp">${k(`纸板 · 手绘 · 会生长`,`Cardboard · hand-drawn · it grows`)}</span>
          </div>
          <div class="hero-copy">
            <p class="eyebrow">A LITTLE HAND-DRAWN CITY</p>
            <h1>${k(`把几块方块，<br/><span>养成一座小城。</span>`,`A few blocks,<br/><span>grown into a little city.</span>`)}</h1>
            <p class="lede">${k(`没有倒计时，也不会输。放下第一块，邻居会替它决定变成什么：礼拜堂、灯塔、市集，或者一条有路灯的小街。`,`No timer, and you cannot lose. Place the first block and the neighbours decide what it becomes: a chapel, a lighthouse, a market, or a little street with lamps.`)}</p>
            <button class="primary big" data-act="${n?`land:enter`:t.lands.length?`screen:lands`:`screen:new`}" ${n?`data-id="${n.id}"`:``}>
              ${n?k(`继续建造`,`Keep building`):k(`开始建造`,`Start building`)}
              <span aria-hidden="true">→</span>
            </button>
            ${i?`<button class="continue" data-act="land:enter" data-id="${i.id}">${k(`上次：`,`Last: `)}${G(i.name)} · ${i.blocks} ${k(`块`,`blocks`)} · ${k(s[i.template].name,s[i.template].nameEn)}</button>`:`<p class="continue">${k(`第一座城从一张空纸开始。`,`The first town starts on a blank sheet.`)}</p>`}
            <button class="daily-note" data-act="note:next" aria-label="${k(`换一条今日小纸条`,`Another note for today`)}">
              <span class="daily-note-tape" aria-hidden="true"></span>
              <span class="daily-note-kicker">${k(`今日小纸条`,`Today’s note`)}</span>
              <b>${o}</b>
              <span class="daily-note-swap" aria-hidden="true">${k(`换一条`,`another`)} ↻</span>
            </button>
          </div>
        </section>

        <section class="event-banner" aria-label="${k(`演武大会`,`The Trial`)}">
          <button class="event-card" data-act="event:open">
            <span class="event-stamp" aria-hidden="true">
              <svg viewBox="0 0 72 72"><path d="M8 12 L64 10 L66 58 L6 60 Z" fill="#e7d3aa" stroke="var(--ink)" stroke-width="2.2"/><circle cx="36" cy="34" r="18" fill="#a64f3d" stroke="var(--ink)" stroke-width="1.7"/><circle cx="36" cy="34" r="14" fill="none" stroke="#fff2db" stroke-width="1" stroke-dasharray="3 3"/><text x="36" y="42" text-anchor="middle" font-size="19" font-weight="800" fill="#fff2db">演</text><path d="M18 61 L54 61" stroke="var(--ink)" stroke-width="1.2" opacity=".55"/></svg>
            </span>
            <span class="event-copy">
              <span class="event-eyebrow">${k(`${c.title} · 独立赛事`,`${c.titleEn} · SEPARATE TRIAL`)}</span>
              <b>${k(`演武大会`,`The Trial`)}</b>
              <em>${k(`固定十波 · 三档难度 · 本机周榜`,`Ten fixed waves · three tiers · a local weekly board`)}</em>
              <span class="event-meta">${k(`${l} · 不继承主城资源`,`${l} · no town resources`)}</span>
            </span>
            <span class="event-arrow" aria-hidden="true">→</span>
          </button>
        </section>

        <div class="mode-row">
        <section class="defense-banner" aria-label="${k(`尸潮防线`,`The Siege`)}">
          <button class="defense-card" data-act="defense:open">
            <span class="defense-stamp" aria-hidden="true">
              <svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="31" fill="#d9b07a" stroke="var(--ink)" stroke-width="2.2"/><circle cx="36" cy="36" r="25" fill="none" stroke="var(--ink)" stroke-width="1" stroke-dasharray="3.5 4"/><path d="M21 40 Q36 15 51 40" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M23 47 L29 62 M36 48 L36 64 M49 47 L43 61" stroke="var(--ink)" stroke-width="1.8"/><circle cx="29" cy="38" r="2.2" fill="#a65c45"/><circle cx="43" cy="38" r="2.2" fill="#a65c45"/></svg>
            </span>
            <span class="defense-copy">
              <span class="defense-eyebrow">${k(`独立防守模式 · 不混进普通建造`,`SEPARATE DEFENCE MODE`)}</span>
              <b>${k(`尸潮防线`,`The Siege`)}</b>
              <em>${k(`三种夜晚 · 箭塔 / 城墙 / 兵营 / 马营`,`Three nights · tower / wall / barracks / stable`)}</em>
              <span class="mode-short">${k(`3 夜 · 4 类工事`,`3 nights · 4 works`)}</span>
            </span>
            <span class="defense-arrow" aria-hidden="true">→</span>
          </button>
        </section>

        <section class="legion-banner" aria-label="${k(`纸片军团`,`Paper Legion`)}">
          <button class="legion-entry" data-act="legion:open">
            <span class="legion-entry-stamp" aria-hidden="true">
              <svg viewBox="0 0 72 72"><rect x="7" y="9" width="58" height="54" rx="5" fill="#c7d8cf" stroke="var(--ink)" stroke-width="2.2"/><path d="M15 49 L22 27 L29 49 Z M30 49 L37 27 L44 49 Z" fill="#9dbb8d" stroke="var(--ink)" stroke-width="1.3"/><circle cx="22" cy="22" r="5" fill="#efd9ba" stroke="var(--ink)" stroke-width="1.1"/><circle cx="37" cy="22" r="5" fill="#efd9ba" stroke="var(--ink)" stroke-width="1.1"/><path d="M49 53 Q55 42 62 53 L61 60 L50 60 Z" fill="#c39a7e" stroke="var(--ink)" stroke-width="1.2"/><path d="M50 58 L43 55" stroke="#3a2f2a" stroke-width="1.2"/></svg>
            </span>
            <span class="legion-entry-copy">
              <span class="legion-entry-eyebrow">${k(`全新布阵模式 · 不混进普通建造`,`A NEW FORMATION MODE`)}</span>
              <b>${k(`纸片军团`,`Paper Legion`)}</b>
              <em>${k(`盾兵 / 弓手 / 骑兵 · 可缩放看清单个纸片人`,`Guards / archers / riders · zoom in on every paper figure`)}</em>
              <span class="mode-short">${k(`3×3 布阵 · 6 波`,`3×3 · 6 waves`)}</span>
            </span>
            <span class="legion-entry-arrow" aria-hidden="true">→</span>
          </button>
        </section>
        </div>

        <section class="quick-grid" aria-label="${k(`快捷入口`,`Quick links`)}">
          <button class="quick-card" data-act="screen:lands">
            <span class="quick-icon">${W(`lands`)}</span>
            <b>${k(`我的土地`,`My lands`)}</b>
            <em>${t.lands.length}/${y(t)} ${k(`块 · 独立存档`,`plots · saved separately`)}</em>
          </button>
          <button class="quick-card" data-act="screen:shop">
            <span class="quick-icon">${W(`coffee`)}</span>
            <b>${k(`赞助支持`,`Support`)}</b>
            <em>${k(`请作者喝杯咖啡 · 不换权益`,`Buy a coffee · no perks`)}</em>
          </button>
          <button class="quick-card" data-act="screen:settings">
            <span class="quick-icon">${W(`settings`)}</span>
            <b>${k(`设置`,`Settings`)}</b>
            <em>${k(`画质 · 声音 · 关于`,`Quality · sound · about`)}</em>
          </button>
        </section>



        <footer class="lobby-foot">
          <span>${k(`开源 · MIT`,`Open source · MIT`)}</span>
          <span>${k(`原作者 Derek Yao`,`Original by Derek Yao`)}</span>
          <button class="link-btn" data-act="license">${k(`版权声明`,`Copyright`)}</button>
        </footer>
      </div>
      ${this.nav(`main`)}
    `,this.wire()}renderLands(){let e=this.state,t=e.lands.map(e=>this.landCard(e)).join(``),n=e.lands.length>=y(e),r=k(`12 块土地位已满`,`All 12 land plots are in use`);this.root.innerHTML=`
      <div class="lobby-page">
        ${this.head(k(`我的土地`,`My lands`),`main`)}
        <p class="section-note">${k(`每块土地有自己的地形、方块和存档。进入后再退出，不会丢。`,`Each land has its own terrain, blocks and save. Leaving and coming back will not lose it.`)}</p>
        <div class="land-list">
          ${t||`<div class="empty-land">
            <div class="empty-art">${Y(`island`,`empty-art-svg`)}</div>
            <h2>${k(`还没有土地`,`No lands yet`)}</h2>
            <p>${k(`从一座小岛或一张平地开始。第一块方块放下后，小镇会自己长出来。`,`Start on an island or a flat plot. Once the first block is down, the town grows itself.`)}</p>
            <button class="primary" data-act="screen:new">${k(`+ 新建第一块土地`,`+ Create your first land`)}</button>
          </div>`}
        </div>
        ${t?`<div class="new-land-bar">
          <div>
            <b>${e.lands.length} / ${y(e)} ${k(`块土地`,`lands`)}</b>
            <span>${n?k(`删掉一块旧土地，就能再建一座`,`Delete one old land to make room`):k(`本地存档，不上传`,`Saved locally, never uploaded`)}</span>
          </div>
          <button class="primary ${n?`is-ghost`:``}" data-act="${n?`none`:`screen:new`}" ${n?`disabled`:``}>${n?r:k(`+ 新建土地`,`+ New land`)}</button>
        </div>`:``}
      </div>
      ${this.nav(`lands`)}
    `,this.wire(),this.wireLandActions()}landCard(e){let t=s[e.template];return`
      <article class="land-card" data-land="${e.id}">
        <div class="land-thumb">${Y(e.template)}</div>
        <div class="land-info">
          <h3>${G(e.name)}</h3>
          <p><span class="pill">${k(t.name,t.nameEn)}</span> ${e.blocks} ${k(`块`,`blocks`)} · ${k(`更新于`,`updated`)} ${ce(e.updatedAt,O())}</p>
          <div class="land-actions">
            <button class="mini primary" data-act="land:enter" data-id="${e.id}">${k(`进入`,`Open`)}</button>
            <button class="mini" data-act="land:rename" data-id="${e.id}">${k(`改名`,`Rename`)}</button>
            <button class="mini danger" data-act="land:delete" data-id="${e.id}">${k(`删除`,`Delete`)}</button>
          </div>
        </div>
      </article>`}renderNew(){let e=this.state;this.draftName===``&&(this.draftName=v(e.lands,O())),this.root.innerHTML=`
      <div class="lobby-page new-page">
        ${this.head(k(`新建土地`,`New land`),`lands`)}
        <p class="section-note">${k(`给这块土地起个名字，再选一张初始地形。地形只决定地面，建造规则完全一样。`,`Give this land a name and choose a starting terrain. Terrain only sets the ground; the building rules are identical.`)}</p>
        <label class="field">
          <span>${k(`土地名称`,`Land name`)}</span>
          <input id="land-name" maxlength="40" value="${G(this.draftName)}" placeholder="${k(`例如：海边的城`,`e.g. Seaside town`)}" autocomplete="off" />
        </label>
        <h2 class="subhead">${k(`初始地形`,`Starting terrain`)}</h2>
        <div class="template-row">
          ${Object.keys(s).map(e=>`
            <button class="template-card ${e===this.draftTemplate?`is-selected`:``}" data-act="template" data-template="${e}">
              <div class="template-art">${Y(e)}</div>
              <b>${k(s[e].name,s[e].nameEn)}</b>
              <em>${k(s[e].note,s[e].noteEn)}</em>
              <span class="tick" aria-hidden="true">✓</span>
            </button>`).join(``)}
        </div>
        <div class="new-actions">
          <button class="primary big" data-act="land:create">${k(`创建并进入`,`Create and enter`)}</button>
          <button class="link-btn" data-act="screen:lands">${k(`取消`,`Cancel`)}</button>
        </div>
        <p class="tiny-note">${k(`新土地从一张空纸开始；原版的放置与生长规则完全不变。`,`A new land starts on a blank sheet; the original placement and growth rules are unchanged.`)}</p>
      </div>
      ${this.nav(`lands`)}
    `,this.wire();let t=this.root.querySelector(`#land-name`);t?.addEventListener(`input`,()=>{this.draftName=t.value})}renderSettings(){let e=this.state,t=e.settings.quality;this.root.innerHTML=`
      <div class="lobby-page">
        ${this.head(k(`设置`,`Settings`),`main`)}
        <section class="panel">
          <div class="panel-head"><b>${k(`语言`,`Language`)}</b><span>${k(`简体中文 / English`,`Simplified Chinese / English`)}</span></div>
          <div class="language-row" role="group" aria-label="${k(`语言`,`Language`)}">
            <button class="lang-option ${O()===`zh`?`is-selected`:``}" data-act="settings:language" data-lang="zh">简体中文</button>
            <button class="lang-option ${O()===`en`?`is-selected`:``}" data-act="settings:language" data-lang="en">English</button>
          </div>
        </section>

        <section class="panel">
          <div class="panel-head"><b>${k(`画质`,`Quality`)}</b><span>${k(`切换立即生效，不用刷新`,`Changes apply immediately, no reload`)}</span></div>
          <div class="quality-row" role="group" aria-label="${k(`画质档位`,`Quality levels`)}">
            ${l.map(e=>`
              <button class="quality-option ${e===t?`is-selected`:``}" data-act="settings:quality" data-tier="${e}">
                <b>${k(i[e].name,i[e].nameEn)}</b>
                <em>${k(i[e].note,i[e].noteEn)}</em>
              </button>`).join(``)}
          </div>
          <p class="tiny-note">${k(`手机默认「中」；卡顿时切「流畅」会关闭纸面阴影并降到 1× 像素。桌面或高端机可切「高」。`,`Phones start on Medium; choosing Smooth turns paper shadows off and drops to 1× pixels. Desktop or high-end phones can use High.`)}</p>
        </section>

        <section class="panel">
          <div class="panel-head"><b>${k(`声音`,`Sound`)}</b><span>${k(`纸岛原声与触感音效`,`Paper-island music and tactile effects`)}</span></div>
          <label class="switch-row">
            <span>${k(`开启声音`,`Sound on`)}</span>
            <input type="checkbox" id="sound-toggle" ${e.settings.soundOn?`checked`:``} />
            <i aria-hidden="true"></i>
          </label>
        </section>

        <section class="panel">
          <div class="panel-head"><b>${k(`触感`,`Haptics`)}</b><span>${k(`轻震，不打扰`,`A small tap, never a buzz`)}</span></div>
          <label class="switch-row">
            <span>${k(`开启触感反馈`,`Haptic feedback`)}</span>
            <input type="checkbox" id="haptics-toggle" ${e.settings.haptics?`checked`:``} />
            <i aria-hidden="true"></i>
          </label>
        </section>

        <section class="panel">
          <div class="panel-head"><b>${k(`赞助支持`,`Support`)}</b><span>${k(`所有内容已免费开放`,`Everything is free`)}</span></div>
          <button class="list-btn" data-act="screen:shop"><span>${k(`请作者喝杯咖啡`,`Buy the maker a coffee`)}</span><em>${k(`自愿赞助 · 不换权益`,`Voluntary · no perks`)} ›</em></button>
        </section>

        <section class="panel">
          <div class="panel-head"><b>${k(`关于`,`About`)}</b><span>${r} v${o}</span></div>
          <p class="about-copy">${k(`原版`,`The original`)} <b>Little City</b> ${k(`由 Derek Yao 创作，MIT 协议开源。大厅、土地库、触控层和商业入口是独立改造；城镇生长规则保持原样。`,`is by Derek Yao, open source under MIT. The lobby, land library, touch layer and commercial seams are an independent addition; the town-growth rules are untouched.`)}</p>
          <button class="list-btn" data-act="license"><span>MIT ${k(`版权声明`,`Copyright notice`)}</span><em>${k(`查看全文`,`Read the full text`)} ›</em></button>
          <p class="tiny-note">${k(`源码：`,`Source: `)}github.com/yaoderek/littlecity.io</p>
        </section>

        <section class="panel danger-panel">
          <div class="panel-head"><b>${k(`本地数据`,`Local data`)}</b><span>${e.lands.length} ${k(`块土地`,`lands`)}</span></div>
          <p class="tiny-note">${k(`土地保存在这台设备的 localStorage 里。清除浏览器数据会一并删除；云存档接口已预留，但未接入。`,`Lands live in this device’s localStorage. Clearing browser data deletes them too; the cloud-save seam exists but is not connected.`)}</p>
        </section>
      </div>
      ${this.nav(`settings`)}
    `,this.wire(),this.root.querySelector(`#sound-toggle`)?.addEventListener(`change`,e=>{this.bus.emit(`settings:sound`,{on:e.target.checked})}),this.root.querySelector(`#haptics-toggle`)?.addEventListener(`change`,e=>{this.bus.emit(`settings:haptics`,{on:e.target.checked})})}renderSponsor(){this.root.innerHTML=`
      <div class="lobby-page member-page sponsor-page">
        ${this.head(k(`赞助支持`,`Support the maker`),`main`)}
        <section class="member-hero is-free sponsor-hero">
          <div class="member-hero-copy">
            <p class="eyebrow">A CUP OF COFFEE</p>
            <h2>${k(`请作者喝杯咖啡`,`Buy the maker a coffee`)}</h2>
            <p>${k(`所有 12 块土地位已经对所有人开放。赞助只是自愿支持，不换取土地、道具、会员或任何游戏优势；不赞助也能完整玩。`,`All 12 land plots are open to everyone. A tip is voluntary and does not unlock plots, items, membership or any advantage; the game is complete without it.`)}</p>
          </div>
          <span class="member-stamp free sponsor-stamp" aria-hidden="true">${W(`coffee`)}<span class="member-stamp-label">COFFEE</span></span>
        </section>

        <section class="panel member-pay-panel">
          <div class="panel-head"><b>${k(`微信赞赏码`,`WeChat tip jar`)}</b><span>${k(`自愿 · 小额 · 不换权益`,`Voluntary · small · no perks`)}</span></div>
          <div class="member-pay-grid">
            <div class="member-qr-box">
              <img class="member-qr" src="./membership/wechat-qr.png" alt="${k(`微信赞赏码`,`WeChat tip jar code`)}" width="1120" height="1010" />
              <span>${k(`扫码随意请一杯`,`Scan to tip any amount`)}</span>
            </div>
            <div class="member-order-box">
              <div class="member-amount"><strong>${k(`随意`,`Any amount`)}</strong><span>${k(`不设档位`,`No tiers`)}</span></div>
              <p class="member-order-hint">${k(`不需要备注，也不用把截图发给作者。这里没有订单、没有激活码、没有等待开通。`,`No note is needed, and there is no screenshot to send. There is no order, no activation code and nothing to wait for.`)}</p>
              <p class="member-pay-note">${k(`这不是购买，不会开通任何功能。你付不付，土地位和游戏内容都一样。`,`This is not a purchase and unlocks nothing. Paid or not, the plots and game content are the same.`)}</p>
            </div>
          </div>
          <ol class="member-steps">
            <li>${k(`扫码，金额随意；不设会员档位。`,`Scan and give any amount; there are no membership tiers.`)}</li>
            <li>${k(`不用备注，也不用发付款截图。`,`No note and no payment screenshot needed.`)}</li>
            <li>${k(`没有激活码，没有人工核对，也没有需要等待的东西。`,`No activation code, no manual check and nothing to wait for.`)}</li>
          </ol>
        </section>

        <section class="panel">
          <div class="panel-head"><b>${k(`现在全部免费`,`Everything is free now`)}</b><span>${k(`赞助不改变游戏`,`A tip changes nothing`)}</span></div>
          <div class="member-fact"><span>${k(`土地位`,`Land plots`)}</span><b>${k(`12 块，所有人`,`12, for everyone`)}</b></div>
          <div class="member-fact"><span>${k(`会员 / 激活码`,`Membership / codes`)}</span><b>${k(`已取消`,`Removed`)}</b></div>
          <div class="member-fact"><span>${k(`广告`,`Ads`)}</span><b>${k(`没有`,`None`)}</b></div>
          <p class="tiny-note">${k(`赞助是自愿支持，不构成购买，也不产生退款或服务义务。未成年人请在监护人同意下赞助；赞助收入请按所在地规定申报。`,`A tip is voluntary support, not a purchase, and creates no refund or service obligation. Minors need a guardian’s consent; declare tip income where required.`)}</p>
        </section>

        <p class="member-terms">${k(`请确认这是作者本人的收款码再扫码。不想赞助也完全没关系，小镇不会少一块土地。`,`Only scan after confirming this is the maker’s own code. Not tipping is completely fine; the town loses nothing.`)}</p>
      </div>
      ${this.nav(`shop`)}
    `,this.wire()}async copyText(e,t){try{await navigator.clipboard.writeText(e),this.toast(`${t}。`,`good`);return}catch{}let n=document.createElement(`textarea`);n.value=e,n.setAttribute(`readonly`,``),n.style.position=`fixed`,n.style.opacity=`0`,this.root.append(n),n.select();let r;try{r=document.execCommand(`copy`)}catch{r=!1}n.remove(),this.toast(r?`${t}。`:k(`复制失败，请手动选中复制。`,`Could not copy; select the text manually.`),r?`good`:`warn`)}showPause(e,t){this.state=e;let n=e.settings.quality;this.pauseRoot.innerHTML=`
      <div class="pause-veil"></div>
      <div class="pause-card">
        <p class="eyebrow">PAUSED</p>
        <h2>${G(t)}</h2>
        <p class="section-note">${k(`小镇已经暂停。画质调整会立即作用到后面的 3D 场景。`,`The town is paused. Quality changes apply to the 3D scene behind this card immediately.`)}</p>
        <div class="quality-row small" role="group" aria-label="${k(`暂停时画质`,`Quality while paused`)}">
          ${l.map(e=>`<button class="quality-option ${e===n?`is-selected`:``}" data-act="pause:quality" data-tier="${e}"><b>${k(i[e].name,i[e].nameEn)}</b></button>`).join(``)}
        </div>
        <label class="switch-row">
          <span>${k(`声音`,`Sound`)}</span>
          <input type="checkbox" id="pause-sound" ${e.settings.soundOn?`checked`:``} />
          <i aria-hidden="true"></i>
        </label>
        <div class="pause-actions">
          <button class="primary big" data-act="pause:resume">${k(`继续建造`,`Keep building`)}</button>
          <button class="link-btn" data-act="pause:exit">${k(`保存并返回大厅`,`Save and return to lobby`)}</button>
        </div>
        <p class="tiny-note">${k(`退出会强制保存一次，并释放本局的 Three.js 场景。`,`Leaving forces one save and disposes this session’s Three.js scene.`)}</p>
      </div>`,this.pauseRoot.classList.add(`is-open`),this.wirePause()}hidePause(){this.pauseRoot.classList.remove(`is-open`),this.pauseRoot.replaceChildren()}showPostcard(e,t){this.postcardData=e,this.postcardName=t;let n=new Intl.DateTimeFormat(O()===`zh`?`zh-CN`:`en-US`,{month:`long`,day:`numeric`}).format(new Date),r=O()===`zh`?`来自「${G(t)}」`:`From ${G(t)}`;this.pauseRoot.innerHTML=`
      <div class="postcard-veil"></div>
      <article class="postcard-card" role="dialog" aria-modal="true" aria-label="${k(`小镇明信片`,`A postcard from the town`)}">
        <span class="postcard-tape postcard-tape-a" aria-hidden="true"></span>
        <span class="postcard-tape postcard-tape-b" aria-hidden="true"></span>
        <p class="postcard-kicker">${k(`一张小城明信片`,`A LITTLE POSTCARD`)}</p>
        <div class="postcard-photo-wrap"><img class="postcard-photo" alt="${k(`小镇明信片`,`Postcard of the town`)}" /><span class="postcard-stamp" aria-hidden="true">♥</span></div>
        <div class="postcard-meta"><b>${r}</b><span>${n}</span></div>
        <p class="postcard-hint">${k(`长按图片也可以保存。`,`You can also press and hold the picture to save it.`)}</p>
        <div class="postcard-actions">
          <button class="mini primary" data-act="postcard:save">${k(`保存图片`,`Save image`)}</button>
          <button class="mini" data-act="postcard:share">${k(`分享`,`Share`)}</button>
          <button class="link-btn" data-act="postcard:close">${k(`关闭`,`Close`)}</button>
        </div>
      </article>`,this.pauseRoot.classList.add(`is-open`,`is-postcard`);let i=this.pauseRoot.querySelector(`.postcard-photo`);i&&(i.src=e),this.wirePostcard()}hidePostcard(){this.postcardData=null,this.postcardName=``,this.pauseRoot.classList.remove(`is-open`,`is-postcard`),this.pauseRoot.replaceChildren()}wirePostcard(){this.pauseRoot.querySelectorAll(`[data-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.act;t===`postcard:close`?this.bus.emit(`postcard:close`,{}):t===`postcard:save`?this.savePostcard():t===`postcard:share`&&this.sharePostcard()})}),this.pauseRoot.querySelector(`.postcard-veil`)?.addEventListener(`click`,()=>this.bus.emit(`postcard:close`,{}))}postcardBlob(e){try{let t=e.indexOf(`,`);if(t<0)return null;let n=e.slice(5,e.indexOf(`;`))||`image/jpeg`,r=atob(e.slice(t+1)),i=new Uint8Array(r.length);for(let e=0;e<r.length;e+=1)i[e]=r.charCodeAt(e);return new Blob([i],{type:n})}catch{return null}}async savePostcard(e=!1){if(this.postcardData)try{let t=this.postcardBlob(this.postcardData);if(!t)throw Error(`no postcard bytes`);let n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`little-city-postcard.jpg`,document.body.append(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),8e3),e||this.toast(k(`明信片已保存。`,`Postcard saved.`),`good`)}catch{e||this.toast(k(`保存失败了，长按图片试试。`,`Could not save. Try pressing and holding the picture.`),`warn`)}}async sharePostcard(){let e=this.postcardData;if(!e)return;let t=`Little City · ${this.postcardName||`a little town`}`;try{let n=this.postcardBlob(e);if(!n)throw Error(`no postcard bytes`);let r=new File([n],`little-city-postcard.jpg`,{type:`image/jpeg`}),i=navigator,a={files:[r],title:t};if(typeof navigator.share==`function`&&(!i.canShare||i.canShare(a))){await navigator.share(a);return}}catch(e){if(e?.name===`AbortError`)return}await this.savePostcard(!0),this.toast(k(`这个浏览器不支持直接分享，已经保存图片。`,`This browser cannot share directly, so the image was saved.`),`info`)}buzz(e=8){if(this.state?.settings.haptics)try{navigator.vibrate?.(e)}catch{}}openRename(e){this.renameId=e.id;let t=document.createElement(`div`);t.className=`modal-layer`,t.innerHTML=`
      <div class="modal-card">
        <h3>${k(`给土地改名`,`Rename this land`)}</h3>
        <label class="field"><span>${k(`名称`,`Name`)}</span><input id="rename-input" maxlength="40" value="${G(e.name)}" /></label>
        <div class="modal-actions"><button class="mini" data-act="modal:close">${k(`取消`,`Cancel`)}</button><button class="mini primary" data-act="rename:save">${k(`保存`,`Save`)}</button></div>
      </div>`,this.root.append(t);let n=t.querySelector(`#rename-input`);n?.focus(),n?.select(),t.addEventListener(`click`,e=>{e.target===t&&t.remove()}),t.querySelector(`[data-act="modal:close"]`)?.addEventListener(`click`,()=>t.remove()),t.querySelector(`[data-act="rename:save"]`)?.addEventListener(`click`,()=>{let e=n?.value.trim()??``;e&&this.renameId&&this.bus.emit(`land:rename`,{id:this.renameId,name:e}),t.remove()})}openDelete(e){this.deleteId=e.id;let t=document.createElement(`div`);t.className=`modal-layer`,t.innerHTML=`
      <div class="modal-card danger-card">
        <h3>${k(`删除「${G(e.name)}」？`,`Delete “${G(e.name)}”?`)}</h3>
        <p>${k(`这块土地的方块和存档会一起删除，无法撤销。`,`The blocks and save for this land will be deleted together. This cannot be undone.`)}</p>
        <div class="modal-actions"><button class="mini" data-act="modal:close">${k(`取消`,`Cancel`)}</button><button class="mini danger" data-act="delete:confirm">${k(`删除`,`Delete`)}</button></div>
      </div>`,this.root.append(t),t.querySelector(`[data-act="modal:close"]`)?.addEventListener(`click`,()=>t.remove()),t.querySelector(`[data-act="delete:confirm"]`)?.addEventListener(`click`,()=>{this.deleteId&&this.bus.emit(`land:delete`,{id:this.deleteId}),t.remove()})}showLicense(){let e=document.createElement(`div`);e.className=`modal-layer`,e.innerHTML=`
      <div class="modal-card license-card">
        <h3>MIT ${k(`版权声明`,`Copyright notice`)}</h3>
        <pre>${G(t)}</pre>
        <div class="modal-actions"><button class="mini primary" data-act="modal:close">${k(`知道了`,`Got it`)}</button></div>
      </div>`,this.root.append(e),e.querySelector(`[data-act="modal:close"]`)?.addEventListener(`click`,()=>e.remove()),e.addEventListener(`click`,t=>{t.target===e&&e.remove()})}wire(){this.root.querySelectorAll(`[data-act]`).forEach(e=>{e.addEventListener(`click`,()=>this.act(e))})}wireLandActions(){this.root.querySelectorAll(`[data-act="land:rename"]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=this.state?.lands.find(t=>t.id===e.dataset.id);t&&this.openRename(t)})}),this.root.querySelectorAll(`[data-act="land:delete"]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=this.state?.lands.find(t=>t.id===e.dataset.id);t&&this.openDelete(t)})})}act(e){let t=e.dataset.act??``,n=e.dataset.id;if(t.startsWith(`screen:`))this.bus.emit(`ui:screen`,{screen:t.slice(7)});else switch(t){case`defense:open`:this.bus.emit(`defense:open`,{});break;case`event:open`:this.bus.emit(`event:open`,{});break;case`legion:open`:this.bus.emit(`legion:open`,{});break;case`land:enter`:n&&this.bus.emit(`land:enter`,{id:n});break;case`land:create`:{let e=(this.root.querySelector(`#land-name`)?.value??``).trim();this.bus.emit(`land:create`,{name:e,template:this.draftTemplate});break}case`template`:this.draftTemplate=e.dataset.template??`island`,this.root.querySelectorAll(`.template-card`).forEach(t=>t.classList.toggle(`is-selected`,t===e));break;case`land:rename`:break;case`land:delete`:break;case`settings:quality`:e.dataset.tier&&this.bus.emit(`settings:quality`,{tier:e.dataset.tier});break;case`settings:language`:(e.dataset.lang===`zh`||e.dataset.lang===`en`)&&this.bus.emit(`settings:language`,{lang:e.dataset.lang});break;case`note:next`:{this.noteIndex=(this.noteIndex+1)%K.length;let t=k(K[this.noteIndex],q[this.noteIndex]),n=e.querySelector(`b`);n&&(n.textContent=t),e.classList.remove(`is-flipping`),e.offsetWidth,e.classList.add(`is-flipping`),window.setTimeout(()=>e.classList.remove(`is-flipping`),420),this.buzz(8);break}case`license`:this.showLicense()}}wirePause(){this.pauseRoot.querySelectorAll(`[data-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.act;t===`pause:resume`?this.bus.emit(`pause:resume`,{}):t===`pause:exit`?this.bus.emit(`pause:exit`,{}):t===`pause:quality`&&e.dataset.tier&&this.bus.emit(`pause:quality`,{tier:e.dataset.tier})})}),this.pauseRoot.querySelector(`#pause-sound`)?.addEventListener(`change`,e=>{this.bus.emit(`settings:sound`,{on:e.target.checked})})}head(e,t){return`<header class="lobby-top">
      <button class="round-btn" data-act="screen:${t}" aria-label="${k(`返回`,`Back`)}">${W(`back`)}</button>
      <h1 class="page-title">${e}</h1>
      <span class="head-spacer"></span>
    </header>`}nav(e){let t=[{screen:`main`,icon:`lobby`,label:k(`大厅`,`Lobby`)},{screen:`lands`,icon:`lands`,label:k(`土地`,`Lands`)},{screen:`shop`,icon:`coffee`,label:k(`赞助`,`Support`)},{screen:`settings`,icon:`settings`,label:k(`设置`,`Settings`)}];return`<nav class="lobby-nav" aria-label="${k(`主导航`,`Main navigation`)}">${t.map(t=>`<button class="nav-item ${t.screen===e?`is-active`:``}" data-act="screen:${t.screen}"><span class="nav-icon">${W(t.icon)}</span><b>${t.label}</b></button>`).join(``)}</nav>`}},Te=class{options;host;iframe;loading;back;snap;tools;captureNote;capturing=!1;postcardPending=null;postcardTimer=null;loaded=!1;ready=!1;disposed=!1;loadTimeout;onMessage;info={blocks:0,pixelRatio:0,drawCalls:0,level:-1,shadow:0};pendingSave=null;saveTimer=null;qualitySeq=0;constructor(e){this.options=e,this.host=document.createElement(`div`),this.host.className=`gameplay-shell`,this.iframe=document.createElement(`iframe`),this.iframe.className=`gameplay-frame`,this.iframe.title=`Little City gameplay`,this.iframe.allow=`autoplay; fullscreen; gamepad`,this.iframe.allowFullscreen=!0;let t=new URLSearchParams({shell:`1`,land:e.land.id,tier:e.quality,lang:O()}),n=document.documentElement.dataset.edition;(n===`pc`||n===`mobile`)&&t.set(`edition`,n),this.iframe.src=`./game.html?${t.toString()}`,this.loading=document.createElement(`div`),this.loading.className=`gameplay-loading`,this.loading.innerHTML=`
      <div class="gameplay-loading-card">
        <div class="gameplay-lighthouse" aria-hidden="true">
          <span class="beam"></span><span class="tower"></span><span class="base"></span>
        </div>
        <p class="gameplay-loading-title">${k(`正在铺开「${X(e.land.name)}」`,`Unfolding “${X(e.land.name)}”`)}</p>
        <p class="gameplay-loading-note">${k(`手绘线条是一根一根画出来的，第一次进来会慢几秒。`,`The hand-drawn lines are drawn one by one; the first visit takes a few seconds.`)}</p>
      </div>`,this.tools=document.createElement(`div`),this.tools.className=`gameplay-tools`,this.back=document.createElement(`button`),this.back.className=`gameplay-pause`,this.back.type=`button`,this.back.setAttribute(`aria-label`,k(`暂停并打开菜单`,`Pause and open menu`)),this.back.innerHTML=`<span aria-hidden="true">Ⅱ</span><em>${k(`暂停`,`Pause`)}</em>`,this.back.addEventListener(`click`,()=>{this.loaded?this.options.onPauseRequest():this.options.onExitRequest()}),this.snap=document.createElement(`button`),this.snap.className=`gameplay-snap`,this.snap.type=`button`,this.snap.setAttribute(`aria-label`,k(`拍一张明信片`,`Take a postcard`)),this.snap.innerHTML=`<span class="gameplay-snap-icon">${W(`postcard`)}</span><em>${k(`明信片`,`Postcard`)}</em>`,this.snap.addEventListener(`click`,()=>void this.capturePostcard()),this.captureNote=document.createElement(`div`),this.captureNote.className=`gameplay-capture-note`,this.captureNote.textContent=k(`冲洗明信片中…`,`Developing the postcard…`),this.tools.append(this.back,this.snap),this.host.append(this.iframe,this.loading,this.tools,this.captureNote),document.body.append(this.host),this.onMessage=e=>{if(e.source!==this.iframe.contentWindow)return;let t=e.data;t&&typeof t==`object`&&typeof t.type==`string`&&this.receive(t)},window.addEventListener(`message`,this.onMessage),this.iframe.addEventListener(`load`,()=>this.post({type:`lc:hello`})),this.loadTimeout=setTimeout(()=>{this.loaded||this.disposed||(this.options.onError(k(`游戏场景没有在 25 秒内准备好。可以返回大厅重试。`,`The gameplay scene did not become ready within 25 seconds. Return to the lobby and try again.`)),this.showError(k(`场景加载超时`,`Scene load timed out`)))},25e3)}receive(e){switch(e.type){case`lc:ready`:this.ready=!0,this.sendLoad();break;case`lc:loaded`:this.loaded=!0,this.tools.remove(),this.info={blocks:e.blocks,pixelRatio:e.stats?.pixelRatio??0,drawCalls:e.stats?.drawCalls??0,level:e.stats?.level??-1,shadow:e.stats?.shadow??0},clearTimeout(this.loadTimeout),this.loading.classList.add(`is-done`),setTimeout(()=>this.loading.remove(),500),this.back.classList.add(`is-ready`),this.snap.classList.add(`is-ready`),this.options.onLoaded({...this.info}),this.setQuality(this.options.quality),this.setSound(this.options.soundOn);break;case`lc:save`:this.info={...this.info,blocks:e.blocks},this.options.onSave(e.code,e.blocks),this.options.onStats?.({...this.info});break;case`lc:saved`:this.options.onSave(e.code,e.blocks),this.ackSave();break;case`lc:quality-applied`:if(e.seq!==void 0&&e.seq!==this.qualitySeq)break;this.info={...this.info,pixelRatio:e.pixelRatio,drawCalls:e.drawCalls,level:e.level,shadow:e.shadow},this.options.onStats?.({...this.info});break;case`lc:stats`:this.info={blocks:e.blocks,pixelRatio:e.pixelRatio,drawCalls:e.drawCalls,level:e.level,shadow:e.shadow,geometries:e.geometries,textures:e.textures,programs:e.programs},this.options.onStats?.({...this.info});break;case`lc:postcard-result`:{let t=this.postcardPending;if(!t)break;this.postcardTimer&&clearTimeout(this.postcardTimer),this.postcardTimer=null,this.postcardPending=null,t(typeof e.dataUrl==`string`&&e.dataUrl.startsWith(`data:image/`)?e.dataUrl:null);break}case`lc:request-pause`:this.options.onPauseRequest();break;case`lc:request-postcard`:this.capturePostcard();break;case`lc:error`:this.options.onError(e.message),this.showError(e.message)}}sendLoad(){let{land:e,code:t,quality:n,soundOn:r,haptics:i}=this.options;this.post({type:`lc:load`,landId:e.id,name:e.name,template:e.template,seed:e.seed,code:t,quality:n,soundOn:r,haptics:i})}post(e){this.disposed||this.iframe.contentWindow?.postMessage(e,`*`)}async capturePostcard(){if(!this.loaded||this.capturing||this.disposed)return;this.capturing=!0,this.host.classList.add(`is-capturing`);let e=await new Promise(e=>{this.postcardPending=e,this.post({type:`lc:postcard`}),this.postcardTimer=setTimeout(()=>{this.postcardTimer=null,this.postcardPending=null,e(null)},8e3)});this.host.classList.remove(`is-capturing`),this.capturing=!1,this.options.onPostcard(e)}setQuality(e){this.qualitySeq+=1,this.post({type:`lc:quality`,tier:e,seq:this.qualitySeq})}setSound(e){this.post({type:`lc:sound`,on:e})}setHaptics(e){this.post({type:`lc:haptics`,on:e})}pause(e){this.post({type:`lc:pause`,on:e})}boost(){this.post({type:`lc:boost`})}stats(){return this.post({type:`lc:ask-stats`}),{...this.info}}flush(){return!this.loaded||this.disposed?Promise.resolve():new Promise(e=>{this.pendingSave={resolve:e},this.post({type:`lc:save-now`}),this.saveTimer=setTimeout(()=>this.ackSave(),450)})}async destroy(){this.disposed||(this.postcardTimer&&clearTimeout(this.postcardTimer),this.postcardTimer=null,this.postcardPending?.(null),this.postcardPending=null,await this.flush(),clearTimeout(this.loadTimeout),this.saveTimer&&clearTimeout(this.saveTimer),this.post({type:`lc:dispose`}),this.disposed=!0,window.removeEventListener(`message`,this.onMessage),await new Promise(e=>setTimeout(e,60)),this.host.remove(),this.iframe.src=`about:blank`)}ackSave(){this.saveTimer&&clearTimeout(this.saveTimer),this.saveTimer=null;let e=this.pendingSave;this.pendingSave=null,e?.resolve()}showError(e){this.loading.classList.remove(`is-done`),this.loading.innerHTML=`
      <div class="gameplay-loading-card">
        <p class="gameplay-loading-title">${k(`这块土地没能打开`,`This land could not be opened`)}</p>
        <p class="gameplay-loading-note">${X(e)}</p>
        <button class="gameplay-error-back" type="button">${k(`返回大厅`,`Back to lobby`)}</button>
      </div>`,this.loading.querySelector(`button`)?.addEventListener(`click`,()=>this.options.onExitRequest())}};function X(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}var Z=class{options;host;frame;loading;onMessage;timeout;disposed=!1;constructor(e){this.options=e,this.host=document.createElement(`div`),this.host.className=`defense-shell`,this.frame=document.createElement(`iframe`),this.frame.className=`defense-frame`,this.frame.title=e.title??k(`尸潮防线`,`The Siege`),this.frame.allow=`autoplay; fullscreen`;let t=new URLSearchParams({embed:`1`,lang:O()});this.frame.src=`./${e.page??`defense.html`}?${t.toString()}`,this.loading=document.createElement(`div`),this.loading.className=`defense-loading`,this.loading.innerHTML=`
      <div class="defense-loading-card">
        <span class="defense-loading-seal" aria-hidden="true">
          <svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="#e4bd62" stroke="#3a2f2a" stroke-width="2"/><circle cx="30" cy="30" r="20" fill="none" stroke="#3a2f2a" stroke-width="1" stroke-dasharray="3 3"/><path d="M20 33 Q30 16 40 33" fill="none" stroke="#3a2f2a" stroke-width="1.6"/><path d="M22 39 L27 48 M30 40 L30 50 M38 39 L33 48" stroke="#3a2f2a" stroke-width="1.2"/></svg>
        </span>
        <p class="defense-loading-title">${e.loadingTitle??k(`正在钉防线`,`Nailing the defence`)}</p>
        <p class="defense-loading-note">${e.loadingNote??k(`纸板、木桩和一小段夜色。马上就好。`,`Cardboard, stakes and a little night. One moment.`)}</p>
      </div>`,this.onMessage=e=>{if(e.source!==this.frame.contentWindow)return;let t=e.data;t&&typeof t==`object`&&typeof t.type==`string`&&(t.type===`lc:defense-ready`?(this.loading.classList.add(`is-done`),window.setTimeout(()=>this.loading.remove(),420)):t.type===`lc:defense-close`?this.options.onClose():t.type===`lc:defense-error`&&this.options.onError(t.message??k(`尸潮防线没有打开。`,`The siege did not open.`)))},window.addEventListener(`message`,this.onMessage),this.timeout=setTimeout(()=>{this.disposed||this.options.onError(e.timeoutMessage??k(`尸潮防线在 20 秒内没有准备好，可以回大厅重试。`,`The siege was not ready within 20 seconds. Return to the lobby and try again.`))},2e4),this.host.append(this.frame,this.loading),document.body.append(this.host)}async destroy(){this.disposed||(this.disposed=!0,clearTimeout(this.timeout),window.removeEventListener(`message`,this.onMessage),this.host.remove(),this.frame.src=`about:blank`)}},Ee=class{options;host;frame;loading;onMessage;timeout;disposed=!1;constructor(e){this.options=e,this.host=document.createElement(`div`),this.host.className=`legion-shell`,this.frame=document.createElement(`iframe`),this.frame.className=`legion-frame`,this.frame.title=k(`纸片军团`,`Paper Legion`),this.frame.allow=`autoplay; fullscreen`;let t=new URLSearchParams({embed:`1`,lang:O()});this.frame.src=`./legion.html?${t.toString()}`,this.loading=document.createElement(`div`),this.loading.className=`legion-loading`,this.loading.innerHTML=`
      <div class="legion-loading-card">
        <span class="legion-loading-seal" aria-hidden="true">
          <svg viewBox="0 0 64 64"><rect x="7" y="9" width="50" height="47" rx="4" fill="#c7d8cf" stroke="#3a2f2a" stroke-width="2"/><path d="M16 39 L21 24 L27 39 Z M28 39 L34 24 L40 39 Z" fill="#9dbb8d" stroke="#3a2f2a" stroke-width="1.2"/><circle cx="21" cy="20" r="4" fill="#efd9ba" stroke="#3a2f2a" stroke-width="1"/><circle cx="34" cy="20" r="4" fill="#efd9ba" stroke="#3a2f2a" stroke-width="1"/><path d="M45 43 Q50 35 56 43 L55 49 L46 49 Z" fill="#c39a7e" stroke="#3a2f2a" stroke-width="1.1"/></svg>
        </span>
        <p class="legion-loading-title">${k(`正在摆纸片`,`Folding the paper ranks`)}</p>
        <p class="legion-loading-note">${k(`盾兵、弓手、骑兵正在对齐。马上就好。`,`Guards, archers and riders are lining up. One moment.`)}</p>
      </div>`,this.onMessage=e=>{if(e.source!==this.frame.contentWindow)return;let t=e.data;t&&typeof t==`object`&&typeof t.type==`string`&&(t.type===`lc:legion-ready`?(this.loading.classList.add(`is-done`),window.setTimeout(()=>this.loading.remove(),420)):t.type===`lc:legion-close`?this.options.onClose():t.type===`lc:legion-error`&&this.options.onError(t.message??k(`纸片军团没有打开。`,`The legion did not open.`)))},window.addEventListener(`message`,this.onMessage),this.timeout=setTimeout(()=>{this.disposed||this.options.onError(k(`纸片军团在 20 秒内没有准备好，可以回大厅重试。`,`The legion was not ready within 20 seconds. Return to the lobby and try again.`))},2e4),this.host.append(this.frame,this.loading),document.body.append(this.host)}async destroy(){this.disposed||(this.disposed=!0,clearTimeout(this.timeout),window.removeEventListener(`message`,this.onMessage),this.host.remove(),this.frame.src=`about:blank`)}},De=class{root;toastRoot;pauseRoot;bus;persistence=new le;state;lobby;device=a();uiSfx=new ue;screen=`boot`;mount=null;defense=null;legion=null;event=null;land=null;lastInfo=null;busy=!1;constructor(e,t,n){this.root=e,this.toastRoot=t,this.pauseRoot=n,this.bus=te(),D();let r=this.persistence.loadState(),i=r??ie(this.device);this.state=new se(this.bus,i),r||this.importLegacyTown(),this.lobby=new we(this.bus,this.root,this.toastRoot,this.pauseRoot),this.rememberSound(i.settings.soundOn),this.persistence.saveState(this.state.get()),this.wire(),this.exposeDebug()}importLegacyTown(){let e=null;try{e=window.localStorage.getItem(g)}catch{return}if(!e||!h(e).ok)return;let t=Date.now(),n={id:`legacy-town`,name:k(`我的旧城`,`My old town`),template:`flat`,seed:0,createdAt:t,updatedAt:t,blocks:0};this.bus.emit(`state:action`,{type:`land/add`,land:n}),this.bus.emit(`state:action`,{type:`current/set`,id:n.id}),this.persistence.saveLand(n.id,e),this.persistence.saveState(this.state.get())}async boot(){this.screen=`main`,this.lobby.render(this.state.get(),`main`),this.bus.emit(`boot:done`,{version:o,device:this.device})}wire(){this.bus.on(`ui:screen`,({screen:e})=>{this.mount||this.show(e)}),this.bus.on(`land:enter`,({id:e})=>{this.enter(e)}),this.bus.on(`land:create`,({name:e,template:t})=>{this.create(e,t)}),this.bus.on(`defense:open`,()=>{this.openDefense()}),this.bus.on(`legion:open`,()=>{this.openLegion()}),this.bus.on(`event:open`,()=>{this.openEvent()}),this.bus.on(`land:rename`,({id:e,name:t})=>{this.rename(e,t)}),this.bus.on(`land:delete`,({id:e})=>{this.remove(e)}),this.bus.on(`settings:quality`,({tier:e})=>this.setQuality(e)),this.bus.on(`pause:quality`,({tier:e})=>this.setQuality(e)),this.bus.on(`settings:sound`,({on:e})=>this.setSound(e)),this.bus.on(`settings:haptics`,({on:e})=>this.setHaptics(e)),this.bus.on(`settings:language`,({lang:e})=>this.setLanguage(e)),this.bus.on(`pause:resume`,()=>this.resume()),this.bus.on(`postcard:close`,()=>this.closePostcard()),this.bus.on(`pause:exit`,()=>{this.exit()}),this.bus.on(`state:changed`,e=>{this.persistence.saveState(e),this.screen===`settings`?this.lobby.render(e,`settings`):this.screen===`lands`?this.lobby.render(e,`lands`):this.screen===`main`?this.lobby.render(e,`main`):this.screen===`shop`?this.lobby.render(e,`shop`):this.screen===`pause`&&(this.land=e.lands.find(t=>t.id===e.currentLandId)??this.land,this.land&&this.lobby.showPause(e,this.land.name)),this.exposeDebug()})}show(e){let t=this.screen!==e;this.screen=e,this.lobby.render(this.state.get(),e),t&&this.uiSfx.page()}async create(e,t){if(this.busy)return;let n=this.state.get();if(n.lands.length>=y(n)){this.lobby.toast(k(`12 块土地位已满。删掉一块旧土地，就能再建一座。`,`All 12 land plots are in use. Delete one old land to make room.`),`warn`),this.show(`lands`);return}let r=(e||v(n.lands,O())).trim().slice(0,40)||v(n.lands,O()),i={id:re(),name:r,template:t,seed:Math.floor(Math.random()*2147483647),createdAt:Date.now(),updatedAt:Date.now(),blocks:0};this.bus.emit(`state:action`,{type:`land/add`,land:i}),this.lobby.toast(k(`「${i.name}」已创建，正在打开纸板…`,`“${i.name}” is ready. Opening the cardboard…`),`good`),await this.enter(i.id)}async enter(e){if(this.busy||this.mount)return;let t=this.state.get().lands.find(t=>t.id===e);if(!t){this.lobby.toast(k(`这块土地已经不在了。`,`That land is no longer here.`),`warn`),this.show(`lands`);return}this.busy=!0,this.land=t,this.bus.emit(`state:action`,{type:`current/set`,id:e}),this.bus.emit(`state:action`,{type:`land/update`,id:e,patch:{lastOpenedAt:Date.now()}}),this.screen=`gameplay`,this.lobby.hide(),this.lobby.hidePause();let n=new Te({land:t,code:this.persistence.loadLand(e),quality:this.state.get().settings.quality,soundOn:this.state.get().settings.soundOn,onLoaded:e=>this.onLoaded(e),onStats:e=>this.onInfo(e),onSave:(e,t)=>this.onSave(e,t),onPauseRequest:()=>this.pause(),onExitRequest:()=>void this.exit(),onPostcard:e=>void this.showPostcard(e),haptics:this.state.get().settings.haptics,onError:e=>{this.lobby.toast(e,`warn`),this.mount||this.show(`main`)}});this.mount=n,this.busy=!1,this.exposeDebug()}async openDefense(){this.busy||this.mount||this.defense||this.legion||this.event||(this.busy=!0,this.screen=`defense`,this.lobby.hide(),this.lobby.hidePause(),this.defense=new Z({onClose:()=>void this.closeDefense(),onError:e=>{this.lobby.toast(e,`warn`),this.closeDefense()}}),this.busy=!1,this.exposeDebug())}async openEvent(){this.busy||this.mount||this.defense||this.legion||this.event||(this.busy=!0,this.screen=`event`,this.lobby.hide(),this.lobby.hidePause(),this.event=new Z({page:`event.html`,title:k(`演武大会`,`The Trial`),loadingTitle:k(`正在铺演武场`,`Setting the trial board`),loadingNote:k(`固定十波、三档难度和一张本机周榜。马上就好。`,`Ten fixed waves, three tiers and a local season board. One moment.`),timeoutMessage:k(`演武大会在 20 秒内没有准备好，可以回大厅重试。`,`The trial was not ready within 20 seconds. Return to the lobby and try again.`),onClose:()=>void this.closeEvent(),onError:e=>{this.lobby.toast(e,`warn`),this.closeEvent()}}),this.busy=!1,this.exposeDebug())}async openLegion(){this.busy||this.mount||this.defense||this.legion||(this.busy=!0,this.screen=`legion`,this.lobby.hide(),this.lobby.hidePause(),this.legion=new Ee({onClose:()=>void this.closeLegion(),onError:e=>{this.lobby.toast(e,`warn`),this.closeLegion()}}),this.busy=!1,this.exposeDebug())}async closeLegion(){if(!this.legion||this.busy)return;this.busy=!0;let e=this.legion;this.legion=null;try{await e.destroy()}finally{this.busy=!1,this.screen=`main`,this.lobby.render(this.state.get(),`main`),this.uiSfx.page(),this.exposeDebug()}}async closeDefense(){if(!this.defense||this.busy)return;this.busy=!0;let e=this.defense;this.defense=null;try{await e.destroy()}finally{this.busy=!1,this.screen=`main`,this.lobby.render(this.state.get(),`main`),this.uiSfx.page(),this.exposeDebug()}}async closeEvent(){if(!this.event||this.busy)return;this.busy=!0;let e=this.event;this.event=null;try{await e.destroy()}finally{this.busy=!1,this.screen=`main`,this.lobby.render(this.state.get(),`main`),this.uiSfx.page(),this.exposeDebug()}}onLoaded(e){this.lastInfo=e;let t=this.land;t&&this.bus.emit(`state:action`,{type:`land/update`,id:t.id,patch:{blocks:e.blocks,updatedAt:Date.now()}}),this.screen=`gameplay`,this.exposeDebug()}onInfo(e){this.lastInfo=e,this.exposeDebug()}onSave(e,t){let n=this.land;n&&e&&(this.persistence.saveLand(n.id,e),this.bus.emit(`state:action`,{type:`land/update`,id:n.id,patch:{blocks:t,updatedAt:Date.now()}}),this.persistence.syncToCloud(n.id,e),this.exposeDebug())}pause(){this.mount&&this.land&&this.screen===`gameplay`&&(this.screen=`pause`,this.mount.pause(!0),this.lobby.showPause(this.state.get(),this.land.name),this.exposeDebug())}resume(){this.mount&&this.screen===`pause`&&(this.lobby.hidePause(),this.mount.pause(!1),this.screen=`gameplay`,this.exposeDebug())}showPostcard(e){e?this.mount&&this.land&&(this.screen=`postcard`,this.mount.pause(!0),this.lobby.showPostcard(e,this.land.name),this.exposeDebug()):this.lobby.toast(k(`这张明信片没有拍成，再试一次。`,`The postcard could not be captured. Try again.`),`warn`)}closePostcard(){this.screen===`postcard`&&(this.lobby.hidePostcard(),this.mount?.pause(!1),this.screen=`gameplay`,this.exposeDebug())}async exit(){if(this.mount&&!this.busy){this.busy=!0,this.screen=`exit`,this.mount.pause(!0),this.lobby.hidePause();try{await this.mount.flush(),await this.mount.destroy()}finally{this.mount=null,this.lastInfo=null,this.busy=!1,this.screen=`main`,this.land=this.state.get().lands.find(e=>e.id===this.state.get().currentLandId)??null,this.lobby.render(this.state.get(),`main`),this.uiSfx.page(),this.exposeDebug()}}}rename(e,t){let n=t.trim().slice(0,40);n&&(this.bus.emit(`state:action`,{type:`land/update`,id:e,patch:{name:n}}),this.land?.id===e&&(this.land=this.state.get().lands.find(t=>t.id===e)??this.land),this.lobby.toast(k(`名字已经写回土地册。`,`The name was written back to the land book.`),`good`))}remove(e){let t=this.state.get().lands.find(t=>t.id===e);t&&(this.persistence.deleteLand(e),this.bus.emit(`state:action`,{type:`land/remove`,id:e}),this.land?.id===e&&(this.land=null),this.lobby.toast(k(`「${t.name}」和它的存档已删除。`,`“${t.name}” and its save were deleted.`),`warn`),this.show(`lands`))}setQuality(e){i[e]&&(this.bus.emit(`state:action`,{type:`settings/quality`,tier:e}),this.mount?.setQuality(e))}setLanguage(e){e!==O()&&(de(e),this.screen===`settings`||this.screen===`main`||this.screen===`lands`||this.screen===`shop`||this.screen===`new`?this.lobby.render(this.state.get(),this.screen):this.screen===`pause`&&this.land&&this.lobby.showPause(this.state.get(),this.land.name),this.exposeDebug())}setHaptics(e){this.bus.emit(`state:action`,{type:`settings/haptics`,on:e}),this.mount?.setHaptics(e)}setSound(e){this.bus.emit(`state:action`,{type:`settings/sound`,on:e}),this.rememberSound(e),this.mount?.setSound(e),this.screen===`pause`&&this.land&&this.lobby.showPause(this.state.get(),this.land.name)}rememberSound(e){try{window.localStorage.setItem(u,e?`on`:`off`)}catch{}window.dispatchEvent(new CustomEvent(d,{detail:e}))}exposeDebug(){let e=this;window.__lcShell={get state(){return e.state.get()},get screen(){return e.screen},get land(){return e.land},get iframes(){return document.querySelectorAll(`iframe.gameplay-frame, iframe.defense-frame, iframe.legion-frame`).length},get info(){return e.lastInfo},enter:t=>e.enter(t),exit:()=>e.exit(),setQuality:t=>e.setQuality(t),create:(t,n)=>e.create(t,n)}}},Q=document.getElementById(`lobby-root`),$=document.getElementById(`lobby-toast`);if(!Q||!$)document.body.innerHTML=`<div class="boot-fallback"><div class="boot-mark">⌂</div><p>大厅没有加载出来。请刷新页面。</p></div>`;else{let e=document.createElement(`div`);e.id=`pause-root`,e.className=`pause-root`,document.body.append(e),new De(Q,$,e).boot().catch(e=>{console.error(`[lobby] boot failed`,e),Q.innerHTML=`<div class="boot-fallback"><div class="boot-mark">⌂</div><p>大厅启动失败：${String(e?.message??e)}</p></div>`})}