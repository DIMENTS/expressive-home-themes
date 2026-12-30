import{$a as e,$r as t,Ca as n,Ja as r,Oa as i,Wi as a,Ya as o,Za as s,_r as c,ei as l,u}from"./start-D_It4lNq.js";var d=class extends r{static properties={ctx:{attribute:!1},spec:{attribute:!1}};stops=[];listenedIds=``;static styles=[a,u,e`
    :host { display: contents; }
    section + section { margin-top: var(--space-16); }
    button.device { width: 100%; border: 0; font: inherit; color: inherit; text-align: start; cursor: pointer; }
    button.device:hover { background: color-mix(in srgb, currentColor var(--state-hover), var(--sheet-row-bg)); }
    button.device:focus-visible { outline: var(--focus-width) solid var(--focus-color); outline-offset: var(--focus-offset); }
    .badge { flex: none; width: var(--tile-icon-box); height: var(--tile-icon-box); display: grid; place-items: center; border-radius: var(--shape-full);
      background: var(--tile-warn-bg); color: var(--tile-warn-fg); --icon-size: var(--icon-m); }
    .text { display: grid; gap: var(--space-2); flex: 1; min-width: 0; }
    .name { font-size: var(--type-label-l-size); line-height: var(--type-label-l-line); font-weight: var(--weight-strong); overflow-wrap: anywhere; }
    .where { font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); color: var(--c-on-surface-variant); overflow-wrap: anywhere; }
    .where:empty { display: none; }
    .reason { flex: none; font-size: var(--type-label-m-size); line-height: var(--type-label-m-line); font-weight: var(--weight-strong); font-variant-numeric: tabular-nums; }
    .help { margin: var(--space-16) var(--space-4) 0; font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); color: var(--c-on-surface-variant); }
  `];constructor(){super(),this.ctx=void 0,this.spec=null}disconnectedCallback(){super.disconnectedCallback(),this.stopListening()}stopListening(){for(let e of this.stops)e();this.stops=[],this.listenedIds=``}listen(){let e=this.spec!==null&&this.ctx!==void 0&&this.isConnected,t=e?this.ctx.store.getDevices().map(e=>e.id):[],n=e?`open\n${t.join(`
`)}`:``;if(n===this.listenedIds||(this.stopListening(),!e))return;let r=()=>this.requestUpdate();this.stops=[this.ctx.store.subscribeStructure(r),...t.map(e=>this.ctx.store.subscribeDevice(e,r))],this.listenedIds=n}connectedCallback(){super.connectedCallback(),this.requestUpdate()}willUpdate(){this.listen()}close(){this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0}))}open(e){this.close(),this.ctx.actions.openDevice(e)}row(e){let{t}=this.ctx,{device:r}=e,i=[r.zoneId&&this.ctx.store.getSnapshot()?.zones[r.zoneId]?.name||``,e.message?t(`care.homeySays`,{message:e.message}):``].filter(Boolean).join(` · `),a=e.reason===`unavailable`?t(`care.unavailable`):e.level===null?t(`care.flatShort`):t(`widget.setting.percent`,{n:e.level}),o=n({kind:`generic`,id:`${r.id}:care`,deviceId:r.id,size:`single`,capabilityId:null},r);return s`<button type="button" class="row device" @click=${()=>this.open(r.id)}>
      <span class="badge" aria-hidden="true"><mh-icon name=${o}></mh-icon></span>
      <span class="text"><span class="name">${r.name.trim()||t(`tile.unnamed`)}</span><span class="where">${i}</span></span>
      <span class="reason">${a}</span><mh-icon name="chevron_right" aria-hidden="true"></mh-icon></button>`}group(e,t,n){let r=n.filter(t=>t.reason===e);return r.length===0?o:s`<section class=${e} aria-label=${t}><h3>${t}</h3><div class="rows">${r.map(e=>this.row(e))}</div></section>`}render(){if(!this.ctx)return o;let{t:e}=this.ctx,n=this.spec?l(this.spec.settings):null,r=this.spec&&n?t(this.ctx.store.getDevices(),n):[];return s`<mh-sheet .t=${e} ?open=${this.spec!==null} icon="battery_alert" heading=${this.spec?i(this.spec,e):e(`widget.care`)}
        subheading=${r.length===0?e(`care.fine`):c(r,e)} @close=${e=>{e.stopPropagation(),this.close()}}>
      ${this.group(`unavailable`,e(`care.unavailable`),r)}
      ${this.group(`battery`,e(`care.groupBattery`,{n:n?.below??0}),r)}
      <p class="help">${e(`care.help`)}</p>
    </mh-sheet>`}};customElements.get(`mh-care-panel`)||customElements.define(`mh-care-panel`,d);export{d as MhCarePanel};