import{$a as e,Cr as t,Ja as n,Sr as r,Ya as i,Za as a,br as o,vr as s,xr as c,yr as l}from"./start-D_It4lNq.js";var u=7,d=class extends n{static properties={ctx:{attribute:!1},spec:{attribute:!1}};leftOut=new Set;read=null;stop=null;watched=null;static styles=[l,e`
    :host { display: contents; }
    .calendar { display: grid; }
    .calendar li.event { grid-template-columns: var(--widget-calendar-range-width) auto minmax(0, 1fr); }
    .filters { display: flex; flex-wrap: wrap; gap: var(--space-8); margin-bottom: var(--space-8); }
    .filters button { display: inline-flex; align-items: center; gap: var(--space-8); min-height: var(--choice-height); padding: 0 var(--space-16); border: 0; border-radius: var(--choice-radius);
      background: var(--choice-bg); color: var(--choice-fg); font: inherit; font-weight: var(--weight-medium); cursor: pointer; }
    .filters button[aria-pressed="true"] { background: var(--choice-on-bg); color: var(--choice-on-fg); border-radius: var(--choice-radius-on); }
    .filters button:focus-visible { outline: var(--focus-width) solid var(--focus-color); outline-offset: var(--focus-offset); }
  `];constructor(){super(),this.ctx=void 0,this.spec=null}disconnectedCallback(){super.disconnectedCallback(),this.stop?.(),this.stop=null}willUpdate(){if(this.spec===this.watched)return;this.watched=this.spec,this.stop?.(),this.stop=null,this.leftOut=new Set;let e=this.spec?this.ctx?.widgets?.calendar:void 0;e&&(this.stop=e.listen(e=>{this.read=e,this.requestUpdate()}))}close(){this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0}))}toggle(e){this.leftOut.has(e)?this.leftOut.delete(e):this.leftOut.add(e),this.requestUpdate()}render(){if(!this.ctx)return i;let{t:e}=this.ctx,n=this.read?.value??null,l=this.spec?s(this.spec):null,u=n&&l?n.calendars.filter(e=>!l.calendars?.length||l.calendars.includes(e.id)):[],d=u.filter(e=>!this.leftOut.has(e.id)).map(e=>e.id),f=n&&l?t(n,Date.now(),{calendars:d.length>0?d:[`-`],count:7,past:!0}):[];return a`<mh-sheet .t=${e} ?open=${this.spec!==null} heading=${e(`widget.calendar`)} icon="calendar_month" @close=${e=>{e.stopPropagation(),this.close()}}>
      ${n&&l?a`<div class="calendar">
        ${u.length>1&&u.every(e=>e.name!==``)?a`<div class="filters" role="group" aria-label=${e(`calendar.which`)}>${u.map(e=>a`<button type="button" aria-pressed=${this.leftOut.has(e.id)?`false`:`true`}
          @click=${()=>this.toggle(e.id)}><i class="dot c${e.colour}" aria-hidden="true"></i>${e.name}</button>`)}</div>`:i}
        ${f.map(t=>a`<span class="day">${o(e,t,!0)}</span>${r(n,t.allDay,e,l)}
          ${t.timed.length>0?a`<ul aria-label=${o(e,t,!0)}>${t.timed.map(t=>c(n,t,e,l,{range:!0}))}</ul>`:t.allDay.length===0?a`<span class="none">${e(`calendar.nothing`)}</span>`:i}`)}
      </div>`:a`<p class="none">${this.read?.error===`none`||this.read?.error===`app-may-not`?e(`widget.homeOnly`):this.read?.error===`update`?e(`widget.updateApp`):e(`calendar.loading`)}</p>`}
    </mh-sheet>`}};customElements.get(`mh-calendar-panel`)||customElements.define(`mh-calendar-panel`,d);export{d as MhCalendarPanel,u as WINDOW_DAYS};