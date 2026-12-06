"use strict";(()=>{var we=/^[A-Za-z0-9_]{1,15}$/,Fn=new Set(["home","explore","notifications","messages","i","settings","search","compose","login","logout","signup","tos","privacy","about","jobs","download","account","hashtag","intent","share","communities","bookmarks","lists","topics","premium","verified","help","ads","business"]),Rn=new Set(["with_replies","media","likes","highlights","articles","affiliates","superfollows"]),wt=e=>e.trim().replace(/^@+/,"").toLowerCase(),Bn=e=>we.test(e)&&!Fn.has(e.toLowerCase()),Dn=e=>e.split(/[?#]/)[0].split("/").filter(Boolean);function He(e){let t=Dn(e);return!t.length||t.length>2||!Bn(t[0])||t.length===2&&!Rn.has(t[1].toLowerCase())?null:t[0].toLowerCase()}async function I(e){try{return await chrome.runtime.sendMessage(e)??{ok:!1,error:"failed"}}catch{return{ok:!1,error:"failed"}}}var Ge=200;var On=e=>e.replace(/\s+/g," ").trim().slice(0,Ge);function kt(e,t,n){let r=wt(e),o=On(t);return!we.test(r)||!o?null:n===void 0?{handle:r,text:o}:{handle:r,text:o,updatedAt:n}}var Me={apiOrigin:"https://611.zerorisklabs.xyz",webOrigin:"https://611.zerorisklabs.xyz",showKol:!0,showNotes:!0,timeline:!0,profileCard:!0,xLeaderboard:!1,systemNotify:!1,activityCard:!1,pageRecon:!1};var zn={cursor:null,items:[],unseen:0},In=60*6e4,Un=10*6e4,Kn=9e4;function Ve(e){return e?e.kol?In:Kn:Un}async function We(e){return(await chrome.storage.local.get(e))[e]}async function Ct(){return{...Me,...await We("settings")}}async function Et(){return await We("rankCache")??{}}async function Ye(){return await We("notes")??{}}async function jn(e){await chrome.storage.local.set({notes:e})}async function St(e,t){let n={...await Ye()};return t?n[e]={text:t,updatedAt:Date.now()}:delete n[e],await jn(n),n}function Tt(e){let t=(n,r)=>{if(r!=="local")return;let o={};n.settings&&(o.settings={...Me,...n.settings.newValue}),n.notes&&(o.notes=n.notes.newValue??{}),n.feed&&(o.feed=n.feed.newValue??zn),Object.keys(o).length&&e(o)};return chrome.storage.onChanged.addListener(t),()=>chrome.storage.onChanged.removeListener(t)}function a(e,t,...n){let r=document.createElement(e);t&&(r.className=t);for(let o of n)o&&r.append(o);return r}function Lt(e,t,...n){let r=a("a",e,...n);return r.href=t,r.target="_blank",r.rel="noopener noreferrer",r}function ce(e,t,n){let r=a("button",`x611-btn ${e}`.trim(),t);return r.type=n?"button":"submit",n&&r.addEventListener("click",n),r}var Mt=(e,t)=>t?`${e} x611-dark`:e,E=e=>Math.round(e).toLocaleString("en-US");function At(e,t){e.dataset.tip=t,e.setAttribute("aria-label",t)}function Z(e=null){let t=a("span","x611-hv-b","\u591A");return At(t,e===null?"\u5173\u6CE8\u8F83\u591A":`\u5173\u6CE8\u8F83\u591A\uFF1A${E(e)}`),t}function J(e=null){let t=a("span","x611-hv-b x611-wt-b","\u6C34");return At(t,e!==null&&Number.isFinite(e)?`\u80CC\u4E66\u504F\u6C34\uFF1A${e.toFixed(1)}% \u6765\u81EA\u5173\u6CE8\u8FC7\u591A\u7684\u8D26\u53F7`:"\u80CC\u4E66\u504F\u6C34\uFF1A\u8BA4\u53EF\u8005\u91CC\u5173\u6CE8\u8FC7\u591A\u7684\u8D26\u53F7\u5360\u6BD4\u504F\u9AD8"),t}function Pe(e){let t=document.createElement("a");t.className="x611-brand-wm",t.href=e,t.target="_blank",t.rel="noopener noreferrer";let n="";try{n=chrome.runtime.getURL("icons/icon-48.png")}catch{}if(n){let o=document.createElement("img");o.src=n,o.alt="",o.width=15,o.height=15,o.style.cssText="border-radius:4px;display:block;flex:none;",t.appendChild(o)}else t.appendChild(a("span","x611-brand-dot","6"));let r=document.createElement("span");return r.textContent="611",t.appendChild(r),t}var $t=!1,U=null,Q=null,Ce=null,ke=null;function Ht(e){return e instanceof Element?e.closest(".x611-hv-b[data-tip]"):null}function Ae(){Ce&&clearTimeout(Ce),Ce=null,U&&U.classList.remove("x611-tip-on"),ke&&(ke.el.setAttribute("title",ke.title),ke=null),Q=null}function qn(e){if(!e.isConnected||!document.body)return;(!U||!U.isConnected)&&(U=a("div","x611-own x611-tip"),U.setAttribute("role","tooltip"),document.body.appendChild(U)),U.textContent=e.dataset.tip??"",U.classList.add("x611-tip-on");let t=e.getBoundingClientRect(),n=U.offsetWidth,r=U.offsetHeight,o=document.documentElement.clientWidth,i=window.innerHeight,l=t.top-r-6;l<4&&(l=t.bottom+6),l=Math.max(4,Math.min(l,i-r-4));let s=Math.max(4,Math.min(t.left+t.width/2-n/2,o-n-4));U.style.top=`${Math.round(l)}px`,U.style.left=`${Math.round(s)}px`}function Pt(){$t||typeof document>"u"||($t=!0,document.addEventListener("mouseover",e=>{let t=Ht(e.target);if(t===Q||(Ae(),!t))return;Q=t;let n=t.parentElement?.closest("[title]");n&&(ke={el:n,title:n.getAttribute("title")??""},n.removeAttribute("title")),Ce=setTimeout(()=>{Ce=null,Q===t&&qn(t)},80)},!0),document.addEventListener("mouseout",e=>{if(!Q)return;let t=e.relatedTarget;(!t||Ht(t)!==Q)&&Ae()},!0),window.addEventListener("scroll",()=>{Q&&Ae()},!0),window.addEventListener("blur",()=>{Q&&Ae()}))}var Nt=10*6e4,_t=70,Ft=100,Rt=1e4,Gn=2e4,Vn=2500,Wn=24,ae=new Map,re=new Map,V=new Set,Xe=new Set,Bt=new Set,ee=new Map,xe,fe=null,Ee=0,Je=()=>Bt.forEach(e=>e());function Qe(e){let t=ee.get(e);t&&(clearTimeout(t.timer),ee.delete(e))}function Dt(e){Bt.add(e)}var Ot=()=>fe;async function zt(){try{let e=await Et(),t=Date.now(),n=0;for(let[r,o]of Object.entries(e)){if(!o||typeof o.at!="number"||t-o.at>=Ve(o.account))continue;let i=ae.get(r);i&&i.at>=o.at||(ae.set(r,{at:o.at,account:o.account}),n+=1)}return n}catch{return 0}}function et(){ae.clear(),re.clear(),V.clear();for(let e of[...ee.keys()])Qe(e);fe=null,Ee=0}function Se(e){let t=ae.get(e);if(t)return Date.now()-t.at<Ve(t.account)?t.account:void 0}async function Ze(){xe=void 0;for(let n of V)Se(n)!==void 0&&V.delete(n);let e=[...V].slice(0,Ft);if(e.forEach(n=>V.delete(n)),!e.length)return;let t=await I({type:"lookup",handles:e});if(t.ok){let n=Date.now();for(let r of e)ae.set(r,{at:n,account:t.data[r]??null});fe=null}else fe=t.error,Ee=Date.now()+Rt,V.clear();V.size&&(xe=setTimeout(Ze,_t)),Je()}function tt(e,t=!1){if(!(Se(e)!==void 0||V.has(e)||Date.now()<Ee)){if(V.add(e),t||V.size>=Ft){xe&&clearTimeout(xe),xe=setTimeout(Ze,0);return}xe??=setTimeout(Ze,_t)}}function me(e){let t=re.get(e);return t&&Date.now()-t.at<Nt?t.profile:void 0}function Yn(e){let t=ee.get(e),n=(t?.count??0)+1;if(t&&clearTimeout(t.timer),n>Wn){ee.delete(e);return}let r=setTimeout(()=>{ee.delete(e),!(typeof location<"u"&&He(location.pathname)!==e)&&(ee.set(e,{count:n,timer:r}),ue(e,{sync:!0,force:!0}))},Vn);ee.set(e,{count:n,timer:r})}function ue(e,t={}){let n=t.sync===!0,r=re.get(e),o=r&&Date.now()-r.at<Nt&&r.profile!==null;if(!t.force&&o&&(!n||r.synced)||Xe.has(e)||!t.force&&Date.now()<Ee)return;Xe.add(e);let i=new Promise(l=>{setTimeout(()=>l({ok:!1,error:"failed"}),Gn)});Promise.race([I(n?{type:"profile",handle:e,sync:!0}:{type:"profile",handle:e}),i]).then(l=>{if(Xe.delete(e),l.ok){let s=Date.now();if(re.set(e,{at:s,profile:l.data,synced:n||!!r?.synced}),l.data.kol){let x=ae.get(e)?.account;ae.set(e,{at:s,account:{handle:e,kol:{band:l.data.kol.band,rank:l.data.kol.rank,identity:l.data.kol.identity,title:l.data.kol.title,marketing:l.data.kol.marketing,followingHeavy:l.data.kol.followingHeavy,watered:l.data.kol.watered,following:l.data.kol.following,score:l.data.kol.score,waterPct:l.data.kol.waterPct},signal:x?.signal??null}})}fe=null,n&&l.data.followers.syncing?Yn(e):Qe(e)}else o||(re.set(e,{at:Date.now(),profile:null,synced:!1}),fe=l.error,l.error==="unreachable"&&(Ee=Date.now()+Rt),Qe(e));Je()})}function It(e,t){let n=re.get(e);n?.profile?.signal&&(n.profile={...n.profile,signal:{...n.profile.signal,...t}},Je())}function Ut(e,t){let n=re.get(e);if(!n?.profile)return;let r=n.profile.feedback??{inLibrary:!!n.profile.kol,myVote:null,mySuggested:!1};n.profile={...n.profile,feedback:{...r,...t}}}var Xn=["S","A","B","C"],nt=20,Qn='a[href], button:not([disabled]), input:not([disabled]), summary, [tabindex]:not([tabindex="-1"])',X=null,Kt=!1,Gt=null,Ne=null;function Vt(e,t){Gt=e,Ne=t}function Zn(){let e=document.documentElement,t=document.body,n={h:e.style.overflow,b:t?t.style.overflow:"",pr:e.style.paddingRight},r=window.innerWidth-e.clientWidth;return r>0&&(e.style.paddingRight=`${r}px`),e.style.overflow="hidden",t&&(t.style.overflow="hidden"),n}function Jn(e){document.documentElement.style.overflow=e.h,document.documentElement.style.paddingRight=e.pr,document.body&&(document.body.style.overflow=e.b)}function te(){if(!X)return;let e=X;X=null,e.ov.remove(),Ne?.(),Jn(e.savedScroll),e.prevFocus instanceof HTMLElement&&e.prevFocus.isConnected&&e.prevFocus.focus({preventScroll:!0})}function eo(){if(Kt||typeof window>"u")return;Kt=!0;let e=t=>{if(X&&(t.stopImmediatePropagation(),!(t.type!=="keydown"||t.isComposing||t.keyCode===229))){if(t.key==="Escape"){t.preventDefault();let n=document.activeElement;if(n instanceof HTMLInputElement&&X.ov.contains(n)&&n.value){n.value="",n.dispatchEvent(new Event("input",{bubbles:!0}));return}te();return}if(t.key==="Tab"){t.preventDefault();let n=[...X.card.querySelectorAll(Qn)].filter(i=>i.getClientRects().length>0);if(!n.length){X.card.focus({preventScroll:!0});return}let r=n.indexOf(document.activeElement);(r<0?t.shiftKey?n[n.length-1]:n[0]:n[(r+(t.shiftKey?-1:1)+n.length)%n.length]).focus({preventScroll:!0})}}};for(let t of["keydown","keypress","keyup"])window.addEventListener(t,e,!0);window.addEventListener("popstate",()=>{X&&te()})}function Wt(e){eo(),te();let t=a("div","x611-own x611-dm-ov"),n=a("div",`x611-own x611-dm x611-b-${e.band??"none"}${e.cls?` ${e.cls}`:""}`);n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label",e.label),n.tabIndex=-1,t.appendChild(n);let r=!1;for(let m of["click","mousedown","mouseup","pointerdown"])t.addEventListener(m,b=>{m==="mousedown"&&(r=b.target===t),m==="click"&&(b.target===t&&r&&te(),r=!1),b.stopPropagation()});let o=a("div","x611-dm-hd");o.appendChild(Pe(e.webOrigin)),o.appendChild(a("span","x611-dm-sep"));let i=a("span","x611-dm-av");if(e.avatar?.startsWith("https://pbs.twimg.com/")){let m=document.createElement("img");m.src=e.avatar,m.alt="",m.referrerPolicy="no-referrer",i.appendChild(m)}else i.textContent=e.avText.replace(/^_+/,"").charAt(0).toUpperCase()||"?";o.appendChild(i);let l=a("div","x611-dm-tt");l.appendChild(a("div","x611-dm-title",e.title)),l.appendChild(a("div","x611-dm-sub",e.sub)),o.appendChild(l);let s=a("div","x611-dm-ic"),x=null;e.refresh&&(x=a("button","x611-dm-icb","\u21BB"),x.type="button",x.title="\u5237\u65B0\uFF08\u91CD\u65B0\u67E5\u8BE2\uFF09",s.appendChild(x));let p=a("button","x611-dm-icb","\u2715");p.type="button",p.title="\u5173\u95ED\uFF08Esc\uFF09",p.addEventListener("click",te),s.appendChild(p),o.appendChild(s),n.appendChild(o);let d=a("div","x611-dm-body"),c=a("div","x611-dm-ft");return{ov:t,card:n,hd:o,ic:s,rfBtn:x,body:d,ft:c}}function Yt(e,t){let n=document.activeElement,r=Zn();X={ov:e,card:t,savedScroll:r,prevFocus:n},document.body.appendChild(e),t.focus({preventScroll:!0})}function to(e,t){let n=a("span","x611-av"),r=()=>{n.textContent="",n.classList.add("x611-av-letter"),n.textContent=e.replace(/^_+/,"").charAt(0).toUpperCase()||"?"};if(t?.startsWith("https://pbs.twimg.com/")){let o=document.createElement("img");o.alt="",o.loading="lazy",o.referrerPolicy="no-referrer",o.src=t,o.onerror=r,n.appendChild(o)}else r();return n}function Xt(e){let{followers:t,handle:n,webOrigin:r}=e,o=t.items,i=t.total,l=o.length,s=Wt({label:`@${n} \u7684 KOL \u5173\u6CE8`,band:e.band??null,avatar:e.avatarUrl??null,avText:n,title:`@${n} \u7684 KOL \u5173\u6CE8`,sub:`\u5171 ${E(i)} \u4EBA${i>l?` \xB7 \u5217\u51FA\u6392\u540D\u6700\u9AD8\u7684 ${E(l)} \u4EBA`:""}`,webOrigin:r,cls:"x611-km"}),x=a("div","x611-dm-filter x611-km-filter"),p=a("div","x611-dm-seg"),d=a("input","x611-km-q");d.type="search",d.placeholder="\u641C\u7D22 \u7528\u6237\u540D / \u540D\u5B57 / \u5934\u8854",d.spellcheck=!1,d.autocomplete="off",x.append(p,d),s.card.append(x,s.body,s.ft);let c={band:"all",q:""},m=o.map(g=>[g.handle,g.displayHandle,g.name,g.title].filter(Boolean).join(`
`).toLowerCase());function b(g){let S=document.createElement("a");S.className=`x611-km-it x611-kb-${g.band}`,S.href=`/${g.displayHandle}`,S.appendChild(to(g.handle,g.avatarUrl));let w=a("span","x611-km-mid"),u=a("span","x611-km-top");u.appendChild(a("span","x611-km-name",g.name||`@${g.displayHandle}`)),g.discovery&&u.appendChild(a("span","x611-km-disc","\u53D1\u73B0\u5E93")),w.appendChild(u);let v=a("span","x611-km-bot");v.appendChild(a("span","x611-km-h",`@${g.displayHandle}`)),g.title&&v.appendChild(a("span","x611-km-t",g.title)),w.appendChild(v),S.appendChild(w);let k=a("span","x611-km-right"),y=a("span","x611-km-bw");g.followingHeavy&&y.appendChild(Z(g.following)),g.watered&&y.appendChild(J(g.waterPct??null));let h=a("span",`x611-km-band x611-b-${g.band}`);return h.appendChild(a("b","",g.band)),g.rank!==null&&h.appendChild(document.createTextNode(`#${E(g.rank)}`)),Gt?.(h,g),y.appendChild(h),k.appendChild(y),S.appendChild(k),S.addEventListener("click",f=>{e.open(f,g.displayHandle),f.defaultPrevented&&te()}),S}function T(){let g=c.q.trim().toLowerCase().replace(/^@/,""),S=o.filter((h,f)=>!g||m[f].includes(g)),w=h=>h==="all"?g?S.length:i:g?S.filter(f=>f.band===h).length:t.byBand[h];p.textContent="";for(let h of["all",...Xn]){let f=a("button",`x611-dm-sg${c.band===h?" x611-dm-on":""}`);f.type="button",h!=="all"?f.appendChild(a("span",`x611-km-sgb x611-b-${h}`,h)):f.appendChild(document.createTextNode("\u5168\u90E8")),f.appendChild(document.createTextNode(` ${E(w(h))}`)),f.addEventListener("click",()=>{c.band=h,T()}),p.appendChild(f)}let u=c.band==="all"?S:S.filter(h=>h.band===c.band);if(Ne?.(),s.body.textContent="",s.body.scrollTop=0,u.length){let h=a("div","x611-km-grid");for(let f of u)h.appendChild(b(f));s.body.appendChild(h)}else{let h=a("div","x611-dm-state");h.appendChild(a("b","",g?"\u6CA1\u6709\u5339\u914D\u7684 KOL":"\u8FD9\u4E00\u6863\u6CA1\u6709\u5217\u51FA\u7684 KOL")),!g&&c.band!=="all"&&w(c.band)>0&&h.appendChild(a("div","",`\u53EA\u5217\u51FA\u4E86\u6392\u540D\u6700\u9AD8\u7684 ${E(l)} \u4EBA`)),s.body.appendChild(h)}s.ft.textContent="";let v=a("span","x611-dm-ft-l");(g||c.band!=="all")&&v.append(document.createTextNode("\u5339\u914D "),a("b","",String(u.length)),document.createTextNode(" \u4EBA")),i>l&&(v.firstChild&&v.appendChild(document.createTextNode(" \xB7 ")),v.appendChild(document.createTextNode(`\u603B\u5171 ${E(i)} \u4EBA\uFF0C\u8FD9\u91CC\u663E\u793A\u6392\u540D\u6700\u9AD8\u7684 ${E(l)} \u4EBA`)));let k=a("span","x611-dm-ft-r","\u6570\u636E\u6765\u81EA "),y=document.createElement("a");y.href=r,y.target="_blank",y.rel="noopener noreferrer",y.textContent="611",k.appendChild(y),s.ft.append(v,k)}s.body.addEventListener("scroll",()=>Ne?.()),d.addEventListener("input",()=>{c.q=d.value,T()}),T(),Yt(s.ov,s.card)}var jt={SOLANA:["SOL","sol","Solana"],ETH:["ETH","eth","Ethereum"],BSC:["BSC","bsc","BNB Chain"],BASE:["BASE","base","Base"],ARBITRUM:["ARB","arb","Arbitrum"]};function K(e,t=!1){if(!e)return"";let n=Date.parse(e);if(Number.isNaN(n))return"";let r=new Date(n+8*36e5).toISOString();return t?r.slice(0,16).replace("T"," "):r.slice(0,10)}function no(e){return/^0x[0-9a-fA-F]{8,}$/.test(e)?`${e.slice(0,6)}\u2026${e.slice(-4)}`:e.length>10?`${e.slice(0,4)}\u2026${e.slice(-4)}`:e}function oo(e,t){let n=t.textContent||"\u590D\u5236",r=o=>{t.textContent=o?"\u5DF2\u590D\u5236 \u2713":"\u590D\u5236\u5931\u8D25",t.classList.add("x611-dos-copied"),setTimeout(()=>{t.textContent=n,t.classList.remove("x611-dos-copied")},1200)};navigator.clipboard?.writeText(e).then(()=>r(!0),()=>r(!1))}var qt=new Map;function ge(e,t){let n=t.displayHandle||t.handle,r=[`@${n}`];t.band&&r.push(`${t.band} \u6863${t.rank!==null?` #${E(t.rank)}`:""}`);let o=Wt({label:`${e==="ca"?"CA \u5386\u53F2":"\u6539\u540D\u8BB0\u5F55"} @${n}`,band:t.band,avatar:t.avatarUrl,avText:n,title:e==="ca"?"CA \u5386\u53F2":"\u6539\u540D\u8BB0\u5F55",sub:r.join(" \xB7 "),webOrigin:t.webOrigin,refresh:!0});if(t.mini&&o.rfBtn){let u=a("button","x611-dm-icb x611-dm-sw",e==="ca"?"\u6539\u540D\u8BB0\u5F55":"CA \u5386\u53F2");u.type="button",u.addEventListener("click",()=>ge(e==="ca"?"profile":"ca",t)),o.ic.insertBefore(u,o.rfBtn)}let i=a("div","x611-dm-tiles"),l=a("div","x611-dm-filter x611-dm-cafilt");e==="ca"&&o.card.append(i,l),o.card.append(o.body,o.ft);let s="all",x=null,p=null,d=null,c=null;function m(u){o.ft.textContent="";let v=a("span","x611-dm-ft-l");u.forEach(([h,f],L)=>{L>0&&v.appendChild(document.createTextNode(" \xB7 ")),v.appendChild(document.createTextNode(h)),f&&v.appendChild(a("b","",f))});let k=a("span","x611-dm-ft-r","\u6570\u636E\u6765\u81EA "),y=document.createElement("a");y.href=t.webOrigin,y.target="_blank",y.rel="noopener noreferrer",y.textContent="611",k.appendChild(y),o.ft.append(v,k)}function b(u){let v=a("div",`x611-dm-tw${u.status==="deleted"?" x611-dm-twdel":""}`),k=u.text.replace(/\n[ \t]*\n\s*/g,`
`).trim(),y=a("div","x611-dm-tx"),h=a("span","x611-dm-txt",k);if(y.appendChild(h),v.appendChild(y),u.text.length>90||(u.text.match(/\n/g)??[]).length>=3){let $=a("button","x611-dm-exp","\u5C55\u5F00");$.type="button",$.addEventListener("click",()=>{let N=y.classList.toggle("x611-dm-open");$.textContent=N?"\u6536\u8D77":"\u5C55\u5F00",h.textContent=N?u.text:k}),v.appendChild($)}let f=a("div","x611-dm-tm"),L=K(u.created_at,!0);if(u.status==="deleted"){let $=K(u.deleted_detected_at,!0);f.textContent=`${L?`${L} \u53D1 \xB7 `:""}${$?`${$} \u53D1\u73B0\u5DF2\u5220`:"\u5DF2\u5220"}`}else f.textContent=`${L}${u.is_reply?" \xB7 \u56DE\u590D":""}`;return v.appendChild(f),v}function T(u){let v=u.deleted_verified,k=a("div","x611-dm-it"),y=jt[u.chain]??[u.chain.slice(0,4),"other",u.chain],h=v&&u.tweets.find(C=>C.status==="deleted")||u.tweets.find(C=>C.status==="alive")||u.tweets[0],f=a("div","x611-dm-l1"),L=a("span",`x611-dm-cb x611-ch-${y[1]}`,y[0]);L.title=y[2],f.appendChild(L);let $=a("b","x611-dm-sym",no(u.ca));$.title=u.ca,f.appendChild($),v&&f.appendChild(a("span","x611-dm-bdg x611-dm-bdg-del","\u5DF2\u5220")),u.own||f.appendChild(a("span","x611-dm-bdg x611-dm-bdg-q","\u5F15\u7528"));let N=a("span","x611-dm-r");if(h?.tweet_url){let C=document.createElement("a");C.className="x611-dm-lk",C.href=h.tweet_url,C.target="_blank",C.rel="noopener noreferrer",C.textContent="\u539F\u63A8 \u2197",N.appendChild(C)}f.appendChild(N),k.appendChild(f);let O=a("div","x611-dm-l3");O.appendChild(a("span","x611-dm-ca",u.ca));let P=a("button","x611-dm-cp","\u590D\u5236");return P.type="button",P.addEventListener("click",()=>oo(u.ca,P)),O.appendChild(P),k.appendChild(O),h&&k.appendChild(b(h)),k}function g(){let u=p?p.total_ca:t.kol?.caTotal??null,v=p?p.deleted_ca:t.kol?.caDeleted??null;i.textContent="";let k=(f,L,$="")=>{let N=a("div",`x611-dm-tile${$?` ${$}`:""}`);N.append(a("b","",f!==null?E(f):"\u2014"),a("span","",L)),i.appendChild(N)};if(k(u,"\u53D1\u8FC7\u7684 CA"),k(u!==null&&v!==null?Math.max(0,u-v):null,"\u8FD8\u5728","x611-dm-ok"),k(v,"\u5DF2\u5220\u63A8","x611-dm-bad"),l.textContent="",o.body.textContent="",c){let f=a("div","x611-dm-state");f.appendChild(a("b","",c)),o.body.appendChild(f),m([]);return}if(!p){let f=a("div","x611-dm-state");f.appendChild(a("b","","\u8BFB\u53D6\u4E2D\u2026")),o.body.appendChild(f),m([]);return}if(p.status==="not_archived"){let f=a("div","x611-dm-state");f.append(a("b","","\u6682\u65E0\u6863\u6848"),a("div","","\u8FD8\u6CA1\u6709\u91C7\u96C6\u8FC7\u8FD9\u4E2A\u8D26\u53F7\u7684\u63A8\u6587")),o.body.appendChild(f),m([]);return}let y=p.items;if(y.length>0){let f=Object.keys(p.by_chain).sort((C,M)=>(p.by_chain[M]??0)-(p.by_chain[C]??0)),L=y.filter(C=>!x||C.chain===x),$=(C,M)=>M==="quoted"?!C.own:C.own?M==="deleted"?C.deleted_verified:M==="alive"?!C.deleted_verified:!0:!1,N=a("div","x611-dm-seg"),O=[["all","\u5168\u90E8"],["alive","\u8FD8\u5728"],["deleted","\u5DF2\u5220"]];p.quoted.total_ca>0&&O.push(["quoted","\u5F15\u7528"]);for(let[C,M]of O){let H=L.filter(G=>$(G,C)).length,_=a("button",`x611-dm-sg${s===C?" x611-dm-on":""}`,`${M} ${E(H)}`);_.type="button",_.addEventListener("click",()=>{s=C,g()}),N.appendChild(_)}if(l.appendChild(N),f.length>0){let C=a("div","x611-dm-chips");for(let M of f){let H=jt[M]??[M.slice(0,4),"other",M],_=a("button",`x611-dm-chip${x===M?" x611-dm-on":""}`);_.type="button",_.append(a("span",`x611-dm-dot x611-ch-${H[1]}`),document.createTextNode(`${H[0]} ${E(p.by_chain[M]??0)}`)),_.addEventListener("click",()=>{x=x===M?null:M,g()}),C.appendChild(_)}l.appendChild(C)}let P=L.filter(C=>$(C,s));if(P.length){let C=a("div","x611-dm-list"),M=0,H=a("button","x611-dm-more");H.type="button";let _=()=>{for(let G of P.slice(M,M+nt))C.appendChild(T(G));M=Math.min(P.length,M+nt),M<P.length?(H.textContent=`\u518D\u663E\u793A ${Math.min(nt,P.length-M)} \u4E2A\uFF08\u5171 ${P.length}\uFF09`,C.appendChild(H)):H.remove()};H.addEventListener("click",_),o.body.appendChild(C),_(),p.items_truncated&&o.body.appendChild(a("div","x611-dm-trunc","\u4E0A\u65B9\u603B\u6570\u5305\u542B KOL \u5E93\u5386\u53F2\u7EDF\u8BA1\uFF1B\u4E0B\u65B9\u5217\u51FA 611 \u5DF2\u91C7\u96C6\u63A8\u6587\u4E2D\u7684\u5408\u7EA6\u660E\u7EC6"))}else{let C=a("div","x611-dm-state");C.appendChild(a("b","","\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684 CA")),o.body.appendChild(C)}}else if(u===0){let f=a("div","x611-dm-state");f.append(a("b","","\u5E72\u51C0 \u2713"),a("div","","\u5EFA\u6863\u4EE5\u6765\u6CA1\u53D1\u8FC7\u5408\u7EA6\u5730\u5740\uFF0C\u4E5F\u6CA1\u6709\u5220\u8FC7\u542B CA \u7684\u63A8\u6587")),o.body.appendChild(f)}else{let f=a("div","x611-dm-state");f.append(a("b","",`KOL \u5E93\u8BB0\u5F55\u53D1\u8FC7 ${E(u??0)} \u4E2A CA`),a("div","","611 \u672C\u5730\u5C1A\u672A\u91C7\u96C6\u5230\u5BF9\u5E94\u5386\u53F2\u539F\u63A8\u6B63\u6587")),o.body.appendChild(f)}let h=[];p.first_at&&h.push(["\u9996\u6B21\u53D1 CA ",K(p.first_at)]),p.last_at?h.push(["\u6700\u8FD1 ",K(p.last_at)]):p.history_since&&h.push(["\u6863\u6848\u8D77\u81EA ",K(p.history_since)]),m(h)}function S(){if(o.body.textContent="",c){let f=a("div","x611-dm-state");f.appendChild(a("b","",c)),o.body.appendChild(f),m([]);return}if(!d){let f=a("div","x611-dm-state");f.appendChild(a("b","","\u8BFB\u53D6\u4E2D\u2026")),o.body.appendChild(f),m([]);return}if(!d.found){let f=a("div","x611-dm-state");f.appendChild(a("b","","\u6682\u65E0\u8D44\u6599\u6863\u6848")),o.body.appendChild(f),m([]);return}let u=a("div","x611-dm-pr");if(d.handle_changes.length===0&&d.handles.length<=1&&!d.renamed_in_kol){let f=a("div","x611-dos-clean");f.appendChild(a("b","","\u6CA1\u6709\u6539\u8FC7\u540D \u2713"));let L=K(d.archive_since),$=d.names.length<=1&&d.bios.length<=1?"\uFF0C\u663E\u793A\u540D\u548C\u7B80\u4ECB\u4E5F\u6CA1\u53D8":"";f.appendChild(a("div","",`${L?`\u4ECE ${L} \u5EFA\u6863\u4EE5\u6765`:"\u5EFA\u6863\u4EE5\u6765"}\u4E00\u76F4\u662F @${d.current.handle}${$}`)),u.appendChild(f)}else{u.appendChild(a("div","x611-dos-sec-t",`\u7528\u8FC7\u7684 @\u7528\u6237\u540D\uFF08${d.handles.length}\uFF09`));for(let f of d.handles){let L=a("div","x611-dos-hrow");L.appendChild(a("span","x611-dos-h",`@${f.handle}`));let $=[K(f.from),K(f.to)].filter(Boolean).join(" ~ ");$&&L.appendChild(a("span","x611-dos-when",$)),f.handle.toLowerCase()===d.current.handle.toLowerCase()&&L.appendChild(a("span","x611-dos-tag","\u73B0\u5728")),u.appendChild(L)}d.renamed_in_kol&&d.handle_changes.length===0&&u.appendChild(a("div","x611-dos-meta","KOL \u5E93\u6807\u8BB0\u8BE5\u8D26\u53F7\u66FE\u6539\u8FC7 @\u7528\u6237\u540D\uFF08\u65E9\u4E8E 611 \u672C\u5730\u6D41\u5EFA\u6863\u65F6\u95F4\uFF09"))}let k=(f,L)=>{if(L.length<2)return;let $=a("details","x611-dos-fold");$.appendChild(a("summary","",`${f}\uFF08${L.length}\uFF09`));for(let N of L){let O=a("div","x611-dos-hist"),P=[K(N.from,!0),K(N.to,!0)].filter(Boolean).join(" ~ ");P&&O.appendChild(a("div","x611-dos-when",P)),O.appendChild(a("div","",N.text||"\uFF08\u7A7A\uFF09")),$.appendChild(O)}u.appendChild($)};k("\u663E\u793A\u540D\u5386\u53F2",d.names.map(f=>({text:f.name,from:f.from,to:f.to}))),k("\u7B80\u4ECB\u5386\u53F2",d.bios.map(f=>({text:f.bio,from:f.from,to:f.to})));let y=K(d.archive_since),h=K(d.last_seen_at,!0);y&&u.appendChild(a("div","x611-dos-meta",`\u6863\u6848\u4ECE ${y} \u5F00\u59CB${h?` \xB7 \u6700\u540E\u786E\u8BA4 ${h}`:""}`)),o.body.appendChild(u),m([])}async function w(u){let v=`${e}:${t.handle}`;if(!u){let y=qt.get(v);if(y&&Date.now()-y.at<10*6e4){e==="ca"?(p=y.data,g()):(d=y.data,S());return}}c=null,e==="ca"?(p=null,g()):(d=null,S()),o.rfBtn&&(o.rfBtn.disabled=!0);let k=e==="ca"?await I({type:"caHistory",handle:t.handle}):await I({type:"profileHistory",handle:t.handle});o.rfBtn&&(o.rfBtn.disabled=!1),k.ok?(qt.set(v,{at:Date.now(),data:k.data}),e==="ca"?(p=k.data,g()):(d=k.data,S())):(c=k.error==="unauthorized"?"\u8BF7\u5148\u5728\u6D4F\u89C8\u5668\u91CC\u767B\u5F55 611":"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u6863\u6848\u660E\u7EC6",e==="ca"?g():S())}o.rfBtn?.addEventListener("click",()=>void w(!0)),Yt(o.ov,o.card),w(!1)}function Qt(e){let t=e.kol;if(!t)return null;let n=a("div","x611-own x611-dos");n.addEventListener("click",c=>c.stopPropagation());let r=a("div","x611-dos-sum"),o=a("div",`x611-dos-line${t.caTotal===null?" x611-dos-muted":""}`);o.appendChild(a("span","x611-dos-ic","CA")),t.caTotal===null?o.appendChild(document.createTextNode("CA \u5386\u53F2\uFF1A\u6682\u65E0\u6863\u6848")):t.caTotal===0?o.appendChild(document.createTextNode("\u6CA1\u53D1\u8FC7 CA")):(o.appendChild(document.createTextNode(`\u53D1\u8FC7 ${E(t.caTotal)} \u4E2A CA`)),t.caDeleted!==null&&(o.appendChild(document.createTextNode("\uFF0C")),o.appendChild(a("span",t.caDeleted>0?"x611-dos-del-n":"",`\u5220\u4E86 ${E(t.caDeleted)} \u4E2A`)))),r.appendChild(o);let i=a("div",`x611-dos-line${t.renamed===null?" x611-dos-muted":""}`);i.appendChild(a("span","x611-dos-ic","\u540D"));let l=t.handleChangeCount??(t.renamed?1:t.renamed===!1?0:null),s=[l===null?"\u6539\u540D \u2014":l>0?t.handleChangeCount?`\u6539\u540D ${E(t.handleChangeCount)} \u6B21`:"\u6539\u8FC7\u540D":"\u6CA1\u6539\u8FC7\u540D"];t.renameCount&&s.push(`\u6539\u663E\u793A\u540D ${E(t.renameCount)} \u6B21`),t.bioChangeCount&&s.push(`\u6539\u7B80\u4ECB ${E(t.bioChangeCount)} \u6B21`),i.appendChild(document.createTextNode(s.join(" \xB7 "))),t.previousHandles?.length&&i.appendChild(a("span","x611-dos-prev",`\u66FE\u7528 ${t.previousHandles.slice(0,3).map(c=>`@${c}`).join("\u3001")}`)),r.appendChild(i),n.appendChild(r);let x=a("div","x611-dos-bar"),p=a("button","x611-dos-tab","CA \u5386\u53F2");p.type="button",p.addEventListener("click",c=>{c.preventDefault(),c.stopPropagation(),ge("ca",e)});let d=a("button","x611-dos-tab","\u6539\u540D\u8BB0\u5F55");return d.type="button",d.addEventListener("click",c=>{c.preventDefault(),c.stopPropagation(),ge("profile",e)}),x.append(p,d),n.appendChild(x),n}function Zt(e){let t=e.kol;if(!t)return null;let n=a("span","x611-own x611-pdos"),r=(i,l,s,x,p,d)=>{let c=a("button",`x611-pdos-col x611-pdos-click${x?" x611-pdos-muted":""}`);c.type="button";let m=a("span","x611-pdos-cap",i);m.dataset.s=l,c.appendChild(m);let b=a("span","x611-pdos-v");p(b),c.appendChild(b),c.title=`${d}
\u70B9\u51FB\u67E5\u770B\u660E\u7EC6`,c.addEventListener("click",T=>{T.preventDefault(),T.stopPropagation(),ge(s,e)}),n.appendChild(c)};r("\u5386\u53F2CA","CA","ca",t.caTotal===null,i=>{if(t.caTotal===null){i.textContent="\u2014";return}if(t.caTotal===0){i.textContent="0";return}let l=t.caDeleted??0;l>0?i.append(document.createTextNode(`${E(t.caTotal)} \xB7 `),a("span","x611-pdos-del",`\u5220${E(l)}`)):i.textContent=E(t.caTotal)},t.caTotal===null?"CA \u5386\u53F2\uFF1A\u70B9\u51FB\u68C0\u67E5\u63A8\u6587\u6863\u6848":`\u53D1\u8FC7 ${E(t.caTotal)} \u4E2A CA${t.caDeleted?`\uFF0C\u5220\u4E86 ${E(t.caDeleted)} \u4E2A`:""}`);let o=t.handleChangeCount??null;return r("\u6539\u540D","\u6539\u540D","profile",t.renamed===null&&o===null,i=>{o!==null&&o>0?i.textContent=E(o):t.renamed===!0?i.textContent="\u6709":t.renamed===!1?i.textContent="0":i.textContent="\u2014"},t.renamed?"\u6539\u8FC7 @\u7528\u6237\u540D":"\u672A\u8BB0\u5F55\u6539\u540D"),n}function Jt(e,t,n){document.dispatchEvent(new CustomEvent("x611-fb",{detail:{handle:e,patch:t,el:n}}))}function _e(e,t,n){let r=t.feedback??{inLibrary:!!t.kol,myVote:t.signal?.feedback==="useful"?"useful":t.signal?.feedback==="useless"?"not_useful":null,mySuggested:!1};if(r.inLibrary&&r.myVote!==null||!r.inLibrary&&(r.mySuggested||r.myVote!==null))return null;let o=e.replace(/^@/,"").toLowerCase(),i=a("div",`x611-own x611-fb x611-fb-${n}`);i.addEventListener("click",w=>w.stopPropagation());let l=!1,s=r.myVote,x=r.mySuggested,p="",d="",c,m=(w,u,v=0)=>{p=w,d=u,c&&clearTimeout(c),v>0&&(c=setTimeout(()=>{p="",d="",S()},v))},b=(w,u,v)=>{let k=a("button",`x611-fb-btn ${u}`,w);return k.type="button",k.addEventListener("click",y=>{y.preventDefault(),y.stopPropagation(),l||v()}),k},T=async w=>{if(s===w)return;let u=s;l=!0,s=w,m("",""),S();let v=await I({type:"kolFeedback",handle:o,vote:w});l=!1,v.ok?(t.feedback={inLibrary:r.inLibrary,myVote:w,mySuggested:x},Jt(o,{myVote:w},i),m("\u5DF2\u8BB0\u5F55 \u2713","ok"),setTimeout(()=>{i.style.setProperty("display","none","important")},1500)):(s=u,m(v.error==="unauthorized"?"\u8BF7\u5148\u767B\u5F55 611":"\u8BB0\u5F55\u5931\u8D25\uFF0C\u7A0D\u540E\u518D\u8BD5","err",5e3)),S()},g=async()=>{if(x)return;l=!0,x=!0,m("",""),S();let w=await I({type:"kolSuggest",handle:o});l=!1,w.ok?(t.feedback={inLibrary:r.inLibrary,myVote:s,mySuggested:!0},Jt(o,{mySuggested:!0},i),setTimeout(()=>{i.style.setProperty("display","none","important")},1500)):(x=!1,m(w.error==="unauthorized"?"\u8BF7\u5148\u767B\u5F55 611":"\u63D0\u4EA4\u5931\u8D25\uFF0C\u7A0D\u540E\u518D\u8BD5","err",5e3)),S()};function S(){i.textContent="",i.classList.toggle("x611-fb-busy",l),r.inLibrary?(i.appendChild(a("span","x611-fb-q","\u8FD9\u4E2A KOL \u6709\u7528\u5417\uFF1F")),i.appendChild(b("\u6709\u7528",`x611-fb-yes${s==="useful"?" x611-fb-on":""}`,()=>void T("useful"))),i.appendChild(b("\u6CA1\u7528",`x611-fb-no${s==="not_useful"?" x611-fb-on":""}`,()=>void T("not_useful"))),i.appendChild(b("\u9A97\u5B50",`x611-fb-scam${s==="scam"?" x611-fb-on":""}`,()=>void T("scam")))):x?i.appendChild(a("span","x611-fb-done","\u5DF2\u5EFA\u8BAE\u6536\u5F55 \u2713")):(i.appendChild(b("\u5EFA\u8BAE\u6536\u5F55","x611-fb-sug",()=>void g())),i.appendChild(b("\u9A97\u5B50",`x611-fb-scam${s==="scam"?" x611-fb-on":""}`,()=>void T("scam")))),p&&i.appendChild(a("span",`x611-fb-st${d?` x611-fb-st-${d}`:""}`,p))}return S(),i}var ro="http://www.w3.org/2000/svg",ao=250,io=180,en=.04,rt={sw:1.5,gap:4.5},be={scale:.125,fs:92,minBW:288,padX:46},Fe=46,lo=200,so=185,tn='-apple-system, "SF Pro Display", "Helvetica Neue", "Segoe UI", Arial, sans-serif',at=new Map,nn=()=>"http://127.0.0.1:5611";function on(e){nn=e}function le(e,t){let n=e.toLowerCase(),r=at.get(n);at.set(n,r?{...r,...t,name:t.name??r.name,avatarUrl:t.avatarUrl??r.avatarUrl}:t)}var po={S:"gold",A:"magenta",B:"purple",C:"grey"},rn={gold:{light:"#FDE38F",base:"#FBBE52",low:"#F7A52C",edge:"#B9600A",tail:"#C2700A",tailDark:"#8A4504",num:"#4A2203",numHi:"#FFF0C8",numShadow:"#1E0C00",hiOp:.75,inOp:.6},magenta:{light:"#FF6FB4",base:"#E4237A",low:"#CC1E68",edge:"#93094A",tail:"#B0165A",tailDark:"#7A0640",num:"#FFF2F8",numHi:"#FFA6D0",numShadow:"#8E0B45",hiOp:.6,inOp:.65},purple:{light:"#C9B0FF",base:"#8A5CFC",low:"#7448F5",edge:"#4A12B8",tail:"#5612C2",tailDark:"#3A0790",num:"#FBF8FF",numHi:"#C3AEFF",numShadow:"#3E129E",hiOp:.6,inOp:.65},grey:{light:"#DCDDE0",base:"#88939F",low:"#727E8B",edge:"#4B5663",tail:"#59636F",tailDark:"#3B434D",num:"#F5F6F7",numHi:"#BCC4CC",numShadow:"#36404A",hiOp:.6,inOp:.65}};function F(e,t={}){let n=document.createElementNS(ro,e);for(let[r,o]of Object.entries(t))n.setAttribute(r,String(o));return n}var he=null,ot=new Set;function co(e){(!he||!he.isConnected)&&(he=F("svg",{class:"x611-own x611-rb-defs",width:0,height:0,"aria-hidden":"true",focusable:"false"}),he.appendChild(F("defs")),ot.clear(),(document.body||document.documentElement).appendChild(he));let t=he.firstChild,n=rn[e],r=`x611-rb-${e}-`;if(!ot.has(e)){ot.add(e);let o=(s,x,p)=>{let d=F("linearGradient",{id:s,...x});for(let[c,m,b]of p)d.appendChild(F("stop",b===void 0?{offset:c,"stop-color":m}:{offset:c,"stop-color":m,"stop-opacity":b}));t.appendChild(d)},i={x1:"0",y1:"0",x2:"0",y2:"1"},l={x1:"0",y1:"0",x2:"1",y2:"0"};o(`${r}bv`,i,[[0,n.light],[.03,n.light],[.13,n.base],[.8,n.low],[.95,n.low],[1,n.edge]]),o(`${r}bh`,l,[[0,n.edge,.9],[.04,n.edge,.5],[.12,n.edge,.15],[.3,n.edge,0],[.7,n.edge,0],[.88,n.edge,.2],[.96,n.edge,.6],[1,n.edge,1]]),o(`${r}tail`,i,[[0,n.tail],[.55,n.tail],[1,n.tailDark]]),o(`${r}fold`,l,[[0,n.tailDark],[1,n.tail]]),o(`${r}gloss`,i,[[0,"#fff",.22],[1,"#fff",0]])}return r}var Re=null;function xo(e,t){try{if(Re??=document.createElement("canvas").getContext("2d"),Re){Re.font=`800 ${t}px ${tn}`;let n=Re.measureText(e).width;if(n>0)return n}}catch{}return e.length*.6*t}var Be=new Map;function fo(e,t){let n=e?po[e]:"grey",r=t===null?"\u2013":String(Math.round(t)),o=`${n}|${r}`,i=Be.get(o);if(i)return i;let l=rn[n],s=co(n),x=P=>`url(#${s}${P})`,p=Math.max(be.minBW,Math.ceil(xo(r,be.fs)+2*be.padX)),d=31,c=d+p,m=p+62,b=m/2,T=lo-Fe,g=be.scale,S=Number((m*g).toFixed(2)),w=Number((T*g).toFixed(2)),u=F("svg",{class:"x611-rb-svg","shape-rendering":"geometricPrecision",viewBox:`0 ${Fe} ${m} ${T}`,width:S,height:w,"aria-hidden":"true",focusable:"false"}),v=`M${d+9} 50 L${c-9} 50 Q${c+1} 50 ${c+.5} 60 Q${c-2} 110 ${c-10} 150 Q${c-13} 162 ${c-26} 162 L${d+26} 162 Q${d+13} 162 ${d+10} 150 Q${d+2} 110 ${d-.5} 60 Q${d-1} 50 ${d+9} 50 Z`,k=`M${d-29} 86 L${d+18} 86 L${d+18} 181 L${d-26} 181 L${d-7} 132 Z`,y=`M${d+10} 158 L${d+36} 160 Q${d+42} 161 ${d+41} 168 L${d+40} 175 Q${d+39} 181 ${d+32} 181 L${d+10} 181 Z`,h=F("g",{class:"x611-rb-hit"}),f=P=>{P.appendChild(F("path",{d:k,fill:x("tail")})),P.appendChild(F("path",{d:y,fill:x("fold")})),P.appendChild(F("path",{d:`M${d-28} 86 L${d+18} 86 L${d+18} 90 L${d-26.4} 90 Z`,fill:"#fff",opacity:"0.12"}))};f(h);let L=F("g",{transform:`translate(${m} 0) scale(-1 1)`});f(L),h.appendChild(L),u.appendChild(h),u.appendChild(F("path",{class:"x611-rb-hit",d:v,fill:x("bv")})),u.appendChild(F("path",{d:v,fill:x("bh")})),u.appendChild(F("rect",{x:d+2,y:56,width:p-4,height:22,fill:x("gloss")})),u.appendChild(F("path",{d:`M${d+14} 160.5 L${c-14} 160.5`,stroke:l.edge,"stroke-opacity":"0.55","stroke-width":2})),u.appendChild(F("path",{d:`M${d+10} 51.2 L${c-10} 51.2`,stroke:"#fff","stroke-opacity":"0.45","stroke-width":1.4,"stroke-linecap":"round"}));let $=F("text",{x:b,y:(106+.36*be.fs).toFixed(1),"text-anchor":"middle","font-size":be.fs,"font-weight":800,fill:l.num,style:`font-family:${tn.replace(/"/g,"'")};font-variant-numeric:tabular-nums`});$.textContent=r,u.appendChild($);let N=a("div","x611-own x611-rb");N.appendChild(u);let O={node:N,w:S,h:w,cy:(106-Fe)*g,bottom:(so-Fe)*g};return Be.size>400&&Be.clear(),Be.set(o,O),O}var De=new WeakMap;function mo(e){let t=De.get(e);t||(t={n:0,v:e.style.getPropertyValue("z-index"),p:e.style.getPropertyPriority("z-index")},De.set(e,t)),t.n+=1,e.style.setProperty("z-index","1")}function ve(e){e.el.remove();for(let t of e.lifted){let n=De.get(t);!n||--n.n>0||(De.delete(t),n.v?t.style.setProperty("z-index",n.v,n.p):t.style.removeProperty("z-index"))}e.lifted=[]}function uo(e,t){let n=[e,...e.querySelectorAll("div")].slice(0,8);for(let r of n){let o=getComputedStyle(r).borderTopLeftRadius||"",i=parseFloat(o);if(!i)continue;let l=o.endsWith("%")?t*i/100:i;return Math.min(l,t/2)}return t/2}function go(e,t,n){let r=e.getBoundingClientRect();if(!r.width||!r.height)return null;let o=rt.sw+rt.gap,i=Math.max(o,(t.w-r.width)/2),l=o-en*(r.height+2*o)-t.cy+t.bottom,s={l:r.left-i,t:r.top-o,r:r.right+i,b:r.bottom+Math.max(o,l)+1},x=[];for(let d=e.parentElement;d&&d!==document.body&&(x.push(d),d!==n);d=d.parentElement);let p=x.map(d=>{let c=getComputedStyle(d);if(c.overflow==="visible"&&c.overflowX==="visible"&&c.overflowY==="visible"&&c.clipPath==="none")return!1;let m=d.getBoundingClientRect();return!(m.left<=s.l&&m.top<=s.t&&m.right>=s.r&&m.bottom>=s.b)});for(let d=0;d<x.length;d+=1)if(!p.slice(d).some(Boolean)&&getComputedStyle(x[d]).position!=="static")return x[d];return null}function lt(e){let t=e.av.getBoundingClientRect();if(!t.width||!t.height)return!1;let n=e.host.getBoundingClientRect(),r=t.left-n.left-e.host.clientLeft+e.host.scrollLeft,o=t.top-n.top-e.host.clientTop+e.host.scrollTop,i=[t.width,t.height,r,o].map(g=>Math.round(g*2)/2).join("|");if(e.el.dataset.x611L===i)return!0;e.el.dataset.x611L=i;let{sw:l,gap:s}=rt,x=l+s,p=t.width+2*x,d=t.height+2*x,c=uo(e.av,t.width);Object.assign(e.el.style,{left:`${r-x}px`,top:`${o-x}px`,width:`${p}px`,height:`${d}px`}),e.s.setAttribute("width",String(p)),e.s.setAttribute("height",String(d)),e.s.setAttribute("viewBox",`0 0 ${p} ${d}`);let m=(g,S,w,u)=>{g.setAttribute("x",String(S)),g.setAttribute("y",String(S)),g.setAttribute("width",String(p-2*S)),g.setAttribute("height",String(d-2*S)),g.setAttribute("rx",String(Math.max(0,u))),g.setAttribute("ry",String(Math.max(0,u))),g.setAttribute("stroke-width",String(w))};m(e.line,l/2,l,c+x-l/2),m(e.hit,x/2,Math.max(1,x-1),c+x/2);let b=Math.round((p-e.tpl.w)/2*2)/2,T=Math.round((d-en*d-e.tpl.cy)*2)/2;return e.lab.style.setProperty("left",`${b}px`,"important"),e.lab.style.setProperty("top",`${T}px`,"important"),!0}function an(e,t,n,r,o){let i=n.band??null,l=fo(i,n.rank),s=go(e,l,o);if(!s)return null;let x=a("div",`x611-own x611-ring x611-b-${i??"none"}`),p=F("svg",{class:"x611-ring-svg","aria-hidden":"true"}),d=F("rect",{class:"x611-ring-line"}),c=F("rect",{class:"x611-ring-hit"});p.append(d,c),x.appendChild(p);let m=l.node.cloneNode(!0);m.style.setProperty("width",`${l.w}px`,"important"),m.style.setProperty("height",`${l.h}px`,"important"),x.appendChild(m),le(t,{handle:t,avatarUrl:r||null,band:i,rank:n.rank,score:n.score??null,title:n.title,identity:n.identity,following:n.following??null,followingHeavy:n.followingHeavy,watered:n.watered,waterPct:n.waterPct??null}),ne(c,t,!0),ne(m,t,!0);let b=e.closest('[data-testid="Tweet-User-Avatar"]'),T=b&&s.contains(b)?s:b||s,g=[];for(let w=s;w&&(getComputedStyle(w).zIndex!=="auto"&&(mo(w),g.push(w)),w!==T);w=w.parentElement);let S={el:x,av:e,host:s,handle:t,sig:`${t}|${n.band}|${n.rank}`,lifted:g,s:p,line:d,hit:c,lab:m,tpl:l};return s.appendChild(x),lt(S)?S:(ve(S),null)}var z=null,ie=null,Oe=null,q=null,ze=null,W=null;function ye(){q&&clearTimeout(q),q=null,ze=null,W&&clearTimeout(W),W=null,z&&z.remove(),z=null,ie=null,Oe=null}function it(){q&&clearTimeout(q),ze=null,W&&clearTimeout(W),W=setTimeout(ye,io)}function ln(e,t){let n=t.getBoundingClientRect(),r=e.offsetWidth||300,o=e.offsetHeight||220,i=document.documentElement.clientWidth||window.innerWidth,l=window.innerHeight,s=Math.min(Math.max(8,n.left+n.width/2-40),i-r-8),x=n.bottom+8;x+o>l-8&&n.top-8-o>=8&&(x=n.top-8-o),e.style.left=`${Math.max(8,s)}px`,e.style.top=`${Math.max(8,x)}px`}function ne(e,t,n=!1){let r=t.toLowerCase();e.dataset.x611H=r,e.addEventListener("mouseover",o=>{let i=o.target;if(i instanceof Element&&i.closest(".x611-hv-b")){(ie===e||q)&&it();return}W&&clearTimeout(W),!(ie===e&&z?.isConnected)&&(q&&ze===e||(q&&clearTimeout(q),ze=e,q=setTimeout(()=>{q=null,bo(e,r)},ao)))}),e.addEventListener("mouseleave",it),n&&e.addEventListener("click",o=>{o.preventDefault(),o.stopPropagation()})}function dn(e,t){let n=at.get(t),r=me(t),o=r?.kol??null,i=o?.band??n?.band??null,l=o?.rank??n?.rank??null,s=n?.displayHandle??t,x=r?.account.name??n?.name??s,p=r?.account.avatarUrl??n?.avatarUrl??null,d=o?.title??n?.title??null,c=o?.identity??n?.identity??null,m=r?.account.bio??null,b=o?.score??n?.score??null,T=o?.following??r?.account.following??n?.following??null,g=o?.followingHeavy??n?.followingHeavy??!1,S=o?.watered??n?.watered??!1,w=o?.waterPct??r?.followers.heavyPct??n?.waterPct??null,u=nn();e.textContent="",e.className=`x611-own x611-card x611-b-${i??"none"}`;let v=a("div","x611-card-bar");v.appendChild(Pe(`${u}/kol/${encodeURIComponent(t)}`)),e.appendChild(v);let k=a("div","x611-card-hd"),y=a("span",`x611-card-av x611-b-${i??"none"}`);if(p?.startsWith("https://pbs.twimg.com/")){let H=document.createElement("img");H.src=p,H.alt="",H.referrerPolicy="no-referrer",y.appendChild(H)}else y.appendChild(a("span","x611-card-av-l",(x.trim()[0]||"?").toUpperCase()));k.appendChild(y);let h=a("div","x611-card-id"),f=a("div","x611-card-name");f.appendChild(a("span","x611-card-nm",x)),i&&f.appendChild(a("span","x611-card-chip",i)),h.appendChild(f),h.appendChild(a("div","x611-card-sub",`@${s}`)),k.appendChild(h);let L=a("div","x611-card-rk");L.appendChild(a("div","x611-card-rk-n",l!==null?`#${E(l)}`:"#\u2013")),L.appendChild(a("div","x611-card-cap","\u603B\u5E93\u6392\u540D")),k.appendChild(L),e.appendChild(k),d&&e.appendChild(a("div","x611-card-title",d)),m&&e.appendChild(a("div","x611-card-bio",m));let $=a("div","x611-card-stats"),N=(H,_)=>{let G=a("div","x611-card-stat");G.append(a("div","x611-card-v",H),a("div","x611-card-cap",_)),$.appendChild(G)},P=r===void 0?"\u2026":"\u2014";if(N(b!=null?b.toFixed(1):"\u2014","\u80CC\u4E66\u5206"),N(r?E(r.followers.total):P,"\u88AB\u5E93\u5185\u5173\u6CE8"),N(r?E(r.followers.byBand.S):P,"S \u6863\u5173\u6CE8"),e.appendChild($),r){let H=r.followers.byBand,_=a("div","x611-card-by");_.appendChild(document.createTextNode("\u88AB\u5173\u6CE8\uFF1A")),["S","A","B","C"].forEach((G,_n)=>{_n>0&&_.appendChild(document.createTextNode(" \xB7 ")),_.appendChild(a("span",`x611-card-bl x611-b-${G}`,G)),_.appendChild(document.createTextNode(` ${E(H[G])}`))}),e.appendChild(_)}if(g){let H=a("div","x611-card-fl x611-card-fl-hv x611-card-bdl");H.append(Z(T),a("span","",T!==null?`\u5173\u6CE8 ${E(T)} \u4EBA\uFF08\u8F83\u591A\uFF09`:"\u5173\u6CE8\u4EBA\u6570\u8F83\u591A")),e.appendChild(H)}else T!==null&&e.appendChild(a("div","x611-card-fl",`\u5173\u6CE8 ${E(T)} \u4EBA`));if(S){let H=a("div","x611-card-fl x611-card-wt x611-card-bdl");H.append(J(w),a("span","",w!==null?`\u80CC\u4E66\u504F\u6C34\uFF1A${w.toFixed(1)}% \u6765\u81EA\u5173\u6CE8\u8FC7\u591A\u7684\u8D26\u53F7`:"\u80CC\u4E66\u504F\u6C34\uFF1A\u8BA4\u53EF\u8005\u91CC\u5173\u6CE8\u8FC7\u591A\u7684\u8D26\u53F7\u5360\u6BD4\u504F\u9AD8")),e.appendChild(H)}if(o){let H=Qt({handle:t,displayHandle:s,band:i,rank:l,avatarUrl:p,webOrigin:u,kol:o});H&&e.appendChild(H)}if(r){let H=_e(t,r,"card");H&&e.appendChild(H)}let C=a("div","x611-card-ft");C.appendChild(a("span","",c?`\u8EAB\u4EFD\uFF1A${c}`:""));let M=document.createElement("a");M.className="x611-card-src",M.href=`${u}/kol/${encodeURIComponent(t)}`,M.target="_blank",M.rel="noopener noreferrer",M.append(document.createTextNode("\u6570\u636E\u6765\u81EA "),a("b","x611-src-name","611"),a("span","x611-src-arrow","\u2197")),C.appendChild(M),e.appendChild(C)}function bo(e,t){e.isConnected&&(ye(),ie=e,Oe=t,z=a("div","x611-own x611-card"),z.addEventListener("mouseenter",()=>{W&&clearTimeout(W)}),z.addEventListener("mouseleave",it),z.addEventListener("click",n=>n.stopPropagation()),dn(z,t),document.body.appendChild(z),ln(z,e),me(t)===void 0&&ue(t))}function dt(){if(!(!z||!ie||!Oe)){if(!ie.isConnected){ye();return}dn(z,Oe),ln(z,ie)}}var sn={yes:"\u503C\u5F97\u770B",wait:"\u5F85\u89C2\u5BDF",no:"\u88AB\u6321\u4F4F"};var ho=6e4,vo=60*ho,Tr=24*vo;var pn=`.x611-leaderboard { box-sizing: border-box; width: 100%; margin: 12px 0; padding: 12px; border: 1px solid rgba(91,103,112,.25); border-radius: 8px; background: rgba(255,255,255,.98); color: #0f1419; font: 13px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; }
.x611-leader-head { display: flex; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
.x611-leader-note, .x611-leader-handle, .x611-leader-score, .x611-leader-status { color: #5b6770; font-size: 12px; }
.x611-leader-list { display: grid; gap: 7px; margin: 0; padding: 0; list-style: none; }
.x611-leader-row { display: grid; gap: 2px; padding-top: 7px; border-top: 1px solid rgba(91,103,112,.16); }
.x611-leader-row:first-child { padding-top: 0; border-top: 0; }
.x611-leader-link { display: flex; min-width: 0; justify-content: space-between; gap: 8px; color: inherit; text-decoration: none; }
.x611-leader-name, .x611-leader-handle { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.x611-leader-name { font-weight: 650; }
.x611-leader-handle { flex: 0 1 90px; text-align: right; }
.x611-leader-meta { display: flex; gap: 7px; color: var(--x611-group-color); font-size: 12px; }
.x611-leader-grade { color: #fff; }
.x611-grade-S { color: #9a5800; }
.x611-grade-A { color: #6f42c1; }
.x611-grade-B { color: #165da8; }
.x611-leader-refresh { margin-top: 8px; padding: 3px 7px; border: 1px solid rgba(91,103,112,.3); border-radius: 4px; background: transparent; color: inherit; font: inherit; cursor: pointer; }
.x611-leader-refresh:hover { background: rgba(91,103,112,.1); }
@media (prefers-color-scheme: dark) { .x611-leaderboard { border-color: rgba(231,233,234,.25); background: #16181c; color: #e7e9ea; } .x611-leader-note, .x611-leader-handle, .x611-leader-score, .x611-leader-status { color: #9aa4ae; } .x611-leader-row { border-color: rgba(231,233,234,.18); } }
`;var wo={yes:"#12833f",wait:"#9a5800"};function ko(e){let t=a("li","x611-leader-row"),n=Lt("x611-leader-link",`https://x.com/${e.account.handle}`,a("span","x611-leader-name",e.account.name||e.account.handle),a("span","x611-leader-handle",`@${e.account.handle}`)),r=a("span","x611-leader-meta",e.group?a("b","x611-leader-group",sn[e.group]):"\u672A\u5206\u7EC4",e.grade?a("b",`x611-leader-grade x611-grade-${e.grade}`,e.grade):"",a("span","x611-leader-score",`\u5173\u6CE8 ${e.attentionScore} \xB7 KOL ${e.kolTotal}`));return r.style.setProperty("--x611-group-color",wo[e.group??""]??"#5b6770"),t.append(n,r),t}function st(){let e=[...document.querySelectorAll('aside, [role="complementary"]')].filter(t=>{let n=t.getBoundingClientRect();return n.width>=250&&n.height>=200&&n.right>window.innerWidth/2});return e.sort((t,n)=>n.getBoundingClientRect().right-t.getBoundingClientRect().right),e[0]??null}function cn(e,t,n){let r=a("section","x611-leaderboard"),o=a("style","");o.textContent=pn,r.append(o),r.append(a("div","x611-leader-head",a("strong","","611 \u699C\u5355"),a("span","x611-leader-note","\u503C\u5F97\u770B / \u5F85\u89C2\u5BDF"))),t==="loading"?r.append(a("p","x611-leader-status","\u6B63\u5728\u67E5\u8BE2 611\u2026")):t==="error"?r.append(a("p","x611-leader-status","\u6682\u65F6\u62FF\u4E0D\u5230 611 \u699C\u5355")):e?.items.length?r.append(a("ol","x611-leader-list",...e.items.slice(0,6).map(ko))):r.append(a("p","x611-leader-status","\u6682\u65E0\u4FE1\u53F7"));let i=ce("x611-leader-refresh",t==="loading"?"\u67E5\u8BE2\u4E2D":"\u5237\u65B0",n);return i.disabled=t==="loading",i.setAttribute("aria-label","\u5237\u65B0 611 \u4FE1\u53F7\u699C\u5355"),r.append(i),r}var xn=`/*
 * 611 \u6D4F\u89C8\u5668\u6269\u5C55 X \u9875\u9762\u6837\u5F0F\uFF081:1 \u5BF9\u9F50\u539F\u7248 0.9.5 \u50CF\u7D20\u89C4\u683C\uFF0C\u72EC\u7ACB x611- \u547D\u540D\u7A7A\u95F4\uFF0C\u652F\u6301 dark / dim / light \u4E09\u5957\u4E3B\u9898\uFF09\u3002
 */
:root { --x611-bg: #000; }

/* \u2500\u2500 \u6863\u4F4D\u989C\u8272\u53D8\u91CF\uFF1AS \u91D1 / A \u7C89 / B \u7D2B / C \u7070 \u2500\u2500 */
.x611-b-S { --xk-c: #f59e0b; --xk-t: #fcd38d; --xk-l: #412402; --xk-a: rgba(245, 158, 11, 0.30); }
.x611-b-A { --xk-c: #db2777; --xk-t: #f9a8d4; --xk-l: #fff; --xk-a: rgba(219, 39, 119, 0.30); }
.x611-b-B { --xk-c: #8b5cf6; --xk-t: #c4b5fd; --xk-l: #fff; --xk-a: rgba(139, 92, 246, 0.30); }
.x611-b-C { --xk-c: #8b98a5; --xk-t: #cfd9de; --xk-l: #0f1419; --xk-a: rgba(139, 152, 165, 0.30); }
.x611-b-none { --xk-c: #71767b; --xk-t: #aab8c2; --xk-l: #fff; --xk-a: rgba(113, 118, 123, 0.30); }

html[data-x611-theme="light"] .x611-b-S { --xk-t: #92400e; --xk-a: rgba(245, 158, 11, 0.16); }
html[data-x611-theme="light"] .x611-b-A { --xk-t: #9d174d; --xk-a: rgba(219, 39, 119, 0.12); }
html[data-x611-theme="light"] .x611-b-B { --xk-t: #5b21b6; --xk-a: rgba(139, 92, 246, 0.13); }
html[data-x611-theme="light"] .x611-b-C { --xk-t: #3e4a55; --xk-a: rgba(139, 152, 165, 0.18); }
html[data-x611-theme="light"] .x611-b-none { --xk-t: #536471; --xk-a: rgba(113, 118, 123, 0.15); }

/* 611 \u91D1\u8272\u54C1\u724C\u5B57\u6807\uFF08\u66FF\u4EE3\u56FE\u7247 wordmark\uFF0C\u4EFB\u4F55\u5206\u8FA8\u7387\u8D85\u6E05\u4E0D\u88C2\u56FE\uFF09 */
.x611-brand-wm {
  display: inline-flex !important; align-items: center; gap: 5px;
  font: 900 16px/1 -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
  letter-spacing: 0.04em;
  background: linear-gradient(135deg, #fffbeb 0%, #fde68a 45%, #f59e0b 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
html[data-x611-theme="light"] .x611-brand-wm {
  background: linear-gradient(135deg, #d97706 0%, #b45309 60%, #78350f 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.x611-brand-dot {
  width: 16px; height: 16px; border-radius: 5px; flex: none;
  background: linear-gradient(135deg, #fde68a, #f59e0b); color: #3b1d00;
  display: inline-flex !important; align-items: center; justify-content: center;
  font: 900 10px/1 ui-monospace, Menlo, monospace;
}

/* \u2500\u2500 \u63A8\u6587\u5934\u50CF\u5916\u73AF\u4E0E\u5E95\u90E8\u6E38\u620F\u98CE 3D \u6392\u540D\u7EF6\u5E26 \u2500\u2500 */
.x611-ring {
  position: absolute; z-index: 2; box-sizing: border-box; margin: 0; padding: 0;
  pointer-events: none; overflow: visible;
}
.x611-ring-svg { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; display: block; }
.x611-ring-line { fill: none; stroke: var(--xk-c); pointer-events: none; }
.x611-ring-hit { fill: none; stroke: transparent; pointer-events: stroke; cursor: default; }
.x611-ring > .x611-rb {
  all: initial; position: absolute !important; display: block !important; left: 0; top: 0; z-index: 3 !important;
  box-sizing: content-box !important; margin: 0 !important; padding: 0 !important; border: 0 !important;
  transform: none !important; translate: none !important; float: none !important; line-height: 0 !important;
  overflow: visible !important; pointer-events: none !important; cursor: default !important;
  user-select: none !important; visibility: visible !important; opacity: 1 !important;
}
.x611-rb > .x611-rb-svg { display: block; overflow: visible; pointer-events: none; }
.x611-rb .x611-rb-hit { pointer-events: visiblePainted; cursor: default; }
.x611-rb-defs { position: absolute !important; width: 0 !important; height: 0 !important; overflow: hidden !important; pointer-events: none !important; }

/* \u2500\u2500 \u7528\u6237\u540D\u540E\u5185\u8054\u7EC4\u5408\u6807\u7B7E\uFF0816px \u9AD8\uFF09+ \u672C\u5730\u5907\u6CE8\u5C0F\u6807\u7B7E \u2500\u2500 */
.x611-tag-wrap {
  display: inline-flex; align-items: center; gap: 4px; flex: none; vertical-align: middle; margin: 0 4px; max-width: 280px;
}
.x611-tag {
  display: inline-flex; flex: none; align-self: center; align-items: stretch; box-sizing: border-box;
  max-width: 190px; height: 16px; border-radius: 4px; overflow: hidden;
  vertical-align: middle; white-space: nowrap; cursor: default; user-select: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", Helvetica, Arial, sans-serif;
}
.x611-tag-b {
  flex: none; padding: 0 5px; background: var(--xk-c); color: var(--xk-l);
  font: 800 10px/16px ui-monospace, Menlo, "SF Mono", Consolas, monospace;
}
.x611-tag-t {
  min-width: 0; max-width: 160px; padding: 0 6px; background: var(--xk-a); color: var(--xk-t);
  font-size: 11px; font-weight: 500; line-height: 16px; overflow: hidden; text-overflow: ellipsis;
}
.x611-tag.x611-k-profile { margin-left: 2px; }
.x611-tag.x611-hv { overflow: visible; max-width: 210px; }
.x611-tag.x611-hv2 { max-width: 230px; }
.x611-tag.x611-hv .x611-tag-b { border-radius: 4px 0 0 4px; }
.x611-tag.x611-hv .x611-tag-b:last-child { border-radius: 4px; }
.x611-tag.x611-hv .x611-tag-t { border-radius: 0 4px 4px 0; }

.x611-note-chip {
  display: inline-flex; align-items: center; height: 16px; max-width: 120px; padding: 0 5px;
  border-radius: 4px; border: 1px dashed rgba(245, 158, 11, 0.55); color: #fcd38d;
  font: 500 11px/14px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; box-sizing: border-box; cursor: pointer;
}
html[data-x611-theme="light"] .x611-note-chip { border-color: #d97706; color: #92400e; }

/* \u300C\u591A\u300D\u300C\u6C34\u300D\u5FBD\u7AE0\u4E0E 80ms \u6781\u901F\u63D0\u793A\u6D6E\u5C42 */
.x611-hv-b {
  display: inline-block; flex: none; box-sizing: border-box; height: 16px; min-width: 16px; padding: 0 3px; margin: 0 4px 0 0;
  border-radius: 4px; background: #9b2c33; color: #ffd9dc; text-align: center; vertical-align: middle; align-self: center;
  font: 700 11px/16px -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif; cursor: default; user-select: none;
}
html[data-x611-theme="light"] .x611-hv-b, #x611-panel.x611-light .x611-hv-b { background: #b4232c; color: #fff; }
.x611-hv-b.x611-wt-b { background: #8a5a12; color: #fde68a; cursor: default; }
html[data-x611-theme="light"] .x611-hv-b.x611-wt-b, #x611-panel.x611-light .x611-hv-b.x611-wt-b { background: #b45309; color: #fff; }

.x611-tip {
  position: fixed; top: 0; left: 0; z-index: 2147483647; display: none; max-width: 320px; box-sizing: border-box;
  padding: 4px 8px; border-radius: 6px; background: rgba(39, 44, 48, .95); color: #fff; pointer-events: none;
  font: 12px/16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif; white-space: nowrap;
}
.x611-tip.x611-tip-on { display: block; }

/* \u2500\u2500 \u4E2A\u4EBA\u4E3B\u9875\u300C\u6B63\u5728\u5173\u6CE8 / \u5173\u6CE8\u8005\u300D\u884C\u5C3E 34px \u6863\u6848\u94ED\u724C\u5C0F\u680F (.x611-pbox) \u2500\u2500 */
.x611-pbox {
  display: inline-flex !important; align-items: center; gap: 6px; flex: none; align-self: center;
  margin: 0 0 0 auto !important; padding: 0 !important; position: static !important; white-space: nowrap;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", "PingFang SC", sans-serif;
}
.x611-plate {
  display: inline-flex !important; flex-direction: row !important; align-items: center !important; flex-wrap: nowrap !important;
  box-sizing: border-box; height: 34px !important; gap: 7px !important; padding: 4px 10px 4px 4px !important;
  border-radius: 10px !important; margin: 0 !important; transform: none !important; line-height: normal !important;
  background: linear-gradient(180deg, rgba(255,255,255,.08), rgba(255,255,255,.02));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--xk-c) 45%, transparent);
  pointer-events: auto; cursor: default; white-space: nowrap; text-decoration: none !important;
}
html[data-x611-theme="light"] .x611-plate { background: linear-gradient(180deg, rgba(15,20,25,.04), rgba(15,20,25,.01)); }
.x611-plate-b {
  flex: none; width: 26px !important; height: 26px !important; border-radius: 7px !important;
  background: #000 !important; box-shadow: 0 0 0 1.5px var(--xk-c) !important; overflow: hidden; padding: 0 !important;
  display: inline-flex !important; align-items: center; justify-content: center; color: #fcd38d; font: 900 11px/26px ui-monospace, monospace;
}
.x611-plate-b > img { display: block !important; width: 100% !important; height: 100% !important; object-fit: cover; border: 0 !important; margin: 0 !important; }
.x611-plate-txt { display: flex !important; flex-direction: column !important; justify-content: center; line-height: 1.15; }
.x611-plate-cap { display: block !important; font-size: 9px !important; letter-spacing: .8px !important; line-height: 11px !important; color: var(--xk-t); opacity: .85; }
.x611-plate-line { display: block !important; font-size: 12px !important; line-height: 15px !important; color: #e7e9ea; }
html[data-x611-theme="light"] .x611-plate-line { color: #0f1419; }
.x611-plate-n { font-size: 14px !important; font-weight: 800; font-variant-numeric: tabular-nums; }

.x611-pdos {
  display: inline-flex !important; align-items: stretch; height: 34px; border-radius: 10px; overflow: hidden;
  background: linear-gradient(180deg, rgba(255,255,255,.08), rgba(255,255,255,.02)); box-shadow: inset 0 0 0 1px rgba(245, 158, 11, 0.45);
}
html[data-x611-theme="light"] .x611-pdos { background: linear-gradient(180deg, rgba(15,20,25,.04), rgba(15,20,25,.01)); box-shadow: inset 0 0 0 1px #e0b25a; }
.x611-pdos > .x611-pdos-col {
  all: unset; box-sizing: border-box; display: inline-flex !important; flex-direction: column; justify-content: center; align-items: flex-start;
  padding: 0 10px; min-width: 44px; cursor: default; user-select: none; position: relative;
}
.x611-pdos > .x611-pdos-col + .x611-pdos-col { box-shadow: inset 1px 0 0 rgba(245, 158, 11, 0.3); }
.x611-pdos > .x611-pdos-click { cursor: pointer; }
.x611-pdos > .x611-pdos-click:hover { background: rgba(245, 158, 11, 0.12); }
.x611-pdos-cap { display: block !important; font-size: 9px; line-height: 11px; letter-spacing: .5px; color: #fcd38d; opacity: .85; }
.x611-pdos-v { display: block !important; font-size: 13px; line-height: 16px; font-weight: 800; color: #e7e9ea; font-variant-numeric: tabular-nums; }
.x611-pdos-muted .x611-pdos-v { font-weight: 500; color: #8b98a5; }
.x611-pdos-del { color: #ff6b74; }
html[data-x611-theme="light"] .x611-pdos-cap { color: #9a5b04; }
html[data-x611-theme="light"] .x611-pdos-v { color: #0f1419; }
html[data-x611-theme="light"] .x611-pdos-muted .x611-pdos-v { color: #536471; }
html[data-x611-theme="light"] .x611-pdos-del { color: #e0245e; }

.x611-pbox-compact { gap: 4px; }
.x611-pbox-compact > .x611-plate { padding: 4px 8px 4px 4px !important; }
.x611-pbox-compact .x611-plate-cap { display: none !important; }
.x611-pbox-compact .x611-plate-line { font-size: 0 !important; }
.x611-pbox-compact .x611-plate-n { font-size: 14px !important; }
.x611-pbox-compact .x611-pdos > .x611-pdos-col { flex-direction: row !important; align-items: center; gap: 4px; padding: 0 7px; min-width: 0; }
.x611-pbox-compact .x611-pdos-cap { font-size: 0; letter-spacing: 0; }
.x611-pbox-compact .x611-pdos-cap::before { content: attr(data-s); font-size: 10px; }
.x611-pbox-compact .x611-pdos-v { font-size: 12px; }
.x611-pbox > .x611-pbox-mini { display: none !important; }
.x611-pbox-mini-on > :not(.x611-pbox-mini) { display: none !important; }
.x611-pbox.x611-pbox-mini-on > .x611-pbox-mini {
  all: unset; box-sizing: border-box; display: inline-flex !important; align-items: center; height: 28px; padding: 0 10px; border-radius: 10px;
  font-size: 12px; font-weight: 700; color: #fcd38d; cursor: pointer; box-shadow: inset 0 0 0 1px rgba(245, 158, 11, 0.45);
  background: linear-gradient(180deg, rgba(255,255,255,.08), rgba(255,255,255,.02));
}
html[data-x611-theme="light"] .x611-pbox.x611-pbox-mini-on > .x611-pbox-mini { color: #9a5b04; box-shadow: inset 0 0 0 1px #e0b25a; background: none; }

/* \u2500\u2500 \u4E2A\u4EBA\u4E3B\u9875\u300CKOL\u5173\u6CE8\u300D\u4E3B\u9762\u677F (#x611-panel) \u2500\u2500 */
#x611-panel.x611 {
  --xkol-fg: #0f1419;
  --xkol-muted: #536471;
  --xkol-line: #eff3f4;
  --xkol-btn: #cfd9de;
  --xkol-hover: rgba(15, 20, 25, 0.06);
  --xkol-grad: linear-gradient(90deg, #8b5cf6, #d946ef 55%, #ec4899);
  display: block !important;
  margin: 10px 0 4px !important;
  padding: 9px 0 10px !important;
  border-top: 1px solid var(--xkol-line) !important;
  border-bottom: 1px solid var(--xkol-line) !important;
  color: var(--xkol-fg) !important;
  font: 400 13px/18px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", Helvetica, Arial, sans-serif !important;
  box-sizing: border-box !important;
  width: 100% !important;
}
#x611-panel.x611-dark {
  --xkol-fg: #e7e9ea;
  --xkol-muted: #71767b;
  --xkol-line: #2f3336;
  --xkol-btn: #536471;
  --xkol-hover: rgba(231, 233, 234, 0.08);
}
#x611-panel * { box-sizing: border-box; }
#x611-panel .x611-head { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 8px !important; min-height: 28px !important; }
#x611-panel .x611-left { display: flex !important; align-items: center !important; gap: 10px !important; flex-wrap: wrap !important; min-width: 0; }
#x611-panel button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
#x611-panel .x611-title { display: inline-flex !important; align-items: center !important; gap: 2px; font-size: 14px !important; line-height: 20px !important; color: var(--xkol-fg); white-space: nowrap; }
#x611-panel .x611-title:disabled { cursor: default; }
#x611-panel .x611-count { font-weight: 700; margin-right: 2px; }
#x611-panel .x611-zero { color: var(--xkol-muted); }
#x611-panel .x611-zero .x611-count { font-weight: 400; }
#x611-panel .x611-caret { display: inline-block; margin-left: 4px; font-size: 12px; line-height: 1; transform: translateY(2px); transition: transform .15s; }
#x611-panel .x611-caret-down { transform: rotate(180deg) translateY(1px); }
#x611-panel .x611-muted { font-size: 12.5px !important; color: var(--xkol-muted); }
#x611-panel .x611-link { font-size: 12.5px !important; color: #1d9bf0; text-decoration: none; }
#x611-panel .x611-link:hover { text-decoration: underline; }
#x611-panel .x611-bands { white-space: nowrap; }
#x611-panel .x611-band { margin-left: 7px !important; font-size: 12.5px !important; color: var(--xkol-fg); }
#x611-panel .x611-band:first-child { margin-left: 0 !important; }
#x611-panel .x611-band b { font-weight: 700; }
#x611-panel .x611-band-S b { color: #f59e0b; }
#x611-panel .x611-band-A b { color: #db2777; }
#x611-panel .x611-band-B b { color: #7c3aed; }
#x611-panel .x611-band-C b { color: var(--xkol-muted); }
#x611-panel .x611-hv-sum { margin-left: 6px !important; }

/* \u9762\u677F\u53F3\u4E0A\u89D2 24px \u91D1\u8272\u8DDF\u8E2A\u6309\u94AE */
#x611-panel .x611-track-w { display: inline-flex !important; align-items: center; gap: 6px; flex: none; margin-left: auto; }
#x611-panel .x611-track {
  height: 24px !important; padding: 0 10px !important; border-radius: 999px !important; font-size: 12px !important; line-height: 22px !important; font-weight: 700; cursor: pointer; white-space: nowrap;
  border: 1px solid rgba(245, 158, 11, .55); background: rgba(245, 158, 11, .12); color: #f59e0b;
}
#x611-panel .x611-track:hover:not(:disabled) { background: rgba(245, 158, 11, .22); }
#x611-panel .x611-track.x611-track-on { border-color: #536471; background: transparent; color: inherit; font-weight: 600; opacity: .85; }
#x611-panel .x611-track:disabled { opacity: .45; cursor: default; }
#x611-panel .x611-track-msg { font-size: 12px; color: #00ba7c; max-width: 220px; }
#x611-panel .x611-track-msg.x611-track-err { color: #f4212e; }

/* \u80CC\u4E66\u504F\u6C34\u63D0\u793A\u6761\u4E0E\u5B9E\u65F6\u540C\u6B65\u6761 */
#x611-panel .x611-water {
  display: inline-flex !important; align-items: center; gap: 6px; flex-wrap: wrap; max-width: 100%; margin-top: 6px; padding: 3px 8px;
  border-radius: 8px; font-size: 12px; line-height: 17px; color: #fbbf24; background: rgba(245, 158, 11, .10); border: 1px solid rgba(245, 158, 11, .35);
}
#x611-panel .x611-water-i {
  flex: none; display: inline-flex; align-items: center; justify-content: center; width: 15px; height: 15px; border-radius: 50%;
  background: #f59e0b; color: #1a1205; font-size: 10px; font-weight: 900; line-height: 15px;
}
#x611-panel.x611-light .x611-water { color: #b45309; background: #fef3c7; border-color: #fcd34d; }
#x611-panel.x611-light .x611-water-i { background: #d97706; color: #fff; }
#x611-panel .x611-sync-hint { margin-top: 4px; font-size: 11.5px; line-height: 16px; color: #1d9bf0; }

/* \u7B2C\u4E8C\u884C 22px \u7D27\u51D1\u5DE5\u5177\u680F\uFF08\u67E5\u770B\u66F4\u591A + \u53CD\u9988\u4E09\u952E + \u5199\u5907\u6CE8\uFF09 */
#x611-panel .x611-bar { display: flex !important; align-items: center !important; justify-content: space-between; min-height: 0 !important; margin-top: 5px !important; gap: 6px !important; flex-wrap: wrap; }
#x611-panel .x611-bar-left { display: flex !important; align-items: center !important; gap: 6px !important; flex-wrap: wrap; min-width: 0; }
#x611-panel .x611-more {
  display: inline-flex !important; align-items: center !important; height: 22px !important; padding: 0 9px !important; border-radius: 999px !important;
  border: 1px solid var(--xkol-btn) !important; font-size: 11.5px !important; line-height: 20px !important; font-weight: 700; color: var(--xkol-fg); white-space: nowrap;
}
#x611-panel .x611-more:hover { background: var(--xkol-hover); }

/* \u5173\u6CE8\u8005\u80F6\u56CA\u6D41\uFF08\u4E25\u683C\u9501\u5B9A max-height 112px \u7EA6 4.5 \u884C\uFF0C20px \u5706\u5934\u50CF + \u6863\u4F4D\u6E10\u53D8\u63CF\u8FB9\u7D27\u51D1\u80F6\u56CA\uFF0C\u5BF9\u9F50 GemEye \u9AD8\u5EA6\uFF09 */
#x611-panel .x611-body {
  display: flex !important; flex-direction: row !important; flex-wrap: wrap !important; align-content: flex-start !important;
  gap: 5px 7px !important; margin-top: 7px !important; max-height: 112px !important; overflow-y: auto !important; overflow-x: hidden !important;
  overscroll-behavior: contain; padding-right: 4px; scrollbar-width: thin; scrollbar-color: var(--xkol-line) transparent;
}
#x611-panel .x611-body::-webkit-scrollbar { width: 5px; }
#x611-panel .x611-body::-webkit-scrollbar-thumb { background: var(--xkol-line); border-radius: 3px; }
#x611-panel .x611-chip {
  display: inline-flex !important; flex-direction: row !important; align-items: center !important; gap: 4px !important; max-width: 100%;
  text-decoration: none !important; color: var(--xkol-fg) !important; border-radius: 999px; line-height: 18px !important;
}
#x611-panel .x611-chip:hover .x611-pill {
  background: linear-gradient(var(--xkol-hover), var(--xkol-hover)) padding-box, linear-gradient(var(--x611-bg, #000), var(--x611-bg, #000)) padding-box, var(--xkol-grad) border-box;
}
#x611-panel .x611-av {
  flex: none !important; width: 19px !important; height: 19px !important; border-radius: 50% !important; overflow: hidden !important;
  display: inline-flex !important; align-items: center; justify-content: center; background: var(--xkol-line);
}
#x611-panel .x611-av img { width: 100% !important; height: 100% !important; object-fit: cover; display: block; }
#x611-panel .x611-av-letter { background: linear-gradient(135deg, #7c3aed, #db2777); color: #fff; font-size: 10px !important; font-weight: 700; }
#x611-panel .x611-pill {
  display: inline-block !important; max-width: 225px !important; height: 20px !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important;
  padding: 0 8px !important; border-radius: 999px !important; font-size: 11.5px !important; line-height: 18px !important; border: 1px solid transparent;
  background: linear-gradient(var(--x611-bg, #000), var(--x611-bg, #000)) padding-box, var(--xkol-grad) border-box;
}
#x611-panel .x611-pill.x611-disc { font-weight: 600; }
#x611-panel .x611-pill .x611-hv-b { height: 14px; min-width: 14px; padding: 0 2px; font-size: 10px; line-height: 14px; margin: -2px 4px 0 -4px; }
#x611-panel .x611-pill.x611-pb-S { --xkol-grad: linear-gradient(90deg, #fde68a, #f59e0b 50%, #b45309); border-width: 1.5px; line-height: 17px; box-shadow: 0 0 6px rgba(245, 158, 11, 0.28); }
#x611-panel .x611-pill.x611-pb-A { --xkol-grad: linear-gradient(90deg, #db2777, #f472b6); }
#x611-panel .x611-pill.x611-pb-B { --xkol-grad: linear-gradient(90deg, #8b5cf6, #a78bfa); }
#x611-panel .x611-pill.x611-pb-C { --xkol-grad: linear-gradient(#8b98a5, #8b98a5); }
#x611-panel .x611-pill.x611-pb-none { --xkol-grad: linear-gradient(#536471, #536471); }
#x611-panel.x611-light .x611-pill.x611-pb-S { --xkol-grad: linear-gradient(90deg, #f59e0b, #d97706 50%, #92400e); box-shadow: 0 0 5px rgba(217, 119, 6, 0.22); }
#x611-panel.x611-light .x611-pill.x611-pb-A { --xkol-grad: linear-gradient(90deg, #be185d, #db2777); }
#x611-panel.x611-light .x611-pill.x611-pb-B { --xkol-grad: linear-gradient(90deg, #6d28d9, #8b5cf6); }
#x611-panel.x611-light .x611-pill.x611-pb-C { --xkol-grad: linear-gradient(#8b98a5, #8b98a5); }
#x611-panel.x611-light .x611-pill.x611-pb-none { --xkol-grad: linear-gradient(#aab8c2, #aab8c2); }

/* \u2500\u2500 \u4E09\u6001\u53CD\u9988\u7EC4\u4EF6\uFF08\u6709\u7528 / \u6CA1\u7528 / \u9A97\u5B50 / \u5EFA\u8BAE\u6536\u5F55\uFF0C\u9762\u677F\u4E0E\u60AC\u505C\u5361\u5171\u7528\uFF09 \u2500\u2500 */
.x611-fb {
  --fb-fg: #0f1419; --fb-muted: #536471; --fb-line: #cfd9de; --fb-hover: rgba(15, 20, 25, 0.06);
  display: inline-flex !important; align-items: center; flex-wrap: wrap; gap: 6px;
  color: var(--fb-muted); font: 400 13px/18px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", sans-serif; text-align: left;
}
#x611-panel.x611-dark .x611-fb,
html[data-x611-theme="dark"] .x611-card .x611-fb,
html[data-x611-theme="dim"] .x611-card .x611-fb {
  --fb-fg: #e7e9ea; --fb-muted: #8b98a5; --fb-line: #536471; --fb-hover: rgba(231, 233, 234, 0.08);
}
:is(#x611-panel, .x611-card) .x611-fb .x611-fb-btn {
  all: unset; box-sizing: border-box; display: inline-flex; align-items: center; height: 24px; padding: 0 12px;
  border: 1px solid var(--fb-line); border-radius: 999px; color: var(--fb-fg);
  font: 600 12px/22px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
  cursor: pointer; user-select: none; white-space: nowrap;
}
:is(#x611-panel, .x611-card) .x611-fb .x611-fb-btn:hover { background: var(--fb-hover); }
:is(#x611-panel, .x611-card) .x611-fb .x611-fb-yes.x611-fb-on { background: #00ba7c; border-color: #00ba7c; color: #fff; }
:is(#x611-panel, .x611-card) .x611-fb .x611-fb-no.x611-fb-on { background: #f4212e; border-color: #f4212e; color: #fff; }
:is(#x611-panel, .x611-card) .x611-fb .x611-fb-scam { border-color: #a855f7; color: #c084fc; }
:is(#x611-panel, .x611-card) .x611-fb .x611-fb-scam.x611-fb-on { background: #7e22ce; border-color: #7e22ce; color: #fff; }
:is(#x611-panel, .x611-card) .x611-fb .x611-fb-sug { background: #1d9bf0; border-color: #1d9bf0; color: #fff; }
:is(#x611-panel, .x611-card) .x611-fb .x611-fb-sug:hover { background: #1a8cd8; }
:is(#x611-panel, .x611-card) .x611-fb.x611-fb-busy .x611-fb-btn { cursor: progress; opacity: 0.75; }
.x611-fb .x611-fb-done { color: #00ba7c; font-weight: 600; font-size: 12px; }
.x611-fb .x611-fb-st { font-size: 12px; color: var(--fb-muted); }
.x611-fb .x611-fb-st-ok { color: #00ba7c; }
.x611-fb .x611-fb-st-warn { color: #d97706; }
.x611-fb .x611-fb-st-err { color: #f4212e; }

#x611-panel .x611-bar .x611-fb {
  height: 22px; padding: 0 6px; gap: 4px; border-radius: 6px; margin: 0;
  border: 1px solid rgba(29, 155, 240, 0.45); background: rgba(29, 155, 240, 0.08);
}
#x611-panel .x611-bar .x611-fb .x611-fb-q { color: var(--fb-fg); font-size: 12px; font-weight: 700; line-height: 20px; margin-right: 2px; }
#x611-panel .x611-bar .x611-fb .x611-fb-btn { height: 18px; padding: 0 8px; font-size: 11px; line-height: 16px; }
#x611-panel .x611-fb .x611-fb-yes:not(.x611-fb-on) { border-color: #00ba7c; color: #00ba7c; background: rgba(0, 186, 124, 0.15); }
#x611-panel .x611-fb .x611-fb-no:not(.x611-fb-on) { border-color: #f4212e; color: #f4212e; background: rgba(244, 33, 46, 0.13); }
#x611-panel .x611-fb .x611-fb-scam:not(.x611-fb-on) { background: rgba(168, 85, 247, 0.14); }

.x611-card .x611-fb { margin-top: 10px; padding-top: 8px; border-top: 1px solid rgba(127, 127, 127, 0.25); flex-wrap: nowrap !important; gap: 6px !important; white-space: nowrap; display: flex !important; }
.x611-card .x611-fb .x611-fb-q { font-size: 12px; margin-right: 2px; }
.x611-card .x611-fb .x611-fb-btn { height: 24px; padding: 0 10px; font-size: 12px; line-height: 22px; flex: none; }

/* \u2500\u2500 300px \u56FA\u5B9A\u5B9A\u4F4D\u60AC\u505C\u8D44\u6599\u5361\u7247 (.x611-card) \u2500\u2500 */
.x611-card {
  position: fixed; z-index: 2147483640; box-sizing: border-box;
  width: min(300px, calc(100vw - 16px)); max-height: calc(100vh - 16px); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin;
  padding: 14px 16px 12px; border: 1px solid #2f3336; border-radius: 14px;
  background: var(--x611-bg, #000); color: #e7e9ea;
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.2), 0 0 3px 1px rgba(255, 255, 255, 0.15);
  font: 400 13px/18px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", Helvetica, Arial, sans-serif;
  text-align: left; cursor: default;
}
html[data-x611-theme="dim"] .x611-card { border-color: #38444d; }
html[data-x611-theme="light"] .x611-card {
  border-color: #cfd9de; color: #0f1419;
  box-shadow: 0 0 15px rgba(101, 119, 134, 0.2), 0 0 3px 1px rgba(101, 119, 134, 0.15);
}
.x611-card * { box-sizing: border-box; }
.x611-card :where(div) { display: block; position: static; min-width: 0; flex-direction: row; }
.x611-card :where(span) { display: inline; }
.x611-card .x611-card-bar {
  display: flex !important; align-items: center; justify-content: center;
  margin: -14px -16px 12px; padding: 8px 14px; text-decoration: none !important;
  border-bottom: 1px solid rgba(139, 152, 165, 0.4);
  background: linear-gradient(90deg, #15181c, #262a30, #15181c);
}
.x611-card.x611-b-S .x611-card-bar { background: linear-gradient(90deg, #1a1306, #3a2a0c, #1a1306); border-bottom-color: rgba(245, 158, 11, 0.4); }
.x611-card.x611-b-A .x611-card-bar { background: linear-gradient(90deg, #1a0610, #3a0f22, #1a0610); border-bottom-color: rgba(219, 39, 119, 0.4); }
.x611-card.x611-b-B .x611-card-bar { background: linear-gradient(90deg, #100a1f, #241a3d, #100a1f); border-bottom-color: rgba(139, 92, 246, 0.4); }
html[data-x611-theme="light"] .x611-card .x611-card-bar { background: linear-gradient(90deg, #f7f9fa, #e7ecf0, #f7f9fa); border-bottom-color: #e1e8ed; }
html[data-x611-theme="light"] .x611-card.x611-b-S .x611-card-bar { background: linear-gradient(90deg, #fffaf0, #fde9bf, #fffaf0); border-bottom-color: #f2d48f; }
html[data-x611-theme="light"] .x611-card.x611-b-A .x611-card-bar { background: linear-gradient(90deg, #fff5f9, #fbd3e5, #fff5f9); border-bottom-color: #f3b4cf; }
html[data-x611-theme="light"] .x611-card.x611-b-B .x611-card-bar { background: linear-gradient(90deg, #f8f5ff, #e2d8fe, #f8f5ff); border-bottom-color: #cdbdfb; }

.x611-card-hd { display: flex !important; align-items: center; gap: 10px; }
.x611-card-av {
  position: relative; flex: none; width: 44px; height: 44px; padding: 4px;
  border: 1.5px solid var(--xk-c); border-radius: 50%; display: inline-block !important;
}
.x611-card-av img, .x611-card-av-l {
  display: block !important; width: 33px; height: 33px; border-radius: 50%; object-fit: cover; margin: -1px;
}
.x611-card-av-l { background: #333639; color: #e7e9ea; font: 700 15px/33px ui-monospace, Menlo, monospace; text-align: center; }
html[data-x611-theme="light"] .x611-card-av-l { background: #eff3f4; color: #0f1419; }
.x611-card-id { min-width: 0; flex: 1; }
.x611-card-name { display: flex !important; align-items: center; gap: 6px; min-width: 0; }
.x611-card-nm { font-weight: 700; font-size: 15px; line-height: 20px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.x611-card-chip {
  flex: none; padding: 0 5px; border-radius: 4px; background: var(--xk-c); color: var(--xk-l);
  font: 800 10px/16px ui-monospace, Menlo, monospace;
}
.x611-card-sub { color: #71767b; font-size: 13px; line-height: 18px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
html[data-x611-theme="light"] .x611-card-sub { color: #536471; }
.x611-card-rk { flex: none; text-align: right; }
.x611-card-rk-n { color: var(--xk-c); font: 800 22px/26px ui-monospace, Menlo, "SF Mono", monospace; font-variant-numeric: tabular-nums; }
.x611-card-cap { color: #71767b; font-size: 11px; line-height: 14px; }
html[data-x611-theme="light"] .x611-card-cap { color: #536471; }
.x611-card-title { margin-top: 10px; color: var(--xk-t); font-weight: 600; font-size: 14px; line-height: 19px; }
.x611-card-bio {
  margin-top: 4px; font-size: 13px; line-height: 18px;
  display: -webkit-box !important; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; word-break: break-word;
}
.x611-card-stats {
  display: grid !important; grid-template-columns: repeat(3, 1fr); margin-top: 12px; padding: 10px 0;
  border-top: 1px solid #2f3336; border-bottom: 1px solid #2f3336; text-align: center;
}
html[data-x611-theme="dim"] .x611-card-stats { border-color: #38444d; }
html[data-x611-theme="light"] .x611-card-stats { border-color: #eff3f4; }
.x611-card-stat + .x611-card-stat { border-left: 1px solid #2f3336; }
html[data-x611-theme="dim"] .x611-card-stat + .x611-card-stat { border-color: #38444d; }
html[data-x611-theme="light"] .x611-card-stat + .x611-card-stat { border-color: #eff3f4; }
.x611-card-v { font: 700 16px/20px ui-monospace, Menlo, "SF Mono", monospace; font-variant-numeric: tabular-nums; }
.x611-card-by { margin-top: 10px; font-size: 13px; line-height: 18px; font-variant-numeric: tabular-nums; }
.x611-card-bl { color: var(--xk-c); font: 800 12px/18px ui-monospace, Menlo, monospace; }
.x611-card-fl { margin-top: 6px; font-size: 12px; line-height: 16px; color: #71767b; font-variant-numeric: tabular-nums; }
html[data-x611-theme="light"] .x611-card-fl { color: #536471; }
.x611-card-fl.x611-card-bdl { display: flex !important; align-items: flex-start; gap: 6px; }
.x611-card-fl.x611-card-bdl .x611-hv-b { flex: none; margin: 0; }
.x611-card-fl.x611-card-fl-hv { color: #e0707a; font-weight: 600; }
html[data-x611-theme="light"] .x611-card-fl.x611-card-fl-hv { color: #b4232c; }
.x611-card-fl.x611-card-wt { color: #fbbf24; font-weight: 600; }
html[data-x611-theme="light"] .x611-card-fl.x611-card-wt { color: #b45309; }
.x611-card-ft { display: flex !important; justify-content: space-between; gap: 8px; margin-top: 8px; font-size: 12px; line-height: 16px; color: #71767b; }
html[data-x611-theme="light"] .x611-card-ft { color: #536471; }
.x611-card a.x611-card-src { display: inline-flex !important; align-items: center; gap: 4px; color: #8b98a5; text-decoration: none !important; }
.x611-card a.x611-card-src .x611-src-name { color: #e7e9ea; font-weight: 700; margin-left: 2px; }
html[data-x611-theme="light"] .x611-card a.x611-card-src { color: #536471; }
html[data-x611-theme="light"] .x611-card a.x611-card-src .x611-src-name { color: #0f1419; }
.x611-card a.x611-card-src .x611-src-arrow { color: #1d9bf0; font-weight: 700; }
.x611-card a.x611-card-src:hover .x611-src-name { text-decoration: underline; }

/* \u60AC\u505C\u5361\u5185\u6863\u6848\u6458\u8981\u4E0E\u5165\u53E3 */
.x611-dos, .x611-dm {
  --xd-fg: #e7e9ea; --xd-muted: #8b98a5; --xd-line: rgba(139, 152, 165, 0.28); --xd-soft: rgba(255, 255, 255, 0.05);
  --xd-gold: #fcd38d; --xd-gold-bd: rgba(245, 158, 11, 0.55); --xd-gold-bg: linear-gradient(90deg, #2a1f08, #3d2c0b);
  --xd-red: #ff6b74; --xd-link: #1d9bf0;
}
html[data-x611-theme="light"] .x611-dos, html[data-x611-theme="light"] .x611-dm {
  --xd-fg: #0f1419; --xd-muted: #536471; --xd-line: #e1e8ed; --xd-soft: rgba(15, 20, 25, 0.035);
  --xd-gold: #7c4a03; --xd-gold-bd: #e0b25a; --xd-gold-bg: linear-gradient(90deg, #fff8e8, #fdeec8); --xd-red: #e0245e;
}
.x611-card .x611-dos { margin-top: 10px; padding-top: 8px; border-top: 1px solid var(--xd-line); color: var(--xd-fg); font-size: 12px; line-height: 17px; }
.x611-dos .x611-dos-sum { display: flex !important; flex-direction: column; gap: 3px; }
.x611-dos-line { display: block !important; font-variant-numeric: tabular-nums; word-break: break-word; }
.x611-dos-ic {
  display: inline-block !important; min-width: 22px; margin-right: 6px; padding: 0 4px; border-radius: 4px; text-align: center;
  background: var(--xd-gold-bg); border: 1px solid var(--xd-gold-bd); color: var(--xd-gold);
  font: 700 10px/14px ui-monospace, Menlo, monospace; vertical-align: 1px;
}
.x611-dos-del-n { color: var(--xd-red); font-weight: 700; }
.x611-dos-prev { margin-left: 6px; font-size: 11px; color: var(--xd-muted); }
.x611-dos-muted { color: var(--xd-muted); }
.x611-dos-bar { display: flex !important; gap: 6px; margin-top: 6px; }
.x611-dos .x611-dos-tab {
  all: unset; box-sizing: border-box; display: inline-flex; align-items: center; cursor: pointer; user-select: none; white-space: nowrap;
  height: 20px; padding: 0 9px; border-radius: 999px; border: 1px solid var(--xd-gold-bd); color: var(--xd-gold);
  font: 600 11px/18px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif;
}
.x611-dos .x611-dos-tab:hover { background: var(--xd-soft); }

/* \u2500\u2500 \u7EDF\u4E00\u5C45\u4E2D\u6A21\u6001\u5F39\u7A97\u58F3 (.x611-dm\uFF1A560px CA\u5386\u53F2 / \u6539\u540D\u8BB0\u5F55\uFF0C640px KOL\u5173\u6CE8\u53CC\u5217\u7F51\u683C) \u2500\u2500 */
.x611-dm-ov {
  position: fixed !important; inset: 0; z-index: 2147483600; display: flex !important; align-items: center; justify-content: center;
  background: rgba(0, 0, 0, 0.55); padding: 16px; box-sizing: border-box; overscroll-behavior: contain;
}
.x611-dm {
  --dm-bg: #0b0c0e; --dm-tile: #15171a; --dm-tile-bd: #23262b; --dm-line: #1d2024; --dm-bd: #2f3336; --dm-seg: #15171a; --dm-seg-on: #2a2d33;
  --dm-fg: #e7e9ea; --dm-fg2: #cfd9de; --dm-muted: #8b98a5; --dm-faint: #71767b; --dm-ic: rgba(255, 255, 255, 0.06);
  --dm-ok: #00ba7c; --dm-bad: #f4212e; --dm-link: #1d9bf0; --dm-gold: #fcd38d;
  --dm-hd: linear-gradient(90deg, #15181c, #262a30, #15181c); --dm-hd-bd: rgba(139, 152, 165, 0.4);
  position: relative; box-sizing: border-box; display: flex !important; flex-direction: column;
  width: 560px; max-width: 92vw; max-height: 80vh; overflow: hidden; outline: none;
  background: var(--dm-bg); color: var(--dm-fg); border: 1px solid var(--dm-bd); border-radius: 18px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
  font: 400 14px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif;
  text-align: left; cursor: default;
}
.x611-dm * { box-sizing: border-box; }
.x611-dm button { font: inherit; color: inherit; background: none; border: 0; margin: 0; padding: 0; cursor: pointer; }
.x611-dm a { text-decoration: none !important; }
.x611-dm.x611-b-S { --dm-hd: linear-gradient(90deg, #1a1306, #3a2a0c, #1a1306); --dm-hd-bd: rgba(245, 158, 11, 0.4); }
.x611-dm.x611-b-A { --dm-hd: linear-gradient(90deg, #1a0610, #3a0f22, #1a0610); --dm-hd-bd: rgba(219, 39, 119, 0.4); }
.x611-dm.x611-b-B { --dm-hd: linear-gradient(90deg, #100a1f, #241a3d, #100a1f); --dm-hd-bd: rgba(139, 92, 246, 0.4); }
html[data-x611-theme="dim"] .x611-dm {
  --dm-bg: #15202b; --dm-tile: #1c2732; --dm-tile-bd: #2c3a47; --dm-line: #253341; --dm-bd: #38444d; --dm-seg: #1c2732; --dm-seg-on: #2f3d4b;
}
html[data-x611-theme="light"] .x611-dm {
  --dm-bg: #fff; --dm-tile: #f7f9f9; --dm-tile-bd: #eff3f4; --dm-line: #eff3f4; --dm-bd: #cfd9de; --dm-seg: #eff3f4; --dm-seg-on: #fff;
  --dm-fg: #0f1419; --dm-fg2: #0f1419; --dm-muted: #536471; --dm-faint: #536471; --dm-ic: rgba(15, 20, 25, 0.06);
  --dm-ok: #00a36c; --dm-bad: #e0245e; --dm-gold: #9a5b04;
  --dm-hd: linear-gradient(90deg, #f7f9fa, #e7ecf0, #f7f9fa); --dm-hd-bd: #e1e8ed;
  box-shadow: 0 20px 60px rgba(15, 20, 25, 0.3);
}
html[data-x611-theme="light"] .x611-dm.x611-b-S { --dm-hd: linear-gradient(90deg, #fffaf0, #fdeec8, #fffaf0); --dm-hd-bd: #f0d49a; }
html[data-x611-theme="light"] .x611-dm.x611-b-A { --dm-hd: linear-gradient(90deg, #fff5f9, #fbdbe9, #fff5f9); --dm-hd-bd: #f3bdd4; }
html[data-x611-theme="light"] .x611-dm.x611-b-B { --dm-hd: linear-gradient(90deg, #f8f5ff, #e6dcfd, #f8f5ff); --dm-hd-bd: #cfc0f7; }

.x611-dm .x611-dm-hd { display: flex !important; align-items: center; gap: 10px; padding: 12px 16px; flex: none; background: var(--dm-hd); border-bottom: 1px solid var(--dm-hd-bd); }
.x611-dm .x611-dm-sep { flex: none; width: 1px; height: 18px; background: rgba(139, 152, 165, 0.4); }
.x611-dm .x611-dm-av {
  flex: none; display: inline-flex !important; align-items: center; justify-content: center; width: 30px; height: 30px; border-radius: 50%; overflow: hidden;
  background: #333639; color: #e7e9ea; font: 700 13px ui-monospace, Menlo, monospace; box-shadow: 0 0 0 1.5px var(--xk-c);
}
.x611-dm .x611-dm-av img { width: 100%; height: 100%; object-fit: cover; display: block; }
.x611-dm .x611-dm-tt { flex: 1; min-width: 0; }
.x611-dm .x611-dm-title { font-weight: 800; font-size: 16px; line-height: 20px; }
.x611-dm .x611-dm-sub { color: var(--dm-muted); font-size: 13px; line-height: 17px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.x611-dm .x611-dm-ic { display: flex !important; gap: 6px; flex: none; }
.x611-dm .x611-dm-icb { width: 30px; height: 30px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; color: var(--dm-muted); background: var(--dm-ic); font-size: 15px; line-height: 1; }
.x611-dm .x611-dm-icb:hover { color: var(--dm-fg); background: rgba(139, 152, 165, 0.2); }
.x611-dm .x611-dm-sw { width: auto; padding: 0 10px; font-size: 12px; font-weight: 600; white-space: nowrap; }
.x611-dm .x611-dm-tiles { display: grid !important; grid-template-columns: repeat(3, 1fr); gap: 8px; padding: 14px 16px 6px; flex: none; }
.x611-dm .x611-dm-tile { background: var(--dm-tile); border: 1px solid var(--dm-tile-bd); border-radius: 12px; padding: 8px 12px; }
.x611-dm .x611-dm-tile b { display: block; font: 800 22px/28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; font-variant-numeric: tabular-nums; }
.x611-dm .x611-dm-tile span { font-size: 12px; color: var(--dm-muted); }
.x611-dm .x611-dm-ok b { color: var(--dm-ok); }
.x611-dm .x611-dm-bad b { color: var(--dm-bad); }
.x611-dm .x611-dm-filter { display: flex !important; align-items: center; gap: 8px; padding: 10px 16px; flex-wrap: wrap; flex: none; border-bottom: 1px solid var(--dm-line); }
.x611-dm .x611-dm-seg { display: inline-flex !important; background: var(--dm-seg); border-radius: 10px; padding: 3px; }
.x611-dm .x611-dm-sg { padding: 4px 12px; border-radius: 8px; font-size: 13px; line-height: 18px; color: var(--dm-muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
.x611-dm .x611-dm-sg.x611-dm-on { background: var(--dm-seg-on); color: var(--dm-fg); font-weight: 700; }
.x611-dm .x611-dm-cafilt { flex-direction: column; align-items: stretch; flex-wrap: nowrap; gap: 8px; padding: 6px 16px 10px; }
.x611-dm .x611-dm-cafilt .x611-dm-seg { display: grid !important; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); width: 100%; }
.x611-dm .x611-dm-cafilt .x611-dm-sg { padding: 5px 4px; text-align: center; }
.x611-dm .x611-dm-chips { display: flex !important; gap: 8px; overflow-x: auto; scrollbar-width: none; }
.x611-dm .x611-dm-chip {
  display: inline-flex; align-items: center; gap: 5px; height: 24px; padding: 0 9px; border-radius: 999px;
  border: 1px solid var(--dm-bd); color: var(--dm-fg2); font-size: 12px; white-space: nowrap;
}
.x611-dm .x611-dm-chip.x611-dm-on { border-color: var(--dm-link); background: rgba(29, 155, 240, 0.12); color: var(--dm-fg); font-weight: 700; }
.x611-dm .x611-dm-dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; flex: none; }
.x611-dm .x611-ch-sol { background: linear-gradient(135deg, #9945ff, #14f195); color: #fff; }
.x611-dm .x611-ch-eth { background: #627eea; color: #fff; }
.x611-dm .x611-ch-bsc { background: #f3ba2f; color: #3b2a00; }
.x611-dm .x611-ch-base { background: #0052ff; color: #fff; }
.x611-dm .x611-ch-arb { background: #28a0f0; color: #fff; }
.x611-dm .x611-ch-other { background: #536471; color: #fff; }

.x611-dm .x611-dm-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 0 16px 6px; scrollbar-width: thin; }
.x611-dm .x611-dm-it { display: block !important; padding: 12px 0; border-top: 1px solid var(--dm-line); }
.x611-dm .x611-dm-list > .x611-dm-it:first-child { border-top: 0; }
.x611-dm .x611-dm-l1 { display: flex !important; align-items: center; gap: 6px; min-width: 0; }
.x611-dm .x611-dm-cb { flex: none; min-width: 30px; padding: 0 5px; font: 800 9px/16px sans-serif; border-radius: 4px; text-align: center; }
.x611-dm .x611-dm-sym { font: 700 14px/22px ui-monospace, Menlo, "SF Mono", monospace; color: var(--dm-fg); }
.x611-dm .x611-dm-bdg { flex: none; font-size: 11px; line-height: 16px; padding: 0 5px; border-radius: 4px; }
.x611-dm .x611-dm-bdg-del { font-weight: 700; color: var(--dm-bad); background: rgba(244, 33, 46, 0.12); }
.x611-dm .x611-dm-bdg-q { color: var(--dm-muted); border: 1px solid var(--dm-bd); }
.x611-dm .x611-dm-r { margin-left: auto; padding-left: 8px; display: inline-flex !important; align-items: center; gap: 8px; }
.x611-dm a.x611-dm-lk { font-size: 12px; color: var(--dm-link) !important; white-space: nowrap; }
.x611-dm .x611-dm-l3 { margin-top: 3px; display: flex !important; align-items: center; gap: 6px; }
.x611-dm .x611-dm-ca { font: 500 12px/16px ui-monospace, Menlo, monospace; color: var(--dm-faint); }
.x611-dm .x611-dm-cp { color: var(--dm-faint); font-size: 11px; line-height: 15px; border: 1px solid var(--dm-bd); border-radius: 4px; padding: 0 5px; }
.x611-dm .x611-dm-cp.x611-dos-copied { color: var(--dm-ok); border-color: var(--dm-ok); }
.x611-dm .x611-dm-tw { margin-top: 6px; }
.x611-dm .x611-dm-tx {
  margin-top: 3px; font-size: 13px; line-height: 1.45; color: var(--dm-fg2); word-break: break-word; white-space: pre-wrap;
  display: -webkit-box !important; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
}
.x611-dm .x611-dm-tx.x611-dm-open { -webkit-line-clamp: unset; display: block !important; overflow: visible; }
.x611-dm .x611-dm-twdel .x611-dm-txt { color: var(--dm-muted); text-decoration: line-through; text-decoration-color: rgba(244, 33, 46, 0.6); }
.x611-dm .x611-dm-exp { margin-top: 2px; font-size: 12px; color: var(--dm-link); }
.x611-dm .x611-dm-tm { margin-top: 3px; font-size: 12px; color: var(--dm-faint); font-variant-numeric: tabular-nums; }
.x611-dm .x611-dm-more { display: block; width: 100%; margin: 6px 0 8px; padding: 6px 0; border-radius: 10px; border: 1px solid var(--dm-bd); font-size: 12px; color: var(--dm-fg2); text-align: center; }
.x611-dm .x611-dm-trunc { margin: 4px 0 10px; padding: 6px 10px; border-radius: 8px; background: var(--dm-tile); color: var(--dm-muted); font-size: 12px; text-align: center; }
.x611-dm .x611-dm-state { padding: 36px 16px 40px; text-align: center; color: var(--dm-faint); font-size: 14px; }
.x611-dm .x611-dm-state b { display: block; color: var(--dm-fg2); font-size: 15px; margin-bottom: 4px; }
.x611-dm .x611-dm-pr { padding: 12px 0 8px; font-size: 13px; line-height: 18px; }
.x611-dm .x611-dos-clean { margin: 0 0 12px; padding: 12px 14px; border-radius: 12px; background: var(--dm-tile); border: 1px solid var(--dm-tile-bd); color: var(--dm-muted); font-size: 13px; }
.x611-dm .x611-dos-clean b { display: block; color: var(--dm-ok); font-size: 15px; margin-bottom: 2px; }
.x611-dm .x611-dos-sec-t { margin: 6px 0 4px; color: var(--dm-muted); font-size: 12px; font-weight: 700; }
.x611-dm .x611-dos-hrow { display: flex !important; align-items: center; gap: 8px; padding: 3px 0; }
.x611-dm .x611-dos-h { font: 600 13px/18px ui-monospace, Menlo, monospace; }
.x611-dm .x611-dos-when { color: var(--dm-muted); font-size: 11px; }
.x611-dm .x611-dos-tag { padding: 0 5px; border-radius: 4px; border: 1px solid var(--dm-bd); color: var(--dm-muted); font-size: 10px; }
.x611-dm .x611-dos-fold { margin-top: 8px; }
.x611-dm .x611-dos-fold > summary { cursor: pointer; color: var(--dm-muted); font-size: 12px; font-weight: 700; }
.x611-dm .x611-dos-hist { padding: 4px 0 4px 10px; border-left: 2px solid var(--dm-line); margin-top: 4px; }
.x611-dm .x611-dos-meta { margin-top: 10px; color: var(--dm-faint); font-size: 11px; }
.x611-dm .x611-dm-ft { display: flex !important; justify-content: space-between; align-items: center; gap: 12px; flex: none; padding: 10px 16px; border-top: 1px solid var(--dm-line); font-size: 12px; color: var(--dm-faint); }
.x611-dm .x611-dm-ft b { color: var(--dm-fg); font-weight: 700; }
.x611-dm .x611-dm-ft-r a { color: var(--dm-gold) !important; font-weight: 700; }

/* 640px \u53CC\u5217\u7F51\u683C\u300CKOL \u5173\u6CE8\u300D\u5F39\u7A97 (.x611-dm.x611-km) */
.x611-dm.x611-km { width: 640px; }
.x611-dm .x611-km-filter { flex-wrap: nowrap; }
.x611-dm .x611-km-sgb { display: inline-block; font-weight: 800; color: var(--xk-c); }
.x611-dm input.x611-km-q {
  flex: 1 1 120px; min-width: 0; height: 30px; margin: 0; padding: 0 12px; border-radius: 999px; outline: none;
  border: 1px solid var(--dm-bd); background: var(--dm-seg); color: var(--dm-fg); font: inherit; font-size: 13px;
}
.x611-dm input.x611-km-q:focus { border-color: var(--dm-link); }
.x611-dm .x611-km-grid { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px 12px; padding: 8px 0 4px; }
.x611-dm a.x611-km-it {
  display: grid !important; grid-template-columns: 32px minmax(0, 1fr) auto; gap: 8px; align-items: center;
  padding: 7px 8px; margin: 0 -8px; border-radius: 10px; color: var(--dm-fg) !important; min-width: 0;
}
.x611-dm a.x611-km-it:hover { background: var(--dm-ic); }
.x611-dm .x611-av {
  width: 32px; height: 32px; border-radius: 50%; overflow: hidden; display: inline-flex !important;
  align-items: center; justify-content: center; background: var(--dm-tile); box-shadow: 0 0 0 1.5px var(--kb, #536471);
}
.x611-dm .x611-av img { width: 100%; height: 100%; object-fit: cover; display: block; }
.x611-dm .x611-av-letter { background: linear-gradient(135deg, #7c3aed, #db2777); color: #fff; font-size: 14px; font-weight: 700; }
.x611-dm .x611-km-it.x611-kb-S { --kb: #f59e0b; }
.x611-dm .x611-km-it.x611-kb-S .x611-av { box-shadow: 0 0 0 1.5px #f59e0b, 0 0 6px rgba(245, 158, 11, 0.35); }
.x611-dm .x611-km-it.x611-kb-A { --kb: #db2777; }
.x611-dm .x611-km-it.x611-kb-B { --kb: #8b5cf6; }
.x611-dm .x611-km-it.x611-kb-C { --kb: #8b98a5; }
.x611-dm .x611-km-mid { display: flex !important; flex-direction: column; min-width: 0; }
.x611-dm .x611-km-top, .x611-dm .x611-km-bot { display: flex !important; align-items: center; gap: 6px; min-width: 0; white-space: nowrap; }
.x611-dm .x611-km-name { font-weight: 700; font-size: 14px; line-height: 18px; overflow: hidden; text-overflow: ellipsis; }
.x611-dm .x611-km-disc { flex: none; font-size: 10px; line-height: 14px; padding: 0 4px; border-radius: 4px; color: #c084fc; border: 1px solid rgba(168, 85, 247, 0.45); }
.x611-dm .x611-km-bot { font-size: 12px; line-height: 16px; color: var(--dm-muted); }
.x611-dm .x611-km-h { flex: none; max-width: 55%; overflow: hidden; text-overflow: ellipsis; }
.x611-dm .x611-km-t { overflow: hidden; text-overflow: ellipsis; color: var(--dm-fg2); }
.x611-dm .x611-km-t::before { content: '\xB7 '; color: var(--dm-faint); }
.x611-dm .x611-km-right { display: flex !important; flex-direction: column; align-items: flex-end; gap: 2px; }
.x611-dm .x611-km-bw { display: inline-flex !important; align-items: center; }
.x611-dm .x611-km-band {
  display: inline-flex !important; align-items: center; gap: 3px; padding: 0 6px 0 0; border-radius: 5px; overflow: hidden; white-space: nowrap;
  font: 600 11px/16px ui-monospace, Menlo, monospace; font-variant-numeric: tabular-nums; color: var(--dm-fg2); background: var(--xk-a);
}
.x611-dm .x611-km-band b { display: inline-block; padding: 0 5px; background: var(--xk-c); color: var(--xk-l); font-weight: 800; }
@media (max-width: 600px) {
  .x611-dm .x611-km-grid { grid-template-columns: minmax(0, 1fr); }
  .x611-dm .x611-km-filter { flex-wrap: wrap; }
  .x611-dm input.x611-km-q { flex-basis: 100%; }
}

/* \u2500\u2500 \u5199\u672C\u5730\u5907\u6CE8\u5BF9\u8BDD\u6846 (.x611-dialog) \u2500\u2500 */
dialog.x611-dialog {
  --x611-ink: #0f1419; --x611-mut: #536471; --x611-line: #cfd9de; --x611-fill: #f7f9f9; --x611-surface: #fff; --x611-no: #e0245e;
  box-sizing: border-box; width: min(420px, calc(100vw - 32px)); margin: auto; padding: 20px;
  border: 1px solid var(--x611-line); border-radius: 16px; background: var(--x611-surface); color: var(--x611-ink);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.45);
  font: 400 13px/20px -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
}
dialog.x611-dialog.x611-dark {
  --x611-ink: #e7e9ea; --x611-mut: #8b98a5; --x611-line: #2f3336; --x611-fill: #15171a; --x611-surface: #0b0c0e; --x611-no: #ff6b74;
}
dialog.x611-dialog::backdrop { background: rgba(0, 0, 0, 0.55); }
.x611-dialog .x611-dialog-form { display: flex; flex-direction: column; gap: 12px; margin: 0; }
.x611-dialog .x611-dialog-title { margin: 0; font-size: 16px; font-weight: 800; }
.x611-dialog .x611-dim { margin: 0; color: var(--x611-mut); font-size: 12px; }
.x611-dialog .x611-input {
  width: 100%; height: 36px; padding: 0 12px; border: 1px solid var(--x611-line); border-radius: 10px;
  background: var(--x611-fill); color: var(--x611-ink); font: inherit; font-size: 14px; outline: none; box-sizing: border-box;
}
.x611-dialog .x611-input:focus { border-color: #f59e0b; }
.x611-dialog .x611-dialog-actions { display: flex; justify-content: flex-end; gap: 8px; }
.x611-dialog .x611-btn {
  height: 32px; padding: 0 14px; border-radius: 8px; border: 1px solid var(--x611-line);
  background: transparent; color: var(--x611-ink); font: 600 13px/1 inherit; cursor: pointer;
}
.x611-dialog .x611-btn-pri { background: linear-gradient(135deg, #fde68a, #f59e0b); border-color: transparent; color: #3b1d00; font-weight: 800; }
.x611-dialog .x611-btn-danger { margin-right: auto; color: var(--x611-no); border-color: rgba(244, 33, 46, 0.4); }

/* \u2500\u2500 \u4E2A\u4EBA\u4E3B\u9875\u4FE1\u53F7\u72B6\u6001\u80F6\u56CA (.x611-sig-pill) \u2500\u2500 */
#x611-panel .x611-sig-pill {
  display: inline-flex; align-items: center; height: 22px; padding: 0 8px; margin-right: 6px;
  border-radius: 999px; font: 700 11px/20px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
  text-decoration: none; white-space: nowrap; box-sizing: border-box;
}
#x611-panel .x611-sig-yes {
  color: #047857; background: rgba(16, 185, 129, 0.14); border: 1px solid rgba(16, 185, 129, 0.45);
}
#x611-panel.x611-dark .x611-sig-yes {
  color: #34d399; background: rgba(16, 185, 129, 0.18); border-color: rgba(52, 211, 153, 0.45);
}
#x611-panel .x611-sig-ever {
  color: #b45309; background: rgba(245, 158, 11, 0.14); border: 1px solid rgba(245, 158, 11, 0.45);
}
#x611-panel.x611-dark .x611-sig-ever {
  color: #fbbf24; background: rgba(245, 158, 11, 0.18); border-color: rgba(251, 191, 36, 0.45);
}
#x611-panel .x611-sig-pill:hover { filter: brightness(1.08); }
`;var fn="data-x611",pt="data-x611-content",Ie;function mn(){return Ie||(Ie=new CSSStyleSheet,Ie.replaceSync(xn)),Ie}function un(e){return e.adoptedStyleSheets.includes(mn())||(e.adoptedStyleSheets=[mn()]),e}function gn(e){let t=e.shadowRoot;if(t)return t.querySelector(`slot[${fn}]`)?un(t):null;try{let n=e.attachShadow({mode:"open"}),r=document.createElement("slot");return r.setAttribute(fn,""),n.append(r),un(n)}catch{return null}}function Eo(e,t){let n=[...e.children].find(o=>o.getAttribute(pt)===t);if(n instanceof HTMLElement)return n;let r=document.createElement("div");return r.setAttribute(pt,t),r.style.display="contents",e.append(r),r}function ct(e,t,n){let r=`extra:${t}`,o=[...e.children].find(i=>i.getAttribute(pt)===r);if(!n){o?.remove();return}Eo(e,r).replaceChildren(n)}var Ue=null;function xt(){Ue?.close()}function So(e){let t=a("input","x611-input");return t.type="text",t.maxLength=Ge,t.value=e.text,t.placeholder="\u4F8B\u5982\uFF1A\u67D0\u9879\u76EE\u7684\u521B\u59CB\u4EBA",t.setAttribute("aria-label","\u5907\u6CE8"),t}function bn(e){xt();let t=So(e),n=a("dialog",Mt("x611-dialog",e.dark)),r=i=>{i!==void 0&&e.onSave(i),n.close()},o=a("form","x611-dialog-form",a("h2","x611-dialog-title",`\u7ED9 @${e.handle} \u5199\u5907\u6CE8`),t,a("p","x611-dim","\u5907\u6CE8\u53EA\u5B58\u5728\u8FD9\u4E2A\u6D4F\u89C8\u5668\u91CC\uFF0C\u4F1A\u663E\u793A\u5728\u8FD9\u4E2A\u8D26\u53F7\u7684\u7528\u6237\u540D\u65C1\u8FB9\u3002"),a("div","x611-dialog-actions",e.text&&ce("x611-btn-danger","\u5220\u9664\u5907\u6CE8",()=>r("")),ce("","\u53D6\u6D88",()=>r()),ce("x611-btn-pri","\u4FDD\u5B58")));o.addEventListener("submit",i=>{i.preventDefault(),r(t.value)}),n.append(o),n.setAttribute("aria-label",`\u7ED9 @${e.handle} \u5199\u5907\u6CE8`),n.addEventListener("click",i=>{i.target===n&&r()});for(let i of["keydown","keyup","keypress"])n.addEventListener(i,l=>l.stopPropagation());n.addEventListener("close",()=>{n.remove(),Ue===n&&(Ue=null)}),document.documentElement.append(n),Ue=n,n.showModal(),t.select()}var hn=20,To=["S","A","B","C"],Lo="https://pbs.twimg.com/",vn=(()=>{try{return chrome.runtime.getURL("icons/icon-128.png")}catch{return""}})(),$o={unauthorized:"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u91CC\u8FD8\u6CA1\u6709\u767B\u5F55 611",unreachable:"\u8FDE\u4E0D\u4E0A 611 \u540E\u7AEF\uFF0C\u786E\u8BA4 API \u5DF2\u542F\u52A8",failed:"611 \u63A5\u53E3\u51FA\u9519\u4E86\uFF0C\u7A0D\u540E\u91CD\u8BD5"};function Ho(e){let t=a("span","x611-av"),n=()=>{t.textContent="",t.classList.add("x611-av-letter"),t.textContent=e.handle.replace(/^_+/,"").charAt(0).toUpperCase()||"?"};if(!e.avatarUrl?.startsWith(Lo))return n(),t;let r=document.createElement("img");return r.alt="",r.loading="lazy",r.referrerPolicy="no-referrer",r.src=e.avatarUrl,r.onerror=n,t.appendChild(r),t}function Mo(e){let t=[`@${e.displayHandle}${e.name?`  ${e.name}`:""}`],n=[];return e.rank!==null&&n.push(`\u6392\u540D #${E(e.rank)}`),e.score!=null&&n.push(`\u80CC\u4E66\u5206 ${e.score}`),n.push(`${e.band} \u6863`),t.push(n.join(" \xB7 ")),t.push(e.discovery?"\u53D1\u73B0\u5E93":"\u603B\u5E93"),e.title&&t.push(e.title),e.renamed===!0&&t.push("\u6539\u8FC7 @\u7528\u6237\u540D"),t.join(`
`)}function Ao(e,t){let n=document.createElement("a");n.className="x611-chip",n.href=`/${e.displayHandle}`,n.title=Mo(e),n.appendChild(Ho(e));let r=e.title?`${e.displayHandle} | ${e.title}`:e.name?`${e.displayHandle} | ${e.name}`:`@${e.displayHandle}`,o=a("span",`x611-pill x611-pb-${e.band}${e.discovery?" x611-disc":""}`);return e.followingHeavy&&o.appendChild(Z(e.following)),e.watered&&o.appendChild(J(e.waterPct??null)),o.appendChild(document.createTextNode(r)),n.appendChild(o),le(e.handle,{handle:e.handle,displayHandle:e.displayHandle,name:e.name,avatarUrl:e.avatarUrl,band:e.band,rank:e.rank,score:e.score??null,title:e.title,following:e.following,followingHeavy:e.followingHeavy,watered:e.watered,waterPct:e.waterPct??null}),ne(o,e.handle,!1),n.addEventListener("click",i=>t.open(i,e.displayHandle)),n}function Po(e,t,n){let r=t.rank!==null?E(t.rank):"\u2013",o=document.createElement("a");o.className=`x611-own x611-plate x611-b-${t.band}`,o.href=`${n}/kol/${encodeURIComponent(e)}`,o.target="_blank",o.rel="noopener noreferrer";let i=a("span","x611-plate-b");if(vn){let x=document.createElement("img");x.src=vn,x.alt="611",i.appendChild(x)}else i.textContent="611";o.appendChild(i);let l=a("span","x611-plate-txt");l.appendChild(a("span","x611-plate-cap",`611 \xB7 ${t.band} \u6863`));let s=a("span","x611-plate-line");return s.append(document.createTextNode("\u603B\u5E93\u7B2C "),a("b","x611-plate-n",r),document.createTextNode(" \u540D")),l.appendChild(s),o.appendChild(l),ne(o,e,!1),o}function yn(e){let t=e.profile?.kol;if(!t||!e.settings.showKol)return null;let n=a("div","x611-own x611-pbox");n.addEventListener("click",l=>l.stopPropagation());let r={handle:e.handle,band:t.band,rank:t.rank,avatarUrl:e.profile?.account.avatarUrl??null,webOrigin:e.settings.webOrigin,kol:t},o=Zt(r);o&&n.appendChild(o),n.appendChild(Po(e.handle,t,e.settings.webOrigin));let i=a("button","x611-pbox-mini","\u6863\u6848");return i.type="button",i.title="\u70B9\u51FB\u67E5\u770B CA \u5386\u53F2\u4E0E\u6539\u540D\u8BB0\u5F55",i.addEventListener("click",l=>{l.preventDefault(),l.stopPropagation(),ge("ca",{...r,mini:!0})}),n.appendChild(i),n}function No(e,t){let n=a("span","x611-bands");for(let r of To){let o=a("span",`x611-band x611-band-${r}`);o.append(a("b","",`${r}:`),document.createTextNode(`${E(e[r])}\u4E2A`)),n.appendChild(o)}return t>0&&n.appendChild(a("span","x611-muted x611-hv-sum",`\xB7 \u5176\u4E2D ${E(t)} \u4EBA\u5173\u6CE8\u8F83\u591A`)),n}function _o(e,t){let n=!!(e.everYes&&e.group==="no"&&e.held?.includes("\u673A\u4F1A\u5DF2\u7ED3\u675F"));if(e.group!=="yes"&&!n)return null;let r=document.createElement("a");if(r.href=`${t.replace(/\/$/,"")}/signals/${e.id}`,r.target="_blank",r.rel="noopener noreferrer",e.group==="yes")r.className="x611-sig-pill x611-sig-yes",r.textContent=`\u503C\u5F97\u770B${e.grade?` \xB7 ${e.grade}\u6863`:""} \u2197`,r.title="\u5728 611 \u6253\u5F00\u8BE5\u300C\u503C\u5F97\u770B\u300D\u4FE1\u53F7\u8BE6\u60C5";else{let o=e.held?.[0];r.className="x611-sig-pill x611-sig-ever",r.textContent=`\u66FE\u8FDB\u503C\u5F97\u770B${e.peakGrade?` \xB7 \u6700\u9AD8${e.peakGrade}\u6863`:""}${o?` \xB7 ${o}`:""} \u2197`,r.title="\u8BE5\u9879\u76EE\u66FE\u8FDB\u5165 611\u300C\u503C\u5F97\u770B\u300D\uFF0C\u70B9\u51FB\u67E5\u770B\u5386\u53F2\u5224\u8BFB\u4E0E\u7ED3\u675F\u539F\u56E0"}return r.addEventListener("click",o=>o.stopPropagation()),r}function Fo(e,t,n){let{signal:r}=e;if(!r)return null;let o=a("span","x611-track-w");t.message&&o.appendChild(a("span",`x611-track-msg${t.message.error?" x611-track-err":""}`,t.message.text));let i=a("button",`x611-track${r.tracked?" x611-track-on":""}`,t.busy?"\u2026":r.tracked?"\u53D6\u6D88\u8DDF\u8E2A":"+ \u8DDF\u8E2A\u9879\u76EE");return i.type="button",i.disabled=t.busy,i.title=r.tracked?"\u5728 611 \u91CC\u53D6\u6D88\u8DDF\u8E2A\u8FD9\u4E2A\u9879\u76EE":"\u5728 611 \u91CC\u8DDF\u8E2A\u8FD9\u4E2A\u9879\u76EE",i.addEventListener("click",l=>{l.preventDefault(),l.stopPropagation(),n.track(!r.tracked)}),o.appendChild(i),o}function wn(e,t){let n=a("div",`x611-own x611 ${e.dark?"x611-dark":"x611-light"}`);n.id="x611-panel",n.dataset.handle=e.handle,n.style.setProperty("--x611-bg",e.bg);let r=a("div","x611-head"),o=a("div","x611-left"),{profile:i}=e;if(i===void 0)return o.appendChild(a("span","x611-muted","KOL\u5173\u6CE8 \xB7 \u8BFB\u53D6\u4E2D\u2026")),r.appendChild(o),n.appendChild(r),n;if(i===null||e.failure){let b=e.failure?$o[e.failure]:"\u6682\u65F6\u6CA1\u6709\u8BFB\u5230\u8FD9\u4E2A\u8D26\u53F7\u7684\u8D44\u6599";if(o.appendChild(a("span","x611-muted",`KOL\u5173\u6CE8 \xB7 ${b}`)),e.failure==="unauthorized"){let g=document.createElement("a");g.className="x611-link",g.href=e.settings.webOrigin,g.target="_blank",g.rel="noopener noreferrer",g.textContent="\u53BB\u767B\u5F55 \u2197",o.appendChild(g)}let T=a("button","x611-link","\u91CD\u8BD5");return T.type="button",T.addEventListener("click",t.retry),o.appendChild(T),r.appendChild(o),n.appendChild(r),n}let{followers:l}=i,s=a("button",`x611-title${l.total?"":" x611-zero"}`);s.type="button",s.append(a("b","x611-count",E(l.total)),document.createTextNode(" KOL\u5173\u6CE8")),l.items.length>0?(s.appendChild(a("span",`x611-caret${e.collapsed?" x611-caret-down":""}`,"\u2303")),s.title=e.collapsed?"\u5C55\u5F00":"\u6536\u8D77",s.addEventListener("click",t.toggle)):s.disabled=!0,o.appendChild(s),l.total>0&&o.appendChild(No(l.byBand,l.heavy)),r.appendChild(o);let x=Fo(i,e,t);x&&r.appendChild(x),n.appendChild(r),l.syncing&&n.appendChild(a("div","x611-sync-hint",`\u6B63\u5728\u626B\u63CF\u84DD\u6807\u7C89\u4E1D\u5B9E\u65F6\u8865\u9F50\u5386\u53F2 KOL \u5173\u6CE8\u2026\uFF08\u5F53\u524D\u5DF2\u5217\u51FA ${E(l.total)} \u4F4D\uFF09`));let p=i.kol?.waterPct??l.heavyPct??null;if(i.kol?.watered&&p!==null){let b=a("div","x611-water");b.append(a("b","x611-water-i","!"),a("span","",`\u80CC\u4E66\u504F\u6C34\uFF1A${p.toFixed(1)}% \u6765\u81EA\u5173\u6CE8\u8FC7\u591A\u7684\u8D26\u53F7`)),n.appendChild(b)}let d=a("div","x611-bar"),c=a("div","x611-bar-left");if(!e.collapsed&&l.items.length>hn){let b=a("button","x611-more","\u67E5\u770B\u66F4\u591A");b.type="button",b.addEventListener("click",t.more),c.appendChild(b)}let m=_e(e.handle,i,"panel");if(m&&c.appendChild(m),e.settings.showNotes){let b=a("button","x611-more",e.note?`\u5907\u6CE8\uFF1A${e.note.text}`:"\u5199\u5907\u6CE8");b.type="button",b.title=e.note?"\u7F16\u8F91\u672C\u5730\u5907\u6CE8":"\u7ED9\u8BE5\u8D26\u53F7\u6DFB\u52A0\u672C\u5730\u5907\u6CE8",b.addEventListener("click",t.editNote),c.appendChild(b)}if(i.signal){let b=_o(i.signal,e.settings.webOrigin);b&&c.appendChild(b)}if(c.childNodes.length>0&&(d.appendChild(c),n.appendChild(d)),!e.collapsed&&l.items.length>0){let b=a("div","x611-body");for(let T of l.items.slice(0,hn))b.appendChild(Ao(T,t));n.appendChild(b)}return n}var Ro=180,Bo=90,Do=6e3,Oo=6e4,A=Me,se={},de={theme:"dark",dark:!0,bg:"rgb(0, 0, 0)"},oe=new Set,Ke=new WeakMap,pe=new Set,Te=new WeakMap,B=null,D={handle:null,collapsed:!1,busy:!1,message:null},j="",Y=null,qe=null,Le="loading",ft=0,mt=0,$e=!1;on(()=>A.webOrigin);Vt((e,t)=>{le(t.handle,{handle:t.handle,displayHandle:t.displayHandle,name:t.name,avatarUrl:t.avatarUrl,band:t.band,rank:t.rank,score:t.score??null,title:t.title,following:t.following,followingHeavy:t.followingHeavy,watered:t.watered,waterPct:t.waterPct??null}),ne(e,t.handle,!1)},ye);var kn="";function zo(){let e=document.body;if(!e)return;let t=getComputedStyle(e).backgroundColor||"";if((!t||t==="transparent"||/rgba\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(t))&&(t="rgb(0, 0, 0)"),t===kn)return;kn=t;let n=(t.match(/\d+(\.\d+)?/g)??["0","0","0"]).map(Number),[r,o,i]=n,l=(.299*r+.587*o+.114*i)/255,s=l>.6?"light":l>.04?"dim":"dark";de={theme:s,dark:s!=="light",bg:t},document.documentElement.style.setProperty("--x611-bg",t),document.documentElement.setAttribute("data-x611-theme",s)}function ut(e){if(!e)return"";let t=e.querySelector('img[src*="profile_images"], img[src*="pbs.twimg.com"], img');return t?.src.startsWith("https://pbs.twimg.com/")?t.src:""}function Io(e){let t=(e.getAttribute("href")??"").match(/^\/([A-Za-z0-9_]{1,15})\/?$/);return t?t[1]:null}function Cn(e,t){let n=t?.getAttribute("data-testid")??"";if(n.startsWith("UserAvatar-Container-")){let o=n.slice(21);if(we.test(o))return o.toLowerCase()}let r=e.querySelector('[data-testid="User-Name"]');if(r)for(let o of r.querySelectorAll("a[href]")){let i=Io(o);if(i)return i.toLowerCase()}return null}function En(e){let t=getComputedStyle(e);return(t.display==="flex"||t.display==="inline-flex")&&t.flexDirection.startsWith("row")}function Hn(e,t){let n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let r=n.nextNode();r;r=n.nextNode()){let o=(r.nodeValue??"").trim();if(!(!o||o==="\xB7"||t&&t.contains(r)))return r}return null}function Uo(e,t){let n=null;for(let s of e.querySelectorAll("span"))if(!s.children.length&&(s.textContent??"").trim().toLowerCase()===`@${t}`){n=s;break}let r=Hn(e,n);if(!r?.parentElement)return null;if(!n)return{parent:e,before:null,anchor:null};let o=r.parentElement;for(;o.parentElement&&o.parentElement!==e.parentElement&&!o.parentElement.contains(n);)o=o.parentElement;if(!o.parentElement)return{parent:e,before:null,anchor:null};if(o.contains(n))return{parent:r.parentElement,before:r.nextSibling,anchor:null};let i=o.parentElement;if(En(i))return{parent:i,before:o.nextSibling,anchor:o};let l=null;for(let s=r.parentElement;s&&s!==i;s=s.parentElement)En(s)&&s.tagName!=="A"&&(l=s);return l?{parent:l,before:null,anchor:null}:{parent:o,before:null,anchor:null}}function Ko(e,t){let n=null;for(let o of e.querySelectorAll("span"))if(!o.children.length&&(o.textContent??"").trim().toLowerCase()===`@${t}`){n=o;break}return Hn(e,n)?.nodeValue?.trim().slice(0,50)??""}function Mn(e){bn({handle:e,text:se[e]?.text??"",dark:de.dark,onSave:t=>void St(e,kt(e,t)?.text??"").then(n=>{se=n,j="",R(0)})})}function jo(e,t,n,r,o,i){let l=e==="profile"?A.profileCard:A.timeline,s=A.showKol&&l&&n!==null,x=A.showNotes&&!!r;if(!s&&!x)return null;let p=a("span","x611-own x611-tag-wrap");if(p.dataset.x611Kind=e,p.dataset.x611Handle=t,s&&n){let d=n.band??null,c=(n.followingHeavy?1:0)+(n.watered?1:0),m=a("span",`x611-own x611-tag x611-k-${e} x611-b-${d??"none"}${c?" x611-hv":""}${c>1?" x611-hv2":""}`);n.followingHeavy&&m.appendChild(Z(n.following??null)),n.watered&&m.appendChild(J(n.waterPct??null)),m.appendChild(a("span","x611-tag-b",d??"\u5E93"));let b=n.title??n.identity;b&&m.appendChild(a("span","x611-tag-t",b)),le(t,{handle:t,name:o||null,avatarUrl:i||null,band:d,rank:n.rank,score:n.score??null,title:n.title,identity:n.identity,following:n.following??null,followingHeavy:n.followingHeavy,watered:n.watered,waterPct:n.waterPct??null}),ne(m,t,!0),p.appendChild(m)}if(x&&r){let d=a("span","x611-note-chip",r);d.title=`\u672C\u5730\u5907\u6CE8\uFF1A${r}\uFF08\u70B9\u51FB\u7F16\u8F91\uFF09`,d.addEventListener("click",c=>{c.preventDefault(),c.stopPropagation(),Mn(t)}),p.appendChild(d)}return p}function gt(e,t,n,r){let o=(n==="profile"?A.profileCard:A.timeline)&&A.showKol,i=Se(t);i===void 0&&o&&tt(t,n==="profile");let l=i?.kol??null,s=se[t]?.text,x=`${t}|${n}|${o?`${l?.band??""}:${l?.rank??""}:${l?.title??""}:${l?.followingHeavy??""}:${l?.watered??""}`:"off"}|${A.showNotes?s??"":"off"}`,p=Te.get(e);if(p&&p.el.isConnected&&e.contains(p.el)&&p.sig===x&&(!p.anchor||p.anchor.isConnected&&p.el.previousSibling===p.anchor))return;p&&(p.el.remove(),pe.delete(p.el),Te.delete(e));let d=jo(n,t,l,s,Ko(e,t),r);if(!d)return;let c=Uo(e,t);c&&(c.parent.insertBefore(d,c.before),pe.add(d),Te.set(e,{el:d,handle:t,sig:x,anchor:c.anchor}))}function qo(e,t,n,r){let o=Ke.get(e),i=Se(t);if(i===void 0){A.showKol&&tt(t,!1),o&&o.handle!==t&&(ve(o),oe.delete(o),Ke.delete(e));return}let l=A.showKol?i?.kol??null:null,s=l?`${t}|${l.band}|${l.rank}`:"";if(o&&o.el.isConnected&&o.sig===s&&o.host.contains(e)||(o&&(ve(o),oe.delete(o),Ke.delete(e)),!l))return;let x=an(e,t,l,n,r);x&&(Ke.set(e,x),oe.add(x))}function Go(){let e=document.querySelectorAll('article[data-testid="tweet"]');for(let t of e){let n=t.querySelector('[data-testid="Tweet-User-Avatar"]'),r=n?.closest('div[role="link"]'),o=null;if(n&&!(r&&t.contains(r))){let i=n.querySelector('[data-testid^="UserAvatar-Container-"]'),l=Cn(t,i),s=ut(i);l&&i&&qo(i,l,s,t);for(let x of t.querySelectorAll('[data-testid="User-Name"]')){let p=x.closest('div[role="link"]');if(!p||!t.contains(p)){o=x;break}}l&&o&&gt(o,l,"tweet",s)}for(let i of t.querySelectorAll('div[role="link"]')){let l=i.querySelector('[data-testid="User-Name"]');if(!l||l===o||l.closest('div[role="link"]')!==i||l.closest("article")!==t)continue;let s=i.querySelector('[data-testid^="UserAvatar-Container-"]'),x=Cn(i,s);x&&gt(l,x,"quote",ut(s))}}}function An(){for(let e of[...oe])ve(e),oe.delete(e);for(let e of[...pe])e.dataset.x611Kind!=="profile"&&(e.remove(),pe.delete(e))}function Vo(e,t){let n=null,r=null;for(let i of e.querySelectorAll("a[href]")){if(i.closest("article"))continue;let l=(i.getAttribute("href")??"").toLowerCase();l===`/${t}/following`?n??=i:(l===`/${t}/verified_followers`||l===`/${t}/followers`)&&(r??=i)}if(!n||!r)return null;let o=n.parentElement;for(;o&&o!==e&&!o.contains(r);)o=o.parentElement;return o&&o!==e?{row:o,links:[n,r]}:null}function Pn(){if(!B)return;let e=B.el;e.classList.remove("x611-pbox-compact","x611-pbox-mini-on"),e.style.removeProperty("display");let t=()=>{let n=e.getBoundingClientRect();if(!n.width)return!1;for(let r of B.links){let o=r.getBoundingClientRect();if(o.width&&(n.top>=o.bottom-2||n.left<o.right+8&&n.right>o.left&&n.top<o.bottom&&n.bottom>o.top))return!1}return!0};t()||(e.classList.add("x611-pbox-compact"),!t()&&(e.querySelector(".x611-pbox-mini")&&(e.classList.add("x611-pbox-mini-on"),t())||e.style.setProperty("display","none","important")))}function Sn(e,t){e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0||(e.preventDefault(),history.pushState({},"",`/${t}`),window.dispatchEvent(new PopStateEvent("popstate")))}function Tn(e,t){let n={text:e,error:t};D.message=n,j="",R(0),setTimeout(()=>{D.message===n&&(D.message=null,j="",R(0))},Do)}async function Wo(e,t){let r=me(e)?.signal;if(!r||D.busy)return;if(!t&&r.projectId===null){Tn("\u8BF7\u5728 611 \u7F51\u7AD9\u91CC\u53D6\u6D88\u8BE5\u9879\u76EE\u8DDF\u8E2A",!0);return}D.busy=!0,D.message=null,j="",R(0);let o=t?await I({type:"track",id:r.id}):await I({type:"untrack",projectId:r.projectId});if(D.handle!==e)return;if(D.busy=!1,o.ok){let l=t&&o.data&&typeof o.data.projectId=="number"?o.data.projectId:r.projectId;It(e,{tracked:t,projectId:l})}let i=o.ok?"":o.error==="unauthorized"?"\u8BF7\u5148\u5728 611 \u7F51\u9875\u767B\u5F55\u4F1A\u8BDD":o.error==="unreachable"?"\u8FDE\u4E0D\u4E0A 611 \u540E\u7AEF\u670D\u52A1":t?"\u5C1A\u672A\u5224\u8BFB\u4E3A\u65E9\u671F\u9879\u76EE\uFF0C\u8BF7\u5230 611 \u5904\u7406":"\u53D6\u6D88\u5931\u8D25\uFF0C\u7A0D\u540E\u518D\u8BD5";Tn(o.ok?t?"\u5DF2\u52A0\u5165\u8DDF\u8E2A":"\u5DF2\u53D6\u6D88\u8DDF\u8E2A":i,!o.ok)}function bt(){document.getElementById("x611-panel")?.remove(),B?.el.remove(),B=null,j=""}function Yo(){let e=He(location.pathname);if(D.handle!==e&&(D={handle:e,collapsed:!1,busy:!1,message:null},te(),bt()),!e)return;let t=document.querySelector('[data-testid="primaryColumn"]')??document.body,n=t.querySelector('[data-testid="UserName"]');if(!n){for(let m of t.querySelectorAll("span"))if(!m.children.length&&!m.closest("article, #x611-panel, .x611-own")&&(m.textContent??"").trim().toLowerCase()===`@${e}`){n=m.parentElement?.parentElement?.parentElement??m.parentElement;break}}let r="";for(let m of t.querySelectorAll('[data-testid^="UserAvatar-Container-"]'))if(!m.closest("article")&&m.getAttribute("data-testid")?.slice(21).toLowerCase()===e){r=ut(m);break}if(n&&(A.profileCard||A.showNotes))gt(n,e,"profile",r);else if(n){let m=Te.get(n);m&&(m.el.remove(),pe.delete(m.el),Te.delete(n))}if(!A.profileCard){bt();return}ue(e,{sync:!0});let o=me(e);o?.kol&&le(e,{handle:e,name:o.account.name,avatarUrl:o.account.avatarUrl||r||null,band:o.kol.band,rank:o.kol.rank,score:o.kol.score,title:o.kol.title,identity:o.kol.identity,following:o.kol.following,followingHeavy:o.kol.followingHeavy,watered:o.kol.watered,waterPct:o.kol.waterPct});let i=Vo(t,e),l=i?.row??t.querySelector('[data-testid="UserProfileHeader_Items"]')??t.querySelector('[data-testid="UserDescription"]');if(!l)return;let s={handle:e,profile:o,failure:o==null?Ot():null,note:se[e],settings:A,dark:de.dark,bg:de.bg,collapsed:D.collapsed,busy:D.busy,message:D.message};if(i){let m=JSON.stringify([e,s.profile?.kol,s.settings.showKol,de.theme]);if(B&&B.sig===m&&B.el.isConnected&&B.el.parentElement===i.row)B.links=i.links;else{B?.el.remove(),B=null;let b=yn(s);b&&(i.row.appendChild(b),B={el:b,row:i.row,links:i.links,sig:m},Pn())}}let x={toggle:()=>{D.collapsed=!D.collapsed,j="",R(0)},track:m=>void Wo(e,m),more:()=>{o&&Xt({handle:e,band:o.kol?.band??null,avatarUrl:o.account.avatarUrl||r||null,followers:o.followers,webOrigin:A.webOrigin,open:Sn})},editNote:()=>Mn(e),retry:()=>ue(e,{sync:!0,force:!0}),open:Sn},p=JSON.stringify([e,de.theme,de.bg,D,se[e]?.text??null,A.showNotes,o===void 0?"loading":o===null?`null:${s.failure}`:{total:o.followers.total,syncing:o.followers.syncing,itemsLen:o.followers.items.length,tracked:o.signal?.tracked,sigGroup:o.signal?.group,sigEverYes:o.signal?.everYes,vote:o.feedback?.myVote,sug:o.feedback?.mySuggested}]),d=document.getElementById("x611-panel");if(d&&d.previousElementSibling===l&&j===p)return;j=p;let c=wn(s,x);d?.parentElement?(d.replaceWith(c),c.previousElementSibling!==l&&(c.remove(),l.insertAdjacentElement("afterend",c))):l.insertAdjacentElement("afterend",c)}function ht(){Y&&ct(Y.root,"leaderboard",null),Y=null}function vt(){let e=st();if(Y&&Y.host!==e&&ht(),!e)return;let t=Y?.root??gn(e);if(!t)return;let n=`${Le}:${JSON.stringify(qe)}`;Y?.host===e&&Y.sig===n||(ct(t,"leaderboard",cn(qe,Le,()=>{Nn(!0)})),Y={host:e,root:t,sig:n})}async function Nn(e=!1){if(!A.xLeaderboard||$e||!e&&ft&&Date.now()-ft<Oo)return;let t=++mt;$e=!0,Le="loading",vt();let n=await I({type:"leaderboard"});t!==mt||!A.xLeaderboard||($e=!1,ft=Date.now(),n.ok?(qe=n.data,Le="ready"):(qe=null,Le="error"),vt())}function Xo(){if(!A.xLeaderboard){(Y||$e)&&(mt+=1,$e=!1),ht();return}if(!st()){ht();return}vt(),Nn()}function Qo(){for(let e of[...oe])(!e.el.isConnected||!e.av.isConnected||!e.host.contains(e.av))&&(ve(e),oe.delete(e));for(let e of[...pe])e.isConnected||pe.delete(e);B&&!B.el.isConnected&&(B=null)}var je=null,Ln=0,$n=0,yt=!1;function Zo(){zo(),Qo(),A.timeline&&(A.showKol||A.showNotes)?Go():An(),Yo(),Xo()}function R(e,t=Ro){if(!yt)return;let n=Date.now(),r=e!==void 0?e:Math.max(0,t-(n-$n));if(je){if(n+r>=Ln)return;clearTimeout(je)}Ln=n+r,je=setTimeout(()=>{je=null,$n=Date.now(),Zo()},r)}function Jo(e){return e.nodeType!==1||e instanceof Element&&(e.classList.contains("x611-own")||e.id==="x611-panel")}async function er(){document.querySelectorAll("#x611-panel, .x611-own").forEach(r=>r.remove()),Pt();let e=zt().then(r=>{yt&&r>0&&R(0)}),[t,n]=await Promise.all([Ct(),Ye(),Promise.race([e,new Promise(r=>setTimeout(r,350))])]);A=t,se=n,yt=!0,Dt(()=>{dt(),j="",R(0)}),document.addEventListener("x611-fb",r=>{let o=r.detail;!o?.handle||!o.patch||(Ut(o.handle,o.patch),dt(),j="",R(0))}),Tt(r=>{if(!r.settings&&!r.notes)return;let o=A.apiOrigin;r.settings&&(A=r.settings),r.notes&&(se=r.notes),r.settings&&r.settings.apiOrigin!==o&&(et(),An(),bt()),r.settings&&!r.settings.showNotes&&xt(),j="",R(0)}),chrome.storage.onChanged.addListener((r,o)=>{o==="local"&&r.x611RetryAt&&(et(),j="",R(0))}),new MutationObserver(r=>{for(let o of r)for(let i of o.addedNodes)if(!Jo(i)){R();return}}).observe(document.body||document.documentElement,{childList:!0,subtree:!0}),window.addEventListener("popstate",()=>R(0)),window.addEventListener("resize",()=>{for(let r of oe)r.el.isConnected&&lt(r);Pn(),R()}),window.addEventListener("scroll",()=>{ye(),R(void 0,Bo)},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden||R(0)}),setInterval(()=>{document.hidden||R()},2500),R(0)}er();})();
