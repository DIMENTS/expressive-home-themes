import{$a as e,$i as t,Fa as n,Fr as r,Ja as i,Jn as a,M as o,Mr as s,Nr as c,Or as l,P as u,Sn as d,Ui as f,Wa as p,Wi as m,Xn as ee,Ya as h,Za as g,a as te,aa as ne,b as re,ca as ie,ci as ae,da as oe,ea as se,eo as ce,f as le,fa as _,ga as ue,ia as de,ja as fe,jr as pe,la as me,ma as v,na as he,oa as ge,oi as _e,p as ve,pa as ye,pi as be,qr as xe,ra as Se,sa as Ce,u as we,ua as Te,va as y,xn as Ee,yi as De}from"./start-D_It4lNq.js";import{$ as Oe,_t as ke,t as Ae,xt as je,yt as Me}from"./windows-DVmN3uKL.js";import{Gn as Ne,Nl as Pe,Ou as Fe,Ul as Ie,Wc as Le,Zu as Re,bc as ze,po as b,su as Be,td as x}from"./basis-DXX6KgZ5.js";import{a as Ve,c as He,s as Ue}from"./fetched-D7QU8qaH.js";import"./english-BGuQwUKw.js";import{a as We,i as Ge,n as Ke,o as qe,r as Je,t as Ye}from"./proof-CF3QrNNJ.js";var Xe=`expressive-home-drafts`,Ze=`draft:`,Qe=e=>typeof e==`object`&&!!e&&!Array.isArray(e);function $e([e,t]){if(!Qe(t)||t.version!==1||e!==`${Ze}${String(t.key)}`)return[];let{raw:n,broken:r,from:i,ask:a,changed:o}=t;return Qe(n)&&[n.html,n.css,n.js].every(e=>typeof e==`string`)&&(r===void 0||typeof r==`string`)&&(i===`house`||i===`other`)&&(a===void 0||a===!0)&&typeof o==`number`&&Number.isFinite(o)?[t]:[]}var et=({key:e,raw:t,broken:n,from:r,ask:i})=>({key:e,raw:t,broken:n??null,from:r,...i?{ask:i}:{}});async function tt(e=u(Xe)){let t=async()=>(await e.all(Ze)).flatMap($e),n=new Set,r=null,i=Promise.resolve();async function a({key:r,raw:i,broken:a,from:o,ask:s},c){if(!n.has(r)){let e=await t();if(e.length>=30&&!e.some(e=>e.key===r))return!1}let l={version:1,key:r,raw:i,...a===null?{}:{broken:a},from:o,...s?{ask:s}:{},changed:c};return await e.change(`${Ze}${r}`,()=>l),n.add(r),e.lasting()}return await t().catch(()=>[]),{get lasting(){return e.lasting()},list:async()=>(await t().catch(()=>[])).sort((e,t)=>t.changed-e.changed),keep(e){let t=Date.now(),n=i.then(()=>a(e,t)).catch(()=>!1);return i=n,n},remove(t){let r=i.then(()=>e.change(`${Ze}${t}`,()=>void 0)).then(()=>{n.delete(t)},()=>{});return i=r,r},persist:()=>r??=e.persist()}}var nt=3e4,rt=[{side:640,sharp:.75},{side:400,sharp:.75},{side:320,sharp:.75},{side:320,sharp:.5}],it=new Set([`big`,`pixels`,`pixels-here`]),S=e=>({ok:!1,why:e});function at(e){if(!e||e.getData(`text/plain`)!==``)return null;let t=[...e.items].filter(({kind:e})=>e===`file`);return(t.find(({type:e})=>e.startsWith(`image/`))??t[0])?.getAsFile()??null}var ot=e=>Fe(e)??``,C=({width:e,height:t})=>Math.max(e,t),st=async e=>new Uint8Array(await e.arrayBuffer());async function ct(e,t){let n=[],r=await t.open(new Blob([e],{type:ot(e)}));try{let e=r,i=r=>{let i=r/C(e),a=t.canvas(Math.max(1,Math.round(e.width*i)),Math.max(1,Math.round(e.height*i)));n.push(a);let o=a.getContext(`2d`);return o.imageSmoothingQuality=`high`,o.drawImage(e,0,0,a.width,a.height),e=a,a},a=(e,t,n)=>new Promise(r=>{e.toBlob(r,t,n)}),o=null;for(let{side:t,sharp:n}of rt){for(;C(e)/2>t;)i(C(e)/2);(!o||C(o)>t)&&(o=i(Math.min(t,C(e))));let r=await a(o,`image/webp`,n);if(r&&r.type!==`image/webp`){let e=o.getContext(`2d`);e.globalCompositeOperation=`destination-over`,e.fillStyle=`#ffffff`,e.fillRect(0,0,o.width,o.height),r=await a(o,`image/jpeg`,n)}if(r&&r.size<=nt)return await st(r);await Ue()}return null}finally{r.close();for(let e of n)[e.width,e.height]=[0,0]}}async function lt(e,t){try{let n=at(e);if(!n)return S(`none`);let r=await Ve({name:n.name,size:n.size,bytes:()=>st(n)},`picture`,void 0,t);if(!r.ok)return S(it.has(r.why)?`too-big`:`not-a-picture`);let{file:{kind:i,whole:a},preview:o}=r.made;if(i===`font`)return S(`not-a-picture`);if(i===`icon`)return a.length>nt?S(`too-big`):{ok:!0,address:o.replace(/['()]/g,e=>`%${e.charCodeAt(0).toString(16)}`)};let s=a.length<=nt&&ot(a)!==`image/png`?a:await ct(a,t?.drawing??He());return s?{ok:!0,address:`data:${ot(s)};base64,${btoa(Array.from(s,e=>String.fromCharCode(e)).join(``))}`}:S(`too-big`)}catch{return S(`not-a-picture`)}}var ut=[`fetch`,`xhr`,`socket`,`events`,`peer`,`import`,`eval`,`function`,`frame`,`content-window`,`fully`,`location`,`address`,`hidden`,`encoded`,`long-line`,`password`,`photo-data`],dt=20,ft=60,pt=500,mt=1e3,w=e=>RegExp(`(?<![\\w$])${e}(?![\\w$])`,`g`),T=e=>RegExp(`(?<![\\w$-])${e}(?=\\s*(?:\\(|\\.\\w|\\[|=(?!=))|["'\`]\\s*\\])`,`g`),ht=[{flag:`fetch`,pattern:w(`fetch`),inHtml:T(`fetch`)},{flag:`fetch`,pattern:w(`sendBeacon`)},{flag:`xhr`,pattern:w(`XMLHttpRequest`)},{flag:`socket`,pattern:w(`WebSocket`)},{flag:`events`,pattern:w(`EventSource`)},{flag:`peer`,pattern:w(`(?:webkit|moz)?RTCPeerConnection`)},{flag:`import`,pattern:/(?<![\w$])(?:import\s*\(|importScripts(?![\w$])|new\s+(?:Shared)?Worker(?![\w$]))/g},{flag:`eval`,pattern:w(`eval`),inHtml:T(`eval`)},{flag:`function`,pattern:/(?<![\w$])(?:new\s+Function(?![\w$])|Function\s*\()|(["'`])Function\1/g},{flag:`function`,pattern:/(?:\.\s*constructor|\[\s*(["'`])constructor\1\s*\])\s*(?:\?\.\s*|\.\s*(?:call|apply|bind)\s*)?[(`]/g},{flag:`frame`,pattern:/<(?:iframe|object|embed)(?![\w-])|(["'`])iframe\1/gi},{flag:`frame`,pattern:/(?<![\w$])createElement(?:NS)?\s*\([^()"'`]*(["'`])(?:object|embed)\1/gi},{flag:`content-window`,pattern:w(`contentWindow`)},{flag:`fully`,pattern:w(`fully`),inHtml:T(`fully`)},{flag:`location`,pattern:w(`location`),inHtml:T(`location`)},{flag:`location`,pattern:/(?<![\w$])window\s*(?:\.\s*open|\[\s*(["'`])open\1\s*\])\s*\(/g},{flag:`location`,pattern:/<(?:a\s(?:[^<>]*?\s)?(?:xlink:)?href\s*=|meta\s[^<>]*?http-equiv\s*=[\s\\"']*refresh(?![\w-]))/gi},{flag:`password`,pattern:/(?<![\w$])type\s*=\s*(?:\\?["'`]\s*)?password(?![\w$-])|(["'`])type\1\s*,\s*(["'`])password\2/gi}],gt=/(?<![\w$])(?:https?|wss?|ftp):(?:\\?\/){2}(?!www\.w3\.org(?![\w.:@-]))/,_t=e=>new RegExp(String.raw`(?:${gt.source}|\/\/(?:(?<=(?:${e.source})\/\/)(?=[\w-]+\.[\w-])|(?<=["'\x60]\/\/)(?=\$\{)))[^\s"'\x60<>)]*`,`gi`),vt=_t(/["'`]\s*|[(=]|url\(\s*|\d[wx]\s*,\s*/),yt=_t(/["'`]\s*|\(|[=,]\s*|url\(\s*/),bt=String.raw`data:(?:image\\?\/|font\\?\/|application\/(?:x-)?font-|application\/vnd\.ms-fontobject)`,xt=new RegExp(String.raw`${bt}(?<=(["'\x60])\s*${bt})(?:(?!\1)[^\r\n])*|${bt}[^\s"'\x60)]*`,`gi`),St=/(?:(?<=[\p{Extended_Pictographic}\p{Emoji_Modifier}])[\ufe0e\ufe0f]|(?<=[\d#*])\ufe0f(?=\u20e3)|(?<=[\p{Extended_Pictographic}\p{Emoji_Modifier}]\ufe0f?)\u200d(?=\p{Extended_Pictographic})|(?<=\p{L})\xad(?=\p{L}))|([\p{Default_Ignorable_Code_Point}\u2028\u2029\u2800\ufff9-\ufffb\0-\x08\v\x0e-\x1f\x7f-\x9f]+)/gu,Ct=e=>{let t=e.codePointAt(0).toString(16);return t.length>4?`\\u{${t}}`:`\\u${t.padStart(4,`0`)}`};function wt(e,t){for(let{index:n,1:r}of e.matchAll(St))r!==void 0&&t(n,[...r.slice(0,ft)].map(Ct).join(``))}var E=(e,t,n)=>String.fromCharCode(...e.subarray(t,t+n)),D=(e,t,n)=>e.subarray(t,t+n).reduce((e,t)=>e*256+t,0);function*Tt(e){let t=(t,n)=>E(e,t,n),n=(t,n,r,i,a=i)=>({name:t,from:n,to:a,holds:e.subarray(r,i)}),r=t=>[n(`end`,t,t,t),...t<e.length?[n(`after`,t,t,e.length)]:[]];if(t(0,2)===`ÿØ`){let t=t=>{let n=e[t+1];return e[t]!==255||n===0||n===255||n>=208&&n<=215};for(let i=2;i+2<=e.length&&e[i]===255;){let a=e[i+1];if(a===255){i+=1;continue}if(a===1||a>=208&&a<=215){i+=2;continue}if(a===217){yield*r(i+2);return}let o=i+2+Math.max(D(e,i+2,2),2);if(a===218)for(;o<e.length&&t(o);)o+=1;yield n(a.toString(16),i,i+4,o),i=o}}else if(t(0,8)===`PNG\r

`)for(let i=8;i+8<=e.length;){let a=t(i+4,4),o=i+8+D(e,i,4);if(yield n(a,i,i+8,o,o+4),i=o+4,a===`IEND`){i<=e.length&&(yield*r(i));return}}else if(t(0,4)===`RIFF`&&t(8,4)===`WEBP`){let i=t=>D(e.slice(t,t+4).reverse(),0,4),a=8+i(4);if(a<12)return;let o=12;for(;o+8<=Math.min(a,e.length);){let e=o+8+i(o+4),r=e+(e-o)%2;if(yield n(t(o,4),o,o+8,e,r),e>a)return;o=r}o>=a&&a<=e.length&&(yield*r(Math.max(o,a)))}}function Et(e){let t=e.subarray(E(e,0,4)===`Exif`?6:0),n=E(t,0,2);if(n!==`II`&&n!==`MM`)return null;let r=(e,r)=>D(n===`II`?t.slice(e,e+r).reverse():t.subarray(e,e+r),0,r);if(r(2,2)!==42)return null;let i=r(4,4),a=r(i,2);for(let e=i+2,n=0;n<a&&e+12<=t.length;n+=1,e+=12){if(r(e,2)!==274)continue;let n=r(e+8,2);return r(e+2,2)!==3||n<1||n>8?null:{way:n,alone:i===8&&a===1&&t.length===26&&r(22,4)===0}}return null}function Dt(e,t){return e===`e1`?/^(?:Exif\0|http:\/\/ns\.adobe\.com\/x[am]p\/)/.test(E(t,0,28)):e===`iTXt`?E(t,0,17)===`XML:com.adobe.xmp`:[`eXIf`,`EXIF`,`XMP `].includes(e)}var Ot=65536,kt=/infe(?:\x02[^]{7}|\x03[^]{9})(?:Exif|mime[^\0]{0,100}\0application\/rdf\+xml)/;function At(e){if(E(e,4,4)!==`ftyp`)return!1;for(let t=0;t+8<=e.length;){let n=D(e,t,4),r=n===1?D(e,t+8,8):n||1/0;if(E(e,t+4,4)===`meta`)return kt.test(E(e,t,Math.min(r,Ot)));t+=Math.max(r,8)}return!1}function jt(e){for(let{name:t,holds:n}of Tt(e))if(Dt(t,n)&&!Et(n)?.alone)return!0;return At(e)}var Mt=/data:image\\?\/([\w.+-]*)((?:\s*;\s*[\w.=+-]+)*)\s*,/gi,O=String.raw`&(?:quot|apos|#0*3[49]|#x0*2[27]);`,Nt=new RegExp(String.raw`(?:["'\x60]|${O})$`,`i`),Pt=String.raw`\s+|\\[nrt\r\n]|&#(?:0*(?:9|10|13)|x0*[9ad]);`,Ft=String.raw`\\?["'\x60]\s*[+,]\s*\\?["'\x60]`,It=/(?:[a-z\d+/=%]+|\\\/)*/iy,Lt=new RegExp(String.raw`(?:[a-z\d+/=%]+|\\\/|${Pt})*`,`iy`),Rt=new RegExp(String.raw`(?:[a-z\d+/=%]+|\\\/|${Pt}|${Ft})*`,`iy`),zt=new RegExp(String.raw`${Ft}|${Pt}|\\`,`gi`),Bt=/^(?:[a-z\d+/]{4})*(?:[a-z\d+/]{2,3})?=*$/i,Vt=new RegExp(String.raw`$|[\s)<>]|\\?["'\x60](?!\s*\+)|,(?=\s)|${O}`,`iy`),Ht=new RegExp(String.raw`\s+\d[\d.]*[wx]\s*(?:,|["'\x60]|\\["'\x60]|${O}|$)`,`iy`),Ut={'"':/[^\s"]*/y,"'":/[^\s']*/y,"`":/[^\s`]*/y},Wt=new RegExp(String.raw`(?:[^\s"'\x60)&]+|(?!${O})&)*`,`iy`),Gt=/[\\\u0080-\uffff]|&#?\w+;/,k=(e,t,n)=>(e.lastIndex=n,e.exec(t)?.[0]??null),Kt=e=>Uint8Array.from(e,e=>e.charCodeAt(0)),qt=e=>e.replace(/%([\da-f]{2})/gi,(e,t)=>String.fromCharCode(parseInt(t,16))),Jt=e=>qt(e.replace(zt,``)).replace(/\s/g,``);function Yt(e){let t=/^[a-z\d+/]*/i.exec(e)[0];return Kt(atob(t.length%4==1?t.slice(0,-1):t))}var Xt=e=>[...Tt(e)].some(({name:e})=>e===`end`);function Zt(e,t){let n=t-1;for(;/\s/.test(e[n]??``);)--n;return Nt.exec(e.slice(Math.max(0,n-9),n+1))?.[0]??``}function*Qt(e){let t=new RegExp(Mt);for(let n=t.exec(e);n;n=t.exec(e)){let[r,i,a]=n,o=n.index,s=o+r.length,c=Zt(e,o);if(/;\s*base64$/i.test(a)){let t=k(It,e,s),n=c===``||k(Ht,e,s+t.length)!==null?t:k(Lt,e,s),a=s+n.length,l=Xt(Yt(Jt(n)))?n:k(Rt,e,s),u=Jt(l);if(u===``)continue;let d=l===n&&k(Vt,e,a)!==null&&Bt.test(u);yield{from:o,to:a,head:r,said:i,bytes:Yt(u),all:d}}else if(/^svg/i.test(i))yield{from:o,to:s,head:r,said:i,bytes:new Uint8Array,all:!1};else{let n=k(Ut[c]??Wt,e,s).replace(/[\\,]$/,``),a=s+n.length;t.lastIndex=a,n!==``&&(yield{from:o,to:a,head:`${r.slice(0,-1)};base64,`,said:i,bytes:Kt(qt(n)),all:k(Vt,e,a)!==null&&!Gt.test(n)})}}}function $t(e,t){for(let{from:n,to:r,bytes:i}of Qt(e))jt(i)&&t(n,e.slice(n,r))}var en=e=>{let t=[...e.slice(0,240).replace(/[\s\0]+/g,` `).trim()];return t.length>ft?`${t.slice(0,59).join(``)}…`:t.join(``)};function tn(e){let t=[],n=new Map,r=new Set;return{found:t,tell(i,a,o){let s=en(o),c=`${i} ${a} ${s}`,l=n.get(i)??0;l>=dt||r.has(c)||(r.add(c),n.set(i,l+1),t.push({flag:i,part:e,line:a,text:s}))}}}function nn(e,t,n=vt){for(let{index:r,0:i}of e.matchAll(n))t(`address`,r,i);wt(e,(e,n)=>{t(`hidden`,e,n)});let r=e.replace(xt,e=>`\0`.repeat(e.length));for(let{index:e,0:n}of r.matchAll(/[\w+/-]+/g))n.length>=pt&&t(`encoded`,e,n);for(let{index:e,0:n}of r.matchAll(/[^\r\n]+/g))n.length>mt&&n.replaceAll(`\0`,``).length>mt&&t(`long-line`,e,n);$t(e,(e,n)=>{t(`photo-data`,e,n)})}function rn(e,t){let{found:n,tell:r}=tn(e),i=[0];for(let{index:e,0:{length:n}}of t.matchAll(/\r\n|\r|\n/g))i.push(e+n);let a=e=>{let[t,n]=[0,i.length];for(;n-t>1;){let r=t+n>>1;i[r]<=e?t=r:n=r}return t+1},o=(e,t,n)=>r(e,a(t),n);for(let{flag:n,pattern:r,inHtml:i}of ht)if(!(e===`css`&&i))for(let{index:a,0:s}of t.matchAll(e===`html`&&i?i:r))o(n,a,s);return nn(t,o,e===`html`?yt:vt),n.sort((e,t)=>e.line-t.line||ut.indexOf(e.flag)-ut.indexOf(t.flag))}function an(e){let{found:t,tell:n}=tn(`settings`);if(!Array.isArray(e))return t;for(let[t,r]of e.entries()){let e=[r];for(;e.length>0;){let r=e.pop();typeof r==`string`?nn(JSON.stringify(r),(e,r,i)=>{n(e,t+1,i)}):typeof r==`object`&&r&&e.push(...Object.values(r).reverse())}}return t}function on(e){let{found:t,tell:n}=tn(`file`),r=Object.values(Object(e)).flatMap(e=>Object.values(Object(e)));for(let[e,t]of r.entries())typeof t==`string`&&(wt(t,(t,r)=>{n(`hidden`,e+1,r)}),$t(JSON.stringify(t),(t,r)=>{n(`photo-data`,e+1,r)}));return t}function sn(e){return[...rn(`html`,e.html),...rn(`css`,e.css),...rn(`js`,e.js),...an(e.settings),...on(e.texts)]}var cn=class{code;at=0;pieces=[];constructor(e){this.code=e}to(e,t){let n=Math.min(e,this.code.length);if(n<=this.at)return;let r=this.pieces.at(-1);r?.ink===t?r.end=n:this.pieces.push({end:n,ink:t}),this.at=n}here(e){return e.lastIndex=this.at,e.exec(this.code)?.[0]??``}pastText({escape:e,breaks:t}){let{code:n}=this,r=n[this.at];for(let i=this.at+1;i<n.length;){let a=n[i];if(a===r)return{end:i+1,whole:!0};if(t.includes(a))return{end:i,whole:!1};a===`\\`?(e.lastIndex=i,i+=e.exec(n)?.[0].length??1):i+=1}return{end:n.length,whole:!1}}past(e,t){let n=this.code.indexOf(e,t);return n<0?{end:this.code.length,whole:!1}:{end:n+e.length,whole:!0}}},ln=e=>e.mark===`{`||e.mark==="${";function un(e){let t=[],n=(t,n)=>{e.length===0&&e.push({what:t,at:n.at,mark:n.mark})};return{open:e=>{t.push(e)},last:()=>t.at(-1),tell:n,close(r,i){if(r===`}`){let e;for(let r=t.pop();r;r=t.pop()){if(ln(r))return e&&n(`open`,e),r;e??=r}n(`close`,{mark:r,at:i});return}let a=r===`)`?`(`:`[`,o=t.at(-1);if(o?.mark===a)return t.pop();if(e.length===0){let e=t.length-1;for(;e>=0&&!ln(t[e])&&t[e].mark!==a;)--e;o&&t[e]?.mark===a?n(`open`,o):n(`close`,{mark:r,at:i})}},end(){let e=t.findIndex((e,n)=>e.afterValue===!0&&t[n-1]!==void 0&&!ln(t[n-1])),r=e>0?t[e-1]:t.at(-1);r&&n(`open`,r)}}}var dn=new Set(`async await break case catch class const continue debugger default delete do else export extends false finally for function if import in instanceof let new null of return static super switch this throw true try typeof var void while with yield`.split(` `)),fn=new Set([`false`,`null`,`super`,`this`,`true`]),pn=new Set([`for`,`if`,`while`,`with`]),mn=new Set([``,`;`,`{`,`}`,`)`,`=>`,`do`,`else`,`finally`,`try`]),hn={escape:/\\(?:\r\n|[^])/y,breaks:`
\r`},gn=/\s+/y,_n=/(?:[\w$]|[^\x00-\x7f\s])+/y,vn=/(?:0[xob][\da-f_]+|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:e[+-]?\d[\d_]*)?)n?/iy,yn=/\.{3}|\?\.(?!\d)|\+\+|--|=>|[^]/y,bn=/[a-z]*/iy;function xn(e,t){let{code:n}=e,r=un(t),i=``,a=!1,o=(e,t)=>{i=e,a=t},s=n.length*4+1e3,c=(i,s)=>{for(let t=i;t<n.length;t+=1){let i=n[t];if(i===`\\`)t+=1;else if(i==="`"){e.to(t+1,`text`),o("`",!0);return}else if(i===`$`&&n[t+1]===`{`){e.to(t,`text`),e.to(t+2,`mark`),r.open({mark:"${",at:t,template:s}),o(`(`,!1);return}}let c=r.last();i===s+1&&a&&c?.mark==="${"?r.tell(`open`,c):t.push({at:s,what:`text`,mark:"`"}),e.to(n.length,`text`)},l=()=>{let t=!1,r=e.at+1;for(;r<n.length&&s>0;r+=1,--s){let e=n[r];if(e===`
`||e===`\r`)return null;if(e===`\\`)r+=1;else if(e===`[`)t=!0;else if(e===`]`)t=!1;else if(e===`/`&&!t)return bn.lastIndex=r+1,r+1+bn.exec(n)[0].length}return null};for(;e.at<n.length;){let s=e.at,u=n[s],d=e.here(gn);if(d){e.to(s+d.length,`plain`);continue}if(u===`/`&&n[s+1]===`/`){let t=/[\r\n\u2028\u2029]/g;t.lastIndex=s,e.to(t.exec(n)?.index??n.length,`comment`);continue}if(u===`/`&&n[s+1]===`*`){let{end:n,whole:r}=e.past(`*/`,s+2);r||t.push({at:s,what:`comment`,mark:`/*`}),e.to(n,`comment`);continue}if(u===`"`||u===`'`){let{end:n,whole:r}=e.pastText(hn);!r&&!(a&&t.at(-1)?.mark===u)&&t.push({at:s,what:`text`,mark:u}),e.to(n,`text`),o(u,!0);continue}if(u==="`"){c(s+1,s);continue}if(u===`/`&&!a){let t=l();if(t!==null){e.to(t,`text`),o(`/`,!0);continue}}let f=e.here(vn);if(f){e.to(s+f.length,`number`),o(`0`,!0);continue}let p=e.here(_n);if(p){let t=dn.has(p)&&i!==`.`&&i!==`?.`;e.to(s+p.length,t?`word`:p===`Homey`?`name`:`plain`),t?o(p,fn.has(p)):o(`a`,!0);continue}let m=e.here(yn);if(e.to(s+m.length,`mark`),m===`(`||m===`[`||m===`{`)r.open({mark:m,at:s,condition:pn.has(i),object:!a&&!mn.has(i),afterValue:m===`{`&&a&&i!==`)`}),o(m,!1);else if(m===`)`||m===`]`||m===`}`){let e=r.close(m,s);e?.template===void 0?o(m,m===`}`?e?.object===!0:e?.condition!==!0):c(s+1,e.template)}else m!==`++`&&m!==`--`&&o(m,!1)}r.end()}var A=`(?:[-\\w\\0]|[^\\x00-\\x7f]|\\\\(?:[\\da-fA-F]{1,6}(?:\\r\\n|[ \\t\\n\\r\\f])?|[^\\n\\r\\f\\da-fA-F]))`,Sn=`[+-]?\\d*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?`,Cn={escape:/\\(?:[\da-f]{1,6}(?:\r\n|[ \t\n\r\f])?|\r\n|[^])/iy,breaks:`
\r\f`},wn={space:/[ \t\n\r\f]+/y,ident:RegExp(`${A}+`,`y`),at:RegExp(`@${A}+`,`y`),hash:RegExp(`#${A}+`,`y`),number:new RegExp(Sn,`y`),percentage:RegExp(`${Sn}%`,`y`),dimension:RegExp(`${Sn}${A}+`,`y`)};function Tn(e,t){let{code:n}=e,r=un(t),i=Ie(n),a=Array(i.length);for(let e=i.length-1,t=!1;e>=0;--e){let{type:n}=i[e];(n===`{`||n===`}`||n===`semicolon`)&&(t=n===`{`),a[e]=t}let o=()=>{for(;n.startsWith(`/*`,e.at);){let{end:n,whole:r}=e.past(`*/`,e.at+2);r||t.push({at:e.at,what:`comment`,mark:`/*`}),e.to(n,`comment`)}},s=!0,c=!1;for(let[l,{type:u}]of i.entries()){o();let{at:i}=e,d=a[l];if(u===`string`||u===`bad-string`){let{end:r,whole:a}=e.pastText(Cn);!a&&!c&&t.push({at:i,what:`text`,mark:n[i]}),c||=!a,e.to(r,`text`),u===`bad-string`&&e.to(r+(n.startsWith(`\r
`,r)?2:1),`plain`);continue}if(u===`url`||u===`bad-url`){let t=n.indexOf(`(`,i)+1;for(;t<n.length&&n[t]!==`)`;)t+=n[t]===`\\`?2:1;t<n.length&&(u===`url`||!/[{}\n\r\f]/.test(n.slice(i,t)))||r.tell(`open`,{mark:`(`,at:n.indexOf(`(`,i)}),e.to(t+1,`text`);continue}if(u===`function`){e.to(i+e.here(wn.ident).length,d?`name`:`plain`),r.open({mark:`(`,at:e.at}),e.to(e.at+1,`mark`);continue}let f=wn[u];if(f){let t=u===`space`?`plain`:u===`at`?`word`:u===`ident`?d?`name`:s?`word`:`plain`:u===`hash`&&d?`name`:`number`;e.to(i+e.here(f).length,t)}else e.to(i+1,`mark`),(u===`(`||u===`[`||u===`{`)&&r.open({mark:u,at:i}),(u===`)`||u===`]`||u===`}`)&&r.close(u,i),u===`colon`&&(s=!1),(u===`{`||u===`}`||u===`semicolon`)&&(s=!0,c=!1)}o(),r.end()}var En=/<\/?[a-z][^\s/>]*/iy,Dn=/<[!?]/y,On=/[^\s/>=]+/y,kn=/[^\s>]+/y,An=new Set([`script`,`style`,`textarea`,`title`]);function jn(e){let{code:t}=e;for(;e.at<t.length;){if(t.startsWith(`<!--`,e.at)){e.to(e.past(`-->`,e.at+4).end,`comment`);continue}if(e.here(Dn)){e.to(e.past(`>`,e.at).end,`comment`);continue}let n=e.here(En);if(!n){let n=t.indexOf(`<`,e.at+1);e.to(n<0?t.length:n,`plain`);continue}let r=n[1]===`/`?2:1;e.to(e.at+r,`mark`),e.to(e.at+n.length-r,`name`);let i=!1;for(;e.at<t.length&&t[e.at]!==`>`;){let n=t[e.at],r=e.here(gn);if(r)e.to(e.at+r.length,`plain`);else if(i&&(n===`"`||n===`'`))e.to(e.past(n,e.at+1).end,`text`),i=!1;else if(i)e.to(e.at+e.here(kn).length,`text`),i=!1;else{let t=e.here(On);i=n===`=`,e.to(e.at+(t.length||1),t?`word`:`mark`)}}e.to(e.at+1,`mark`);let a=n.slice(1).toLowerCase();if(An.has(a)){let n=RegExp(`</${a}`,`gi`);n.lastIndex=e.at,e.to(n.exec(t)?.index??t.length,`plain`)}}}function j(e,t){let n=new cn(e),r=[];t===`html`?jn(n):t===`css`?Tn(n,r):xn(n,r),n.to(e.length,`plain`);let i=[0];for(let{index:t,0:{length:n}}of e.matchAll(/\r\n|\r|\n/g))i.push(t+n);let a=[],o=[];r.sort((e,t)=>e.at-t.at);let s=0;for(let[t,c]of i.entries()){let l=i[t+1]??e.length,u=[];for(let t=c;t<l;){let{end:r,ink:i}=n.pieces[s];u.push({text:e.slice(t,Math.min(r,l)),ink:i}),t=Math.min(r,l),r<=l&&(s+=1)}a.push(u);let d=t===i.length-1;for(;o.length<r.length&&(d||r[o.length].at<l);){let{at:e,what:n,mark:i}=r[o.length];o.push({line:t+1,column:e-c+1,what:n,mark:i})}}return{lines:a,faults:o}}var M=(e,t,n,r,i)=>({name:t,call:`Homey.${t}(${n})`,group:e,about:r,...i?{wants:i}:{}}),N=(e,t,n,r)=>({name:t,call:`Homey.on('${t}', fn)`,group:e,event:!0,about:n,...r?{wants:r}:{}}),P=[M(`start`,`ready`,``,`ready`),M(`start`,`language`,``,`language`),M(`start`,`__`,`key`,`text`),M(`start`,`getWidgetInstanceId`,``,`instance`),M(`settings`,`getSettings`,``,`settings`),N(`settings`,`settings.set`,`settingsNews`),M(`devices`,`getDeviceIds`,`setting`,`deviceIds`,`devices`),M(`devices`,`devices.get`,`id`,`device`,`devices`),N(`devices`,`device`,`deviceNews`,`devices`),N(`devices`,`devices`,`devicesNews`,`devices`),M(`control`,`devices.setCapabilityValue`,`id, capability, value`,`setValue`,`control`),M(`devices`,`openDevice`,`id`,`openDevice`,`devices`),M(`flows`,`flows.start`,`id`,`flow`,`flows`),M(`boards`,`openBoard`,`id`,`openBoard`,`boards`),M(`zones`,`zones.list`,``,`zones`,`zones`),M(`zones`,`zones.get`,`id`,`zone`,`zones`),M(`history`,`history.get`,`device, capability, period`,`history`,`history`),M(`weather`,`weather.get`,``,`weather`,`weather`),N(`weather`,`weather`,`weatherNews`,`weather`),M(`energy`,`energy.get`,`period`,`energy`,`energy`),N(`energy`,`energy`,`energyNews`,`energy`),M(`assets`,`assets.get`,`setting`,`asset`,`assets`),M(`look`,`theme`,``,`theme`),N(`look`,`theme`,`themeNews`),M(`size`,`size`,``,`size`),N(`size`,`size`,`sizeNews`),M(`size`,`setHeight`,`px`,`setHeight`),M(`size`,`insets`,``,`insets`),N(`size`,`insets`,`insetsNews`),N(`size`,`visibility`,`visibility`),M(`tile`,`tile.get`,``,`tile`),N(`tile`,`tile`,`tileNews`),M(`store`,`store.set`,`key, value`,`storeSet`,`storage`),M(`store`,`store.update`,`key, revision, value`,`storeUpdate`,`storage`),M(`store`,`store.get`,`key`,`storeGet`,`storage`),M(`store`,`store.keys`,`prefix`,`storeKeys`,`storage`),M(`store`,`store.remove`,`key`,`storeRemove`,`storage`),M(`store`,`store.batch`,`changes`,`storeBatch`,`storage`),N(`store`,`store`,`storeNews`,`storage`)],Mn=50,Nn=/(?<![^.'-])[^.'-]|(?<![A-Z])[A-Z]/g;function Pn(e,t,n){if(t===``)return[...e];let r=t.toLowerCase();return e.map(e=>{let t=n(e);return{one:e,times:[...t.matchAll(Nn)].filter(({index:e})=>t.slice(e).toLowerCase().startsWith(r)).length,begins:Number(t.toLowerCase().startsWith(r))}}).filter(({times:e})=>e>0).sort((e,t)=>t.begins-e.begins||t.times-e.times).map(({one:e})=>e)}var Fn=(e,t)=>t.length>0?{from:e,list:t.slice(0,Mn)}:null,F=(e,t)=>j(e,t).lines.at(-1).at(-1);function In(e){let t=j(e,`html`).lines.flat(),n=t.at(-1)?.ink===`text`,r=``;for(;t.length>0&&t.at(-1).ink===(n?`text`:`plain`);)r=t.pop().text+r;if(n){let e=t.filter(({ink:e})=>e!==`plain`).slice(-2);return e[0]?.ink===`word`&&e[0].text.toLowerCase()===`style`&&e[1]?.text===`=`?r.replace(/^["']/,``):null}let i=t.map(({ink:e})=>e).lastIndexOf(`name`);return i>0&&t[i].text.toLowerCase()===`style`&&t[i-1].text.endsWith(`<`)?r:null}function Ln(e,t){if(t===`js`)return F(e,t)?.ink===`text`;let n=t===`css`?e:t===`html`?In(e):null;if(n===null)return!1;let r=F(n,`css`)?.ink;return r!==`text`&&r!==`comment`}function Rn(e,t,n){let r=/(?<![\w-])var\(\s*--([\w-]*)$/i.exec(e)?.[1];if(r===void 0||!Ln(e,t))return null;let i=e=>e.startsWith(`--tile-`),a=[...n.filter(i),...n.filter(e=>!i(e))];return Fn(e.length-r.length-2,Pn(a,r,e=>e.slice(2)).map(e=>({insert:e,label:e,group:`token`,about:{token:e}})))}function zn(e,t){return t?e.event?`on`:e.name:e.event?`on('${e.name}', `:e.call.endsWith(`()`)?`${e.name}()`:`${e.name}(`}function Bn(e,t){let n=(e,t)=>({insert:t,label:e.call,group:e.group,about:e.about}),r=/(?<![\w$])Homey\??\.on\(\s*(["'`])([\w.]*)$/.exec(e);if(r){let t=r[2];return F(e,`js`)?.text===r[1]+t?Fn(e.length-t.length,Pn(P.filter(e=>e.event),t,({name:e})=>e).map(e=>n(e,e.name))):null}let i=/(?<![\w$])Homey\??\.([\w$.]*)$/.exec(e)?.[1];if(i===void 0)return null;let a=F(e,`js`)?.ink;return a===`text`||a===`comment`?null:Fn(e.length-i.length,Pn(P,i,e=>e.event?`on'${e.name}`:e.name).map(e=>n(e,zn(e,t===`(`))))}function Vn(e,t,n,r){let i=e.slice(0,t);return Rn(i,n,r)??(n===`js`?Bn(i,e.charAt(t)):null)}function Hn(e,t){let n=Array.from({length:t.length+1},(e,t)=>t);for(let[r,i]of[...e].entries()){let e=[r+1];for(let r=0;r<t.length;r+=1)e.push(Math.min(e[r]+1,n[r+1]+1,n[r]+(i===t[r]?0:1)));n=e}return n[t.length]}var Un=[...P.filter(({event:e})=>!e).map(({name:e})=>e),`on`];function Wn(e){return Un.map(t=>({one:t,off:Math.abs(t.length-e.length)>2?3:Hn(e,t)})).filter(({off:t})=>t<=2&&t*2<e.length).sort((e,t)=>e.off-t.off)[0]?.one??null}var I=e=>typeof e==`object`&&!!e&&!Array.isArray(e),Gn=e=>I(e)&&[e.html,e.css,e.js].every(e=>typeof e==`string`),Kn=e=>{try{return JSON.parse(e)}catch{return}},L=(e,t)=>JSON.stringify(t)===JSON.stringify(e.raw)?e:{...e,raw:t},qn=16,Jn=()=>[...crypto.getRandomValues(new Uint8Array(qn))].map(e=>(e%36).toString(36)).join(``);function Yn(e,t){let n=e;for(let r=2;t.includes(n);r+=1)n=`${e}-${r}`;return n}function Xn(e,t,n){let r=Yn(n===`nl`?`mijn-widget`:`my-widget`,t);return{key:Jn(),raw:{...e,id:r,widgetVersion:`1.0.0`},broken:null,from:`house`}}var Zn=e=>e===``?`1.0.0`:e.replace(/\d+(?!.*\d)/,e=>String(Number(e)+1).padStart(e.length,`0`));function Qn(e,t){return{key:Jn(),raw:{...e,widgetVersion:Zn(e.widgetVersion)},broken:null,from:t??`other`,...t===null?{ask:!0}:{}}}function $n(e,t){let{ask:n,...r}=e;return n?{...r,from:t?`house`:`other`}:e}function er(e){let t=ge(e,{draws:!0});if(!t.ok&&t.reason!==`bad-field`&&t.reason!==`too-big`)return null;let n=e.length>2e5?void 0:Kn(e)??(t.ok?{...t.widget}:void 0);return Gn(n)?{key:Jn(),raw:n,broken:null,from:`other`}:null}var tr=(e,t,n)=>L(e,{...e.raw,[t]:n});function nr(e,t){let n=Kn(t);return Gn(n)?L(e.broken===null?e:{...e,broken:null},n):e.broken===t?e:{...e,broken:t}}var rr=[`format`,`version`,`id`,`name`,`description`,`icon`,`widgetVersion`,`permissions`,`sizes`,`draws`,`settings`,`html`,`css`,`js`,`texts`],ir=[`id`,`type`,`title`,`default`,`min`,`max`,`values`,`device`,`kind`,`zone`,`file`];function ar(e,t){return I(e)?{...Object.fromEntries(t.filter(t=>Object.hasOwn(e,t)).map(t=>[t,e[t]])),...e}:e}function or(e){if(e.broken!==null)return e.broken;let{raw:t}=e,n=Array.isArray(t.settings)?{settings:t.settings.map(e=>ar(e,ir))}:{};return`${JSON.stringify(ar({...t,...n},rr),null,2)}\n`}function R(e){let t=e.broken===null?e.raw:Kn(e.broken);return t===void 0?{ok:!1,reason:`damaged`}:Ce(t,{draws:!0})}var sr=(e,t)=>Object.fromEntries(Object.entries({...e,...t}).filter(([,e])=>e!==void 0)),cr=(e,t)=>L(e,sr(e.raw,t)),lr={control:`devices`,history:`devices`,"storage-away":`storage`},ur=e=>e.version===2;function dr(e,t){let n=Array.isArray(e.permissions)?e.permissions:[],r=new Set(n);return t(r),r.size===n.length&&n.every(e=>r.has(e))?e:{...e,permissions:[...v.filter(e=>r.delete(e)),...r]}}function fr(e,t,n){return ur(e.raw)?L(e,dr(e.raw,e=>{if(n)for(let n of[t,lr[t]])n&&e.add(n);else for(let n of v)(n===t||lr[n]===t)&&e.delete(n)})):e}function pr(e,t){let{raw:n,aside:r,...i}=e;if(!ur(n))return e;let a=b.filter(e=>t.includes(e)),{draws:o,...s}=n,c=I(n.sizes)?n.sizes:null;if(a.length===0){if(o===void 0)return e;if(!r)return{...i,raw:s};let{permissions:t,settings:n,full:a}=r;return{...i,raw:{...s,permissions:t,settings:n,...a&&c?{sizes:{...c,full:a}}:{}}}}return o===void 0?{...i,aside:{permissions:n.permissions??[],settings:n.settings??[],full:c?.full===!0},raw:{...n,permissions:[],settings:[],draws:{kinds:a},...c?.full===!0?{sizes:{...c,full:!1}}:{}}}:L(e,{...n,draws:{...I(o)?o:{},kinds:a}})}function mr(e){let{raw:t}=e;if(t.version!==1)return e;let n=Array.isArray(t.sizes)?t.sizes.filter(e=>e===`single`||e===`wide`):[],r={version:1,settings:z(t).filter(I),sizes:n.length>0?n:[`single`,`wide`]};return L(e,{...t,version:2,permissions:v.filter(e=>y(r).has(e)),sizes:me(r)})}var z=e=>Array.isArray(e.settings)?e.settings:[],hr=e=>I(e)?e.type:void 0;function gr(e,t){switch(e){case`dropdown`:return{values:[{id:`one`,title:{en:`One`}}]};case`devices`:return{max:12};case`asset`:return{file:`image`};case`capability`:{let e=t.filter(e=>hr(e)===`device`).at(-1)?.id;return e===void 0?{}:{device:e}}default:return{}}}function B(e,t,n){let r=n===void 0?void 0:se[n],i={...e.raw,settings:t};return L(e,r&&ur(i)?dr(i,e=>{e.add(r)}):i)}var _r=(e,t,n)=>ie(ur(e)?2:1).includes(n)&&t.length<12&&!(n===`store`&&t.some(e=>hr(e)===`store`));function vr(e,t){let n=z(e.raw);if(!_r(e.raw,n,t))return e;let r=Yn(t,n.map(e=>I(e)?e.id:void 0)),i={en:`${r.charAt(0).toUpperCase()}${r.slice(1).replace(`-`,` `)}`};return B(e,[...n,{id:r,type:t,title:i,...gr(t,n)}],t)}function V(e,t,n){let r=z(e.raw);if(!(t in r))return e;if(n===null)return B(e,r.filter((e,n)=>n!==t));let i=I(r[t])?r[t]:{},{type:a}=n,o=a!==void 0&&a!==i.type;if(o&&!_r(e.raw,r.filter((e,n)=>n!==t),a))return e;let s=sr(o?Object.fromEntries(Object.entries(i).filter(([e])=>[`id`,`title`].includes(e)||!ir.includes(e))):i,{...o?{type:a,...gr(a,r.slice(0,t))}:{},...n,...o&&a===`store`?{id:`store`}:{}});return B(e,r.map((e,n)=>n===t?s:e),o?a:void 0)}function yr(e,t,n){let r=[...z(e.raw)];return!(t in r)||!(t+n in r)?e:([r[t],r[t+n]]=[r[t+n],r[t]],B(e,r))}var br=(e,t)=>e.map(({id:e,title:n})=>`${e} = ${_(n,t)}`).join(`
`);function xr(e,t,n){let r=e.split(`
`).flatMap(e=>{let[t=``,...n]=e.split(`=`),r=t.trim();return r===``?[]:[{id:r,title:n.join(`=`).trim()||r}]}),i=n.filter(e=>!r.some(({id:t})=>t===e.id));return r.map(({id:e,title:r})=>{let a=(n.find(t=>t.id===e)??i.find(e=>_(e.title,t)===r))?.title??{};return{id:e,title:_(a,t)===r?a:{...a,[t]:r}}})}var Sr=20,Cr=5;function H(e,t){let n=e.slice(0,t).split(/\r\n|\r|\n/);return{line:n.length,column:n.at(-1).length+1}}var wr=e=>H(e,e.length).line,Tr=e=>e.flat().map(({text:e,ink:t})=>t===`comment`?e.replace(/[^\r\n]/g,` `):t===`text`?e.replace(/[^\r\n]/g,`'`):e).join(``);function Er(e,{what:t,mark:n,line:r,column:i}){let a={tone:`error`,part:e,line:r,column:i};return t===`open`?{...a,what:`unclosed`,mark:n}:t===`close`?{...a,what:`extra`,mark:n}:{...a,what:t}}function Dr(e,t){if(e.tone!==`error`||e.column===void 0)return null;let n=e.column-1,r=t.slice(n);if(e.what===`unknown`){let t=e.name.split(`.`),i=RegExp(`^Homey(?:\\s*\\??\\.\\s*[\\w$]+){${t.length}}`).exec(r)?.[0],a=t.at(-1).length;return i?{at:n+i.length-a,length:a}:null}let i=e.what===`permission`||e.what===`format`?/^Homey(?:\.[\w$]+)*/.exec(r):/^(?:[\w$]+|\S)/.exec(r);return i?{at:n,length:i[0].length}:null}function Or(e,t){let n=({line:e,column:n})=>e!==null&&Number.isInteger(e)&&e>=1&&e<=t.lines.length?{line:e,...n===null?{}:{column:n}}:{line:null},[r]=e.filter(({kind:e})=>e===`syntax`),i=[];if(r){let e=n(r);i.push({tone:`error`,part:`js`,...e.line===null&&t.faults[0]?n(t.faults[0]):e,what:`syntax`,message:r.message})}else i.push(...t.faults.map(e=>Er(`js`,e)));let a=new Set;for(let t of e){let e=n(t),r=JSON.stringify([e.line,t.message]);t.kind!==`run`||a.has(r)||a.size>=Sr||(a.add(r),i.push({tone:`error`,part:`js`,...e,what:`run`,message:t.message}))}return i}var kr=P.filter(({event:e})=>!e),Ar=[`devices`,`control`,`flows`];function jr(e,t){let[n=``]=e;if(n===`on`)return P.find(e=>e.event&&e.name===t)??null;let r=`${e.join(`.`)}.`,i=kr.find(e=>r.startsWith(`${e.name}.`));if(i)return i;let a=kr.some(e=>e.name.startsWith(`${n}.`));if(a&&e.length===1)return null;let o=e.slice(0,2).join(`.`),s=Wn(o);return a||s!==null?{name:o,near:s}:{name:n,near:Wn(n)}}function Mr(e,t,n){let r=[],i=new Set,a=0,o=Array.isArray(n.permissions)?n.permissions:[];for(let{index:s,0:c,1:l=``}of t.matchAll(/(?<![\w$])Homey\s*\??\.\s*([\w$]+(?:\s*\??\.\s*[\w$]+)*)/g)){let t=/\s*\(\s*(["'`])([\w.]*)\1/y;t.lastIndex=s+c.length;let u=jr(l.split(/\s*\??\.\s*/),t.exec(e)?.[2]);if(u===null)continue;if(`near`in u){a+=1,a<=Sr&&r.push({tone:`error`,part:`js`,...H(e,s),what:`unknown`,...u});continue}let{wants:d,call:f}=u,p=n.version===1;d===void 0||i.has(f)||(p?Ar:o).includes(d)||(i.add(f),r.push({tone:`error`,part:`js`,...H(e,s),...p?{what:`format`,call:f}:{what:`permission`,permission:d,call:f}}))}return r}function Nr(e,t,{draws:n}){let r=[...t.matchAll(/(?<![\w$])Homey\s*\??\.\s*(tile(?![\w$])|on\s*\(\s*(["'`]))/g)].find(({index:t,0:n,2:r})=>r===void 0||e.startsWith(`tile${r}`,t+n.length));return n===void 0?r?[{tone:`warning`,part:`js`,...H(e,r.index),what:`no-tile`}]:[]:r||!Hr(n)||/(?<![\w$])tile(?![\w$])/.test(t)?[]:[{tone:`warning`,part:`js`,line:null,what:`tile-unused`}]}var Pr=({what:e,line:t,...n},r)=>{if(e!==`run`||!(`message`in n)||!/not a function|undefined/.test(n.message))return!1;let i=n.message.replace(/\?(?=\.)/g,``);return r.some(e=>e.what===`unknown`&&e.line===t&&i.split(`Homey.${e.name}`).slice(1).some(e=>!/^[\w$]/.test(e)))},Fr=/(?<![-\w])(color|background(?:-color)?|(?:border|outline)(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?(?:-color)?)\s*:([^;{}]*)/gi,Ir=/#[\da-f]+(?![-\w])|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\([^()]*\)|[-\w]+\(|[()]|[-\w]+/gi,Lr=e=>/^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(e)||/\)$/.test(e)||Object.hasOwn(ze,e.toLowerCase());function Rr(e,t,n){let r=[];for(let{index:i,0:a,1:o=``,2:s=``}of t.matchAll(Fr)){if(!/^[;{}]?$/.test(t.slice(0,i).trimEnd().slice(-1)))continue;let c=o.toLowerCase(),l=c===`color`?`--tile-fg`:c.startsWith(`background`)?`--tile-bg`:`--c-outline`,u=n&&l.startsWith(`--tile-`)?{on:l.replace(`--tile-`,`--tile-on-`)}:{},d=0;for(let{index:t,0:n}of s.matchAll(Ir))if(n===`)`?--d:n.endsWith(`(`)?d+=1:d===0&&Lr(n)&&r.push({tone:`tip`,part:`css`,...H(e,i+a.length-s.length+t),what:`colour`,colour:n,token:l,...u}),r.length===Cr)return r}return r}var zr=/"[^"\\]*(?:\\[^][^"\\]*)*"|[{}[\],]|[^\s{}[\],:"]+/g;function Br(e,t){let n=t.match(/[^.[\]]+/g)??[],r=[],i=!1,[a,o]=[0,0],s=e=>{r.length>=a&&r.length<=n.length&&r.every(({at:e},t)=>String(e)===n[t])&&([a,o]=[r.length,e])};for(let{index:t,0:n}of e.matchAll(zr)){let e=r.at(-1);n===`}`||n===`]`?r.pop():n===`,`?(e?.list&&(e.at=Number(e.at)+1),i=!0):e?.list===!1&&i?(e.at=JSON.parse(n),i=!1,s(t)):(e?.list!==!1&&s(t),n===`{`&&(r.push({list:!1,at:``}),i=!0),n===`[`&&r.push({list:!0,at:0}))}return H(e,o)}function Vr(e,t){let n=/(?:\(| at )line (\d+) column (\d+)(?:\)| of the JSON data)$/.exec(e);if(n)return Number(n[1])<=wr(t)?{line:Number(n[1]),column:Number(n[2])}:null;let r=/ at position (\d+)$/.exec(e);return r?H(t,Number(r[1])):null}var Hr=e=>typeof e==`object`&&!!e&&!Array.isArray(e);function Ur(e,t){let n=e.raw;if(e.broken!==null)try{n=JSON.parse(t)}catch(e){let n=e instanceof Error?e.message:String(e),[r]=j(t,`json`).faults;return{tone:`error`,part:`file`,...Vr(n,t)??(r?{line:r.line,column:r.column}:{line:null}),what:`json`,message:n}}let r=Ce(n,{draws:!0});if(r.ok)return null;if(r.reason===`too-big`)return{tone:`error`,part:`file`,line:null,what:`too-big`,size:Math.max(JSON.stringify(n).length,he+1)};let{format:i,version:a,draws:o,permissions:s}=Hr(n)?n:{},c=!Array.isArray(s)||s.every(e=>v.includes(e)),l=r.field??(i===`expressive-home-widget`?a!==1&&a!==2?`version`:o!==void 0&&c?`draws`:`permissions`:`format`);return{tone:`error`,part:`file`,line:Br(t,l).line,what:`field`,field:l}}var Wr=[`error`,`warning`,`tip`],Gr=[`html`,`css`,`js`,`settings`,`file`];function Kr({html:e,css:t,js:n,settings:r,texts:i},a){let o=new Set,s=Object.entries(Object(i)).flatMap(([e,t])=>Object.keys(Object(t)).map(t=>`texts.${e}.${t}`));return sn({html:e,css:t,js:n,settings:r,texts:i}).flatMap(({flag:e,part:t,line:n})=>{let r=t===`file`?a===null?null:Br(a,s[n-1]).line:n,i=`${t} ${r} ${e}`;return o.has(i)?[]:(o.add(i),[{tone:`warning`,part:t,line:r,what:`flag`,flag:e}])})}function qr({work:e,faults:t,ready:n,file:r}){let{html:i,css:a,js:o}=e.raw,s=j(o,`js`),c=j(a,`css`),l=r!==void 0&&nr(e,r)===e?r:or(e),u=Ur(e,l),d=Tr(s.lines),f=Mr(o,d,e.raw),p=[...c.faults.map(e=>Er(`css`,e)),...Or(t,s).filter(e=>!Pr(e,f)),...f,...Nr(o,d,e.raw),...n===!1&&t.length===0?[{tone:`error`,part:`js`,line:null,what:`not-ready`}]:[],...u?[u]:[],...Kr(e.raw,e.broken===null?l:null),...Rr(a,Tr(c.lines),e.raw.draws!==void 0)],m=({tone:e,part:t,line:n})=>[Wr.indexOf(e),Gr.indexOf(t),n??1/0];return p.sort((e,t)=>{let[n,r]=[m(e),m(t)],i=n.findIndex((e,t)=>e!==r[t]);return i<0?0:n[i]-r[i]})}var Jr=[[`empty`,{format:`expressive-home-widget`,version:2,id:`empty`,name:{en:`Empty widget`,nl:`Lege widget`},description:{en:`A title and a line of text, to begin with`,nl:`Een titel en een regel tekst, om mee te beginnen`},icon:`widgets`,widgetVersion:`1.0.0`,permissions:[],sizes:{cols:[1,4],rows:[1,3],panel:!0,full:!1},settings:[],html:`<main>
  <h1></h1>
  <p></p>
</main>`,css:`/* The values of the theme are here by name, so the widget looks like the rest and goes dark with it. */
body { margin: 0; }
h1, p { margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
main { box-sizing: border-box; height: 100vh; padding: 0 var(--tile-pad, 14px); display: grid; align-content: center; overflow: hidden; color: var(--tile-fg); font-family: var(--font-family); }
h1 { font-size: var(--type-label-l-size, 15px); line-height: var(--type-label-l-line, 20px); font-weight: var(--weight-strong, 600); }
p { font-size: var(--type-body-s-size, 13px); line-height: var(--type-body-s-line, 16px); color: var(--tile-state-fg); }`,js:`// Runs once, when the page of the widget is there.
function onHomeyReady(Homey) {
  // every text is there in both languages: see \`texts\` in the file
  document.querySelector('h1').textContent = Homey.__('title');
  document.querySelector('p').textContent = Homey.__('line');
  // until this the dashboard shows nothing of it
  Homey.ready();
}`,texts:{en:{title:`My widget`,line:`This is where it begins`},nl:{title:`Mijn widget`,line:`Hier begint het`}}}],[`one-device`,{format:`expressive-home-widget`,version:2,id:`one-device`,name:{en:`One device`,nl:`Eén apparaat`},description:{en:`How a device is, with a button to switch it on and off`,nl:`Hoe het met een apparaat staat, met een knop om het aan en uit te zetten`},icon:`lightbulb`,widgetVersion:`1.0.0`,permissions:[`devices`,`control`],sizes:{cols:[1,2],rows:[1,2],panel:!1,full:!1},settings:[{id:`device`,type:`device`,title:{en:`Device`,nl:`Apparaat`}},{id:`value`,type:`capability`,title:{en:`What it shows`,nl:`Wat hij toont`},device:`device`}],html:`<article class="device">
  <div class="words">
    <h1 class="name"></h1>
    <p class="said" role="status"></p>
    <p class="state"></p>
  </div>
  <button type="button" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v9M7 6.4a8 8 0 1 0 10 0"/></svg></button>
</article>`,css:`body { margin: 0; }
h1, p { margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
[hidden] { display: none !important; }
.device { box-sizing: border-box; height: 100vh; padding: 0 var(--tile-pad, 14px); display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; align-content: center; align-items: center;
  overflow: hidden; color: var(--tile-fg); font-family: var(--font-family); }
.words { min-width: 0; }
.name { font-size: var(--type-label-l-size, 15px); line-height: var(--type-label-l-line, 20px); font-weight: var(--weight-strong, 600); }
.state, .said { font-size: var(--type-body-s-size, 13px); line-height: var(--type-body-s-line, 16px); color: var(--tile-state-fg); }
/* what went wrong stands in the place of how the device is */
.said:not(:empty) + .state { display: none; }
button { all: unset; box-sizing: border-box; min-width: 48px; min-height: 48px; border-radius: 24px; cursor: pointer; display: grid; place-items: center;
  background: var(--tile-icon-bg); color: var(--tile-icon-fg); transition: background-color .15s; }
button[aria-pressed="true"] { background: var(--tile-icon-on-bg); color: var(--tile-icon-on-fg); }
button:focus-visible { outline: var(--focus-width, 3px) solid var(--focus-color, currentColor); outline-offset: -5px; }
svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2px; stroke-linecap: round; }
/* one place wide, with room for it: the button on top */
@media (max-width: 239px) and (min-height: 100px) {
  .device { grid-template-columns: minmax(0, 1fr); }
  button { order: -1; justify-self: start; }
}
@media (prefers-reduced-motion: reduce) { button { transition: none; } }`,js:`// One device: how it is, and a button for one that can be switched on and off.
function onHomeyReady(Homey) {
  const settings = Homey.getSettings();
  const find = (selector) => document.querySelector(selector);
  const button = find('button');

  // the device that was chosen in the settings; null when there is none, or when it is gone
  const chosen = () => Homey.devices.get(Homey.getDeviceIds('device')[0]);

  // a number as this language writes it, with what it is measured in
  function amount({ value, units, max }) {
    // a part of a whole can also run from 0 to 1
    const number = units === '%' && max === 1 ? value * 100 : value;
    const text = number.toLocaleString(Homey.language(), { maximumFractionDigits: 1 });
    return units ? text + ' ' + units : text;
  }

  // the value that was chosen; without one, whether the device is on
  function stateOf({ available, capabilities }) {
    if (!available) return Homey.__('away');
    const cap = capabilities[settings.value] || capabilities.onoff;
    if (!cap || cap.value === null) return '';
    if (typeof cap.value === 'number') return amount(cap);
    if (typeof cap.value === 'string') return cap.value;
    return cap.id === 'onoff' ? Homey.__(cap.value ? 'on' : 'off') : cap.title + ': ' + Homey.__(cap.value ? 'yes' : 'no');
  }

  function show() {
    const device = chosen();
    const onoff = device && device.available ? device.capabilities.onoff : undefined;
    find('.name').textContent = device ? device.name : Homey.__('choose');
    find('.state').textContent = device ? stateOf(device) : '';
    find('.said').textContent = '';
    button.hidden = !onoff || !onoff.setable;
    button.setAttribute('aria-label', device ? device.name : '');
    button.setAttribute('aria-pressed', String(onoff !== undefined && onoff.value === true));
  }

  button.addEventListener('click', async () => {
    const { id, capabilities } = chosen();
    // the answer is one word; how the device is by then comes by itself, as news of the device
    const answer = await Homey.devices.setCapabilityValue(id, 'onoff', capabilities.onoff.value !== true);
    if (answer === 'refused') find('.said').textContent = Homey.__('refused');
  });

  Homey.on('device', show);
  Homey.on('devices', show);
  show();
  Homey.ready();
}`,texts:{en:{choose:`Choose a device`,on:`On`,off:`Off`,yes:`yes`,no:`no`,away:`Not reachable`,refused:`That did not work`},nl:{choose:`Kies een apparaat`,on:`Aan`,off:`Uit`,yes:`ja`,no:`nee`,away:`Niet bereikbaar`,refused:`Dat lukte niet`}}}],[`room`,{format:`expressive-home-widget`,version:2,id:`room-card`,name:{en:`Room card`,nl:`Kamerkaart`},description:{en:`One room: what is measured there, its last day, the weather outside and a photo`,nl:`Eén kamer: wat er gemeten wordt, de laatste dag, het weer buiten en een foto`},icon:`meeting_room`,widgetVersion:`1.0.0`,permissions:[`devices`,`zones`,`history`,`weather`,`assets`],sizes:{cols:[1,4],rows:[1,3],panel:!0},settings:[{id:`room`,type:`zone`,title:{en:`Room`,nl:`Kamer`}},{id:`photo`,type:`asset`,file:`image`,title:{en:`Photo`,nl:`Foto`}}],html:`<article class="card" data-shape="small">
  <img class="photo" alt="" hidden>
  <div class="head"><h1 class="name"></h1><p class="about"></p></div>
  <p class="value"></p>
  <div class="values" role="group"></div>
  <figure class="history">
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path class="line" d=""/></svg>
    <figcaption></figcaption>
  </figure>
</article>`,css:`/* The shape comes from the script: small, wide (one row), mid or tall. */
body { margin: 0; }
h1, p, figure { margin: 0; }
[hidden] { display: none !important; }
.card { --line: calc(var(--type-body-s-size, 13px) * var(--type-body-s-line, 1.35)); box-sizing: border-box; height: 100vh; padding: var(--tile-pad, 14px); overflow: hidden; color: var(--tile-fg); font-family: var(--font-family);
  display: grid; grid-template-columns: auto minmax(0, 1fr) auto; grid-template-areas: "photo head value" "values values values" "history history history";
  grid-template-rows: auto auto minmax(0, 1fr); row-gap: 10px; align-items: center; }
.photo { grid-area: photo; margin-right: 12px; width: 48px; height: 48px; object-fit: cover; border-radius: var(--shape-md, 12px); }
.head { grid-area: head; min-width: 0; }
.name { font-size: var(--type-label-l-size, 15px); line-height: var(--type-label-l-line, 20px); font-weight: var(--weight-strong, 600); }
.about { display: flex; flex-wrap: wrap; height: calc(var(--lines, 1) * var(--line)); overflow: hidden; font-size: var(--type-body-s-size, 13px); line-height: var(--line); color: var(--tile-state-fg); }
.about span { white-space: pre; }
.name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.value { grid-area: value; margin-left: 12px; font-size: var(--type-title-size, 20px); line-height: 1.2; font-weight: var(--weight-strong, 600); font-variant-numeric: tabular-nums; white-space: nowrap; }
.values { grid-area: values; display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; }
button { all: unset; box-sizing: border-box; flex: none; min-width: 48px; min-height: 48px; padding: 0 16px; border-radius: 24px; cursor: pointer; display: grid; place-items: center;
  font-size: var(--type-label-m-size, 13px); font-weight: var(--weight-medium, 500); background: var(--c-secondary-container); color: var(--c-on-secondary-container); transition: background-color .15s; }
button[aria-pressed="true"] { background: var(--c-primary); color: var(--c-on-primary); }
button:focus-visible { outline: var(--focus-width, 3px) solid var(--focus-color, currentColor); outline-offset: -5px; }
.history { grid-area: history; align-self: stretch; min-height: 0; display: grid; grid-template-rows: minmax(0, 1fr) auto; gap: 4px; }
svg { display: block; width: 100%; height: 100%; min-height: 0; }
.line { fill: none; stroke: var(--c-primary); stroke-width: 3px; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
figcaption { font-size: var(--type-body-s-size, 13px); line-height: var(--line); color: var(--tile-state-fg); }

[data-shape="small"] { align-content: center; grid-template-areas: "photo head value"; grid-template-rows: auto; }
[data-shape="small"] :is(.photo, .values, .history), [data-shape="mid"] .history, [data-shape="wide"] .values { display: none; }
[data-shape="mid"] { align-content: center; grid-template-areas: "photo head value" "values values values"; grid-template-rows: auto auto; }
[data-shape="wide"] { grid-template: "photo head history value" minmax(0, 1fr) / auto minmax(0, 1fr) minmax(0, 1fr) auto; }
[data-shape="wide"] .history { margin-left: 12px; }
[data-shape="wide"] .about { --lines: 2; }
@media (max-height: 80px) { figcaption { display: none; } }
@media (max-width: 420px) {
  [data-shape="wide"] .sky { display: none; }
  [data-shape="wide"] .photo:not([hidden]) ~ .history { display: none; }
  [data-shape="wide"] .photo:not([hidden]) ~ .head { grid-column: 2 / 4; }
}
@media (max-width: 240px) and (max-height: 219px) { [data-shape="tall"] .values { display: none; } }
/* narrow: the lights and the weather below each other */
@media (max-width: 240px) and (min-height: 100px) {
  .card { row-gap: 6px; grid-template: "head head" "value photo" "values values" "history history" minmax(0, 1fr) / minmax(0, 1fr) auto; }
  .value { margin-left: 0; }
  .photo { margin: 0; width: 36px; height: 36px; }
  .dot { display: none; }
  .lights { flex-basis: 100%; }
  .card:not([data-shape="tall"]) { grid-template: "head head" "value photo" / minmax(0, 1fr) auto; }
  [data-shape="mid"] .values { display: none; }
}
@media (max-width: 240px) and (min-height: 120px) { .about { --lines: 2; } }
@media (max-width: 240px) and (max-height: 99px) {
  .card { grid-template: "head" auto "value" auto / minmax(0, 1fr); row-gap: 0; }
  .about { display: none; }
  .value { margin-left: 0; font-size: var(--type-label-l-size, 15px); }
}
@media (min-width: 440px) and (min-height: 320px) {
  .photo { width: 88px; height: 88px; border-radius: var(--shape-lg, 16px); }
  .name { font-size: var(--type-title-size, 20px); line-height: var(--type-title-line, 26px); }
  .value { font-size: 40px; }
}
@media (prefers-reduced-motion: reduce) { button { transition: none; } }`,js:`// One room, only to look at: it asks for no right to control anything.
const SHOWN = ['measure_temperature', 'measure_humidity', 'measure_co2', 'measure_luminance', 'measure_power'];
const PERIOD = 'last24Hours';
const HISTORY_AGE = 10 * 60 * 1000;
const WEATHER_AGE = 6 * 60 * 60 * 1000;

function onHomeyReady(Homey) {
  const settings = Homey.getSettings();
  const find = (name) => document.querySelector('.' + name);
  const card = find('card');
  const say = (key, words = {}) => Object.entries(words).reduce((text, [name, word]) => text.replace('{' + name + '}', word), Homey.__(key));
  // never minus zero
  const amount = (value, unit) => (Math.abs(value) < 0.05 ? 0 : value).toLocaleString(Homey.language(), { maximumFractionDigits: 1 }) + (unit ? ' ' + unit : '');

  let name = '';
  let weather = null;
  let visible = true;
  // the value on the card; the history of each value, and when it was asked for
  let chosen = SHOWN[0];
  const days = new Map();

  // ----- what is in the room -----

  const devices = () => Homey.getDeviceIds('room').map((id) => Homey.devices.get(id));

  // of every kind of value the first device that has it
  function valuesNow() {
    const all = devices().flatMap((device) => Object.values(device.capabilities).map((cap) => ({ device: device.id, cap })));
    return SHOWN.map((id) => all.find(({ cap }) => cap.id === id && typeof cap.value === 'number')).filter((one) => one !== undefined);
  }

  function aboutNow() {
    const on = devices().filter((device) => device.class === 'light' && device.capabilities.onoff && device.capabilities.onoff.value === true).length;
    const fresh = weather && (weather.at === null || Date.now() - weather.at < WEATHER_AGE);
    const lights = on === 0 ? '' : on === 1 ? Homey.__('light') : say('lights', { n: on });
    const word = fresh && weather.known ? Homey.__(weather.icon) : '';
    // one without room goes as a whole
    return Object.entries({
      lights, dot: lights && fresh ? ' · ' : '',
      outside: fresh ? say('outside', { t: amount(Math.round(weather.temperature), weather.unit) }) : '', sky: word && ', ' + word,
    }).filter(([, text]) => text).map(([className, textContent]) => Object.assign(document.createElement('span'), { className, textContent }));
  }

  function show() {
    const values = valuesNow();
    const now = values.find(({ cap }) => cap.id === chosen) || values[0];
    find('name').textContent = settings.room === null ? Homey.__('choose') : name;
    find('about').replaceChildren(...(settings.room === null ? [] : aboutNow()));
    find('value').textContent = now ? amount(now.cap.value, now.cap.units) : '';
    showButtons(values, now);
    showHistory(now);
  }

  // a button that stays is the same one: it keeps the focus
  function showButtons(values, now) {
    const group = find('values');
    const wanted = values.length > 1 ? values : [];
    for (const button of [...group.children]) if (!wanted.some(({ cap }) => cap.id === button.dataset.id)) button.remove();
    wanted.forEach(({ cap }, at) => {
      let button = [...group.children].find((one) => one.dataset.id === cap.id);
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.dataset.id = cap.id;
        button.addEventListener('click', () => { chosen = cap.id; show(); });
        group.insertBefore(button, group.children[at] || null);
      }
      button.textContent = cap.title;
      button.setAttribute('aria-pressed', String(cap.id === now.cap.id));
    });
  }

  // ----- the last day -----

  // a point without a value is a gap: the line begins again after it
  function lineOf({ start, end, points }, low, high) {
    let pen = 'M';
    return points.map(({ at, value }) => {
      if (value === null) { pen = 'M'; return ''; }
      const x = ((at - start) / Math.max(1, end - start)) * 100;
      const y = high === low ? 20 : 38 - ((value - low) / (high - low)) * 36;
      const step = pen + x.toFixed(2) + ' ' + y.toFixed(2);
      pen = 'L';
      return step;
    }).filter(Boolean).join(' ');
  }

  // asked for only while seen, and not again within ten minutes
  function showHistory(now) {
    const seen = visible && (card.dataset.shape === 'wide' || card.dataset.shape === 'tall');
    find('history').hidden = !now;
    if (!now || !seen) return;
    const key = now.device + ' ' + now.cap.id;
    const day = days.get(key);
    if (!day || Date.now() - day.at > HISTORY_AGE) {
      const asked = { at: Date.now(), reply: day ? day.reply : null };
      days.set(key, asked);
      Homey.history.get(now.device, now.cap.id, PERIOD).then((reply) => { asked.reply = reply; show(); });
    }
    const { reply } = days.get(key);
    const known = reply && reply.ok ? reply.value.points.map(({ value }) => value).filter((value) => value !== null) : [];
    const [low, high] = [Math.min(...known), Math.max(...known)];
    find('line').setAttribute('d', known.length > 0 ? lineOf(reply.value, low, high) : '');
    document.querySelector('figcaption').textContent = !reply ? ''
      : known.length > 0 ? say('day', { low: amount(low, ''), high: amount(high, reply.value.unit) })
        : Homey.__(reply.ok || reply.reason === 'none' ? 'noHistory' : 'notNow');
  }

  // ----- what comes from the dashboard -----

  function fit() {
    const { width, height } = Homey.size();
    card.dataset.shape = height >= 180 ? 'tall' : height >= 124 ? 'mid' : width >= 320 ? 'wide' : 'small';
    show();
  }

  async function readName() {
    if (settings.room === null) return;
    const reply = await Homey.zones.get(settings.room);
    if (reply.ok) name = reply.value.name;
    show();
  }

  Homey.on('device', show);
  Homey.on('devices', () => { show(); if (name === '') readName(); });
  Homey.on('size', fit);
  Homey.on('visibility', (news) => { visible = news.visible; show(); });
  Homey.on('weather', (reply) => { weather = reply.ok ? reply.value : null; show(); });
  setInterval(show, HISTORY_AGE);

  if (settings.photo) {
    Homey.assets.get('photo').then((reply) => {
      find('photo').hidden = !reply.ok;
      if (reply.ok) find('photo').src = reply.value;
    });
  }

  find('values').setAttribute('aria-label', Homey.__('values'));
  fit();
  readName().then(() => Homey.ready());
}`,texts:{en:{choose:`Choose a room`,light:`1 light on`,lights:`{n} lights on`,outside:`Outside {t}`,day:`Last 24 hours: {low} to {high}`,values:`What the card shows`,noHistory:`No history of this value`,notNow:`The history cannot be read now`,sunny:`sunny`,clear_night:`clear`,partly_cloudy_day:`partly cloudy`,partly_cloudy_night:`partly cloudy`,cloud:`cloudy`,rainy:`rain`,weather_snowy:`snow`,thunderstorm:`thunder`,foggy:`fog`},nl:{choose:`Kies een kamer`,light:`1 lamp aan`,lights:`{n} lampen aan`,outside:`Buiten {t}`,day:`Laatste 24 uur: {low} tot {high}`,values:`Wat de kaart toont`,noHistory:`Geen geschiedenis van deze waarde`,notNow:`De geschiedenis is nu niet te lezen`,sunny:`zonnig`,clear_night:`helder`,partly_cloudy_day:`half bewolkt`,partly_cloudy_night:`half bewolkt`,cloud:`bewolkt`,rainy:`regen`,weather_snowy:`sneeuw`,thunderstorm:`onweer`,foggy:`mist`}}}],[`list`,{format:`expressive-home-widget`,version:2,id:`list`,name:{en:`My list`,nl:`Mijn lijst`},description:{en:`A list to tick off, the same on every device`,nl:`Een lijst om af te vinken, op elk apparaat gelijk`},icon:`checklist`,widgetVersion:`1.0.0`,permissions:[`storage`,`storage-away`],sizes:{cols:[2,4],rows:[2,3],panel:!0},settings:[{id:`title`,type:`text`,title:{en:`Title`,nl:`Titel`},default:``},{id:`store`,type:`store`,title:{en:`Keep it in`,nl:`Bewaren in`}}],html:`<main>
  <h1 tabindex="-1"></h1>
  <div class="bar"><input class="new" type="text" maxlength="200" autocomplete="off"><button class="add" type="button"></button></div>
  <p class="say" role="status"></p>
  <ul></ul>
  <button class="clear" type="button" disabled></button>
</main>`,css:`body { margin: 0; }
h1, p, ul { margin: 0; padding: 0; }
main { box-sizing: border-box; height: 100vh; padding: var(--tile-pad, 14px); display: flex; flex-direction: column; gap: 6px; overflow-y: auto; color: var(--tile-fg); font-family: var(--font-family); font-size: var(--type-label-l-size, 15px); }
h1 { outline: none; font-size: var(--type-label-l-size, 15px); line-height: var(--type-label-l-line, 20px); font-weight: var(--weight-strong, 600); }
.bar { display: flex; gap: 8px; }
.new { all: unset; box-sizing: border-box; flex: 1; min-width: 0; min-height: 48px; padding: 0 16px; border-radius: 24px; background: var(--c-surface-container-highest); color: var(--c-on-surface); }
.new::placeholder { color: var(--c-on-surface-variant); opacity: 1; }
button { all: unset; box-sizing: border-box; flex: none; min-width: 48px; min-height: 48px; padding: 0 16px; border-radius: 24px; cursor: pointer; display: grid; place-items: center;
  font-weight: var(--weight-medium, 500); background: var(--c-secondary-container); color: var(--c-on-secondary-container); transition: opacity .15s; }
button:disabled, .new:disabled { cursor: default; opacity: .5; }
.clear { align-self: flex-start; }
/* on a low tile it is there once it has something to do */
@media (max-height: 200px) { .clear:disabled { display: none; } }
.say { font-size: var(--type-body-s-size, 13px); line-height: var(--type-body-s-line, 16px); color: var(--tile-state-fg); }
.say:empty { display: none; }
ul { list-style: none; flex: 1 0 auto; }
label { display: flex; align-items: center; gap: 12px; min-height: 48px; cursor: pointer; overflow-wrap: anywhere; }
label input { flex: none; width: 24px; height: 24px; margin: 0; accent-color: var(--c-primary); }
label:has(input:checked) span { color: var(--tile-state-fg); text-decoration: line-through; }
.new:focus-visible, button:focus-visible, label:has(:focus-visible) { outline: var(--focus-width, 3px) solid var(--focus-color, currentColor); outline-offset: -3px; border-radius: 24px; }
label input:focus-visible { outline: none; }
@media (prefers-reduced-motion: reduce) { button { transition: none; } }`,js:`// Every line has a key of its own, so two devices that add something at the same moment never lose what the other added.
const PREFIX = 'item:';
// each line is a question of its own, and a widget may send 200 messages per second
const MOST = 100;
const WAITING_MS = 60 * 1000;

function onHomeyReady(Homey) {
  const settings = Homey.getSettings();
  const find = (selector) => document.querySelector(selector);
  const list = find('ul');
  // what is kept, by its key: { text, done, revision }
  const lines = new Map();

  // what came of the last thing, or that there is nothing on it
  let news = '';
  let fading = null;
  const tell = () => { find('.say').textContent = Homey.__(news || (lines.size === 0 ? 'empty' : '')); };
  function say(key) {
    news = key;
    clearTimeout(fading);
    // nothing tells when a change that waited has arrived, so this does not stay
    if (key === 'waiting') fading = setTimeout(() => say(''), WAITING_MS);
    tell();
  }
  const REASONS = { full: 'full', 'too-big': 'full', 'not-allowed': 'not-allowed', gone: 'gone', conflict: 'changed', unavailable: 'notNow', none: 'choose' };
  const why = (reason) => say(REASONS[reason] || 'failed');

  // ----- reading -----

  async function readLine(key) {
    const reply = await Homey.store.get(key);
    if (!reply.ok) return why(reply.reason);
    const { value, revision } = reply.value;
    if (value && typeof value.text === 'string') lines.set(key, { text: value.text, done: value.done === true, revision });
    else lines.delete(key);
  }

  // everything at most once per second: a store that others are busy in would have this widget send too much
  let last = 0;
  let turn = null;

  async function readAll() {
    const reply = await Homey.store.keys(PREFIX);
    if (!reply.ok) return why(reply.reason);
    last = Date.now();
    const keys = reply.value.slice(-MOST);
    for (const key of [...lines.keys()]) if (!keys.includes(key)) lines.delete(key);
    await Promise.all(keys.map(readLine));
    show();
  }

  async function read(keys) {
    if (keys.length > 20) {
      turn = turn || setTimeout(() => { turn = null; readAll(); }, Math.max(0, last + 1000 - Date.now()));
      return;
    }
    await Promise.all(keys.map(readLine));
    show();
  }

  // ----- changing: shown at once, because the answer can take seconds; that says what came of it -----

  function told(reply) {
    if (!reply.ok) why(reply.reason); else if (reply.value.waiting) say('waiting');
    return reply.ok;
  }

  async function add() {
    const field = find('.new');
    const typed = field.value;
    const text = typed.trim();
    if (text === '') return;
    if (lines.size >= MOST) return say('full');
    // a key that begins with the time puts the lines in order by itself
    const key = PREFIX + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    field.value = '';
    lines.set(key, { text, done: false, revision: 0 });
    say('');
    show();
    if (told(await Homey.store.set(key, { text, done: false }))) await readLine(key);
    else {
      lines.delete(key);
      // back to where it was typed, but not over what was typed there since
      if (field.value === '') field.value = typed;
    }
    show();
  }

  // the last change of a line that is on its way: the answer to an earlier one says nothing any more
  const changes = new Map();

  async function tick(key, done) {
    const line = lines.get(key);
    if (!line) return;
    const change = { text: line.text, done };
    changes.set(key, change);
    lines.set(key, { ...line, done });
    say('');
    show();
    // only when nobody else changed this line meanwhile; if somebody did, the answer has what it is now
    let reply = await Homey.store.update(key, line.revision, change);
    // still the same text: only the tick is another, or an earlier change of this device arrived. Then once more, from what is there now
    if (changes.get(key) === change && reply.reason === 'conflict' && reply.value && reply.value.text === line.text) reply = await Homey.store.update(key, reply.revision, change);
    if (changes.get(key) !== change) return;
    changes.delete(key);
    told(reply);
    await readLine(key);
    show();
  }

  async function clear() {
    const done = [...lines.keys()].filter((key) => lines.get(key).done);
    for (const key of done) {
      lines.delete(key);
      changes.delete(key);
    }
    say('');
    show();
    // the button has nothing left to do, so the focus goes on from the top
    find('h1').focus();
    // one change, however many lines it is
    if (!told(await Homey.store.batch(done.map((key) => ({ remove: key }))))) await read(done);
  }

  // ----- showing: a line that stays is the same one, so that it keeps the focus -----

  function rowOf(key) {
    const row = document.createElement('li');
    const label = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.addEventListener('change', () => tick(key, box.checked));
    label.append(box, document.createElement('span'));
    row.dataset.key = key;
    row.append(label);
    return row;
  }

  function show() {
    const keys = [...lines.keys()].sort().reverse();
    for (const row of [...list.children]) if (!lines.has(row.dataset.key)) row.remove();
    keys.forEach((key, at) => {
      if (!list.children[at] || list.children[at].dataset.key !== key) list.insertBefore(rowOf(key), list.children[at] || null);
      const { text, done } = lines.get(key);
      list.children[at].querySelector('input').checked = done;
      list.children[at].querySelector('span').textContent = text;
    });
    find('.clear').disabled = !keys.some((key) => lines.get(key).done);
    tell();
  }

  // ----- the page -----

  find('h1').textContent = settings.title || Homey.__('title');
  find('.new').placeholder = Homey.__('new');
  find('.new').setAttribute('aria-label', Homey.__('new'));
  find('.add').textContent = Homey.__('add');
  find('.clear').textContent = Homey.__('clear');
  find('.add').addEventListener('click', add);
  find('.clear').addEventListener('click', clear);
  // a form is not sent from this frame, so Enter is heard by itself; not the one that ends a word somebody composes
  find('.new').addEventListener('keydown', (event) => { if (event.key === 'Enter' && !event.isComposing) add(); });

  if (!settings.store) {
    find('.new').disabled = true;
    find('.add').disabled = true;
    say('choose');
    Homey.ready();
    return;
  }
  // from before the first question: when that comes too early, the news says that there is something to read now
  Homey.on('store', ({ keys, by, reason }) => {
    // what this widget changed itself it knows already
    if (by === 'here' && !reason) return;
    if (reason) why(reason); else say('');
    if (reason !== 'gone') return read(keys.filter((key) => key.startsWith(PREFIX)));
    lines.clear();
    show();
  });
  readAll().then(() => Homey.ready());
}`,texts:{en:{title:`My list`,new:`New line`,add:`Add`,clear:`Remove what is ticked`,empty:`Nothing on it yet`,choose:`Choose where to keep it, in the settings of this widget`,notNow:`Cannot be read now`,waiting:`Your Homey did not answer at once; the change is kept and gets there by itself`,changed:`This line was just changed elsewhere`,full:`The list is full`,"not-allowed":`This device may not change the list`,gone:`What was kept is no longer there`,failed:`That did not work; try again in a moment`},nl:{title:`Mijn lijst`,new:`Nieuwe regel`,add:`Toevoegen`,clear:`Afgevinkte weghalen`,empty:`Er staat nog niets op`,choose:`Kies waar dit bewaard wordt, bij de instellingen van deze widget`,notNow:`Nu niet te lezen`,waiting:`Je Homey gaf niet meteen antwoord; de wijziging is bewaard en komt er vanzelf`,changed:`Deze regel is net ergens anders veranderd`,full:`De lijst is vol`,"not-allowed":`Dit apparaat mag de lijst niet veranderen`,gone:`Wat bewaard was, is er niet meer`,failed:`Dat lukte niet; probeer het zo nog eens`}}}],[`full`,{format:`expressive-home-widget`,version:2,id:`full-panel`,name:{en:`Night panel`,nl:`Nachtpaneel`},description:{en:`The time, and how warm it is and what is on in up to four rooms, for a whole screen`,nl:`De tijd, en hoe warm het is en wat er aan is in hooguit vier kamers, voor een heel scherm`},icon:`dashboard`,widgetVersion:`1.0.0`,permissions:[`devices`,`zones`],sizes:{cols:[2,4],rows:[3,3],panel:!0,full:!0},settings:[{id:`room1`,type:`zone`,title:{en:`Room 1`,nl:`Kamer 1`}},{id:`room2`,type:`zone`,title:{en:`Room 2`,nl:`Kamer 2`}},{id:`room3`,type:`zone`,title:{en:`Room 3`,nl:`Kamer 3`}},{id:`room4`,type:`zone`,title:{en:`Room 4`,nl:`Kamer 4`}}],html:`<main class="panel">
  <header class="head"><h1 class="date"></h1><p class="time"></p></header>
  <ul class="rooms" role="list"></ul>
  <p class="foot"></p>
</main>`,css:`/* What has to stay free comes from the script as --keep-top, --keep-right, --keep-bottom, --keep-left and --keep-corner. */
body { margin: 0; }
h1, h2, p, ul { margin: 0; padding: 0; }
.panel { --pad: clamp(14px, 4vmin, 44px); box-sizing: border-box; height: 100vh; overflow: hidden auto; display: grid; grid-template-rows: auto 1fr auto; gap: calc(var(--pad) / 2);
  padding: calc(var(--keep-top) + var(--pad)) calc(var(--keep-right) + var(--pad)) calc(var(--keep-bottom) + var(--pad)) calc(var(--keep-left) + var(--pad));
  color: var(--tile-fg); font-family: var(--font-family); font-size: var(--type-label-l-size, 15px); line-height: var(--type-label-l-line, 20px); }
.date { font-size: inherit; font-weight: var(--weight-medium, 500); color: var(--tile-state-fg); }
.date::first-letter { text-transform: uppercase; }
.time { font-size: clamp(36px, min(20vw, 18vh), 160px); line-height: 1; font-weight: var(--weight-strong, 600); font-variant-numeric: tabular-nums; }
.rooms { list-style: none; align-self: end; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 8px; }
.room { min-width: 0; padding: 12px 16px; border-radius: var(--tile-cell-radius, 12px); background: var(--tile-cell-bg); }
.name { font-size: inherit; font-weight: var(--weight-medium, 500); }
.name, .about { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.warmth { margin: 8px 0; font-size: var(--type-value-size, 32px); line-height: 1.2; font-variant-numeric: tabular-nums; }
.lamps { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 4px; }
.lamps i { width: 16px; height: 6px; border-radius: 3px; background: var(--c-outline-variant); transition: background-color .4s; }
.lamps .on { background: var(--c-primary); }
.about { color: var(--tile-state-fg); }
.foot { display: grid; align-content: end; color: var(--tile-state-fg); }

/* The row at the side of the corner button is as high as the button, and ends before it. */
[data-corner^="b"] .foot { min-height: calc(var(--keep-corner) - var(--keep-bottom) - var(--pad)); }
[data-corner^="t"] .head { min-height: calc(var(--keep-corner) - var(--keep-top) - var(--pad)); }
[data-corner="br"] .foot, [data-corner="tr"] .head { padding-right: calc(var(--keep-corner) - var(--keep-right) - var(--pad)); }
[data-corner="bl"] .foot, [data-corner="tl"] .head { padding-left: calc(var(--keep-corner) - var(--keep-left) - var(--pad)); }

/* on a tile a room is three lines, and on a low one two */
@media (max-height: 480px) {
  .room { padding: 8px 12px; }
  .warmth { margin: 0; font-size: inherit; line-height: inherit; font-weight: var(--weight-strong, 600); }
  .lamps { display: none; }
}
@media (max-height: 299px) {
  .head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .room { padding: 6px 8px; font-size: var(--type-body-s-size, 13px); display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 4px; }
  .about { grid-column: 1 / -1; }
  .rooms:not(:empty) ~ .foot { display: none; }
}
@media (max-height: 175px) { .about { display: none; } }
@media (prefers-reduced-motion: reduce) { .lamps i { transition: none; } }`,js:`// A whole dashboard: the time, and of up to four rooms how warm it is and how many lights are on. It only shows.
const ROOMS = ['room1', 'room2', 'room3', 'room4'];

function onHomeyReady(Homey) {
  const settings = Homey.getSettings();
  const language = Homey.language() === 'nl' ? 'nl-NL' : 'en-GB';
  const find = (name) => document.querySelector('.' + name);
  const make = (tag, name) => Object.assign(document.createElement(tag), { className: name });

  // ----- the room there is -----

  // on a whole screen the dashboard draws over the sides, and has a button in a corner; anywhere else all of it is 0
  function leaveRoom({ top, right, bottom, left, corner }) {
    const free = { top, right, bottom, left, corner: corner ? corner.size : 0 };
    for (const [side, size] of Object.entries(free)) document.documentElement.style.setProperty('--keep-' + side, size + 'px');
    find('panel').dataset.corner = corner ? corner.at : '';
  }

  // ----- the time -----

  let timer = 0;
  function tick() {
    const now = new Date();
    find('date').textContent = now.toLocaleDateString(language, { weekday: 'long', day: 'numeric', month: 'long' });
    find('time').textContent = now.toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    // again when the next minute begins
    timer = setTimeout(tick, 60000 - (now.getTime() % 60000));
  }

  // ----- the rooms -----

  const names = new Map();
  let visible = true;

  // one for each room that was chosen, made once: what changes in it can then do so quietly
  const cells = ROOMS.filter((setting) => settings[setting]).map((setting) => {
    const cell = { setting, name: make('h2', 'name'), warmth: make('p', 'warmth'), lamps: make('div', 'lamps'), about: make('p', 'about') };
    cell.lamps.setAttribute('aria-hidden', 'true');
    const item = make('li', 'room');
    item.append(cell.name, cell.warmth, cell.lamps, cell.about);
    find('rooms').append(item);
    return cell;
  });

  const lightsOn = (n) => (n === 0 ? Homey.__('off') : n === 1 ? Homey.__('light') : Homey.__('lights').replace('{n}', n));
  // one decimal, and never minus zero
  const amount = ({ value, units }) => (Math.abs(value) < 0.05 ? 0 : value).toLocaleString(language, { maximumFractionDigits: 1 }) + (units ? ' ' + units : '');

  // shows one room, and gives how many lights are on there
  function showRoom({ setting, name, warmth, lamps, about }) {
    const devices = Homey.getDeviceIds(setting).map((id) => Homey.devices.get(id));
    const lights = devices.filter((device) => device.class === 'light' && device.capabilities.onoff);
    const on = lights.filter((device) => device.capabilities.onoff.value === true).length;
    const measured = devices.map((device) => device.capabilities.measure_temperature).find((cap) => cap && typeof cap.value === 'number');
    name.textContent = names.get(settings[setting]) || '';
    warmth.textContent = measured ? amount(measured) : '–';
    about.textContent = lights.length > 0 ? lightsOn(on) : '';
    while (lamps.children.length > lights.length) lamps.lastElementChild.remove();
    while (lamps.children.length < lights.length) lamps.append(make('i', ''));
    [...lamps.children].forEach((lamp, at) => lamp.classList.toggle('on', at < on));
    return on;
  }

  function show() {
    if (!visible) return;
    const on = cells.reduce((sum, cell) => sum + showRoom(cell), 0);
    find('foot').textContent = cells.length === 0 ? Homey.__('choose') : on === 0 ? '' : Homey.__('all').replace('{lights}', lightsOn(on));
  }

  async function readNames() {
    const reply = await Homey.zones.list();
    if (reply.ok) for (const { id, name } of reply.value) names.set(id, name);
    show();
  }

  // ----- what comes from the dashboard -----

  Homey.on('insets', leaveRoom);
  Homey.on('device', show);
  Homey.on('devices', readNames);
  // where nobody sees it nothing is done, and the time stands still
  Homey.on('visibility', (news) => {
    visible = news.visible;
    clearTimeout(timer);
    if (visible) { tick(); show(); }
  });

  leaveRoom(Homey.insets());
  tick();
  readNames().then(() => Homey.ready());
}`,texts:{en:{choose:`Choose the rooms in the settings of this widget`,off:`All lights off`,light:`1 light on`,lights:`{n} lights on`,all:`{lights} in these rooms`},nl:{choose:`Kies de kamers bij de instellingen van deze widget`,off:`Alle lampen uit`,light:`1 lamp aan`,lights:`{n} lampen aan`,all:`{lights} in deze kamers`}}}]].flatMap(([e,t])=>{let n=Ce(t);return n.ok?[{id:e,widget:n.widget}]:[]}),U=30,Yr=80,W=(e,t)=>{let n=[...e.slice(0,t*4).replace(/[\s\p{Cc}]+/gu,` `).trim()];return n.length>t?`${n.slice(0,t-1).join(``)}…`:n.join(``)};function*Xr(e){let t=null,n=new Map,r=``,i=``;for(let[a,o]of j(e,`html`).lines.entries())for(let{text:e,ink:s}of o)if(s===`name`)t={name:e.toLowerCase(),end:i.endsWith(`/`),closed:!1,line:a+1,id:``,classes:[]},n=new Map;else if(s===`word`)r=n.has(e.toLowerCase())?``:e.toLowerCase(),n.set(r,``);else if(s===`text`)n.set(r,(n.get(r)??``)+e);else if(s===`mark`){i=e;let r=e.indexOf(`>`);if(t&&r>=0){let i=e=>(n.get(e)??``).replace(/^(["'])([^]*)\1$/,`$2`).trim();yield{...t,closed:e[r-1]===`/`,id:i(`id`),classes:i(`class`).split(/\s+/).filter(Boolean)},t=null}}else s===`plain`&&!t&&/[^ \t\n\r\f]/.test(e)&&(yield`text`)}var G=e=>new Set(e.split(` `)),K=G(`h1 h2 h3 h4 h5 h6`),Zr=G(`area base basefont bgsound br col embed hr img input link meta param source track wbr`),Qr=G(`iframe noembed noframes script style textarea title xmp`),$r=G(`base basefont bgsound link meta noframes script style template title`),ei=G(`address article aside blockquote center details dialog dir div dl dd dt fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hgroup hr li listing main menu nav ol p pre search section summary ul`),ti=G(`a b big code em font i nobr s small strike strong tt u`),ni=G(`td th`),ri=G(`tbody tfoot thead`),ii=G(`caption col colgroup tbody td tfoot th thead tr`),ai=G(`colgroup table tbody tfoot thead tr`),oi=G(`applet caption marquee object table td template th`),si=G(`b big blockquote body br center code dd div dl dt em embed h1 h2 h3 h4 h5 h6 head hr i img li listing menu meta nobr ol p pre ruby s small span strong strike sub sup table tt u ul var`),ci=G(`hr optgroup option script template`),li=G(`desc foreignobject title`),ui=500;function di(e){let t={tag:`body`,id:``,classes:[],line:1,drawing:!1,kids:[]},n=[t],r=!0,i=!0,a=()=>n.at(-1),o=({name:e,id:t,classes:o,line:s,closed:c})=>{let l=a(),u=e===`svg`||e===`math`||l.drawing&&!li.has(l.tag),d={tag:e,id:t??``,classes:o??[],line:s,drawing:u,kids:[]};r||l.kids.push(d),(u?!c:!Zr.has(e))&&n.push(d),n.length>ui&&(i=!1)},s=e=>{e<1||(n.slice(e+1).some(({tag:e})=>ti.has(e))&&(i=!1),n.length=e)},c=(e,t)=>{for(let r=n.length-1;r>0;--r){if(e(n[r].tag))return r;if(t(n[r].tag))return-1}return-1},l=e=>t=>t===e,u=e=>oi.has(e),d=()=>c(l(`p`),e=>u(e)||e===`button`),f=e=>{let{name:t,line:n}=e,r=ni.has(t)?G(`tr tbody tfoot thead table`):G(t===`tr`?`tbody tfoot thead table`:t===`col`?`colgroup table`:`table`),u=c(e=>r.has(e),l(`template`));u<0?i=!1:(s(u+1),t===`col`&&a().tag===`table`&&o({name:`colgroup`,line:n}),(t===`tr`||ni.has(t))&&a().tag===`table`&&o({name:`tbody`,line:n}),ni.has(t)&&ri.has(a().tag)&&o({name:`tr`,line:n}),o(e))},p=e=>{let{name:t}=e;if(t===`html`||t===`head`)return;if(r&&t===`noscript`){i=!1;return}if(r&&=$r.has(t)||a().tag===`template`,t===`body`)return;let{tag:p,drawing:m}=a();if(m&&!li.has(p)){si.has(t)&&(i=!1),o(e);return}let ee=c(l(`template`),()=>!1)>0;if(ii.has(t)){ee?o(e):f(e);return}let h=c(l(`select`),l(`template`))>0;(ai.has(p)&&![`script`,`style`,`template`].includes(t)||h&&!ci.has(t)||[`a`,`form`,`nobr`].includes(t)&&c(l(t),()=>!1)>0||[`frame`,`frameset`,`image`,`plaintext`].includes(t))&&(i=!1),ei.has(t)&&s(d()),K.has(t)&&K.has(a().tag)&&n.pop();let g=e=>ei.has(e)&&![`address`,`div`,`p`].includes(e)||u(e)||e===`button`||e===`select`;t===`li`&&s(c(l(`li`),g)),(t===`dd`||t===`dt`)&&s(c(e=>e===`dd`||e===`dt`,g)),t===`button`&&s(c(l(`button`),u)),(t===`option`||t===`optgroup`)&&(a().tag===`option`&&n.pop(),t===`optgroup`&&a().tag===`optgroup`&&n.pop()),o(e)},m=({name:e,line:t})=>{(e===`html`||e===`body`)&&(r=!1),e!==`html`&&e!==`head`&&e!==`body`&&(e===a().tag?n.pop():e===`br`?i=!1:r||(e===`p`?(d()<0&&o({name:e,line:t}),s(d())):ti.has(e)?c(l(e),()=>!1)>0&&(i=!1):K.has(e)?s(c(e=>K.has(e),u)):e===`li`?s(c(l(`li`),e=>u(e)||e===`ol`||e===`ul`)):ii.has(e)||e===`table`?s(c(l(e),e=>e===`table`||e===`template`)):e===`template`?s(c(l(e),()=>!1)):ei.has(e)||e===`button`||e===`select`?s(c(l(e),u)):s(c(l(e),e=>ei.has(e)||u(e)||ai.has(e)||e===`button`||e===`select`))))};for(let t of Xr(e)){let{tag:e}=a();if((!Qr.has(e)||t!==`text`&&t.end&&t.name===e)&&(!r||e!==`template`||t!==`text`&&(t.name===`template`||!t.end&&Qr.has(t.name)))&&(t===`text`?r=!1:t.end?m(t):p(t),!i))return null}return t}function fi(e,t){let n=[],r=di(t);for(let t of e.at){if(r=r?.kids[t],!r)return null;n.push(r)}let i=n.at(-1);if(!i)return null;let a=(e,t)=>e?.tag===t.toLowerCase();if(!a(i,e.tag)||i.id!==``&&e.id!==``&&i.id!==e.id||e.parents.some(({tag:e},t)=>e.toLowerCase()!==`body`&&!a(n.at(-2-t),e)))return null;let o=[...i.classes,...i.id?[i.id]:[]],s=[...e.classes,...e.id?[e.id]:[]];return o.length+s.length===0||o.some(e=>s.includes(e))?i.line:null}var pi=e=>e!==void 0&&/[\w-]|[^\x00-\x7f]/.test(e);function mi(e,t,n=``){for(let r=e.indexOf(n+t);r>=0;r=e.indexOf(n+t,r+1))if(!pi(e[r+n.length+t.length])&&(n!==``||!pi(e[r-1])))return!0;return!1}function hi(e,t){let n=e.classes.filter(e=>e.trim()!==``),r=e.id.trim()===``?[]:[e.id],i=[...n,...r].length>0?[...n,...r]:[e.tag.toLowerCase()],a=[];for(let[e,o]of j(t,`js`).lines.entries())o.some(({text:e,ink:t},a)=>{if(t!==`text`)return!1;let s=e.trim().replace(/^["'`]|["'`]$/g,``);if(i.includes(s)||n.some(t=>mi(e,t,`.`))||r.some(t=>mi(e,t,`#`)))return!0;let c=/className\s*\+?=\s*$/.test(o.slice(Math.max(0,a-4),a).map(e=>e.text).join(``))?s:[...e.matchAll(/class\s*=\s*\\?["']?([^"'>\\]*)/g)].map(e=>e[1]).join(` `);return n.some(e=>mi(c,e))})&&a.push(e+1);return a}var gi=G(`> + ~ , (`),_i=G(`> + ~ , )`);function vi(e){let t=e.replaceAll(` `,``).replace(/^even$/,`2n`).replace(/^odd$/,`2n+1`),[,n,r=0]=/^([+-]?\d*)n([+-]\d+)?$/.exec(t)??(/^[+-]?\d+$/.test(t)?[``,`0`,t]:[]);if(n===void 0)return t;let[i,a]=[Number(/\d/.test(n)?n:`${n}1`),Number(r)];return i===0?String(a):`${i===1?``:i===-1?`-`:i}n${a>0?`+`:``}${a===0?``:a}`}var yi=(e,t)=>e?.type===`delim`&&e.value===t;function bi(e){let t=[[]],n=0;for(let r of e)(r.type===`function`||r.type===`(`||r.type===`[`)&&(n+=1),(r.type===`)`||r.type===`]`)&&--n,r.type===`comma`&&n===0?t.push([]):(r.type!==`space`||t.at(-1).length>0)&&t.at(-1).push(r);return t}function xi(e){let t=``,n=!1,r,i=!1;for(let a of e){let{type:e,value:o}=a;if(e===`space`){n=!i;continue}let s=i&&yi(r,`=`),c=!i&&!n&&yi(r,`.`),l=e===`function`?`${o.toLowerCase()}(`:e===`hash`?`#${o}`:e===`at`?`@${o}`:e===`string`||s?JSON.stringify(o):e===`ident`&&!c?o.toLowerCase():o;n&&t!==``&&!gi.has(t.at(-1))&&!_i.has(l[0]??``)&&(t+=` `),t+=l,n=!1,r=a,(e===`[`||e===`]`)&&(i=e===`[`)}return t}function Si(e,t=!1){return bi(e).map(e=>{let n=!t||e.some(e=>yi(e,`&`))&&![`>`,`+`,`~`].some(t=>yi(e[0],t)),r=xi(e);return n?r:_i.has(r[0]??``)?`&${r}`:`& ${r}`}).join().replace(/(?<!:):(before|after|first-line|first-letter)(?![\w-])/g,`::$1`).replace(/\*(?=[.#[:&])/g,``).replace(/(:nth-[a-z-]+\()([^()]*?)(?=\)| of )/g,(e,t,n)=>t+vi(n))}function Ci(e,t){let n=new Set(e.map(e=>Si(Ie(e)))),r=new Set,i=[],a=[];for(let e of Ie(t.replaceAll(`\f`,` `)))if(e.type===`{`||e.type===`}`||e.type===`semicolon`){let t=i.at(-1)??!1,[o]=a;e.type===`{`&&o&&o.type!==`at`&&n.has(Si(a,t))&&r.add(o.line),e.type===`{`&&i.push(o?.type!==`at`||t&&o.value.toLowerCase()!==`scope`),e.type===`}`&&i.pop(),a=[]}else(a.length>0||e.type!==`space`)&&a.push(e);return[...r]}function wi(e,t){let n=e=>W(e.toLowerCase(),U),r=[n(e.tag),...e.id===``?[]:[`#${W(e.id,U)}`],...e.classes.map(e=>`.${W(e,U)}`)].join(``),i=e.parents.filter(({tag:e})=>![`body`,`html`].includes(e.toLowerCase())).map(({tag:e,classes:[t]})=>t===void 0?n(e):`.${W(t,U)}`).reverse();return{label:W(r,Yr),within:i.length>0?W(i.join(` › `),Yr):null,html:fi(e,t.html),js:hi(e,t.js),css:Ci(e.rules,t.css)}}var Ti=800,Ei=e=>`proof:${e}`,Di=1024,Oi=`ask.change.chart-read.choose.close.commit.confirm-danger.corner-go.cover-tap.dim.face-fault.go.hold-hint.input.list-count.move.open-device.photo-failed.photo-shown.point.remove.select.set-store.set-store-title.set-tile.slide.step.stop.strip-height.submit.template-fell.tile-flow.tile-menu.tile-resize.tile-resize-measure.tile-shape.tile-size.tile-widget-ready.toggle.told.widget-anew.widget-height.widget-leave`.split(`.`),ki={ok:`workbench.log.done`,done:`workbench.log.done`,declined:`workbench.log.declined`,refused:`workbench.log.refused`,"refused-example":`workbench.log.refusedExample`,"not-allowed":`workbench.log.notAllowed`,"too-often":`workbench.log.tooOften`,"too-big":`workbench.log.tooBig`,none:`workbench.log.notFound`,bad:`workbench.log.bad`,unavailable:`workbench.log.unavailable`,conflict:`workbench.log.conflict`,full:`workbench.log.full`,gone:`workbench.log.gone`},Ai={setCapabilityValue:`devices.setCapabilityValue`,startFlow:`flows.start`,history:`history.get`,weather:`weather.get`,energy:`energy.get`,asset:`assets.get`},ji=(e,t)=>e===`zones`?t===``?`zones.list`:`zones.get`:Ai[e]??e,Mi=(e,t)=>new Intl.DateTimeFormat(t.locale,{hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:`h23`}).format(new Date(e)),Ni=(e,t)=>new Intl.NumberFormat(t.locale,{maximumFractionDigits:1}).format(e===0?0:Math.max(.1,e/Di)),Pi=({js:e,css:t})=>j(e,`js`).faults.length>0||j(t,`css`).faults.length>0;function Fi({js:e,html:t,css:n}){return[[`js`,e[0]],[`html`,t??void 0],[`css`,n[0]]].flatMap(([e,t])=>t===void 0?[]:[{part:e,line:t}])}function Ii({store:e,widgets:t,t:n},r){let i=e.getSnapshot(),a=(e,t)=>e.map(({id:e,name:n})=>({id:e,title:n.trim()||t})).sort((e,t)=>e.title.localeCompare(t.title,n.locale));return{boards:t?.boards()??[],switchable:[],devices:a(Object.values(i?.devices??{}),n(`tile.unnamed`)),capabilities:t=>Object.values(e.getDevice(t)?.capabilities??{}).map(({id:e,title:t})=>({id:e,title:t})),flows:a(i?.flows??[],n(`flows.unnamed`)),...r.version===2&&i?{rooms:o(i,n.locale),house:i}:{}}}var Li=class extends Ae{render(){let{spec:e}=this;return g`<div class="fields">${e?this.renderSettings(e):h}</div>`}},Ri=class extends i{static properties={widget:{attribute:!1},from:{type:String},real:{attribute:!1},look:{attribute:!1},language:{type:String},paused:{type:Boolean},house:{state:!0},size:{state:!0},mode:{state:!0},alarm:{state:!0},kind:{state:!0},run:{state:!0},chosen:{state:!0},shown:{state:!0},log:{state:!0},broken:{state:!0},hung:{state:!0},pointing:{state:!0},piece:{state:!0},insets:{state:!0},strip:{state:!0}};t=x;kept=new Map;last=null;earlier=null;unread=null;asked=``;resting;typing;starts=0;ready=null;spec=null;trial=null;tokens={};scale=1;followsLog=!0;sizes=null;stopHouse=null;onSize=()=>{this.measure(),this.pointing&&this.requestUpdate()};constructor(){super(),this.widget=null,this.from=`house`,this.look=null,this.language=`nl`,this.paused=!1,this.house=`example`,this.size=null,this.mode=null,this.alarm=!1,this.kind=null,this.run=null,[this.chosen,this.shown]=[{},{}],this.log=[],this.broken=!1,this.hung=!1,this.pointing=!1,this.piece=null,this.insets=null,this.strip=0}static styles=[m,e`
    :host { display: block; box-sizing: border-box; height: 100%; overflow: auto; overscroll-behavior: contain; border-radius: var(--section-radius); ${f} }
    .all { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-16); }
    .card { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-12); padding: var(--space-16); border-radius: var(--section-radius); background: var(--section-bg); color: var(--section-fg); }
    h3 { margin: 0; font-size: var(--type-label-m-size); line-height: var(--type-label-m-line); font-weight: var(--weight-strong); color: var(--c-on-surface-variant); }
    .help { margin: calc(-1 * var(--space-4)) var(--space-4) 0; font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); color: var(--c-on-surface-variant); overflow-wrap: anywhere; }
    .bar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-8) var(--space-12); }
    .bar > mh-choice-group { flex: 1 1 calc(var(--field-list-width) / 2); }
    .bar mh-button { --icon-size: var(--icon-m); }
    mh-proof-fields { --sheet-row-bg: var(--section-bg); }
    .switch { display: flex; align-items: center; gap: var(--space-12); min-height: var(--target-min); font-size: var(--type-label-m-size); line-height: var(--type-label-m-line); }

    .stage { overflow: hidden; border-radius: var(--section-radius); }
    .stage.whole { border-radius: var(--shape-sm); }
    .holder { position: relative; }
    .screen { box-sizing: border-box; padding: var(--space-16); background: var(--page-bg); color: var(--page-fg); font-family: var(--font-family); color-scheme: light; }
    .screen[data-mode="dark"] { color-scheme: dark; }
    .ground { box-sizing: border-box; padding: var(--space-16); min-height: calc(var(--tile-height) + 2 * var(--space-16)); border-radius: var(--section-radius); background: var(--section-bg); color: var(--section-fg); }
    .cell {
      --_gap: var(--tile-gap); display: grid; gap: var(--_gap); margin-inline: auto; grid-template-columns: repeat(var(--_cols), minmax(0, 1fr));
      width: calc((100% - (var(--_of) - 1) * var(--_gap)) / var(--_of) * var(--_cols) + (var(--_cols) - 1) * var(--_gap)); --_of: 4;
    }
    .cell[data-of="2"] { --_of: 2; }
    .cell[data-cols="1"] { --_cols: 1; }
    .cell[data-cols="2"] { --_cols: 2; }
    .cell[data-cols="3"] { --_cols: 3; }
    .cell[data-cols="4"] { --_cols: 4; }
    .cell[data-tall] { grid-auto-rows: minmax(var(--tile-height), auto); }
    .cell > * { grid-column: 1 / -1; min-width: 0; }
    .cell > [data-rows="2"] { grid-row: span 2; }
    .cell > [data-rows="3"] { grid-row: span 3; }

    .whole .holder { width: calc(var(--_w) * var(--_scale)); height: calc(var(--_h) * var(--_scale)); margin-inline: auto; }
    .whole .screen { position: absolute; top: 0; left: 0; width: var(--_w); height: var(--_h); padding: 0; overflow: hidden; transform: scale(var(--_scale)); transform-origin: 0 0; }
    .whole .ground { position: absolute; inset: 0; min-height: 0; padding: var(--page-pad); border-radius: 0; background: none; color: inherit; }
    .whole .ground.full { padding: 0; }
    .whole .ground.full.ringed { inset: var(--full-alarm-ring-width); }
    .whole .cell { display: flex; flex-direction: column; width: 100%; height: 100%; }
    .whole .cell > * { flex: 1; min-height: 0; }

    .log { list-style: none; margin: 0; padding: 0; max-height: calc(var(--target-min) * 5); overflow: auto; overscroll-behavior: contain; border-radius: var(--shape-sm); font-size: var(--type-body-s-size); line-height: var(--type-body-l-line); }
    .log:focus-visible { outline: var(--focus-width) solid var(--focus-color); outline-offset: calc(-1 * var(--focus-width)); }
    .log li { display: flex; gap: var(--space-12); padding: var(--space-4); overflow-wrap: anywhere; }
    .log li + li { border-top: var(--section-menu-divider) solid var(--c-outline-variant); }
    .log time { flex: none; color: var(--c-on-surface-variant); font-variant-numeric: tabular-nums; }
    .log span { min-width: 0; }

    .badges { display: flex; flex-wrap: wrap; gap: var(--space-6); }
    .badge { padding: var(--space-2) var(--space-10); border-radius: var(--shape-full); background: var(--c-secondary-container); color: var(--c-on-secondary-container); font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); }
    .badge.marked { background: var(--tile-warn-bg); color: var(--tile-warn-fg); }
    .wants { display: grid; gap: var(--space-4); list-style: none; margin: 0; padding: 0; }
    .wants li { display: flex; align-items: flex-start; gap: var(--space-12); padding: var(--space-6) var(--space-8); border-radius: var(--sheet-cell-radius); font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); --icon-size: var(--icon-m); }
    .wants mh-icon { flex: none; color: var(--c-primary); }
    .wants b { display: block; font-size: var(--type-label-m-size); line-height: var(--type-label-m-line); font-weight: var(--weight-strong); }
    .wants small { display: block; font-size: inherit; line-height: inherit; color: var(--c-on-surface-variant); }
    .wants .no mh-icon { color: var(--c-on-surface-variant); }
    .wants .marked { background: var(--tile-warn-bg); color: var(--tile-warn-fg); }
    .wants .marked :is(mh-icon, small) { color: inherit; }
  `];createRenderRoot(){let e=super.createRenderRoot();for(let t of Oi)e.addEventListener(t,e=>e.stopPropagation());return e}connectedCallback(){super.connectedCallback(),window.addEventListener(`resize`,this.onSize),typeof ResizeObserver==`function`&&(this.sizes=new ResizeObserver(this.onSize)),this.hasUpdated&&(this.watch(),this.plan())}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`resize`,this.onSize),this.sizes?.disconnect(),this.sizes=null,this.stopHouse?.(),this.stopHouse=null,clearTimeout(this.resting),this.asked=``,this.end()}watch(){this.stopHouse?.(),this.stopHouse=this.real?.store.subscribeStructure(()=>this.requestUpdate())??null;let e=this.renderRoot.querySelector(`.stage`);e&&this.sizes?.observe(e)}willUpdate(e){e.has(`language`)&&(this.t=Re(this.language));let{widget:t,last:n}=this,r=t!==null&&n!==null&&t.id!==n.id;t&&t.id!==n?.id&&(this.hung=this.hung&&t.js===n?.js||this.run?.widget.id!==t.id&&l.left(Ei(t.id))),t&&(this.last=t),(r||this.from===`other`)&&(this.house=`example`,this.run?.house===`mine`&&this.end());let i=this.renderRoot.querySelector(`.log`);this.followsLog=!i||i.scrollHeight-i.scrollTop-i.clientHeight<2,this.run&&this.dress(this.run)}updated(e){this.paint(),this.measure(),this.leaveRoom(),e.has(`real`)&&this.watch(),[`widget`,`from`,`real`,`language`,`paused`].some(t=>e.has(t))&&this.plan();let t=this.renderRoot.querySelector(`.log`);t&&this.followsLog&&(t.scrollTop=t.scrollHeight)}get off(){return this.real.widgets?.safe?.()??!1}mayMine(e=this.from){return e===`house`&&this.real.status().route!==null&&this.real.store.getSnapshot()!==null}kindOf(e){let t=e?de(e):[];return t.find(e=>e===this.kind)??t[0]??null}hasTile(e){let[t,n]=[this.kindOf(e),this.real.store.getSnapshot()];return t===null||n!==null&&qe(t,`mine`,n,this.t)!==null}get next(){return JSON.stringify([this.widget,this.from,this.language])}plan(){if(!this.isConnected)return;let e=`${this.paused} ${this.next}`;e!==this.asked&&(this.asked=e,clearTimeout(this.resting),this.resting=setTimeout(()=>this.rested(),Ti))}get sound(){let{widget:e,from:t}=this;return e&&!this.paused&&e.js!==this.unread&&!Pi(e)?{widget:e,from:t}:null}rested(){let e=this.sound;this.broken=e===null,e&&!this.hung&&!this.off&&this.run?.key!==this.next&&this.start(e)}get startable(){return this.sound??this.run}startNow(){let e=this.startable;e&&!this.off&&this.isConnected&&(this.broken=this.sound===null,this.broken||clearTimeout(this.resting),this.start(e))}giveBack(e){let{earlier:t}=this;this.unread=e,this.broken=!0,t&&t.widget.js!==e?this.start(t):this.end()}start({widget:e,from:t}){let n=this.run&&this.run.widget.js!==this.unread?this.run:this.earlier;this.end(),this.earlier=n;let{real:r,language:i}=this,a=e===this.widget&&t===this.from,o=this.mayMine(t)&&this.hasTile(e)?this.house:`example`,s=Ke({house:o,from:t,real:r,page:r.widgets??{},widget:e,language:i}),c=()=>this.run===l,l={key:a?this.next:``,widget:e,from:t,house:o,proof:s,ctx:s.ctx,ears:{fault:t=>{c()&&(a&&this.say(`fault`,{fault:t}),t.kind===`syntax`&&this.giveBack(e.js))},pointed:e=>{c()&&this.pointing&&(this.piece=e)},log:e=>{c()&&(this.log=pe(this.log,this.heard(e,l)))},state:e=>{c()&&a&&(e===`loading`?this.tell(null):e===`ready`?this.tell(!0):this.ready===null&&[`stuck`,`left`,`took`].includes(e)&&this.tell(!1))}},tile:this.tileFor(e,t,o,s)};this.house=o,this.run=l,this.starts+=1,this.choose(),this.shown=this.chosen,a&&(this.unread=null,this.ready=null,this.say(`ready`,{ready:null}))}tileFor(e,t,n,{ctx:r}){let i=this.kindOf(e),a=r.store.getSnapshot(),o=i&&a?qe(i,n,a,r.t):null;return o?{of:o,stage:Je(e,Ei(e.id),()=>t===`other`&&(r.widgets?.held?.()??!1)),element:ce(o.spec,r,`comfortable`),given:[]}:null}heard(e,{widget:t,house:n,ctx:i,tile:a}){if(e.kind===`call`)return n===`example`&&e.answer===`refused`?{...e,answer:`refused-example`}:e;if(e.kind!==`ready`||!this.spec)return e;if(a)return{...e,devices:+!!a.of.device};let o=i.store.getSnapshot(),{devices:s}=r(t,this.spec,o),c=y(t).has(`zones`)?new Set(s.flatMap(e=>o?.devices[e]?.zoneId??[])).size:0;return{...e,rooms:c,devices:s.length}}end(){clearTimeout(this.typing),this.stopPointing(),this.run?.proof.stop(),this.run=null,this.earlier=null,[this.spec,this.trial]=[null,null]}say(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}tell(e){this.ready!==e&&(this.ready=e,this.say(`ready`,{ready:e}))}keptFor({widget:{id:e},house:t}){let n=`${t} ${e}`,r=this.kept.get(n)??{};return this.kept.set(n,r),r}choose(){let{run:e}=this,t=e?.ctx.store.getSnapshot();if(!e||!t)return;let{widgets:n,files:r}=e.ctx;this.chosen=Ge(e.widget,t,this.keptFor(e),{boards:n?.boards()??[],files:r?.source.view().files??[]})}onSet(e){e.stopPropagation();let{detail:{patch:t,typing:n}}=e;if(!this.run||!t.spec)return;let r=this.keptFor(this.run),{settings:i}=t.spec;for(let[e,t]of Object.entries(i))t!==this.chosen[e]&&(r[e]=t);for(let e of Object.keys(r))Object.hasOwn(i,e)||delete r[e];this.choose(),clearTimeout(this.typing),n?this.typing=setTimeout(()=>{this.shown=this.chosen},Ti):this.shown=this.chosen}onPick(e){if(!this.run||this.run.house===`mine`)return;e.preventDefault(),e.stopPropagation();let{kind:t,done:n}=e.detail,r=this.run.ctx.files?.source.view().files.find(e=>t===`picture`?e.kind!==`font`:e.kind===t);n(r?`asset:${r.name}`:null)}sizeOf(e){let t=We(e).filter(({fits:e})=>e),{size:n,cols:r=n===`wide`?2:1,rows:i=1}=ne(e);return t.find(({id:e})=>e===this.size)??t.find(({id:e})=>e===`${r}x${i}`)??t[0]??{id:`${r}x${i}`,cols:r,rows:i,panel:!1,full:!1,fits:!0}}get shownMode(){return this.mode??this.look?.mode??`light`}dress(e){let{cols:t,rows:n}=this.sizeOf(e.widget),{spec:r,trial:i,shownMode:a}=this;(r?.cols!==t||r.rows!==n||r.settings!==this.shown)&&(this.spec={kind:`widget`,id:Ei(e.widget.id),size:t>1?`wide`:`single`,cols:t,rows:n,widget:`own:${e.widget.id}`,settings:this.shown}),(i?.mode!==a||this.changedLook())&&(this.trial={...e.ears,mode:a});let{style:o}=this.real;e.ctx.style!==o&&(e.ctx={...e.proof.ctx,...o?{style:o}:{}}),e.tile&&this.dressTile(e,e.tile,{cols:t,rows:n})}alarmedTile({ctx:e,tile:t}){if(!t?.of.device)return null;let{spec:n,device:r}=t.of;return Ye({spec:n,device:e.store.getDevice(r.id)??r},e.t)}dressTile(e,t,{cols:n,rows:r}){let{alarm:i,trial:a,look:o}=this,{element:s,stage:c}=t,l=o?.density??`comfortable`,u=[e.ctx,i,a,n,r,l];if(u.every((e,n)=>e===t.given[n]))return;t.given=u;let d=i?this.alarmedTile(e):null,f=d??t.of;s.spec=c.spec({cols:n,rows:r},f),s.ctx=c.ctx(e.ctx,f,a,d!==null),s.density=l,s.wide=n>1}drawnLook=null;changedLook(){let{look:e,drawnLook:t}=this;return e?.style!==t?.style||e?.seed!==t?.seed||e?.density!==t?.density}paint(){let e=this.renderRoot.querySelector(`.screen`),{look:t,shownMode:n}=this;if(!e||!t||!this.changedLook()&&e.dataset.mode===n)return;this.drawnLook=t,e.dataset.mode=n;let r=Le(t.style,{seed:t.seed,density:t.density,mode:n},!1);for(let t of Object.keys(this.tokens))Object.hasOwn(r,t)||e.style.removeProperty(t);this.tokens=r,Be(e,r)}measure(){let e=this.renderRoot.querySelector(`.stage`);if(!e)return;let{innerWidth:n,innerHeight:r}=window;this.scale=e.classList.contains(`whole`)&&e.clientWidth>0?Math.min(1,e.clientWidth/n):1,e.style.setProperty(`--_w`,t(n)),e.style.setProperty(`--_h`,t(r)),e.style.setProperty(`--_scale`,String(this.scale))}leaveRoom(){let e=this.renderRoot.querySelector(`mh-corner-button`),t=e&&this.alarm&&Number.parseFloat(getComputedStyle(e).getPropertyValue(`--full-alarm-ring-width`))||0,n=e?s({ring:t,safe:{top:0,right:0,bottom:0,left:0},strip:this.alarm?this.strip:0,corner:{at:`br`,...e.box()}}):null;c(n,this.insets)||(this.insets=n)}onStrip({detail:{px:e}}){let t=this.renderRoot.querySelector(`.screen`).getBoundingClientRect().top;this.strip=e===0?0:(e-t)/this.scale}get own(){return this.renderRoot.querySelector(`.cell > *`)?.shadowRoot?.querySelector(`mh-own-widget, mh-tile-widget`)??null}corner(){let[e,t]=[this.own?.shadowRoot?.querySelector(`iframe`),this.renderRoot.querySelector(`.holder`)].map(e=>e?.getBoundingClientRect());return e&&t?{x:e.left-t.left,y:e.top-t.top}:null}ask(e){this.own?.point(e)}onPoint({detail:{x:e,y:t}}){let n=this.corner();n&&this.ask({x:(e-n.x)/this.scale,y:(t-n.y)/this.scale})}rectOf({rect:{x:e,y:t,width:n,height:r}}){let i=this.corner();return i?{x:i.x+e*this.scale,y:i.y+t*this.scale,width:n*this.scale,height:r*this.scale}:null}stopPointing(){this.pointing&&(this.pointing=!1,this.piece=null,this.ask({off:!0}))}async endPointing(){this.stopPointing(),await this.updateComplete,this.renderRoot.querySelector(`.point`)?.focus()}group(e,t,n,r,i){return g`<mh-choice-group label=${e} .options=${t} .value=${p(n)} ?wrap=${r} ?fit=${r}
      @change=${e=>{e.stopPropagation(),i(e.detail.value)}}></mh-choice-group>`}renderHouse(){let{t:e,house:t}=this,[n,r]=[this.mayMine(),this.hasTile(this.widget)],i=n&&r,a=i?null:e(this.from===`other`?`workbench.proof.mineOther`:n?`workbench.proof.mineNoTile`:`workbench.proof.mineNot`);return g`<div class="bar">${this.group(e(`workbench.proof`),[{id:`example`,label:e(`workbench.proof.example`)},{id:`mine`,label:e(`workbench.proof.mine`),...i?{}:{disabled:!0}}],t,!1,e=>{this.house=e,this.hung||this.startNow()})}${this.group(e(`workbench.proof.look`),[{id:`light`,label:e(`theme.mode.light`),icon:`light_mode`},{id:`dark`,label:e(`theme.mode.dark`),icon:`dark_mode`}],this.shownMode,!1,e=>{this.mode=e})}</div>
      <p class="help">${e(t===`mine`||this.kindOf(this.widget)!==null?`workbench.proof.safe`:`workbench.proof.safeExample`)}${a?g` <span>${a}</span>`:h}</p>`}nameOf({cols:e,rows:t,panel:n,full:r}){return r?this.t(`workbench.proof.full`):n?this.t(`workbench.proof.panel`):this.t(`workbench.proof.sizeName`,{cols:e,rows:t})}renderSizes(e,t){let{t:n}=this,r=We(e),i=r.filter(({fits:e})=>!e).map(e=>this.nameOf(e));return g`${this.group(n(`workbench.proof.size`),r.map(e=>({id:e.id,label:this.nameOf(e),...e.fits?{}:{disabled:!0}})),t.id,!0,e=>{this.stopPointing(),this.size=e})}
      ${i.length>0?g`<p class="help">${i.length===1?`${i[0]}: ${n(`workbench.proof.sizeNot`)}`:n(`workbench.proof.sizesNot`,{sizes:i.join(`, `)})}</p>`:h}
      ${t.full?this.renderAlarm(n(`workbench.proof.alarm`)):this.run?.tile&&this.alarmedTile(this.run)?this.renderAlarm(n(`workbench.alarm`)):h}`}renderAlarm(e){return g`<div class="switch"><mh-switch label=${e} ?checked=${this.alarm} @change=${e=>{e.stopPropagation(),this.alarm=e.detail.checked}}></mh-switch>
        <span aria-hidden="true">${e}</span></div>`}renderKinds(e){let{t}=this,n=b.filter(t=>de(e).includes(t));return n.length<2?h:this.group(t(`workbench.draws`),n.map(e=>({id:e,label:t(`css.kind.${e}`)})),this.kindOf(e),!0,e=>{this.kind=e,this.hung||this.startNow()})}renderTile(e,{cols:t,rows:n,panel:r,full:i}){let{spec:a,trial:o,look:s}=this,[c,l]=[s?.density===`phone`,r||i];e.tile&&(e.tile.element.dataset.rows=String(n));let u=c?n>1||fe(a,!1)?2:1:t;return g`<div class="cell" data-cols=${u} data-of=${c?2:4} ?data-tall=${n>1&&!l}>${e.tile?e.tile.element:be(this.starts,g`<mh-widget-tile
      .spec=${a} .ctx=${e.ctx} .density=${s?.density??`comfortable`} .panel=${l} .alone=${l} .full=${i} .insets=${this.insets} .proof=${o}></mh-widget-tile>`)}</div>`}renderOver(){let{t:e}=this,t={id:`proof`,deviceId:`proof`,device:e(`workbench.proof.example`),alarm:e(`real.smoke`),room:null,since:null};return g`<div inert @strip-height=${e=>this.onStrip(e)}>
      ${this.alarm?g`<mh-full-alarm .t=${e} .alarms=${[t]} corner="br"></mh-full-alarm>`:h}<mh-corner-button .t=${e} corner="br" ?alarm=${this.alarm}></mh-corner-button></div>`}renderPointer(e){let{t,piece:n,last:r}=this,i=r?.id===e.id,a=n?wi(n,i?r:e):null,o=a&&i?Fi(a):[],s=o.map(({part:e,line:t})=>`${e.toUpperCase()} ${t}`),c=s.length>1?t(`pointAt.and`,{first:s.slice(0,-1).join(`, `),last:s.at(-1)}):s[0];return g`<mh-point-at .t=${t} .rect=${n?this.rectOf(n):null}
      .label=${a?a.within===null?a.label:t(`pointAt.in`,{piece:a.label,around:a.within}):``}
      .detail=${a?c===void 0?t(`pointAt.nowhere`):t(`pointAt.lines`,{where:c}):``}
      @point=${e=>this.onPoint(e)} @move=${e=>this.ask({move:e.detail.to})}
      @choose=${()=>{o[0]&&this.say(`go`,o[0])}} @stop=${()=>void this.endPointing()}></mh-point-at>`}renderButtons(){let{t:e,run:t,pointing:n}=this;return g`<div class="bar">
      <mh-button class="point" variant="tonal" ?disabled=${!t} @click=${()=>{n?this.endPointing():this.pointing=!0}}><mh-icon name=${n?`close`:`ads_click`}></mh-icon>${e(n?`pointAt.stop`:`pointAt.start`)}</mh-button>
      <mh-button variant=${this.hung?`filled`:`tonal`} ?disabled=${!this.startable} @click=${()=>{this.last&&l.remove(Ei(this.last.id)),this.hung=!1,this.startNow()}}><mh-icon name=${t?`restart_alt`:`play_arrow`}></mh-icon>${e(t?`workbench.proof.restart`:`workbench.proof.start`)}</mh-button>
    </div>`}renderProof(){let{t:e,run:t}=this;if(this.off)return g`<section class="card"><h3>${e(`workbench.proof`)}</h3><mh-note icon="shield">${e(`workbench.proof.off`)}</mh-note></section>`;let n=this.widget??t?.widget??null,r=n?this.sizeOf(n):null,i=t?this.sizeOf(t.widget):null,a=i!==null&&(i.panel||i.full);return g`<section class="card"><h3>${e(`workbench.proof`)}</h3>
      ${this.renderHouse()}${n&&r?g`${this.renderKinds(n)}${this.renderSizes(n,r)}`:h}${this.renderButtons()}
      <div role="status">${this.hung?g`<mh-note icon="error" tone="error">${e(`workbench.proof.stopped`)}</mh-note>`:this.broken?g`<mh-note icon="hourglass_top">${e(`workbench.proof.waits`)}</mh-note>`:h}</div>
      <div class="stage ${a?`whole`:``}"><div class="holder"><div class="screen"><div class="ground ${i?.full?`full${this.alarm?` ringed`:``}`:``}">${t&&i?this.renderTile(t,i):h}</div>
        ${i?.full?this.renderOver():h}</div>${this.pointing&&t?this.renderPointer(t.widget):h}</div></div>
    </section>`}renderChoices(){let{t:e,run:t,spec:n}=this,r=t?xe(t.widget,this.language).filter(({type:e})=>e!==`store`&&e!==`storeAway`):[];if(!t||!n||r.length===0)return h;let i={...n,settings:this.chosen},a={id:n.id,spec:i,size:n.size,label:null,icon:null,source:`device`};return g`<mh-fold-row named icon="tune" heading=${e(`workbench.proof.choices`)}><mh-proof-fields open .t=${e} .tile=${a} .settings=${r} .picks=${Ii(t.ctx,t.widget)} .ctx=${t.ctx}
      @set-tile=${e=>this.onSet(e)} @pick-file=${e=>this.onPick(e)}></mh-proof-fields></mh-fold-row>`}lineOf(e){let{t}=this;if(e.kind===`store`)return t(`workbench.log.store`,{bytes:Ni(e.bytes,t),keys:t(e.keys===1?`workbench.log.keys.one`:`workbench.log.keys.other`,{n:e.keys})});if(e.kind===`seen`)return t(e.seen?`workbench.log.seen`:`workbench.log.unseen`);if(e.kind===`call`){let n=ki[e.answer];return t(`workbench.log.call`,{call:`${ji(e.method,e.what)}(${e.what})`,answer:e.points===void 0?n?t(n):e.answer:t(e.points===1?`workbench.log.points.one`:`workbench.log.points.other`,{n:e.points})})}let{ms:n,rooms:r=0,devices:i=0}=e;return t(`workbench.log.ready`,{ms:Math.round(n),rooms:t(r===1?`workbench.log.rooms.one`:`workbench.log.rooms.other`,{n:r}),devices:t(i===1?`workbench.log.devices.one`:`workbench.log.devices.other`,{n:i})})}clearLog(){this.log=[],this.renderRoot.querySelector(`.log-title`)?.focus()}renderLog(){let{t:e,log:t}=this;return g`<section class="card"><div class="bar"><h3 class="log-title" tabindex="-1">${e(`workbench.log`)}</h3></div>
      ${t.length===0?g`<p class="help">${e(`workbench.log.none`)}</p>`:g`<ol class="log" tabindex="0" aria-label=${e(`workbench.log`)}>${t.map(t=>g`<li><time>${Mi(t.at,e)}</time> <span>${this.lineOf(t)}</span></li>`)}</ol>
        <div class="bar"><mh-button variant="text" small @click=${()=>this.clearLog()}>${e(`workbench.log.clear`)}</mh-button></div>`}</section>`}renderWants(){let{t:e,widget:t}=this;if(!t)return g`<section class="card wants-card"><h3>${e(`workbench.wants`)}</h3><p class="help">${e(`workbench.wantsNot`)}</p></section>`;let{wants:n,never:r,badges:i}=ue(t,e);return g`<section class="card wants-card"><h3>${e(`workbench.wants`)}</h3>
      <div class="badges">${i.map(({text:e,marked:t})=>g`<span class="badge ${t?`marked`:``}">${e}</span>`)}</div>
      <ul class="wants">${n.map(({icon:e,text:t,help:n,marked:r})=>g`<li class=${r?`marked`:h}><mh-icon name=${r?`warning`:e} ?filled=${r??!1}></mh-icon><span><b>${t}</b>${n?g`<small>${n}</small>`:h}</span></li>`)}
        ${r.map(t=>g`<li class="no"><mh-icon name="block"></mh-icon><span><span class="unseen">${e(`ownWidgets.wants.no`)} </span>${t}</span></li>`)}</ul>
      <p class="help">${e(`workbench.wantsHelp`)}</p></section>`}render(){let{t:e,run:t,spec:n,chosen:r,widget:i}=this;return g`<div class="all">${this.renderProof()}${this.off?h:g`${re([e,t?.ctx,n,r,t?.ctx.store.getSnapshot()],()=>this.renderChoices())}${this.renderLog()}`}
      ${re([e,i],()=>this.renderWants())}</div>`}};customElements.get(`mh-proof-fields`)||customElements.define(`mh-proof-fields`,Li),customElements.get(`mh-widget-proof`)||customElements.define(`mh-widget-proof`,Ri);var q=e=>typeof e==`object`&&!!e&&!Array.isArray(e),J=e=>typeof e==`string`?e:``,Y=e=>q(e)?Object.fromEntries([`en`,`nl`].flatMap(t=>typeof e[t]==`string`?[[t,e[t]]]:[])):typeof e==`string`?{en:e}:{};function zi(e,t,n){let{[t]:r,...i}=Y(e);return n===``?i:{...i,[t]:n}}var X={name:60,about:200,id:40,version:20,start:500},Bi=[{language:`nl`,at:`Nl`},{language:`en`,at:`En`}],Z={cols:{most:4,from:`workbench.form.colsFrom`,to:`workbench.form.colsTo`},rows:{most:3,from:`workbench.form.rowsFrom`,to:`workbench.form.rowsTo`}},Vi=[`image`,`font`,`icon`],Hi={capability:`device`,class:`zone`};function Ui(e){let t=q(e.sizes)?e.sizes:{},n=e=>{let[n,r]=Array.isArray(t[e])?t[e]:[];return[n,r].every(t=>Number.isInteger(t)&&t>=1&&t<=Z[e].most)&&n<=r?[n,r]:[1,Z[e].most]};return{cols:n(`cols`),rows:n(`rows`),panel:t.panel===!0,full:t.full===!0}}var Wi=class extends i{static properties={work:{attribute:!1},t:{attribute:!1},readonly:{type:Boolean},typed:{state:!0},unfolded:{state:!0}};own=null;renaming=null;were={};parsed=null;constructor(){super(),this.t=x,this.readonly=!1,this.typed={},this.unfolded=!1,this.addEventListener(`focusout`,()=>{this.renaming=null;let e=Object.entries(this.typed).filter(([,{waits:e}])=>e);e.length<Object.keys(this.typed).length&&(this.typed=Object.fromEntries(e))})}static styles=[m,we,le,e`
    :host { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-24); color: var(--c-on-surface); }
    .two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-8) var(--space-12); align-items: start; }
    .wide { grid-column: 1 / -1; }
    .field { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-6); min-width: 0; }
    .name { margin-left: var(--space-4); font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); font-weight: var(--weight-strong); color: var(--field-label-fg); }
    .switch { display: flex; align-items: center; gap: var(--space-12); min-height: var(--target-min); }
    .switch .name { flex: 1; min-width: 0; }
    .choice { padding-bottom: var(--space-8); }
    .select {
      position: relative; display: grid; border-radius: var(--field-radius); background: var(--field-bg); color: var(--field-fg);
      box-shadow: inset 0 0 0 var(--field-outline-width) transparent; transition: box-shadow var(--motion-effects);
    }
    .select:focus-within { box-shadow: inset 0 0 0 var(--field-outline-width) var(--field-focus); }
    .select.wrong { box-shadow: inset 0 0 0 var(--field-outline-width) var(--field-error); }
    select {
      all: unset; box-sizing: border-box; cursor: pointer; min-width: 0; height: var(--field-height); padding: 0 calc(var(--space-14) + var(--icon-m) + var(--space-8)) 0 var(--space-16);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: var(--type-body-l-size); line-height: var(--field-height);
    }
    select:focus-visible { outline: none; }
    option { background: var(--field-list-bg); color: var(--c-on-surface); }
    .select mh-icon { position: absolute; right: var(--space-14); top: calc((100% - var(--icon-m)) / 2); pointer-events: none; color: var(--field-label-fg); --icon-size: var(--icon-m); }
    .said { margin: 0 0 0 var(--space-4); font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); color: var(--c-on-surface-variant); }
    .said.wrong, .status p { color: var(--field-error); }
    .status p { display: flex; gap: var(--space-8); margin: var(--space-8) var(--space-4) 0; font-size: var(--type-label-m-size); line-height: var(--type-label-m-line); --icon-size: var(--icon-s); }
    .check .label { overflow-wrap: anywhere; }
    .check[aria-disabled="true"] { cursor: default; background: var(--sheet-row-bg); }
    .said.why { margin-top: var(--space-8); }
    .convert { margin-top: var(--space-12); }
    .cards { display: grid; gap: var(--space-12); margin-bottom: var(--space-12); }
    .card { padding: var(--space-8) var(--space-16) var(--space-16); border-radius: var(--sheet-row-radius); background: var(--sheet-row-bg); --field-bg: var(--c-surface); --choice-bg: var(--c-surface); }
    .head { display: flex; align-items: center; min-height: var(--target-min); margin-bottom: var(--space-4); }
    h4 { flex: 1; min-width: 0; margin: 0 0 0 var(--space-4); font-size: var(--type-label-l-size); line-height: var(--type-label-l-line); font-weight: var(--weight-strong); overflow-wrap: anywhere; }
    .read { margin: 0 var(--space-4); min-width: 0; font-size: var(--type-body-l-size); line-height: var(--type-body-l-line); overflow-wrap: anywhere; }
    .read .name { display: block; margin: 0; }
    .read .is { white-space: pre-wrap; }
    @media (width < ${600}px) { .two { grid-template-columns: minmax(0, 1fr); } }
  `];willUpdate(e){e.has(`work`)&&this.work&&(this.work!==this.own&&(this.typed={},this.were={},this.renaming=null),this.parsed=R(this.work))}async goTo(e){await this.focusOn(`[data-setting="${e}"] ${this.readonly?`h4`:`mh-text-field:not([disabled])`}`)}get wrong(){return this.parsed?.ok===!1&&this.parsed.field||``}updated(){for(let e of this.shadowRoot.querySelectorAll(`select`))e.value=e.dataset.value}change(e){this.readonly||e===this.work?this.requestUpdate():(this.own=e,this.work=e,this.dispatchEvent(new CustomEvent(`work`,{detail:{work:e},bubbles:!0,composed:!0})))}about(e){this.change(cr(this.work,e))}span(e,t,n){let{[e]:[r,i],...a}=Ui(this.work.raw);this.sizes({...a,[e]:t===0?[n,Math.max(n,i)]:[Math.min(r,n),n]})}sizes(e){let t=this.work.raw.sizes;this.about({sizes:{...q(t)?t:{},...e}})}set(e,t){this.change(V(this.work,e,t))}rename(e,t){let n=this.settings(),{id:r,type:i}=n[e];if(this.renaming?.index!==e){let t=n.filter(e=>e.id===r).length===1;this.renaming={index:e,along:n.flatMap((n,a)=>t&&a!==e&&Hi[J(n.type)]===i&&n[J(i)]===r?[a]:[])}}this.change(this.renaming.along.reduce((e,n)=>V(e,n,{[J(i)]:t}),V(this.work,e,{id:t})))}choices(e,t,n){let{language:r}=this.t,i=[...n,...(this.were[e]??[]).filter(({id:e})=>!n.some(t=>t.id===e))];this.were={...this.were,[e]:i},this.set(e,{values:xr(t,r,i)})}write(e,t,n){this.typed={...this.typed,[e]:{text:t,waits:n}}}settings(){let{settings:e}=this.work.raw;return Array.isArray(e)?e.map(e=>q(e)?e:{}):[]}titleOf(e){let t=J(e.type);return _(Y(e.title),this.t.language).trim()||J(e.id)||(this.types().includes(t)?this.typeName(t):t)}types(){return ie(this.work.raw.version===2?2:1)}typeName(e){return this.t(`workbench.type.${e}`)}relist(e){this.renaming=null,this.typed={},this.were={},this.change(e)}async move(e,t){this.relist(yr(this.work,e,t));let n=e+t,r=this.settings().length-1;await this.focusOn(`[data-setting="${n}"] [data-act="${t===-1?n===0?`down`:`up`:n===r?`up`:`down`}"]`)}async takeOut(e){this.relist(V(this.work,e,null));let{length:t}=this.settings();await this.focusOn(t===0?`.add`:`[data-setting="${Math.min(e,t-1)}"] [data-act="remove"]`)}async add(e){let{t}=this,n=this.kinds(null).map(({id:e,label:t,disabled:n})=>({id:e,label:t,checked:null,...n?{disabled:n}:{}})),r=await this.shadowRoot.querySelector(`mh-float-menu`).ask(e,t(`workbench.form.add`),[{kind:`items`,id:`types`,title:``,items:n}]);if(r===null)return;let i=this.settings().length;this.change(vr(this.work,r)),this.settings().length>i&&await this.focusOn(`[data-field="${i}-title-${t.language}"] mh-text-field`)}async convert(){this.change(mr(this.work)),await this.focusOn(`[data-field="cols-0"] mh-choice-group`)}async focusOn(e){await this.updateComplete;let t=this.shadowRoot?.querySelector(e);await t?.updateComplete,t?.focus()}kinds(e){let t=this.settings().some((t,n)=>n!==e&&t.type===`store`);return this.types().map(e=>({id:e,label:this.typeName(e),...e===`store`&&t?{disabled:!0}:{}}))}nameOf({label:e,of:t}){return t===void 0?e:this.t(`tile.join`,{a:e,b:t})}renderName({label:e}){return g`<span class="name" aria-hidden="true">${e}</span>`}wrongText({wrong:e,help:t,label:n}){return e?t??this.t(`workbench.problem.field`,{field:n}):t??``}renderRead({label:e},t){return g`<p class="read"><span class="name">${e}</span> <span class="is">${t.trim()===``?this.t(`template.option.none`):t}</span></p>`}renderText(e,t,n,{most:r=0,decimals:i=!1,multiline:a=!1,off:o=!1}={}){if(this.readonly)return this.renderRead(e,t);let s=e.of===void 0;return g`<div class="field ${a&&!s?`wide`:``}" data-field=${e.key}>${s?h:this.renderName(e)}
      <mh-text-field label=${this.nameOf(e)} ?hideLabel=${!s} .value=${t} .maxlength=${r} ?decimals=${i} ?multiline=${a} ?disabled=${o}
        state=${e.wrong?`error`:`idle`} help=${this.wrongText(e)}
        @input=${e=>{e.stopPropagation(),n(e.detail.value)}} @submit=${e=>e.stopPropagation()}></mh-text-field></div>`}renderNumber(e,t,n){let{t:r}=this,i=this.typed[e.key],a=typeof t==`number`?String(t).replace(`.`,r.language===`nl`?`,`:`.`):``;return this.renderText({...e,...i?.waits?{wrong:!0,help:r(`panel.invalidNumber`)}:{}},i?.text??a,t=>{let i=ve(t,r.language),a=t.trim()===``;this.write(e.key,t,i===null&&!a),i===null?a&&n(void 0):n(i)},{decimals:!0})}renderSelect(e,t,n,r){let i=t.some(({id:e})=>e===n)?t:[...t,{id:n,label:n||this.t(`template.option.none`)}];return this.readonly?this.renderRead(e,i.find(({id:e})=>e===n).label):g`<div class="field" data-field=${e.key}>${this.renderName(e)}
      <div class="select ${e.wrong?`wrong`:``}"><select data-value=${n} aria-label=${this.nameOf(e)} aria-invalid=${e.wrong?`true`:`false`} aria-describedby=${e.wrong?`said-${e.key}`:h}
        @change=${e=>{r(e.target.value),this.requestUpdate()}}>
        ${i.map(e=>g`<option value=${e.id} ?disabled=${e.disabled}>${e.label}</option>`)}
      </select><mh-icon name="keyboard_arrow_down"></mh-icon></div>
      ${e.wrong?g`<p class="said wrong" id="said-${e.key}">${this.wrongText(e)}</p>`:h}</div>`}renderChoice(e,t,n,r){return this.readonly?this.renderRead(e,t.find(({id:e})=>e===n)?.label??n):g`<div class="field choice" data-field=${e.key}>${this.renderName(e)}
      <mh-choice-group label=${this.nameOf(e)} .options=${t} .value=${p(n)}
        @change=${e=>{e.stopPropagation(),r(e.detail.value)}}></mh-choice-group></div>`}renderSwitch(e,t,n,r=!1){return this.readonly?this.renderRead(e,this.t(t?`tile.on`:`tile.off`)):g`<div class="switch" data-field=${e.key}>${this.renderName(e)}<mh-switch label=${this.nameOf(e)} .checked=${p(t)} ?disabled=${r}
      @change=${e=>{e.stopPropagation(),n(e.detail.checked)}}></mh-switch></div>`}renderTexts(e,t,n,r){let i=Y(t);return Bi.map(({language:a,at:o})=>this.renderText({...n,key:`${n.key}-${a}`,label:this.t(`workbench.form.${e}${o}`)},i[a]??``,e=>r(zi(t,a,e)),e===`description`?{most:X.about,multiline:!0}:{most:X.name}))}renderAbout(){let{t:e,work:{raw:t}}=this,n=J(t.widgetVersion),r=this.parsed?.ok===!0&&this.parsed.widget.widgetVersion!==n;return g`<section><h3>${e(`workbench.form.about`)}</h3><div class="two">
      ${this.renderTexts(`name`,t.name,{key:`name`,wrong:this.wrong===`name`},e=>this.about({name:e}))}
      ${this.renderTexts(`description`,t.description,{key:`description`},e=>this.about({description:e}))}
      ${this.renderText({key:`id`,label:e(`workbench.form.id`),wrong:this.wrong===`id`,help:e(`workbench.form.idHelp`)},J(t.id),e=>this.about({id:e}),{most:X.id})}
      ${this.renderText({key:`version`,label:e(`workbench.form.version`),wrong:r},n,e=>this.about({widgetVersion:e}),{most:X.version})}
    </div></section>`}renderSizes(){let{t:e}=this,t=Ui(this.work.raw),n=(n,r)=>this.renderChoice({key:`${n}-${r}`,label:e(Z[n][r===0?`from`:`to`])},Array.from({length:Z[n].most},(e,t)=>({id:String(t+1),label:String(t+1)})),String(t[n][r]),e=>this.span(n,r,Number(e)));return g`<section><h3>${e(`workbench.form.sizes`)}</h3><div class="two">
      ${[`cols`,`rows`].map(e=>g`${n(e,0)}${n(e,1)}`)}
      ${this.renderSwitch({key:`panel`,label:e(`workbench.form.panel`)},t.panel,e=>this.sizes({...t,panel:e}))}
      ${this.renderSwitch({key:`full`,label:e(`workbench.form.full`)},t.full,e=>this.sizes({...t,full:e}),this.draws.length>0&&!t.full)}
    </div></section>`}get draws(){let{draws:e}=this.work.raw;return q(e)&&Array.isArray(e.kinds)?e.kinds:[]}renderCheck(e,t,n,r){return g`<button type="button" class="row check" role="checkbox" aria-checked=${t?`true`:`false`}
      aria-disabled=${this.readonly||n?`true`:h} @click=${()=>{n||r()}}><mh-icon name=${t?`check_box`:`check_box_outline_blank`} ?filled=${t}></mh-icon><span
      class="label">${e}</span></button>`}renderDraws(){let{t:e,draws:t}=this,n=e=>this.change(pr(this.work,b.filter(n=>n===e!==t.includes(n)))),r=b.filter(e=>t.includes(e)).map(t=>e(`css.kind.${t}`)).join(`, `);return g`<section><mh-fold-row class="draws" named icon="category" heading=${e(`workbench.draws`)} sub=${r||e(`template.option.none`)} ?open=${this.unfolded}
      @toggle=${e=>{e.stopPropagation(),this.unfolded=e.detail.open}}>${this.unfolded?g`<div class="two" role="group" aria-label=${e(`workbench.draws`)}>
        ${b.map(r=>this.renderCheck(e(`css.kind.${r}`),t.includes(r),!1,()=>n(r)))}</div>`:h}</mh-fold-row>
      <div role="status">${t.length>0?g`<p class="said why">${e(`workbench.drawsWhy`)}</p>`:h}</div></section>`}refused(e){let{t}=this,n=new Map;for(let t of this.settings()){let r=this.types().includes(t.type)?se[t.type]:void 0;r!==void 0&&!e.has(r)&&n.set(r,[...n.get(r)??[],this.titleOf(t)])}return[...e.has(`storage-away`)&&(e.has(`control`)||e.has(`flows`))?[t(`workbench.form.awayNot`)]:[],...[...n].map(([e,n])=>t(`workbench.form.neededFor`,{names:new Intl.ListFormat(t.locale,{type:`conjunction`}).format(n),right:t(`workbench.form.right.${e}`)}))]}renderRights(){let{t:e,work:t}=this,n=t.raw.permissions,r=new Set(Array.isArray(n)?n:[]);return g`<section><h3 id="rights">${e(`workbench.form.rights`)}</h3>
      <div class="two" role="group" aria-labelledby="rights">${v.map(t=>this.renderCheck(e(`workbench.form.right.${t}`),r.has(t),this.draws.length>0&&!r.has(t),()=>this.change(fr(this.work,t,!r.has(t)))))}</div>
      <div class="status" role="status">${this.refused(r).map(e=>g`<p><mh-icon name="error" filled></mh-icon><span>${e}</span></p>`)}</div></section>`}earlier(e,t){return this.settings().slice(0,e).flatMap(e=>e.type===t?[{id:J(e.id),label:this.titleOf(e)}]:[])}renderMore(e,t,n){let{t:r}=this,i=(e,i,a={})=>({key:`${t}-${e}`,label:r(i),of:n,...a}),a=e=>this.set(t,e),o=e=>this.wrong.startsWith(`settings[${t}].${e}`),s=i(`default`,`workbench.form.default`),c=e.default,l={id:``,label:r(`workbench.form.any`)},u=()=>this.renderSelect(i(`kind`,`workbench.form.only`,{wrong:o(`kind`)}),[l,...Se.map(e=>({id:e,label:r(`ownWidgets.kind.${e}`)}))],J(e.kind),e=>a({kind:e||void 0}));switch(e.type){case`text`:case`textarea`:return this.renderText(s,J(c),e=>a({default:e||void 0}),{most:X.start,multiline:e.type===`textarea`});case`number`:return g`${[`min`,`max`].map(t=>this.renderNumber(i(t,`workbench.form.${t}`),e[t],e=>a({[t]:e})))}
        ${this.renderNumber(s,c,e=>a({default:e}))}`;case`checkbox`:return this.renderSwitch(s,c===!0,e=>a({default:e}));case`dropdown`:{let n=(Array.isArray(e.values)?e.values:[]).filter(q).map(e=>({id:J(e.id),title:Y(e.title)})),l=i(`values`,`workbench.form.choices`,{wrong:o(`values`),...o(`values`)?{}:{help:r(`workbench.form.choicesHelp`)}}),{language:u}=r;return g`${this.renderText(l,this.typed[l.key]?.text??br(n,u),e=>{this.write(l.key,e,!1),this.choices(t,e,n)},{multiline:!0})}
          ${this.renderSelect(s,[{id:``,label:r(`template.option.none`)},...n.map(({id:e,title:t})=>({id:e,label:_(t,u)||e}))],J(c),e=>a({default:e||void 0}))}`}case`devices`:return g`${u()}${this.renderMost(i(`max`,`workbench.form.most`),e.max,e=>a({max:e}))}`;case`capability`:return this.renderSelect(i(`device`,`workbench.form.of`,{wrong:o(`device`),help:r(`workbench.form.above`)}),this.earlier(t,`device`),J(e.device),e=>a({device:e}));case`class`:return g`${u()}${this.renderSelect(i(`zone`,`workbench.form.of`,{wrong:o(`zone`),help:r(`workbench.form.above`)}),[l,...this.earlier(t,`zone`)],J(e.zone),e=>a({zone:e||void 0}))}`;case`asset`:return this.renderChoice(i(`file`,`workbench.type.asset`),Vi.map(e=>({id:e,label:r(`workbench.form.fileKind.${e}`)})),J(e.file)||`image`,e=>a({file:e}));default:return h}}renderMost(e,t,n){let{t:r}=this,i=typeof t==`number`?t:12;if(this.readonly)return this.renderRead(e,String(i));let a=this.nameOf(e);return g`<div class="field" data-field=${e.key}>${this.renderName(e)}<mh-stepper value=${String(i)} spoken=${r(`numberDialog.spoken`,{name:a,value:i})}
      less=${r(`numberDialog.lower`,{name:a})} more=${r(`numberDialog.higher`,{name:a})} ?atLeast=${i<=1} ?atMost=${i>=12}
      @step=${e=>{e.stopPropagation(),n(Math.min(12,Math.max(1,Math.round(i)+e.detail.steps)))}}></mh-stepper></div>`}renderSetting(e,t,n){let{t:r}=this,i=this.titleOf(e),a=J(e.type),o=e=>this.wrong===`settings[${t}].${e}`,s=(e,t,n,a)=>g`<mh-button variant="icon" data-act=${e} label=${r(`workbench.form.${e}`,{name:i})} ?disabled=${n} @click=${a}><mh-icon name=${t}></mh-icon></mh-button>`;return g`<div class="card" role="group" aria-labelledby="setting-${t}" data-setting=${t}>
      <div class="head"><h4 id="setting-${t}" tabindex="-1">${i}</h4>${this.readonly?h:g`${s(`up`,`arrow_upward`,t===0,()=>void this.move(t,-1))}
        ${s(`down`,`arrow_downward`,t===n-1,()=>void this.move(t,1))}${s(`remove`,`delete`,!1,()=>void this.takeOut(t))}`}</div>
      <div class="two">
        ${this.renderSelect({key:`${t}-type`,label:r(`workbench.form.type`),of:i,wrong:o(`type`)},this.kinds(t),a,e=>this.relist(V(this.work,t,{type:e})))}
        ${this.renderText({key:`${t}-id`,label:r(`workbench.form.settingId`),of:i,wrong:o(`id`)},J(e.id),e=>this.rename(t,e),{most:X.id,off:a===`store`&&e.id===`store`})}
        ${this.renderTexts(`title`,e.title,{key:`${t}-title`,of:i,wrong:o(`title`)},e=>this.set(t,{title:e}))}
        ${this.renderMore(e,t,i)}
      </div></div>`}renderSettings(){let{t:e}=this,t=this.settings(),n=t.length>=12;return g`<section><h3>${e(`workbench.form.settings`)}</h3>
      ${t.length===0?g`<p class="said none">${e(`workbench.form.none`)}</p>`:g`<div class="cards">${t.map((e,n)=>this.renderSetting(e,n,t.length))}</div>`}
      ${this.readonly?h:g`<mh-button class="add" variant="tonal" ?disabled=${n||this.draws.length>0} @click=${e=>void this.add(e.currentTarget)}><mh-icon name="add"></mh-icon>${e(`workbench.form.add`)}</mh-button>
        ${n?g`<p class="said">${e(`workbench.form.settingsMost`,{n:12})}</p>`:h}<mh-float-menu .t=${e}></mh-float-menu>`}</section>`}render(){let{t:e,work:t}=this;if(!t)return h;if(t.broken!==null)return g`<mh-note icon="info">${e(`workbench.form.broken`)}</mh-note>`;let{version:n}=t.raw;return g`${this.renderAbout()}
      ${n===1?g`<section><mh-note icon="info">${e(`workbench.form.format1`)}</mh-note>
        ${this.readonly?h:g`<mh-button class="convert" variant="tonal" @click=${()=>void this.convert()}>${e(`workbench.form.convert`)}</mh-button>`}</section>`:h}
      ${n===2?g`${this.renderDraws()}${this.renderSizes()}${this.renderRights()}`:h}
      ${this.renderSettings()}`}};customElements.get(`mh-widget-form`)||customElements.define(`mh-widget-form`,Wi);var Gi=150,Ki=40,qi=`  `,Ji=[{tone:`error`,icon:`error`},{tone:`warning`,icon:`warning`},{tone:`tip`,icon:`lightbulb`}];function Yi(e,t){let n=Math.min(e.length,t.length),r=0;for(;r<n&&e[r]===t[r];)r+=1;/[\ud800-\udbff]/.test(e.charAt(r-1))&&--r;let i=0;for(;i<n-r&&e.at(-1-i)===t.at(-1-i);)i+=1;return i>0&&/[\udc00-\udfff]/.test(e.at(-i))&&--i,{from:r,to:e.length-i,by:t.length-e.length}}var Xi=e=>e.reduce((e,{text:t})=>e+t.length,0);function Zi(e,t){let n=0;for(let[r,i]of e.entries()){let a=Xi(i);if(t<n+a||r===e.length-1)return{line:r,at:t-n};n+=a}return{line:0,at:0}}function Qi(e,t,n){let r=0;return e.flatMap(({text:e,ink:i})=>{let a=e.slice(Math.max(0,t-r),Math.max(0,n-r));return r+=e.length,a?[{text:a,ink:i}]:[]})}function $i(e,{from:t,to:n,by:r},i){let a=Zi(e,t),o=Zi(e,n),s=[[]];for(let{text:c,ink:l}of[...Qi(e[a.line],0,a.at),{text:i.slice(t,n+r),ink:`plain`},...Qi(e[o.line],o.at,1/0)])for(let e of c.split(/(?<=\n)/))e&&s.at(-1).push({text:e,ink:l}),e.endsWith(`
`)&&s.push([]);return o.line<e.length-1&&s.pop(),[...e.slice(0,a.line),...s,...e.slice(o.line+1)]}var ea=e=>e.replace(/\r\n?/g,`
`),ta=(e,t)=>e.slice(0,t).lastIndexOf(`
`)+1,na=class extends i{static properties={value:{type:String},kind:{type:String},label:{type:String},tokens:{attribute:!1},readonly:{type:Boolean},marks:{attribute:!1},t:{attribute:!1},lines:{state:!0},top:{state:!0},rows:{state:!0},found:{state:!0},active:{state:!0},point:{state:!0}};text=``;rest=null;first=0;writing=!1;dismissed=null;sizes=null;constructor(){super(),this.value=``,this.kind=`js`,this.label=``,this.tokens=[],this.readonly=!1,this.marks=[],this.t=x,this.lines=[[]],this.top=0,this.rows=0,this.found=null,this.active=0,this.point=-1}static styles=[m,e`
    :host {
      display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) auto; min-height: 0; max-height: calc(var(--_line) * 26);
      --_size: var(--code-font-size); --_line: var(--code-line-height);
    }
    @media (pointer: coarse) { :host { --_size: var(--code-font-size-touch); --_line: var(--code-line-height-touch); } }
    .box { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); min-height: 0; }
    .code {
      display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); min-height: calc(var(--_line) * 4); overflow: hidden;
      border-radius: var(--field-radius); background: var(--code-bg); color: var(--code-fg);
      font-family: var(--share-code-font); font-size: var(--_size); line-height: var(--_line);
      --_above: calc(var(--space-12) + var(--_first, 0) * var(--_line));
    }
    .box::after {
      content: ""; position: absolute; inset: 0; border-radius: var(--field-radius); pointer-events: none;
      box-shadow: inset 0 0 0 var(--field-outline-width) transparent; transition: box-shadow var(--motion-effects);
    }
    .box:focus-within::after { box-shadow: inset 0 0 0 var(--field-outline-width) var(--field-focus); }
    .current { position: absolute; z-index: var(--layer-code-line); left: 0; right: 0; top: calc(var(--space-12) + var(--_here, 0) * var(--_line)); height: var(--_line); background: var(--code-line-bg); }
    .current[hidden] { display: none; }
    .numbers { grid-area: 1 / 1; min-height: 0; padding-top: var(--_above); color: var(--code-number-fg); transform: translateY(var(--_y, 0)); user-select: none; -webkit-user-select: none; }
    .nr, .widest {
      display: grid; grid-template-columns: var(--icon-xs) minmax(0, 1fr); align-items: center; column-gap: var(--space-6); height: var(--_line); padding: 0 var(--space-10) 0 var(--space-6);
      --icon-size: var(--icon-xs);
    }
    :is(.nr, .widest) > span { grid-column: 2; text-align: end; }
    .widest { height: 0; overflow: hidden; visibility: hidden; }
    .layer { grid-area: 1 / 2; min-width: 0; min-height: 0; overflow: hidden; pointer-events: none; user-select: none; -webkit-user-select: none; }
    .lines { position: relative; width: max-content; min-width: calc(100% - var(--_x, 0px)); height: calc(var(--_count, 1) * var(--_line) + var(--space-12) + var(--_line)); padding-top: var(--_above); transform: translate(var(--_x, 0), var(--_y, 0)); }
    .line { height: var(--_line); padding: 0 var(--space-14) 0 var(--space-4); }
    .line.error { background: color-mix(in srgb, var(--c-error) var(--state-dragged), transparent); }
    .line.warning, .line.tip { background: color-mix(in srgb, var(--c-warn) var(--state-dragged), transparent); }
    .nr.error { background: var(--code-mark-bg); color: var(--c-on-error-container); font-weight: var(--weight-strong); }
    .nr.warning, .nr.tip { background: var(--c-warn-container); color: var(--c-on-warn-container); font-weight: var(--weight-strong); }
    textarea {
      all: unset; box-sizing: border-box; position: relative; grid-area: 1 / 2; min-width: 0; min-height: 0; padding: var(--space-12) var(--space-14) var(--_line) var(--space-4);
      cursor: text; overflow: auto; overscroll-behavior-x: contain; color: transparent; caret-color: var(--code-fg);
    }
    textarea, .lines { white-space: pre; letter-spacing: normal; font-kerning: none; font-variant-ligatures: none; tab-size: 2; text-align: start; }
    textarea:focus-visible { outline: none; }
    textarea::selection { color: transparent; background: color-mix(in srgb, var(--c-primary) var(--state-dragged), transparent); }
    .word { color: var(--code-word); }
    .name { color: var(--code-name); }
    .text { color: var(--code-text); }
    .number { color: var(--code-number-fg); }
    .comment { color: var(--code-comment); }
    .wrong { text-decoration-line: underline; text-decoration-style: wavy; text-decoration-color: var(--code-wrong); text-decoration-skip-ink: none; }
    .here { display: inline-block; height: var(--_line); vertical-align: top; }

    .list {
      position: absolute; z-index: var(--layer-menu); left: var(--_x, 0); top: var(--_y, 100%); width: min(var(--field-list-width), 100%); padding: var(--space-6) 0; overflow: hidden;
      border-radius: var(--field-list-radius); background: var(--field-list-bg); color: var(--c-on-surface); box-shadow: var(--shadow-overlay);
    }
    .options { --_row: max(var(--field-list-row-height), var(--target-min)); max-height: calc(var(--_row) * 5.5); overflow: auto; overscroll-behavior: contain; }
    .option {
      cursor: pointer; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-content: center; align-items: baseline; gap: var(--space-2) var(--space-10); min-height: var(--_row);
      padding: var(--space-4) var(--space-14); font-size: var(--type-label-m-size); line-height: var(--type-label-m-line);
    }
    .option:hover { background: color-mix(in srgb, currentColor var(--state-hover), transparent); }
    .option[aria-selected="true"] { background: var(--field-list-selected-bg); color: var(--field-list-selected-fg); }
    .option code { font-family: var(--share-code-font); font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); overflow-wrap: anywhere; }
    .option[aria-selected="true"] code { font-weight: var(--weight-strong); }
    .group { font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); color: var(--c-on-surface-variant); }
    .option[aria-selected="true"] .group { color: inherit; }
    .about { grid-column: 1 / -1; grid-row: 2; }

    .tools { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--target-min) - var(--chip-height)) var(--space-8); padding: calc((var(--target-min) - var(--chip-height)) / 2) 0; }
    .tools button {
      all: unset; box-sizing: border-box; cursor: pointer; position: relative; display: inline-flex; align-items: center; gap: var(--space-6); min-height: var(--chip-height); padding: 0 var(--space-12);
      border-radius: var(--chip-radius); background: var(--sheet-row-bg); color: var(--c-on-surface); --icon-size: var(--icon-s);
      font-size: var(--type-label-m-size); line-height: var(--type-label-m-line); font-weight: var(--weight-strong); ${f}
    }
    .tools button:hover { background: color-mix(in srgb, currentColor var(--state-hover), var(--sheet-row-bg)); }
    .tools button:focus-visible { outline: var(--focus-width) solid var(--focus-color); outline-offset: var(--focus-offset); }
    .keys { font-size: var(--type-label-m-size); line-height: var(--type-label-m-line); color: var(--c-on-surface-variant); }
    @media (hover: none) { .keys { display: none; } }
  `];connectedCallback(){super.connectedCallback(),document.addEventListener(`selectionchange`,this.stand),this.hasUpdated&&this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`selectionchange`,this.stand),this.rest!==null&&this.read(),this.found=null,this.sizes?.disconnect(),this.sizes=null}focus(e){this.area?.focus(e)}async goTo(e,t=1){await this.updateComplete;let{area:n}=this;if(!n)return;let r=this.text.split(`
`),i=Math.min(Math.max(e,1),r.length)-1,a=r.slice(0,i).reduce((e,{length:t})=>e+t+1,0)+Math.min(Math.max(t,1)-1,r[i].length);this.found=null,n.focus(),n.setSelectionRange(a,a),await this.reveal(a,!0)}insert(e){let{area:t}=this;return!t||this.readonly?!1:(this.write(t.selectionStart,t.selectionEnd,ea(e)),!0)}async reveal(e,t=!1){let{area:n,lineHeight:r}=this;if(!n)return;let{scrollTop:i,clientHeight:a}=n,o=Zi(this.lines,e).line*r,s=o+2*r-a;(o<i||s>i)&&(n.scrollTop=t?Math.max(0,o-a/2):o<i?o:s),this.point=e,this.follow(),await this.updateComplete;let c=this.shadowRoot.querySelector(`.here`);if(!c)return;let{offsetLeft:l}=c;(l<n.scrollLeft||l>=n.scrollLeft+n.clientWidth)&&(n.scrollLeft=l<n.clientWidth?0:l-n.clientWidth/2),this.follow()}get area(){return this.shadowRoot?.querySelector(`textarea`)??null}get lineHeight(){return this.shadowRoot?.querySelector(`.line`)?.offsetHeight??0}read(){this.rest!==null&&clearTimeout(this.rest),this.rest=null,this.lines=j(this.text,this.kind).lines}typed(){let{area:e,text:t}=this;e&&e.value!==t&&(this.text=e.value,this.value=e.value,this.lines=$i(this.lines,Yi(t,this.text),this.text),this.point=-1,this.rest!==null&&clearTimeout(this.rest),this.rest=setTimeout(()=>this.read(),Gi),this.dispatchEvent(new CustomEvent(`change`,{detail:{value:this.text},bubbles:!0,composed:!0})))}onInput(e){e.stopPropagation(),this.writing||(this.typed(),(this.found||!e.isComposing)&&this.seek())}onComposed(){this.writing||(this.typed(),this.seek())}write(e,t,n,[r,i]=[e+n.length,e+n.length]){let{area:a,text:o}=this;if(!a)return;let{selectionDirection:s}=a;this.found=null,this.writing=!0;try{a.focus(),a.setSelectionRange(e,t);let c=this.shadowRoot.activeElement===a;c&&n===``?document.execCommand?.(`delete`):c&&document.execCommand?.(`insertText`,!1,n),a.value===o&&a.setRangeText(n,e,t),a.setSelectionRange(r,i,s)}finally{this.writing=!1}this.typed(),r===i&&this.reveal(i)}shift(e){let{area:t,text:n}=this;if(!t)return;let{selectionStart:r,selectionEnd:i}=t,a=i>r,o=ta(n,r),s=n.indexOf(`
`,a&&n[i-1]===`
`?i-1:i),c=s<0?n.length:s,l=/^\t/m.test(n)?`	`:qi,u=n.slice(o,c).split(`
`),d=[],f=o,p=u.map(t=>{let n=e?t||u.length===1?l.length:0:-(/^(?:\t| {1,2})/.exec(t)?.[0].length??0);return d.push({at:f,by:n}),f+=t.length+1,n>0?l+t:t.slice(-n)}).join(`
`);if(this.found=null,p===n.slice(o,c))return;let m=(e,t)=>d.reduce((n,r)=>r.at>e||r.at===e&&(r.by<0||t&&a)?n:n+Math.max(r.by,r.at-e),e);this.write(o,c,p,[m(r,!0),m(i,!1)])}breakLine(e){let{selectionStart:t,selectionEnd:n}=e,r=this.text.slice(ta(this.text,t),t);this.write(t,n,`\n${/^[ \t]*/.exec(r)[0]}`)}onButton(e){let t=this.shadowRoot.activeElement;this.shift(e),t instanceof HTMLButtonElement&&t.focus()}onKey(e){let{area:t}=this;if(!t||e.isComposing||this.readonly)return;let{key:n,altKey:r}=e,i=e.ctrlKey||e.metaKey;if(i&&!r&&(n===`]`||n===`[`)){e.preventDefault(),this.shift(n===`]`);return}if(r&&n===`ArrowDown`){e.preventDefault(),this.dismissed=null,this.seek();return}if(i||r)return;let{found:a,active:o}=this;if(!a){if(n!==`Enter`)return;e.preventDefault(),this.breakLine(t);return}let{length:s}=a.list;switch(n){case`ArrowDown`:this.active=(o+1)%s;break;case`ArrowUp`:this.active=(o+s-1)%s;break;case`Enter`:this.take(a.list[o]);break;case`Escape`:e.stopPropagation(),this.dismissed=a.from,this.found=null;break;case`Tab`:this.found=null;return;default:return}e.preventDefault()}onKeyUp({key:e}){this.found&&[`ArrowLeft`,`ArrowRight`,`Home`,`End`,`PageUp`,`PageDown`].includes(e)&&this.seek()}onPaste(e){let t=e.clipboardData;!this.readonly&&t&&t.getData(`text/plain`)===``&&[...t.items].some(({kind:e,type:t})=>e===`file`&&t.startsWith(`image/`))&&(e.preventDefault(),this.dispatchEvent(new CustomEvent(`paste-image`,{detail:{data:t},bubbles:!0,composed:!0})))}seek(){let{area:e,text:t}=this,n=e?.selectionEnd??0,r=e&&!this.readonly&&e.selectionStart===n?Vn(t,n,this.kind,this.tokens):null;r?.from!==this.dismissed&&(this.dismissed=null),this.found=r&&this.dismissed===null?r:null,this.active=0,this.point=this.found?n:-1}take({insert:e}){let{found:t,area:n}=this;t&&n&&this.write(t.from,Math.max(t.from,n.selectionEnd),e)}place(){let e=this.shadowRoot,n=e.querySelector(`.list`);if(!n)return;let r=e.querySelector(`.box`).getBoundingClientRect(),i=e.querySelector(`.here`)?.getBoundingClientRect();if(!i||i.bottom<r.top||i.top>r.bottom){this.found=null;return}let{width:a,height:o}=n.getBoundingClientRect(),s=i.bottom+o>innerHeight&&i.top>o;n.style.setProperty(`--_x`,t(Math.max(0,Math.min(i.left-r.left,r.width-a)))),n.style.setProperty(`--_y`,t((s?i.top-o:i.bottom)-r.top))}follow(){let{area:e,lineHeight:n}=this;if(!e)return;let{style:r}=this.shadowRoot.querySelector(`.code`);r.setProperty(`--_x`,t(-e.scrollLeft)),r.setProperty(`--_y`,t(-e.scrollTop)),n!==0&&(this.top=Math.floor(e.scrollTop/n),this.rows=Math.ceil(e.clientHeight/n)+1)}stand=()=>{let{area:e}=this;if(!e)return;let t=this.shadowRoot.activeElement===e&&e.selectionStart===e.selectionEnd,n=t?this.text.slice(0,e.selectionStart).split(`
`).length:0,r=t&&!this.marks.some(e=>e.line===n);r&&this.shadowRoot.querySelector(`.code`).style.setProperty(`--_here`,String(n-1));for(let e of this.shadowRoot.querySelectorAll(`.current`))e.hidden=!r};willUpdate(e){let t=ea(this.value??``);(e.has(`kind`)||t!==this.text)&&(this.text=t,this.found=null,this.point=-1,this.read())}updated(e){let{area:t,text:n}=this;if(!t)return;if(t.value!==n){let{to:e,by:r}=Yi(t.value,n),{selectionStart:i,selectionEnd:a,scrollLeft:o,scrollTop:s}=t,c=this.shadowRoot.activeElement===t;t.value=n;let l=t=>t>=e?t+r:Math.min(t,n.length);c&&t.setSelectionRange(l(i),l(a)),t.scrollLeft=o,t.scrollTop=s}let{style:r}=this.shadowRoot.querySelector(`.code`);if(r.setProperty(`--_first`,String(this.first)),r.setProperty(`--_count`,String(this.lines.length)),this.follow(),this.stand(),!this.sizes&&this.isConnected&&typeof ResizeObserver<`u`&&(this.sizes=new ResizeObserver(()=>this.follow()),this.sizes.observe(t)),!this.found)return;let i=e;(i.has(`found`)||i.has(`active`))&&this.shadowRoot.querySelector(`[aria-selected="true"]`)?.scrollIntoView({block:`nearest`}),this.place()}renderRuns(e,t,n){let r=e=>n.some(t=>e>=t.at&&e<t.at+t.length),i=(t,n)=>Qi(e,t,n).map(({text:e,ink:n})=>g`<span class=${r(t)?`${n} wrong`:n}>${e}</span>`);if(t<0&&n.length===0)return i(0,1/0);let a=[...new Set([0,...t<0?[]:[t],...n.flatMap(({at:e,length:t})=>[e,e+t])])].sort((e,t)=>e-t);return a.map((e,n)=>g`${e===t?g`<span class="here"></span>`:h}${i(e,a[n+1]??1/0)}`)}renderCode(){let{lines:e,top:t,rows:n,found:r,point:i,readonly:a,t:o}=this,s=this.first=Math.max(0,Math.min(t,e.length-1)-Ki),c=e.slice(s,t+n+Ki).map((e,t)=>({runs:e,line:s+t})),l=i<0?null:Zi(e,i),u=e=>Ji.find(({tone:t})=>this.marks.some(n=>n.line===e+1&&n.tone===t)),d=e=>this.marks.flatMap(t=>t.line===e+1&&t.word?[t.word]:[]),f=({line:e})=>e;return g`<div class="code">
      <div class="numbers" aria-hidden="true"><div class="current" hidden></div><div class="widest"><span>${e.length}</span></div>${De(c,f,({line:e})=>{let t=u(e);return g`<div class=${`nr ${t?.tone??``}`}>${t?g`<mh-icon name=${t.icon}></mh-icon>`:h}<span>${e+1}</span></div>`})}</div>
      <div class="layer" aria-hidden="true"><div class="lines"><div class="current" hidden></div>${De(c,f,({runs:e,line:t})=>g`<div class=${`line ${u(t)?.tone??``}`}>${this.renderRuns(e,l?.line===t?l.at:-1,d(t))}</div>`)}</div></div>
      <textarea wrap="off" rows="1" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" ?readonly=${a} aria-label=${this.label}
        aria-describedby=${a?h:`help`} aria-invalid=${this.marks.some(({tone:e})=>e===`error`)?`true`:`false`}
        role=${a?h:`combobox`} aria-autocomplete=${a?h:`list`} aria-expanded=${a?h:r?`true`:`false`}
        aria-controls=${r?`list`:h} aria-activedescendant=${r?`option-${this.active}`:h}
        @input=${e=>this.onInput(e)} @compositionend=${()=>this.onComposed()} @keydown=${e=>this.onKey(e)} @keyup=${e=>this.onKeyUp(e)}
        @click=${()=>{this.found&&this.seek()}} @focus=${this.stand} @selectionchange=${this.stand} @blur=${()=>{this.found=null,this.stand()}} @paste=${e=>this.onPaste(e)}
        @scroll=${()=>{this.follow(),this.found&&this.place()}}></textarea>
      <span class="unseen" role="status">${r?r.list.length===1?o(`workbench.suggested.one`):o(`workbench.suggested.other`,{n:r.list.length}):``}</span>
    </div>`}renderList(e){let{t,active:n}=this,r=e=>e.preventDefault();return g`<div class="list" @pointerdown=${r} @mousedown=${r}>
      <div class="options" id="list" role="listbox" aria-label=${t(`workbench.suggestions`)}>${e.map((e,r)=>g`
        <div class="option" id=${`option-${r}`} role="option" aria-selected=${r===n?`true`:`false`} @click=${()=>this.take(e)}>
          <code>${e.label}</code> ${r===n?g`<span class="about">${typeof e.about==`string`?t(`workbench.api.${e.about}`):t(`workbench.token`)}</span>`:h} <span class="group">${t(`workbench.group.${e.group}`)}</span>
        </div>`)}</div>
    </div>`}render(){let{t:e,found:t}=this;return g`<div class="box">${this.renderCode()}${t?this.renderList(t.list):h}</div>
      ${this.readonly?h:g`<div class="tools" @mousedown=${e=>e.preventDefault()}>
        <button type="button" class="hit" @click=${()=>this.onButton(!0)}><mh-icon name="format_indent_increase"></mh-icon>${e(`workbench.indent`)}</button>
        <button type="button" class="hit" @click=${()=>this.onButton(!1)}><mh-icon name="format_indent_decrease"></mh-icon>${e(`workbench.outdent`)}</button>
        <span class="keys" id="help">${e(`workbench.codeHelp`)}</span>
      </div>`}`}};customElements.get(`mh-code-area`)||customElements.define(`mh-code-area`,na);var ra=[`work`,`begin`,`open-draft`,`remove-draft`,`open-file`,`install`,`save-file`,`submit`,`close`],Q=[`html`,`css`,`js`,`settings`,`file`],ia={html:`html`,css:`css`,js:`js`,file:`json`},aa=e=>e!==`settings`,oa=150,sa=500,ca=1e3,la={error:`error`,warning:`warning`,tip:`lightbulb`},ua={empty:`add`,"one-device":`lightbulb`,room:`chair`,list:`checklist`,full:`fullscreen`},da={"not-a-widget":`ownWidgets.notWidget`,"too-new":`ownWidgets.tooNew`,"too-big":`ownWidgets.tooBig`,"bad-field":`ownWidgets.badField`,damaged:`ownWidgets.damaged`},fa=e=>Math.max(1,Math.ceil(e/ca)),pa=()=>Array.from(document.documentElement.style).filter(e=>e.startsWith(`--`)&&Pe(e.slice(2))?.kind.kind!==`asset`);function ma(e,t){let[n,r]=[e.split(`
