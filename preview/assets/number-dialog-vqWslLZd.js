import{$a as e,Ja as t,Kn as n,Un as r,Wi as i,Wn as a,Za as o}from"./start-D_It4lNq.js";var s=class extends t{static properties={t:{attribute:!1},open:{type:Boolean},heading:{type:String},value:{type:Number},typed:{state:!0}};byHand=!1;static styles=[i,e`
    :host { display: contents; }
    .form { display: grid; gap: var(--space-16); --field-bg: var(--c-surface); }
    .help { margin: 0; color: var(--c-on-surface-variant); font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); }
  `];constructor(){super(),this.t=void 0,this.open=!1,this.heading=``,this.value=0,this.typed=``}format(e){return new Intl.NumberFormat(this.t.locale,{maximumFractionDigits:6,useGrouping:!1}).format(e)}willUpdate(e){(e.has(`open`)||e.has(`value`))&&this.open&&this.t!==void 0&&(this.typed=this.format(this.value),this.byHand=!1)}read(){return this.byHand&&r(this.typed)?null:a(this.typed)}step(e){let t=this.read()??this.value;this.typed=this.format(n(t,e)),this.byHand=!1}done(){let e=this.read();e!==null&&this.dispatchEvent(new CustomEvent(`done`,{detail:{value:e},bubbles:!0,composed:!0}))}cancel(e){e?.stopPropagation(),this.dispatchEvent(new CustomEvent(`cancel`,{bubbles:!0,composed:!0}))}render(){if(!this.t)return o``;let{t:e}=this,t=this.read(),n=t===null?`–`:this.format(t);return o`<mh-dialog form ?open=${this.open} heading=${this.heading} @cancel=${e=>this.cancel(e)}>
      <div class="form">
        <mh-stepper large data-autofocus value=${n} spoken=${e(`numberDialog.spoken`,{name:this.heading,value:n})}
          less=${e(`numberDialog.lower`,{name:this.heading})} more=${e(`numberDialog.higher`,{name:this.heading})}
          @step=${e=>{e.stopPropagation(),this.step(e.detail.steps)}}></mh-stepper>
        <mh-text-field decimals label=${e(`numberDialog.type`)} .value=${this.typed} state=${t===null?`error`:`idle`} help=${t===null?e(this.byHand&&r(this.typed)?`numberDialog.grouped`:`numberDialog.invalid`):``}
          @input=${e=>{e.stopPropagation(),this.typed=e.detail.value,this.byHand=!0}}
          @submit=${e=>{e.stopPropagation(),this.done()}}></mh-text-field>
        <p class="help">${e(`logicWidget.flowNote`)}</p>
      </div>
      <mh-button slot="actions" variant="text" @click=${e=>this.cancel(e)}>${e(`section.dialog.cancel`)}</mh-button>
      <mh-button slot="actions" ?disabled=${t===null} @click=${()=>this.done()}>${e(`numberDialog.done`)}</mh-button>
    </mh-dialog>`}};customElements.get(`mh-number-dialog`)||customElements.define(`mh-number-dialog`,s);export{s as MhNumberDialog};