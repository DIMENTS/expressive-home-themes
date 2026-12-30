import{$a as e,Ja as t,Wi as n,Ya as r,Za as i,u as a}from"./start-D_It4lNq.js";import{hi as o,td as s}from"./basis-DXX6KgZ5.js";var c=[1,2,3,4],l=[`br`,`bl`,`tr`,`tl`],u=class extends t{static properties={open:{type:Boolean},boardName:{type:String},arrangement:{attribute:!1},isOverview:{type:Boolean},automatic:{type:Boolean},full:{type:String},t:{attribute:!1}};constructor(){super(),this.open=!1,this.boardName=``,this.arrangement=null,this.isOverview=!1,this.automatic=!1,this.full=`none`,this.t=s}static styles=[n,a,e`
    .stack { display: grid; gap: var(--space-20); }
    .line { margin: var(--space-8) var(--space-4) 0; font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); color: var(--c-on-surface-variant); }
  `];emit(e){this.dispatchEvent(new CustomEvent(`set-arrangement`,{detail:{arrangement:e},bubbles:!0,composed:!0}))}chooseKind(e){e===`standard`?this.emit(null):e===`grid`?this.emit({kind:`grid`,columns:this.arrangement?.kind===`grid`?this.arrangement.columns:3}):this.emit({kind:`panel`})}chooseColumns(e){let t=Number(e);c.includes(t)&&this.emit({kind:`grid`,columns:t})}panelWith(e){this.emit(o({...this.arrangement?.kind===`panel`?this.arrangement:{},...e}))}renderFull({full:e,corner:t=`br`}){let{t:n,full:a}=this,o=e===!0;return a===`none`||a===`tile`&&!o?r:i`<section><div class="row">
        <span class="label">${n(`boardLayout.full`)}<small>${n(`boardLayout.fullHelp`)}</small></span>
        <mh-switch label=${n(`boardLayout.full`)} ?checked=${o}
          @change=${e=>{e.stopPropagation(),this.panelWith({full:e.detail.checked})}}></mh-switch>
      </div><p class="line">${n(a===`tile`?`boardLayout.fullNotTile`:a===`fully`?`boardLayout.fullNotFully`:`boardLayout.fullPhone`)}</p></section>
      ${o&&a!==`tile`?i`<section><h3>${n(`boardLayout.corner`)}</h3><div class="row stack">
        <mh-radio-list label=${n(`boardLayout.corner`)} .value=${t} .options=${l.map(e=>({id:e,label:n(`boardLayout.corner.${e}`)}))}
          @change=${e=>{e.stopPropagation(),this.panelWith({corner:e.detail.value})}}></mh-radio-list>
      </div></section>`:r}`}render(){let{t:e,arrangement:t}=this,n=t===null||t.kind===`pages`?`standard`:t.kind;return i`<mh-sheet .t=${e} ?open=${this.open} heading=${e(`boardLayout.title`)} subheading=${this.boardName} icon="grid_view"
      @close=${e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0}))}}>
      <div class="stack">
        ${this.isOverview&&this.automatic?i`<mh-note icon="info">${e(`boardLayout.overviewNote`)}</mh-note>`:r}
        <section><h3>${e(`boardLayout.kind`)}</h3>
          <mh-choice-group label=${e(`boardLayout.kind`)} .value=${n}
            .options=${[{id:`standard`,label:e(`boardLayout.standard`),icon:`dashboard`},{id:`grid`,label:e(`boardLayout.grid`),icon:`grid_view`},{id:`panel`,label:e(`boardLayout.panel`),icon:`fit_width`}]}
            @change=${e=>{e.stopPropagation(),this.chooseKind(e.detail.value)}}></mh-choice-group>
        </section>
        ${t?.kind===`grid`?i`<section><h3>${e(`boardLayout.columns`)}</h3>
          <mh-choice-group label=${e(`boardLayout.columns`)} .value=${String(t.columns)}
            .options=${c.map(e=>({id:String(e),label:String(e)}))}
            @change=${e=>{e.stopPropagation(),this.chooseColumns(e.detail.value)}}></mh-choice-group>
          <p class="line">${e(`boardLayout.columnsHelp`)}</p></section>`:r}
        ${t?.kind===`panel`?i`<section><div class="row">
          <span class="label">${e(`boardLayout.hideHeader`)}<small>${e(`boardLayout.hideHeaderHelp`)}</small></span>
          <mh-switch label=${e(`boardLayout.hideHeader`)} ?checked=${t.hideHeader===!0}
            @change=${e=>{e.stopPropagation(),this.panelWith({hideHeader:e.detail.checked})}}></mh-switch>
        </div></section>${this.renderFull(t)}`:r}
      </div>
    </mh-sheet>`}};customElements.get(`mh-board-layout-panel`)||customElements.define(`mh-board-layout-panel`,u);export{u as MhBoardLayoutPanel};