import{$a as e,Ca as t,E as n,Ja as r,Wi as i,Ya as a,Za as o,yi as s}from"./start-D_It4lNq.js";import{vo as c}from"./basis-DXX6KgZ5.js";import{bt as l}from"./windows-DVmN3uKL.js";var u=class extends r{static properties={open:{type:Boolean},ctx:{attribute:!1},news:{attribute:!1},sections:{attribute:!1},sectionName:{attribute:!1},placing:{state:!0}};constructor(){super(),this.open=!1,this.news=[],this.sections=[],this.sectionName=()=>``,this.placing=null}static styles=[i,l,e`
    .row { flex-wrap: wrap; padding: var(--space-4) var(--space-8) var(--space-8) 0; }
    .row > .row-main { flex: 1 1 100%; }
    .actions { display: flex; flex-wrap: wrap; gap: var(--space-4); margin-left: auto; }
    .hint { margin: 0 0 0 var(--space-16); font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); color: var(--c-on-surface-variant); }
    button.row-main { width: 100%; border-radius: var(--sheet-row-radius); background: var(--sheet-row-bg); --icon-size: var(--icon-l); }
    button.row-main > mh-icon { color: var(--c-on-surface-variant); }
  `];willUpdate(e){(e.has(`open`)||!this.news.some(e=>e.ref===this.placing))&&(this.placing=null)}dealtWith=null;updated(e){if(!e.has(`news`)||!this.open)return;let t=[...this.shadowRoot.querySelectorAll(`.row[data-ref]`)],n=this.dealtWith===null?void 0:t[Math.min(this.dealtWith,t.length-1)];this.dealtWith=null,n?.querySelector(`mh-button`)?.focus(),this.shadowRoot.querySelector(`mh-sheet`)?.keepFocus()}emit(e,t){t&&(e===`place`||e===`skip`)&&(this.dealtWith=this.news.findIndex(e=>e.ref===t.ref)),this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}iconOf(e){let n=e.kind===`device`?this.ctx.store.getDevice(e.ref):void 0;return n?t(c(n)[0],n):`play_arrow`}renderItem(e){let{t}=this.ctx;return o`<div class="row" data-ref=${e.ref}>
      <span class="row-main"><span class="icon"><mh-icon name=${this.iconOf(e)}></mh-icon></span><span class="text">${e.name}<small>${n(e,e.room?.name??this.sectionName(e.suggest),t)}</small></span></span>
      <div class="actions">
        <mh-button variant="tonal" small @click=${()=>this.emit(`place`,{ref:e.ref,sectionId:null})}>${t(`news.add`)}</mh-button>
        <mh-button variant="text" small @click=${()=>{this.placing=e.ref}}>${t(`news.elsewhere`)}</mh-button>
        <mh-button variant="text" small @click=${()=>this.emit(`skip`,{ref:e.ref})}>${t(`news.skip`)}</mh-button>
      </div>
    </div>`}renderPlaces(e){let{t}=this.ctx,n=e=>()=>{this.placing=null,e()};return o`<div class="list">
      ${this.sections.map(t=>o`<button class="row-main" @click=${n(()=>this.emit(`place`,{ref:e.ref,sectionId:t.id}))}><mh-icon name=${t.icon}></mh-icon><span class="text">${t.title}</span></button>`)}
      <button class="row-main" @click=${n(()=>this.emit(`new-section`,{ref:e.ref}))}><mh-icon name="add"></mh-icon><span class="text">${t(`news.newSection`)}</span></button>
    </div>`}renderList(){let{t:e}=this.ctx;return o`<div class="list">${s(this.news,e=>e.ref,e=>this.renderItem(e))}</div>
      <section><mh-button block @click=${()=>this.emit(`place-all`)}>${e(`news.addAll`)}</mh-button></section>
      <p class="hint">${e(`news.skipHint`)}</p>`}render(){let{t:e}=this.ctx,t=this.news.find(e=>e.ref===this.placing);return o`<mh-sheet .t=${e} ?open=${this.open} .back=${t!==void 0} icon="add" heading=${t?e(`news.placeTitle`,{name:t.name}):e(`news.panelTitle`)}
        subheading=${t?``:e(this.news.every(e=>e.kind===`device`)?`news.panelCount`:`news.panelCountMixed`,{count:this.news.length})}
        @back=${e=>{e.stopPropagation(),this.placing=null}}
        @close=${e=>{e.stopPropagation(),this.emit(`close`)}}>
      ${this.open?t?this.renderPlaces(t):this.renderList():a}
    </mh-sheet>`}};customElements.get(`mh-news-panel`)||customElements.define(`mh-news-panel`,u);export{u as MhNewsPanel};