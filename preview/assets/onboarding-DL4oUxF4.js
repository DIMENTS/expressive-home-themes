import{$a as e,$i as t,Ai as n,Dn as r,Ja as i,Wi as a,Ya as o,Za as s,_n as c,bn as l,eo as u,mn as d,o as f,pi as p,s as m,vi as h,yi as g}from"./start-D_It4lNq.js";import{Jc as _,Wc as v,Wl as y,qn as b,su as x,ut as S}from"./basis-DXX6KgZ5.js";import"./windows-DVmN3uKL.js";var C=`practice:lamp`,w=`practice:lock`;function T(e,t){return{id:e,baseId:e,title:e,type:`boolean`,getable:!0,setable:!0,units:null,min:null,max:null,step:null,decimals:null,options:[],titleTrue:null,titleFalse:null,value:null,lastUpdated:null,...t}}function E(e,t,n,r){return{id:e,name:t,zoneId:null,deviceClass:n,driverId:null,available:!0,unavailableMessage:null,energy:{cumulative:!1,homeBattery:!1},capabilityOrder:r.map(e=>e.id),capabilities:Object.fromEntries(r.map(e=>[e.id,e]))}}function D(e,t){let n=E(C,e(`onboarding.practice.lamp`),`light`,[T(`onoff`,{value:!1}),T(`dim`,{type:`number`,min:0,max:1,units:`%`,decimals:2,value:.6})]),r=E(w,e(`onboarding.practice.lockName`),`lock`,[T(`locked`,{value:!0})]),i={homeyId:`practice`,softwareVersion:null,scopes:[],devices:{[C]:n,[w]:r},zones:{},flows:[]},a=l(t);a.load(i);let o={tap:!1,dim:!1,lock:!1},s=()=>{},c=()=>{},u=e=>{o[e]||(o[e]=!0,s(e))},d=(e,t,n)=>{a.getDevice(e)?.capabilities[t]&&a.apply({type:`capability`,deviceId:e,capabilityId:t,value:n,at:null})};return{ctx:{store:a,t:e,busy:()=>null,status:()=>({route:`local`,canControl:!0,canStartFlows:!1,demo:!0}),actions:{toggle:e=>{e.deviceId===C&&(d(C,`onoff`,a.getDevice(C)?.capabilities.onoff?.value!==!0),u(`tap`))},slide:(e,t,n,r)=>{e===C&&t===`dim`&&(d(C,`dim`,n),d(C,`onoff`,!0),r&&u(`dim`))},guard:(e,t,n)=>{e===w&&t===`locked`&&(d(w,`locked`,n),n===!1&&u(`lock`))},press:()=>{},setCapability:()=>{},lamps:()=>{},nudge:()=>{},aim:()=>{},openDevice:()=>c(),startFlow:async()=>!1}},lamp:{kind:`light`,id:`${C}:light`,deviceId:C,size:`wide`,onoffCapabilityId:`onoff`,dimCapabilityId:`dim`},lock:{kind:`guard`,id:`${w}:guard`,deviceId:w,size:`wide`},done:()=>({...o}),onDone(e){s=e},onOpen(e){c=e}}}var O=4,k=e=>e%3==0,A=()=>typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,j=class extends i{static properties={file:{attribute:!1},seed:{type:String},mode:{type:String},density:{type:String,reflect:!0},columns:{attribute:!1},label:{type:String},building:{type:Boolean,reflect:!0}};wasAt=new Map;drawn=``;constructor(){super(),this.file=null,this.seed=``,this.mode=`light`,this.density=`comfortable`,this.columns={left:[],right:[]},this.label=``,this.building=!1}static styles=[a,e`
    :host { display: block; width: 100%; max-width: var(--onboarding-board-max); }
    .screen {
      display: grid; grid-template-columns: 7fr 5fr; gap: var(--space-8); align-items: start; padding: var(--space-10);
      border-radius: var(--mini-board-radius); background: var(--page-bg); color: var(--page-fg); font-family: var(--font-family);
      box-shadow: var(--shadow-overlay); overflow: hidden;
      transition: background-color var(--motion-effects), color var(--motion-effects), border-radius var(--motion-spatial);
    }
    :host([density="phone"]) .screen { grid-template-columns: minmax(0, 1fr); }
    .col { display: grid; gap: var(--space-8); align-content: start; min-width: 0; }
    .block { transition: transform var(--motion-spatial); }
    .block[data-moving] { transform: translate(var(--_dx, 0), var(--_dy, 0)); transition: none; }
    .hero {
      display: grid; align-content: end; gap: var(--space-6); min-height: var(--mini-hero-height); padding: var(--space-10);
      border-radius: var(--section-radius); background: var(--section-hero-bg); color: var(--section-hero-fg);
      box-shadow: inset 0 0 0 var(--section-outline-width) var(--section-outline);
      transition: background-color var(--motion-effects), color var(--motion-effects), border-radius var(--motion-spatial);
    }
    .number { width: 40%; height: var(--mini-tile-compact); border-radius: var(--shape-full); background: currentColor; }
    .line { height: var(--mini-mark-height); border-radius: var(--shape-full); background: color-mix(in srgb, currentColor var(--look-preview-mark), transparent); }
    .section {
      display: grid; gap: var(--space-6); padding: var(--space-8); border-radius: var(--section-radius); background: var(--section-bg); color: var(--section-fg);
      box-shadow: inset 0 0 0 var(--section-outline-width) var(--section-outline);
      transition: background-color var(--motion-effects), color var(--motion-effects), border-radius var(--motion-spatial);
    }
    .head { display: flex; align-items: center; gap: var(--space-6); }
    .head mh-icon { --icon-size: var(--mini-icon-box); color: var(--section-title-icon-fg); }
    .title { width: 45%; height: var(--mini-mark-height); border-radius: var(--shape-full); background: color-mix(in srgb, currentColor var(--look-preview-mark), transparent); }
    .tiles { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); }
    :host([density="compact"]) .tiles { grid-template-columns: repeat(3, 1fr); }
    .tile {
      display: flex; align-items: center; gap: var(--space-4); min-width: 0; height: var(--mini-tile-height); padding: 0 var(--space-6);
      border-radius: var(--tile-radius); background: var(--tile-bg); color: var(--tile-fg); box-shadow: inset 0 0 0 var(--tile-outline-width) var(--tile-outline);
      transition: background-color var(--motion-effects), border-radius var(--motion-spatial), height var(--motion-spatial);
    }
    :host([density="compact"]) .tile { height: var(--mini-tile-compact); }
    .tile.on { background: var(--tile-on-bg); color: var(--tile-on-fg); }
    .tile.wide { grid-column: 1 / -1; }
    .dot { flex: none; width: var(--mini-dot-size); height: var(--mini-dot-size); border-radius: var(--shape-full); background: var(--tile-icon-bg); }
    .on .dot { background: var(--tile-icon-on-bg); clip-path: var(--shape-cookie); }
    .mark { flex: 1; height: var(--mini-mark-height); border-radius: var(--shape-full); background: color-mix(in srgb, currentColor var(--look-preview-mark), transparent); }
    .today mh-icon { --icon-size: var(--mini-icon-box); }
    .arrive { animation: arrive var(--motion-spatial) both; animation-delay: calc(var(--i, 0) * var(--onboarding-stagger)); }
    @keyframes arrive { from { opacity: 0; transform: translateY(var(--onboarding-rise)) scale(var(--onboarding-arrive-scale)); } }
  `];willUpdate(e){if(this.wasAt.clear(),e.has(`columns`)&&this.hasUpdated&&!A())for(let e of this.blocks())this.wasAt.set(e.dataset.block,e.getBoundingClientRect())}updated(e){let t=this.shadowRoot?.querySelector(`.screen`),n=`${JSON.stringify(this.file)} ${this.seed} ${this.mode} ${this.density}`;t&&this.file&&n!==this.drawn&&(x(t,v(_(this.file),{seed:this.seed,mode:this.mode,density:this.density},!1)),this.drawn=n),e.has(`columns`)&&this.slide(),e.has(`building`)&&this.number()}blocks(){return[...this.shadowRoot?.querySelectorAll(`[data-block]`)??[]]}slide(){if(this.wasAt.size===0)return;let e=[];for(let n of this.blocks()){let r=this.wasAt.get(n.dataset.block);if(!r)continue;let i=n.getBoundingClientRect(),[a,o]=[r.left-i.left,r.top-i.top];(a!==0||o!==0)&&(n.style.setProperty(`--_dx`,t(a)),n.style.setProperty(`--_dy`,t(o)),n.setAttribute(`data-moving`,``),e.push(n))}this.wasAt.clear(),e.length!==0&&requestAnimationFrame(()=>requestAnimationFrame(()=>{for(let t of e)t.removeAttribute(`data-moving`)}))}number(){this.shadowRoot?.querySelectorAll(`.arrive`).forEach((e,t)=>e.style.setProperty(`--i`,String(t)))}renderBlock(e){let t=this.building?`arrive`:``;if(e.kind===`hero`)return s`<div class="block hero ${t}" data-block=${e.id}><span class="number"></span><span class="line"></span></div>`;let n=e.kind===`today`,r=Math.min(Math.max(e.tiles,+!!n),O);return s`<div class="block section ${n?`today`:``} ${t}" data-block=${e.id}>
      <div class="head"><mh-icon name=${e.icon}></mh-icon><span class="title"></span></div>
      <div class="tiles">${Array.from({length:r},(r,i)=>s`<div class="tile ${n?`wide`:``} ${!n&&k(i)?`on`:``} ${t}">
        ${n?s`<mh-icon name=${i===0?e.icon:`bolt`}></mh-icon>`:s`<span class="dot"></span>`}<span class="mark"></span></div>`)}</div>
    </div>`}render(){let{left:e,right:t}=this.columns,n=this.density===`phone`,r=(e,t)=>s`<div class="col" data-column=${e}>${g(t,e=>e.id,e=>this.renderBlock(e))}</div>`;return s`<div class="screen" role="img" aria-label=${this.label}>
      ${n?r(`left`,[...e,...t]):s`${r(`left`,e)}${t.length>0?r(`right`,t):o}`}
    </div>`}};customElements.get(`mh-mini-board`)||customElements.define(`mh-mini-board`,j);var M=600,N=class extends i{static properties={practice:{attribute:!1},density:{type:String,reflect:!0},file:{attribute:!1},seed:{type:String},mode:{type:String},dim:{state:!0},question:{state:!0}};tiles=[];made=null;dimTimer=null;drawn=``;constructor(){super(),this.practice=null,this.density=`comfortable`,this.file=null,this.seed=``,this.mode=`light`,this.dim=null,this.question=null,this.addEventListener(`confirm-danger`,e=>{e.stopPropagation(),this.ask(e.detail)}),this.addEventListener(`hold-hint`,e=>{e.stopPropagation(),this.tell(`practice-hint`)}),this.addEventListener(`tile-menu`,e=>e.stopPropagation()),this.addEventListener(`dim`,e=>{e.stopPropagation(),this.onDim(e.detail)})}static styles=[a,e`
    :host { display: block; width: 100%; max-width: var(--onboarding-board-max); }
    .area {
      display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--tile-gap); padding: var(--space-12);
      border-radius: var(--mini-board-radius); background: var(--section-bg); color: var(--section-fg); font-family: var(--font-family);
      box-shadow: var(--shadow-overlay);
    }
  `];ask({deviceId:e,capabilityId:t,value:r}){let i=this.practice,a=i?.ctx.store.getDevice(e);i&&a&&(this.question={...n(a,t,r,i.ctx.t),at:Date.now(),run:()=>i.ctx.actions.guard(e,t,r)},this.tell(`practice-ask`))}answer(e){let{question:t}=this;if(!t)return;let n=Date.now()-t.at;n>=0&&n<M||(this.question=null,e&&t.run())}get lockDensity(){return this.density===`phone`?`comfortable`:this.density}tell(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}onDim(e){if(e.phase!==`start`&&this.dim===null)return;this.dimTimer!==null&&clearTimeout(this.dimTimer),this.dimTimer=null;let t=e.phase===`end`;this.dim={...e,closing:t},t&&(this.dimTimer=setTimeout(()=>{this.dimTimer=null,this.dim=null},200))}disconnectedCallback(){super.disconnectedCallback(),this.dimTimer!==null&&clearTimeout(this.dimTimer),this.dimTimer=null}willUpdate(e){if((e.has(`practice`)||e.has(`density`))&&this.practice){this.made!==this.practice&&(this.tiles=[u(this.practice.lamp,this.practice.ctx,this.density),u(this.practice.lock,this.practice.ctx,this.lockDensity)],this.practice.onOpen(()=>this.tell(`practice-open`)));let[e,t]=this.tiles;e&&(e.density=this.density),t&&(t.density=this.lockDensity),this.made=this.practice}}updated(){let e=this.shadowRoot?.querySelector(`.area`),t=`${JSON.stringify(this.file)} ${this.seed} ${this.mode} ${this.density}`;e&&this.file&&t!==this.drawn&&(x(e,v(_(this.file),{seed:this.seed,mode:this.mode,density:this.density},!1)),this.drawn=t)}renderQuestion(){let e=this.practice?.ctx.t,{question:t}=this;return e?s`<mh-dialog ?open=${t!==null} heading=${t?.heading??``} @cancel=${e=>{e.detail?.by===`key`?this.question=null:this.answer(!1)}}>${t?.text??``}
      <mh-button slot="actions" variant="text" data-autofocus @click=${()=>this.answer(!1)}>${e(`section.dialog.cancel`)}</mh-button>
      <mh-button slot="actions" @click=${()=>this.answer(!0)}>${t?.ok??``}</mh-button>
    </mh-dialog>`:o}render(){let{dim:e}=this;return s`<div class="area">${this.tiles}</div>${this.renderQuestion()}${e?s`<mh-dimmer .box=${e.box} .from=${e.from} .level=${e.level} .percent=${e.percent} name=${e.name} icon=${e.icon}
      .seed=${null} mode=${this.mode} .look=${this.file?_(this.file):S} ?closing=${e.closing}></mh-dimmer>`:o}`}};customElements.get(`mh-practice-tiles`)||customElements.define(`mh-practice-tiles`,N);var P=1600,F=3,I=()=>typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,L={battery:`battery_5_bar`,solar:`solar_power`,consumption:`bolt`,own:`bolt`},R=(e,t)=>e!==null&&b(e)?e:t;function z(e){return e.kind===`hero`?{id:e.id,kind:`hero`,icon:`bolt`,tiles:0}:e.tiles.length>0&&e.tiles.every(e=>e.spec.kind===`widget`)?{id:e.id,kind:`today`,icon:R(e.icon,`partly_cloudy_day`),tiles:e.tiles.length}:{id:e.id,kind:`section`,icon:R(e.icon,r(e.kind)),tiles:e.tiles.length}}function B(e){return e.type===`hero`?{id:e.id,kind:`hero`,icon:L[e.hero?.kind??`own`]??`bolt`,tiles:0}:{id:e.section.id,kind:`section`,icon:R(e.section.icon??null,r(e.section.kind)),tiles:e.section.tiles.length}}var V=class extends h{static styles=[a,e`
    :host { display: block; }
    .group { display: grid; grid-template-columns: repeat(auto-fit, minmax(var(--onboarding-option-min), 1fr)); gap: var(--space-10); }
    .option {
      cursor: pointer; display: grid; gap: var(--space-10); align-content: start; padding: var(--space-16); border-radius: var(--look-card-radius);
      background: var(--look-card-bg); color: var(--look-card-fg); transition: box-shadow var(--motion-effects), background-color var(--motion-effects);
    }
    .option:hover { background: color-mix(in srgb, currentColor var(--state-hover), var(--look-card-bg)); }
    .option[aria-checked="true"] { box-shadow: inset 0 0 0 var(--look-card-ring) var(--c-primary); }
    .option:focus-visible { outline: var(--focus-width) solid var(--focus-color); outline-offset: var(--focus-offset); }
    .icons { display: flex; gap: var(--space-6); }
    .icons span {
      width: var(--icon-box, var(--next-icon-box)); height: var(--next-icon-box); display: grid; place-items: center; border-radius: var(--shape-full);
      background: var(--tile-icon-bg); color: var(--tile-icon-fg); --icon-size: var(--icon-m);
      transition: clip-path var(--motion-spatial), background-color var(--motion-effects);
    }
    .option[aria-checked="true"] .icons span { background: var(--tile-icon-on-bg); color: var(--tile-icon-on-fg); clip-path: var(--shape-cookie); }
    .name { font-size: var(--type-title-size); line-height: var(--type-title-line); font-weight: var(--weight-strong); }
    .note { font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); color: var(--look-card-note-fg); }
    @media (prefers-reduced-motion: reduce) { .option[aria-checked="true"] .icons span { clip-path: var(--shape-circle); } }
  `];render(){return s`<div class="group" role="radiogroup" aria-label=${this.label}>${this.options.map((e,t)=>this.renderOption({...e,label:`${e.label}, ${e.note}`},t,s`
      <div class="icons" aria-hidden="true">${e.icons.map(e=>s`<span><mh-icon name=${e}></mh-icon></span>`)}</div>
      <span class="name">${e.label}</span><span class="note">${e.note}</span>`))}</div>`}};customElements.get(`mh-layout-picker`)||customElements.define(`mh-layout-picker`,V);var H=class extends i{static properties={t:{attribute:!1},snapshot:{attribute:!1},steps:{attribute:!1},step:{type:String,reflect:!0},choices:{attribute:!1},presets:{attribute:!1},extras:{attribute:!1},phone:{type:Boolean,reflect:!0},systemDark:{type:Boolean},sunDark:{attribute:!1},touch:{type:Boolean},ready:{type:Boolean},built:{state:!0},done:{state:!0},asked:{state:!0},hinted:{state:!0},opened:{state:!0},said:{state:!0}};practice=null;buildTimer=null;back=!1;drawn=``;constructor(){super(),this.snapshot=null,this.steps=[],this.step=`welcome`,this.presets=[],this.extras=[],this.phone=!1,this.systemDark=!1,this.sunDark=null,this.touch=!1,this.ready=!0,this.built=!1,this.done={tap:!1,dim:!1,lock:!1},this.asked=!1,this.hinted=!1,this.opened=!1,this.said=``}static styles=[a,e`
    :host {
      display: grid; grid-template-columns: minmax(0, 1fr); place-items: center; min-height: 100vh; box-sizing: border-box;
      padding: var(--space-32) max(var(--space-24), env(safe-area-inset-right)) var(--space-32) max(var(--space-24), env(safe-area-inset-left));
      background: var(--page-bg); color: var(--page-fg); font-family: var(--font-family-control, var(--font-family));
      transition: background-color var(--motion-effects), color var(--motion-effects);
    }
    .card {
      width: 100%; max-width: var(--connect-max-width); display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      gap: var(--space-8); padding: var(--space-8); background: var(--section-bg); color: var(--section-fg); border-radius: var(--section-radius);
      transition: background-color var(--motion-effects);
    }
    .stage {
      position: relative; overflow: hidden; display: grid; place-items: center; min-height: var(--onboarding-stage-height); padding: var(--space-24);
      border-radius: var(--shape-xl); background: var(--section-hero-bg); color: var(--section-hero-fg);
      transition: background-color var(--motion-effects), color var(--motion-effects);
    }
    .drift {
      position: absolute; top: var(--connect-art-offset); right: var(--connect-art-offset); width: var(--connect-art-size); height: var(--connect-art-size);
      background: var(--connect-art-bg); clip-path: var(--shape-cookie); animation: spin var(--motion-drift) linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .stage > :not(.drift) { position: relative; }
    .art {
      width: var(--onboarding-art-size); height: var(--onboarding-art-size); display: grid; place-items: center;
      background: var(--c-primary); color: var(--c-on-primary); clip-path: var(--shape-circle); --icon-size: var(--onboarding-art-icon);
      animation: grow var(--motion-spatial) both; transition: clip-path var(--motion-spatial);
    }
    .art.shown { clip-path: var(--shape-cookie); }
    @keyframes grow { from { transform: scale(var(--onboarding-arrive-scale)); opacity: 0; } }
    .panel { display: grid; grid-template-rows: auto 1fr auto; gap: var(--space-20); min-height: var(--onboarding-panel-min); padding: var(--space-24) var(--space-24) var(--space-20) var(--space-20); min-width: 0; }
    .top { display: flex; align-items: center; justify-content: space-between; gap: var(--space-12); }
    .dots { display: flex; align-items: center; gap: var(--space-6); margin: 0; padding: 0; list-style: none; }
    .dots li {
      width: var(--onboarding-dot-size); height: var(--onboarding-dot-size); border-radius: var(--shape-full); background: var(--onboarding-todo-bg);
      transition: width var(--motion-spatial), height var(--motion-spatial), clip-path var(--motion-spatial), background-color var(--motion-effects);
    }
    .dots li.past { background: var(--c-primary); }
    .dots li[aria-current] { width: var(--onboarding-dot-current); height: var(--onboarding-dot-current); background: var(--c-primary); clip-path: var(--shape-cookie); }
    .content { display: grid; gap: var(--space-16); align-content: start; min-width: 0; animation: enter var(--motion-spatial) both; }
    :host([data-back]) .content { animation-name: enter-back; }
    @keyframes enter { from { opacity: 0; transform: translateX(var(--onboarding-shift)); } }
    @keyframes enter-back { from { opacity: 0; transform: translateX(calc(-1 * var(--onboarding-shift))); } }
    h1 {
      margin: 0; font-size: var(--type-greeting-size); line-height: var(--type-greeting-line); font-weight: var(--weight-strong); letter-spacing: var(--tracking-display);
      outline: none;
    }
    .lead { margin: 0; font-size: var(--type-body-l-size); line-height: var(--type-body-l-line); color: var(--c-on-surface-variant); }
    .label { margin: var(--space-4) 0 0; font-size: var(--type-label-l-size); line-height: var(--type-label-l-line); font-weight: var(--weight-strong); }
    .actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: var(--space-8); }
    .actions .spacer { flex: 1; }
    .picks { display: grid; grid-template-columns: repeat(auto-fill, minmax(var(--onboarding-option-min), 1fr)); gap: var(--space-8); }
    .pick {
      all: unset; box-sizing: border-box; cursor: pointer; position: relative; display: flex; align-items: center; gap: var(--space-10);
      min-height: var(--onboarding-pick-height); padding: var(--space-8) var(--space-12); border-radius: var(--tile-radius);
      background: var(--tile-bg); color: var(--tile-fg); font-size: var(--type-label-l-size); line-height: var(--type-label-l-line); font-weight: var(--weight-strong);
      transition: background-color var(--motion-effects), color var(--motion-effects), transform var(--motion-spatial);
    }
    .pick:hover { background: color-mix(in srgb, currentColor var(--state-hover), var(--tile-bg)); }
    .pick:active { transform: scale(var(--press-scale)); }
    .pick:focus-visible { outline: var(--focus-width) solid var(--focus-color); outline-offset: var(--focus-offset); }
    .pick[aria-pressed="true"] { background: var(--tile-on-bg); color: var(--tile-on-fg); }
    .pick .icon {
      flex: none; width: var(--tile-icon-box); height: var(--tile-icon-box); display: grid; place-items: center; border-radius: var(--shape-full);
      background: var(--tile-icon-bg); color: var(--tile-icon-fg); --icon-size: var(--icon-m);
      transition: clip-path var(--motion-spatial), background-color var(--motion-effects), color var(--motion-effects);
    }
    .pick[aria-pressed="true"] .icon { background: var(--tile-icon-on-bg); color: var(--tile-icon-on-fg); clip-path: var(--shape-cookie); }
    .pick .name { min-width: 0; overflow-wrap: anywhere; hyphens: auto; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; overflow: hidden; }
    .badge {
      position: absolute; top: calc(-1 * var(--space-6)); right: calc(-1 * var(--space-6)); width: var(--onboarding-badge-size); height: var(--onboarding-badge-size);
      display: grid; place-items: center; background: var(--c-primary); color: var(--c-on-primary); clip-path: var(--shape-cookie);
      font-size: var(--type-label-m-size); font-weight: var(--weight-strong); animation: grow var(--motion-spatial) both;
    }
    .extras { display: grid; gap: var(--space-4); }
    .row { display: flex; align-items: center; justify-content: space-between; gap: var(--space-12); min-height: var(--target-min); }
    .row span { display: grid; }
    .row small { font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); color: var(--c-on-surface-variant); }
    .exercises { display: grid; gap: var(--space-10); margin: 0; padding: 0; list-style: none; }
    .summary { display: grid; gap: var(--space-6); margin: 0; padding: 0; list-style: none; }
    .summary li {
      display: flex; align-items: center; gap: var(--space-12); min-height: var(--next-icon-box); padding: var(--space-6) var(--space-12) var(--space-6) var(--space-6);
      border-radius: var(--tile-radius); background: var(--tile-bg); color: var(--tile-fg); font-size: var(--type-label-l-size); line-height: var(--type-label-l-line);
      animation: grow var(--motion-spatial) both;
    }
    .summary mh-icon {
      flex: none; width: var(--tile-icon-box); height: var(--tile-icon-box); display: grid; place-items: center; border-radius: var(--shape-full);
      background: var(--tile-icon-bg); color: var(--tile-icon-fg); --icon-size: var(--icon-m);
    }
    .exercise { display: flex; align-items: center; gap: var(--space-12); min-height: var(--target-min); font-size: var(--type-label-l-size); line-height: var(--type-body-l-line); }
    .check {
      flex: none; width: var(--onboarding-check-size); height: var(--onboarding-check-size); display: grid; place-items: center;
      background: var(--onboarding-todo-bg); color: var(--c-on-surface-variant); clip-path: var(--shape-circle); --icon-size: var(--icon-s);
      transition: clip-path var(--motion-spatial), background-color var(--motion-effects), color var(--motion-effects);
    }
    .exercise[data-done] .check { background: var(--onboarding-check-bg); color: var(--onboarding-check-fg); clip-path: var(--shape-cookie); }
    .exercise .number { font-weight: var(--weight-strong); }
    @media (prefers-reduced-motion: reduce) {
      .art.shown, .dots li[aria-current], .pick[aria-pressed="true"] .icon, .badge, .exercise[data-done] .check { clip-path: var(--shape-circle); }
    }
    @media (width < ${880}px) {
      .card { grid-template-columns: minmax(0, 1fr); }
      .stage { min-height: var(--onboarding-stage-phone); }
      .panel { min-height: 0; }
    }
    @media (width < ${600}px) {
      :host { padding: max(var(--space-12), env(safe-area-inset-top)) var(--space-12) max(var(--space-12), env(safe-area-inset-bottom)); place-items: start stretch; }
      .stage { padding: var(--space-12); }
      .panel { padding: var(--space-16) var(--space-12) var(--space-12); gap: var(--space-16); }
      h1 { font-size: var(--header-title-size); }
      .actions { position: sticky; bottom: 0; padding-top: var(--space-8); background: var(--section-bg); }
    }
  `];disconnectedCallback(){super.disconnectedCallback(),this.stopBuilding()}focus(e){this.shadowRoot?.querySelector(`h1`)?.focus(e)}stopBuilding(){this.buildTimer!==null&&clearTimeout(this.buildTimer),this.buildTimer=null}get shownMode(){let{mode:e}=this.choices;return e===`light`||e===`dark`?e:e===`sun`&&this.sunDark!==null?this.sunDark?`dark`:`light`:this.systemDark?`dark`:`light`}get file(){return y.find(e=>e.id===this.choices.theme)??y[0]}willUpdate(e){if(e.has(`step`)){if(this.toggleAttribute(`data-back`,this.back),this.step===`build`?this.startBuilding():this.stopBuilding(),this.step===`practice`&&!this.practice){let e=D(this.t,e=>{requestAnimationFrame(e)});e.onDone(t=>{this.done=e.done(),this.said=this.t(`onboarding.practice.told`,{what:this.exerciseWords(t)})}),this.practice=e,this.done=e.done()}this.asked=!1,this.hinted=!1,this.opened=!1}}startBuilding(){this.stopBuilding(),this.built=I(),this.built||(this.buildTimer=setTimeout(()=>{this.buildTimer=null,this.built=!0},P))}updated(e){let t=`${this.choices.seed} ${this.shownMode} ${this.phone}`;t!==this.drawn&&(x(this,v(S,{seed:this.choices.seed,mode:this.shownMode,density:this.phone?`phone`:`comfortable`},!1)),this.drawn=t),e.has(`step`)&&this.step===`welcome`&&requestAnimationFrame(()=>this.shadowRoot?.querySelector(`.art`)?.classList.add(`shown`)),e.has(`step`)&&e.get(`step`)!==void 0&&this.shadowRoot?.querySelector(`h1`)?.focus({preventScroll:!0})}change(e){let t=e.step??this.step;this.back=this.steps.indexOf(t)<this.steps.indexOf(this.step);let n={...this.choices,...e.choices};this.dispatchEvent(new CustomEvent(`onboarding-change`,{detail:{step:t,choices:n},bubbles:!0,composed:!0}))}go(e){let t=this.steps[this.steps.indexOf(this.step)+e];t&&this.change({step:t})}emit(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}columns(){let{snapshot:e}=this;if(!e)return{left:[],right:[]};let t=this.t.locale,n=this.step===`first`||this.step===`build`||this.step===`practice`?f(e,this.choices,{locale:t,today:this.t(`onboarding.today`),newId:e=>`${e}-preview`}):null,r;if(n)r={left:n.sections.filter(e=>e.column===`left`).map(z),right:n.sections.filter(e=>e.column===`right`).map(z)};else{let n=c(d(e,{grouping:this.choices.grouping,locale:t}),`preview`);r={left:n.left.map(B),right:n.right.map(B)}}return this.phone?{left:[...r.left,...r.right].slice(0,F),right:[]}:{left:r.left.slice(0,F),right:r.right.slice(0,F)}}modeName(e){return this.t(e===`sun`?`theme.mode.sun`:`theme.mode.${e}`)}renderBoard(){let{t:e}=this,t=this.file,n=e(`onboarding.preview`,{style:e(`theme.style.${t.id}`),colour:this.colourName(),mode:e(`theme.mode.${this.shownMode}`)});return s`<mh-mini-board .file=${t} seed=${this.choices.seed} mode=${this.shownMode} density=${this.phone?`phone`:this.choices.density}
      .columns=${this.columns()} label=${n} ?building=${this.step===`build`&&!this.built}></mh-mini-board>`}renderStage(){return this.step===`welcome`?s`<div class="art" aria-hidden="true"><mh-icon name="check" filled></mh-icon></div>`:this.step===`practice`?s`<mh-practice-tiles .practice=${this.practice} density=${this.phone?`phone`:`comfortable`} .file=${this.file} seed=${this.choices.seed} mode=${this.shownMode}
        @practice-ask=${()=>{this.asked=!0}} @practice-hint=${()=>{this.hinted=!0}} @practice-open=${()=>{this.opened=!0}}></mh-practice-tiles>`:this.renderBoard()}heading(e,t){return s`<h1 tabindex="-1" aria-describedby="where">${this.t(e)}</h1>${t?s`<p class="lead">${this.t(t)}</p>`:o}`}renderLook(){let{t:e}=this,t=y.map(t=>({id:t.id,label:e(`theme.style.${t.id}`),note:e(`onboarding.look.${t.id}`),file:t,seed:this.choices.seed,mode:this.shownMode}));return s`${this.heading(`onboarding.look.title`,`onboarding.look.text`)}
      <mh-look-picker .options=${t} value=${this.choices.theme} label=${e(`theme.style`)}
        @change=${e=>{e.stopPropagation(),this.change({choices:{theme:e.detail.value}})}}></mh-look-picker>
      <p class="label">${e(`theme.seed`)}</p>
      <mh-swatch-group .t=${e} label=${e(`theme.seed`)} .presets=${this.presets} .value=${this.choices.seed}
        @change=${e=>{e.stopPropagation(),this.change({choices:{seed:e.detail.seed}})}}></mh-swatch-group>`}renderLight(){let{t:e}=this,t=[`auto`,`sun`,`light`,`dark`].map(e=>({id:e,label:this.modeName(e)}));return s`${this.heading(`onboarding.light.title`,this.phone?`onboarding.light.textPhone`:`onboarding.light.text`)}
      <mh-radio-list .options=${t} value=${this.choices.mode} label=${e(`theme.mode`)}
        @change=${e=>{e.stopPropagation(),this.change({choices:{mode:e.detail.value}})}}></mh-radio-list>
      ${this.choices.mode===`sun`&&this.sunDark===null?s`<mh-note icon="info">${e(`theme.mode.sunUnknown`)}</mh-note>`:o}
      ${this.phone?o:s`<p class="label">${e(`theme.density`)}</p>
        <mh-choice-group data-density label=${e(`theme.density`)} value=${this.choices.density} .options=${[{id:`comfortable`,label:e(`theme.density.comfortable`),icon:`view_agenda`},{id:`compact`,label:e(`theme.density.compact`),icon:`density_small`}]} @change=${e=>{e.stopPropagation(),this.change({choices:{density:e.detail.value}})}}></mh-choice-group>`}`}renderLayout(){let{t:e}=this,t=this.snapshot?m(this.snapshot,`zone`,e.locale).flatMap(e=>e.icon&&b(e.icon)?[e.icon]:[]):[],n=[{id:`type`,label:e(`onboarding.layout.type`),note:e(`onboarding.layout.typeText`),icons:[`lightbulb`,`thermostat`,`blinds`]},{id:`zone`,label:e(`onboarding.layout.zone`),note:e(`onboarding.layout.zoneText`),icons:[...new Set([...t,`weekend`,`bed`,`countertops`])].slice(0,3)}];return s`${this.heading(`onboarding.layout.title`,`onboarding.layout.text`)}
      <mh-layout-picker .options=${n} value=${this.choices.grouping} label=${e(`onboarding.layout.title`)}
        @change=${e=>{e.stopPropagation(),e.detail.value!==this.choices.grouping&&this.change({choices:{grouping:e.detail.value,first:[]}})}}></mh-layout-picker>
      <div class="row"><span>${e(`settings.roomsSwitch`)}<small>${e(`settings.roomsHelp`)}</small></span>
        <mh-switch label=${e(`settings.roomsSwitch`)} ?checked=${this.choices.rooms}
          @change=${e=>{e.stopPropagation(),this.change({choices:{rooms:e.detail.checked}})}}></mh-switch></div>`}optionName(e){return e.kind===`energy`?e.hero&&e.hero!==`own`?this.t(`hero.${e.hero}`):this.t(`onboarding.first.energy`):e.name?e.name:e.sectionKind===`own`?this.t(`rooms.none`):this.t(`section.${e.sectionKind}`)}optionIcon(e){return e.kind===`energy`?L[e.hero??`own`]??`bolt`:R(e.icon,r(e.sectionKind??`other`))}togglePick(e){let{first:t}=this.choices;this.change({choices:{first:t.includes(e)?t.filter(t=>t!==e):[...t,e]}})}toggleExtra(e,t){let n=t?[...new Set([...this.choices.extras,e])]:this.choices.extras.filter(t=>t!==e);this.change({choices:{extras:[`weather`,`energy`].filter(e=>n.includes(e))}})}renderFirst(){let{t:e}=this,t=this.snapshot?m(this.snapshot,this.choices.grouping,e.locale):[],n=[`weather`,`energy`].filter(e=>this.extras.includes(e)),r={weather:[`onboarding.first.weather`,`onboarding.first.weatherHelp`],energy:[`onboarding.first.energyWidget`,`onboarding.first.energyWidgetHelp`]};return s`${this.heading(`onboarding.first.title`,this.choices.grouping===`zone`?`onboarding.first.textRooms`:`onboarding.first.text`)}
      <div class="picks" role="group" aria-label=${e(`onboarding.first.group`)}>${t.map(t=>{let n=this.choices.first.indexOf(t.id)+1,r=this.optionName(t);return s`<button class="pick" data-pick=${t.id} aria-pressed=${n>0?`true`:`false`} aria-label=${n>0?e(`onboarding.first.place`,{name:r,n}):r}
          @click=${()=>this.togglePick(t.id)}><span class="icon" aria-hidden="true"><mh-icon name=${this.optionIcon(t)}></mh-icon></span><span class="name">${r}</span>
          ${n>0?s`<span class="badge" aria-hidden="true">${n}</span>`:o}</button>`})}</div>
      ${this.choices.first.length===0?s`<p class="lead">${e(`onboarding.first.none`)}</p>`:o}
      ${n.length===0?o:s`<p class="label">${e(`onboarding.first.extras`)}</p><div class="extras">${n.map(t=>s`<div class="row">
        <span>${e(r[t][0])}<small>${e(r[t][1])}</small></span>
        <mh-switch label=${e(r[t][0])} ?checked=${this.choices.extras.includes(t)}
          @change=${e=>{e.stopPropagation(),this.toggleExtra(t,e.detail.checked)}}></mh-switch></div>`)}</div>`}`}colourName(){let e=this.presets.find(e=>e.seed.toLowerCase()===this.choices.seed.toLowerCase());return e?this.t(`theme.seed.${e.id}`):this.t(`onboarding.summary.ownColour`)}renderSummary(){let{t:e,choices:t}=this,n=this.colourName(),r=this.snapshot?m(this.snapshot,t.grouping,e.locale):[],i=t.first.flatMap(e=>r.filter(t=>t.id===e)).map(e=>this.optionName(e)),a=t.extras.filter(e=>this.extras.includes(e)).map(t=>e(t===`weather`?`onboarding.first.weather`:`onboarding.first.energyWidget`)),o=t=>new Intl.ListFormat(e.locale,{type:`conjunction`}).format(t),c=[[`palette`,`${e(`theme.style.${this.file.id}`)}, ${n}`],[this.shownMode===`dark`?`dark_mode`:`light_mode`,this.modeName(t.mode)],[t.grouping===`zone`?`meeting_room`:`category`,e(t.grouping===`zone`?`onboarding.layout.zone`:`onboarding.layout.type`)],...i.length>0?[[`star`,e(`onboarding.summary.first`,{names:o(i)})]]:[],...a.length>0?[[`widgets`,e(`onboarding.summary.extras`,{names:o(a)})]]:[]];return s`<ul class="summary" aria-label=${e(`onboarding.summary.label`)}>${c.map(([e,t])=>s`<li><mh-icon name=${e}></mh-icon><span>${t}</span></li>`)}</ul>`}renderBuild(){return this.built?s`${this.heading(`onboarding.build.done`,`onboarding.build.text`)}${this.renderSummary()}`:s`${this.heading(`onboarding.build.title`,null)}`}exerciseWords(e){let{t}=this;return t(e===`tap`?`onboarding.practice.tap`:e===`dim`?this.phone?`onboarding.practice.dimPhone`:this.touch?`onboarding.practice.dimTouch`:`onboarding.practice.dimPointer`:this.touch?`onboarding.practice.lock`:`onboarding.practice.lockPointer`)}renderPractice(){let{t:e}=this,t=this.done.tap&&this.done.dim&&this.done.lock;return s`${this.heading(`onboarding.practice.title`,`onboarding.practice.text`)}
      <ol class="exercises">${[`tap`,`dim`,`lock`].map((t,n)=>{let r=this.done[t],i=this.exerciseWords(t);return s`<li class="exercise" ?data-done=${r}>
          <span class="check" aria-hidden="true">${r?s`<mh-icon name="check"></mh-icon>`:s`<span class="number">${n+1}</span>`}</span><span class="say">${i}</span>
          <span class="unseen">${e(r?`onboarding.practice.done`:`onboarding.practice.todo`)}</span></li>`})}</ol>
      ${this.asked&&!this.done.lock?s`<mh-note icon="lock" role="status">${e(`onboarding.practice.lockWhy`)}</mh-note>`:o}
      ${this.hinted&&!this.done.dim?s`<mh-note icon="touch_app" role="status">${e(this.phone?`onboarding.practice.dimPhone`:`onboarding.practice.dimTouch`)}</mh-note>`:o}
      ${this.opened?s`<mh-note icon="open_in_new" role="status">${e(`onboarding.practice.open`)}</mh-note>`:o}
      ${t?s`<mh-note icon="check_circle" tone="ok" role="status">${e(`onboarding.practice.allDone`)}</mh-note>`:o}`}renderContent(){switch(this.step){case`welcome`:return this.heading(`onboarding.welcome.title`,`onboarding.welcome.text`);case`look`:return this.renderLook();case`light`:return this.renderLight();case`layout`:return this.renderLayout();case`first`:return this.renderFirst();case`build`:return this.renderBuild();case`practice`:return this.renderPractice()}}renderActions(){let{t:e}=this;return this.step===`welcome`?s`<mh-button ?busy=${!this.ready} @click=${()=>{this.ready&&this.go(1)}}>${e(`onboarding.welcome.start`)}</mh-button>`:this.step===`build`?this.built?s`<mh-button variant="text" @click=${()=>this.emit(`onboarding-finish`)}>${e(`onboarding.practice.finish`)}</mh-button>
        <mh-button @click=${()=>this.go(1)}>${e(`onboarding.build.practice`)}</mh-button>`:o:this.step===`practice`?s`<mh-button @click=${()=>this.emit(`onboarding-finish`)}>${e(`onboarding.practice.finish`)}</mh-button>`:s`<mh-button variant="text" @click=${()=>this.go(-1)}>${e(`onboarding.back`)}</mh-button><span class="spacer"></span>
      <mh-button @click=${()=>this.go(1)}>${e(`onboarding.next`)}</mh-button>`}render(){let{t:e}=this,t=this.steps.indexOf(this.step);return s`<div class="card" role="region" aria-label=${e(`onboarding.label`)}>
      <div class="stage"><div class="drift" aria-hidden="true"></div>${this.renderStage()}</div>
      <div class="panel">
        <div class="top">
          <ol class="dots" aria-hidden="true">${this.steps.map((e,n)=>s`<li data-step=${e} class=${n<t?`past`:``} aria-current=${n===t?`step`:o}></li>`)}</ol>
          <mh-button variant="text" small @click=${()=>this.emit(`onboarding-skip`)}>${e(`onboarding.skip`)}</mh-button>
        </div>
        ${p(this.step,s`<div class="content">${this.renderContent()}</div>`)}
        <div class="actions">${this.renderActions()}</div>
      </div>
      <p class="unseen" id="where">${e(`onboarding.step`,{n:t+1,count:this.steps.length})}</p>
      <p class="unseen" aria-live="polite">${this.step===`practice`?this.said:``}</p>
    </div>`}};customElements.get(`mh-onboarding`)||customElements.define(`mh-onboarding`,H);export{P as BUILD_MS,V as MhLayoutPicker,H as MhOnboarding};