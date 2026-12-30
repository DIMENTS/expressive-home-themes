import{$a as e,Cn as t,Di as n,Ja as r,Tn as i,Wi as a,Ya as o,Za as s}from"./start-D_It4lNq.js";import{Bn as c,wn as l}from"./basis-DXX6KgZ5.js";import{B as u}from"./windows-DVmN3uKL.js";var d={text:`{greeting}`},f=8,p=class extends r{static properties={open:{type:Boolean},ctx:{attribute:!1},greeting:{attribute:!1},strip:{type:Boolean},follows:{type:Boolean},overview:{attribute:!1}};filled=!1;readable=``;followed={follows:!1,overview:null};written=new u(this,{ctx:()=>this.ctx,place:`greeting`,submit:()=>this.confirm()});texts=new t(this,{ctx:()=>this.ctx,uses:()=>this.open?[this.use]:[]});constructor(){super(),this.open=!1,this.greeting=null,this.strip=!1,this.follows=!1,this.overview=null}static styles=[a,e`
    .stand, mh-slot-picker { --field-bg: var(--c-surface); --sheet-row-bg: var(--c-surface); --sheet-bg: var(--dialog-bg); --tile-icon-bg: var(--dialog-bg); }
    .stand { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-16); }
    .stand[hidden] { display: none; }
    p, h3 { margin: 0; }
    .preview { display: grid; gap: var(--space-6); padding: var(--space-16); border-radius: var(--sheet-row-radius); background: var(--sheet-row-bg); overflow-wrap: anywhere; }
    h3 { font-size: var(--type-label-m-size); line-height: var(--type-label-m-line); font-weight: var(--weight-strong); }
    .now { font-size: var(--type-title-size); line-height: var(--type-title-line); font-weight: var(--weight-strong); color: var(--c-on-surface); }
    b { font-weight: var(--weight-medium); color: var(--c-on-surface); }
    .reset { margin-inline-end: auto; }
  `];willUpdate(e){this.open&&(this.filled=!0,this.followed={follows:this.follows,overview:this.overview},e.has(`open`)&&(this.written.begin(null,this.greeting),this.readable=``),l(this.written.text).ok&&(this.readable=this.written.text))}updated(e){e.has(`open`)&&this.open&&this.written.focus()}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}confirm(){this.strip&&this.written.text.trim()===``?this.emit(`confirm`,null):this.written.kept&&this.emit(`confirm`,this.written.whole)}onCancel(e){e.stopPropagation(),e.detail.by===`key`&&this.written.back()||this.emit(`cancel`)}get use(){return{value:this.readable.trim()===``?this.followed.overview??d:{text:this.readable,slots:this.written.slots},place:`greeting`}}said(e,t,r){let a=l(e.value.text),o=a.ok?n(a,i(this.ctx,e,t,r)):``;return o.trim()===``?this.ctx.t(c(t)):o}renderCase(e,t,n={}){let[r=``,i=``]=this.ctx.t(e,{...n,text:`
`}).split(`
`);return s`<p>${r}<b>${t}</b>${i}</p>`}renderPreview(e,t){let{store:n,t:r}=this.ctx,i=e.value.slots??{},a=l(e.value.text),c=a.ok?a.names.map(({name:e})=>e.split(`.`,1)[0]).find(e=>Object.hasOwn(i,e)):void 0,u=new Date(this.texts.now);return u.setHours(f,0,0,0),s`<section class="preview"><h3>${r(`greetingDialog.preview`)}</h3>
      <p class="now">${t}</p>
      ${this.renderCase(`greetingDialog.atEight`,this.said(e,u))}
      ${c===void 0?o:this.renderCase(`greetingDialog.away`,this.said(e,this.texts.now,c),{name:n.getDevice(i[c].deviceId)?.name.trim()||c})}
    </section>`}renderText(){let{ctx:{t:e},followed:{follows:t,overview:n},texts:r,use:i,written:a}=this,l=e(c(r.now));return s`<div class="stand" ?hidden=${a.picking!==null}>
      <p class="lead">${e(this.strip?`pages.valueLead`:`greetingDialog.lead`)}</p>
      ${a.renderField({label:e(`greetingDialog.text`),placeholder:this.strip?``:r.fill({value:n??d,place:`greeting`},l),help:this.strip?``:[...t?[e(`greetingDialog.follows`)]:[],e(`greetingDialog.lines`)].join(` `)},r.now)}
      ${a.renderSlots()}
      ${this.strip?o:this.renderPreview(i,r.fill(i,l))}
    </div>`}render(){let{ctx:e,written:t}=this;if(!e)return o;let{t:n}=e;return s`<mh-dialog form wide ?open=${this.open} heading=${n(t.picking?`valueSlots.pick`:this.strip?`pages.valueTitle`:`greetingDialog.title`)} @cancel=${e=>this.onCancel(e)}>${this.filled?s`
      ${this.renderText()}
      ${t.picking?s`${t.renderPicker(!0)}<mh-button slot="actions" variant="text" @click=${()=>t.back()}>${n(`picker.back`)}</mh-button>`:s`
      <mh-button slot="actions" class="reset" variant="text" @click=${()=>this.emit(`confirm`,null)}>${n(this.strip?`pages.valueNone`:`greetingDialog.reset`)}</mh-button>
      <mh-button slot="actions" variant="text" @click=${()=>this.emit(`cancel`)}>${n(`section.dialog.cancel`)}</mh-button>
      <mh-button slot="actions" ?disabled=${t.kept===null} @click=${()=>this.confirm()}>${n(`section.dialog.confirmSave`)}</mh-button>`}`:o}</mh-dialog>`}};customElements.get(`mh-greeting-dialog`)||customElements.define(`mh-greeting-dialog`,p);export{p as MhGreetingDialog};