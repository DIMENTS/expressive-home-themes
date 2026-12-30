import{$a as e,Ja as t,Wi as n,Ya as r,Za as i,in as a,rn as o,u as s}from"./start-D_It4lNq.js";import{Iu as c,Kr as l,Wl as u,td as d}from"./basis-DXX6KgZ5.js";import{tt as f}from"./windows-DVmN3uKL.js";var p=class extends t{static properties={t:{attribute:!1},open:{type:Boolean},name:{type:String},theme:{attribute:!1},themes:{attribute:!1},role:{type:String},seed:{type:String},mode:{type:String},files:{attribute:!1},backdrop:{attribute:!1},reachable:{attribute:!1}};constructor(){super(),this.t=d,this.open=!1,this.name=``,this.theme=null,this.themes=u,this.role=`edit`,this.seed=``,this.mode=`light`,this.backdrop=null,this.reachable=!0}static styles=[n,s,e`
    .stack { display: grid; gap: var(--space-20); }
    .line { margin: var(--space-8) var(--space-4) 0; font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); color: var(--c-on-surface-variant); }
    .row > mh-icon { flex: none; color: var(--c-on-surface-variant); --icon-size: var(--icon-l); }
    .row > .label { overflow-wrap: anywhere; }
  `];get shownFiles(){return this.open?this.files:void 0}tell(e){this.dispatchEvent(new CustomEvent(`board-theme`,{detail:{theme:e},bubbles:!0,composed:!0}))}renderBackdrop(){let{t:e,files:t,backdrop:n}=this;if(!t||t.source.where===`none`)return r;let a=e(`backdrop.title`);return i`<section class="backdrop"><h3>${a}</h3><div class="row"><mh-icon name="wallpaper"></mh-icon>
      <span class="label">${n===null?e(`backdrop.noPhoto`):f(t,n)?.name??c(n)}</span>
      ${this.reachable?i`<mh-button variant="tonal" small label=${e(`valueSlots.changeOf`,{name:a})}
        @click=${()=>{this.dispatchEvent(new CustomEvent(`open-backdrop`,{detail:{kind:`board`},bubbles:!0,composed:!0}))}}>${e(`tileSettings.change`)}</mh-button>`:r}</div></section>`}render(){let e=this.t,t=this.role===`own`?e(`boardLook.likeOthers`):e(`boardLook.likeHouse`);return i`<mh-sheet .t=${e} ?open=${this.open} heading=${e(`boardLook.title`,{name:this.name})} icon="palette"
      @close=${e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0}))}}>
      <div class="stack"><section><h3>${e(`boardLook.look`)}</h3>
        <mh-choice-group label=${e(`boardLook.look`)} .value=${this.theme===null?`house`:`own`}
          .options=${[{id:`house`,label:t,icon:`home`},{id:`own`,label:e(`boardLook.own`),icon:`palette`}]}
          @change=${e=>{e.stopPropagation(),this.tell(e.detail.value===`house`?null:this.theme??`rustig`)}}></mh-choice-group>
        <p class="line">${e(this.role===`own`?`boardLook.helpOwn`:`boardLook.help`)}</p></section>
      ${this.theme===null?r:i`<section><h3>${e(`theme.style`)}</h3>
        <mh-look-picker label=${e(`theme.style`)} .value=${this.theme} .files=${this.shownFiles}
          .options=${this.themes.map(t=>({id:t.id,label:o(t,e),note:a(t,this.role,e),file:t,seed:l(t,this.seed)??this.seed,mode:this.mode}))}
          @change=${e=>{e.stopPropagation(),this.tell(e.detail.value)}}></mh-look-picker></section>`}
      ${this.renderBackdrop()}
      </div></mh-sheet>`}};customElements.get(`mh-board-look-panel`)||customElements.define(`mh-board-look-panel`,p);export{p as MhBoardLookPanel};