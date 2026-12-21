import{$ as e,A as t,B as n,F as r,G as i,I as a,J as o,K as s,L as c,M as l,N as u,O as d,P as f,Q as p,R as m,S as h,T as g,Y as _,Z as v,a as ee,b as y,c as b,d as x,f as S,g as C,i as te,j as w,k as ne,l as T,o as E,p as re,r as ie,rt as D,s as ae,t as O,tt as k,u as oe,v as A,w as j,y as M}from"./index-DuuZzlRH.js";var N=[`sms`,`whatsapp`,`email`],se=`[0-9 +\\(\\)\\-]{7,20}`;function ce(e){let t=e=>e.messages[e.messages.length-1]?.at??0;return i.conversations.filter(t=>t.contactId===e.id).sort((e,n)=>t(n)-t(e))[0]}function P(n,c){let f=()=>{},v=!1,y=!1,b,S,w=()=>n.tags.map(t=>`<li class="aud-ptag" data-tag="${e(t)}"><span class="tag${t===`VIP`?` tag--vip`:``}">${e(t)}
      <button type="button" class="aud-ptag__x" data-act="untag" data-tag="${e(t)}" aria-label="Remove tag ${e(t)}">${C(`close`)}</button></span></li>`).join(``);function T(){let t=ce(n),r=m(n.name);if(t){let n=t.messages[t.messages.length-1];return`<div class="aud-convo">
        <div class="aud-convo__top">${te(t.channel)}<span class="muted">${n?g(n.at):`No messages yet`}</span></div>
        ${n?`<p class="aud-convo__msg"><b>${n.from===`me`?`You`:e(r)}:</b> ${e(n.text)}</p>`:`<p class="aud-convo__msg muted">No messages yet.</p>`}
        <a class="btn btn--ghost btn--sm aud-convo__go" href="#/inbox/${t.id}">Open in inbox${C(`chevron`)}</a>
      </div>`}let a=n.optedOut?`${e(r)} opted out of messages.`:n.channels.length?``:`Turn on a channel to message ${e(r)}.`;return`<div class="aud-convo aud-convo--none">
      <p class="muted">No conversations with ${e(r)} yet.</p>
      ${y&&!a?`<div class="aud-compose">
        <div class="field"><label class="field__label" for="aud-first-msg">First message on ${u[n.channels[0]]}</label>
          <textarea id="aud-first-msg" class="textarea" rows="3" maxlength="320" required data-error="Write a message to start the conversation.">Hi ${e(r)}, it’s ${e(m(i.settings.profile.name))} from ${e(i.settings.workspace.name)}. </textarea>
          <p class="field__error" id="aud-first-msg-err" role="alert" hidden></p></div>
        <div class="aud-edit__btns">
          <button type="button" class="btn btn--ghost btn--sm" data-act="start-cancel">Cancel</button>
          <button type="button" class="btn btn--primary btn--sm" data-act="start-send">${C(`send`)}Send and open inbox</button>
        </div>
      </div>`:`<button type="button" class="btn btn--primary btn--sm" data-act="start" ${a?`disabled aria-describedby="aud-start-why"`:``}>${C(`send`)}Start conversation${n.channels[0]&&!a?` on ${u[n.channels[0]]}`:``}</button>`}
      ${a?`<p class="field__hint" id="aud-start-why">${a}</p>`:``}
    </div>`}function E(){if(v)return`<div class="aud-edit">
        ${x(`aud-ed-name`,`Full name`,`<input id="aud-ed-name" class="input" required maxlength="60" value="${e(n.name)}" data-error="Enter the contact’s name.">`)}
        ${x(`aud-ed-phone`,`Phone`,`<input id="aud-ed-phone" class="input" type="tel" required pattern="${se}" value="${e(n.phone)}" data-error="Enter a phone number with at least 7 digits (digits, spaces and + ( ) - only).">`)}
        ${x(`aud-ed-email`,`Email`,`<input id="aud-ed-email" class="input" type="email" value="${e(n.email)}" data-error="Enter a valid email, like name@example.com.">`)}
        <div class="aud-edit__btns">
          <button type="button" class="btn btn--ghost btn--sm" data-act="edit-cancel">Cancel</button>
          <button type="button" class="btn btn--primary btn--sm" data-act="edit-save">Save details</button>
        </div>
      </div>`;let t=(t,n,r,i)=>`<div class="aud-line">
        <span class="aud-line__ico">${C(t)}</span>
        <span class="aud-line__txt"><span class="aud-line__k">${n}</span><span class="aud-line__v">${r?e(r):`<span class="muted">Not added</span>`}</span></span>
        ${r?`<button type="button" class="icon-btn aud-copy" data-act="${i}" aria-label="Copy ${n.toLowerCase()}">${C(`copy`)}</button>`:``}
      </div>`;return`${t(`phone`,`Phone`,n.phone,`copy-phone`)}${t(`mail`,`Email`,n.email,`copy-email`)}`}function k(){let t=new Set(n.tags);return`
      <div class="aud-prof__hero">
        ${O(n.name,n.id,`lg`)}
        <div class="aud-prof__who">
          <p class="aud-prof__name">${e(n.name)}</p>
          <p class="aud-prof__city">${C(`pin`)}${n.city?e(n.city):`City not known`}</p>
          ${n.optedOut?`<span class="tag aud-tag-out">${C(`close`)}Opted out</span>`:``}
        </div>
      </div>

      <section class="aud-psec" aria-labelledby="aud-p-contact">
        <div class="aud-psec__head"><h3 id="aud-p-contact">Contact details</h3>
          ${v?``:`<button type="button" class="btn btn--ghost btn--sm" data-act="edit">${C(`edit`)}Edit details</button>`}</div>
        ${E()}
      </section>

      <dl class="aud-pstats">
        <div class="stat"><dt class="stat__label">Messages</dt><dd class="stat__value">${h(n.messages)}</dd></div>
        <div class="stat"><dt class="stat__label">Member since</dt><dd class="stat__value aud-pstats__sm">${re(n.createdAt,!0)}</dd></div>
        <div class="stat"><dt class="stat__label">Last active</dt><dd class="stat__value aud-pstats__sm">${g(n.lastActive)}</dd></div>
      </dl>

      <section class="aud-psec" aria-labelledby="aud-p-ch">
        <div class="aud-psec__head"><h3 id="aud-p-ch">Channel opt-ins</h3></div>
        <ul class="aud-opts">
          ${N.map(e=>`<li class="aud-opt"><span class="ch ch--${e}" aria-hidden="true"><i></i>${u[e]}</span>
            ${d(`aud-opt-${e}`,n.channels.includes(e),`${u[e]} messages`)}</li>`).join(``)}
        </ul>
      </section>

      <section class="aud-psec" aria-labelledby="aud-p-tags">
        <div class="aud-psec__head"><h3 id="aud-p-tags">Tags</h3></div>
        <ul class="aud-ptags">${w()}</ul>
        ${n.tags.length?``:`<p class="muted aud-ptags__none">No tags yet.</p>`}
        <div class="aud-tagadd">
          <label class="sr-only" for="aud-tag-in">Add a tag</label>
          <input id="aud-tag-in" class="input" list="aud-tag-dl" maxlength="24" placeholder="Add a tag and press Enter" autocomplete="off">
          <datalist id="aud-tag-dl">${r.filter(e=>!t.has(e)).map(t=>`<option value="${e(t)}"></option>`).join(``)}</datalist>
          <button type="button" class="btn btn--ghost" data-act="tag">${C(`plus`)}Add</button>
        </div>
      </section>

      <section class="aud-psec" aria-labelledby="aud-p-convo">
        <div class="aud-psec__head"><h3 id="aud-p-convo">Latest conversation</h3></div>
        ${T()}
      </section>

      <section class="aud-psec aud-psec--out" aria-labelledby="aud-p-out">
        <div class="aud-opt">
          <span><span class="aud-opt__t" id="aud-p-out">Opted out</span><span class="field__hint">${n.optedOut?`Convoya won’t send this contact any campaign or automation.`:`Turn on if they asked to stop hearing from you.`}</span></span>
          ${d(`aud-opt-out`,n.optedOut,`Opted out of all messages`)}
        </div>
      </section>

      <div class="aud-pdanger">
        <button type="button" class="btn btn--ghost aud-del" data-act="delete">${C(`trash`)}Delete contact</button>
      </div>`}function A(e){S.innerHTML=k(),e&&S.querySelector(e)?.focus()}let M=e=>{a(`contacts`),A(e)};function P(){let e=o(`#aud-tag-in`,S),t=e.value.trim().replace(/\s+/g,` `);if(!t){e.focus();return}let i=r.find(e=>e.toLowerCase()===t.toLowerCase())??t[0].toUpperCase()+t.slice(1);if(n.tags.includes(i)){D.fromTo(e,{x:-6},{x:0,duration:p(.4),ease:`elastic.out(1, 0.3)`,clearProps:`transform`}),l(`${m(n.name)} is already tagged “${i}”.`);return}n.tags.push(i),M(`#aud-tag-in`);let a=S.querySelector(`.aud-ptag[data-tag="${CSS.escape(i)}"]`);a&&D.fromTo(a,{scale:.6,opacity:0},{scale:1,opacity:1,duration:p(.45),ease:`back.out(2)`,clearProps:`transform,opacity`})}async function F(e,r){switch(e){case`copy-phone`:case`copy-email`:{let t=e===`copy-phone`?n.phone:n.email;j(r);try{await navigator.clipboard.writeText(t),r.innerHTML=C(`check`),r.setAttribute(`aria-label`,`Copied`),setTimeout(()=>{r.innerHTML=C(`copy`),r.setAttribute(`aria-label`,`Copy ${e===`copy-phone`?`phone`:`email`}`)},1600),l(`Copied`)}catch{l(`Couldn’t copy. Select the text and copy it instead.`)}return}case`edit`:v=!0,A(`#aud-ed-name`);return;case`edit-cancel`:v=!1,A(`[data-act="edit"]`);return;case`edit-save`:{if(!ne(b.querySelector(`form`)))return;let e=e=>o(`#${e}`,S).value.trim();n.name=e(`aud-ed-name`).replace(/\s+/g,` `),n.phone=e(`aud-ed-phone`),n.email=e(`aud-ed-email`),n.email||(n.channels=n.channels.filter(e=>e!==`email`)),v=!1,o(`.drawer__title`,b).textContent=n.name,M(`[data-act="edit"]`),l(`Contact details saved.`);return}case`untag`:{let e=r.dataset.tag;oe(r.closest(`.aud-ptag`),()=>{n.tags=n.tags.filter(t=>t!==e),M(`#aud-tag-in`)});return}case`tag`:P();return;case`start`:{if(!n.channels[0]||n.optedOut)return;y=!0,A();let e=S.querySelector(`#aud-first-msg`);e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length));return}case`start-cancel`:y=!1,A(`[data-act="start"]`);return;case`start-send`:{let e=n.channels[0];if(!e||n.optedOut)return;let r=o(`#aud-first-msg`,S);if(r.value=r.value.trim(),!ne(b.querySelector(`form`)))return;let c={id:s(`v`),contactId:n.id,channel:e,unread:0,starred:!1,archived:!1,assignee:`m1`,messages:[{id:s(`m`),from:`me`,text:r.value,at:Date.now(),status:`sent`,author:m(i.settings.profile.name)}]};i.conversations.unshift(c),n.messages+=1,n.lastActive=Date.now(),a(`conversations`,`contacts`),t(`#/inbox/${c.id}`);return}case`delete`:{let e=i.conversations.filter(e=>e.contactId===n.id).length;if(!await ee(`Delete ${n.name}?`,`${n.name}${e?` and ${e} ${e===1?`conversation`:`conversations`}`:``} will be removed from Convoya. This can’t be undone.`,`Delete contact`))return;let t=n.name;i.contacts=i.contacts.filter(e=>e.id!==n.id),i.conversations=i.conversations.filter(e=>e.contactId!==n.id),f(),a(`contacts`,`conversations`),l(`Deleted ${t}.`);return}}}return ae({title:n.name,body:`<div class="aud-prof"></div>`,onOpen(e,t){b=e,f=t,b.classList.add(`aud-drawer`),S=o(`.aud-prof`,b),A(),b.querySelector(`form`).addEventListener(`submit`,e=>e.preventDefault()),S.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`);t&&!t.disabled&&F(t.dataset.act,t)}),S.addEventListener(`keydown`,e=>{let t=e.target;e.key===`Enter`&&(t.id===`aud-tag-in`?(e.preventDefault(),P()):t.closest(`.aud-edit`)&&t.tagName===`INPUT`&&(e.preventDefault(),F(`edit-save`,t)))}),ie(S,(e,t)=>{if(e===`aud-opt-out`){n.optedOut=t,M(`#aud-opt-out`),l(t?`${m(n.name)} is opted out.`:`${m(n.name)} is opted back in.`);return}let r=e.replace(`aud-opt-`,``);if(t&&r===`email`&&!n.email){o(`#${e}`,S).setAttribute(`aria-checked`,`false`),l(`Add an email address first.`);return}n.channels=t?N.filter(e=>e===r||n.channels.includes(e)):n.channels.filter(e=>e!==r),M(`#${e}`)}),_(`.drawer__head .icon-btn`,b)[0]?.focus()}}).then(c),()=>f()}var F=12,I=[`sms`,`whatsapp`,`email`],L={seg:`all`,tags:new Set,q:``,ch:``,sort:{key:`last`,dir:-1},page:1},R=new Set,z=null,B,V=!1,H=null,U=(e,t)=>t===`all`?!0:f.find(e=>e.id===t).test(e),W=e=>i.contacts.filter(t=>U(t,e)).length;function G(e){if(!U(e,L.seg)||L.ch&&!e.channels.includes(L.ch))return!1;for(let t of L.tags)if(!e.tags.includes(t))return!1;let t=L.q.trim().toLowerCase();if(!t||`${e.name} ${e.email}`.toLowerCase().includes(t)||e.phone.toLowerCase().includes(t))return!0;let n=t.replace(/\D/g,``);return n.length>=3&&e.phone.replace(/\D/g,``).includes(n)}function K(){let{key:e,dir:t}=L.sort;return i.contacts.filter(G).sort((n,r)=>(e===`name`?n.name.localeCompare(r.name):e===`last`?n.lastActive-r.lastActive:n.messages-r.messages)*t||n.name.localeCompare(r.name))}var q=e=>Math.max(1,Math.ceil(e/F));function le(e){return e.length?`<span class="aud-dots">${I.filter(t=>e.includes(t)).map(e=>`<i class="aud-dot aud-dot--${e}" title="${u[e]}"></i>`).join(``)}<span class="sr-only">${e.map(e=>u[e]).join(`, `)}</span><span class="aud-dots__txt" aria-hidden="true">${e.map(e=>u[e]).join(` · `)}</span></span>`:`<span class="aud-none-ch">None</span>`}function J(t){let n=t.tags.map(t=>`<span class="tag${t===`VIP`?` tag--vip`:``}">${e(t)}</span>`);return t.optedOut&&n.unshift(`<span class="tag aud-tag-out">${C(`close`)}Opted out</span>`),n.length?`<span class="aud-tags-cell">${n.join(``)}</span>`:`<span class="muted">—</span>`}function ue(t){let n=L.q.trim(),r=R.has(t.id);return`<tr data-key="${t.id}" class="aud-row${t.optedOut?` is-out`:``}${r?` is-sel`:``}">
    <td class="aud-c-cb"><input type="checkbox" class="aud-cb" data-id="${t.id}" aria-label="Select ${e(t.name)}"${r?` checked`:``}>${t.id===z?`<i class="aud-flash" aria-hidden="true"></i>`:``}</td>
    <td class="aud-c-name"><div class="aud-who">${O(t.name,t.id)}<div class="aud-who__txt">
      <a class="aud-who__name" href="#/audience/${t.id}">${A(t.name,n)}</a>
      <span class="aud-who__mail">${t.email?A(t.email,n):`No email`}</span></div></div></td>
    <td class="aud-c-phone"><span class="aud-k">Phone</span>${A(t.phone,n)}</td>
    <td class="aud-c-ch">${le(t.channels)}</td>
    <td class="aud-c-tags">${J(t)}</td>
    <td class="aud-c-last"><span class="aud-k">Active</span>${g(t.lastActive)}</td>
    <td class="aud-c-msg num">${h(t.messages)}<span class="aud-k">messages</span></td>
  </tr>`}var Y=[];function de(){_(`.aud-seg`,B).forEach(e=>{let t=e.dataset.seg;t===L.seg?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`);let n=o(`.aud-seg__n`,e);V&&v(n,W(t),{duration:.6})}),_(`.aud-tag`,B).forEach(e=>{let t=e.dataset.tag;e.setAttribute(`aria-pressed`,String(L.tags.has(t))),o(`span`,e).textContent=String(i.contacts.filter(e=>e.tags.includes(t)).length)})}function X(e=`none`){let t=K(),n=t.length;L.page=Math.min(L.page,q(n));let r=(L.page-1)*F;Y=t.slice(r,r+F);let i=o(`tbody`,B),a=()=>{i.innerHTML=Y.map(ue).join(``)};e===`flip`?S(i,a):a(),e===`enter`&&T(_(`tr`,i),{y:10,stagger:.03,delay:.1});let s=o(`.aud-none`,B);if(s.hidden=n>0,o(`.aud-table`,B).classList.toggle(`is-empty`,n===0),n||(s.innerHTML=b(`No contacts match`,L.q?`Nothing matches “${L.q}” in this view. Try a different spelling or clear the filters.`:`Try another segment or clear the tag and channel filters.`,`users`,`<button type="button" class="btn btn--ghost btn--sm" data-act="clear-filters">Clear filters</button>`)),_(`th[data-sortable]`,B).forEach(e=>{e.dataset.sortable===L.sort.key?e.setAttribute(`aria-sort`,L.sort.dir>0?`ascending`:`descending`):e.removeAttribute(`aria-sort`)}),o(`.aud-range`,B).textContent=n?`Showing ${h(r+1)}–${h(r+Y.length)} of ${h(n)}`:`Showing 0 contacts`,o(`#aud-count`,B).textContent=`${h(n)} ${n===1?`contact`:`contacts`}`,fe(n),Q(),z&&Y.some(e=>e.id===z)){let e=B.querySelector(`.aud-flash`);e&&D.fromTo(e,{opacity:1},{opacity:0,duration:p(2.4),delay:p(.4),ease:`power2.in`}),z=null}}function fe(e){let t=q(e),n=L.page,r=[];for(let e=1;e<=t;e++)e===1||e===t||Math.abs(e-n)<=1?r.push(e):r[r.length-1]!==`…`&&r.push(`…`);o(`.aud-pages`,B).innerHTML=`
    <button type="button" class="btn btn--ghost btn--sm" data-page="${n-1}" ${n<=1?`disabled`:``}>${C(`back`)}<span class="aud-pages__lbl">Prev</span></button>
    ${r.map(e=>e===`…`?`<span class="aud-pages__gap" aria-hidden="true">…</span>`:`<button type="button" class="aud-pnum" data-page="${e}" ${e===n?`aria-current="page"`:``} aria-label="Page ${e}">${e}</button>`).join(``)}
    <button type="button" class="btn btn--ghost btn--sm" data-page="${n+1}" ${n>=t?`disabled`:``}><span class="aud-pages__lbl">Next</span>${C(`chevron`)}</button>`,o(`.aud-pages`,B).hidden=t<=1}function Z(e=`none`){de(),X(e)}var pe=!1;function Q(){for(let e of R)c(e)||R.delete(e);let e=o(`#aud-all`,B),t=Y.filter(e=>R.has(e.id)).length;e.checked=Y.length>0&&t===Y.length,e.indeterminate=t>0&&t<Y.length,_(`tbody tr`,B).forEach(e=>{let t=R.has(e.dataset.key);e.classList.toggle(`is-sel`,t);let n=e.querySelector(`.aud-cb`);n&&(n.checked=t)});let n=o(`.aud-bulk`,B);o(`.aud-bulk__n b`,B).textContent=h(R.size);let r=R.size>0;if(r!==pe)if(pe=r,D.killTweensOf(n),r)n.hidden=!1,D.fromTo(n,{y:40,opacity:0},{y:0,opacity:1,duration:p(.45),ease:`back.out(1.5)`,clearProps:`transform`});else{let e=n.contains(document.activeElement);D.to(n,{y:30,opacity:0,duration:p(.22),ease:`power2.in`,onComplete:()=>{n.hidden=!0,D.set(n,{clearProps:`transform,opacity`})}}),e&&o(`#aud-all`,B).focus()}}function me(){R.clear(),Q()}function he(e){return[[`Name`,`Phone`,`Email`,`City`,`Channels`,`Tags`,`Last active`,`Messages`,`Opted out`],...e.map(e=>[e.name,e.phone,e.email,e.city,e.channels.map(e=>u[e]).join(`; `),e.tags.join(`; `),new Date(e.lastActive).toISOString().slice(0,10),e.messages,e.optedOut?`Yes`:`No`])]}var ge=()=>new Date().toISOString().slice(0,10);async function _e(e,t){let n=i.contacts.filter(e=>R.has(e.id));if(n.length){if(e===`clear`)return me();if(e===`export`){E(`oakline-contacts-selected-${ge()}.csv`,he(n)),l(`Exported ${h(n.length)} ${n.length===1?`contact`:`contacts`}.`);return}if(e===`tag`){M(t,r.map(e=>({label:e,icon:`tag`,run:()=>{let t=0;n.forEach(n=>{n.tags.includes(e)||(n.tags.push(e),t++)}),a(`contacts`),l(t?`Tagged ${h(t)} ${t===1?`contact`:`contacts`} “${e}”.`:`All ${h(n.length)} already have “${e}”.`)}})));return}if(e===`delete`){let e=n.length;if(!await ee(`Delete ${h(e)} ${e===1?`contact`:`contacts`}?`,`${e===1?n[0].name:`${h(e)} contacts`} and their conversations will be removed from Convoya. This can’t be undone.`,`Delete ${h(e)}`))return;let t=new Set(n.map(e=>e.id)),r=_(`tbody tr`,B).filter(e=>t.has(e.dataset.key));D.to(r,{opacity:0,x:-12,duration:p(.25),ease:`power2.in`,stagger:k?0:.02,onComplete:()=>{i.contacts=i.contacts.filter(e=>!t.has(e.id)),i.conversations=i.conversations.filter(e=>!t.has(e.contactId)),R.clear(),a(`contacts`,`conversations`),l(`Deleted ${h(e)} ${e===1?`contact`:`contacts`}.`)}})}}}var ve=`[0-9 +\\(\\)\\-]{7,20}`,ye=e=>/^[0-9 +()\-]{7,20}$/.test(e)&&e.replace(/\D/g,``).length>=7,be=e=>!e||/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);async function xe(){let n=`
    ${x(`aud-new-name`,`Full name`,`<input id="aud-new-name" class="input" required autocomplete="off" maxlength="60" data-error="Enter the contact’s name.">`)}
    <div class="field-row">
      ${x(`aud-new-phone`,`Phone`,`<input id="aud-new-phone" class="input" type="tel" required pattern="${ve}" inputmode="tel" placeholder="+1 (415) 555-0100" data-error="Enter a phone number with at least 7 digits (digits, spaces and + ( ) - only).">`)}
      ${x(`aud-new-email`,`Email (optional)`,`<input id="aud-new-email" class="input" type="email" placeholder="name@example.com" data-error="Enter a valid email, like name@example.com.">`)}
    </div>
    <fieldset class="aud-fs">
      <legend class="field__label">Channels they agreed to</legend>
      <div class="aud-checks">
        ${I.map((e,t)=>`<label class="check aud-chk"><input type="checkbox" name="ch" value="${e}"${t===0?` id="aud-new-ch" checked`:``}><span class="ch ch--${e}"><i></i>${u[e]}</span></label>`).join(``)}
      </div>
      <p class="field__error" id="aud-new-ch-err" role="alert" hidden></p>
    </fieldset>
    <fieldset class="aud-fs">
      <legend class="field__label">Tags</legend>
      <div class="aud-checks">
        ${r.map(t=>`<label class="check aud-chk"><input type="checkbox" name="tag" value="${e(t)}">${e(t)}</label>`).join(``)}
      </div>
    </fieldset>`,s=null;if(await y({title:`Add contact`,body:n,actions:[{label:`Cancel`,value:`cancel`},{label:`Add contact`,value:`save`,kind:`primary`,submit:!0}],onOpen(e){let t=o(`#aud-new-ch`,e),n=()=>{let n=_(`input[name="ch"]`,e).some(e=>e.checked);t.setCustomValidity(n?``:`Pick at least one channel.`)};e.addEventListener(`change`,e=>{e.target.name===`ch`&&n()}),n()},onAction(e,t){if(e!==`save`)return;let n=e=>o(`#${e}`,t).value.trim(),r=Date.now();s={id:Se(),name:n(`aud-new-name`).replace(/\s+/g,` `),phone:n(`aud-new-phone`),email:n(`aud-new-email`),city:``,tags:_(`input[name="tag"]:checked`,t).map(e=>e.value),channels:_(`input[name="ch"]:checked`,t).map(e=>e.value),createdAt:r,lastActive:r,messages:0,optedOut:!1}}}),!s)return;let c=s;i.contacts.unshift(c),Ce(c.id),a(`contacts`),l(`Added ${c.name}.`,{label:`View`,run:()=>t(`#/audience/${c.id}`)})}function Se(){return`c${i.contacts.reduce((e,t)=>Math.max(e,Number(t.id.replace(/\D/g,``))||0),0)+1}`}function Ce(e){let t=c(e);if(!t)return;G(t)||(L.seg=`all`,L.tags.clear(),L.q=``,L.ch=``,$());let n=K().findIndex(t=>t.id===e);L.page=Math.floor(Math.max(0,n)/F)+1,z=e}function $(){o(`#aud-q`,B).value=L.q,o(`#aud-ch`,B).value=L.ch}function we(e){let t=[],n=[],r=``,i=!1;for(let a=0;a<e.length;a++){let o=e[a];i?o===`"`?e[a+1]===`"`?(r+=`"`,a++):i=!1:r+=o:o===`"`?i=!0:o===`,`||o===`;`?(n.push(r),r=``):o===`
`||o===`\r`?(o===`\r`&&e[a+1]===`
`&&a++,n.push(r),t.push(n),n=[],r=``):r+=o}return(r||n.length)&&(n.push(r),t.push(n)),t.filter(e=>e.some(e=>e.trim()))}function Te(e){let t=we(e.replace(/^﻿/,``));if(t.length<2){l(`That file has no contacts in it. Use a header row: name, phone, email.`);return}let n=t[0].map(e=>e.trim().toLowerCase()),r=e=>n.findIndex(t=>t===e||t.startsWith(e)),o=r(`name`),s=r(`phone`),c=r(`email`);if(o<0||s<0){l(`Couldn’t find name and phone columns. The first row should read: name, phone, email.`);return}let u=new Set(i.contacts.map(e=>e.phone.replace(/\D/g,``))),d=Number(Se().slice(1)),f=Date.now(),p=[],m=0;t.slice(1).forEach(e=>{let t=(e[o]??``).trim().replace(/\s+/g,` `),n=(e[s]??``).trim(),r=c>=0?(e[c]??``).trim():``,i=n.replace(/\D/g,``);if(!t||!ye(n)||!be(r)||u.has(i)){m++;return}u.add(i),p.push({id:`c${d++}`,name:t,phone:n,email:r,city:``,tags:[],channels:r?[`sms`,`email`]:[`sms`],createdAt:f,lastActive:f,messages:0,optedOut:!1})}),p.length&&(i.contacts.unshift(...p),Ce(p[0].id),a(`contacts`)),l(`Imported ${h(p.length)}, skipped ${h(m)}.`)}function Ee(e){if(H&&H.id!==e){let e=H;H=null,e.close()}if(!e||H)return;let n=c(e);if(!n){l(`That contact no longer exists.`),t(`#/audience`);return}H={id:e,close:P(n,()=>{H?.id===e&&(H=null),location.hash.startsWith(`#/audience/`)&&t(`#/audience`)})}}function De(i){B=i,B.innerHTML=`<div class="page aud">
    <div class="aud-grid">
      <section class="card aud-segs" aria-labelledby="aud-segs-h">
        <div class="card__head"><h2 class="card__title" id="aud-segs-h">${C(`users`)}Segments</h2></div>
        <ul class="aud-seglist">
          ${f.map(t=>`<li><button type="button" class="aud-seg" data-seg="${t.id}"><span class="aud-seg__name">${e(t.name)}</span><span class="aud-seg__n">${W(t.id)}</span></button></li>`).join(``)}
        </ul>
        <h3 class="aud-sub" id="aud-tags-h">Tags</h3>
        <div class="chips aud-tagchips" role="group" aria-labelledby="aud-tags-h">
          ${r.map(t=>`<button type="button" class="aud-tag" data-tag="${e(t)}" aria-pressed="false">${e(t)}<span>0</span></button>`).join(``)}
        </div>
      </section>

      <section class="card aud-main" aria-labelledby="aud-main-h">
        <div class="card__head"><h2 class="card__title" id="aud-main-h">Contacts</h2><span class="card__aside" id="aud-count" aria-live="polite"></span></div>
        <div class="toolbar aud-tools">
          <div class="find aud-find"><label class="sr-only" for="aud-q">Search contacts</label>${C(`search`)}<input id="aud-q" class="input" type="search" placeholder="Name, email or phone" autocomplete="off"></div>
          <label class="sr-only" for="aud-ch">Channel</label>
          <select id="aud-ch" class="select aud-chsel"><option value="">Any channel</option>${I.map(e=>`<option value="${e}">${u[e]}</option>`).join(``)}</select>
          <span class="toolbar__grow"></span>
          <div class="aud-tools__btns">
            <button type="button" class="btn btn--ghost" id="aud-export">${C(`download`)}Export</button>
            <button type="button" class="btn btn--ghost" id="aud-import">${C(`archive`)}Import CSV</button>
            <input type="file" id="aud-file" accept=".csv,text/csv" class="sr-only" tabindex="-1" aria-hidden="true">
            <button type="button" class="btn btn--accent" id="aud-add">${C(`plus`)}Add contact</button>
          </div>
        </div>
        <div class="aud-tablebox">
          <table class="table aud-table">
            <caption class="sr-only">Contacts. Select a name to open the profile.</caption>
            <thead><tr>
              <th scope="col" class="aud-c-cb"><input type="checkbox" id="aud-all" aria-label="Select all contacts on this page"></th>
              <th scope="col" class="aud-c-name" data-sortable="name"><button type="button" class="sort" data-sort="name">Name${C(`down`)}</button></th>
              <th scope="col" class="aud-c-phone">Phone</th>
              <th scope="col" class="aud-c-ch">Channels</th>
              <th scope="col" class="aud-c-tags">Tags</th>
              <th scope="col" class="aud-c-last" data-sortable="last"><button type="button" class="sort" data-sort="last">Last active${C(`down`)}</button></th>
              <th scope="col" class="aud-c-msg num" data-sortable="messages"><button type="button" class="sort" data-sort="messages">Messages${C(`down`)}</button></th>
            </tr></thead>
            <tbody></tbody>
          </table>
          <div class="aud-none" hidden></div>
        </div>
        <div class="aud-foot">
          <p class="aud-range" aria-live="polite"></p>
          <nav class="aud-pages" aria-label="Contact pages"></nav>
        </div>
        <div class="aud-bulk" role="region" aria-label="Bulk actions" hidden>
          <span class="aud-bulk__n"><b>0</b> selected</span>
          <span class="aud-bulk__acts">
            <button type="button" class="aud-bulk__btn" data-bulk="tag" aria-haspopup="menu" aria-expanded="false">${C(`tag`)}Add tag</button>
            <button type="button" class="aud-bulk__btn" data-bulk="export">${C(`download`)}Export</button>
            <button type="button" class="aud-bulk__btn aud-bulk__btn--danger" data-bulk="delete">${C(`trash`)}Delete</button>
          </span>
          <button type="button" class="aud-bulk__x" data-bulk="clear" aria-label="Clear selection (Escape)">${C(`close`)}</button>
        </div>
      </section>
    </div>
  </div>`,o(`.aud-seglist`,B).addEventListener(`click`,e=>{let t=e.target.closest(`.aud-seg`);!t||t.dataset.seg===L.seg||(L.seg=t.dataset.seg,L.page=1,j(t),Z(`flip`))}),o(`.aud-tagchips`,B).addEventListener(`click`,e=>{let t=e.target.closest(`.aud-tag`);if(!t)return;let n=t.dataset.tag;L.tags.has(n)?L.tags.delete(n):L.tags.add(n),L.page=1,j(t),Z(`flip`)});let a=0;o(`#aud-q`,B).addEventListener(`input`,e=>{clearTimeout(a),a=window.setTimeout(()=>{L.q=e.target.value,L.page=1,X(`flip`)},120)}),o(`#aud-ch`,B).addEventListener(`change`,e=>{L.ch=e.target.value,L.page=1,X(`flip`)}),o(`#aud-export`,B).addEventListener(`click`,()=>{let e=K();if(!e.length){l(`Nothing to export — no contacts match these filters.`);return}E(`oakline-contacts-${ge()}.csv`,he(e)),l(`Exported ${h(e.length)} ${e.length===1?`contact`:`contacts`}.`)});let s=o(`#aud-file`,B);o(`#aud-import`,B).addEventListener(`click`,()=>s.click()),s.addEventListener(`change`,async()=>{let e=s.files?.[0];if(s.value=``,e)try{Te(await e.text())}catch{l(`Couldn’t read that file. Save it as CSV (comma separated) and try again.`)}}),o(`#aud-add`,B).addEventListener(`click`,xe),o(`thead`,B).addEventListener(`click`,e=>{let t=e.target.closest(`[data-sort]`);if(!t)return;let n=t.dataset.sort;L.sort.key===n?L.sort.dir*=-1:L.sort={key:n,dir:n===`name`?1:-1},X(`flip`)}),o(`#aud-all`,B).addEventListener(`change`,e=>{let t=e.target.checked;Y.forEach(e=>t?R.add(e.id):R.delete(e.id)),Q()});let d=o(`tbody`,B);d.addEventListener(`change`,e=>{let t=e.target.closest(`.aud-cb`);t&&(t.checked?R.add(t.dataset.id):R.delete(t.dataset.id),Q())}),d.addEventListener(`click`,e=>{let n=e.target;if(n.closest(`a, button, input, label`)||getSelection()?.toString())return;let r=n.closest(`tr[data-key]`);if(r){if(n.closest(`.aud-c-cb`)){r.querySelector(`.aud-cb`).click();return}t(`#/audience/${r.dataset.key}`)}}),o(`.aud-tablebox`,B).addEventListener(`click`,e=>{e.target.closest(`[data-act="clear-filters"]`)&&(L.seg=`all`,L.tags.clear(),L.q=``,L.ch=``,L.page=1,$(),Z(`flip`),o(`#aud-q`,B).focus())}),o(`.aud-pages`,B).addEventListener(`click`,e=>{let t=e.target.closest(`[data-page]`);if(!t||t.disabled)return;L.page=Number(t.dataset.page);let n=t.classList.contains(`aud-pnum`),r=t.textContent?.trim();X(`enter`),(n?B.querySelector(`.aud-pnum[aria-current="page"]`):_(`.aud-pages .btn`,B).find(e=>e.textContent?.trim()===r&&!e.disabled)??B.querySelector(`.aud-pnum[aria-current="page"]`))?.focus();let i=o(`.aud-main`,B);i.getBoundingClientRect().top<0&&i.scrollIntoView({behavior:k?`auto`:`smooth`,block:`start`})}),o(`.aud-bulk`,B).addEventListener(`click`,e=>{let t=e.target.closest(`[data-bulk]`);t&&_e(t.dataset.bulk,t)}),document.addEventListener(`keydown`,e=>{e.key!==`Escape`||e.defaultPrevented||B.hidden||!R.size||document.querySelector(`dialog[open]`)||document.querySelector(`.menu`)||e.target.matches?.(`input[type="search"]`)&&e.target.value||me()}),n(`contacts`,()=>{if(Z(`flip`),w(),H&&!c(H.id)){let e=H;H=null,e.close()}}),n(`conversations`,()=>{}),Z(`none`)}function Oe(){T(_(`.card`,B),{y:22,stagger:.08}),T(_(`tbody tr`,B),{y:10,stagger:.03,delay:.18}),V||(V=!0,_(`.aud-seg`,B).forEach((e,t)=>{let n=o(`.aud-seg__n`,e);D.delayedCall(p(.15+t*.05),()=>v(n,W(e.dataset.seg),{from:0,duration:1}))}))}var ke={title:`Audience`,sub:()=>{let e=i.contacts.length,t=i.contacts.filter(e=>!e.optedOut).length;return`${h(e)} contacts · ${h(t)} opted in`},mount:De,enter({params:e,same:t}){t||(Z(`none`),Oe()),Ee(e[0])},leave(){if(H){let e=H;H=null,e.close()}}};export{ke as page,J as tagsHTML};