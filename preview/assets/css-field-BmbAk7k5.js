import{$a as e,Wa as t,Ya as n,Za as r}from"./start-D_It4lNq.js";import{Lu as i,Vl as a,cc as o}from"./basis-DXX6KgZ5.js";import{et as s}from"./windows-DVmN3uKL.js";var c=300;function l(e,t=()=>{}){let n=e?.source;if(n?.why()===`wait`)return o;let r=n&&i(n);return{picture:(e,n)=>{let i=r?.(e,`photo`)??r?.(e,`icon`);return!i||n===`small`&&i.info.noTile?null:(n===`whole`&&i.info.kind===`photo`&&t(i.info),`asset:${e}`)},letter:e=>r?.(e,`font`)?a(e):null}}var u=/(?:^|[\s{;])font-family\s*:[^{};]*$/i,d=class{host;count;text=``;timer=null;entered=null;constructor(e,t){this.host=e,this.count=t}get waits(){return this.timer!==null}type(e){this.drop(),this.text=e,this.timer=setTimeout(()=>this.flush(),c),this.host.requestUpdate()}flush(){this.timer!==null&&(this.drop(),this.count(this.text,!1),this.host.requestUpdate())}drop(){this.timer!==null&&clearTimeout(this.timer),this.timer=null}addRule(e){let t=this.text.trimEnd();this.type(`${t}${t?`

`:``}::part(${e}) {\n  \n}\n`)}async addFile(e,t){let{host:n}=this,r=await s(n,e),i=n.shadowRoot?.querySelector(`textarea.css`);if(r===null||!n.isConnected||!i||i.readOnly||!t())return;this.flush();let a=i.value,[o,c]=i===this.entered?[i.selectionStart,i.selectionEnd]:[a.length,a.length],l=a.slice(0,o),d=e===`picture`?`url("${r}")`:u.test(l)?`"${r}"`:`font-family: "${r}";`;this.text=`${l}${d}${a.slice(c)}`,this.count(this.text,!0),n.requestUpdate(),await n.updateComplete,requestAnimationFrame(()=>{i.focus(),i.setSelectionRange(o+d.length,o+d.length)})}render(e,n){return r`<textarea class="css" rows="14" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label=${e(`css.label`)} .value=${t(this.text)} ?readonly=${n}
        @focus=${e=>{this.entered=e.target}} @input=${e=>{e.stopPropagation(),n||this.type(e.target.value)}}></textarea>`}},f=(e,t)=>r`<ul class="messages" aria-live="polite">${e.length===0?r`<li>${t(`css.none`)}</li>`:e.map(e=>r`<li>${e}</li>`)}</ul>`,p=(e,t,i,a=!1)=>r`<ul class="rows">${e.map(({name:e,words:o})=>r`<li class="row"><span class="label"><span>${o}</span><code>${e}</code></span>
      ${i===null?n:r`<mh-button variant="text" small label=${t(`css.insertName`,{name:e})} ?disabled=${a} @click=${()=>i(e)}>${t(`css.insert`)}</mh-button>`}</li>`)}</ul>`,m=e`
  .css {
    box-sizing: border-box; width: 100%; resize: vertical; border: none; border-radius: var(--field-radius); padding: var(--space-12) var(--space-14);
    background: var(--field-bg); color: var(--field-fg); font-family: var(--share-code-font); font-size: var(--type-body-s-size); line-height: var(--type-body-s-line);
  }
  .css:focus-visible { outline: var(--focus-width) solid var(--focus-color); outline-offset: var(--focus-offset); }
  .css:read-only { color: var(--c-on-surface-variant); }
  ul { list-style: none; margin: 0; padding: 0; }
  ul.rows { grid-template-columns: minmax(0, 1fr); }
  .row { flex-wrap: wrap; }
  .row .label { min-width: 0; }
  .row .label code { display: block; font-family: var(--share-code-font); font-size: var(--type-label-s-size); line-height: var(--type-label-s-line); font-weight: var(--weight-regular); color: var(--c-on-surface-variant); overflow-wrap: anywhere; hyphens: none; }
  .messages { display: grid; gap: var(--space-4); font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); color: var(--c-on-surface-variant); }
`;export{p as a,f as i,l as n,m as r,d as t};