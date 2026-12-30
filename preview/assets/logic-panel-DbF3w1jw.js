import{$a as e,Bn as t,Gn as n,Hn as r,Ja as i,Oa as a,Vn as o,Wi as s,Ya as c,Za as l,qn as u,u as d}from"./start-D_It4lNq.js";var f=class extends i{static properties={ctx:{attribute:!1},spec:{attribute:!1},read:{state:!0}};stops=[];setting=new t(this);static styles=[s,d,r,e`
    :host { display: contents; }
    .row { min-height: var(--target-min); }
    .row .what { flex: 1; min-width: 0; overflow-wrap: anywhere; font-size: var(--type-label-l-size); line-height: var(--type-label-l-line); }
    .row .value { max-width: 50%; text-align: end; font-size: var(--type-label-l-size); line-height: var(--type-label-l-line); }
    .stale { opacity: var(--state-disabled-content); }
    .help { margin: var(--space-16) var(--space-4) 0; font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); color: var(--c-on-surface-variant); }
  `];constructor(){super(),this.ctx=void 0,this.spec=null,this.read=null}disconnectedCallback(){super.disconnectedCallback(),this.stopListening()}stopListening(){for(let e of this.stops)e();this.stops=[]}willUpdate(){if(!(this.spec!==null&&this.ctx!==void 0&&this.isConnected)){this.stopListening(),this.read=null;return}let e=this.ctx.widgets?.variables;this.stops.length>0||!e||(this.stops=[e.listen(e=>{this.setting.heard(e),this.read=e})])}close(){this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0}))}render(){if(!this.ctx)return c;let{t:e}=this.ctx,t=this.spec&&this.read?.value?this.setting.apply(n(this.read.value,this.spec.settings)):[],r=this.spec?.settings.adjust===!0,i=r&&(this.ctx.status().missingWidgets??[]).includes(`changeLogic`);return l`<mh-sheet .t=${e} ?open=${this.spec!==null} icon="tune" heading=${this.spec?this.spec.label??a(this.spec,e):e(`widget.logic`)}
        @close=${e=>{e.stopPropagation(),this.close()}}>
      <div class="rows${this.read?.error?` stale`:``}">${t.map(t=>l`<div class="row" part="variable">
        <span class="what">${u(t,e)}</span>${o(this.ctx,t,{adjust:r,setting:this.setting})}</div>`)}</div>
      ${i?l`<p class="help">${e(`logicWidget.noChangeRight`)}</p>`:r?l`<p class="help">${e(`logicWidget.flowNoteAll`)}</p>`:c}
    </mh-sheet>`}};customElements.get(`mh-logic-panel`)||customElements.define(`mh-logic-panel`,f);export{f as MhLogicPanel};