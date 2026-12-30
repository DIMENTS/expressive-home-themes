import{$a as e,Gi as t,Ji as n,Ki as r,Qi as i,Ri as a,Yi as o,Za as s,Zi as c,di as l,li as u,mr as d,pr as f,qi as p,ui as m,zi as h}from"./start-D_It4lNq.js";d.draw=(e,t,n)=>s`<div class="drawn" aria-hidden="true"><div class=${t} part=${f(`tile-head`,e)}>${n}</div></div>`;var g=e`
  mh-icon[part] { max-width: var(--icon-size, var(--icon-l)) !important; max-height: var(--icon-size, var(--icon-l)) !important; }
`,_=e`
  ${g}
  :is(.head, .title):has(> .drawn) { position: relative; }
  :is(.head, .title):has(> .drawn) > :not(.drawn) { clip-path: inset(50%); }
  .drawn { position: absolute; inset: 0; overflow: clip; contain: paint; pointer-events: none; }
  .drawn > * { min-height: 0; height: 100%; }
`,v=[[`.face > .head, .weather > .main, .weather .top > .main, .energy > .main, .energy .top > .main, .care > .top`,`tile-head`],[`.icon, .now > mh-icon, .line > mh-icon, .calendar > mh-icon, .care > .top > mh-icon`,`tile-icon`],[`.head .name, .link .name, .gauge > .date, .care-name, .calendar .what, .calendar > .day`,`tile-name`],[`.clock .time, .countdown .time, .gauge .reading, .temp, .kwh, .care .count`,`tile-value`],[`.state, .clock .date, .clock .weekday, .countdown .date, .note > .text, .sky, .energy .used, .none, .calendar .when, .care .fine > span`,`tile-state`],[`.head > .text, .link .text, .clock .days`,`tile-text`]],y=`mh-people-face, mh-timeline-face, mh-chart-face, mh-mood-face, mh-logic-face, mh-list-face`,b=40;function x(e){return[...e.querySelectorAll(`*`)].flatMap(e=>e.shadowRoot&&e.matches(y)?x(e.shadowRoot):e.closest(`.unseen, .drawn, style`)===null&&[...e.childNodes].some(e=>e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!==``)?[e]:[])}var S=e`
  ${h}
  ${u}
  ${m}
  ${l}
  ${g}
  .free > .keep { display: contents; }
  .keep > .face > * { clip-path: inset(50%); }
  .free > :not(.inside, .keep, .layer, .grip, .resize, .resize-badge), .keep > * { z-index: var(--layer-box-hit); }
  .free > .grip { z-index: var(--layer-box-controls); }
  .free > :is(.resize, .resize-badge) { z-index: var(--layer-box-top); }
  .inside { padding: inherit; gap: inherit; grid-template: minmax(0, 1fr) / minmax(0, 1fr); }
  .inside > .face { grid-area: 1 / 1 / -1 / -1; }
  :host(:not([editing])) :is(.inside, .layer) > :is(.care:not(.line), .link) { gap: normal; }
  :host(:not([editing], [wide])) :is(.inside, .layer) > :is(.care:not(.line), .link) { justify-content: normal; }
  :host([density="compact"]) .inside > .face, :host([density="phone"]:not([wide])) .inside > .face, :host([density="compact"]) .layer > .face, :host([density="phone"]:not([wide])) .layer > .face { align-self: center; }
  .layer.veiled { background: var(--box-veil-bg); }
  .free button.face:disabled { opacity: 1; }
  .free > .layer.warned { display: grid; grid-template: minmax(0, 1fr) / minmax(0, 1fr); padding: var(--tile-pad); }
  .layer.warned::before { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 var(--box-warn-width) var(--box-warn-color); }
  .layer > .face { visibility: hidden; min-height: 0; }
  .layer > .care :is(.reasons, .need) {
    visibility: visible; align-self: flex-start; justify-self: start; box-sizing: border-box; max-width: 100%; margin-block: calc(-1 * var(--box-state-bleed)); padding: var(--box-state-pad);
    border-radius: var(--box-state-radius); background: var(--tile-warn-bg); color: var(--tile-warn-fg); font-size: inherit; line-height: inherit;
  }
  .layer > .care.line .need { align-self: center; }
  .inside .care :is(.reasons, .need) { visibility: hidden; }
`;function C(e,{styleSheet:t}){t&&!e.adoptedStyleSheets.includes(t)&&(e.adoptedStyleSheets=[...e.adoptedStyleSheets,t])}var w=class{host;facts=null;insideWatch=new t;nameFit=new a;faceWatch=null;watchedFaces=[];constructor(e){this.host=e,C(e.shadowRoot,S)}follow(e){if(this.facts=e,e){for(let{shadowRoot:e}of this.host.shadowRoot.querySelectorAll(y))e&&C(e,_);this.namePieces()}this.watchInside()}stop(){this.nameFit.follow(null),this.insideWatch.stop(),this.watchFaces([])}around(e,t,n,r,{warned:i,veiled:a}){return s`<div class="keep" @scroll=${this.scrolled}>${e}</div>${t}
      <div class="outer inside" part="tile-inside ${r}" aria-hidden="true"><div class="backdrop" part="tile-backdrop ${r}"></div>${n}</div>
      ${i?s`<div class="layer warned" aria-hidden="true">${i}</div>`:s`<div class="layer${a?` veiled`:``}" aria-hidden="true"></div>`}`}behind(e){return s`<div class="outer inside" aria-hidden="true"><div class="backdrop" part="tile-backdrop ${e}"></div></div><div class="layer" aria-hidden="true"></div>`}namePieces(){let e=this.host.shadowRoot.querySelector(`.inside > .face`);if(!e)return;let{states:t}=this.facts;for(let[n,r]of v)for(let i of this.host.shadowRoot.querySelectorAll(n))e.contains(i)&&i.getAttribute(`part`)!==`${r} ${t}`&&i.setAttribute(`part`,`${r} ${t}`)}watchInside(){let e=this.host.shadowRoot,{facts:t}=this,a=t&&this.host.isConnected?e.querySelector(`.tile.free`):null;if(this.nameFit.follow(a,a&&t.editing?r(a):a),this.watchFaces(a&&!t.editing?[...a.querySelectorAll(y)].flatMap(e=>e.shadowRoot??[]):[]),!a||!t||t.editing){this.insideWatch.stop();return}let{box:{report:s,house:l},key:u,kind:d,state:f}=t,m=a.querySelector(`.inside`),h=a.querySelector(`.layer.veiled`)!==null,{drawn:g,plain:_}=this.lettersIn(a,m),v=g.slice(0,b).map((e,t)=>({text:e,plain:_[t]??null,value:e.matches(`[part~="tile-value"], [part~="tile-value"] *`)})).filter(({text:e})=>!e.matches(`.care :is(.reasons, .need)`)),x=v.filter(({text:e})=>e.closest(`[part~="free"]`)!==null),S=({text:e,plain:t})=>e.getBoundingClientRect().width>0&&[a,e.closest(`.drawn`)].some(n=>n!==null&&c(n,e)&&!(t&&c(n,t))),C=({text:e,plain:t,value:n})=>n===!0&&p(e)&&!(t&&p(t)),w=a.querySelector(`.layer.warned :is(.reasons, .need)`),T=()=>h?[]:v;this.insideWatch.follow({box:a,place:null,strip:null,words:x.map(({text:e})=>e),key:u,kind:d,state:`${f} ${v.length}`,report:s,measure:{controls:()=>v.some(e=>S(e)||C(e))?`outside`:w&&n(w,x.map(({text:e})=>e))>0?`over-state`:`ok`,texts:()=>o({box:a,inside:m,texts:T(),house:l}),moving:()=>i({box:a,inside:m,texts:T()})}})}lettersIn(e,t){if(this.facts.whole)return{drawn:x(t),plain:x(e.querySelector(`.keep`))};let n=[...e.querySelectorAll(y)].flatMap(e=>e.shadowRoot??[])[0];if(!n)return{drawn:[],plain:[]};let[r,i]=[n.querySelector(`.drawn`),x(n)],a=r?i.filter(e=>r.parentElement.contains(e)):[],o=i.filter(e=>!a.includes(e));return{drawn:[...r?r.querySelectorAll(`[part]`):[]].filter(e=>e.childElementCount===0&&e.localName===`span`).concat(o),plain:[...a,...o]}}watchFaces(e){if(!(e.length===this.watchedFaces.length&&e.every((e,t)=>e===this.watchedFaces[t]))&&(this.faceWatch?.disconnect(),this.watchedFaces=e,e.length!==0)){this.faceWatch??=new MutationObserver(()=>this.watchInside());for(let t of e)this.faceWatch.observe(t,{childList:!0,characterData:!0,subtree:!0})}}scrolled={capture:!0,handleEvent:e=>{let t=e.target,n=t.matches(`.keep .text`)?this.host.shadowRoot.querySelector(`.inside .note > .text`):null;n&&(n.scrollTop=t.scrollTop*((n.scrollHeight-n.clientHeight)/Math.max(1,t.scrollHeight-t.clientHeight)))}}};export{w as WidgetInside};