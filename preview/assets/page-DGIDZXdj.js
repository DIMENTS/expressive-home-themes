import{$a as e,Ja as t,Pi as n,Ui as r,Wi as i,Ya as a,Za as o,eo as s,yi as c}from"./start-D_It4lNq.js";import{do as l}from"./basis-DXX6KgZ5.js";var u=class extends t{static properties={ctx:{attribute:!1},tiles:{attribute:!1},editing:{type:Boolean},nameOf:{attribute:!1},dragged:{attribute:!1},landing:{attribute:!1},free:{type:Number}};made=new Map;constructor(){super(),this.tiles=[],this.editing=!1,this.nameOf=()=>``,this.dragged=null,this.landing=null,this.free=0}static styles=[i,e`
    :host {
      display: block; box-sizing: border-box; height: 100%; min-height: 0; overflow: hidden auto; overscroll-behavior-y: contain; scrollbar-width: none;
      --tile-gap: var(--page-tile-gap); --tile-pad: var(--page-tile-pad); --tile-icon-box: var(--page-tile-icon-box); --tile-height: 0px;
      --slider-height: var(--page-slider-height); --widget-note-lines: 1; --widget-note-wide-lines: 1;
    }
    .grid {
      box-sizing: border-box; height: 100%; display: grid; gap: var(--page-tile-gap);
      grid-template: repeat(3, minmax(var(--page-row-min), 1fr)) / repeat(2, minmax(0, 1fr)); grid-auto-rows: minmax(var(--page-row-min), 1fr);
    }
    :host { padding: var(--space-4); margin: calc(-1 * var(--space-4)); }
    .place { min-width: 0; min-height: 0; display: grid; }
    .place > * { min-width: 0; min-height: 0; height: 100%; }
    .place { position: relative; }
    button { all: unset; box-sizing: border-box; cursor: pointer; -webkit-tap-highlight-color: transparent; border-radius: var(--tile-radius); ${r} }
    button:focus-visible { outline: var(--focus-width) solid var(--focus-color); outline-offset: calc(-1 * var(--focus-width)); }
    .take { position: absolute; inset: 0; cursor: grab; box-shadow: inset 0 0 0 var(--edit-ring-width) var(--edit-tile-ring); -webkit-user-select: none; user-select: none; }
    .dragged { opacity: var(--state-disabled-content); }
    .before::before { content: ''; position: absolute; z-index: var(--layer-tile-resize); inset: 0 auto 0 calc(-1 * var(--space-4)); width: calc(3 * var(--edit-ring-width)); border-radius: var(--shape-full); background: var(--c-primary); }
    .add { display: grid; place-items: center; border: var(--edit-ring-width) dashed var(--c-outline-variant); color: var(--c-on-surface-variant); --icon-size: var(--icon-l); }
    .wide { grid-column: span 2; }
    .two { grid-row: span 2; }
    .three { grid-row: span 3; }
  `];willUpdate(e){if(!e.has(`tiles`))return;let t=new Set(this.tiles.map(e=>e.id));for(let e of[...this.made.keys()])t.has(e)||this.made.delete(e)}letGo(){for(let e of this.made.values())e.letGo()}boxes(){return new Map([...this.shadowRoot.querySelectorAll(`.place`)].map(e=>[e.dataset.place,e.getBoundingClientRect()]))}focusTile(e){let t=[...this.shadowRoot.querySelectorAll(`.place`)].find(t=>t.dataset.place===e)?.querySelector(`.take`);return t?.focus(),t!=null}emit(e,t={}){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}tileFor(e){let t=e.kind===`sensor`&&(e.rows??1)<2?`phone`:`comfortable`,r=this.made.get(e.id);return(!r||r.hasUpdated&&r.spec.kind!==e.kind)&&(r=s(e,this.ctx,t),r.setAttribute(`exportparts`,n),r.dataset.tileId=e.id,this.made.set(e.id,r)),r.density!==t&&(r.density=t),r.spec!==e&&(r.spec=e),r.ctx!==this.ctx&&(r.ctx=this.ctx),r.inert=this.editing,r.onWall!==this.editing&&(r.onWall=this.editing,r.requestUpdate()),r}render(){return this.ctx?o`<div class="grid">${c(this.tiles,e=>e.id,e=>{let{cols:t,rows:n}=l({id:e.id,spec:e,size:e.size,...e.cols===void 0?{}:{cols:e.cols},...e.rows===void 0?{}:{rows:e.rows}});return o`<div class="place ${t>1?`wide`:``} ${n===2?`two`:n===3?`three`:``} ${this.dragged===e.id?`dragged`:``} ${this.landing===e.id?`before`:``}" data-place=${e.id}>${this.tileFor(e)}${this.editing?o`<button type="button" class="take" aria-haspopup="menu" aria-label=${this.ctx.t(`edit.tile.open`,{name:this.nameOf(e.id)})} @click=${t=>this.emit(`page-tile`,{id:e.id,pointed:t.detail>0})}
          @pointerdown=${t=>this.emit(`page-down`,{id:e.id,event:t})} @contextmenu=${e=>e.preventDefault()}></button>`:a}</div>`})}${Array.from({length:this.free},()=>o`<button type="button" class="add" aria-label=${this.ctx.t(`edit.addTile`)} @click=${()=>this.emit(`page-add`)}><mh-icon name="add"></mh-icon></button>`)}</div>`:a}};customElements.get(`mh-page`)||customElements.define(`mh-page`,u);