`),t.split(`
`)],i=Math.min(n.length,r.length),a=0;for(;a<i&&n[a]===r[a];)a+=1;let o=0;for(;o<i-a&&n.at(-1-o)===r.at(-1-o);)o+=1;return e=>e.line===null||e.line<=a?e:e.line>n.length-o?{...e,line:e.line+r.length-n.length}:{...e,line:Math.max(1,Math.min(e.line,r.length-o)),sure:!1}}var ha=class extends i{static properties={work:{attribute:!1},drafts:{attribute:!1},starters:{attribute:!1},problems:{attribute:!1},readonly:{type:Boolean},atHome:{type:Boolean},keyOnly:{type:Boolean},can:{attribute:!1},kept:{attribute:!1},lasting:{attribute:!1},paste:{attribute:!1},t:{attribute:!1},tab:{state:!0},typed:{state:!0},isStarting:{state:!0},shown:{state:!0},thrown:{state:!0},gone:{state:!0},refused:{state:!0},pasted:{state:!0},isBlocked:{state:!0},picture:{state:!0},side:{state:!0},isNarrow:{state:!0},isPhone:{state:!0}};listed=[];key=null;file=null;neat=null;marks={of:[],by:{html:[],css:[],js:[],file:[]}};tokens=[];telling=null;resting=null;asked=0;leave=null;release=null;stopKeeping=null;constructor(){super(),this.work=null,this.drafts=[],this.starters=[],this.problems=[],this.readonly=!1,this.atHome=!1,this.keyOnly=!1,this.can=null,this.kept=!0,this.lasting=!0,this.paste=()=>Promise.resolve({ok:!1,why:`none`}),this.t=x,this.tab=`html`,this.typed=null,this.isStarting=!1,this.shown=[],this.thrown=null,this.gone=new Set,this.refused=null,this.pasted=``,this.isBlocked=!1,this.picture=null,this.side=`code`,this.isNarrow=!1,this.isPhone=!1;for(let e of ra)this.addEventListener(e,e=>{e.composedPath()[0]!==this&&e.stopImmediatePropagation()});this.addEventListener(`go`,e=>{e.stopPropagation();let{part:t,line:n}=e.detail;this.work&&!this.isStarting&&this.goTo(t,n)}),this.addEventListener(`keydown`,e=>{e.key!==`Escape`||e.defaultPrevented||e.isComposing||(e.preventDefault(),e.stopPropagation(),this.close())})}static styles=[m,e`
    :host { display: contents; }
    .window {
      position: fixed; inset: 0 0 var(--_keyboard, 0px); z-index: var(--layer-sheet); display: flex; flex-direction: column; gap: var(--space-12); overflow: auto; overscroll-behavior: contain; outline: none;
      padding: max(var(--space-16), env(safe-area-inset-top)) max(var(--space-24), env(safe-area-inset-right)) max(var(--space-12), env(safe-area-inset-bottom)) max(var(--space-24), env(safe-area-inset-left));
      background: var(--page-bg); color: var(--page-fg); ${f}
    }
    header { flex: none; display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-8) var(--space-12); min-height: var(--button-height); }
    .title { flex: 1 1 calc(var(--field-list-width) / 2); display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--space-2) var(--space-12); min-width: 0; }
    .title mh-icon { align-self: center; color: var(--c-primary); --icon-size: var(--icon-l); }
    h2 { margin: 0; font-size: var(--type-title-size); line-height: var(--type-title-line); font-weight: var(--weight-strong); }
    .about { min-width: 0; font-size: var(--type-label-m-size); line-height: var(--type-label-m-line); color: var(--c-on-surface-variant); overflow-wrap: anywhere; }
    .actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-8); }
    header .actions { margin-inline-start: auto; }
    .notes { flex: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-8); }
    h3 { margin: 0; font-size: var(--type-label-m-size); line-height: var(--type-label-m-line); font-weight: var(--weight-strong); color: var(--c-on-surface-variant); }
    .foot { flex: none; display: flex; flex-wrap: wrap; gap: var(--space-2) var(--space-16); margin: 0; font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); color: var(--c-on-surface-variant); }

    .main { flex: 1 1 0; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); gap: var(--space-16); min-height: calc(var(--code-line-height) * 22); }
    .main.two { grid-template-columns: var(--workbench-split); }
    .main:not(.two) > .side { grid-area: 1 / 1; }
    [inert] { visibility: hidden; }
    .side { min-width: 0; min-height: 0; }
    .code { display: flex; flex-direction: column; gap: var(--space-8); padding: var(--space-8) var(--space-16) var(--space-16); border-radius: var(--section-radius); background: var(--section-bg); color: var(--section-fg); }
    .who { display: grid; gap: var(--space-4); margin-top: var(--space-8); padding: var(--space-12) var(--space-16); border-radius: var(--note-radius); background: var(--tile-warn-bg); color: var(--tile-warn-fg); }
    .who h3 { color: inherit; font-size: var(--type-label-l-size); line-height: var(--type-label-l-line); }
    .who p { margin: 0; font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); }

    .tabs { flex: none; display: flex; flex-wrap: wrap; gap: var(--space-4); }
    .tabs button {
      all: unset; box-sizing: border-box; cursor: pointer; position: relative; display: inline-flex; align-items: center; gap: var(--space-6); min-height: var(--target-min); padding: 0 var(--space-14);
      font-size: var(--type-label-l-size); line-height: var(--type-label-l-line); font-weight: var(--weight-strong); color: var(--c-on-surface-variant); border-radius: var(--shape-sm);
    }
    .tabs button:hover { background: color-mix(in srgb, currentColor var(--state-hover), transparent); }
    .tabs button:focus-visible { outline: var(--focus-width) solid var(--focus-color); outline-offset: calc(var(--focus-width) * -1); }
    .tabs button[aria-selected="true"] { color: var(--c-primary); }
    .tabs button[aria-selected="true"]::after { content: ""; position: absolute; inset: auto var(--space-8) 0; height: var(--sheet-grab-height); border-radius: var(--shape-full); background: currentColor; }
    .count {
      display: grid; place-items: center; min-width: calc(var(--type-body-s-size) * 2); padding: 0 var(--space-6); border-radius: var(--shape-full); background: var(--c-warn-container); color: var(--c-on-warn-container);
      font-size: var(--type-body-s-size); line-height: var(--type-body-s-line);
    }
    .count.error { background: var(--c-error); color: var(--c-on-error); }

    .panels { flex: 1 1 0; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); min-height: 0; }
    .panels > div { grid-area: 1 / 1; display: flex; flex-direction: column; gap: var(--space-8); min-width: 0; min-height: 0; }
    #panel-settings { overflow: auto; overscroll-behavior: contain; }
    mh-code-area { flex: 1 1 0; max-height: none; }
    .picture { flex: none; margin: 0 var(--space-4); font-size: var(--type-label-m-size); line-height: var(--type-label-m-line); color: var(--c-on-surface-variant); }
    .picture.refused { color: var(--c-error); }

    .problems { flex: 0 1 auto; display: flex; flex-direction: column; gap: var(--space-4); min-height: 0; max-height: 36%; }
    .problems h3 { flex: none; margin: 0 var(--space-4); }
    ul { list-style: none; margin: 0; padding: 0; }
    .problems ul { overflow: auto; overscroll-behavior: contain; }
    .problems li { display: flex; flex-wrap: wrap; align-items: center; gap: 0 var(--space-12); min-height: var(--target-min); padding: var(--space-4); --icon-size: var(--icon-m); }
    .problems li + li { border-top: var(--section-menu-divider) solid var(--c-outline-variant); }
    .problems li > mh-icon { flex: none; color: var(--c-warn); }
    .problems li.error > mh-icon { color: var(--c-error); }
    .what { flex: 1 1 calc(var(--field-list-width) / 2); min-width: 0; margin: var(--space-4) 0; font-size: var(--type-label-m-size); line-height: var(--type-body-l-line); overflow-wrap: anywhere; }
    .what b { font-weight: var(--weight-strong); }

    .start { flex: 1 1 auto; display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: var(--space-24); width: 100%; max-width: var(--dialog-wide-width); margin: 0 auto; }
    .start section { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-8); }
    .start h3 { font-size: var(--type-title-size); line-height: var(--type-title-line); color: inherit; }
    .start mh-button { justify-self: start; }
    .starters, .drafts { display: grid; gap: var(--space-8); }
    .card {
      all: unset; box-sizing: border-box; cursor: pointer; position: relative; flex: 1; display: flex; align-items: center; gap: var(--space-16); min-width: 0; min-height: var(--sheet-row-height);
      padding: var(--space-10) var(--space-16); border-radius: var(--sheet-row-radius); background: var(--section-bg); color: var(--section-fg); --icon-size: var(--icon-l);
    }
    .card:hover { background: color-mix(in srgb, currentColor var(--state-hover), var(--section-bg)); }
    .card:focus-visible { outline: var(--focus-width) solid var(--focus-color); outline-offset: var(--focus-offset); }
    .card mh-icon { flex: none; color: var(--c-primary); }
    .card span { min-width: 0; overflow-wrap: anywhere; font-size: var(--type-label-l-size); line-height: var(--type-label-l-line); font-weight: var(--weight-strong); }
    small { display: block; font-size: var(--type-body-s-size); line-height: var(--type-body-s-line); font-weight: var(--weight-regular); color: var(--c-on-surface-variant); }
    .drafts li { display: flex; align-items: center; gap: var(--space-8); min-height: var(--sheet-row-height); }
    .drafts p { flex: 1; min-width: 0; margin: 0 var(--space-16); font-size: var(--type-label-m-size); line-height: var(--type-label-m-line); overflow-wrap: anywhere; }
    .drafts mh-button { flex: none; }
  `];connectedCallback(){super.connectedCallback();let e=new AbortController,{signal:t}=e;this.leave=e;let r=(e,n)=>{if(!e)return;n(e.matches);let r=()=>n(e.matches);e.addEventListener(`change`,r),t.addEventListener(`abort`,()=>e.removeEventListener(`change`,r))};r(Ee(),e=>{this.isPhone=e}),r(typeof matchMedia==`function`?matchMedia(`(width < ${n}px)`):null,e=>{this.isNarrow=e}),window.addEventListener(`pagehide`,()=>{this.tell(),this.letGo()},{signal:t}),document.addEventListener(`visibilitychange`,()=>this.tell(),{signal:t}),this.tokens=pa(),this.hasUpdated&&this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.tell(),this.letGo(),this.resting!==null&&clearTimeout(this.resting),this.resting=null,this.leave?.abort(),this.leave=null,this.stopKeeping?.(),this.stopKeeping=null,this.release?.(),this.release=null}willUpdate(e){let{work:t}=this,n=(t?.key??null)!==this.key;n&&this.begin(t),(n||this.problems!==this.listed&&this.resting===null)&&(this.listed=this.problems,this.shown=this.problems.map(e=>({problem:e,line:e.line,sure:!0}))),this.isBlocked&&e.has(`work`)&&t&&R(t).ok&&(this.isBlocked=!1),this.shown!==this.marks.of&&(this.marks={of:this.shown,by:{html:this.marksOf(`html`),css:this.marksOf(`css`),js:this.marksOf(`js`),file:this.marksOf(`file`)}})}begin(e){this.key=e?.key??null,this.telling!==null&&clearTimeout(this.telling),this.resting!==null&&clearTimeout(this.resting),this.telling=this.resting=null,this.typed=null,this.file=null,this.asked+=1,this.picture=null,this.isBlocked=!1,this.isStarting=!1,this.refused=null,this.pasted=``,this.tab=`html`,this.side=`code`,this.hasUpdated&&this.takeFocus(e?`#tab-html`:`#start`)}async takeFocus(e){await this.updateComplete;let t=_e();t?.isConnected&&t!==document.body&&t!==this||await this.focusOn(e)}async focusOn(e){await this.updateComplete;let t=this.shadowRoot?.querySelector(e);await t?.updateComplete,t?.focus()}updated(){if(!this.isConnected||this.release)return;let e=this.shadowRoot.querySelector(`.window`);this.release=ae(this.shadowRoot,this),e.focus({preventScroll:!0});let t=()=>{let e=_e();return e instanceof HTMLTextAreaElement||e instanceof HTMLInputElement?e:null};this.stopKeeping=ee({field:t,sheet:e})}emit(e,t=null){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}get isReading(){return this.readonly||this.isPhone}get fileText(){let{work:e,file:t}=this;return e?t&&t.raw===e.raw&&t.broken===e.broken?t.text:(this.neat?.work!==e&&(this.neat={work:e,text:or(e)}),this.neat.text):``}textOf(e){let{typed:t,work:n}=this;return t?.part===e?t.text:e===`file`?this.fileText:n?.raw[e]??``}onType(e,t){this.typed&&this.typed.part!==e&&this.tell();let n=this.textOf(e);if(t!==n){if(this.shown.some(({problem:t})=>t.part===e)){let r=ma(n,t);this.shown=this.shown.map(t=>t.problem.part===e?r(t):t)}this.typed={part:e,text:t},this.picture?.is!==`waits`&&(this.picture=null),this.telling??=setTimeout(()=>this.tell(),oa),this.rest()}}rest(){this.resting!==null&&clearTimeout(this.resting),this.resting=setTimeout(()=>{this.resting=null,this.requestUpdate()},sa)}tell(){this.telling!==null&&clearTimeout(this.telling),this.telling=null;let{typed:e,work:t}=this;if(!e||!t)return;if(this.typed=null,e.part!==`file`){this.change(tr(t,e.part,e.text));return}let n=this.fileText,r=nr(t,e.text);this.file={text:e.text,raw:r.raw,broken:r.broken},this.change(r,e.text!==n)}change(e,t=e!==this.work){t&&(this.work=e,this.emit(`work`,{work:e,file:this.fileText}))}marksOf(e){let t=this.shown.some(({problem:t})=>t.part===e)?this.textOf(e).split(`
`):[];return this.shown.flatMap(({problem:n,line:r,sure:i})=>{if(n.part!==e||!i)return[];let a=r===null?null:Dr(n,t[r-1]??``);return[{line:r,tone:n.tone,...a?{word:a}:{}}]})}open(e){e!==this.tab&&(this.tell(),this.tab=e,this.picture?.is!==`waits`&&(this.picture=null))}onTabKey(e){let t=Q.indexOf(this.tab),n={ArrowRight:(t+1)%Q.length,ArrowLeft:(t+Q.length-1)%Q.length,Home:0,End:Q.length-1}[e.key];n!==void 0&&(e.preventDefault(),this.open(Q[n]),this.focusOn(`#tab-${Q[n]}`))}async goTo(e,t,n=1){this.side=`code`,this.open(e),await this.updateComplete,aa(e)?await this.shadowRoot.querySelector(`#panel-${e} mh-code-area`)?.goTo(t,n):await this.shadowRoot.querySelector(`mh-widget-form`)?.goTo(t-1)}onWholeFile(e,t){let n=t?.getData(`text/plain`)??``;!this.isReading&&this.work&&n.trim()!==``&&(this.tell(),nr(this.work,n)!==this.work&&er(n)&&(e.preventDefault(),this.letGo(),this.emit(`open-file`,{text:n})))}async onPicture(e){e.stopPropagation();let t=e.currentTarget,n=this.asked+=1,{key:r}=this,i=this.paste(e.detail.data).catch(()=>({ok:!1,why:`not-a-picture`}));this.picture={is:`waits`};let a=await i;if(r!==this.key)return;this.tell(),await this.updateComplete;let o=a.ok&&t.insert(a.address);n===this.asked&&(this.picture=a.ok?o?{is:`there`,kilo:fa(a.address.length)}:null:a.why===`none`?null:{is:`refused`})}close(){this.tell(),this.letGo(),this.emit(`close`)}install(){this.tell(),this.isBlocked=!this.work||!R(this.work).ok,this.isBlocked||this.emit(`install`)}claim(e){this.tell(),this.work&&this.change($n(this.work,e)),this.focusOn(`#tab-${this.tab}`)}another(e){this.tell(),this.letGo(),this.isStarting=e,this.refused=null,this.pasted=``,this.focusOn(e?`#start`:`.another`)}letGo(){let{thrown:e}=this;e!==null&&(this.thrown=null,this.gone=new Set([...this.gone,e]),this.emit(`remove-draft`,{key:e}))}throwAway(e){this.letGo(),this.thrown=e,this.focusOn(`.drafts .back`)}bringBack(){let{thrown:e}=this;this.thrown=null,this.focusOn(`.drafts [data-key="${CSS.escape(e??``)}"] mh-button`)}read(e){if(this.refused=null,e.trim()===``)return;if(er(e)){this.letGo(),this.emit(`open-file`,{text:e});return}let t=ge(e);this.refused=t.ok?`damaged`:t.reason}onFile(e){e.stopPropagation();let t=e.target,n=t.files?.[0];if(t.value=``,!n)return;if(n.size>2e5){this.refused=`too-big`;return}let r=new FileReader;r.onload=()=>this.read(typeof r.result==`string`?r.result:``),r.onerror=()=>{this.refused=`damaged`},r.readAsText(n)}nameOf(e){return _(Y(e.name),this.t.language).trim()||this.t(`workbench.noName`)}renderAbout(e){let{t}=this,n=e.raw.widgetVersion,r=this.isReading?`workbench.aboutRead`:this.kept&&this.lasting?`workbench.about`:`workbench.aboutUnsaved`;return g`<span class="about">${t(r,{name:this.nameOf(e.raw),version:typeof n==`string`&&n.trim()!==``?n:`–`})}</span>`}installNot(e){return this.keyOnly?null:this.atHome?e.raw.version===2&&this.can!==null&&!this.can.includes(`widgets-2`)?`ownWidgets.oldApp`:null:`workbench.installHome`}renderHead(e){let{t}=this,n=e!==null&&!this.isReading;return g`<header>
      <div class="title"><mh-icon name="handyman"></mh-icon><h2 id="title">${t(`workbench.title`)}</h2> ${e?this.renderAbout(e):h}</div>
      <div class="actions">${n?g`
        <mh-button class="another" variant="text" @click=${()=>this.another(!0)}>${t(`workbench.another`)}</mh-button>
        <mh-button variant="tonal" label=${t(`workbench.saveFileSay`)} @click=${()=>{this.tell(),this.emit(`save-file`)}}><mh-icon name="download"></mh-icon>${t(`workbench.saveFile`)}</mh-button>
        ${e.from===`house`&&!e.ask?g`<mh-button variant="tonal" label=${t(`tile.join`,{a:t(`workbench.submit`),b:t(`workbench.submitSay`)})}
          @click=${()=>{this.tell(),this.emit(`submit`)}}><mh-icon name="share"></mh-icon>${t(`workbench.submit`)}</mh-button>`:h}
        <mh-button ?disabled=${this.installNot(e)!==null} @click=${()=>this.install()}><mh-icon name=${this.keyOnly?`computer`:`home`}></mh-icon>${t(this.keyOnly?`workbench.installHere`:`workbench.install`)}</mh-button>`:!e&&this.isStarting?g`<mh-button variant="tonal" @click=${()=>this.another(!1)}><mh-icon name="arrow_back"></mh-icon>${t(`picker.back`)}</mh-button>`:h}
        <mh-button variant="icon" label=${t(`workbench.close`)} @click=${()=>this.close()}><mh-icon name="close"></mh-icon></mh-button>
      </div>
    </header>`}renderNotes(e){let{t}=this,n=e&&!this.isReading?this.installNot(e):null,r=[...this.isPhone?[g`<mh-note icon="computer">${t(`ownWidgets.bigger`)}</mh-note>`]:[],...!this.lasting&&!this.isReading?[g`<mh-note icon="warning" tone="error">${t(`workbench.notKept`)}</mh-note>`]:[],...e&&!this.kept&&this.lasting&&!this.isReading?[g`<mh-note icon="warning" tone="error">${t(`workbench.noRoom`,{n:30})}</mh-note>`]:[],...e&&this.isBlocked?[g`<mh-note icon="error" tone="error" role="alert">${t(`workbench.installFirst`)}</mh-note>`]:[],...n?[g`<mh-note icon=${n===`workbench.installHome`?`home`:`info`}>${t(n)}</mh-note>`]:[],...e&&!this.isReading&&e.from===`other`&&!e.ask?[g`<mh-note icon="person">${t(`workbench.fromOther`)}</mh-note>`]:[]];return r.length===0?h:g`<div class="notes">${r}</div>`}renderDraft(e){let{t}=this,n=this.nameOf(e.raw);if(e.key===this.thrown)return g`<li><p>${t(`workbench.draftRemoved`,{name:n})}</p><mh-button class="back" variant="tonal" @click=${()=>this.bringBack()}><mh-icon name="undo"></mh-icon>${t(`edit.undo`)}</mh-button></li>`;let r=`${ke(e.changed,t)} ${Ne(new Date(e.changed),t)}`;return g`<li data-key=${e.key}><button type="button" class="card" @click=${()=>{this.letGo(),this.emit(`open-draft`,{key:e.key})}}><mh-icon name="widgets"></mh-icon><span>${n}
        <small>${t(`workbench.draftAt`,{when:r})}</small></span></button>
      <mh-button variant="icon" label=${t(`workbench.draftRemove`,{name:n})} @click=${()=>this.throwAway(e.key)}><mh-icon name="delete"></mh-icon></mh-button></li>`}renderStart(){let{t:e,thrown:t,refused:n}=this,r=this.drafts.filter(({key:e})=>!this.gone.has(e)&&e!==this.key),i=r.find(({key:e})=>e===t);return g`<div class="start">
      <section><h3 id="start" tabindex="-1">${e(`workbench.start`)}</h3>
        <div class="starters">${this.starters.map(t=>g`<button type="button" class="card" @click=${()=>{this.letGo(),this.emit(`begin`,{starter:t})}}><mh-icon name=${ua[t.id]}></mh-icon>
          <span>${e(`workbench.starter.${t.id}`)} <small>${e(`workbench.starter.${t.id}About`)}</small></span></button>`)}</div></section>
      ${r.length===0?h:g`<section><h3>${e(`workbench.drafts`)}</h3><ul class="drafts">${De(r,({key:e})=>e,e=>this.renderDraft(e))}</ul></section>`}
      <span class="thrown unseen" role="status">${i?e(`workbench.draftRemoved`,{name:this.nameOf(i.raw)}):``}</span>
      <section><h3>${e(`workbench.openFile`)}</h3>
        <mh-text-field label=${e(`ownWidgets.paste`)} multiline .value=${this.pasted} @input=${e=>{e.stopPropagation(),this.pasted=e.detail.value,this.read(this.pasted)}}></mh-text-field>
        <mh-button variant="tonal" @click=${()=>this.shadowRoot?.querySelector(`input[type="file"]`)?.click()}><mh-icon name="upload"></mh-icon>${e(`ownWidgets.file`)}</mh-button>
        <input type="file" accept=".json,application/json" hidden tabindex="-1" aria-hidden="true" @change=${e=>this.onFile(e)}>
        ${n===null?h:g`<mh-note icon="error" tone="error" role="alert">${e(da[n])}</mh-note>`}</section>
    </div>`}renderWho(){let{t:e}=this;return g`<div class="who" role="group" aria-labelledby="who"><h3 id="who">${e(`workbench.whoMade`)}</h3><p>${e(`workbench.whoMadeHelp`)}</p>
      <div class="actions"><mh-button small @click=${()=>this.claim(!0)}>${e(`workbench.whoMadeMe`)}</mh-button>
        <mh-button small variant="tonal" @click=${()=>this.claim(!1)}>${e(`workbench.whoMadeOther`)}</mh-button></div></div>`}renderTab(e){let{t}=this,n=t(`workbench.tab.${e}`),r=this.shown.filter(({problem:t})=>t.part===e),i=r.length,a=i===0?h:i===1?t(`workbench.tabProblems.one`,{tab:n}):t(`workbench.tabProblems.other`,{tab:n,n:i}),o=e===this.tab;return g` <button type="button" role="tab" id="tab-${e}" aria-controls="panel-${e}" aria-selected=${o?`true`:`false`} tabindex=${o?`0`:`-1`} aria-label=${a} @click=${()=>this.open(e)}>${n}${i===0?h:g` <span class="count ${r.some(({problem:e})=>e.tone===`error`)?`error`:``}">${i}</span>`}</button> `}renderCode(e,t){let{t:n}=this,r=e!==`file`&&t.broken!==null;return g`${r&&e===this.tab?g`<mh-note icon="info">${n(`workbench.codeBroken`)}</mh-note>`:h}
      <mh-code-area kind=${ia[e]} label=${n(`workbench.code`,{part:n(`workbench.tab.${e}`)})} .value=${p(this.textOf(e))} .tokens=${this.tokens} .marks=${this.marks.by[e]} ?readonly=${this.isReading||r} .t=${n}
        @change=${t=>{t.stopPropagation(),this.onType(e,t.detail.value)}} @paste-image=${e=>void this.onPicture(e)}></mh-code-area>`}renderPanel(e,t){let{t:n}=this;return g`<div role="tabpanel" id="panel-${e}" aria-labelledby="tab-${e}" ?inert=${e!==this.tab} @paste=${e===`file`?e=>this.onWholeFile(e,e.clipboardData):h}
      @drop=${e===`file`?e=>this.onWholeFile(e,e.dataTransfer):h}>${aa(e)?this.renderCode(e,t):g`<mh-widget-form .work=${p(t)} ?readonly=${this.isReading} .t=${n} @work=${e=>{e.stopPropagation(),this.rest(),this.change(e.detail.work)}}></mh-widget-form>`}</div>`}renderPicture(){let{t:e,picture:t}=this,n=t===null?``:t.is===`waits`?e(`workbench.pasting`):t.is===`there`?e(`workbench.pasted`,{size:t.kilo}):e(`workbench.pasteNot`);return g`<p class="picture ${t?.is??``}" role="status">${n}</p>`}says(e){let{t}=this;switch(e.what){case`syntax`:return t(e.line===null?`workbench.problem.syntaxNoLine`:`workbench.problem.syntax`,{message:e.message});case`run`:case`json`:return t(`workbench.problem.${e.what}`,{message:e.message});case`unclosed`:case`extra`:return t(`workbench.problem.${e.what}`,{mark:e.mark});case`text`:case`comment`:return t(`workbench.problem.${e.what}`);case`field`:return t(`workbench.problem.field`,{field:e.field});case`too-big`:return t(`workbench.problem.tooBig`,{size:fa(e.size)});case`flag`:return t(`workbench.flag.${e.flag}`);case`permission`:return t(`workbench.problem.permission`,{call:e.call,right:t(`workbench.form.right.${e.permission}`)});case`format`:return t(`workbench.problem.format`,{call:e.call});case`unknown`:return e.near===null?t(`workbench.problem.unknown`,{name:`Homey.${e.name}`}):t(`workbench.problem.unknownNear`,{name:`Homey.${e.name}`,near:`Homey.${e.near}`});case`colour`:{let n={colour:e.colour,token:`var(${e.token})`};return e.on===void 0?t(`workbench.problem.colour`,n):t(`workbench.problem.colourOn`,{...n,on:`var(${e.on})`})}case`not-ready`:return t(`workbench.problem.notReady`);case`no-tile`:return t(`workbench.noTile`);case`tile-unused`:return t(`workbench.tileUnused`)}}renderProblem({problem:e,line:t,sure:n}){let{t:r,work:i}=this,{tone:a,part:o}=e,s=r(`workbench.tab.${o}`),c=e.line===null?s:r(`workbench.at`,{part:s,line:e.line}),l=e.what===`permission`&&i?.broken===null&&!this.isReading?e.permission:null;return g`<li class=${a}><mh-icon name=${la[a]} filled></mh-icon><p class="what"><b>${r(`tile.join`,{a:r(`workbench.tone.${a}`),b:c})}</b> ${this.says(e)}</p>
      ${l===null?h:g`<mh-button small variant="tonal" @click=${()=>{this.tell(),this.change(fr(this.work,l,!0)),this.focusOn(`#problems`)}}>${r(`workbench.problem.permissionAdd`)}</mh-button>`}
      ${e.line===null||t===null?h:g`<mh-button small variant="tonal" label=${r(`workbench.toLineSay`,{part:s,line:e.line})}
        @click=${()=>void this.goTo(o,t,n?e.column:void 0)}>${r(`workbench.toLine`)}</mh-button>`}</li>`}renderProblems(){let{t:e,shown:t}=this,n=t.length===0?e(`workbench.problemsNone`):e(`workbench.problems`,{n:t.length});return g`<section class="problems"><h3 id="problems" tabindex="-1">${n}</h3><span class="counted unseen" role="status">${n}</span>
      ${t.length===0?h:g`<ul>${t.map(e=>this.renderProblem(e))}</ul>`}</section>`}renderWork(e){let{t,isNarrow:n,isReading:r,side:i}=this,a=n||r;return g`${n&&!r?g`<mh-choice-group label=${t(`workbench.view`)} .options=${[{id:`code`,label:t(`workbench.viewCode`)},{id:`proof`,label:t(`workbench.proof`)}]} .value=${p(i)}
        @change=${e=>{e.stopPropagation(),this.tell(),this.side=e.detail.value}}></mh-choice-group>`:h}
      <div class="main ${a?``:`two`}">
        <div class="side code" ?inert=${n&&!r&&i!==`code`}>
          ${e.ask&&!r?this.renderWho():h}
          <div class="tabs" role="tablist" aria-label=${t(`workbench.parts`)} @keydown=${e=>this.onTabKey(e)}>${Q.map(e=>this.renderTab(e))}</div>
          ${be(e.key,g`<div class="panels">${Q.map(t=>this.renderPanel(t,e))}</div>`)}
          ${this.renderPicture()}
          ${this.renderProblems()}
        </div>
        ${r?h:g`<div class="side" ?inert=${n&&i!==`proof`}><slot name="proof"></slot></div>`}
      </div>`}render(){let{t:e}=this,t=this.isStarting&&!this.isReading?null:this.work,n=!t&&!this.isReading;return g`<div class="window" role="dialog" aria-modal="true" aria-labelledby="title" tabindex="-1">
      ${this.renderHead(t)}
      ${this.renderNotes(t)}
      ${t?this.renderWork(t):n?this.renderStart():h}
      <p class="foot"><span>${e(`workbench.secret`)}</span>${!this.isReading&&this.lasting&&a()?g` <span>${e(`workbench.safari`)}</span>`:h}</p>
    </div>`}};customElements.get(`mh-workbench`)||customElements.define(`mh-workbench`,ha);var ga=500,_a=1024,va=/^[a-z0-9][a-z0-9-]{0,39}$/,$=new Map,ya=class{host;work=null;file;faults=[];ready=null;drafts=[];kept=!0;lasting=!0;unkept=null;timer=null;disk=null;asked=null;question=null;isInstalling=!1;over=new AbortController;isLeaving=!1;phone=Ee();reads;widget=null;problems={of:[],are:[]};constructor(e,t){this.host=e,this.reads=`read`in t&&t.read===!0;let{signal:n}=this.over;!(`new`in t)&&!this.begin(t)&&queueMicrotask(()=>{n.aborted||e.close()});let r=e.ctx.widgets?.stores?.infos.listen(()=>e.requestUpdate());r&&n.addEventListener(`abort`,r),this.phone&&n.addEventListener(`abort`,d(this.phone,()=>e.requestUpdate())),this.isReading||(document.addEventListener(`visibilitychange`,()=>this.keep(),{signal:n}),window.addEventListener(`pagehide`,()=>{this.isLeaving=!0,this.keep()},{signal:n}),window.addEventListener(`pageshow`,()=>{this.isLeaving=!1},{signal:n}),this.readDrafts())}leave(){this.keep(),this.over.abort(),this.work=null}get isReading(){return this.reads||this.host.readonly}get t(){return this.host.ctx.t}get own(){return this.host.ctx.widgets?.own?.()??[]}begin(e){let t=`widget`in e?e.widget:this.own.find(({id:t})=>t===e.id);if(!t)return!this.isReading;let n=Qn(t,`widget`in e?`other`:this.host.from(t.id));return this.work=this.isReading?{key:n.key,raw:{...t},broken:null,from:n.from}:n,!0}put(e){e&&(this.keep(),this.work=e,this.file=void 0,this.faults=[],this.ready=null,this.kept=!0,this.host.requestUpdate())}async readDrafts(){let e=await(this.disk??=tt());this.lasting=e.lasting;let t=await e.list(),n=[...[...$.values()].reverse(),...t.filter(({key:e})=>!$.has(e))];this.drafts=[...this.drafts,...n.filter(({key:e})=>!this.drafts.some(t=>t.key===e))],this.host.requestUpdate()}onWork({work:e,file:t}){this.isReading||(this.unkept=e,this.work?.key===e.key&&([this.work,this.file]=[e,t]),this.work?.key!==e.key||this.isLeaving||document.visibilityState===`hidden`?this.keep():(this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>this.keep(),ga)),this.host.requestUpdate())}keep(){this.timer!==null&&clearTimeout(this.timer),this.timer=null;let{unkept:e}=this;this.unkept=null,e&&this.write(e)}async write(e){let t=await(this.disk??=tt()),n=await t.keep(e);n&&t.persist();let{key:r,raw:i,broken:a,from:o,ask:s}=e,c={version:1,key:r,raw:i,...a===null?{}:{broken:a},from:o,...s?{ask:s}:{},changed:Date.now()};this.drafts=[c,...this.drafts.filter(e=>e.key!==r)],$.delete(r),n||$.set(r,c),this.lasting=t.lasting,this.work?.key===e.key&&(this.kept=n),this.host.requestUpdate()}async throwAway(e){this.drafts=this.drafts.filter(t=>t.key!==e),$.delete(e),this.host.requestUpdate(),await(await(this.disk??=tt())).remove(e);for(let e of[...$.values()].reverse())await this.write(et(e))}onReady(e){e===null&&(this.keep(),this.faults=[]),this.ready=e,this.host.requestUpdate()}onFault(e){this.faults=[...this.faults,e],this.host.requestUpdate()}widgetOf(e){if(this.widget?.of!==e){let t=R(e);this.widget={of:e,is:t.ok?t.widget:null}}return this.widget.is}problemsIn(e){let{file:t,faults:n,ready:r}=this,i=[e,t,n,r];return i.some((e,t)=>e!==this.problems.of[t])&&(this.problems={of:i,are:e?qr({work:e,faults:n,ready:r,...t===void 0?{}:{file:t}}):[]}),this.problems.are}tell(e,t={},n=!1){this.host.tell({text:this.t(e,t),icon:n?`check_circle`:`error`})}outgoing(){if(!this.work||this.isReading)return null;let e=this.widgetOf(this.work);return e||this.tell(`workbench.installFirst`),e}nameOf(e){return _(e.name,this.t.language)}refusal(e,t){let{can:n,keyOnly:r,ctx:i}=this.host,a=y(e);return[...a].some(e=>ye.has(e))?`ownWidgets.tooNew`:!r&&e.version===2&&n!==null&&!n.includes(`widgets-2`)?`ownWidgets.oldApp`:a.has(`storage`)&&(i.widgets?.stores?.offered()??`no`)===`no`?`ownWidgets.noStores`:t&&this.own.length>=12?`ownWidgets.full`:null}storesFor({widget:e,isNew:t,isMine:n}){return!y(e).has(`storage`)||!t&&n?[]:this.host.ctx.widgets?.stores?.infos.get()?.filter(t=>t.widget===`own:${e.id}`&&!t.closed)??null}install(){let{work:e,host:t}=this;if(this.isInstalling||!t.atHome&&!t.keyOnly)return;let n=this.outgoing();if(!e||!n)return;if(e.from===`other`){let e=Te(n);this.keep(),t.close(),t.dispatchEvent(new CustomEvent(`take-in`,{detail:{code:e},bubbles:!0,composed:!0}));return}let r=!this.own.some(({id:e})=>e===n.id),i=this.refusal(n,r);if(i){this.tell(i);return}let a=t.from(n.id),o={widget:n,isNew:r,isMine:a===`house`,stores:r||a===`other`?`new`:`keep`};r&&this.storesFor(o)?.length===0?this.take(o):(this.asked=this.question=o,t.ctx.widgets?.stores?.infos.refresh(),t.requestUpdate())}async take(e){let{widget:t,isNew:n,stores:r}=e,i=this.storesFor(e);if(i===null)return;this.asked=null,this.isInstalling=!0,this.host.requestUpdate();let a=await this.host.install({widget:t,made:!0,...i.length>0?{stores:r}:{}}).catch(()=>!1);this.isInstalling=!1,a&&this.tell(n?`workbench.installedNew`:`workbench.installedAgain`,{name:this.nameOf(t)},!0)}saveFile(){let{work:e}=this;if(!e||this.isReading)return;let t=this.widgetOf(e),n=e.raw.id,r=`${t?.id??(typeof n==`string`&&va.test(n)?n:`widget`)}.widget.json`;Oe(r,new Blob([t?oe(t):this.file??or(e)],{type:`application/json`})),this.tell(`ownWidgets.saved`,{file:r},!0)}submit(){let{work:e}=this;if(!e||e.from!==`house`||e.ask)return;let t=this.outgoing();if(!t)return;let n=Te(t),r=te(this.nameOf(t),n);if(r.kind===`too-big`){this.tell(`workbench.submitBig`);return}let i=je(n,this.host.shadowRoot);window.open(r.url,`_blank`,`noopener`),i.then(e=>{e?this.tell(`ownWidgets.copied`,{},!0):r.kind===`name-only`&&this.tell(`workbench.submitNotCopied`)})}renderStores(e,t){let{t:n}=this;if(t===null)return g`<p role="status">${n(`widget.reading`)}</p>`;let[r]=t;if(!r)return h;let i=t.reduce((e,t)=>e+t.bytes,0),a=this.own.find(({id:t})=>t===e.widget.id),o=Me(r,n,()=>a&&this.nameOf(a)),s=n(e.isNew?`ownWidgets.update.storeLeft`:`ownWidgets.update.store`,{name:t.length>1?n(`files.andMore`,{first:o,count:t.length-1}):o,size:i===0?0:Math.max(1,Math.round(i/_a))});return g`<p aria-hidden="true">${s}</p>
      <mh-radio-list label=${s} .value=${e.stores} .options=${[{id:`keep`,label:n(`ownWidgets.update.keep`)},{id:`new`,label:n(`ownWidgets.update.fresh`)}]}
        @change=${t=>{t.stopPropagation(),this.asked=this.question={...e,stores:t.detail.value},this.host.requestUpdate()}}></mh-radio-list>
      ${e.stores===`new`?g`<p role="status">${n(`ownWidgets.update.freshHelp`)}</p>`:h}`}renderQuestion(){let{t:e,asked:t,question:n}=this,r=n?this.storesFor(n):[],i=e=>{e.stopPropagation(),this.asked=null,this.host.requestUpdate()};return g`<mh-dialog ?open=${t!==null} heading=${n?e(n.isNew?`add.add`:`workbench.replaceTitle`,{name:this.nameOf(n.widget)}):``} @cancel=${i}>
      <div class="ask">${n&&!n.isNew?g`<p>${e(`ownWidgets.replaces`)}</p>`:h}${n?this.renderStores(n,r):h}</div>
      <mh-button slot="actions" variant="text" data-autofocus @click=${i}>${e(`section.dialog.cancel`)}</mh-button>
      <mh-button slot="actions" ?disabled=${r===null} @click=${()=>{t&&this.take(t)}}>${e(n?.isNew?`ownWidgets.install`:`ownWidgets.replace`)}</mh-button>
    </mh-dialog>`}render(){let{host:e,work:t,t:n,isReading:r}=this,i=e=>t=>{t.stopPropagation(),e(t.detail)},a=()=>[...this.own.map(({id:e})=>e),...this.drafts.flatMap(({raw:e})=>typeof e.id==`string`?[e.id]:[])],o=this.drafts.filter(({key:e})=>e!==t?.key||!$.has(e)),s=t!==null&&!r&&!this.phone?.matches;return g`<mh-workbench .t=${n} .work=${t} .drafts=${o} .starters=${Jr} .problems=${this.problemsIn(t)} ?readonly=${r} ?atHome=${e.atHome} ?keyOnly=${e.keyOnly} .can=${e.can}
      .kept=${this.kept} .lasting=${this.lasting} .paste=${lt}
      @work=${i(e=>this.onWork(e))} @begin=${i(({starter:e})=>this.put(Xn(e.widget,a(),n.language)))}
      @open-draft=${i(({key:e})=>{let t=this.drafts.find(t=>t.key===e);this.put(t?et(t):null)})}
      @remove-draft=${i(({key:e})=>void this.throwAway(e))} @open-file=${i(({text:e})=>this.put(er(e)))}
      @install=${i(()=>this.install())} @save-file=${i(()=>this.saveFile())} @submit=${i(()=>this.submit())} @close=${i(()=>{this.keep(),e.close()})}>
      ${s?g`<mh-widget-proof slot="proof" .widget=${this.widgetOf(t)} .from=${t.from} .real=${e.ctx} .look=${e.look} language=${n.language}
        @fault=${i(({fault:e})=>this.onFault(e))} @ready=${i(({ready:e})=>this.onReady(e))}></mh-widget-proof>`:h}
    </mh-workbench>${this.renderQuestion()}`}},ba=class extends i{static properties={ask:{attribute:!1},ctx:{attribute:!1},from:{attribute:!1},look:{attribute:!1},readonly:{type:Boolean},atHome:{type:Boolean},keyOnly:{type:Boolean},can:{attribute:!1},install:{attribute:!1}};desk=null;constructor(){super(),this.ask=null,this.from=()=>null,this.look=null,this.readonly=!1,this.atHome=!1,this.keyOnly=!1,this.can=null,this.install=()=>Promise.resolve(!1)}static styles=[m,e`
    :host { display: contents; }
    p { margin: 0; }
    .ask { display: grid; gap: var(--space-12); }
  `];connectedCallback(){super.connectedCallback(),this.ask&&this.hasUpdated&&!this.desk&&(this.desk=new ya(this,this.ask),this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.leave()}willUpdate(e){e.has(`ask`)&&(this.leave(),this.ask&&this.isConnected&&(this.desk=new ya(this,this.ask)))}leave(){this.desk?.leave(),this.desk=null}tell(e){this.dispatchEvent(new CustomEvent(`notice`,{detail:e,bubbles:!0,composed:!0}))}close(){this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0}))}render(){return this.desk?.render()??h}};customElements.get(`mh-workbench-host`)||customElements.define(`mh-workbench-host`,ba);export{ba as MhWorkbenchHost};