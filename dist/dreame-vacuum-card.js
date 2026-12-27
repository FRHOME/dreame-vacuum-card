var Ve=globalThis,qe=Ve.ShadowRoot&&(Ve.ShadyCSS===void 0||Ve.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,bt=Symbol(),Qt=new WeakMap,Me=class{constructor(o,e,t){if(this._$cssResult$=!0,t!==bt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=o,this.t=e}get styleSheet(){let o=this.o,e=this.t;if(qe&&o===void 0){let t=e!==void 0&&e.length===1;t&&(o=Qt.get(e)),o===void 0&&((this.o=o=new CSSStyleSheet).replaceSync(this.cssText),t&&Qt.set(e,o))}return o}toString(){return this.cssText}},ei=i=>new Me(typeof i=="string"?i:i+"",void 0,bt),L=(i,...o)=>{let e=i.length===1?i[0]:o.reduce((t,n,r)=>t+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+i[r+1],i[0]);return new Me(e,i,bt)},ti=(i,o)=>{if(qe)i.adoptedStyleSheets=o.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of o){let t=document.createElement("style"),n=Ve.litNonce;n!==void 0&&t.setAttribute("nonce",n),t.textContent=e.cssText,i.appendChild(t)}},_t=qe?i=>i:i=>i instanceof CSSStyleSheet?(o=>{let e="";for(let t of o.cssRules)e+=t.cssText;return ei(e)})(i):i;var{is:Ao,defineProperty:Ro,getOwnPropertyDescriptor:To,getOwnPropertyNames:Co,getOwnPropertySymbols:No,getPrototypeOf:Po}=Object,Ue=globalThis,ii=Ue.trustedTypes,Ho=ii?ii.emptyScript:"",Oo=Ue.reactiveElementPolyfillSupport,Ee=(i,o)=>i,vt={toAttribute(i,o){switch(o){case Boolean:i=i?Ho:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,o){let e=i;switch(o){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},ni=(i,o)=>!Ao(i,o),oi={attribute:!0,type:String,converter:vt,reflect:!1,useDefault:!1,hasChanged:ni};Symbol.metadata??=Symbol("metadata"),Ue.litPropertyMetadata??=new WeakMap;var K=class extends HTMLElement{static addInitializer(o){this._$Ei(),(this.l??=[]).push(o)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(o,e=oi){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(o)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(o,e),!e.noAccessor){let t=Symbol(),n=this.getPropertyDescriptor(o,t,e);n!==void 0&&Ro(this.prototype,o,n)}}static getPropertyDescriptor(o,e,t){let{get:n,set:r}=To(this.prototype,o)??{get(){return this[e]},set(s){this[e]=s}};return{get:n,set(s){let c=n?.call(this);r?.call(this,s),this.requestUpdate(o,c,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(o){return this.elementProperties.get(o)??oi}static _$Ei(){if(this.hasOwnProperty(Ee("elementProperties")))return;let o=Po(this);o.finalize(),o.l!==void 0&&(this.l=[...o.l]),this.elementProperties=new Map(o.elementProperties)}static finalize(){if(this.hasOwnProperty(Ee("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ee("properties"))){let e=this.properties,t=[...Co(e),...No(e)];for(let n of t)this.createProperty(n,e[n])}let o=this[Symbol.metadata];if(o!==null){let e=litPropertyMetadata.get(o);if(e!==void 0)for(let[t,n]of e)this.elementProperties.set(t,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(o){let e=[];if(Array.isArray(o)){let t=new Set(o.flat(1/0).reverse());for(let n of t)e.unshift(_t(n))}else o!==void 0&&e.push(_t(o));return e}static _$Eu(o,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof o=="string"?o.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(o=>this.enableUpdating=o),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(o=>o(this))}addController(o){(this._$EO??=new Set).add(o),this.renderRoot!==void 0&&this.isConnected&&o.hostConnected?.()}removeController(o){this._$EO?.delete(o)}_$E_(){let o=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(o.set(t,this[t]),delete this[t]);o.size>0&&(this._$Ep=o)}createRenderRoot(){let o=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ti(o,this.constructor.elementStyles),o}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(o=>o.hostConnected?.())}enableUpdating(o){}disconnectedCallback(){this._$EO?.forEach(o=>o.hostDisconnected?.())}attributeChangedCallback(o,e,t){this._$AK(o,t)}_$ET(o,e){let t=this.constructor.elementProperties.get(o),n=this.constructor._$Eu(o,t);if(n!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:vt).toAttribute(e,t.type);this._$Em=o,r==null?this.removeAttribute(n):this.setAttribute(n,r),this._$Em=null}}_$AK(o,e){let t=this.constructor,n=t._$Eh.get(o);if(n!==void 0&&this._$Em!==n){let r=t.getPropertyOptions(n),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:vt;this._$Em=n;let c=s.fromAttribute(e,r.type);this[n]=c??this._$Ej?.get(n)??c,this._$Em=null}}requestUpdate(o,e,t,n=!1,r){if(o!==void 0){let s=this.constructor;if(n===!1&&(r=this[o]),t??=s.getPropertyOptions(o),!((t.hasChanged??ni)(r,e)||t.useDefault&&t.reflect&&r===this._$Ej?.get(o)&&!this.hasAttribute(s._$Eu(o,t))))return;this.C(o,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(o,e,{useDefault:t,reflect:n,wrapped:r},s){t&&!(this._$Ej??=new Map).has(o)&&(this._$Ej.set(o,s??e??this[o]),r!==!0||s!==void 0)||(this._$AL.has(o)||(this.hasUpdated||t||(e=void 0),this._$AL.set(o,e)),n===!0&&this._$Em!==o&&(this._$Eq??=new Set).add(o))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let o=this.scheduleUpdate();return o!=null&&await o,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,r]of this._$Ep)this[n]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[n,r]of t){let{wrapped:s}=r,c=this[n];s!==!0||this._$AL.has(n)||c===void 0||this.C(n,void 0,r,c)}}let o=!1,e=this._$AL;try{o=this.shouldUpdate(e),o?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw o=!1,this._$EM(),t}o&&this._$AE(e)}willUpdate(o){}_$AE(o){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(o)),this.updated(o)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(o){return!0}update(o){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(o){}firstUpdated(o){}};K.elementStyles=[],K.shadowRootOptions={mode:"open"},K[Ee("elementProperties")]=new Map,K[Ee("finalized")]=new Map,Oo?.({ReactiveElement:K}),(Ue.reactiveElementVersions??=[]).push("2.1.2");var St=globalThis,ri=i=>i,je=St.trustedTypes,si=je?je.createPolicy("lit-html",{createHTML:i=>i}):void 0,pi="$lit$",Y=`lit$${Math.random().toFixed(9).slice(2)}$`,mi="?"+Y,Io=`<${mi}>`,ee=document,Re=()=>ee.createComment(""),Te=i=>i===null||typeof i!="object"&&typeof i!="function",Mt=Array.isArray,Lo=i=>Mt(i)||typeof i?.[Symbol.iterator]=="function",yt=`[ 	
\f\r]`,Ae=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ai=/-->/g,ci=/>/g,J=RegExp(`>|${yt}(?:([^\\s"'>=/]+)(${yt}*=${yt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),li=/'/g,di=/"/g,hi=/^(?:script|style|textarea|title)$/i,Et=i=>(o,...e)=>({_$litType$:i,strings:o,values:e}),u=Et(1),A=Et(2),Xn=Et(3),te=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),ui=new WeakMap,Q=ee.createTreeWalker(ee,129);function gi(i,o){if(!Mt(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return si!==void 0?si.createHTML(o):o}var Do=(i,o)=>{let e=i.length-1,t=[],n,r=o===2?"<svg>":o===3?"<math>":"",s=Ae;for(let c=0;c<e;c++){let a=i[c],l,d,p=-1,h=0;for(;h<a.length&&(s.lastIndex=h,d=s.exec(a),d!==null);)h=s.lastIndex,s===Ae?d[1]==="!--"?s=ai:d[1]!==void 0?s=ci:d[2]!==void 0?(hi.test(d[2])&&(n=RegExp("</"+d[2],"g")),s=J):d[3]!==void 0&&(s=J):s===J?d[0]===">"?(s=n??Ae,p=-1):d[1]===void 0?p=-2:(p=s.lastIndex-d[2].length,l=d[1],s=d[3]===void 0?J:d[3]==='"'?di:li):s===di||s===li?s=J:s===ai||s===ci?s=Ae:(s=J,n=void 0);let f=s===J&&i[c+1].startsWith("/>")?" ":"";r+=s===Ae?a+Io:p>=0?(t.push(l),a.slice(0,p)+pi+a.slice(p)+Y+f):a+Y+(p===-2?c:f)}return[gi(i,r+(i[e]||"<?>")+(o===2?"</svg>":o===3?"</math>":"")),t]},Ce=class i{constructor({strings:o,_$litType$:e},t){let n;this.parts=[];let r=0,s=0,c=o.length-1,a=this.parts,[l,d]=Do(o,e);if(this.el=i.createElement(l,t),Q.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(n=Q.nextNode())!==null&&a.length<c;){if(n.nodeType===1){if(n.hasAttributes())for(let p of n.getAttributeNames())if(p.endsWith(pi)){let h=d[s++],f=n.getAttribute(p).split(Y),g=/([.?@])?(.*)/.exec(h);a.push({type:1,index:r,name:g[2],strings:f,ctor:g[1]==="."?wt:g[1]==="?"?$t:g[1]==="@"?kt:ce}),n.removeAttribute(p)}else p.startsWith(Y)&&(a.push({type:6,index:r}),n.removeAttribute(p));if(hi.test(n.tagName)){let p=n.textContent.split(Y),h=p.length-1;if(h>0){n.textContent=je?je.emptyScript:"";for(let f=0;f<h;f++)n.append(p[f],Re()),Q.nextNode(),a.push({type:2,index:++r});n.append(p[h],Re())}}}else if(n.nodeType===8)if(n.data===mi)a.push({type:2,index:r});else{let p=-1;for(;(p=n.data.indexOf(Y,p+1))!==-1;)a.push({type:7,index:r}),p+=Y.length-1}r++}}static createElement(o,e){let t=ee.createElement("template");return t.innerHTML=o,t}};function ae(i,o,e=i,t){if(o===te)return o;let n=t!==void 0?e._$Co?.[t]:e._$Cl,r=Te(o)?void 0:o._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),r===void 0?n=void 0:(n=new r(i),n._$AT(i,e,t)),t!==void 0?(e._$Co??=[])[t]=n:e._$Cl=n),n!==void 0&&(o=ae(i,n._$AS(i,o.values),n,t)),o}var xt=class{constructor(o,e){this._$AV=[],this._$AN=void 0,this._$AD=o,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(o){let{el:{content:e},parts:t}=this._$AD,n=(o?.creationScope??ee).importNode(e,!0);Q.currentNode=n;let r=Q.nextNode(),s=0,c=0,a=t[0];for(;a!==void 0;){if(s===a.index){let l;a.type===2?l=new Ne(r,r.nextSibling,this,o):a.type===1?l=new a.ctor(r,a.name,a.strings,this,o):a.type===6&&(l=new zt(r,this,o)),this._$AV.push(l),a=t[++c]}s!==a?.index&&(r=Q.nextNode(),s++)}return Q.currentNode=ee,n}p(o){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(o,t,e),e+=t.strings.length-2):t._$AI(o[e])),e++}},Ne=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(o,e,t,n){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=o,this._$AB=e,this._$AM=t,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let o=this._$AA.parentNode,e=this._$AM;return e!==void 0&&o?.nodeType===11&&(o=e.parentNode),o}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(o,e=this){o=ae(this,o,e),Te(o)?o===m||o==null||o===""?(this._$AH!==m&&this._$AR(),this._$AH=m):o!==this._$AH&&o!==te&&this._(o):o._$litType$!==void 0?this.$(o):o.nodeType!==void 0?this.T(o):Lo(o)?this.k(o):this._(o)}O(o){return this._$AA.parentNode.insertBefore(o,this._$AB)}T(o){this._$AH!==o&&(this._$AR(),this._$AH=this.O(o))}_(o){this._$AH!==m&&Te(this._$AH)?this._$AA.nextSibling.data=o:this.T(ee.createTextNode(o)),this._$AH=o}$(o){let{values:e,_$litType$:t}=o,n=typeof t=="number"?this._$AC(o):(t.el===void 0&&(t.el=Ce.createElement(gi(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===n)this._$AH.p(e);else{let r=new xt(n,this),s=r.u(this.options);r.p(e),this.T(s),this._$AH=r}}_$AC(o){let e=ui.get(o.strings);return e===void 0&&ui.set(o.strings,e=new Ce(o)),e}k(o){Mt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,n=0;for(let r of o)n===e.length?e.push(t=new i(this.O(Re()),this.O(Re()),this,this.options)):t=e[n],t._$AI(r),n++;n<e.length&&(this._$AR(t&&t._$AB.nextSibling,n),e.length=n)}_$AR(o=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);o!==this._$AB;){let t=ri(o).nextSibling;ri(o).remove(),o=t}}setConnected(o){this._$AM===void 0&&(this._$Cv=o,this._$AP?.(o))}},ce=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(o,e,t,n,r){this.type=1,this._$AH=m,this._$AN=void 0,this.element=o,this.name=e,this._$AM=n,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=m}_$AI(o,e=this,t,n){let r=this.strings,s=!1;if(r===void 0)o=ae(this,o,e,0),s=!Te(o)||o!==this._$AH&&o!==te,s&&(this._$AH=o);else{let c=o,a,l;for(o=r[0],a=0;a<r.length-1;a++)l=ae(this,c[t+a],e,a),l===te&&(l=this._$AH[a]),s||=!Te(l)||l!==this._$AH[a],l===m?o=m:o!==m&&(o+=(l??"")+r[a+1]),this._$AH[a]=l}s&&!n&&this.j(o)}j(o){o===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,o??"")}},wt=class extends ce{constructor(){super(...arguments),this.type=3}j(o){this.element[this.name]=o===m?void 0:o}},$t=class extends ce{constructor(){super(...arguments),this.type=4}j(o){this.element.toggleAttribute(this.name,!!o&&o!==m)}},kt=class extends ce{constructor(o,e,t,n,r){super(o,e,t,n,r),this.type=5}_$AI(o,e=this){if((o=ae(this,o,e,0)??m)===te)return;let t=this._$AH,n=o===m&&t!==m||o.capture!==t.capture||o.once!==t.once||o.passive!==t.passive,r=o!==m&&(t===m||n);n&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,o),this._$AH=o}handleEvent(o){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,o):this._$AH.handleEvent(o)}},zt=class{constructor(o,e,t){this.element=o,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(o){ae(this,o)}};var Fo=St.litHtmlPolyfillSupport;Fo?.(Ce,Ne),(St.litHtmlVersions??=[]).push("3.3.3");var fi=(i,o,e)=>{let t=e?.renderBefore??o,n=t._$litPart$;if(n===void 0){let r=e?.renderBefore??null;t._$litPart$=n=new Ne(o.insertBefore(Re(),r),r,void 0,e??{})}return n._$AI(i),n};var At=globalThis,I=class extends K{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let o=super.createRenderRoot();return this.renderOptions.renderBefore??=o.firstChild,o}update(o){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(o),this._$Do=fi(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return te}};I._$litElement$=!0,I.finalized=!0,At.litElementHydrateSupport?.({LitElement:I});var Vo=At.litElementPolyfillSupport;Vo?.({LitElement:I});(At.litElementVersions??=[]).push("4.2.2");var bi=L`
  :host {
    display: block;
    --card-accent: var(--state-vacuum-active-color, var(--teal-color, #009688));
    --tile-color: var(--state-inactive-color, #9e9e9e);
    --radius: var(--ha-card-features-border-radius, var(--ha-border-radius-lg, 12px));
  }
  ha-card {
    height: 100%;
    overflow: hidden;
  }
  .card {
    padding: 0 var(--ha-space-3, 12px) var(--ha-space-3, 12px);
    container-type: inline-size;
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    color: var(--primary-text-color);
    -webkit-font-smoothing: antialiased;
  }
  .layout {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-3, 12px);
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    margin: 0;
    padding: 0;
    cursor: pointer;
  }
  button:disabled {
    cursor: not-allowed;
  }
  .muted {
    color: var(--secondary-text-color);
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  [role="button"] {
    cursor: pointer;
    outline: none;
  }
  [role="button"]:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--card-accent);
    outline-offset: 2px;
    border-radius: var(--ha-border-radius-md, 8px);
  }

  /* ---------------------------------------------------------- header (tile) */
  .tile {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 64px;
    padding: var(--ha-space-3, 12px) var(--ha-space-1, 4px) 0;
    box-sizing: border-box;
  }
  .tile-main {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    border-radius: var(--ha-border-radius-md, 8px);
  }
  .tile-icon {
    position: relative;
    flex: none;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--ha-tile-icon-border-radius, var(--ha-border-radius-pill, 9999px));
    color: var(--tile-color);
    --mdc-icon-size: 24px;
  }
  .tile-icon::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--tile-color);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
  }
  @media (hover: hover) and (pointer: fine) {
    .tile-main:hover .tile-icon::before {
      opacity: 0.35;
    }
  }
  .tile-icon > * {
    position: relative;
  }
  .tile-icon .badge {
    position: absolute;
    top: -3px;
    right: -3px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--error-color, #db4437);
    color: var(--text-primary-color, #fff);
    --mdc-icon-size: 12px;
  }
  .tile-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .primary,
  .secondary {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .primary {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 20px;
    letter-spacing: 0.1px;
  }
  .secondary {
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
    letter-spacing: 0.4px;
    color: var(--secondary-text-color);
  }
  .battery {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    height: 32px;
    padding: 0 10px 0 6px;
    border-radius: var(--ha-badge-border-radius, 16px);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
    --mdc-icon-size: 18px;
  }
  .battery ha-icon {
    color: var(--battery-color, var(--secondary-text-color));
  }

  /* ---------------------------------------------------------- alerts */
  .alerts {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
  }
  .alert {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-lg, 12px);
    overflow: hidden;
    --alert-color: var(--info-color, #039be5);
  }
  .alert::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--alert-color);
    opacity: 0.12;
    pointer-events: none;
  }
  .alert > * {
    position: relative;
  }
  .alert > ha-icon {
    flex: none;
    color: var(--alert-color);
  }
  .alert-text {
    flex: 1;
    min-width: 0;
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
  }
  .alert-title {
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .alert.warning {
    --alert-color: var(--warning-color, #ffa600);
  }
  .alert.error {
    --alert-color: var(--error-color, #db4437);
  }
  .alert .text-button {
    align-self: center;
  }

  /* ---------------------------------------------------------- chips */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ha-space-2, 8px);
  }
  .chip {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 12px 0 8px;
    box-sizing: border-box;
    border-radius: var(--ha-badge-border-radius, 16px);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.2;
    white-space: nowrap;
    color: var(--primary-text-color);
    --mdc-icon-size: 18px;
    overflow: hidden;
  }
  .chip ha-icon {
    color: var(--chip-color, var(--secondary-text-color));
  }
  .chip .label {
    color: var(--secondary-text-color);
    font-weight: var(--ha-font-weight-normal, 400);
  }
  .chip.active,
  .chip[aria-pressed="true"] {
    border-color: var(--card-accent);
    --chip-color: var(--card-accent);
  }
  .chip.active::before,
  .chip[aria-pressed="true"]::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--card-accent);
    opacity: 0.14;
  }
  .chip > * {
    position: relative;
  }
  @media (hover: hover) and (pointer: fine) {
    button.chip:hover {
      background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    }
  }

  /* ---------------------------------------------------------- map */
  .map-wrap {
    position: relative;
    border-radius: var(--ha-border-radius-lg, 12px);
    overflow: hidden;
  }
  .map-wrap::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.12;
    pointer-events: none;
  }
  frhome-dreame-card-map {
    width: 100%;
    max-height: 70vh;
  }
  .map-hint {
    position: absolute;
    left: var(--ha-space-2, 8px);
    bottom: var(--ha-space-2, 8px);
    max-width: calc(100% - 16px);
    padding: 4px 10px;
    box-sizing: border-box;
    border-radius: var(--ha-border-radius-pill, 9999px);
    background: var(--card-background-color, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
    pointer-events: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* Controls over the map: they keep the card's height the same in every mode */
  .map-tools {
    position: absolute;
    top: var(--ha-space-2, 8px);
    left: var(--ha-space-2, 8px);
    max-width: calc(100% - 64px);
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .map-rooms {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    gap: 6px;
    padding: var(--ha-space-2, 8px);
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
    /* Fade only on the sides that hide chips (see scroll.ts) */
    --fade-start: 0px;
    --fade-end: 0px;
    -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
    mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
  }
  /* Mouse drag (see scroll.ts): no text selection, a closed hand while dragging */
  .map-rooms {
    user-select: none;
    -webkit-user-select: none;
  }
  .map-rooms[data-dragging],
  .map-rooms[data-dragging] * {
    cursor: grabbing;
  }
  .map-rooms[data-more-start] {
    --fade-start: 32px;
  }
  .map-rooms[data-more-end] {
    --fade-end: 32px;
  }
  .map-rooms::-webkit-scrollbar {
    display: none;
  }
  /* Floor: icon, name (cut when long) and chevron; the native select covers it without popovers */
  .chip.floor {
    /* Of the card, not of the tools row: that one is as wide as its chips */
    max-width: min(200px, 45cqw);
    padding-right: 6px;
    cursor: pointer;
  }
  span.chip.floor {
    padding-right: 12px;
    cursor: default;
  }
  .chip.floor .chip-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chip.floor ha-icon {
    flex: none;
  }
  .chip.floor select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
    font-size: 16px;
  }
  .map-tools .chip,
  .map-rooms .chip {
    flex: none;
    border-color: transparent;
    background: var(--card-background-color, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
  }
  .map-rooms .chip[aria-pressed="true"],
  .map-rooms .chip[aria-current="true"] {
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
  }
  .map-rooms .chip[aria-pressed="true"]::before,
  .map-rooms .chip[aria-current="true"]::before {
    display: none;
  }
  .map-rooms .chip.done {
    color: var(--secondary-text-color);
  }
  .map-rooms .chip.done .order {
    background: var(--success-color, #43a047);
    color: var(--text-primary-color, #fff);
  }
  /* Icons inside the badge take its text color, not the chip's grey icon color */
  .chip .order ha-icon {
    color: inherit;
    --mdc-icon-size: 14px;
  }
  /* A badge with an icon is a circle: the side padding is only for two-digit numbers */
  .chip .order.check {
    width: 18px;
    padding: 0;
  }
  /* Title at the start of the order strip; just the icon on narrow cards */
  .strip-label {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 32px;
    padding: 0 10px 0 8px;
    box-sizing: border-box;
    border-radius: var(--ha-badge-border-radius, 16px);
    background: var(--card-background-color, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
    white-space: nowrap;
    --mdc-icon-size: 18px;
  }
  @container (max-width: 420px) {
    .strip-label {
      padding: 0 7px;
    }
    .strip-label span {
      display: none;
    }
  }
  .chip .order {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    --mdc-icon-size: 12px;
    min-width: 18px;
    height: 18px;
    padding: 0 4px;
    box-sizing: border-box;
    border-radius: 9px;
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
    font-size: var(--ha-font-size-xs, 10px);
    line-height: 18px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .map-rooms .chip[aria-pressed="true"] .order,
  .map-rooms .chip[aria-current="true"] .order {
    background: var(--text-primary-color, #fff);
    color: var(--card-accent);
  }
  .map-placeholder {
    position: relative;
    min-height: 160px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-4, 16px);
    text-align: center;
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 12px);
    --mdc-icon-size: 32px;
  }
  .map-note {
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
  }

  /* ---------------------------------------------------------- segmented modes */
  .segmented {
    position: relative;
    display: flex;
    gap: 4px;
    padding: 4px;
    height: 42px;
    box-sizing: border-box;
    border-radius: var(--radius);
  }
  .segmented::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
  }
  .option {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    padding: 0 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border-radius: calc(var(--radius) - 4px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
    --mdc-icon-size: 18px;
  }
  .option::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--card-accent);
    opacity: 0;
    transition: opacity 80ms ease-in-out;
  }
  @media (hover: hover) and (pointer: fine) {
    .option:hover::before {
      opacity: 0.2;
    }
  }
  .option[aria-checked="true"] {
    color: var(--text-primary-color, #fff);
  }
  .option[aria-checked="true"]::before {
    opacity: 1;
  }
  .option > * {
    position: relative;
  }
  .option span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  @container (max-width: 420px) {
    .option span {
      display: none;
    }
  }

  /* ---------------------------------------------------------- quick settings */
  .quick {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--ha-space-2, 8px);
  }
  @container (max-width: 280px) {
    .quick {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  .quick-item {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    height: 48px;
    padding: 0 10px;
    box-sizing: border-box;
    border-radius: var(--radius);
    overflow: hidden;
  }
  .quick-item::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    pointer-events: none;
    transition: opacity 180ms ease-in-out;
  }
  @media (hover: hover) and (pointer: fine) {
    .quick-item:hover::before {
      opacity: 0.3;
    }
  }
  /* One ring, on the tile, and only for keyboard focus */
  .quick-item:has(:focus-visible) {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .quick-item > * {
    position: relative;
  }
  .quick-label {
    font-size: var(--ha-font-size-xs, 10px);
    letter-spacing: 0.4px;
    color: var(--secondary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .quick-item > .pill {
    position: static;
    max-width: 100%;
    height: 20px;
    padding: 0;
    justify-content: flex-start;
    text-align: start;
  }
  /* The whole tile opens the menu */
  .quick-item > .pill::after {
    content: "";
    position: absolute;
    inset: 0;
  }
  .quick-item > .pill:focus-visible,
  .quick-item > .pill:has(select:focus-visible) {
    outline: none;
    box-shadow: none;
  }
  .quick-item .pill::before {
    display: none;
  }
  .quick-item .pill-value {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .quick-item .stepper {
    height: 22px;
    background: none;
    justify-content: space-between;
  }
  .quick-item .stepper::before {
    display: none;
  }
  .quick-item .stepper button {
    width: 28px;
    height: 22px;
  }
  .quick-item .slider {
    flex: none;
    height: 22px;
    gap: 6px;
  }
  .quick-item .slider input {
    min-width: 0;
    margin: 0;
  }
  .quick-item .slider-value {
    min-width: 24px;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
    white-space: nowrap;
  }
  .slider-value.wide {
    min-width: 68px;
    white-space: nowrap;
  }
  .quick-note {
    grid-column: 1 / -1;
  }

  /* ---------------------------------------------------------- shortcuts strip */
  .shortcuts-strip {
    display: flex;
    gap: var(--ha-space-2, 8px);
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
    user-select: none;
    -webkit-user-select: none;
    --fade-start: 0px;
    --fade-end: 0px;
    -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
    mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
  }
  .shortcuts-strip[data-dragging],
  .shortcuts-strip[data-dragging] * {
    cursor: grabbing;
  }
  .shortcuts-strip[data-more-start] {
    --fade-start: 28px;
  }
  .shortcuts-strip[data-more-end] {
    --fade-end: 28px;
  }
  .shortcuts-strip::-webkit-scrollbar {
    display: none;
  }
  .shortcuts-strip .chip {
    flex: none;
  }

  /* ---------------------------------------------------------- action buttons */
  .actions {
    display: flex;
    gap: var(--ha-space-2, 8px);
  }
  .button {
    position: relative;
    overflow: hidden;
    z-index: 0;
    flex: 1 1 0;
    min-width: 0;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0 12px;
    border-radius: var(--radius);
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
    --mdc-icon-size: 20px;
  }
  .button::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
    pointer-events: none;
    z-index: -1;
  }
  @media (hover: hover) and (pointer: fine) {
    .button:hover:not(:disabled)::before {
      opacity: 0.3;
    }
  }
  .button.primary {
    flex: 2 1 0;
    color: var(--text-primary-color, #fff);
  }
  .button.primary::before {
    background: var(--card-accent);
    opacity: 1;
  }
  @media (hover: hover) and (pointer: fine) {
    .button.primary:hover:not(:disabled)::before {
      opacity: 0.9;
    }
  }
  .button.icon {
    flex: 0 0 42px;
    padding: 0;
  }
  .button:disabled {
    color: var(--disabled-text-color, #bdbdbd);
  }
  .button.primary:disabled {
    color: var(--secondary-text-color);
  }
  .button.primary:disabled::before {
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.35;
  }
  .button span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* ---------------------------------------------------------- menu */
  .menu {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: var(--ha-space-1, 4px);
  }
  @container (max-width: 420px) {
    .menu {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .menu-item {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 8px 2px 6px;
    border-radius: var(--radius);
    font-size: var(--ha-font-size-xs, 10px);
    font-weight: var(--ha-font-weight-medium, 500);
    letter-spacing: 0.2px;
    color: var(--secondary-text-color);
    --mdc-icon-size: 22px;
    overflow: hidden;
  }
  .menu-item span {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .menu-item ha-icon {
    color: var(--primary-text-color);
  }
  @media (hover: hover) and (pointer: fine) {
    .menu-item:hover {
      background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    }
  }
  .menu-item .dot {
    position: absolute;
    top: 6px;
    right: calc(50% - 18px);
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--warning-color, #ffa600);
  }

  /* ---------------------------------------------------------- dialog */
  dialog {
    width: min(580px, 95vw);
    max-height: min(85vh, 760px);
    padding: 0;
    border: none;
    overflow: hidden;
    border-radius: var(--ha-dialog-border-radius, var(--ha-border-radius-3xl, 24px));
    background: var(--ha-dialog-surface-background, var(--card-background-color, #fff));
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-l, 0 16px 32px -6px rgba(0, 0, 0, 0.2));
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    -webkit-font-smoothing: antialiased;
  }
  /* Sheets with tabs keep one height, so switching tab doesn't make the dialog jump */
  dialog.tabbed {
    height: min(80vh, 720px);
  }
  dialog[open] {
    display: flex;
    flex-direction: column;
    animation: dialog-in var(--ha-animation-duration-normal, 250ms) ease-out;
  }
  dialog::backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
  @keyframes dialog-in {
    from {
      opacity: 0;
      transform: scale(0.96);
    }
  }
  .dialog-header,
  .dialog-tabs {
    flex: none;
  }
  .dialog-header {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-4, 16px) var(--ha-space-4, 16px) var(--ha-space-2, 8px) var(--ha-space-6, 24px);
  }
  /* The 40 px close button doesn't add height to the header: the title alone sets it,
     so the space under the title is the header's own padding */
  .dialog-header .icon-button {
    margin-block: -6px;
  }
  .dialog-title {
    flex: 1;
    margin: 0;
    font-size: var(--ha-font-size-2xl, 24px);
    line-height: 1.2;
    font-weight: var(--ha-font-weight-normal, 400);
  }
  .icon-button {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    --mdc-icon-size: 24px;
  }
  @media (hover: hover) and (pointer: fine) {
    .icon-button:hover {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
  }
  .dialog-content {
    flex: 1;
    overflow: auto;
    padding: 0 var(--ha-space-6, 24px) var(--ha-space-6, 24px);
    overscroll-behavior: contain;
  }
  .dialog-tabs {
    position: relative;
    display: flex;
    gap: var(--ha-space-1, 4px);
    /* With the header's 8 px, 12 px above the chips and 12 px below, down to the divider */
    padding: var(--ha-space-1, 4px) var(--ha-space-4, 16px) var(--ha-space-3, 12px);
    overflow-x: auto;
    scrollbar-width: none;
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }
  .dialog-tabs .chip {
    flex: none;
  }
  @media (max-width: 870px), (max-height: 500px) {
    dialog {
      width: 100vw;
      max-width: 100vw;
      margin: auto 0 0;
      max-height: 90vh;
      border-radius: var(--ha-border-radius-2xl, 20px) var(--ha-border-radius-2xl, 20px) 0 0;
      padding-bottom: var(--safe-area-inset-bottom, 0px);
    }
    /* Bottom sheet: dvh follows the visible height when the browser bars come and go */
    dialog.tabbed {
      height: 85vh;
      height: 85dvh;
    }
    @keyframes dialog-in {
      from {
        transform: translateY(40px);
        opacity: 0;
      }
    }
  }

  /* ---------------------------------------------------------- sheet content */
  .group,
  .dialog-content > .alert {
    margin-top: var(--ha-space-4, 16px);
  }
  .group-title {
    margin: 0 0 var(--ha-space-1, 4px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    letter-spacing: 0.4px;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .group-rows {
    display: flex;
    flex-direction: column;
  }
  .row {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    min-height: 48px;
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }
  .group-rows > .row:last-child {
    border-bottom: none;
  }
  .row-head {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: var(--ha-space-4, 16px);
    min-height: 40px;
  }
  .row-icon {
    flex: none;
    color: var(--state-icon-color, #44739e);
    --mdc-icon-size: 24px;
  }
  .row-name {
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .row-value {
    flex: none;
    max-width: 50%;
    text-align: end;
    font-size: var(--ha-font-size-m, 14px);
    color: var(--secondary-text-color);
  }
  .note,
  .empty {
    margin: var(--ha-space-2, 8px) 0;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
    color: var(--secondary-text-color);
  }

  /* select pill */
  .pill {
    position: relative;
    flex: none;
    max-width: 55%;
    height: 36px;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 0 6px 0 12px;
    box-sizing: border-box;
    border-radius: var(--ha-border-radius-pill, 9999px);
    overflow: hidden;
    cursor: pointer;
    --mdc-icon-size: 20px;
  }
  .pill::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    pointer-events: none;
  }
  @media (hover: hover) and (pointer: fine) {
    .pill:hover::before {
      opacity: 0.3;
    }
  }
  .pill:focus {
    outline: none;
  }
  .pill:focus-visible,
  .pill:has(select:focus-visible) {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .pill > * {
    position: relative;
  }
  .pill-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .pill-chevron {
    flex: none;
    color: var(--secondary-text-color);
  }
  .pill select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
    font-size: 16px;
  }

  /* toggle */
  .toggle {
    position: relative;
    flex: none;
    width: 36px;
    height: 20px;
    border-radius: 10px;
    background: var(--switch-unchecked-track-color, var(--disabled-color, #bdbdbd));
    transition: background 150ms ease-in-out;
  }
  .toggle-thumb {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--switch-unchecked-button-color, var(--card-background-color, #fff));
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    transition: transform 150ms ease-in-out;
  }
  .toggle.on {
    background: var(--switch-checked-track-color, var(--card-accent));
  }
  .toggle.on .toggle-thumb {
    transform: translateX(16px);
    background: var(--switch-checked-button-color, var(--text-primary-color, #fff));
  }

  /* stepper and slider */
  .stepper {
    position: relative;
    flex: none;
    display: flex;
    align-items: center;
    gap: 2px;
    height: 36px;
    border-radius: var(--ha-border-radius-pill, 9999px);
    overflow: hidden;
  }
  .stepper::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    pointer-events: none;
  }
  .stepper > * {
    position: relative;
  }
  .stepper button {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    --mdc-icon-size: 18px;
  }
  @media (hover: hover) and (pointer: fine) {
    .stepper button:hover:not(:disabled) {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
  }
  .stepper button:disabled {
    color: var(--disabled-text-color, #bdbdbd);
  }
  .stepper-value {
    min-width: 40px;
    text-align: center;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
  }
  .slider {
    flex: 0 1 220px;
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
  }
  .slider input {
    flex: 1;
    min-width: 80px;
    accent-color: var(--card-accent);
  }
  .slider-value {
    min-width: 44px;
    text-align: end;
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .time {
    font: inherit;
    font-size: 16px;
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 20%, transparent);
    border: none;
    border-radius: var(--ha-border-radius-md, 8px);
    padding: 6px 8px;
    color-scheme: light dark;
  }

  /* text buttons */
  .text-button {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 36px;
    min-width: 36px;
    justify-content: center;
    padding: 0 10px;
    border-radius: var(--ha-border-radius-pill, 9999px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--card-accent);
    --mdc-icon-size: 18px;
  }
  @media (hover: hover) and (pointer: fine) {
    .text-button:hover {
      background: color-mix(in srgb, var(--card-accent) 12%, transparent);
    }
  }
  a.text-button {
    text-decoration: none;
  }
  .text-button.strong {
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
  }
  .confirm,
  .confirm-line {
    display: flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
  }
  .confirm-line {
    flex-wrap: wrap;
    font-size: var(--ha-font-size-s, 12px);
  }
  .confirm-line span {
    flex: 1;
  }

  /* progress bar */
  .bar {
    position: relative;
    height: 8px;
    border-radius: 4px;
    overflow: hidden;
    --bar-color: var(--card-accent);
  }
  .bar::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--bar-color);
    opacity: 0.2;
  }
  .bar-fill {
    position: relative;
    height: 100%;
    border-radius: inherit;
    background: var(--bar-color);
  }
  .bar.warning {
    --bar-color: var(--warning-color, #ffa600);
  }
  .bar.error {
    --bar-color: var(--error-color, #db4437);
  }
  .progress-row {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
    font-size: var(--ha-font-size-s, 12px);
  }

  /* station action tiles */
  .action-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-1, 4px);
  }
  .action-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    min-height: 72px;
    padding: 10px 12px;
    box-sizing: border-box;
    border-radius: var(--radius);
    text-align: start;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 16px;
    overflow: hidden;
    --mdc-icon-size: 22px;
  }
  .action-tile::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
  }
  @media (hover: hover) and (pointer: fine) {
    .action-tile:hover::before {
      opacity: 0.3;
    }
  }
  .action-tile > * {
    position: relative;
  }
  .action-tile ha-state-icon {
    color: var(--card-accent);
  }
  .action-tile.confirming {
    justify-content: space-between;
    grid-column: span 2;
  }
  .group-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .floor-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-1, 4px);
  }
  .floor-card {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 8px;
    border-radius: var(--radius);
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
    text-align: start;
    cursor: pointer;
    color: var(--primary-text-color);
  }
  .floor-card.active {
    border-color: var(--card-accent);
    background: color-mix(in srgb, var(--card-accent) 12%, transparent);
    cursor: default;
  }
  .floor-card img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: contain;
    border-radius: calc(var(--radius) * 0.6);
    background: var(--card-background-color, #fff);
    display: block;
  }
  .floor-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    min-width: 0;
  }
  .floor-name {
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .floor-badge {
    font-size: 11px;
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--card-accent);
    flex: none;
  }

  /* maintenance: summary, ring gauges and consumable tiles */
  .ring {
    position: relative;
    flex: none;
    --tone: var(--success-color, #43a047);
  }
  .ring.warning {
    --tone: var(--warning-color, #ffa600);
  }
  .ring.error {
    --tone: var(--error-color, #db4437);
  }
  .ring svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  .ring-track {
    fill: none;
    stroke: var(--tone);
    stroke-opacity: 0.18;
  }
  .ring-value {
    fill: none;
    stroke: var(--tone);
    stroke-linecap: round;
  }
  .ring-inner {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--tone);
    --mdc-icon-size: 22px;
  }
  .mt-summary {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--ha-space-4, 16px);
    margin-top: var(--ha-space-3, 12px);
    padding: var(--ha-space-4, 16px);
    border-radius: var(--ha-border-radius-lg, 12px);
    overflow: hidden;
    --tone: var(--success-color, #43a047);
  }
  .mt-summary.warning {
    --tone: var(--warning-color, #ffa600);
  }
  .mt-summary.error {
    --tone: var(--error-color, #db4437);
  }
  .mt-summary::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--tone);
    opacity: 0.1;
    pointer-events: none;
  }
  .mt-summary > * {
    position: relative;
  }
  .mt-summary-pct {
    font-size: var(--ha-font-size-xl, 20px);
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
  }
  .mt-summary-pct small {
    font-size: var(--ha-font-size-xs, 10px);
    color: var(--secondary-text-color);
  }
  .mt-summary-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  .mt-summary-title {
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 22px;
  }
  .mt-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-2, 8px);
  }
  .mt-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-3, 12px);
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--radius);
    overflow: hidden;
  }
  /* Worn parts stand out with a light tint of their tone */
  .mt-tile.warning::before,
  .mt-tile.error::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--warning-color, #ffa600);
    opacity: 0.08;
    pointer-events: none;
  }
  .mt-tile.error::before {
    background: var(--error-color, #db4437);
  }
  .mt-tile > * {
    position: relative;
  }
  .mt-tile-head {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-md, 8px);
  }
  .mt-tile-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  /* Long names ("Onboard dirty water tank") take two lines rather than an ellipsis */
  .mt-name {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 20px;
  }
  .mt-pct {
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 22px;
    font-variant-numeric: tabular-nums;
  }
  .mt-reset {
    align-self: flex-end;
  }
  .mt-confirm {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
    font-size: var(--ha-font-size-s, 12px);
  }
  .mt-confirm .confirm {
    justify-content: flex-end;
  }
  /* Percentage above the time left on tiles; side by side in the phone list */
  .mt-meta {
    display: flex;
    flex-direction: column;
  }
  /* Phones: one grouped list with dividers. Each row has a small ring, the name on one
     line, "33% · 10 h left" below it and an icon-only reset button; the confirm
     appears under the row. */
  @media (max-width: 480px) {
    .mt-summary {
      gap: var(--ha-space-3, 12px);
      padding: var(--ha-space-3, 12px);
    }
    .mt-summary .ring {
      width: 56px !important;
      height: 56px !important;
    }
    .mt-summary-pct {
      font-size: var(--ha-font-size-l, 16px);
    }
    .mt-summary-title {
      font-size: var(--ha-font-size-m, 14px);
      line-height: 20px;
    }
    .mt-grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mt-tile {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--ha-space-2, 8px);
      padding: var(--ha-space-2, 8px) var(--ha-space-1, 4px) var(--ha-space-2, 8px) var(--ha-space-3, 12px);
      border: none;
      border-radius: 0;
    }
    .mt-tile + .mt-tile {
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }
    .mt-tile-head {
      flex: 1;
      min-width: 0;
    }
    .mt-tile .ring {
      width: 40px !important;
      height: 40px !important;
      --mdc-icon-size: 18px;
    }
    .mt-tile .ring-inner {
      --mdc-icon-size: 18px;
    }
    .mt-name {
      -webkit-line-clamp: 1;
    }
    .mt-meta {
      flex-direction: row;
      align-items: baseline;
      gap: var(--ha-space-1, 4px);
      white-space: nowrap;
    }
    .mt-pct {
      font-size: var(--ha-font-size-s, 12px);
      line-height: 16px;
      color: var(--primary-text-color);
    }
    .mt-meta .mt-time::before {
      content: "· ";
    }
    .mt-reset {
      align-self: center;
      min-width: 40px;
      min-height: 40px;
      padding: 0;
    }
    .mt-reset-label {
      display: none;
    }
    .mt-confirm {
      flex-basis: 100%;
      padding-right: var(--ha-space-2, 8px);
    }
  }

  /* rooms */
  .room-list {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-3, 12px);
  }
  .room-card {
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--radius);
    padding: 0 var(--ha-space-3, 12px);
  }
  .room-head {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    min-height: 52px;
  }
  .room-dot {
    position: relative;
    flex: none;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--room-color);
    --mdc-icon-size: 18px;
  }
  .room-dot::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--room-color);
    opacity: 0.2;
  }
  .room-dot > * {
    position: relative;
  }
  .room-name {
    flex: 1;
    min-width: 0;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .order-badge {
    flex: none;
    min-width: 22px;
    height: 22px;
    padding: 0 6px;
    box-sizing: border-box;
    border-radius: 11px;
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 35%, transparent);
    font-size: var(--ha-font-size-s, 12px);
    line-height: 22px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .room-order-btns {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 2px;
  }
  .order-move {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    --mdc-icon-size: 16px;
  }
  .order-move:disabled {
    color: var(--disabled-text-color, #bdbdbd);
    opacity: 0.45;
  }
  @media (hover: hover) and (pointer: fine) {
    .order-move:hover:not(:disabled) {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      color: var(--primary-text-color);
    }
  }
  .chevron {
    flex: none;
    color: var(--secondary-text-color);
    transition: transform 150ms ease-in-out;
  }
  .room-card.open .chevron {
    transform: rotate(180deg);
  }
  .room-card .group-rows {
    border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }

  /* remote control pad: four directions around stop, like a game pad */
  .dpad {
    position: relative;
    display: grid;
    grid-template-columns: repeat(3, 64px);
    grid-template-rows: repeat(3, 64px);
    gap: var(--ha-space-2, 8px);
    justify-content: center;
    margin: var(--ha-space-4, 16px) auto;
    padding: var(--ha-space-3, 12px);
    width: max-content;
    border-radius: 50%;
    outline: none;
  }
  .dpad::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.15;
  }
  .dpad:focus-visible {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .dpad > * {
    position: relative;
  }
  .dpad-btn,
  .dpad-stop {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    --mdc-icon-size: 28px;
  }
  .dpad-btn {
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
  }
  .dpad-btn.active {
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
  }
  .dpad-btn.forward {
    grid-area: 1 / 2;
  }
  .dpad-btn.left {
    grid-area: 2 / 1;
  }
  .dpad-stop {
    grid-area: 2 / 2;
    background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
    color: var(--error-color, #db4437);
  }
  .dpad-btn.right {
    grid-area: 2 / 3;
  }
  .dpad-btn.back {
    grid-area: 3 / 2;
  }
  .remote-row {
    display: flex;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
  }

  /* history */
  .runs {
    display: flex;
    flex-direction: column;
  }
  .run {
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    padding: var(--ha-space-2, 8px) 0;
  }
  .run:last-child {
    border-bottom: none;
  }
  .run-head {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
  }
  .run-icon {
    flex: none;
    --mdc-icon-size: 22px;
  }
  .run-icon.ok {
    color: var(--success-color, #43a047);
  }
  .run-icon.ko {
    color: var(--warning-color, #ffa600);
  }
  .run-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  .run-date {
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
  }
  .run-map {
    display: block;
    width: 100%;
    margin-top: var(--ha-space-2, 8px);
    border-radius: var(--ha-border-radius-md, 8px);
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 15%, transparent);
  }
  .obstacles {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-1, 4px);
  }
  .obstacle {
    margin: 0;
    border-radius: var(--radius);
    overflow: hidden;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }
  .obstacle img,
  .obstacle-ph {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 20%, transparent);
    color: var(--secondary-text-color);
  }
  .obstacle figcaption {
    display: flex;
    flex-direction: column;
    padding: 6px 8px;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }

  /* ---------------------------------------------------------- wide cards (landscape tablets, wide dashboards)
     Header, status and menu in one row, the map at full width, modes next to the actions and
     the quick settings in one row: the whole card in one screen. Margins instead of a row gap,
     so a missing part leaves no hole. */
  @container (min-width: 900px) {
    .layout {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      grid-template-rows: auto auto minmax(160px, max-content);
      grid-auto-rows: auto;
      align-content: start;
      gap: 0 var(--ha-space-3, 12px);
    }
    .layout > * {
      grid-column: 1 / -1;
      margin-top: var(--ha-space-3, 12px);
    }
    .layout > .tile {
      grid-area: 1 / 1 / auto / span 3;
      margin-top: 0;
    }
    .layout > .status {
      grid-area: 1 / 4 / auto / span 4;
      align-self: center;
      /* Next to the battery, at the distance between two badges; on the other side up to the menu */
      margin-inline: calc(-1 * var(--ha-space-2, 8px)) calc(-1 * var(--ha-space-3, 12px));
    }
    .layout > .menu {
      grid-area: 1 / 8 / auto / -1;
      align-self: center;
      display: flex;
      justify-content: flex-end;
    }
    .menu-item {
      flex: 0 1 auto;
      min-width: 48px;
      /* Tighter on 10 inch tablets, where the longest names would be cut */
      padding-inline: clamp(4px, calc(1cqw - 6px), 12px);
    }
    .menu-item .dot {
      right: calc(50% - 16px);
    }
    .layout > .alerts {
      grid-row: 2;
      flex-flow: row wrap;
    }
    .alert {
      flex: 1 1 300px;
    }
    .layout > .map-wrap {
      grid-row: 3;
    }
    /* Leaves room for Home Assistant's header and for the rows above and below the map */
    frhome-dreame-card-map {
      max-height: max(240px, calc(100vh - 280px));
    }
    .layout > .map-note {
      grid-row: 4;
    }
    .layout > .rooms {
      grid-row: 5;
    }
    .layout > .segmented {
      grid-area: 6 / 1 / auto / span 7;
    }
    .layout > .actions {
      grid-area: 6 / 8 / auto / -1;
    }
    .layout > .tools {
      grid-row: 7;
    }
    .layout > .shortcuts-strip {
      grid-row: 8;
    }
    .layout > .quick {
      grid-row: 9;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    }
    /* Parts hidden in the config: their neighbours take the room */
    .layout:not(:has(> .map-wrap)) {
      grid-template-rows: none;
    }
    .layout:not(:has(> .tile)) > .status {
      grid-column-start: 1;
    }
    .layout:not(:has(> .menu)) > .status,
    .layout:not(:has(> .actions)) > .segmented {
      grid-column-end: -1;
    }
    .layout:not(:has(> .segmented)) > .actions {
      grid-column-start: 1;
    }
    /* Only card of the page (panel view): the map takes the height the rest leaves, never more than its shape */
    :host([layout="panel"]) .layout {
      height: max(480px, calc(var(--screen-height, 100vh) - var(--ha-space-3, 12px) - var(--safe-area-inset-bottom, 0px)));
    }
    :host([layout="panel"]) frhome-dreame-card-map {
      max-height: 100%;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 1ms !important;
      transition-duration: 1ms !important;
    }
  }
`,Ke=L`
  /* ---------------------------------------------------------- option menu (like Home Assistant's menus) */
  .select-menu {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: var(--ha-space-2, 8px) 0;
    box-sizing: border-box;
    min-width: 200px;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--ha-border-radius-lg, 12px);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-m, 0 2px 6px rgba(0, 0, 0, 0.12), 0 8px 24px rgba(0, 0, 0, 0.16));
    overflow-y: auto;
    overscroll-behavior: contain;
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    -webkit-font-smoothing: antialiased;
  }
  /* Obstacle panel: same surface as the menus, photo on top */
  .obstacle-pop {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--ha-border-radius-lg, 12px);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-m, 0 2px 6px rgba(0, 0, 0, 0.12), 0 8px 24px rgba(0, 0, 0, 0.16));
    overflow: hidden;
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
  }
  .obstacle-pop:popover-open {
    animation: menu-in var(--ha-animation-duration-fast, 150ms) ease-out;
  }
  .obstacle-photo {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 20%, transparent);
  }
  .obstacle-photo.none {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    --mdc-icon-size: 32px;
  }
  .obstacle-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: var(--ha-space-3, 12px);
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  .obstacle-info strong {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 20px;
  }
  .obstacle-action {
    align-self: flex-start;
    margin-top: 4px;
    padding: 0 8px;
    min-height: 30px;
    --mdc-icon-size: 16px;
  }
  .select-menu:popover-open {
    animation: menu-in var(--ha-animation-duration-fast, 150ms) ease-out;
  }
  @keyframes menu-in {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
  }
  .menu-option {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    width: 100%;
    min-height: 48px;
    padding: 0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);
    box-sizing: border-box;
    text-align: start;
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
    color: var(--primary-text-color);
    --mdc-icon-size: 20px;
  }
  @media (hover: hover) and (pointer: fine) {
    .menu-option:hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  .menu-option:focus-visible {
    outline: none;
    border-radius: 0;
    background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
  }
  .menu-option[aria-selected="true"] {
    color: var(--card-accent);
    font-weight: var(--ha-font-weight-medium, 500);
    background: color-mix(in srgb, var(--card-accent) 12%, transparent);
  }
  .menu-check {
    flex: none;
    visibility: hidden;
  }
  .menu-option[aria-selected="true"] .menu-check {
    visibility: visible;
  }
`;var Rt={"mode.all":"Whole home","mode.rooms":"Rooms","mode.zone":"Zone","mode.spot":"Spot","mode.goto":"Go to","hint.all":"Cleans every room with the current settings","hint.rooms":"Tap the rooms to clean, in order","hint.zone":"Drag on the map to draw a zone","hint.zone_edit":"Drag a zone to move it, its corner to resize it","hint.spot":"Tap the spot to clean","hint.goto":"Tap where the robot should go","action.start":"Start","action.pause":"Pause","action.resume":"Resume","action.stop":"Stop","action.dock":"Dock","action.locate":"Locate","action.clean_rooms":"Clean {n} rooms","action.clean_room":"Clean 1 room","action.clean_zones":"Clean {n} zones","action.clean_zone":"Clean 1 zone","action.clean_spot":"Clean spot","action.go_here":"Go here","action.clear":"Clear","action.passes":"Passes","action.stain_cleaning":"Stain cleaning","map.zoom_in":"Zoom in","map.zoom_out":"Zoom out","map.fit":"Fit map","map.loading":"Loading map","map.unavailable":"Map not available","map.static_hint":"Enable the Current map data camera for the interactive map","map.delete_zone":"Delete zone","map.edit_zone":"Resize zone (arrow keys, Shift + arrows to move)","map.max_zones":"Up to {n} zones","status.battery":"Battery","status.progress":"Progress","status.area":"Area","status.time":"Time","status.room":"Room","status.drying":"Drying","status.last_run":"Last cleaning","status.offline":"The robot is offline","sheet.cleaning":"Cleaning","sheet.rooms":"Rooms","sheet.station":"Station","sheet.maintenance":"Maintenance","sheet.settings":"Settings","sheet.history":"History","sheet.remote":"Remote control","remote.hint":"Hold an arrow to move the robot, let go to stop it.","remote.forward":"Forward","remote.back":"Back","remote.left":"Turn left","remote.right":"Turn right","remote.stop":"Stop","remote.fast":"Fast","sheet.close":"Close","group.mode":"Mode","group.suction":"Vacuuming","group.mopping":"Mopping","group.route":"Route","group.carpets":"Carpets","group.station_status":"Status","group.station_actions":"Actions","group.mop_washing":"Mop washing","group.drying":"Drying","group.emptying":"Emptying and water","group.obstacles":"Obstacles and AI","group.charging":"Charging","group.dnd":"Do not disturb","group.voice":"Voice and lights","group.map":"Map","group.system":"System","group.other":"Other","group.diagnostics":"Diagnostics","group.consumables":"Consumables","group.totals":"Totals","group.order":"Cleaning order","group.room_settings":"Room settings","group.shortcuts":"Shortcuts","group.schedule":"Schedule","group.runs":"Recent cleanings","group.cruising_runs":"Recent patrols","group.saved_floors":"Saved floors","group.map_recovery":"Map backups","group.obstacle_photos":"Obstacles","consumable.main_brush":"Main brush","consumable.side_brush":"Side brush","consumable.filter":"Filter","consumable.mop_pad":"Mop pad","consumable.sensor_dirty":"Sensors","consumable.wheel_dirty":"Wheel","consumable.water_outlet_filter_dirty":"Water outlet filter","consumable.onboard_dirty_water_tank":"Onboard dirty water tank","consumable.reset":"Reset","consumable.reset_name":"Reset {name}","consumable.confirm":"Reset {name}?","consumable.left":"{h} left","maint.all_good":"Everything in order","maint.replace_one":"Replace soon: {name}","maint.due_many":"{n} parts to replace soon","maint.next":"Next: {name}","maint.hours":"{n} h","maint.days":"about {n} days","rooms.customize":"Per-room settings","rooms.customize_off":"Turn on per-room settings to change mode, suction and water for each room.","rooms.hidden":"Hidden","rooms.order":"Order","rooms.move_up":"Move earlier","rooms.move_down":"Move later","rooms.none":"No rooms on this map","history.empty":"No cleanings yet","history.completed":"Completed","history.interrupted":"Interrupted","history.show_map":"Show map","history.hide_map":"Hide map","common.cancel":"Cancel","common.confirm":"Confirm","common.on":"On","common.off":"Off","common.none":"None","common.read_only":"Read only","common.more_info":"More information","error.no_device":"Pick your robot in the card editor","error.not_found":"No Dreame robot found for this device","error.service":"Action failed: {msg}","editor.device_id":"Robot","editor.name":"Name","editor.icon":"Icon","editor.color":"Color","editor.modes":"Cleaning modes","editor.default_mode":"Default mode","editor.rotate":"Extra map rotation","editor.map_height":"Map height (px, 0 = automatic)","editor.show_path":"Show cleaning path","editor.show_restrictions":"Show no-go zones and walls","editor.simplify_map":"Simplified vector map","editor.show_room_labels":"Show room names","wetness.dry":"Dry","wetness.moist":"Moist","wetness.wet":"Wet","map.active_floor":"Active","editor.show_furniture":"Show furniture and carpets","editor.show_obstacles":"Show obstacles","editor.setting":"Setting","editor.station_actions":"Buttons","editor.station_actions_helper":"With none checked, the first four the robot has are shown.","group.about":"About","about.version":"Card version","about.firmware":"Robot firmware","about.debug":"Debug info for a bug report","about.download":"Download","about.copy":"Copy","about.copied":"Debug info copied","about.report":"Report a problem","about.debug_note":"The debug info lists the robot's entities, states and settings, without tokens, IP and MAC addresses, emails or serial numbers. It includes room names and their positions on the map: check it before attaching it to a report.","obstacle.unknown":"Obstacle","obstacle.confidence":"{n}% confidence","obstacle.ignored":"Ignored, the robot cleans over it","obstacle.ignore":"Ignore obstacle","obstacle.unignore":"Stop ignoring","map.restore":"Restore","map.restore_confirm":"Restore {name}?","map.temporary":"Temporary map active","map.save_temp":"Save map","map.discard_temp":"Discard","editor.hide":"Hidden sections","editor.map_options":"Map","editor.section.header":"Header","editor.section.alerts":"Alerts","editor.section.status":"Status chips","editor.section.map":"Map","editor.section.modes":"Mode selector","editor.section.shortcuts":"Shortcuts","editor.section.quick":"Quick settings","editor.section.actions":"Buttons","editor.section.menu":"Menu"},qo={"mode.all":"Tutta la casa","mode.rooms":"Stanze","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Vai a","hint.all":"Pulisce tutte le stanze con le impostazioni attuali","hint.rooms":"Tocca le stanze da pulire, nell'ordine","hint.zone":"Trascina sulla mappa per disegnare una zona","hint.zone_edit":"Trascina la zona o il suo angolo per modificarla","hint.spot":"Tocca il punto da pulire","hint.goto":"Tocca dove deve andare il robot","action.start":"Avvia","action.pause":"Pausa","action.resume":"Riprendi","action.stop":"Stop","action.dock":"Base","action.locate":"Localizza","action.clean_rooms":"Pulisci {n} stanze","action.clean_room":"Pulisci 1 stanza","action.clean_zones":"Pulisci {n} zone","action.clean_zone":"Pulisci 1 zona","action.clean_spot":"Pulisci qui","action.go_here":"Vai qui","action.clear":"Annulla selezione","action.passes":"Passaggi","action.stain_cleaning":"Pulizia macchie","map.zoom_in":"Ingrandisci","map.zoom_out":"Riduci","map.fit":"Adatta la mappa","map.loading":"Caricamento mappa","map.unavailable":"Mappa non disponibile","map.static_hint":"Attiva la camera Dati mappa attuale per la mappa interattiva","map.delete_zone":"Elimina zona","map.edit_zone":"Ridimensiona la zona (frecce, Maiusc + frecce per spostarla)","map.max_zones":"Al massimo {n} zone","status.battery":"Batteria","status.progress":"Avanzamento","status.area":"Area","status.time":"Tempo","status.room":"Stanza","status.drying":"Asciugatura","status.last_run":"Ultima pulizia","status.offline":"Il robot non \xE8 raggiungibile","sheet.cleaning":"Pulizia","sheet.rooms":"Stanze","sheet.station":"Stazione","sheet.maintenance":"Manutenzione","sheet.settings":"Impostazioni","sheet.history":"Cronologia","sheet.remote":"Telecomando","remote.hint":"Tieni premuta una freccia per muovere il robot, lasciala per fermarlo.","remote.forward":"Avanti","remote.back":"Indietro","remote.left":"Ruota a sinistra","remote.right":"Ruota a destra","remote.stop":"Ferma","remote.fast":"Veloce","sheet.close":"Chiudi","group.mode":"Modalit\xE0","group.suction":"Aspirazione","group.mopping":"Lavaggio pavimenti","group.route":"Percorso","group.carpets":"Tappeti","group.station_status":"Stato","group.station_actions":"Azioni","group.mop_washing":"Lavaggio del panno","group.drying":"Asciugatura","group.emptying":"Svuotamento e acqua","group.obstacles":"Ostacoli e AI","group.charging":"Ricarica","group.dnd":"Non disturbare","group.voice":"Voce e luci","group.map":"Mappa","group.system":"Sistema","group.other":"Altro","group.diagnostics":"Diagnostica","group.consumables":"Materiali di consumo","group.totals":"Totali","group.order":"Ordine di pulizia","group.room_settings":"Impostazioni della stanza","group.shortcuts":"Scorciatoie","group.schedule":"Programmazione","group.runs":"Pulizie recenti","group.cruising_runs":"Pattugliamenti recenti","group.saved_floors":"Piani salvati","group.map_recovery":"Backup della mappa","group.obstacle_photos":"Ostacoli","consumable.main_brush":"Spazzola principale","consumable.side_brush":"Spazzola laterale","consumable.filter":"Filtro","consumable.mop_pad":"Panno lavante","consumable.sensor_dirty":"Sensori","consumable.wheel_dirty":"Ruota","consumable.water_outlet_filter_dirty":"Filtro uscita acqua","consumable.onboard_dirty_water_tank":"Serbatoio acqua sporca a bordo","consumable.reset":"Azzera","consumable.reset_name":"Azzera {name}","consumable.confirm":"Azzerare {name}?","consumable.left":"{h} rimanenti","maint.all_good":"Tutto in ordine","maint.replace_one":"Da sostituire: {name}","maint.due_many":"{n} pezzi da sostituire presto","maint.next":"Il prossimo: {name}","maint.hours":"{n} h","maint.days":"circa {n} giorni","rooms.customize":"Impostazioni per stanza","rooms.customize_off":"Attiva le impostazioni per stanza per scegliere modalit\xE0, aspirazione e acqua di ogni stanza.","rooms.hidden":"Nascosta","rooms.order":"Ordine","rooms.move_up":"Sposta prima","rooms.move_down":"Sposta dopo","rooms.none":"Nessuna stanza in questa mappa","history.empty":"Ancora nessuna pulizia","history.completed":"Completata","history.interrupted":"Interrotta","history.show_map":"Mostra la mappa","history.hide_map":"Nascondi la mappa","common.cancel":"Annulla","common.confirm":"Conferma","common.on":"Acceso","common.off":"Spento","common.none":"Nessuno","common.read_only":"Sola lettura","common.more_info":"Altre informazioni","error.no_device":"Scegli il robot nell'editor della card","error.not_found":"Nessun robot Dreame trovato per questo dispositivo","error.service":"Azione non riuscita: {msg}","editor.device_id":"Robot","editor.name":"Nome","editor.icon":"Icona","editor.color":"Colore","editor.modes":"Modalit\xE0 di pulizia","editor.default_mode":"Modalit\xE0 iniziale","editor.rotate":"Rotazione aggiuntiva della mappa","editor.map_height":"Altezza della mappa (px, 0 = automatica)","editor.show_path":"Mostra il percorso di pulizia","editor.show_restrictions":"Mostra zone vietate e muri virtuali","editor.simplify_map":"Mappa vettoriale semplificata","editor.show_room_labels":"Mostra i nomi delle stanze","wetness.dry":"Asciutto","wetness.moist":"Umido","wetness.wet":"Bagnato","map.active_floor":"Attivo","editor.show_furniture":"Mostra mobili e tappeti","editor.show_obstacles":"Mostra gli ostacoli","editor.setting":"Impostazione","editor.station_actions":"Pulsanti","editor.station_actions_helper":"Se non ne scegli nessuno, compaiono i primi quattro che il robot ha.","group.about":"Informazioni","about.version":"Versione della card","about.firmware":"Firmware del robot","about.debug":"Info di debug per una segnalazione","about.download":"Scarica","about.copy":"Copia","about.copied":"Info di debug copiate","about.report":"Segnala un problema","about.debug_note":"Le info di debug elencano entit\xE0, stati e impostazioni del robot, senza token, indirizzi IP e MAC, email o numeri di serie. Contengono i nomi delle stanze e la loro posizione sulla mappa: controllale prima di allegarle a una segnalazione.","obstacle.unknown":"Ostacolo","obstacle.confidence":"Affidabilit\xE0 {n}%","obstacle.ignored":"Ignorato, il robot ci passa sopra","obstacle.ignore":"Ignora ostacolo","obstacle.unignore":"Non ignorare pi\xF9","map.restore":"Ripristina","map.restore_confirm":"Ripristinare {name}?","map.temporary":"Mappa temporanea attiva","map.save_temp":"Salva mappa","map.discard_temp":"Scarta","editor.hide":"Sezioni nascoste","editor.map_options":"Mappa","editor.section.header":"Intestazione","editor.section.alerts":"Avvisi","editor.section.status":"Stato","editor.section.map":"Mappa","editor.section.modes":"Selettore modalit\xE0","editor.section.shortcuts":"Scorciatoie","editor.section.quick":"Impostazioni rapide","editor.section.actions":"Pulsanti","editor.section.menu":"Menu"},Uo={"mode.all":"Ganzes Zuhause","mode.rooms":"R\xE4ume","mode.zone":"Zone","mode.spot":"Punkt","mode.goto":"Hinfahren","hint.all":"Reinigt alle R\xE4ume mit den aktuellen Einstellungen","hint.rooms":"Tippe die R\xE4ume in der gew\xFCnschten Reihenfolge an","hint.zone":"Ziehe auf der Karte, um eine Zone zu zeichnen","hint.zone_edit":"Ziehe die Zone oder ihre Ecke, um sie anzupassen","hint.spot":"Tippe auf die Stelle, die gereinigt werden soll","hint.goto":"Tippe auf das Ziel des Roboters","action.start":"Starten","action.pause":"Pausieren","action.resume":"Fortsetzen","action.stop":"Stoppen","action.dock":"Zur Station","action.locate":"Orten","action.clean_rooms":"{n} R\xE4ume reinigen","action.clean_room":"1 Raum reinigen","action.clean_zones":"{n} Zonen reinigen","action.clean_zone":"1 Zone reinigen","action.clean_spot":"Stelle reinigen","action.go_here":"Hierhin fahren","action.clear":"Auswahl aufheben","action.passes":"Durchg\xE4nge","action.stain_cleaning":"Fleckenreinigung","map.zoom_in":"Vergr\xF6\xDFern","map.zoom_out":"Verkleinern","map.fit":"Karte einpassen","map.loading":"Karte wird geladen","map.unavailable":"Karte nicht verf\xFCgbar","map.static_hint":"Aktiviere die Kamera \u201EAktuelle Kartendaten\u201C f\xFCr die interaktive Karte","map.delete_zone":"Zone l\xF6schen","map.edit_zone":"Zonengr\xF6\xDFe \xE4ndern (Pfeiltasten, Umschalt + Pfeiltasten zum Verschieben)","map.max_zones":"H\xF6chstens {n} Zonen","status.battery":"Akku","status.progress":"Fortschritt","status.area":"Fl\xE4che","status.time":"Dauer","status.room":"Raum","status.drying":"Trocknung","status.last_run":"Letzte Reinigung","status.offline":"Der Roboter ist offline","sheet.cleaning":"Reinigung","sheet.rooms":"R\xE4ume","sheet.station":"Station","sheet.maintenance":"Wartung","sheet.settings":"Einstellungen","sheet.history":"Verlauf","sheet.remote":"Fernsteuerung","remote.hint":"Halte einen Pfeil gedr\xFCckt, um den Roboter zu bewegen, und lass ihn los, um ihn anzuhalten.","remote.forward":"Vorw\xE4rts","remote.back":"R\xFCckw\xE4rts","remote.left":"Nach links drehen","remote.right":"Nach rechts drehen","remote.stop":"Anhalten","remote.fast":"Schnell","sheet.close":"Schlie\xDFen","group.mode":"Modus","group.suction":"Saugen","group.mopping":"Wischen","group.route":"Route","group.carpets":"Teppiche","group.station_status":"Status","group.station_actions":"Aktionen","group.mop_washing":"Moppw\xE4sche","group.drying":"Trocknung","group.emptying":"Entleerung und Wasser","group.obstacles":"Hindernisse und KI","group.charging":"Laden","group.dnd":"Nicht st\xF6ren","group.voice":"Stimme und Licht","group.map":"Karte","group.system":"System","group.other":"Sonstiges","group.diagnostics":"Diagnose","group.consumables":"Verbrauchsteile","group.totals":"Gesamt","group.order":"Reinigungsreihenfolge","group.room_settings":"Raumeinstellungen","group.shortcuts":"Kurzbefehle","group.schedule":"Zeitplan","group.runs":"Letzte Reinigungen","group.cruising_runs":"Letzte Patrouillen","group.saved_floors":"Gespeicherte Etagen","group.map_recovery":"Kartensicherungen","group.obstacle_photos":"Hindernisse","consumable.main_brush":"Hauptb\xFCrste","consumable.side_brush":"Seitenb\xFCrste","consumable.filter":"Filter","consumable.mop_pad":"Wischmopp","consumable.sensor_dirty":"Sensoren","consumable.wheel_dirty":"Rad","consumable.water_outlet_filter_dirty":"Wasserauslassfilter","consumable.onboard_dirty_water_tank":"Interner Schmutzwassertank","consumable.reset":"Zur\xFCcksetzen","consumable.reset_name":"{name} zur\xFCcksetzen","consumable.confirm":"{name} zur\xFCcksetzen?","consumable.left":"noch {h}","maint.all_good":"Alles in Ordnung","maint.replace_one":"Bald ersetzen: {name}","maint.due_many":"{n} Teile bald ersetzen","maint.next":"Als N\xE4chstes: {name}","maint.hours":"{n} h","maint.days":"etwa {n} Tage","rooms.customize":"Einstellungen pro Raum","rooms.customize_off":"Aktiviere die Einstellungen pro Raum, um Modus, Saugkraft und Wassermenge f\xFCr jeden Raum festzulegen.","rooms.hidden":"Ausgeblendet","rooms.order":"Reihenfolge","rooms.move_up":"Nach oben","rooms.move_down":"Nach unten","rooms.none":"Keine R\xE4ume auf dieser Karte","history.empty":"Noch keine Reinigungen","history.completed":"Abgeschlossen","history.interrupted":"Unterbrochen","history.show_map":"Karte anzeigen","history.hide_map":"Karte ausblenden","common.cancel":"Abbrechen","common.confirm":"Best\xE4tigen","common.on":"An","common.off":"Aus","common.none":"Keine","common.read_only":"Schreibgesch\xFCtzt","common.more_info":"Weitere Informationen","error.no_device":"W\xE4hle deinen Roboter im Karteneditor aus","error.not_found":"Kein Dreame-Roboter f\xFCr dieses Ger\xE4t gefunden","error.service":"Aktion fehlgeschlagen: {msg}","editor.device_id":"Roboter","editor.name":"Name","editor.icon":"Symbol","editor.color":"Farbe","editor.modes":"Reinigungsmodi","editor.default_mode":"Standardmodus","editor.rotate":"Zus\xE4tzliche Kartendrehung","editor.map_height":"Kartenh\xF6he (px, 0 = automatisch)","editor.show_path":"Reinigungsweg anzeigen","editor.show_restrictions":"Sperrzonen und virtuelle W\xE4nde anzeigen","editor.simplify_map":"Vereinfachte Vektorkarte","editor.show_room_labels":"Raumnamen anzeigen","wetness.dry":"Trocken","wetness.moist":"Feucht","wetness.wet":"Nass","map.active_floor":"Aktiv","editor.show_furniture":"M\xF6bel und Teppiche anzeigen","editor.show_obstacles":"Hindernisse anzeigen","editor.setting":"Einstellung","editor.station_actions":"Schaltfl\xE4chen","editor.station_actions_helper":"Ohne Auswahl werden die ersten vier angezeigt, die der Roboter hat.","group.about":"Info","about.version":"Version der Karte","about.firmware":"Roboter-Firmware","about.debug":"Debug-Infos","about.download":"Herunterladen","about.copy":"Kopieren","about.copied":"Debug-Infos kopiert","about.report":"Problem melden","about.debug_note":"Die Debug-Infos listen Entit\xE4ten, Zust\xE4nde und Einstellungen des Roboters auf, ohne Tokens, IP- und MAC-Adressen, E-Mail-Adressen oder Seriennummern. Sie enthalten die Raumnamen und ihre Position auf der Karte: Pr\xFCfe sie, bevor du sie an einen Bericht anh\xE4ngst.","obstacle.unknown":"Hindernis","obstacle.confidence":"{n} % Sicherheit","obstacle.ignored":"Ignoriert, der Roboter f\xE4hrt dar\xFCber","obstacle.ignore":"Hindernis ignorieren","obstacle.unignore":"Nicht mehr ignorieren","map.restore":"Wiederherstellen","map.restore_confirm":"{name} wiederherstellen?","map.temporary":"Tempor\xE4re Karte aktiv","map.save_temp":"Karte speichern","map.discard_temp":"Verwerfen","editor.hide":"Ausgeblendete Bereiche","editor.map_options":"Karte","editor.section.header":"Kopfzeile","editor.section.alerts":"Warnungen","editor.section.status":"Statusanzeigen","editor.section.map":"Karte","editor.section.modes":"Modusauswahl","editor.section.shortcuts":"Kurzbefehle","editor.section.quick":"Schnelleinstellungen","editor.section.actions":"Schaltfl\xE4chen","editor.section.menu":"Men\xFC"},jo={"mode.all":"Toute la maison","mode.rooms":"Pi\xE8ces","mode.zone":"Zone","mode.spot":"Point","mode.goto":"Aller \xE0","hint.all":"Nettoie toutes les pi\xE8ces avec les r\xE9glages actuels","hint.rooms":"Touchez les pi\xE8ces \xE0 nettoyer, dans l'ordre","hint.zone":"Faites glisser sur la carte pour dessiner une zone","hint.zone_edit":"Faites glisser la zone ou son coin pour l'ajuster","hint.spot":"Touchez le point \xE0 nettoyer","hint.goto":"Touchez l'endroit o\xF9 le robot doit aller","action.start":"D\xE9marrer","action.pause":"Pause","action.resume":"Reprendre","action.stop":"Arr\xEAter","action.dock":"Base","action.locate":"Localiser","action.clean_rooms":"Nettoyer {n} pi\xE8ces","action.clean_room":"Nettoyer 1 pi\xE8ce","action.clean_zones":"Nettoyer {n} zones","action.clean_zone":"Nettoyer 1 zone","action.clean_spot":"Nettoyer ici","action.go_here":"Aller ici","action.clear":"Effacer la s\xE9lection","action.passes":"Passages","action.stain_cleaning":"Nettoyage de taches","map.zoom_in":"Zoom avant","map.zoom_out":"Zoom arri\xE8re","map.fit":"Ajuster la carte","map.loading":"Chargement de la carte","map.unavailable":"Carte non disponible","map.static_hint":"Activez la cam\xE9ra \xAB\xA0Donn\xE9es de la carte actuelle\xA0\xBB pour la carte interactive","map.delete_zone":"Supprimer la zone","map.edit_zone":"Redimensionner la zone (fl\xE8ches, Maj + fl\xE8ches pour la d\xE9placer)","map.max_zones":"{n} zones au maximum","status.battery":"Batterie","status.progress":"Progression","status.area":"Surface","status.time":"Dur\xE9e","status.room":"Pi\xE8ce","status.drying":"S\xE9chage","status.last_run":"Dernier nettoyage","status.offline":"Le robot est hors ligne","sheet.cleaning":"Nettoyage","sheet.rooms":"Pi\xE8ces","sheet.station":"Station","sheet.maintenance":"Entretien","sheet.settings":"Param\xE8tres","sheet.history":"Historique","sheet.remote":"T\xE9l\xE9commande","remote.hint":"Maintenez une fl\xE8che pour d\xE9placer le robot, rel\xE2chez-la pour l'arr\xEAter.","remote.forward":"Avancer","remote.back":"Reculer","remote.left":"Tourner \xE0 gauche","remote.right":"Tourner \xE0 droite","remote.stop":"Arr\xEAter","remote.fast":"Rapide","sheet.close":"Fermer","group.mode":"Mode","group.suction":"Aspiration","group.mopping":"Lavage des sols","group.route":"Itin\xE9raire","group.carpets":"Tapis","group.station_status":"\xC9tat","group.station_actions":"Actions","group.mop_washing":"Lavage de la serpilli\xE8re","group.drying":"S\xE9chage","group.emptying":"Vidage et eau","group.obstacles":"Obstacles et IA","group.charging":"Recharge","group.dnd":"Ne pas d\xE9ranger","group.voice":"Voix et lumi\xE8res","group.map":"Carte","group.system":"Syst\xE8me","group.other":"Autres","group.diagnostics":"Diagnostic","group.consumables":"Consommables","group.totals":"Totaux","group.order":"Ordre de nettoyage","group.room_settings":"R\xE9glages de la pi\xE8ce","group.shortcuts":"Raccourcis","group.schedule":"Programmation","group.runs":"Nettoyages r\xE9cents","group.cruising_runs":"Patrouilles r\xE9centes","group.saved_floors":"\xC9tages enregistr\xE9s","group.map_recovery":"Sauvegardes de la carte","group.obstacle_photos":"Obstacles","consumable.main_brush":"Brosse principale","consumable.side_brush":"Brosse lat\xE9rale","consumable.filter":"Filtre","consumable.mop_pad":"Serpilli\xE8re","consumable.sensor_dirty":"Capteurs","consumable.wheel_dirty":"Roue","consumable.water_outlet_filter_dirty":"Filtre de sortie d'eau","consumable.onboard_dirty_water_tank":"R\xE9servoir d'eau sale embarqu\xE9","consumable.reset":"R\xE9initialiser","consumable.reset_name":"R\xE9initialiser\xA0: {name}","consumable.confirm":"R\xE9initialiser\xA0: {name}\xA0?","consumable.left":"encore {h}","maint.all_good":"Tout est en ordre","maint.replace_one":"\xC0 remplacer bient\xF4t\xA0: {name}","maint.due_many":"{n} \xE9l\xE9ments \xE0 remplacer bient\xF4t","maint.next":"\xC0 suivre\xA0: {name}","maint.hours":"{n} h","maint.days":"environ {n} jours","rooms.customize":"R\xE9glages par pi\xE8ce","rooms.customize_off":"Activez les r\xE9glages par pi\xE8ce pour choisir le mode, l'aspiration et l'eau de chaque pi\xE8ce.","rooms.hidden":"Masqu\xE9e","rooms.order":"Ordre","rooms.move_up":"Monter dans l'ordre","rooms.move_down":"Descendre dans l'ordre","rooms.none":"Aucune pi\xE8ce sur cette carte","history.empty":"Aucun nettoyage pour l'instant","history.completed":"Termin\xE9","history.interrupted":"Interrompu","history.show_map":"Afficher la carte","history.hide_map":"Masquer la carte","common.cancel":"Annuler","common.confirm":"Confirmer","common.on":"Activ\xE9","common.off":"D\xE9sactiv\xE9","common.none":"Aucun","common.read_only":"Lecture seule","common.more_info":"Plus d'informations","error.no_device":"Choisissez votre robot dans l'\xE9diteur de la carte","error.not_found":"Aucun robot Dreame trouv\xE9 pour cet appareil","error.service":"\xC9chec de l'action\xA0: {msg}","editor.device_id":"Robot","editor.name":"Nom","editor.icon":"Ic\xF4ne","editor.color":"Couleur","editor.modes":"Modes de nettoyage","editor.default_mode":"Mode par d\xE9faut","editor.rotate":"Rotation suppl\xE9mentaire de la carte","editor.map_height":"Hauteur de la carte (px, 0 = automatique)","editor.show_path":"Afficher le trajet de nettoyage","editor.show_restrictions":"Afficher les zones interdites et les murs virtuels","editor.simplify_map":"Carte vectoris\xE9e simplifi\xE9e","editor.show_room_labels":"Afficher le nom des pi\xE8ces","wetness.dry":"Sec","wetness.moist":"Humide","wetness.wet":"Mouill\xE9","map.active_floor":"Actif","editor.show_furniture":"Afficher les meubles et les tapis","editor.show_obstacles":"Afficher les obstacles","editor.setting":"R\xE9glage","editor.station_actions":"Boutons","editor.station_actions_helper":"Sans s\xE9lection, les quatre premiers dont dispose le robot sont affich\xE9s.","group.about":"\xC0 propos","about.version":"Version de la carte","about.firmware":"Firmware du robot","about.debug":"Infos de d\xE9bogage","about.download":"T\xE9l\xE9charger","about.copy":"Copier","about.copied":"Infos de d\xE9bogage copi\xE9es","about.report":"Signaler un probl\xE8me","about.debug_note":"Les infos de d\xE9bogage listent les entit\xE9s, \xE9tats et r\xE9glages du robot, sans jetons, adresses IP et MAC, e-mails ni num\xE9ros de s\xE9rie. Elles contiennent le nom des pi\xE8ces et leur position sur la carte\xA0: v\xE9rifiez-les avant de les joindre \xE0 un rapport.","obstacle.unknown":"Obstacle","obstacle.confidence":"Fiabilit\xE9 {n}\xA0%","obstacle.ignored":"Ignor\xE9, le robot passe dessus","obstacle.ignore":"Ignorer cet obstacle","obstacle.unignore":"Ne plus ignorer","map.restore":"Restaurer","map.restore_confirm":"Restaurer {name}\xA0?","map.temporary":"Carte temporaire active","map.save_temp":"Enregistrer","map.discard_temp":"Supprimer","editor.hide":"Sections masqu\xE9es","editor.map_options":"Carte","editor.section.header":"En-t\xEAte","editor.section.alerts":"Alertes","editor.section.status":"Indicateurs d'\xE9tat","editor.section.map":"Carte","editor.section.modes":"S\xE9lecteur de mode","editor.section.shortcuts":"Raccourcis","editor.section.quick":"R\xE9glages rapides","editor.section.actions":"Boutons","editor.section.menu":"Menu"},Ko={"mode.all":"Toda la casa","mode.rooms":"Habitaciones","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Ir a","hint.all":"Limpia todas las habitaciones con los ajustes actuales","hint.rooms":"Toca las habitaciones que quieres limpiar, en orden","hint.zone":"Arrastra en el mapa para dibujar una zona","hint.zone_edit":"Arrastra la zona o su esquina para ajustarla","hint.spot":"Toca el punto que quieres limpiar","hint.goto":"Toca a d\xF3nde debe ir el robot","action.start":"Iniciar","action.pause":"Pausar","action.resume":"Reanudar","action.stop":"Detener","action.dock":"Base","action.locate":"Localizar","action.clean_rooms":"Limpiar {n} cuartos","action.clean_room":"Limpiar 1 cuarto","action.clean_zones":"Limpiar {n} zonas","action.clean_zone":"Limpiar 1 zona","action.clean_spot":"Limpiar aqu\xED","action.go_here":"Ir aqu\xED","action.clear":"Borrar selecci\xF3n","action.passes":"Pasadas","action.stain_cleaning":"Limpieza de manchas","map.zoom_in":"Acercar","map.zoom_out":"Alejar","map.fit":"Ajustar el mapa","map.loading":"Cargando el mapa","map.unavailable":"Mapa no disponible","map.static_hint":"Activa la c\xE1mara \xABDatos del mapa actual\xBB para el mapa interactivo","map.delete_zone":"Eliminar zona","map.edit_zone":"Cambiar el tama\xF1o de la zona (flechas, May\xFAs + flechas para moverla)","map.max_zones":"Como m\xE1ximo {n} zonas","status.battery":"Bater\xEDa","status.progress":"Progreso","status.area":"\xC1rea","status.time":"Tiempo","status.room":"Habitaci\xF3n","status.drying":"Secado","status.last_run":"\xDAltima limpieza","status.offline":"El robot est\xE1 sin conexi\xF3n","sheet.cleaning":"Limpieza","sheet.rooms":"Habitaciones","sheet.station":"Estaci\xF3n","sheet.maintenance":"Mantenimiento","sheet.settings":"Ajustes","sheet.history":"Historial","sheet.remote":"Control remoto","remote.hint":"Mant\xE9n pulsada una flecha para mover el robot y su\xE9ltala para detenerlo.","remote.forward":"Adelante","remote.back":"Atr\xE1s","remote.left":"Girar a la izquierda","remote.right":"Girar a la derecha","remote.stop":"Detener","remote.fast":"R\xE1pido","sheet.close":"Cerrar","group.mode":"Modo","group.suction":"Aspiraci\xF3n","group.mopping":"Fregado","group.route":"Ruta","group.carpets":"Alfombras","group.station_status":"Estado","group.station_actions":"Acciones","group.mop_washing":"Lavado de la mopa","group.drying":"Secado","group.emptying":"Vaciado y agua","group.obstacles":"Obst\xE1culos e IA","group.charging":"Carga","group.dnd":"No molestar","group.voice":"Voz y luces","group.map":"Mapa","group.system":"Sistema","group.other":"Otros","group.diagnostics":"Diagn\xF3stico","group.consumables":"Consumibles","group.totals":"Totales","group.order":"Orden de limpieza","group.room_settings":"Ajustes de la habitaci\xF3n","group.shortcuts":"Atajos","group.schedule":"Programaci\xF3n","group.runs":"Limpiezas recientes","group.cruising_runs":"Patrullas recientes","group.saved_floors":"Plantas guardadas","group.map_recovery":"Copias de seguridad del mapa","group.obstacle_photos":"Obst\xE1culos","consumable.main_brush":"Cepillo principal","consumable.side_brush":"Cepillo lateral","consumable.filter":"Filtro","consumable.mop_pad":"Mopa","consumable.sensor_dirty":"Sensores","consumable.wheel_dirty":"Rueda","consumable.water_outlet_filter_dirty":"Filtro de salida de agua","consumable.onboard_dirty_water_tank":"Dep\xF3sito interno de agua sucia","consumable.reset":"Restablecer","consumable.reset_name":"Restablecer {name}","consumable.confirm":"\xBFRestablecer {name}?","consumable.left":"quedan {h}","maint.all_good":"Todo en orden","maint.replace_one":"Cambiar pronto: {name}","maint.due_many":"{n} piezas por cambiar pronto","maint.next":"Siguiente: {name}","maint.hours":"{n} h","maint.days":"unos {n} d\xEDas","rooms.customize":"Ajustes por habitaci\xF3n","rooms.customize_off":"Activa los ajustes por habitaci\xF3n para elegir el modo, la succi\xF3n y el agua de cada habitaci\xF3n.","rooms.hidden":"Oculta","rooms.order":"Orden","rooms.move_up":"Subir en el orden","rooms.move_down":"Bajar en el orden","rooms.none":"No hay habitaciones en este mapa","history.empty":"Todav\xEDa no hay limpiezas","history.completed":"Completada","history.interrupted":"Interrumpida","history.show_map":"Mostrar el mapa","history.hide_map":"Ocultar el mapa","common.cancel":"Cancelar","common.confirm":"Confirmar","common.on":"Activado","common.off":"Desactivado","common.none":"Ninguno","common.read_only":"Solo lectura","common.more_info":"M\xE1s informaci\xF3n","error.no_device":"Elige tu robot en el editor de la tarjeta","error.not_found":"No se encontr\xF3 ning\xFAn robot Dreame para este dispositivo","error.service":"La acci\xF3n ha fallado: {msg}","editor.device_id":"Robot","editor.name":"Nombre","editor.icon":"Icono","editor.color":"Color","editor.modes":"Modos de limpieza","editor.default_mode":"Modo predeterminado","editor.rotate":"Rotaci\xF3n adicional del mapa","editor.map_height":"Altura del mapa (px, 0 = autom\xE1tica)","editor.show_path":"Mostrar el recorrido de limpieza","editor.show_restrictions":"Mostrar zonas prohibidas y paredes virtuales","editor.simplify_map":"Mapa vectorial simplificado","editor.show_room_labels":"Mostrar los nombres de las habitaciones","wetness.dry":"Seco","wetness.moist":"H\xFAmedo","wetness.wet":"Mojado","map.active_floor":"Activo","editor.show_furniture":"Mostrar muebles y alfombras","editor.show_obstacles":"Mostrar obst\xE1culos","editor.setting":"Ajuste","editor.station_actions":"Botones","editor.station_actions_helper":"Sin selecci\xF3n, se muestran los cuatro primeros que tiene el robot.","group.about":"Acerca de","about.version":"Versi\xF3n de la tarjeta","about.firmware":"Firmware del robot","about.debug":"Datos de depuraci\xF3n","about.download":"Descargar","about.copy":"Copiar","about.copied":"Informaci\xF3n de depuraci\xF3n copiada","about.report":"Informar de un problema","about.debug_note":"La informaci\xF3n de depuraci\xF3n incluye las entidades, los estados y los ajustes del robot, sin tokens, direcciones IP y MAC, correos electr\xF3nicos ni n\xFAmeros de serie. Incluye los nombres de las habitaciones y su posici\xF3n en el mapa: rev\xEDsala antes de adjuntarla a un informe.","obstacle.unknown":"Obst\xE1culo","obstacle.confidence":"Confianza del {n}%","obstacle.ignored":"Ignorado, el robot pasa por encima","obstacle.ignore":"Ignorar obst\xE1culo","obstacle.unignore":"Dejar de ignorar","map.restore":"Restaurar","map.restore_confirm":"\xBFRestaurar {name}?","map.temporary":"Mapa temporal activo","map.save_temp":"Guardar mapa","map.discard_temp":"Descartar","editor.hide":"Secciones ocultas","editor.map_options":"Mapa","editor.section.header":"Encabezado","editor.section.alerts":"Alertas","editor.section.status":"Indicadores de estado","editor.section.map":"Mapa","editor.section.modes":"Selector de modo","editor.section.shortcuts":"Atajos","editor.section.quick":"Ajustes r\xE1pidos","editor.section.actions":"Botones","editor.section.menu":"Men\xFA"},_i={en:Rt,it:qo,de:Uo,fr:jo,es:Ko};function vi(i){return i?.locale?.language||i?.language||"en"}function Tt(i,o){return vi(i).split("-")[0]==="de"?o:o.toLowerCase()}function T(i,o,e){let t=vi(i),r=(_i[t]||_i[t.split("-")[0]]||Rt)[o]??Rt[o]??o;if(e)for(let[s,c]of Object.entries(e))r=r.replace(`{${s}}`,String(c));return r}var S="dreame_vacuum",Bo=/_room_(\d+)_/,Wo=new Set(["unavailable","unknown",""]),V=new Set(["cleaning","returning","paused"]);function Be(i){let o=i?.attributes.selected_map_id??i?.attributes.selected_map;return o==null||o===""?void 0:String(o)}function x(i){return!!i&&!Wo.has(i.state)}function le(i){return i.charAt(0).toUpperCase()+i.slice(1).replace(/_/g," ")}function B(i){if(!x(i)||i.attributes.restored)return!1;let o=i.attributes.options;return!(Array.isArray(o)&&(o.length===0||o.length===1&&o[0]==="unavailable"))}function Ct(i,o,e){let t=i.states[o],n=i.states[e],r=s=>s?(x(s)?2:0)+(s.attributes.restored?0:1):-1;return r(t)>r(n)}function We(i,o){return i.entities!==o.entities||i.devices!==o.devices||i.locale!==o.locale||i.language!==o.language||i.formatEntityState!==o.formatEntityState}function Zo(i,o){if(o.device_id)return o.device_id;if(o.entity)return i.entities?.[o.entity]?.device_id??void 0}function de(i,o){let e=Zo(i,o),t=e?i.devices?.[e]:void 0,n={deviceId:e,deviceName:t?.name_by_user||t?.name||"",global:new Map,rooms:new Map,all:[]};if(!e)return o.entity&&(n.vacuum=o.entity),n;for(let r of Object.values(i.entities||{})){if(r.device_id!==e)continue;let s=r.entity_id;n.all.push(s);let c=s.split(".")[0],a=r.translation_key||(c==="vacuum"?"vacuum":void 0);if(c==="vacuum"){(!n.vacuum||Ct(i,s,n.vacuum))&&(n.vacuum=s);continue}if(!a)continue;let l=`${c}.${a}`,d=c!=="camera"?Bo.exec(s):null;if(d){let p=Number(d[1]),h=n.rooms.get(p);h||n.rooms.set(p,h=new Map),(!h.has(l)||Ct(i,s,h.get(l)))&&h.set(l,s)}else(!n.global.has(l)||Ct(i,s,n.global.get(l)))&&n.global.set(l,s)}return!n.vacuum&&o.entity&&(n.vacuum=o.entity),n.all.sort(),n}function yi(i){return Object.values(i.entities||{}).find(e=>e.platform===S&&e.entity_id.startsWith("vacuum.")&&e.device_id)?.device_id??void 0}function xi(i){let o=/github\.com\/[^/]+\/dreame-vacuum(?:[/?#]|$)/i,t=Object.values(i.states).find(n=>n.entity_id.startsWith("update.")&&(String(n.attributes.entity_picture??"").includes(`/${S}/icon`)||o.test(String(n.attributes.release_url??""))))?.attributes.installed_version;return typeof t=="string"?t:void 0}function ue(i,o,e){if(!i)return"";let t=String(i.attributes.friendly_name??i.entity_id),n=o.trim();return n&&t.startsWith(n)&&(t=t.slice(n.length).trim()),e&&t.endsWith(e)&&(t=t.slice(0,-e.length).trim()),t||(t=String(i.attributes.friendly_name??i.entity_id)),t.charAt(0).toUpperCase()+t.slice(1)}function pe(i,o,e){let t=(o.vacuum?i.states[o.vacuum]?.attributes:void 0)??{},n=t.rooms,r;return n&&typeof n=="object"&&!Array.isArray(n)?r=n[t.selected_map]??Object.values(n)[0]:Array.isArray(n)&&(r=n),!r?.length&&e&&(r=e),(r??[]).filter(s=>Number.isFinite(Number(s.id))).map(s=>{let c=Number(s.id),a=o.rooms.get(c)?.get("select.visibility");return{id:c,name:String(s.name??`#${c}`),icon:s.icon,hidden:a?i.states[a]?.state==="hidden":!1}})}function D(i,o,e){if(i.kind==="vector")return[(o+32768)/10,6554-(e+32768)/10];let[t,n,r,s,c,a]=i.affine;return[t*o+n*e+r,s*o+c*e+a]}function me(i,o,e){if(i.kind==="vector")return[Math.round(o*10-32768),Math.round((6554-e)*10-32768)];let[t,n,r,s,c,a]=i.affine,l=t*c-n*s;if(!l)return[0,0];let d=o-r,p=e-a;return[Math.round((c*d-n*p)/l),Math.round((t*p-s*d)/l)]}function Pt(i,o){return[[o[0],o[1]],[o[2],o[1]],[o[2],o[3]],[o[0],o[3]]].flatMap(([t,n])=>D(i,t,n))}function Ht(i,o,e){let t=me(i,o[0],o[1]),n=me(i,e[0],e[1]);return[Math.min(t[0],n[0]),Math.min(t[1],n[1]),Math.max(t[0],n[0]),Math.max(t[1],n[1])]}function Ot(i,o,e=0){let t=(s,c)=>Math.abs(c-s)>=e?c:s+(c>=s?e:-e),n=t(i[0],o[0]),r=t(i[1],o[1]);return[Math.min(i[0],n),Math.min(i[1],r),Math.max(i[0],n),Math.max(i[1],r)]}function Mi(i,o){for(let e=i.length-1;e>=0;e--){let t=i[e];if(o[0]>=t[0]&&o[0]<=t[2]&&o[1]>=t[1]&&o[1]<=t[3])return e}return-1}function Yo(i){if(!Array.isArray(i)||i.length<3)return;let[o,e,t]=i,n=[[o.vacuum.x,o.vacuum.y,1],[e.vacuum.x,e.vacuum.y,1],[t.vacuum.x,t.vacuum.y,1]],r=g=>g[0][0]*(g[1][1]*g[2][2]-g[1][2]*g[2][1])-g[0][1]*(g[1][0]*g[2][2]-g[1][2]*g[2][0])+g[0][2]*(g[1][0]*g[2][1]-g[1][1]*g[2][0]),s=r(n);if(!s)return;let c=g=>[0,1,2].map(v=>r(n.map((y,b)=>y.map((z,E)=>E===v?g[b]:z)))/s),[a,l,d]=c([o.map.x,e.map.x,t.map.x]),[p,h,f]=c([o.map.y,e.map.y,t.map.y]);return[a,l,d,p,h,f]}function Xo(i,o){let e=[137,80,78,71,13,10,26,10];for(let r=0;r<8;r++)if(i[r]!==e[r])throw new Error("Not a PNG image");let t=new DataView(i.buffer,i.byteOffset,i.byteLength),n=8;for(;n+8<=i.length;){let r=t.getUint32(n),s=String.fromCharCode(...i.subarray(n+4,n+8)),c=i.subarray(n+8,n+8+r);if(n+=12+r,s==="IEND")break;if(s!=="zTXt"&&s!=="tEXt")continue;let a=c.indexOf(0);if(!(a<0||String.fromCharCode(...c.subarray(0,a))!==o))return s==="zTXt"?{data:c.subarray(a+2),compressed:!0}:{data:c.subarray(a+1),compressed:!1}}}async function Go(i){let o=new Blob([i]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(o).arrayBuffer())}async function Ei(i){let o=Xo(i,"ValetudoMap");if(!o)throw new Error("No ValetudoMap data in the image");let e=o.compressed?await Go(o.data):o.data;return nn(JSON.parse(new TextDecoder().decode(e)))}function Jo(i){let o=[],e=i.compressedPixels;if(Array.isArray(e)&&e.length){for(let r=0;r+2<e.length;r+=3)e[r+2]>0&&o.push([e[r],e[r+1],e[r+2]]);return o}let t=i.pixels;if(!Array.isArray(t))return o;let n=[];for(let r=0;r+1<t.length;r+=2)n.push([t[r],t[r+1]]);n.sort((r,s)=>r[1]-s[1]||r[0]-s[0]);for(let[r,s]of n){let c=o[o.length-1];c&&c[1]===s&&c[0]+c[2]===r?c[2]++:c&&c[1]===s&&r<c[0]+c[2]||o.push([r,s,1])}return o}function Pe(i){let o=[...i].sort((n,r)=>n[1]-r[1]||n[0]-r[0]),e=new Map,t=[];for(let[n,r,s]of o){let c=`${n}:${s}`,a=e.get(c);if(a&&a.y+a.h===r)a.h++;else{let l={x:n,y:r,n:s,h:1};e.set(c,l),t.push(l)}}return t.map(n=>`M${n.x} ${n.y}h${n.n}v${n.h}h${-n.n}z`).join("")}var wi=(i,o)=>(i+32768)*65536+(o+32768);function Qo(i,o,e){let t=e[0]-o[0],n=e[1]-o[1],r=t*t+n*n;if(r===0)return(i[0]-o[0])**2+(i[1]-o[1])**2;let s=Math.max(0,Math.min(1,((i[0]-o[0])*t+(i[1]-o[1])*n)/r)),c=o[0]+s*t,a=o[1]+s*n;return(i[0]-c)**2+(i[1]-a)**2}function Ge(i,o){if(i.length<=2)return i;let e=i[0],t=i[i.length-1],n=-1,r=0;for(let s=1;s<i.length-1;s++){let c=Qo(i[s],e,t);c>n&&(n=c,r=s)}if(n>o){let s=Ge(i.slice(0,r+1),o),c=Ge(i.slice(r),o);return[...s.slice(0,-1),...c]}return[e,t]}function $i(i){let o=i.length;if(o<3)return i;let e=[];for(let t=0;t<o;t++){let n=i[(t-1+o)%o],r=i[t],s=i[(t+1)%o];(r[0]-n[0])*(s[1]-r[1])-(r[1]-n[1])*(s[0]-r[0])!==0&&e.push(r)}return e}function ki(i,o){let e=$i(i);if(e.length<=4||o<=0)return e;let t=1,n=-1;for(let l=1;l<e.length;l++){let d=(e[l][0]-e[0][0])**2+(e[l][1]-e[0][1])**2;d>n&&(n=d,t=l)}let r=o*o,s=Ge(e.slice(0,t+1),r),c=Ge([...e.slice(t),e[0]],r),a=$i([...s.slice(0,-1),...c.slice(0,-1)]);return a.length>=3?a:e}function zi(i){let o=0;for(let e=0;e<i.length;e++){let[t,n]=i[e],[r,s]=i[(e+1)%i.length];o+=t*s-r*n}return o/2}function en(i,o=.5){let e=[];for(let r of i){let s=e[e.length-1];(!s||Math.hypot(r[0]-s[0],r[1]-s[1])>=o)&&e.push([r[0],r[1]])}for(;e.length>1&&Math.hypot(e[0][0]-e[e.length-1][0],e[0][1]-e[e.length-1][1])<o;)e.pop();if(e.length<3)return e;let t=[],n=e.length;for(let r=0;r<n;r++){let s=e[(r-1+n)%n],c=e[r],a=e[(r+1)%n],l=c[0]-s[0],d=c[1]-s[1],p=a[0]-c[0],h=a[1]-c[1];Math.abs(l*h-d*p)/Math.max(1e-6,Math.hypot(l,d)*Math.hypot(p,h))>.02&&t.push(c)}return t.length>=3?t:e}function tn(i,o=.2,e=3.5){let t=i.map(([r,s])=>[r,s]),n=t.length;if(n<3)return t;for(let r=0;r<2;r++)for(let s=0;s<n;s++){let c=t[s],a=t[(s+1)%n],l=Math.abs(a[0]-c[0]),d=Math.abs(a[1]-c[1]);if(!(Math.hypot(l,d)<2.5)){if(d>0&&d<=l*o&&d<=e){let p=(c[1]+a[1])/2;c[1]=p,a[1]=p}else if(l>0&&l<=d*o&&l<=e){let p=(c[0]+a[0])/2;c[0]=p,a[0]=p}}}return en(t,.6)}function on(i,o){let e=r=>Number.isInteger(r)?String(r):String(Math.round(r*10)/10),t=i.length;if(o<=0||t<3)return`M${e(i[0][0])} ${e(i[0][1])}${i.slice(1).map(([r,s])=>`L${e(r)} ${e(s)}`).join("")}Z`;let n="";for(let r=0;r<t;r++){let s=i[(r-1+t)%t],c=i[r],a=i[(r+1)%t],l=c[0]-s[0],d=c[1]-s[1],p=a[0]-c[0],h=a[1]-c[1],f=Math.hypot(l,d),g=Math.hypot(p,h),v=Math.min(o,f*.35,g*.35);if(v<.25)n+=r===0?`M${e(c[0])} ${e(c[1])}`:`L${e(c[0])} ${e(c[1])}`;else{let y=c[0]-l/f*v,b=c[1]-d/f*v,z=c[0]+p/g*v,E=c[1]+h/g*v;n+=r===0?`M${e(y)} ${e(b)}`:`L${e(y)} ${e(b)}`,n+=`Q${e(c[0])} ${e(c[1])} ${e(z)} ${e(E)}`}}return`${n}Z`}function Ze(i,o={}){if(!i.length)return"";let e=o.denoise??!0,t=o.epsilon??2.2,n=o.minArea??12,r=o.minHoleArea??55,s=o.snapOrtho??!0,c=o.cornerRadius??.9,a=1/0,l=1/0,d=-1/0,p=-1/0;for(let[_,$,k]of i)_<a&&(a=_),$<l&&(l=$),_+k>d&&(d=_+k),$+1>p&&(p=$+1);let h=d-a+2,f=p-l+2;if(h*f>4e6)return Pe(i);let g=new Uint8Array(h*f),v=(_,$)=>$*h+_;for(let[_,$,k]of i){let w=($-l+1)*h+(_-a+1);g.fill(1,w,w+k)}if(e){let _=new Uint8Array(h*f);for(let $=0;$<2;$++){_.set(g);for(let k=1;k<f-1;k++)for(let M=1;M<h-1;M++){let w=v(M,k);if(g[w])continue;g[w-1]+g[w+1]+g[w-h]+g[w+h]>=3&&(_[w]=1)}g.set(_)}for(let $=0;$<2;$++){_.set(g);for(let k=1;k<f-1;k++)for(let M=1;M<h-1;M++){let w=v(M,k);if(!g[w])continue;g[w-1]+g[w+1]+g[w-h]+g[w+h]<=1&&(_[w]=0)}g.set(_)}}else for(let _=1;_<f-1;_++)for(let $=1;$<h-1;$++){let k=v($,_);if(!g[k])continue;g[k-1]+g[k+1]+g[k-h]+g[k+h]+g[k-h-1]+g[k-h+1]+g[k+h-1]+g[k+h+1]===0&&(g[k]=0)}let y=new Map,b=(_,$,k,M)=>{let w=wi(_,$),C=y.get(w);C||y.set(w,C=[]),C.push([k,M])};for(let _=1;_<f-1;_++){let $=_-1+l;for(let k=1;k<h-1;k++){let M=v(k,_);if(!g[M])continue;let w=k-1+a;g[M-h]||b(w,$,w+1,$),g[M+1]||b(w+1,$,w+1,$+1),g[M+h]||b(w+1,$+1,w,$+1),g[M-1]||b(w,$+1,w,$)}}let z=[];for(let[_,$]of y)for(;$.length;){let k=_%65536-32768,M=Math.floor(_/65536)-32768,w=$.pop(),C=[[M,k]],j=M,O=k,R=w[0],P=w[1],Fe=0;for(;(R!==M||P!==k)&&Fe++<5e5;){C.push([R,P]);let Z=y.get(wi(R,P));if(!Z||!Z.length)break;let Gt=0;if(Z.length>1){let zo=R-j,So=P-O,Jt=Z.findIndex(([Mo,Eo])=>zo*(Eo-P)-So*(Mo-R)>0);Gt=Jt>=0?Jt:0}let[$o,ko]=Z.splice(Gt,1)[0];j=R,O=P,R=$o,P=ko}C.length>=3&&z.push(C)}if(!z.length)return Pe(i);let E=z.map(_=>{let $=zi(_),k=$<0,M=Math.abs($),w=ki(_,t);return s&&w.length>=3&&(w=tn(w),t>0&&(w=ki(w,t*.55))),{pts:w,isHole:k,area:Math.max(M,Math.abs(zi(w)))}}).filter(_=>_.pts.length>=3),N=E.filter(_=>_.isHole?_.area>=r:_.area>=n),G=E.filter(_=>!_.isHole);return(N.some(_=>!_.isHole)?N:(G.length?G:E).sort((_,$)=>$.area-_.area).slice(0,1)).map(({pts:_})=>on(_,c)).join("")}function nn(i){if(!i||!Array.isArray(i.layers))throw new Error("Invalid map data");let o=Number(i.pixelSize)||5,e={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},t=(b,z)=>{e.minX=Math.min(e.minX,b),e.minY=Math.min(e.minY,z),e.maxX=Math.max(e.maxX,b),e.maxY=Math.max(e.maxY,z)},n="",r="",s=[],c=[],a=[],l=[];for(let b of i.layers){let z=Jo(b);if(z.length){for(let[E,N,G]of z)t(E*o,N*o),t((E+G)*o,(N+1)*o);if(b.type==="floor")n+=Pe(z),s.push(...z),a.push(...z);else if(b.type==="wall")r+=Pe(z),c.push(...z);else if(b.type==="segment"){let E=Number(b.metaData?.segmentId);if(!Number.isFinite(E))continue;a.push(...z);let N=new Map,G=0,ft=0,_=0,$=1/0,k=1/0,M=-1/0,w=-1/0;for(let[j,O,R]of z){let P=N.get(O);P||N.set(O,P=[]),P.push([j,R]),G+=(j+R/2)*R,ft+=(O+.5)*R,_+=R,$=Math.min($,j),k=Math.min(k,O),M=Math.max(M,j+R),w=Math.max(w,O+1)}let C=[G/_*o,ft/_*o];if(!Ri(N,C[0]/o,C[1]/o)){let j=Math.round((k+w)/2),O=sn(N,j);if(O){let[R,P]=O.runs.reduce((Fe,Z)=>Z[1]>Fe[1]?Z:Fe);C=[(R+P/2)*o,(O.y+.5)*o]}}l.push({id:E,name:b.metaData?.name??void 0,d:Pe(z),smoothD:Ze(z,{denoise:!0,epsilon:2.2,minArea:12,minHoleArea:55,snapOrtho:!0,cornerRadius:.9}),rows:N,mid:C,size:[(M-$)*o,(w-k)*o]})}}}let d=b=>b&&b.points?.length>=2?{x:b.points[0],y:b.points[1],angle:Number(b.metaData?.angle)||0}:void 0,p=Array.isArray(i.entities)?i.entities:[],h=d(p.find(b=>b.type==="robot_position")),f=d(p.find(b=>b.type==="charger_location"));h&&t(h.x,h.y),f&&t(f.x,f.y);let g=(b,z=0)=>p.filter(E=>E.type===b&&Array.isArray(E.points)&&E.points.length>=z).map(E=>E.points),v=g("path").map(rn).filter(b=>b.length>=4);Number.isFinite(e.minX)||Object.assign(e,{minX:0,minY:0,maxX:100,maxY:100}),l.sort((b,z)=>b.id-z.id);let y=a.length?Ze(a,{denoise:!0,epsilon:2.2,minArea:16,minHoleArea:55,snapOrtho:!0,cornerRadius:1.2}):"";return{kind:"vector",pixelSize:o,rotation:an(360-(Number(i.metaData?.rotation)||0)),floor:n,walls:r,smoothFloor:y||Ze(s,{denoise:!0,epsilon:2.2,minArea:16,minHoleArea:55,snapOrtho:!0,cornerRadius:1.2}),smoothWalls:y||Ze(c,{denoise:!1,epsilon:1.4,minArea:10,minHoleArea:55,snapOrtho:!0,cornerRadius:0}),segments:l,robot:h,charger:f,paths:v,noGo:g("no_go_area",6),noMop:g("no_mop_area",6),virtualWalls:g("virtual_wall",4),activeZones:g("active_zone",6),bounds:e}}function rn(i){let o=[];for(let e=0;e+1<i.length;e+=2){let t=i[e],n=i[e+1];!Number.isFinite(t)||!Number.isFinite(n)||o.length>=2&&o[o.length-2]===t&&o[o.length-1]===n||o.push(t,n)}return o}function Ai(i){let o="";for(let e of i){let t=e.length&-2;if(!(t<4)){o+=`M${e[0]} ${e[1]}L`;for(let n=2;n<t;n+=2)o+=(n>2?" ":"")+`${e[n]} ${e[n+1]}`}}return o}function sn(i,o){let e;for(let[t,n]of i)(!e||Math.abs(t-o)<Math.abs(e.y-o))&&(e={y:t,runs:n});return e}function Ri(i,o,e){return!!i.get(Math.floor(e))?.some(([n,r])=>o>=n&&o<n+r)}function Ti(i,o,e){if(i.kind==="vector"){let s=o/i.pixelSize,c=e/i.pixelSize;return i.segments.find(a=>Ri(a.rows,s,c))?.id}let[t,n]=me(i,o,e),r=i.rooms.filter(s=>t>=s.box[0]&&t<=s.box[2]&&n>=s.box[1]&&n<=s.box[3]);return r.sort((s,c)=>(s.box[2]-s.box[0])*(s.box[3]-s.box[1])-(c.box[2]-c.box[0])*(c.box[3]-c.box[1])),r[0]?.id}function an(i){return(Math.round((Number(i)||0)/90)*90%360+360)%360}function Ci(i,o,e,t){let n=Yo(i.calibration_points);if(!n)return;let r={kind:"image",url:o,width:e,height:t,rotation:0,affine:n,rooms:[],bounds:{minX:0,minY:0,maxX:e,maxY:t}},s=i.rooms&&typeof i.rooms=="object"?Object.values(i.rooms):[];for(let a of s){let l=Number(a.room_id??a.id);if(!Number.isFinite(l)||![a.x0,a.y0,a.x1,a.y1].every(Number.isFinite))continue;let d=[Math.min(a.x0,a.x1),Math.min(a.y0,a.y1),Math.max(a.x0,a.x1),Math.max(a.y0,a.y1)],p=Number.isFinite(a.x)?a.x:(d[0]+d[2])/2,h=Number.isFinite(a.y)?a.y:(d[1]+d[3])/2;r.rooms.push({id:l,box:d,mid:D(r,p,h)})}let c=i.vacuum_position;if(c&&Number.isFinite(c.x)){let[a,l]=D(r,c.x,c.y);r.robot={x:a,y:l,angle:0}}return r}var H=i=>typeof i=="number"&&Number.isFinite(i)?i:Number(i);function Ni(i,o,e,t,n){let r=n*Math.PI/180,s=Math.cos(r),c=Math.sin(r);return[[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]].map(([a,l])=>[i+a*s-l*c,o+a*c+l*s])}function Pi(i){return(Array.isArray(i?.furnitures)?i.furnitures:[]).map(e=>({x:H(e.x),y:H(e.y),w:H(e.width),h:H(e.height),angle:H(e.angle)||0,type:e.type?String(e.type):void 0})).filter(e=>[e.x,e.y,e.w,e.h].every(Number.isFinite)&&e.w>0&&e.h>0)}var Ye=50;function Nt(i){return(Array.isArray(i)?i:[]).map(e=>[e.x0,e.y0,e.x1,e.y1,e.x2,e.y2,e.x3,e.y3].map(H)).filter(e=>e.every(Number.isFinite))}function Si(i){let o=i.filter((t,n)=>n%2===0),e=i.filter((t,n)=>n%2===1);return[Math.min(...o),Math.min(...e),Math.max(...o),Math.max(...e)]}function Hi(i){let o=Nt(i?.deleted_carpets).map(Si),e=Nt(i?.detected_carpets).filter(t=>{let[n,r,s,c]=Si(t);return!o.some(a=>n>=a[0]-Ye&&r>=a[1]-Ye&&s<=a[2]+Ye&&c<=a[3]+Ye)});return[...Nt(i?.carpets),...e]}var He={passableThresholds:[],impassableThresholds:[],ramps:[],curtains:[]};function Xe(i){let o=Array.isArray(i)?i:[],e=[];for(let t of o){if(!t||typeof t!="object")continue;if(Array.isArray(t)){let c=t.map(H);c.length>=8&&c.slice(0,8).every(Number.isFinite)?e.push({kind:"area",points:c.slice(0,8)}):c.length>=4&&c.slice(0,4).every(Number.isFinite)&&e.push({kind:"line",points:c.slice(0,4)});continue}let n=t,r=[n.x0,n.y0,n.x1,n.y1,n.x2,n.y2,n.x3,n.y3].map(H);if(r.every(Number.isFinite)){e.push({kind:"area",points:r});continue}let s=[n.x0,n.y0,n.x1,n.y1].map(H);s.every(Number.isFinite)&&e.push({kind:"line",points:s})}return e}function Oi(i){return i?{passableThresholds:Xe(i.passable_thresholds),impassableThresholds:Xe(i.impassable_thresholds),ramps:Xe(i.ramps),curtains:Xe(i.curtains)}:He}function Ii(i){let o=i?.obstacles&&typeof i.obstacles=="object"?Object.entries(i.obstacles):[],e=Object.entries(i?.obstacle_picture??{});return o.map(([t,n])=>({id:t,x:H(n.x),y:H(n.y),type:n.type?String(n.type):void 0,room:n.room?String(n.room):void 0,possibility:Number.isFinite(H(n.possibility))?H(n.possibility):void 0,ignored:/ignored/i.test(String(n.ignore_status??""))&&!/not ignored/i.test(String(n.ignore_status??"")),picture:e.find(([r])=>r.split(":")[0].trim()===t)?.[1]})).filter(t=>Number.isFinite(t.x)&&Number.isFinite(t.y))}function cn(i,o){if(i.segments.length!==o.segments.length)return!1;for(let e=0;e<i.segments.length;e++)if(i.segments[e].id!==o.segments[e].id)return!1;return Math.abs(i.bounds.minX-o.bounds.minX)<100&&Math.abs(i.bounds.maxY-o.bounds.maxY)<100}var Je=class{constructor(o,e=2500,t=15e3,n=5e3){this.onChange=o;this.minInterval=e;this.fetchTimeout=t;this.retryDelay=n;this.loading=!1;this.keepPath=!1;this.nextAllowed=0;this.disposed=!1}update(o,e,t=e,n=!1){if(this.disposed=!1,this.hass=o,this.keepPath=n,!e){this._cancelPending(),this.loadedKey=void 0,(this.map||this.error||this.loading)&&(this.map=void 0,this.error=void 0,this.loading=!1,this.onChange());return}let r=t||e;r===this.loadedKey||r===this.inflight||r===this.queued?.key||(this.queued={url:e,key:r},this.schedule())}dispose(){this.disposed=!0,this._cancelPending(),this.hass=void 0,this.loading=!1}reset(){this._cancelPending(),this.map=void 0,this.error=void 0,this.loadedKey=void 0,this.loading=!1,this.nextAllowed=0}_cancelPending(){this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0;let o=this.abort;this.abort=void 0,o?.abort(),this.inflight=void 0}schedule(){if(this.disposed||this.inflight!==void 0)return;this.timer!==void 0&&clearTimeout(this.timer);let o=Math.max(0,this.nextAllowed-Date.now());this.timer=setTimeout(()=>{this.timer=void 0,this.fetch()},o)}async fetch(){let o=this.queued,e=this.hass;if(this.disposed||!o||!e)return;this.queued=void 0,this.inflight=o.key,this.nextAllowed=Date.now()+this.minInterval,this.map||(this.loading=!0,this.onChange());let t=new AbortController;this.abort=t;let n=setTimeout(()=>t.abort(),this.fetchTimeout);try{let{url:r}=o,c=!/[?&]token=/.test(r)&&e.fetchWithAuth?await e.fetchWithAuth(r,{signal:t.signal,cache:"no-store"}):await fetch(e.hassUrl?e.hassUrl(r):r,{credentials:"same-origin",cache:"no-store",signal:t.signal});if(!c.ok)throw new Error(`HTTP ${c.status}`);let a=await Ei(new Uint8Array(await c.arrayBuffer()));if(this.abort!==t)return;!a.paths.length&&this.keepPath&&this.map?.paths.length&&cn(this.map,a)&&(a.paths=this.map.paths),this.map=a,this.loadedKey=o.key,this.error=void 0}catch(r){if(this.abort!==t||this.disposed)return;this.error=r?.name==="AbortError"?"Request timed out":r?.message??String(r),this.nextAllowed=Date.now()+this.retryDelay}finally{clearTimeout(n),this.abort===t&&(this.abort=void 0,this.loading=!1,this.inflight=void 0,this.disposed||(this.onChange(),this.queued&&this.schedule()))}}};function ie([i,o],e){switch((e%360+360)%360){case 90:return[-o,i];case 180:return[-i,-o];case 270:return[o,-i];default:return[i,o]}}function Qe(i,o){let e=[ie([i.minX,i.minY],o),ie([i.maxX,i.minY],o),ie([i.maxX,i.maxY],o),ie([i.minX,i.maxY],o)];return{minX:Math.min(...e.map(t=>t[0])),minY:Math.min(...e.map(t=>t[1])),maxX:Math.max(...e.map(t=>t[0])),maxY:Math.max(...e.map(t=>t[1]))}}function Li(i,o,e,t=.04){let n=Math.max(1,i.maxX-i.minX),r=Math.max(1,i.maxY-i.minY),s=(i.minX+i.maxX)/2,c=(i.minY+i.maxY)/2,a=o>0&&e>0?o/e:n/r,l=n*(1+t*2),d=r*(1+t*2);return l/d>a?d=l/a:l=d*a,{x:s-l/2,y:c-d/2,w:l,h:d}}var he=(i,o)=>o>0?o/i.w:1;function Di(i,o,e){let t=he(i,o);return[(e[0]-i.x)*t,(e[1]-i.y)*t]}function It(i,o,e){let t=he(i,o);return[e[0]/t+i.x,e[1]/t+i.y]}function Oe(i,o,e,t,n,r){let s=Math.min(r,Math.max(n,i.w/e)),c=s/i.w,a=It(i,o,t);return{x:a[0]-(a[0]-i.x)*c,y:a[1]-(a[1]-i.y)*c,w:s,h:i.h*c}}function Lt(i,o,e,t){let n=he(i,o);return{...i,x:i.x-e/n,y:i.y-t/n}}function Fi(i,o){let e=Math.min(o.maxX,Math.max(o.minX,i.x+i.w/2)),t=Math.min(o.maxY,Math.max(o.minY,i.y+i.h/2));return{...i,x:e-i.w/2,y:t-i.h/2}}function Vi(i,o,e){if(!(o>0&&e>0))return i;let t=i.w*(e/o),n=i.y+i.h/2;return{...i,y:n-t/2,h:t}}var Dt=["blue","green","amber","purple","cyan","deep-orange","pink","light-green","indigo","teal","lime","orange","light-blue","brown"],fe=i=>`var(--${Dt[(Math.abs(i)-1+Dt.length)%Dt.length]}-color)`,ln=8,dn=6,un=400,pn=24,et=5,qi=200,Ui=100;function mn(i,o,e){return!!i&&o-i.at<=un&&Math.hypot(e[0]-i.pos[0],e[1]-i.pos[1])<=pn}var hn=i=>i.replace(/[^a-z0-9:_-]/gi,""),ge=class extends I{constructor(){super();this._pointers=new Map;this._onDown=e=>{if(!this._view||!this.model||e.button>0||e.target.closest?.(".overlay-control"))return;e.currentTarget.setPointerCapture?.(e.pointerId);let t=this._local(e);if(this._pointers.set(e.pointerId,t),this._pointers.size===2){let[r,s]=[...this._pointers.values()];this._draft=void 0,this._edit=void 0,this._gesture={kind:"pinch",start:t,last:[(r[0]+s[0])/2,(r[1]+s[1])/2],dist:Math.hypot(r[0]-s[0],r[1]-s[1]),moved:!0};return}if(this.mode==="zone"){let r=this._toMm(t),s=Mi(this.zones,r);if(s>=0){this._gesture={kind:"move",start:t,last:t,moved:!1,index:s,origin:this.zones[s],grab:r};return}}let n=this.mode==="zone"&&this.zones.length<et;this._gesture={kind:n?"draw":"tap",start:t,last:t,moved:!1}};this._onMove=e=>{let t=this._gesture;if(!t||!this._pointers.has(e.pointerId))return;let n=this._local(e);if(this._pointers.set(e.pointerId,n),t.kind==="pinch"&&this._pointers.size>=2){let[r,s]=[...this._pointers.values()],c=[(r[0]+s[0])/2,(r[1]+s[1])/2],a=Math.hypot(r[0]-s[0],r[1]-s[1]),l=Lt(this._view,this._size[0],c[0]-t.last[0],c[1]-t.last[1]);t.dist&&a>0&&(l=Oe(l,this._size[0],a/t.dist,c,...this._limits())),this._setView(l),t.last=c,t.dist=a,e.preventDefault();return}if(!(!t.moved&&Math.hypot(n[0]-t.start[0],n[1]-t.start[1])<dn)){if(t.moved=!0,t.kind==="move"&&t.origin&&t.grab&&t.index!==void 0){let r=this._toMm(n),s=r[0]-t.grab[0],c=r[1]-t.grab[1],a=t.origin;this._edit={index:t.index,zone:[a[0]+s,a[1]+c,a[2]+s,a[3]+c]}}else if(t.kind==="resize"&&t.fixed&&t.index!==void 0)this._edit={index:t.index,zone:Ot(t.fixed,this._toMm(n),qi)};else if(t.kind==="draw")this._draft=[this._toContent(t.start),this._toContent(n)];else{if(t.kind==="tap"&&(t.kind="pan"),!this.zoomed&&e.pointerType==="touch")return;this._setView(Lt(this._view,this._size[0],n[0]-t.last[0],n[1]-t.last[1]))}t.last=n}};this._onUp=e=>{let t=this._gesture;if(this._pointers.delete(e.pointerId),!!t){if(t.kind==="pinch"){if(this._pointers.size===0)this._gesture=void 0;else{let[n]=[...this._pointers.values()];this._gesture={kind:"pan",start:n,last:n,moved:!0}}return}if(this._gesture=void 0,e.type==="pointercancel"){this._draft=void 0,this._edit=void 0;return}if(t.kind==="move"||t.kind==="resize"){let n=this._edit;this._edit=void 0,t.moved&&n&&this._emit("zones-change",{zones:this.zones.map((r,s)=>s===n.index?n.zone:r)});return}if(t.kind==="draw"&&t.moved&&this._draft){let[n,r]=this._draft;this._draft=void 0;let s=Ht(this.model,n,r);s[2]-s[0]>=200&&s[3]-s[1]>=200&&this._emit("zones-change",{zones:[...this.zones,s]});return}t.moved?this._lastTap=void 0:this._onTap(t.start,e.timeStamp)}};this._onWheel=e=>{if(!this._view||!(e.ctrlKey||e.metaKey))return;e.preventDefault();let t=Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0025));this._setView(Oe(this._view,this._size[0],t,this._local(e),...this._limits()))};this.mode="all",this.rooms=[],this.selected=[],this.zones=[],this.extraRotation=0,this.insetBottom=0,this.showPath=!0,this.showRestrictions=!0,this.showLabels=!0,this.simplifyMap=!0,this.furniture=[],this.carpets=[],this.obstacles=[],this.features=He,this.labels={zoomIn:"+",zoomOut:"-",fit:"Fit",deleteZone:"x",editZone:"Zone"},this._size=[0,0],this.addEventListener("pointermove",this._onMove),this.addEventListener("pointerup",this._onUp),this.addEventListener("pointercancel",this._onUp)}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(([e])=>{let{width:t,height:n}=e.contentRect;if(t===this._size[0]&&n===this._size[1])return;let r=this._size[0]>0&&this.zoomed;this._size=[t,n],r&&(this._view=Vi(this._view,t,n)),(!r||!this.zoomed)&&this._fit()}),this._ro.observe(this)}disconnectedCallback(){this._ro?.disconnect(),this._ro=void 0,this._pointers.clear(),this._gesture=void 0,this._draft=void 0,this._edit=void 0,super.disconnectedCallback()}get rotation(){return(((this.model?.rotation??0)+(this.extraRotation||0))%360+360)%360}get _world(){return this.model?Qe(this.model.bounds,this.rotation):void 0}get preferredAspect(){let e=this._world;return e?Math.min(1.8,Math.max(.8,(e.maxX-e.minX)/Math.max(1,e.maxY-e.minY))):1.25}willUpdate(e){e.has("insetBottom")&&e.get("insetBottom")!==void 0&&this._fit(),(e.has("model")||e.has("extraRotation"))&&(this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")!==this._fitted&&this._fit()}fit(){this._fit()}zoom(e){this._view&&this._setView(Oe(this._view,this._size[0],e,[this._size[0]/2,this._size[1]/2],...this._limits()))}_fitView(){let e=this._world,[t,n]=this._size;if(!e||!(t>0))return;let r=Math.min(this.insetBottom||0,n*.4),s=Li(e,t,n-r);return{...s,h:n*(s.w/t)}}_fit(){let e=this._fitView();e&&(this._view=e,this._fitted=this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")}_limits(){let e=this._fitView()?.w??this._view?.w??1;return[e/ln,e]}_setView(e){let t=this._world;this._view=t?Fi(e,t):e}get zoomed(){return!this._view||!this._world?!1:this._view.w<this._limits()[1]*.98}_local(e){let t=this.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]}_toContent(e){return ie(It(this._view,this._size[0],e),-this.rotation)}_toScreen(e){return Di(this._view,this._size[0],ie(e,this.rotation))}get _shownZones(){if(this.mode!=="zone")return[];let e=this._edit;return e?this.zones.map((t,n)=>n===e.index?e.zone:t):this.zones}_toMm(e){let t=this._toContent(e);return me(this.model,t[0],t[1])}_corners(e){let t=[[e[0],e[1]],[e[2],e[1]],[e[2],e[3]],[e[0],e[3]]];return{mm:t,screen:t.map(n=>this._toScreen(D(this.model,n[0],n[1])))}}_handleCorner(e){return e.reduce((t,n,r)=>n[0]+n[1]>e[t][0]+e[t][1]?r:t,0)}_onHandleDown(e,t){if(e.button>0)return;e.stopPropagation(),e.preventDefault(),e.currentTarget.setPointerCapture?.(e.pointerId);let{mm:n,screen:r}=this._corners(this.zones[t]),s=n[(this._handleCorner(r)+2)%4],c=this._local(e);this._pointers.set(e.pointerId,c),this._gesture={kind:"resize",start:c,last:c,moved:!1,index:t,fixed:s}}_onHandleKey(e,t){let r={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!r)return;e.preventDefault();let s=this.zones[t],{mm:c,screen:a}=this._corners(s),l=this._handleCorner(a),d=this._toMm(a[l]),p=this._toMm([a[l][0]+r[0]*20,a[l][1]+r[1]*20]),h=Math.hypot(p[0]-d[0],p[1]-d[1])||1,f=[Math.round((p[0]-d[0])/h*Ui),Math.round((p[1]-d[1])/h*Ui)],g=e.shiftKey?[s[0]+f[0],s[1]+f[1],s[2]+f[0],s[3]+f[1]]:Ot(c[(l+2)%4],[c[l][0]+f[0],c[l][1]+f[1]],qi);this._emit("zones-change",{zones:this.zones.map((v,y)=>y===t?g:v)})}_onTap(e,t){if(this.mode==="zone")return;let n=this._lastTap;if(!mn(n,t,e)){this._lastTap={at:t,pos:e,picked:this._pick(e)};return}this._lastTap=void 0,n.picked&&this._emit("tap-undo",void 0),this._setView(Oe(this._view,this._size[0],2,e,...this._limits()))}_pick(e){let t=this.model,n=this._toContent(e);if(this.mode==="spot"||this.mode==="goto")return this._emit("point-change",{point:me(t,n[0],n[1])}),!0;let r=Ti(t,n[0],n[1]);return r===void 0||this.rooms.find(s=>s.id===r)?.hidden?!1:(this._emit("room-tap",{id:r}),!0)}_emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}updated(){this.setAttribute("mode",this.mode),this.toggleAttribute("interactive",this.mode==="zone"||this.mode==="spot"||this.mode==="goto"||this.zoomed)}render(){let e=this.model,t=this._view;if(!e||!t)return u``;let n=this.rotation;return u`
      <svg
        class="map"
        viewBox="${t.x} ${t.y} ${t.w} ${t.h}"
        preserveAspectRatio="xMidYMid meet"
        @pointerdown=${this._onDown}
        @wheel=${this._onWheel}
        aria-hidden="true"
      >
        <g transform="rotate(${n})">${e.kind==="vector"?this._vector(e):this._image(e)}${this._overlays(e)}</g>
      </svg>
      ${this._labels(e)}
      <div class="controls overlay-control">
        <button @click=${()=>this.zoom(1.6)} aria-label=${this.labels.zoomIn} title=${this.labels.zoomIn}><ha-icon icon="mdi:plus"></ha-icon></button>
        <button @click=${()=>this.zoom(1/1.6)} aria-label=${this.labels.zoomOut} title=${this.labels.zoomOut}><ha-icon icon="mdi:minus"></ha-icon></button>
        <button @click=${()=>this.fit()} aria-label=${this.labels.fit} title=${this.labels.fit}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button>
      </div>
    `}_vector(e){let t=e.pixelSize,n=new Set(this.selected),r=new Set(this.rooms.filter(a=>a.hidden).map(a=>a.id)),s=a=>a.join(" "),c=this.simplifyMap;return A`
      <g transform="scale(${t})" class=${c?"smooth":""} shape-rendering=${c?"geometricPrecision":"crispEdges"}>
        <path class="floor" fill-rule=${c?"evenodd":"nonzero"} d=${c?e.smoothFloor:e.floor}></path>
        ${e.segments.map(a=>A`<path class="room ${n.has(a.id)?"selected":""} ${a.id===this.currentRoom?"current":""} ${r.has(a.id)?"hidden-room":""}" style="--room-color:${fe(a.id)}" fill-rule=${c?"evenodd":"nonzero"} d=${c?a.smoothD:a.d}></path>`)}
        <path class="walls" fill-rule=${c?"evenodd":"nonzero"} d=${c?e.smoothWalls:e.walls}></path>
      </g>
      ${this._extras(e)}
      ${this.showRestrictions?A`
          ${e.noGo.map(a=>A`<polygon class="nogo" vector-effect="non-scaling-stroke" points=${s(a)}></polygon>`)}
          ${e.noMop.map(a=>A`<polygon class="nomop" vector-effect="non-scaling-stroke" points=${s(a)}></polygon>`)}
          ${e.virtualWalls.map(a=>A`<line class="vwall" vector-effect="non-scaling-stroke" x1=${a[0]} y1=${a[1]} x2=${a[2]} y2=${a[3]}></line>`)}
          ${this._featureLayer(e,this.features.ramps,"ramp")}
          ${this._featureLayer(e,this.features.passableThresholds,"threshold-passable")}
          ${this._featureLayer(e,this.features.impassableThresholds,"threshold-impassable")}
          ${this._featureLayer(e,this.features.curtains,"curtain")}`:m}
      ${e.activeZones.map(a=>A`<polygon class="active-zone" vector-effect="non-scaling-stroke" points=${s(a)}></polygon>`)}
      ${this.showPath&&e.paths.length?this._path(e.paths):m}
      ${e.charger?this._charger(e.charger.x,e.charger.y,this._markerScale(15,9)):m}
      ${e.robot?this._robot(e.robot.x,e.robot.y,e.robot.angle,this._markerScale(17,10)):m}
    `}_path(e){let t=Ai(e);return t?A`<path class="path" vector-effect="non-scaling-stroke" d=${t}></path>`:m}_featureLayer(e,t,n){return t.length?t.map(r=>{if(r.kind==="area"){let d=[];for(let p=0;p+1<r.points.length;p+=2)d.push(...D(e,r.points[p],r.points[p+1]));return A`<polygon class=${n} vector-effect="non-scaling-stroke" points=${d.join(" ")}></polygon>`}let[s,c]=D(e,r.points[0],r.points[1]),[a,l]=D(e,r.points[2],r.points[3]);return A`<line class=${n} vector-effect="non-scaling-stroke" x1=${s} y1=${c} x2=${a} y2=${l}></line>`}):m}_extras(e){let t=n=>{let r=[];for(let s=0;s+1<n.length;s+=2)r.push(...D(e,n[s],n[s+1]));return r.join(" ")};return A`
      ${this.carpets.map(n=>A`<polygon class="carpet" vector-effect="non-scaling-stroke" points=${t(n)}></polygon>`)}
      ${this.furniture.map(n=>A`<polygon class="furniture" vector-effect="non-scaling-stroke" points=${t(Ni(n.x,n.y,n.w,n.h,n.angle).flat())}>${n.type?A`<title>${n.type}</title>`:m}</polygon>`)}`}_image(e){return A`<image href=${e.url} x="0" y="0" width=${e.width} height=${e.height}></image>`}_markerScale(e,t){let n=e*he(this._view,this._size[0]);return n>=t?1:t/Math.max(n,.001)}_charger(e,t,n){return A`
      <g transform="translate(${e} ${t}) rotate(${-this.rotation}) scale(${n})">
        <circle class="charger-base" vector-effect="non-scaling-stroke" r="15"></circle>
        <path class="charger-bolt" transform="translate(-9 -9) scale(0.75)" d="M7,2V13H10V22L17,10H13L17,2H7Z"></path>
      </g>`}_robot(e,t,n,r){return A`
      <g transform="translate(${e} ${t}) rotate(${n}) scale(${r})">
        <circle class="robot-body" vector-effect="non-scaling-stroke" r="17"></circle>
        <circle class="robot-lidar" cx="0" cy="-8" r="5.5"></circle>
      </g>`}_overlays(e){let t=this._shownZones.map((r,s)=>A`<polygon class="zone ${this._edit?.index===s?"editing":""}" vector-effect="non-scaling-stroke" points=${Pt(e,r).join(" ")}></polygon>`),n=A``;if(this._draft){let r=Ht(e,this._draft[0],this._draft[1]);n=A`<polygon class="zone draft" vector-effect="non-scaling-stroke" points=${Pt(e,r).join(" ")}></polygon>`}return A`${t}${n}`}_labels(e){let t=this._view,n=he(t,this._size[0]),r=new Map(this.selected.map((p,h)=>[p,h+1])),s=new Map;if(e.kind==="vector")for(let p of e.segments)s.set(p.id,{mid:p.mid,size:p.size});else for(let p of e.rooms)s.set(p.id,{mid:p.mid});let c=this.showLabels?this.rooms.map(p=>{let h=s.get(p.id);if(!h||p.hidden)return m;let[f,g]=this._toScreen(h.mid);if(f<-40||g<-20||f>this._size[0]+40||g>this._size[1]+20)return m;let v=r.get(p.id);if(e.kind==="image"&&!v)return m;let y=this.rotation%180?h.size?.[1]:h.size?.[0],b=y?y*n:999,z=p.id===this.currentRoom,E=b>46||z,N=p.icon&&/^mdi:[a-z0-9-]+$/.test(p.icon)?p.icon:"mdi:home-outline";return u`<div class="label ${E||v?"":"icon-only"}" style="left:${f}px;top:${g}px;--room-color:${fe(p.id)}">
            ${v?u`<span class="order">${v}</span>`:z?u`<span class="live-dot"></span>`:u`<ha-icon icon=${hn(N)}></ha-icon>`}
            ${E?u`<span class="name">${p.name}</span>`:m}
          </div>`}):[],a=this._shownZones.map((p,h)=>{let{screen:f}=this._corners(p),g=f.reduce((y,b)=>b[0]-b[1]>y[0]-y[1]?b:y),v=f[this._handleCorner(f)];return u`<button
          class="zone-delete overlay-control"
          style="left:${g[0]}px;top:${g[1]}px"
          aria-label=${this.labels.deleteZone}
          title=${this.labels.deleteZone}
          @pointerdown=${y=>y.stopPropagation()}
          @click=${()=>this._emit("zones-change",{zones:this.zones.filter((y,b)=>b!==h)})}
        ><ha-icon icon="mdi:close"></ha-icon></button>
        <button
          class="zone-handle overlay-control"
          style="left:${v[0]}px;top:${v[1]}px"
          aria-label=${this.labels.editZone}
          title=${this.labels.editZone}
          @pointerdown=${y=>this._onHandleDown(y,h)}
          @keydown=${y=>this._onHandleKey(y,h)}
        ><ha-icon icon="mdi:arrow-top-left-bottom-right"></ha-icon></button>`}),l=u``;if(this.point&&(this.mode==="spot"||this.mode==="goto")){let[p,h]=this._toScreen(D(e,this.point[0],this.point[1]));l=u`<ha-icon class="pin" style="left:${p}px;top:${h}px" icon=${this.mode==="goto"?"mdi:map-marker":"mdi:map-marker-radius"}></ha-icon>`}let d=this.mode==="all"||this.mode==="rooms"?this.obstacles.map(p=>{let[h,f]=this._toScreen(D(e,p.x,p.y));if(h<0||f<0||h>this._size[0]||f>this._size[1])return m;let g=[p.type,p.room].filter(Boolean).join(", ");return u`<button
            class="obstacle overlay-control ${p.ignored?"ignored":""}"
            style="left:${h}px;top:${f}px"
            aria-label=${g}
            title=${g}
            @pointerdown=${v=>v.stopPropagation()}
            @click=${v=>this._emit("obstacle-tap",{id:p.id,anchor:v.currentTarget,keyboard:v.detail===0})}
          ><ha-icon icon=${p.picture?"mdi:camera-outline":"mdi:alert-outline"}></ha-icon></button>`}):[];return u`<div class="labels">${d}${c}${l}${a}</div>`}};ge.properties={model:{attribute:!1},mode:{attribute:!1},rooms:{attribute:!1},selected:{attribute:!1},zones:{attribute:!1},point:{attribute:!1},extraRotation:{attribute:!1},insetBottom:{attribute:!1},showPath:{attribute:!1},showRestrictions:{attribute:!1},showLabels:{attribute:!1},simplifyMap:{attribute:!1},currentRoom:{attribute:!1},furniture:{attribute:!1},carpets:{attribute:!1},obstacles:{attribute:!1},features:{attribute:!1},labels:{attribute:!1},_view:{state:!0},_draft:{state:!0},_edit:{state:!0},_size:{state:!0}},ge.styles=L`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      user-select: none;
      -webkit-user-select: none;
      touch-action: pan-y;
      border-radius: var(--ha-border-radius-lg, 12px);
      --map-accent: var(--card-accent, var(--primary-color));
    }
    :host([interactive]) {
      touch-action: none;
    }
    svg.map {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    .floor {
      fill: var(--disabled-color, #bdbdbd);
      opacity: 0.45;
    }
    .smooth .floor {
      opacity: 0.14;
    }
    .walls {
      fill: var(--primary-text-color);
      opacity: 0.55;
    }
    .smooth .walls {
      fill: none;
      stroke: var(--primary-text-color);
      stroke-opacity: 0.58;
      stroke-width: 2.25;
      stroke-linejoin: round;
      stroke-linecap: round;
      vector-effect: non-scaling-stroke;
    }
    .room {
      fill: var(--room-color);
      opacity: 0.4;
      transition: opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
    }
    .smooth .room {
      stroke: var(--card-background-color, #fff);
      stroke-opacity: 0.55;
      stroke-width: 1.25;
      stroke-linejoin: round;
      vector-effect: non-scaling-stroke;
    }
    :host([mode="rooms"]) .room {
      opacity: 0.22;
    }
    :host([mode="rooms"]) .room.selected,
    .room.selected {
      opacity: 0.8;
    }
    .room.hidden-room {
      opacity: 0.08;
    }
    .room.current {
      opacity: 0.72;
      stroke: var(--map-accent);
      stroke-opacity: 0.9;
      stroke-width: 2;
      stroke-linejoin: round;
      vector-effect: non-scaling-stroke;
      animation: room-pulse 2.2s ease-in-out infinite;
    }
    @keyframes room-pulse {
      0%, 100% { opacity: 0.78; }
      50% { opacity: 0.48; }
    }
    .label .live-dot {
      flex: none;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--success-color, #43a047);
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--success-color, #43a047) 35%, transparent);
      animation: room-pulse 1.6s ease-in-out infinite;
    }
    /* Cleaning path: white, like the Dreame app; themes can change it with --dreame-card-path-color */
    .path {
      fill: none;
      stroke: var(--dreame-card-path-color, var(--dreame-vacuum-card-path-color, #fff));
      stroke-opacity: 0.9;
      stroke-width: 1.5;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .carpet {
      fill: var(--primary-text-color);
      fill-opacity: 0.07;
      stroke: var(--primary-text-color);
      stroke-opacity: 0.3;
      stroke-width: 1;
      stroke-dasharray: 3 2;
    }
    .furniture {
      fill: var(--card-background-color, #fff);
      fill-opacity: 0.55;
      stroke: var(--primary-text-color);
      stroke-opacity: 0.35;
      stroke-width: 1;
      stroke-linejoin: round;
    }
    /* Obstacle markers: warning when the robot avoids them, grey when ignored */
    .obstacle {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      width: 22px;
      height: 22px;
      padding: 0;
      border: 2px solid var(--card-background-color, #fff);
      border-radius: 50%;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      background: var(--warning-color, #ffa600);
      color: var(--text-primary-color, #fff);
      --mdc-icon-size: 12px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    }
    .obstacle.ignored {
      background: var(--state-inactive-color, #9e9e9e);
    }
    .obstacle::before {
      content: "";
      position: absolute;
      inset: -9px;
    }
    .obstacle:focus-visible {
      outline: 2px solid var(--map-accent);
      outline-offset: 2px;
    }
    .nogo {
      fill: var(--error-color, #db4437);
      fill-opacity: 0.14;
      stroke: var(--error-color, #db4437);
      stroke-width: 1.5;
    }
    .nomop {
      fill: var(--info-color, #039be5);
      fill-opacity: 0.14;
      stroke: var(--info-color, #039be5);
      stroke-width: 1.5;
    }
    .vwall {
      stroke: var(--error-color, #db4437);
      stroke-width: 2.5;
      stroke-linecap: round;
    }
    .threshold-passable {
      fill: var(--success-color, #43a047);
      fill-opacity: 0.14;
      stroke: var(--success-color, #43a047);
      stroke-width: 2.5;
      stroke-dasharray: 4 3;
      stroke-linecap: round;
    }
    .threshold-impassable {
      fill: var(--warning-color, #ffa600);
      fill-opacity: 0.16;
      stroke: var(--warning-color, #ffa600);
      stroke-width: 2.5;
      stroke-linecap: round;
    }
    .ramp {
      fill: var(--info-color, #039be5);
      fill-opacity: 0.18;
      stroke: var(--info-color, #039be5);
      stroke-width: 1.5;
      stroke-dasharray: 3 2;
      stroke-linecap: round;
    }
    .curtain {
      fill: var(--purple-color, #9c27b0);
      fill-opacity: 0.12;
      stroke: var(--purple-color, #9c27b0);
      stroke-width: 2;
      stroke-dasharray: 2 3;
      stroke-linecap: round;
    }
    .active-zone {
      fill: var(--map-accent);
      fill-opacity: 0.12;
      stroke: var(--map-accent);
      stroke-width: 1.5;
      stroke-dasharray: 4 3;
    }
    .zone {
      fill: var(--map-accent);
      fill-opacity: 0.18;
      stroke: var(--map-accent);
      stroke-width: 2;
    }
    .zone.draft,
    .zone.editing {
      stroke-dasharray: 5 4;
    }
    :host([mode="zone"]) .zone {
      cursor: move;
    }
    .charger-base {
      fill: var(--card-background-color, #fff);
      stroke: var(--success-color, #43a047);
      stroke-width: 2;
    }
    .charger-bolt {
      fill: var(--success-color, #43a047);
    }
    .robot-body {
      fill: var(--card-background-color, #fff);
      stroke: var(--map-accent);
      stroke-width: 2.5;
    }
    .robot-lidar {
      fill: var(--map-accent);
    }
    .labels {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .label {
      position: absolute;
      transform: translate(-50%, -50%);
      display: flex;
      align-items: center;
      gap: 4px;
      max-width: 140px;
      padding: 2px 8px 2px 4px;
      box-sizing: border-box;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--card-background-color, #fff);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
      font-size: var(--ha-font-size-xs, 10px);
      font-weight: var(--ha-font-weight-medium, 500);
      line-height: 16px;
      color: var(--primary-text-color);
      white-space: nowrap;
      --mdc-icon-size: 14px;
    }
    .label.icon-only {
      padding: 2px;
    }
    .label .name {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .label ha-icon {
      flex: none;
      color: var(--room-color);
    }
    .label .order {
      flex: none;
      min-width: 16px;
      height: 16px;
      padding: 0 3px;
      box-sizing: border-box;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--map-accent);
      color: var(--text-primary-color, #fff);
      text-align: center;
      font-size: 10px;
      line-height: 16px;
    }
    .pin {
      position: absolute;
      transform: translate(-50%, -100%);
      color: var(--map-accent);
      --mdc-icon-size: 32px;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
    }
    .zone-delete {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: none;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      background: var(--map-accent);
      color: var(--text-primary-color, #fff);
      --mdc-icon-size: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    }
    /* Resize handle: 28 px visible, 44 px to touch */
    .zone-handle {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      touch-action: none;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 2px solid var(--map-accent);
      padding: 0;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: nwse-resize;
      background: var(--card-background-color, #fff);
      color: var(--map-accent);
      --mdc-icon-size: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    }
    .zone-handle::before,
    .zone-delete::before {
      content: "";
      position: absolute;
      inset: -8px;
    }
    .zone-handle:focus-visible,
    .zone-delete:focus-visible {
      outline: 2px solid var(--primary-text-color);
      outline-offset: 2px;
    }
    .controls {
      position: absolute;
      top: var(--ha-space-2, 8px);
      right: var(--ha-space-2, 8px);
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-1, 4px);
    }
    .controls button {
      width: 36px;
      height: 36px;
      border-radius: var(--ha-border-radius-md, 8px);
      border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      --mdc-icon-size: 20px;
    }
    @media (hover: hover) and (pointer: fine) {
      .controls button:hover {
        background: color-mix(in srgb, var(--primary-text-color) 6%, var(--card-background-color, #fff));
      }
    }
    .controls button:focus-visible {
      outline: 2px solid var(--map-accent);
      outline-offset: 1px;
    }
    @media (prefers-reduced-motion: reduce) {
      .room,
      .room.current,
      .label .live-dot {
        transition: none;
        animation: none;
      }
    }
  `;var F=typeof HTMLElement<"u"&&"showPopover"in HTMLElement.prototype;function gn(i,o,e){let t=o.getBoundingClientRect(),n=8,r=4,s=Math.min(Math.max(t.width,e),window.innerWidth-n*2),c=Math.min(Math.max(n,t.right-s),window.innerWidth-s-n),a=window.innerHeight-t.bottom-r-n,l=t.top-r-n;i.style.left=`${Math.max(n,Math.min(c,t.left))}px`,i.style.width=`${s}px`,i.scrollHeight<=a||a>=l?(i.style.top=`${t.bottom+r}px`,i.style.bottom="auto",i.style.maxHeight=`${Math.max(120,a)}px`):(i.style.top="auto",i.style.bottom=`${window.innerHeight-t.top+r}px`,i.style.maxHeight=`${Math.max(120,l)}px`)}var oe=class{constructor(o,e,t=260){this.host=o;this.cls=e;this.minWidth=t;this.closedAt=0;this.keyboard=!1;this.onToggle=o=>{o.newState==="closed"&&this.key&&this.closed()};this.onScroll=o=>{let e=this.el;e&&o.composedPath().includes(e)||this.close()};this.onResize=()=>this.close();this.onKey=o=>{this.keyboard=!0;let e=[...o.currentTarget.querySelectorAll('[role="option"]')],t=e.indexOf(this.host.renderRoot.activeElement),n=-1;o.key==="ArrowDown"?n=(t+1)%e.length:o.key==="ArrowUp"?n=(t-1+e.length)%e.length:o.key==="Home"?n=0:o.key==="End"?n=e.length-1:o.key==="Tab"&&this.close(),n>=0&&e.length&&(o.preventDefault(),e[n].focus())};o.addController(this)}get el(){return this.host.renderRoot?.querySelector(`.${this.cls}`)??null}open(o,e,t){if(this.key===o){this.close();return}this.key=o,this.anchor=e,this.keyboard=t,this.host.requestUpdate()}close(){let o=this.el;o?.matches(":popover-open")&&o.hidePopover(),this.key&&this.closed()}hostUpdated(){let o=this.el;if(!o||!F)return;if(!this.key){o.matches(":popover-open")&&o.hidePopover();return}if(!this.anchor?.isConnected){this.close();return}let e=o.matches(":popover-open"),t=this.shownKey!==this.key||this.shownAnchor!==this.anchor;if(e||(o.showPopover(),window.addEventListener("scroll",this.onScroll,!0),window.addEventListener("resize",this.onResize)),!e||t){gn(o,this.anchor,this.minWidth);let n=o.querySelector('[aria-selected="true"]')??o.querySelector('[role="option"]');n?.focus({preventScroll:!0}),n?.scrollIntoView({block:"nearest"}),this.shownKey=this.key,this.shownAnchor=this.anchor}}hostDisconnected(){this.close()}render(o,e,t){return F?u`<div class=${this.cls} popover="auto" role=${e} aria-label=${t} @toggle=${this.onToggle} @keydown=${this.onKey}>${o}</div>`:m}closed(){window.removeEventListener("scroll",this.onScroll,!0),window.removeEventListener("resize",this.onResize);let o=this.anchor,e=this.host.renderRoot,t=!!e.activeElement?.closest?.(`.${this.cls}`);this.key=void 0,this.anchor=void 0,this.shownKey=void 0,this.shownAnchor=void 0,this.closedAt=Date.now(),this.host.requestUpdate(),t&&this.keyboard&&o?.isConnected?o.focus({preventScroll:!0}):t&&e.activeElement.blur()}};function ne(i){return o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),i())}}function be(i,o,e){let t=()=>i.moreInfo(o.entity_id);return u`<div class="row-head" role="button" tabindex="0" @click=${t} @keydown=${ne(t)} aria-label=${`${e}: ${i.t("common.more_info")}`}>
    <ha-state-icon class="row-icon" .hass=${i.hass} .stateObj=${o}></ha-state-icon>
    <span class="row-name">${e}</span>
  </div>`}function re(i,o,e={}){let t=i.st(o);if(!o||!t)return m;let n=o.split(".")[0],r=e.label??i.label(o,e.roomName);switch(n){case"select":return B(t)?u`<div class="row">${be(i,t,r)}${Ft(i,t,r)}</div>`:m;case"switch":return x(t)?u`<div class="row">${be(i,t,r)}${fn(i,t,r)}</div>`:m;case"number":return x(t)?u`<div class="row">${be(i,t,r)}${Vt(i,t,r)}</div>`:m;case"button":return t.state!=="unavailable"?u`<div class="row">${be(i,t,r)}${bn(i,t,r,!!e.confirm)}</div>`:m;case"time":return x(t)?u`<div class="row">${be(i,t,r)}${_n(i,t,r)}</div>`:m;case"sensor":case"binary_sensor":return x(t)?u`<div class="row">${be(i,t,r)}<span class="row-value">${i.fmt(t)}</span></div>`:m;default:return m}}function ji(i,o,e=()=>({})){return o.map(t=>re(i,i.eid(t),e(t)))}function Ki(i,o){return o.some(e=>{let t=i.st(i.eid(e));if(!t)return!1;let n=t.entity_id.split(".")[0];return n==="select"?B(t):n==="button"?t.state!=="unavailable":x(t)})}function Ft(i,o,e,t="pill"){let n=i.value(o.entity_id)??o.state,r=o.attributes.options??[];if(F){let s=i.menuFor===o.entity_id;return u`<button
      class="${t}"
      aria-haspopup="listbox"
      aria-expanded=${s?"true":"false"}
      aria-label=${`${e}: ${i.fmt(o,n)}`}
      @click=${c=>i.openMenu(o.entity_id,c.currentTarget,c.detail===0)}
    >
      <span class="pill-value">${i.fmt(o,n)}</span>
      <ha-icon class="pill-chevron" icon=${s?"mdi:menu-up":"mdi:menu-down"}></ha-icon>
    </button>`}return u`<label class="${t}">
    <span class="pill-value">${i.fmt(o,n)}</span>
    <ha-icon class="pill-chevron" icon="mdi:menu-down"></ha-icon>
    <select
      aria-label=${e}
      .value=${n}
      @change=${s=>i.setOption(o.entity_id,s.target.value)}
    >
      ${r.map(s=>u`<option value=${s} ?selected=${s===n}>${i.fmt(o,s)}</option>`)}
    </select>
  </label>`}function fn(i,o,e){let t=(i.value(o.entity_id)??o.state)==="on";return u`<button
    class="toggle ${t?"on":""}"
    role="switch"
    aria-checked=${t?"true":"false"}
    aria-label=${e}
    @click=${()=>i.setSwitch(o.entity_id,!t)}
  ><span class="toggle-thumb"></span></button>`}function Vt(i,o,e){let t=Number(o.attributes.min??0),n=Number(o.attributes.max??100),r=Number.isFinite(t)?t:0,s=Number.isFinite(n)&&n>=r?n:r,c=Number(o.attributes.step??1),a=Number.isFinite(c)&&c>0?c:1,l=Number(i.value(o.entity_id)??o.state),d=Number.isFinite(l)?Math.min(s,Math.max(r,l)):r,p=o.attributes.unit_of_measurement?` ${o.attributes.unit_of_measurement}`:"",h=String(a).split(".")[1]?.length??0,f=/_wetness_level$/.test(o.entity_id)&&r===1&&s===32,g=f?d<=5?"wetness.dry":d<=26?"wetness.moist":"wetness.wet":void 0,v=Number.isFinite(d)?g?`${i.t(g)} \xB7 ${d.toFixed(h)}`:`${d.toFixed(h)}${p}`:o.state;if((s-r)/a>15)return u`<div class="slider">
      <input
        type="range"
        min=${r}
        max=${s}
        step=${a}
        .value=${String(d)}
        aria-label=${e}
        @input=${b=>i.stepNumber(o.entity_id,Number(b.target.value))}
      />
      <span class="slider-value ${f?"wide":""}">${v}</span>
    </div>`;let y=b=>i.stepNumber(o.entity_id,Math.min(s,Math.max(r,Math.round(b/a)*a)));return u`<div class="stepper" role="group" aria-label=${e}>
    <button aria-label="-" ?disabled=${d<=r} @click=${()=>y(d-a)}><ha-icon icon="mdi:minus"></ha-icon></button>
    <span class="stepper-value">${v}</span>
    <button aria-label="+" ?disabled=${d>=s} @click=${()=>y(d+a)}><ha-icon icon="mdi:plus"></ha-icon></button>
  </div>`}function bn(i,o,e,t){return t&&i.confirming===o.entity_id?u`<div class="confirm">
      <button class="text-button" @click=${()=>i.confirm(void 0)}>${i.t("common.cancel")}</button>
      <button class="text-button strong" @click=${()=>{i.confirm(void 0),i.press(o.entity_id)}}>${i.t("common.confirm")}</button>
    </div>`:u`<button class="text-button" aria-label=${e} @click=${()=>t?i.confirm(o.entity_id):i.press(o.entity_id)}>
    <ha-icon icon="mdi:play"></ha-icon>
  </button>`}function _n(i,o,e){let t=(i.value(o.entity_id)??o.state).slice(0,5);return u`<input
    class="time"
    type="time"
    aria-label=${e}
    .value=${t}
    step="60"
    @change=${n=>{let r=n.target;r.value?i.setTime(o.entity_id,`${r.value}:00`):r.value=t}}
  />`}var Bi={forward:i=>({rotation:0,velocity:i?300:150}),back:i=>({rotation:0,velocity:i?-200:-100}),left:i=>({rotation:i?90:45,velocity:0}),right:i=>({rotation:i?-90:-45,velocity:0})},tt=class{constructor(o,e=400,t=()=>{}){this.send=o;this.intervalMs=e;this.onError=t;this.generation=0;this.active=!1;this.inFlight=!1}start(o){this.stop(!1);let e=++this.generation;this.active=!0;let t=()=>{!this.active||e!==this.generation||(this.dispatch(o(),e),this.timer=setTimeout(t,this.intervalMs))};t()}stop(o){if(!this.active)return;let e=++this.generation;this.active=!1,this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0,o&&this.dispatch({rotation:0,velocity:0},e)}dispatch(o,e){if(this.inFlight){this.queued={move:o,generation:e};return}this.inFlight=!0,this.send(o).catch(t=>{e===this.generation&&this.onError(t)}).finally(()=>{this.inFlight=!1;let t=this.queued;this.queued=void 0,t&&t.generation===this.generation&&this.dispatch(t.move,t.generation)})}};var vn=/\b(?:\d{1,3}\.){3}\d{1,3}\b/g,yn=/\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi,xn=/[\w.+-]+@[\w-]+\.[\w.-]+/g,wn=/([?&](?:token|access_token|authSig)=)[^&"\s]+/g,$n=/^(serial(_number)?|sn|mac(_address)?|token|access_token|did|uid|ip(_address)?|ssid|bssid|password|api_key|host|username|email|cloud_.*|account.*)$/i;function Ie(i){return typeof i=="string"?i.replace(wn,"$1REDACTED").replace(xn,"x@x").replace(vn,"x.x.x.x").replace(yn,"xx:xx:xx:xx:xx:xx"):Array.isArray(i)?i.map(Ie):i&&typeof i=="object"?Object.fromEntries(Object.entries(i).map(([o,e])=>[o,$n.test(o)?"REDACTED":Ie(e)])):i}function Wi(i,o,e,t,n,r){let s=e.deviceId?i.devices?.[e.deviceId]:void 0,c=[...e.vacuum&&!e.all.includes(e.vacuum)?[e.vacuum]:[],...e.all].map(l=>{let d=i.states[l],p=i.entities?.[l];return{entity_id:l,translation_key:p?.translation_key??null,entity_category:p?.entity_category??null,hidden:p?.hidden??!1,state:d?.state??null,attributes:d?Ie(d.attributes):null}}),a=n.model;return{generated_at:new Date().toISOString(),card:{version:t,config:Ie(o)},home_assistant:{version:i.config?.version,language:i.language,locale:i.locale,dark_mode:i.themes?.darkMode??null},client:{user_agent:navigator.userAgent,viewport:[window.innerWidth,window.innerHeight],device_pixel_ratio:window.devicePixelRatio,card_width:Math.round(r),popover_api:F},robot:{device_id:e.deviceId??null,manufacturer:s?.manufacturer??null,model:s?.model??null,vacuum:e.vacuum??null,integration:S,integration_version:xi(i)??null,services:Object.keys(i.services?.[S]??{}).sort(),entities_found:e.all.length,global_keys:[...e.global.keys()].sort(),rooms_with_entities:[...e.rooms.keys()].sort((l,d)=>l-d)},rooms:pe(i,e),map:{map_data_entity:n.mapData??null,map_data_state:n.mapData?i.states[n.mapData]?.state??null:null,map_camera_entity:n.mapCamera??null,loaded:n.loaded,loading:n.loading,error:n.error??null,uses_image_fallback:n.usesImage,model:a?{kind:a.kind,rotation:a.rotation,bounds:a.bounds,rooms:a.kind==="vector"?a.segments.map(l=>l.id):a.rooms.map(l=>l.id),robot:a.kind==="vector"?!!a.robot:null,charger:a.kind==="vector"?!!a.charger:null,paths:a.kind==="vector"?a.paths.length:null}:null},entities:c}}function Zi(i,o){let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([JSON.stringify(i,null,2)],{type:"application/json"})),e.download=o,document.body.appendChild(e),e.click(),window.setTimeout(()=>{URL.revokeObjectURL(e.href),e.remove()},2e3)}function _e(i){let o=i.currentTarget;if(Math.abs(i.deltaY)<=Math.abs(i.deltaX)||o.scrollWidth<=o.clientWidth)return;let e=o.scrollWidth-o.clientWidth,t=Math.max(0,Math.min(e,o.scrollLeft+i.deltaY));t!==o.scrollLeft&&(i.preventDefault(),o.scrollLeft=t)}function Le(i){if(!(i instanceof HTMLElement))return;let o=i.scrollWidth-i.clientWidth;i.toggleAttribute("data-more-start",i.scrollLeft>1),i.toggleAttribute("data-more-end",i.scrollLeft<o-1)}var ve=i=>Le(i.currentTarget),it=new WeakMap;function ye(i){if(i.pointerType!=="mouse"||i.button!==0)return;let o=i.currentTarget;o.scrollWidth<=o.clientWidth||it.set(o,{pointerId:i.pointerId,startX:i.clientX,startLeft:o.scrollLeft,moved:!1})}function xe(i){let o=i.currentTarget,e=it.get(o);if(!e||e.pointerId!==i.pointerId)return;let t=i.clientX-e.startX;if(!e.moved){if(Math.abs(t)<5)return;e.moved=!0,o.setPointerCapture(i.pointerId),o.setAttribute("data-dragging","")}i.preventDefault(),o.scrollLeft=e.startLeft-t}function q(i){let o=i.currentTarget,e=it.get(o);if(!e||e.pointerId!==i.pointerId||(it.delete(o),o.removeAttribute("data-dragging"),!e.moved))return;let t=n=>{n.stopPropagation(),n.preventDefault()};o.addEventListener("click",t,{capture:!0,once:!0}),window.setTimeout(()=>o.removeEventListener("click",t,{capture:!0}),0)}var ot=new Set,Yi={overflow:"",scrollbarGutter:""};function Xi(i){if(!ot.size){let o=document.documentElement;Yi={overflow:o.style.overflow,scrollbarGutter:o.style.scrollbarGutter},window.innerWidth>o.clientWidth&&(o.style.scrollbarGutter="stable"),o.style.overflow="hidden"}ot.add(i)}function qt(i){ot.delete(i)&&!ot.size&&Object.assign(document.documentElement.style,Yi)}var se=[{key:"main_brush",reset:"button.reset_main_brush"},{key:"side_brush",reset:"button.reset_side_brush"},{key:"filter",reset:"button.reset_filter"},{key:"mop_pad",reset:"button.reset_mop_pad"},{key:"sensor_dirty",reset:"button.reset_sensor"},{key:"wheel_dirty",reset:"button.reset_wheel"},{key:"water_outlet_filter_dirty",reset:"button.reset_water_outlet_filter"},{key:"onboard_dirty_water_tank",reset:"button.reset_onboard_dirty_water_tank"}];function Ut(i,o){return{name:i.t(`consumable.${o.key}`),left:i.st(i.eid(`sensor.${o.key}_left`))}}function nt(i,o){let e=se.find(n=>n.reset===`button.reset_${o}`);if(e)return Ut(i,e);let t=i.eid(`sensor.${o}_left`)??i.eid(`sensor.${o}_dirty_left`);return t?{name:i.label(t),left:i.st(t)}:{name:le(o)}}function rt(i){let o=new Set;return i.filter(e=>{let t=e.left?.entity_id??e.name;return o.has(t)?!1:(o.add(t),!0)})}function st(i,o){return x(o.left)?`${o.name} ${i.fmt(o.left)}`:o.name}var Kt=[{name:"cleaning",icon:"mdi:tune-variant"},{name:"rooms",icon:"mdi:floor-plan"},{name:"station",icon:"mdi:home-lightning-bolt-outline"},{name:"maintenance",icon:"mdi:wrench-outline"},{name:"settings",icon:"mdi:cog-outline"},{name:"history",icon:"mdi:history"}],at=["select.cleangenius","select.cleaning_mode","select.cleangenius_mode","select.suction_level","number.wetness_level","select.water_volume","select.mop_pad_humidity","select.mop_pressure","select.cleaning_route"],to=[["group.mode",["select.cleangenius","select.cleangenius_mode","select.cleaning_mode","switch.customized_cleaning"]],["group.suction",["select.suction_level","switch.max_suction_power","switch.large_particles_boost"]],["group.mopping",["number.wetness_level","select.water_volume","select.mop_pad_humidity","select.mop_pressure","switch.mopping_with_detergent","switch.mop_extend","select.mop_extend_frequency","switch.gap_cleaning_extension","switch.mopping_under_furnitures","switch.side_reach","switch.floor_direction_cleaning"]],["group.route",["select.cleaning_route","select.auto_recleaning","button.start_recleaning","select.low_lying_area_frequency","switch.dynamic_obstacle_cleaning"]],["group.carpets",["select.carpet_cleaning","switch.carpet_boost","switch.intensive_carpet_cleaning","switch.clean_carpets_first","switch.lift_chassis_on_carpet","switch.side_brush_carpet_rotate"]]],io=["sensor.self_wash_base_status","sensor.auto_empty_status","sensor.drainage_status","sensor.station_drainage_status","sensor.dust_bag_drying_status","sensor.dust_bag_drying_left","sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status","sensor.hot_water_status","sensor.mop_pad","sensor.dust_collection","sensor.low_water_warning"],we=["button.self_clean","button.manual_drying","button.start_auto_empty","button.manual_dust_bag_drying","button.base_station_cleaning","button.empty_water_tank","button.water_tank_draining","button.base_station_self_repair"],oo=new Set(["button.base_station_self_repair","button.empty_water_tank","button.water_tank_draining","button.start_fast_mapping","button.start_mapping"]),no=[["group.mop_washing",["switch.self_clean","select.self_clean_frequency","number.self_clean_area","number.self_clean_time","select.washing_mode","select.water_temperature","switch.smart_mop_washing","switch.mop_washing_with_detergent","switch.auto_add_detergent","select.auto_rewashing"]],["group.drying",["switch.auto_drying","select.drying_time","switch.silent_drying"]],["group.emptying",["select.auto_empty_mode","switch.dust_bag_drying","switch.auto_water_refilling"]]],ro=[["group.obstacles",["switch.obstacle_avoidance","switch.ai_obstacle_detection","switch.ai_furniture_detection","switch.ai_pet_detection","switch.ai_fluid_detection","switch.fuzzy_obstacle_detection","switch.collision_avoidance","switch.stain_avoidance","select.stain_recognition","switch.active_light_enhanced_detection","switch.pet_focused_detection","switch.intelligent_recognition","switch.ai_obstacle_picture","switch.ai_obstacle_image_upload","switch.pet_picture","switch.obstacle_crossing","select.obstacle_crossing","switch.clearance_leg_obstacle_crossing","switch.active_suspension_crossing","select.auto_lds_coverage","switch.fill_light","switch.camera_light_brightness_auto","number.camera_light_brightness"]],["group.charging",["select.battery_charge_level","switch.power_saving","switch.resume_cleaning","switch.off_peak_charging","time.off_peak_charging_start","time.off_peak_charging_end"]],["group.dnd",["switch.dnd","time.dnd_start","time.dnd_end","switch.dnd_disable_auto_empty","switch.dnd_disable_resume_cleaning","switch.dnd_reduce_volume"]],["group.voice",["number.volume","switch.voice_assistant","switch.disable_voice_wake_up","select.voice_assistant_language","switch.streaming_voice_prompt","select.streaming_voice_prompt","switch.minimal_voice_prompts","switch.ring_light_always_on"]],["group.map",["select.selected_map","select.map_rotation","switch.multi_floor_map","sensor.relocation_status","sensor.mapping_time","button.start_fast_mapping","button.start_mapping","button.backup_saved_map","button.reload_shortcuts"]],["group.system",["switch.child_lock","switch.human_follow","switch.lds_state","sensor.task_type","sensor.stream_status","button.clear_warning"]]],so=["sensor.total_cleaned_area","sensor.total_cleaning_time","sensor.cleaning_count","sensor.first_cleaning_date","sensor.cleaning_history","sensor.cruising_history"],Gi=["select.order","select.name","select.visibility","select.floor_material","select.floor_material_direction"],Ji=["select.cleaning_mode","select.suction_level","number.wetness_level","select.water_volume","select.mop_pad_humidity","select.mop_pressure","select.cleaning_times","select.cleaning_route"],kn=["sensor.status","sensor.state","sensor.task_status","sensor.battery_level","sensor.charging_status","binary_sensor.charging_state","sensor.error","binary_sensor.problem","binary_sensor.maintenance","sensor.cleaned_area","sensor.cleaning_time","sensor.cleaning_progress","sensor.current_room","sensor.drying_progress","sensor.drying_left","sensor.firmware_version"];function zn(){let i=new Set([...at,...io,...we,...so]);for(let[,o]of[...to,...no,...ro])o.forEach(e=>i.add(e));for(let o of se)i.add(o.reset),i.add(`sensor.${o.key}_left`),i.add(`sensor.${o.key}_time_left`);return i}var Sn=zn();function De(i,o,e,t){return Ki(i,e)?u`<section class="group">
    <h3 class="group-title">${i.t(o)}</h3>
    <div class="group-rows">${ji(i,e,t)}</div>
  </section>`:m}function Mn(i){let o=Math.max(0,Math.min(100,i)),e=o<=10?"error":o<=25?"warning":"";return u`<div class="bar ${e}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${o}>
    <div class="bar-fill" style="width:${o}%"></div>
  </div>`}function ao(i){let o=Object.values(i.vacuum?.attributes.shortcuts??{}),e=i.eid("button.reload_shortcuts"),t=x(i.st(i.eid("number.wetness_level")));return u`
    ${o.length?u`<section class="group">
          <div class="group-head">
            <h3 class="group-title">${i.t("group.shortcuts")}</h3>
            ${e&&i.st(e)?.state!=="unavailable"?u`<button class="text-button" aria-label=${i.label(e)} title=${i.label(e)} @click=${()=>i.press(e)}>
                  <ha-icon icon="mdi:refresh"></ha-icon>
                </button>`:m}
          </div>
          <div class="chips">
            ${o.map(n=>u`<button class="chip ${n.running?"active":""}" @click=${()=>i.startShortcut(n.id)}>
              <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${n.name}</span>
            </button>`)}
          </div>
        </section>`:m}
    ${to.map(([n,r])=>De(i,n,t?r.filter(s=>s!=="select.mop_pad_humidity"):r))}
  `}function co(i){let o=i.value(i.eid("switch.customized_cleaning")??"")==="on",e=new Map(i.cleaningOrder.map((a,l)=>[a,l+1])),t=a=>{let l=e.get(a.id);if(l!==void 0)return l;let d=Number(i.value(i.roomEntity(a.id,"select.order")??"")??NaN);return Number.isFinite(d)&&d>0?d:NaN},n=[...i.rooms].sort((a,l)=>(t(a)||99)-(t(l)||99)||a.id-l.id);if(!n.length)return u`<p class="empty">${i.t("rooms.none")}</p>`;let r=n.filter(a=>!a.hidden),s=i.canReorderRooms&&r.length>=2,c=(a,l)=>{let d=r.map(f=>f.id),p=d.indexOf(a),h=p+l;p<0||h<0||h>=d.length||([d[p],d[h]]=[d[h],d[p]],i.setCleaningSequence(d))};return u`
    <div class="group-rows">${re(i,i.eid("switch.customized_cleaning"))}</div>
    ${o?m:u`<p class="note">${i.t("rooms.customize_off")}</p>`}
    <div class="room-list">
      ${n.map(a=>{let d=x(i.st(i.roomEntity(a.id,"number.wetness_level")))?Ji.filter(y=>y!=="select.mop_pad_humidity"):Ji,p=o?[...Gi,...d]:Gi,h=`room-${a.id}`,f=i.expanded.has(h),g=t(a),v=r.findIndex(y=>y.id===a.id);return u`<div class="room-card ${f?"open":""}">
          <div class="room-head" role="button" tabindex="0" aria-expanded=${f?"true":"false"}
            @click=${()=>i.toggleExpanded(h)} @keydown=${ne(()=>i.toggleExpanded(h))}>
            <span class="room-dot" style="--room-color:${fe(a.id)}"><ha-icon icon=${a.icon||"mdi:home-outline"}></ha-icon></span>
            <span class="room-name">${a.name}${a.hidden?u` <span class="muted">(${i.t("rooms.hidden")})</span>`:m}</span>
            ${s&&!a.hidden?u`<div class="room-order-btns" @click=${y=>y.stopPropagation()} @keydown=${y=>y.stopPropagation()}>
                  <button class="order-move" ?disabled=${v<=0} aria-label=${i.t("rooms.move_up")} title=${i.t("rooms.move_up")}
                    @click=${()=>c(a.id,-1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
                  <button class="order-move" ?disabled=${v<0||v>=r.length-1} aria-label=${i.t("rooms.move_down")} title=${i.t("rooms.move_down")}
                    @click=${()=>c(a.id,1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
                </div>`:m}
            ${Number.isFinite(g)?u`<span class="order-badge" title=${i.t("rooms.order")}>${g}</span>`:m}
            <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
          </div>
          ${f?u`<div class="group-rows">${p.map(y=>re(i,i.roomEntity(a.id,y),{roomName:a.name}))}</div>`:m}
        </div>`})}
    </div>
  `}function lo(i){let o=i.st(i.eid("sensor.drying_progress")),e=i.st(i.eid("sensor.drying_left")),t=we.map(n=>({key:n,id:i.eid(n)})).filter(n=>!!n.id&&i.st(n.id)?.state!=="unavailable");return u`
    ${x(o)&&Number(o.state)>0?u`<section class="group">
          <h3 class="group-title">${i.t("status.drying")}</h3>
          <div class="progress-row">
            ${Mn(Number(o.state))}
            <span class="muted">${i.fmt(o)}${x(e)?u` · ${i.fmt(e)}`:m}</span>
          </div>
        </section>`:m}
    ${t.length?u`<section class="group">
          <h3 class="group-title">${i.t("group.station_actions")}</h3>
          <div class="action-grid">
            ${t.map(({key:n,id:r})=>{let s=i.st(r),c=oo.has(n);return c&&i.confirming===r?u`<div class="action-tile confirming">
                  <span>${i.label(r)}</span>
                  <div class="confirm">
                    <button class="text-button" @click=${()=>i.confirm(void 0)}>${i.t("common.cancel")}</button>
                    <button class="text-button strong" @click=${()=>{i.confirm(void 0),i.press(r)}}>${i.t("common.confirm")}</button>
                  </div>
                </div>`:u`<button class="action-tile" @click=${()=>c?i.confirm(r):i.press(r)}>
                <ha-state-icon .hass=${i.hass} .stateObj=${s}></ha-state-icon>
                <span>${i.label(r)}</span>
              </button>`})}
          </div>
        </section>`:m}
    ${De(i,"group.station_status",io)}
    ${no.map(([n,r])=>De(i,n,r))}
  `}var jt=i=>i<=10?"error":i<=25?"warning":"ok";function Qi(i,o,e,t,n,r){let s=(o-e)/2,c=2*Math.PI*s,a=Math.max(0,Math.min(100,i));return u`<div class="ring ${t}" style="width:${o}px;height:${o}px" role="img" aria-label=${r}>
    <svg viewBox="0 0 ${o} ${o}" aria-hidden="true">
      <circle class="ring-track" cx=${o/2} cy=${o/2} r=${s} stroke-width=${e}></circle>
      <circle class="ring-value" cx=${o/2} cy=${o/2} r=${s} stroke-width=${e}
        stroke-dasharray="${c*a/100} ${c}" transform="rotate(-90 ${o/2} ${o/2})"></circle>
    </svg>
    <div class="ring-inner">${n}</div>
  </div>`}function En(i,o){if(!x(o))return"";let e=Number(o.state),t=o.attributes.unit_of_measurement,n=t==="d"?e*24:t==="min"?e/60:t==="h"?e:NaN;if(!Number.isFinite(n))return i.t("consumable.left",{h:i.fmt(o)});let r=n<48?i.t("maint.hours",{n:Math.round(n)}):i.t("maint.days",{n:Math.round(n/24)});return i.t("consumable.left",{h:r})}function uo(i){let o=se.map(a=>{let l=i.st(i.eid(`sensor.${a.key}_left`));return{...a,left:l,time:i.st(i.eid(`sensor.${a.key}_time_left`)),resetId:i.eid(a.reset),pct:Number(l?.state)}}).filter(a=>x(a.left)&&Number.isFinite(a.pct)).sort((a,l)=>a.pct-l.pct),e=new Set(o.map(a=>a.left.entity_id)),t=rt((i.st(i.eid("binary_sensor.maintenance"))?.attributes.items??[]).map(a=>nt(i,a))).filter(a=>!a.left||!e.has(a.left.entity_id)),n=a=>i.t(`consumable.${a}`),r=a=>En(i,a.time),s=o.filter(a=>a.pct<=25),c=o[0];return u`
    ${t.length?u`<div class="alert info"><ha-icon icon="mdi:wrench-clock"></ha-icon><div class="alert-text">${t.map(a=>u`<div>${st(i,a)}</div>`)}</div></div>`:m}
    ${c?u`<div class="mt-summary ${jt(c.pct)}">
          ${Qi(c.pct,72,7,jt(c.pct),u`<span class="mt-summary-pct">${Math.round(c.pct)}<small>%</small></span>`,`${n(c.key)} ${i.fmt(c.left)}`)}
          <div class="mt-summary-text">
            <span class="mt-summary-title">${s.length===0?i.t("maint.all_good"):s.length===1?i.t("maint.replace_one",{name:n(c.key)}):i.t("maint.due_many",{n:s.length})}</span>
            <span class="muted">${[s.length===1?"":i.t("maint.next",{name:n(c.key)}),i.fmt(c.left),r(c)].filter(Boolean).join(" \xB7 ")}</span>
          </div>
        </div>`:m}
    <section class="group">
      <h3 class="group-title">${i.t("group.consumables")}</h3>
      <div class="mt-grid">
        ${o.map(a=>{let l=n(a.key),d=jt(a.pct),p=()=>i.moreInfo(a.left.entity_id);return u`<div class="mt-tile ${d}">
            <div class="mt-tile-head" role="button" tabindex="0" aria-label=${`${l}: ${i.t("common.more_info")}`} @click=${p} @keydown=${ne(p)}>
              ${Qi(a.pct,48,4,d,u`<ha-state-icon .hass=${i.hass} .stateObj=${a.left}></ha-state-icon>`,i.fmt(a.left))}
              <div class="mt-tile-text">
                <span class="mt-name">${l}</span>
                <span class="mt-meta">
                  <span class="mt-pct">${i.fmt(a.left)}</span>
                  ${r(a)?u`<span class="mt-time muted">${r(a)}</span>`:m}
                </span>
              </div>
            </div>
            ${a.resetId?i.confirming===a.resetId?u`<div class="mt-confirm">
                    <span>${i.t("consumable.confirm",{name:Tt(i.hass,l)})}</span>
                    <div class="confirm">
                      <button class="text-button" @click=${()=>i.confirm(void 0)}>${i.t("common.cancel")}</button>
                      <button class="text-button strong" @click=${()=>{i.confirm(void 0),i.press(a.resetId)}}>${i.t("consumable.reset")}</button>
                    </div>
                  </div>`:u`<button class="text-button mt-reset" aria-label=${i.t("consumable.reset_name",{name:Tt(i.hass,l)})} @click=${()=>i.confirm(a.resetId)}>
                    <ha-icon icon="mdi:restore"></ha-icon><span class="mt-reset-label">${i.t("consumable.reset")}</span>
                  </button>`:m}
          </div>`})}
      </div>
    </section>
  `}function An(i){if(!i||typeof i!="object"||Array.isArray(i))return[];let o=[];for(let[e,t]of Object.entries(i)){if(!e.trim()||typeof t!="string"||!t)continue;let n=/[?&]index=(\d+)/.exec(t),r=n?Number(n[1]):NaN;Number.isFinite(r)&&r>0&&o.push({label:e.trim(),index:r,url:t})}return o}function Rn(i){let o=i.res.all.map(r=>{let s=/^camera\..+_map_(\d+)$/.exec(r);if(!s||/_wifi_map_/.test(r))return;let a=i.st(r)?.attributes.entity_picture;return typeof a=="string"&&a?{index:Number(s[1]),id:r,pic:a}:void 0}).filter(r=>!!r).sort((r,s)=>r.index-s.index);if(o.length<2)return[];let e=Array.isArray(i.vacuum?.attributes.maps)?i.vacuum.attributes.maps:[],t=String(i.vacuum?.attributes.selected_map??i.st(i.eid("select.selected_map"))?.state??""),n=Number(i.vacuum?.attributes.selected_map_id);return o.map(r=>{let s=e.find(d=>Number(d.index)===r.index)??e[r.index-1],c=String(s?.custom_name||s?.name||i.label(r.id)),a=s&&Number.isFinite(Number(s.id))?Number(s.id):void 0,l=Number.isFinite(n)&&a===n||!!t&&c===t;return{index:r.index,mapId:a,name:c,pic:r.pic,active:l}})}function po(i){let o=[],e=[];for(let[l,d]of i.res.global){if(Sn.has(l))continue;let p=l.split(".")[0];p!=="camera"&&(p==="sensor"||p==="binary_sensor"?kn.includes(l)||e.push(d):o.push(d))}let t=i.vacuum?.attributes.schedule??[],n=!!i.vacuum?.attributes.has_temporary_map&&i.canManageTempMap,r=Rn(i),s=An(i.mapCamera?.attributes.recovery_map_picture),c=Number(i.vacuum?.attributes.selected_map_id??i.mapCamera?.attributes.saved_map_id),a=i.canRestoreMap&&Number.isFinite(c)&&c>0;return u`
    ${n?u`<div class="alert info">
          <ha-icon icon="mdi:map-clock-outline"></ha-icon>
          <div class="alert-text"><div class="alert-title">${i.t("map.temporary")}</div></div>
          <div class="confirm">
            <button class="text-button" @click=${()=>i.discardTemporaryMap()}>${i.t("map.discard_temp")}</button>
            <button class="text-button strong" @click=${()=>i.saveTemporaryMap()}>${i.t("map.save_temp")}</button>
          </div>
        </div>`:m}
    ${ro.map(([l,d])=>De(i,l,d,p=>oo.has(p)?{confirm:!0}:{}))}
    ${r.length?u`<section class="group">
          <h3 class="group-title">${i.t("group.saved_floors")}</h3>
          <div class="floor-grid">
            ${r.map(l=>u`<button class="floor-card ${l.active?"active":""}" aria-pressed=${l.active?"true":"false"} @click=${()=>!l.active&&i.selectFloor(l.name,l.mapId)}>
              <img src=${l.pic} alt=${l.name} loading="lazy" />
              <div class="floor-meta">
                <span class="floor-name">${l.name}</span>
                ${l.active?u`<span class="floor-badge">${i.t("map.active_floor")}</span>`:m}
              </div>
            </button>`)}
          </div>
        </section>`:m}
    ${s.length?u`<section class="group">
          <h3 class="group-title">${i.t("group.map_recovery")}</h3>
          <div class="runs">
            ${s.map(l=>{let d=`recovery-${l.index}`,p=`restore-map-${l.index}`,h=i.expanded.has(d);return u`<div class="run">
                <div class="run-head">
                  <ha-icon class="run-icon" icon="mdi:map-clock-outline"></ha-icon>
                  <div class="run-text"><span class="run-date">${l.label}</span></div>
                  <button class="text-button" aria-expanded=${h?"true":"false"} @click=${()=>i.toggleExpanded(d)}>
                    <ha-icon icon=${h?"mdi:map-minus":"mdi:map-search-outline"}></ha-icon>
                    <span class="sr-only">${i.t(h?"history.hide_map":"history.show_map")}</span>
                  </button>
                  ${a?i.confirming===p?u`<div class="confirm">
                          <button class="text-button" @click=${()=>i.confirm(void 0)}>${i.t("common.cancel")}</button>
                          <button class="text-button strong" @click=${()=>{i.confirm(void 0),i.restoreMap(c,l.index)}}>${i.t("map.restore")}</button>
                        </div>`:u`<button class="text-button" title=${i.t("map.restore_confirm",{name:l.label})} @click=${()=>i.confirm(p)}>${i.t("map.restore")}</button>`:m}
                </div>
                ${h?u`<img class="run-map" src=${l.url} alt=${l.label} loading="lazy" />`:m}
              </div>`})}
          </div>
        </section>`:m}
    ${t.length?u`<section class="group">
          <h3 class="group-title">${i.t("group.schedule")} <span class="muted">· ${i.t("common.read_only")}</span></h3>
          <div class="group-rows">
            ${t.map(l=>u`<div class="row">
              <div class="row-head"><ha-icon class="row-icon" icon=${l.enabled?"mdi:calendar-clock":"mdi:calendar-remove-outline"}></ha-icon><span class="row-name">${l.time}</span></div>
              <span class="row-value">${Cn(i,l.repeats)}</span>
            </div>`)}
          </div>
        </section>`:m}
    ${o.some(l=>re(i,l)!==m)?u`<section class="group"><h3 class="group-title">${i.t("group.other")}</h3><div class="group-rows">${o.map(l=>re(i,l))}</div></section>`:m}
    ${e.length?u`<section class="group"><h3 class="group-title">${i.t("group.diagnostics")}</h3><div class="group-rows">${e.map(l=>re(i,l))}</div></section>`:m}
    ${Tn(i)}
  `}function Tn(i){let o=i.st(i.eid("sensor.firmware_version")),e=x(o)?i.fmt(o):i.vacuum?.attributes.firmware_version;return u`<section class="group">
    <h3 class="group-title">${i.t("group.about")}</h3>
    <div class="group-rows">
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:information-outline"></ha-icon><span class="row-name">${i.t("about.version")}</span></div>
        <span class="row-value">${i.version}</span>
      </div>
      ${e?u`<div class="row">
            <div class="row-head"><ha-icon class="row-icon" icon="mdi:chip"></ha-icon><span class="row-name">${i.t("about.firmware")}</span></div>
            <span class="row-value">${e}</span>
          </div>`:m}
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:bug-outline"></ha-icon><span class="row-name">${i.t("about.debug")}</span></div>
        <div class="confirm">
          ${i.canCopy?u`<button class="text-button" @click=${()=>i.copyDebug()}><ha-icon icon="mdi:content-copy"></ha-icon>${i.t("about.copy")}</button>`:m}
          <button class="text-button strong" @click=${()=>i.downloadDebug()}><ha-icon icon="mdi:download"></ha-icon>${i.t("about.download")}</button>
        </div>
      </div>
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:github"></ha-icon><span class="row-name">${i.t("about.report")}</span></div>
        <a class="text-button" href=${i.issueUrl} target="_blank" rel="noopener noreferrer" aria-label=${i.t("about.report")}><ha-icon icon="mdi:open-in-new"></ha-icon></a>
      </div>
    </div>
    <p class="note">${i.t("about.debug_note")}</p>
  </section>`}function Cn(i,o){if(!/^[01]{7}$/.test(o??""))return String(o??"");let e=new Intl.DateTimeFormat(i.hass.locale?.language||"en",{weekday:"short"});return[...o].map((t,n)=>t==="1"?e.format(new Date(2023,0,1+n)):"").filter(Boolean).join(", ")}function eo(i){return Object.entries(i).filter(([o,e])=>{if(!o.trim()||!e||typeof e!="object")return!1;let t=Number(e.timestamp);return Number.isFinite(t)&&t>0}).map(([o,e])=>({key:o,...e}))}function Nn(i,o){let e=Math.trunc(Number(o));return Object.values(i).find(t=>Number(/[?&]v=(\d+)/.exec(t)?.[1])===e)}function mo(i){let o=i.st(i.eid("sensor.cleaning_history")),e=o?eo(o.attributes):[],t=i.st(i.eid("sensor.cruising_history")),n=t?eo(t.attributes):[],r=i.mapCamera?.attributes.cleaning_history_picture??{},s=Object.entries(i.mapCamera?.attributes.obstacles??{}),c=Object.entries(i.mapCamera?.attributes.obstacle_picture??{}),a=d=>c.find(([p])=>p.split(":")[0]===d)?.[1],l=d=>/ignored/i.test(String(d.ignore_status??""))&&!/not ignored/i.test(String(d.ignore_status??""));return u`
    ${De(i,"group.totals",so.slice(0,4))}
    <section class="group">
      <h3 class="group-title">${i.t("group.runs")}</h3>
      ${e.length?u`<div class="runs">
            ${e.map(d=>{let p=`run-${d.key}`,h=i.expanded.has(p),f=Nn(r,d.timestamp);return u`<div class="run">
                <div class="run-head">
                  <ha-icon class="run-icon ${d.completed?"ok":"ko"}" icon=${d.completed?"mdi:check-circle-outline":"mdi:alert-circle-outline"}
                    title=${i.t(d.completed?"history.completed":"history.interrupted")}></ha-icon>
                  <div class="run-text">
                    <span class="run-date">${i.formatDate(Number(d.timestamp))}</span>
                    <span class="muted">${[d.cleaned_area,d.cleaning_time,d.status].filter(Boolean).join(" \xB7 ")}</span>
                  </div>
                  ${f?u`<button class="text-button" aria-expanded=${h?"true":"false"} @click=${()=>i.toggleExpanded(p)}>
                        <ha-icon icon=${h?"mdi:map-minus":"mdi:map-search-outline"}></ha-icon>
                        <span class="sr-only">${i.t(h?"history.hide_map":"history.show_map")}</span>
                      </button>`:m}
                </div>
                ${h&&f?u`<img class="run-map" src=${f} alt="" loading="lazy" />`:m}
              </div>`})}
          </div>`:u`<p class="empty">${i.t("history.empty")}</p>`}
    </section>
    ${n.length?u`<section class="group">
          <h3 class="group-title">${i.t("group.cruising_runs")}</h3>
          <div class="runs">
            ${n.map(d=>u`<div class="run">
              <div class="run-head">
                <ha-icon class="run-icon ${d.completed?"ok":"ko"}" icon=${d.completed?"mdi:check-circle-outline":"mdi:alert-circle-outline"}></ha-icon>
                <div class="run-text">
                  <span class="run-date">${i.formatDate(Number(d.timestamp))}</span>
                  <span class="muted">${[d.cruising_time??d.cleaning_time,d.status].filter(Boolean).join(" \xB7 ")}</span>
                </div>
              </div>
            </div>`)}
          </div>
        </section>`:m}
    ${s.length?u`<section class="group">
          <h3 class="group-title">${i.t("group.obstacle_photos")}</h3>
          <div class="obstacles">
            ${s.map(([d,p])=>{let h=a(d),f=l(p),g=Number(p.x),v=Number(p.y),y=i.canIgnoreObstacle&&Number.isFinite(g)&&Number.isFinite(v);return u`<figure class="obstacle">
                ${h?u`<img src=${h} alt=${p.type??""} loading="lazy" />`:u`<div class="obstacle-ph"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
                <figcaption>
                  <strong>${p.type??""}</strong>
                  <span class="muted">${[p.room,p.possibility?`${p.possibility}%`:""].filter(Boolean).join(" \xB7 ")}</span>
                  ${y?u`<button class="text-button obstacle-action" @click=${()=>i.setObstacleIgnore(g,v,!f)}>
                        <ha-icon icon=${f?"mdi:eye-outline":"mdi:eye-off-outline"}></ha-icon>
                        <span>${i.t(f?"obstacle.unignore":"obstacle.ignore")}</span>
                      </button>`:m}
                </figcaption>
              </figure>`})}
          </div>
        </section>`:m}
  `}function ho(i){let o={ArrowUp:"forward",ArrowDown:"back",ArrowLeft:"left",ArrowRight:"right"},e=r=>s=>{s.preventDefault(),s.currentTarget.setPointerCapture?.(s.pointerId),i.remoteStart(r)},t=()=>i.remoteStop(),n=(r,s,c)=>u`<button
    class="dpad-btn ${r} ${i.remoteDir===r?"active":""}"
    aria-label=${i.t(c)}
    title=${i.t(c)}
    @pointerdown=${e(r)}
    @pointerup=${t}
    @pointercancel=${t}
    @lostpointercapture=${t}
    @keydown=${a=>(a.key===" "||a.key==="Enter")&&!a.repeat&&(a.preventDefault(),i.remoteStart(r))}
    @keyup=${a=>(a.key===" "||a.key==="Enter")&&i.remoteStop()}
    @contextmenu=${a=>a.preventDefault()}
  ><ha-icon icon=${s}></ha-icon></button>`;return u`
    <p class="note">${i.t("remote.hint")}</p>
    <div
      class="dpad"
      role="group"
      tabindex="0"
      aria-label=${i.t("sheet.remote")}
      @keydown=${r=>o[r.key]&&(r.preventDefault(),!r.repeat&&i.remoteStart(o[r.key]))}
      @keyup=${r=>o[r.key]&&i.remoteStop()}
    >
      ${n("forward","mdi:arrow-up-bold","remote.forward")}
      ${n("left","mdi:rotate-left","remote.left")}
      <button class="dpad-stop" aria-label=${i.t("remote.stop")} title=${i.t("remote.stop")} @click=${t}><ha-icon icon="mdi:stop"></ha-icon></button>
      ${n("right","mdi:rotate-right","remote.right")}
      ${n("back","mdi:arrow-down-bold","remote.back")}
    </div>
    <div class="remote-row">
      <button class="chip" aria-pressed=${i.remoteFast?"true":"false"} @click=${()=>i.setRemoteFast(!i.remoteFast)}>
        <ha-icon icon=${i.remoteFast?"mdi:speedometer":"mdi:speedometer-slow"}></ha-icon><span>${i.t("remote.fast")}</span>
      </button>
      <button class="chip" @click=${()=>i.dock()}><ha-icon icon="mdi:home-import-outline"></ha-icon><span>${i.t("action.dock")}</span></button>
    </div>
  `}var U=["all","rooms","zone","spot","goto"];var ct="0.1.13-frhome.2",lt="frhome-dreame-card",Wt="frhome-dreame-card-editor",Pn="https://github.com/FRHOME/dreame-vacuum-card/issues/new?template=bug_report.yml",Hn=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),On=i=>Hn.has(i)?`var(--${i}-color)`:i,In={all:"mdi:home-outline",rooms:"mdi:floor-plan",zone:"mdi:selection-drag",spot:"mdi:target",goto:"mdi:map-marker-outline"},go=new Set(["no_error","none","0",""]),Ln=new Set(["idle","completed","complete","off","standby","no_task","not_performed","drying_complete"]),fo=new Set(["installed","enabled","normal","ok","sufficient","available","idle"]),bo=["sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status"],_o=5e3,Bt=[],vo=48,Dn=700;function Fn(i,o){if(!Number.isFinite(i))return"mdi:battery-unknown";let e=Math.round(i/10)*10;return o?e>=100?"mdi:battery-charging-100":e<=0?"mdi:battery-charging-outline":`mdi:battery-charging-${e}`:e>=100?"mdi:battery":e<=0?"mdi:battery-outline":`mdi:battery-${e}`}var $e=class extends I{constructor(){super(...arguments);this.res={deviceName:"",global:new Map,rooms:new Map,all:[]};this.expanded=new Set;this._mode="all";this._selected=[];this._zones=[];this._repeats=1;this._stainCleaning=!1;this._pending=new Map;this._drafts=new Map;this._loader=new Je(()=>this.requestUpdate());this._options=new oe(this,"select-menu");this.remoteFast=!1;this._remote=new tt(e=>this._sendRemoteMove(e),400,e=>this._handleRemoteError(e));this._obstaclePop=new oe(this,"obstacle-pop",240);this._onVisibility=()=>{document.visibilityState==="visible"&&this._syncMap()};this._measureScreen=()=>{if(this.layout!=="panel")return;let e=Math.round(window.innerHeight-this.getBoundingClientRect().top-window.scrollY);this.style.setProperty("--screen-height",`${e}px`)}}static getConfigElement(){return document.createElement(Wt)}static getStubConfig(e){let t=yi(e);return t?{device_id:t}:{}}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.modes&&(!Array.isArray(e.modes)||e.modes.some(n=>!U.includes(n))))throw new Error(`modes must be a list of: ${U.join(", ")}`);let t=!!this._config&&(this._config.device_id!==e.device_id||this._config.entity!==e.entity);this._config={...e},this._mode=e.default_mode&&U.includes(e.default_mode)?e.default_mode:e.modes?.[0]??"all",t&&this._resetRobotState(),e.color?this.style.setProperty("--card-accent",On(e.color)):this.style.removeProperty("--card-accent"),this._hass&&(this.res=de(this._hass,this._config),this._syncMap()),this.requestUpdate()}_resetRobotState(){this.isConnected&&(this._options.close(),this._obstaclePop.close()),this._remoteHalt(!1),this._sheet=void 0,this._shownSheet=void 0,this._stripRoom=void 0,this.confirming=void 0,this.expanded.clear(),this._selected=[],this._zones=[],this._point=void 0,this._beforeTap=void 0,this._floor=void 0,this._repeats=1,this._stainCleaning=!1,this._pendingSequence=void 0,this._pending.clear(),this._pendingExpiryTimer!==void 0&&(clearTimeout(this._pendingExpiryTimer),this._pendingExpiryTimer=void 0);for(let e of this._drafts.values())window.clearTimeout(e.timer);this._drafts.clear(),this._image=void 0,this._imageLoading=void 0,this._imageModel=void 0,this._extrasCache=void 0,this._loader.reset()}set hass(e){let t=this._hass;this._hass=e,this._config&&((!t||t.entities!==e.entities||t.devices!==e.devices)&&(this.res=de(e,this._config)),this._followFloor(),this._dropSettledPending(),this._syncMap(),(!t||this._changed(t,e))&&this.requestUpdate())}_followFloor(){let e=Be(this.vacuum);e!==void 0&&(this._floor!==void 0&&e!==this._floor&&this._clearSelection(),this._floor=e)}_syncMap(){let e=this._hass;if(!e||!this._config||!this.isConnected)return;let t=this.st(this.eid("camera.map_data")),n=x(t)?t.attributes.entity_picture:void 0,r=this.mapCamera?.attributes.frame_id,s=n?`${n}#${r??t?.last_updated??""}`:void 0,c=this.vacuum,a=Number(this.st(this.eid("sensor.cleaned_area"))?.state),l=!!c&&V.has(c.state)&&Number.isFinite(a)&&a>0;this._loader.update(e,n,s,l),this._usesImage()&&this._loadImage()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibility),window.addEventListener("resize",this._measureScreen),this._syncMap()}get hass(){return this._hass}_changed(e,t){return We(e,t)||e.themes!==t.themes?!0:this.res.all.some(n=>e.states[n]!==t.states[n])||!!this.res.vacuum&&e.states[this.res.vacuum]!==t.states[this.res.vacuum]}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisibility),window.removeEventListener("resize",this._measureScreen),this._sheet&&this._closeSheet(),qt(this),this._remoteHalt(!0),this._loader.dispose(),this._imageLoading=void 0;for(let e of this._drafts.values())window.clearTimeout(e.timer);this._drafts.clear(),this._pending.clear(),this._pendingExpiryTimer!==void 0&&(clearTimeout(this._pendingExpiryTimer),this._pendingExpiryTimer=void 0)}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6}}t(e,t){return T(this._hass,e,t)}st(e){return e?this._hass?.states[e]:void 0}eid(e){return this.res.global.get(e)}roomEntity(e,t){return this.res.rooms.get(e)?.get(t)}get vacuum(){return this.st(this.res.vacuum)}get mapCamera(){return this.st(this.eid("camera.map"))}value(e){let t=this._drafts.get(e);if(t)return String(t.value);let n=this._pending.get(e);return n&&n.until>Date.now()?n.value:this.st(e)?.state}label(e,t){return ue(this.st(e),this.res.deviceName,t)}fmt(e,t){try{return this._hass?.formatEntityState?.(e,t)??t??e.state}catch{return t??e.state}}setOption(e,t){this._optimistic(e,t),this._call("select","select_option",{entity_id:e,option:t})}setSwitch(e,t){this._optimistic(e,t?"on":"off"),this._call("switch",t?"turn_on":"turn_off",{entity_id:e})}stepNumber(e,t){let n=this._drafts.get(e);n&&window.clearTimeout(n.timer);let r=window.setTimeout(()=>{this._drafts.delete(e),this._optimistic(e,String(t)),this._call("number","set_value",{entity_id:e,value:t})},Dn);this._drafts.set(e,{value:t,timer:r}),this.requestUpdate()}press(e){this._call("button","press",{entity_id:e})}setTime(e,t){this._optimistic(e,t),this._call("time","set_value",{entity_id:e,time:t})}moreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}confirm(e){this.confirming=e,this.requestUpdate()}toggleExpanded(e){this.expanded.has(e)?this.expanded.delete(e):this.expanded.add(e),this.requestUpdate()}openMenu(e,t,n){this._options.open(e,t,n)}get menuFor(){return this._options.key}remoteStart(e){this.remoteDir!==e&&(this.remoteDir=e,this._remote.start(()=>Bi[e](this.remoteFast)),this.requestUpdate())}remoteStop(){this._remoteHalt(!0)}setRemoteFast(e){this.remoteFast=e,this.requestUpdate()}dock(){this._call("vacuum","return_to_base",{entity_id:this.res.vacuum})}_remoteHalt(e){let t=!!this.remoteDir;this.remoteDir=void 0,this._remote.stop(e&&t),t&&this.requestUpdate()}_sendRemoteMove(e){let t=this._hass;return t?t.callService(S,"vacuum_remote_control_move_step",{entity_id:this.res.vacuum,...e}):Promise.reject(new Error("Home Assistant is unavailable"))}_handleRemoteError(e){this._remote.stop(!1);let t=e instanceof Error?e.message:String(e);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:t})},bubbles:!0,composed:!0})),this.remoteDir&&(this.remoteDir=void 0,this.requestUpdate())}get version(){return ct}get issueUrl(){return Pn}get canCopy(){return!!navigator.clipboard?.writeText}_debugInfo(){return Wi(this._hass,this._config,this.res,ct,{mapData:this.eid("camera.map_data"),mapCamera:this.eid("camera.map"),loaded:!!this._loader.map,loading:this._loader.loading,error:this._loader.error,model:this._model(),usesImage:this._usesImage()},this.getBoundingClientRect().width)}downloadDebug(){let e=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");Zi(this._debugInfo(),`dreame-vacuum-card-debug-${e}.json`)}async copyDebug(){try{await navigator.clipboard.writeText(JSON.stringify(this._debugInfo(),null,2)),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("about.copied")},bubbles:!0,composed:!0}))}catch(e){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:e?.message??String(e)})},bubbles:!0,composed:!0}))}}startShortcut(e){this._call(S,"vacuum_start_shortcut",{entity_id:this.res.vacuum,shortcut_id:e})}get canReorderRooms(){return!!this._hass?.services?.[S]?.vacuum_set_cleaning_sequence&&!!this.res.vacuum}get cleaningOrder(){if(this._pendingSequence&&this._pendingSequence.until>Date.now())return this._pendingSequence.order;let e=this.vacuum?.attributes.cleaning_sequence;return Array.isArray(e)?e.map(Number).filter(Number.isFinite):[]}setCleaningSequence(e){!this.res.vacuum||!e.length||(this._pendingSequence={order:[...e],until:Date.now()+_o},this._schedulePendingExpiry(),this.requestUpdate(),this._call(S,"vacuum_set_cleaning_sequence",{entity_id:this.res.vacuum,cleaning_sequence:e}))}get canIgnoreObstacle(){return!!this._hass?.services?.[S]?.vacuum_set_obstacle_ignore&&!!this.res.vacuum}setObstacleIgnore(e,t,n){this.res.vacuum&&this._call(S,"vacuum_set_obstacle_ignore",{entity_id:this.res.vacuum,x:e,y:t,obstacle_ignored:n})}get canRestoreMap(){return!!this._hass?.services?.[S]?.vacuum_restore_map&&!!this.res.vacuum}restoreMap(e,t){this.res.vacuum&&this._call(S,"vacuum_restore_map",{entity_id:this.res.vacuum,map_id:e,recovery_map_index:t})}selectFloor(e,t){let n=this.eid("select.selected_map"),r=this.st(n),s=r?.attributes.options??[];n&&B(r)&&s.includes(e)?this.setOption(n,e):this.res.vacuum&&t!==void 0&&this._call(S,"vacuum_select_map",{entity_id:this.res.vacuum,map_id:t})}get canManageTempMap(){let e=this._hass?.services?.[S];return!!this.res.vacuum&&!!(e?.vacuum_save_temporary_map&&e?.vacuum_discard_temporary_map)}saveTemporaryMap(){this.res.vacuum&&this._call(S,"vacuum_save_temporary_map",{entity_id:this.res.vacuum})}discardTemporaryMap(){this.res.vacuum&&this._call(S,"vacuum_discard_temporary_map",{entity_id:this.res.vacuum})}formatDate(e){let t=this._hass;if(!t||!Number.isFinite(e))return"";let n=t.locale??{language:t.language},r=n.time_format==="12"?!0:n.time_format==="24"?!1:void 0,s=n.time_zone==="server"?t.config?.time_zone:void 0;try{return new Intl.DateTimeFormat(n.language||t.language,{day:"numeric",month:"short",hour:"numeric",minute:"2-digit",hour12:r,timeZone:s}).format(new Date(e*1e3))}catch{return new Date(e*1e3).toLocaleString()}}async _call(e,t,n){try{await this._hass?.callService(e,t,n)}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}_optimistic(e,t){this._pending.set(e,{value:t,until:Date.now()+_o}),this._schedulePendingExpiry(),this.requestUpdate()}_schedulePendingExpiry(){this._pendingExpiryTimer!==void 0&&clearTimeout(this._pendingExpiryTimer);let e=[...this._pending.values()].map(n=>n.until);if(this._pendingSequence&&e.push(this._pendingSequence.until),!e.length){this._pendingExpiryTimer=void 0;return}let t=Math.min(...e);this._pendingExpiryTimer=setTimeout(()=>{this._pendingExpiryTimer=void 0,this._dropSettledPending(),this.requestUpdate()},Math.max(0,t-Date.now()+1))}_dropSettledPending(){let e=Date.now();for(let[t,n]of this._pending)(n.until<=e||this.st(t)?.state===n.value)&&this._pending.delete(t);if(this._pendingSequence){let t=this.vacuum?.attributes.cleaning_sequence,n=Array.isArray(t)&&t.length===this._pendingSequence.order.length&&t.every((r,s)=>Number(r)===this._pendingSequence.order[s]);(this._pendingSequence.until<=e||n)&&(this._pendingSequence=void 0)}this._schedulePendingExpiry()}_modes(){let e=this._config?.modes?.length?this._config.modes:U,t=!!this._model();return e.filter(n=>t||n==="all"||n==="rooms")}get mode(){let e=this._modes();return e.includes(this._mode)?this._mode:e[0]??"all"}_setMode(e){this._mode=e,e!=="spot"&&e!=="goto"&&(this._point=void 0),this.requestUpdate()}_toggleRoom(e){if(this.mode!=="rooms"){if(!this._modes().includes("rooms"))return;this._mode="rooms",this._selected=[]}this._selected=this._selected.includes(e)?this._selected.filter(t=>t!==e):[...this._selected,e],this.requestUpdate()}_onMapTap(e){this._beforeTap={mode:this._mode,selected:this._selected,point:this._point},e(),this.requestUpdate()}_undoMapTap(){if(!this._beforeTap)return;let{mode:e,selected:t,point:n}=this._beforeTap;this._beforeTap=void 0,this._mode=e,this._selected=t,this._point=n,this.requestUpdate()}_clearSelection(){this._selected=[],this._zones=[],this._point=void 0,this._beforeTap=void 0,this._stainCleaning=!1,this.requestUpdate()}get rooms(){let e=this._loader.map?.segments.map(t=>({id:t.id,name:t.name??`#${t.id}`}));return pe(this._hass,this.res,e)}_usesImage(){if(this._loader.map)return!1;let e=this.st(this.eid("camera.map_data"));return!x(e)||!!this._loader.error&&!this._loader.loading}_loadImage(){let e=this.mapCamera,t=x(e)?e.attributes.entity_picture:void 0;if(!t||t===this._image?.url||t===this._imageLoading||!Array.isArray(e?.attributes.calibration_points))return;this._imageLoading=t;let n=new Image;n.onload=()=>{this._imageLoading===t&&(this._image={url:t,width:n.naturalWidth,height:n.naturalHeight},this._imageLoading=void 0,this.requestUpdate())},n.onerror=()=>{this._imageLoading===t&&(this._imageLoading=void 0),this.requestUpdate()},n.src=this._hass?.hassUrl?this._hass.hassUrl(t):t}_model(){if(this._loader.map)return this._loader.map;if(!this._usesImage()||!this._image)return;let e=this.mapCamera;if(e)return(this._imageModel?.key!==e||this._imageModel.image!==this._image)&&(this._imageModel={key:e,image:this._image,model:Ci(e.attributes,this._image.url,this._image.width,this._image.height)}),this._imageModel.model}_canStainClean(){let e=this.vacuum;if(!e)return!1;let t=e.attributes.capabilities;if(!(Array.isArray(t)&&(t.includes("mopping_settings")||t.includes("self_wash_base"))))return!1;let r=this.eid("select.cleaning_mode");return(r?this.value(r)??this.st(r)?.state:void 0)!=="sweeping"}_primary(){let e=this.vacuum,t=this.res.vacuum;if(!e||!x(e))return{label:this.t("action.start"),icon:"mdi:play"};let n=e.attributes;if(e.state==="cleaning"||e.state==="returning"&&!n.returning_paused)return{label:this.t("action.pause"),icon:"mdi:pause",run:()=>this._call("vacuum","pause",{entity_id:t})};if(e.state==="paused"||n.returning_paused)return{label:this.t("action.resume"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:t})};let r=this._repeats,s=this._stainCleaning&&this._canStainClean()?{water_stain_cleaning:!0}:{};switch(this.mode){case"rooms":{let c=this._selected.length;return{label:c===1?this.t("action.clean_room"):c?this.t("action.clean_rooms",{n:c}):this.t("action.start"),icon:"mdi:play",run:c?()=>this._call(S,"vacuum_clean_segment",{entity_id:t,segments:this._selected,repeats:r,...s}):void 0}}case"zone":{let c=this._zones.length;return{label:c===1?this.t("action.clean_zone"):c?this.t("action.clean_zones",{n:c}):this.t("action.start"),icon:"mdi:play",run:c?()=>this._call(S,"vacuum_clean_zone",{entity_id:t,zone:this._zones,repeats:r,...s}):void 0}}case"spot":return{label:this.t("action.clean_spot"),icon:"mdi:play",run:this._point?()=>this._call(S,"vacuum_clean_spot",{entity_id:t,points:[this._point],repeats:r,...s}):void 0};case"goto":return{label:this.t("action.go_here"),icon:"mdi:map-marker-right-outline",run:this._point?()=>this._call(S,"vacuum_goto",{entity_id:t,x:this._point[0],y:this._point[1]}):void 0};default:return{label:this.t("action.start"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:t})}}}_hidden(e){return!!this._config?.hide?.includes(e)}render(){return!this._config||!this._hass?m:!this.res.deviceId&&!this.res.vacuum?u`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum"></ha-icon><div class="alert-text">${this.t("error.no_device")}</div></div></div></ha-card>`:this.vacuum?u`<ha-card>
      <div class="card">
        <div class="layout">
          ${this._hidden("header")?m:this._header()}
          ${this._hidden("alerts")?m:this._alerts()}
          ${this._hidden("status")?m:this._status()}
          ${this._hidden("map")?m:this._map()}
          ${this._hidden("modes")?m:this._modesBar()}
          ${this._hidden("shortcuts")?m:this._shortcutsBar()}
          ${this._hidden("quick")?m:this._quick()}
          ${this._hidden("actions")?m:this._actions()}
          ${this._hidden("menu")?m:this._menu()}
        </div>
      </div>
      ${this._sheet?m:this._selectMenu()}
      ${this._sheet?m:this._obstaclePanel()}
      ${this._dialog()}
    </ha-card>`:u`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum-alert"></ha-icon><div class="alert-text">${this.t("error.not_found")}</div></div></div></ha-card>`}_header(){let e=this.vacuum,t=this.st(this.eid("sensor.error")),n=e.state==="error"||x(t)&&!go.has(t.state),r=String(e.attributes.vacuum_state??""),s=V.has(e.state)||!!e.attributes.washing||!!e.attributes.drying||r==="washing"||r==="washing_paused"||r==="drying",c=n?"var(--error-color, #db4437)":s?"var(--card-accent)":"var(--state-inactive-color, #9e9e9e)",a=this.st(this.eid("sensor.state")),l=this.st(this.eid("sensor.status")),d=[x(a)?this.fmt(a):x(l)?this.fmt(l):this.fmt(e)],p=this.st(this.eid("sensor.cleaning_progress"));V.has(e.state)&&x(p)&&Number(p.state)>0&&d.push(this.fmt(p));let h=this.st(this.eid("sensor.current_room"));e.state==="cleaning"&&x(h)&&d.push(h.state);let f=this._config.name||this.res.deviceName||String(e.attributes.friendly_name??""),g=this.st(this.eid("sensor.battery_level")),v=x(g)?Number(g.state):Number(e.attributes.battery_level??e.attributes.battery),y=this.st(this.eid("binary_sensor.charging_state"))?.state==="on"||!!e.attributes.charging,b=v<=15?"var(--error-color, #db4437)":v<=30?"var(--warning-color, #ffa600)":y?"var(--success-color, #43a047)":"var(--secondary-text-color)",z=this._config.icon||(n?"mdi:robot-vacuum-alert":"mdi:robot-vacuum"),E=()=>this.moreInfo(e.entity_id);return u`<div class="tile" style="--tile-color:${c}">
      <div class="tile-main" role="button" tabindex="0" @click=${E} @keydown=${ne(E)}>
        <div class="tile-icon"><ha-icon icon=${z}></ha-icon>${n?u`<span class="badge"><ha-icon icon="mdi:exclamation-thick"></ha-icon></span>`:m}</div>
        <div class="tile-info">
          <span class="primary">${f}</span>
          <span class="secondary">${d.filter(Boolean).join(" \xB7 ")}</span>
        </div>
      </div>
      ${Number.isFinite(v)?u`<button class="battery" style="--battery-color:${b}" title=${this.t("status.battery")}
            @click=${()=>this.moreInfo(g?.entity_id??e.entity_id)}>
            <ha-icon icon=${Fn(v,y)}></ha-icon>${Math.round(v)}%
          </button>`:m}
    </div>`}_alerts(){let e=[],t=this.vacuum;x(t)||e.push({type:"warning",icon:"mdi:wifi-off",title:this.t("status.offline")});let n=this.st(this.eid("sensor.error")),r=this.eid("button.clear_warning");if(x(n)&&!go.has(n.state)){let d=String(n.attributes.description??"");e.push({type:"error",icon:"mdi:alert-circle-outline",title:this.fmt(n),text:d&&d!==this.fmt(n)?d:void 0,entity:n.entity_id,action:r&&this.st(r)?.state!=="unavailable"?{label:this.label(r),run:()=>this.press(r)}:void 0})}else{let d=this.st(this.eid("binary_sensor.problem"));d?.state==="on"&&e.push({type:"warning",icon:"mdi:alert-outline",title:this.label(d.entity_id),text:[d.attributes.type,d.attributes.code].filter(Boolean).join(" "),entity:d.entity_id})}let s=this.st(this.eid("sensor.low_water_warning"));x(s)&&s.state!=="no_warning"&&e.push({type:"warning",icon:"mdi:water-alert-outline",title:this.fmt(s),entity:s.entity_id});for(let d of bo){let p=this.st(this.eid(d));x(p)&&!fo.has(p.state)&&e.push({type:"warning",icon:"mdi:alert-outline",title:`${this.label(p.entity_id)}: ${this.fmt(p)}`,entity:p.entity_id})}let c=this.st(this.eid("binary_sensor.maintenance")),a=c?.state==="on"?c.attributes.items??[]:[],l=rt([...se.map(d=>Ut(this,d)).filter(({left:d})=>x(d)&&Number(d.state)<=5),...a.map(d=>nt(this,d))]);return l.length&&e.push({type:"info",icon:"mdi:wrench-clock",title:this.t("sheet.maintenance"),text:l.map(d=>st(this,d)).join(" \xB7 "),action:{label:this.t("common.more_info"),run:()=>this._openSheet("maintenance")}}),e.length?u`<div class="alerts">
      ${e.map(d=>u`<div class="alert ${d.type}" role=${d.type==="error"?"alert":"status"}>
        <ha-icon icon=${d.icon}></ha-icon>
        <div class="alert-text" role=${d.entity?"button":m} tabindex=${d.entity?"0":m}
          @click=${()=>d.entity&&this.moreInfo(d.entity)} @keydown=${ne(()=>d.entity&&this.moreInfo(d.entity))}>
          <div class="alert-title">${d.title}</div>
          ${d.text?u`<div>${d.text}</div>`:m}
        </div>
        ${d.action?u`<button class="text-button" @click=${d.action.run}>${d.action.label}</button>`:m}
      </div>`)}
    </div>`:m}_status(){let e=this.vacuum;if(!x(e))return m;let t=[],n=(a,l,d,p)=>{let h=this.st(this.eid(a));x(h)&&t.push(u`<button class="chip" @click=${()=>this.moreInfo(h.entity_id)}>
        <ha-icon icon=${l}></ha-icon>${p?u`<span class="label">${p}</span>`:m}<span>${d??this.fmt(h)}</span>
      </button>`)},r=V.has(e.state);if(r){let a=this.st(this.eid("sensor.cleaning_progress"));x(a)&&Number(a.state)>0&&n("sensor.cleaning_progress","mdi:progress-check"),n("sensor.cleaned_area","mdi:texture-box"),n("sensor.cleaning_time","mdi:timer-outline"),e.state==="cleaning"&&n("sensor.current_room","mdi:map-marker-outline")}let s=!1;for(let[a,l]of[["sensor.self_wash_base_status","mdi:water-sync"],["sensor.auto_empty_status","mdi:delete-empty-outline"],["sensor.drainage_status","mdi:water-pump"],["sensor.station_drainage_status","mdi:water-pump"],["sensor.dust_bag_drying_status","mdi:sack"]]){if(a==="sensor.station_drainage_status"&&s)continue;let d=this.st(this.eid(a));x(d)&&!Ln.has(d.state)&&(n(a,l),a==="sensor.drainage_status"&&(s=!0))}let c=this.st(this.eid("sensor.drying_progress"));if(x(c)&&Number(c.state)>0){let a=this.st(this.eid("sensor.drying_left"));n("sensor.drying_progress","mdi:fan",`${this.fmt(c)}${x(a)?` \xB7 ${this.fmt(a)}`:""}`,this.t("status.drying"))}if(!r){let a=this.st(this.eid("sensor.cleaned_area")),l=this.st(this.eid("sensor.cleaning_time"));x(a)&&Number(a.state)>0&&n("sensor.cleaned_area","mdi:history",[this.fmt(a),x(l)?this.fmt(l):""].filter(Boolean).join(" \xB7 "),this.t("status.last_run"))}return t.length?u`<div class="chips status">${t}</div>`:m}_map(){let e=this._model(),t=this.mode;if(e){let c=this._config,a=(((e.rotation??0)+(c.rotate??0))%360+360)%360,l=Qe(e.bounds,a),d=Math.min(1.8,Math.max(.8,(l.maxX-l.minX)/Math.max(1,l.maxY-l.minY))),p=c.map_height?`height:${Number(c.map_height)}px`:`height:calc(100cqw / ${d.toFixed(3)} + ${vo}px)`,h="";t==="zone"?h=this._zones.length>=et?this.t("map.max_zones",{n:et}):this.t(this._zones.length?"hint.zone_edit":"hint.zone"):t==="spot"&&!this._point?h=this.t("hint.spot"):t==="goto"&&!this._point&&(h=this.t("hint.goto"));let f=t==="rooms"?this._roomChips("map-rooms"):t==="all"?this._orderStrip():m,g=this._mapExtras(),v=this.vacuum,y=v&&v.state==="cleaning"?Number(v.attributes.current_segment):NaN;return u`<div class="map-wrap">
          <frhome-dreame-card-map
            style=${p}
            .model=${e}
            .mode=${t}
            .rooms=${this.rooms}
            .selected=${this._selected}
            .zones=${this._zones}
            .point=${this._point}
            .extraRotation=${c.rotate??0}
            .insetBottom=${vo}
            .simplifyMap=${c.simplify_map!==!1}
            .currentRoom=${Number.isFinite(y)?y:void 0}
            .showPath=${c.show_path!==!1}
            .showRestrictions=${c.show_restrictions!==!1}
            .showLabels=${c.show_room_labels!==!1}
            .furniture=${c.show_furniture===!1?Bt:g.furniture}
            .carpets=${c.show_furniture===!1?Bt:g.carpets}
            .obstacles=${c.show_obstacles===!1?Bt:g.obstacles}
            .features=${c.show_restrictions===!1?He:g.features}
            @obstacle-tap=${b=>this._obstaclePop.open(b.detail.id,b.detail.anchor,b.detail.keyboard)}
            .labels=${{zoomIn:this.t("map.zoom_in"),zoomOut:this.t("map.zoom_out"),fit:this.t("map.fit"),deleteZone:this.t("map.delete_zone"),editZone:this.t("map.edit_zone")}}
            @room-tap=${b=>this._onMapTap(()=>this._toggleRoom(b.detail.id))}
            @zones-change=${b=>{this._zones=b.detail.zones,this.requestUpdate()}}
            @point-change=${b=>this._onMapTap(()=>this._point=b.detail.point)}
            @tap-undo=${()=>this._undoMapTap()}
          ></frhome-dreame-card-map>
          ${this._targetTools("map-tools")}
          ${f!==m?f:h?u`<div class="map-hint">${h}</div>`:m}
        </div>
        ${e.kind==="image"?u`<div class="map-note">${this.t("map.static_hint")}</div>`:m}`}let n=!!this.eid("camera.map_data")||!!this.eid("camera.map"),r=this._loader.loading||!!this._imageLoading,s=n?u`<div class="map-wrap"><div class="map-placeholder">
          <ha-icon icon=${r?"mdi:map-clock-outline":"mdi:map-marker-off-outline"}></ha-icon>
          <span>${this.t(r?"map.loading":"map.unavailable")}</span>
          ${!r&&!this.eid("camera.map_data")?u`<span>${this.t("map.static_hint")}</span>`:m}
        </div></div>`:m;return u`${s}${this._roomChips("chips rooms")}`}_cleaningOrder(){let e=this.rooms.filter(r=>!r.hidden),t=this.cleaningOrder;if(t.length){let r=new Map(t.map((s,c)=>[s,c]));return[...e].sort((s,c)=>(r.get(s.id)??99)-(r.get(c.id)??99))}let n=r=>Number(this.value(this.roomEntity(r.id,"select.order")??""));return e.every(r=>Number.isFinite(n(r)))?[...e].sort((r,s)=>n(r)-n(s)):e}_orderStrip(){let e=this._cleaningOrder();if(e.length<2)return m;let t=this.vacuum,n=!!t&&V.has(t.state),r=n?Number(t.attributes.current_segment):NaN,s=new Set(n&&Array.isArray(t.attributes.completed_segments)?t.attributes.completed_segments.map(Number):[]),c=this.t("group.order");return u`<div class="map-rooms" role="group" aria-label=${c} @wheel=${_e} @scroll=${ve}
      @pointerdown=${ye} @pointermove=${xe} @pointerup=${q} @pointercancel=${q}>
      <span class="strip-label" title=${c}><ha-icon icon="mdi:sort-numeric-ascending"></ha-icon><span>${c}</span></span>
      ${e.map((a,l)=>{let d=s.has(a.id);return u`<button
          class="chip ${d?"done":""}"
          aria-current=${a.id===r?"true":m}
          title=${`${l+1}. ${a.name}`}
          @click=${()=>this._openRoom(a.id)}
        >
          <span class="order ${d?"check":""}">${d?u`<ha-icon icon="mdi:check"></ha-icon>`:l+1}</span><span>${a.name}</span>
        </button>`})}
    </div>`}_onSheetSwitched(){if(this._sheet===this._shownSheet||(this._shownSheet=this._sheet,!this._sheet))return;let e=this.renderRoot.querySelector(".dialog-content");e&&(e.scrollTop=0);let t=this.renderRoot.querySelector(".dialog-tabs"),n=t?.querySelector('[aria-selected="true"]');if(t&&n){let r=n.offsetLeft-(t.clientWidth-n.offsetWidth)/2;t.scrollTo({left:Math.max(0,r),behavior:"auto"})}}_scrollStripToCurrent(){let e=this.renderRoot.querySelector('.map-rooms .chip[aria-current="true"]'),t=e?.title;if(!e||t===this._stripRoom){e||(this._stripRoom=void 0);return}this._stripRoom=t;let n=e.parentElement,r=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;n.scrollTo({left:e.offsetLeft-(n.clientWidth-e.offsetWidth)/2,behavior:r?"auto":"smooth"})}_openRoom(e){this.expanded.add(`room-${e}`),this._openSheet("rooms")}_mapExtras(){let e=this.mapCamera;if(!this._extrasCache||this._extrasCache.key!==e){let t=e?.attributes;this._extrasCache={key:e,furniture:Pi(t),carpets:Hi(t),obstacles:Ii(t),features:Oi(t)}}return this._extrasCache}_obstaclePanel(){let e=this._mapExtras().obstacles.find(n=>n.id===this._obstaclePop.key),t=e?u`${e.picture?u`<img class="obstacle-photo" src=${e.picture} alt=${e.type??""} />`:u`<div class="obstacle-photo none"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
          <div class="obstacle-info">
            <strong>${e.type??this.t("obstacle.unknown")}</strong>
            <span class="muted">${[e.room,e.possibility!==void 0?this.t("obstacle.confidence",{n:e.possibility}):""].filter(Boolean).join(" \xB7 ")}</span>
            ${e.ignored?u`<span class="muted">${this.t("obstacle.ignored")}</span>`:m}
            ${this.canIgnoreObstacle?u`<button class="text-button obstacle-action" @click=${()=>{this.setObstacleIgnore(e.x,e.y,!e.ignored),this._obstaclePop.close()}}>
                  <ha-icon icon=${e.ignored?"mdi:eye-outline":"mdi:eye-off-outline"}></ha-icon>
                  <span>${this.t(e.ignored?"obstacle.unignore":"obstacle.ignore")}</span>
                </button>`:m}
          </div>`:m;return this._obstaclePop.render(t,"dialog",e?.type??this.t("obstacle.unknown"))}_roomChips(e){let t=this.rooms.filter(n=>!n.hidden);return this.mode!=="rooms"||!t.length?m:u`<div class=${e} role="group" aria-label=${this.t("mode.rooms")} @wheel=${_e} @scroll=${ve}
      @pointerdown=${ye} @pointermove=${xe} @pointerup=${q} @pointercancel=${q}>
      ${t.map(n=>{let r=this._selected.indexOf(n.id);return u`<button class="chip" aria-pressed=${r>=0?"true":"false"} style="--chip-color:${fe(n.id)}" @click=${()=>this._toggleRoom(n.id)}>
          ${r>=0?u`<span class="order">${r+1}</span>`:u`<ha-icon icon=${n.icon||"mdi:home-outline"}></ha-icon>`}<span>${n.name}</span>
        </button>`})}
    </div>`}_floorChip(){let e=this.eid("select.selected_map"),t=this.st(e),n=t?.attributes.options??[];if(!e||!B(t)||n.length<2)return m;let r=this.label(e),s=this.value(e)??t.state,c=`${r}: ${this.fmt(t,s)}`,a=u`<ha-icon icon="mdi:layers-outline"></ha-icon><span class="chip-value">${this.fmt(t,s)}</span>`,l=this.vacuum;if(l&&V.has(l.state))return u`<span class="chip floor" title=${c}>${a}</span>`;if(!F)return u`<label class="chip floor" title=${c}>${a}<ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>
        <select aria-label=${r} .value=${s} @change=${p=>this.setOption(e,p.target.value)}>
          ${n.map(p=>u`<option value=${p} ?selected=${p===s}>${this.fmt(t,p)}</option>`)}
        </select>
      </label>`;let d=this.menuFor===e;return u`<button class="chip floor" aria-haspopup="listbox" aria-expanded=${d?"true":"false"} aria-label=${c} title=${c}
      @click=${p=>this.openMenu(e,p.currentTarget,p.detail===0)}>
      ${a}<ha-icon class="chevron" icon=${d?"mdi:menu-up":"mdi:menu-down"}></ha-icon>
    </button>`}_targetTools(e){let t=this.mode,n=t==="rooms"||t==="zone"||t==="spot",r=this._selected.length||this._zones.length||this._point,s=this._floorChip();if(!n&&!r&&s===m)return m;let c=`${this.t("action.passes")} \xD7${this._repeats}`,a=n&&this._canStainClean();return u`<div class=${e}>
      ${s}
      ${n?u`<button class="chip" aria-label=${c} title=${c} @click=${()=>{this._repeats=this._repeats%3+1,this.requestUpdate()}}>
            <ha-icon icon="mdi:repeat"></ha-icon><span>×${this._repeats}</span>
          </button>`:m}
      ${a?u`<button class="chip" aria-pressed=${this._stainCleaning?"true":"false"} aria-label=${this.t("action.stain_cleaning")} title=${this.t("action.stain_cleaning")}
            @click=${()=>{this._stainCleaning=!this._stainCleaning,this.requestUpdate()}}>
            <ha-icon icon="mdi:water-check-outline"></ha-icon><span>${this.t("action.stain_cleaning")}</span>
          </button>`:m}
      ${r?u`<button class="chip" aria-label=${this.t("action.clear")} title=${this.t("action.clear")} @click=${()=>this._clearSelection()}>
            <ha-icon icon="mdi:close-circle-outline"></ha-icon><span>${this.t("action.clear")}</span>
          </button>`:m}
    </div>`}_shortcutsBar(){let e=Object.values(this.vacuum?.attributes.shortcuts??{});return e.length?u`<div class="shortcuts-strip" role="group" aria-label=${this.t("group.shortcuts")} @wheel=${_e} @scroll=${ve}
      @pointerdown=${ye} @pointermove=${xe} @pointerup=${q} @pointercancel=${q}>
      ${e.map(t=>u`<button class="chip ${t.running?"active":""}" @click=${()=>this.startShortcut(t.id)}>
        <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${t.name}</span>
      </button>`)}
    </div>`:m}_modesBar(){let e=this._modes();if(e.length<2)return m;let t=this.mode;return u`<div class="segmented" role="radiogroup">
        ${e.map(n=>u`<button class="option" role="radio" aria-checked=${t===n?"true":"false"} aria-label=${this.t(`mode.${n}`)} title=${this.t(`mode.${n}`)} @click=${()=>this._setMode(n)}>
          <ha-icon icon=${In[n]}></ha-icon><span>${this.t(`mode.${n}`)}</span>
        </button>`)}
      </div>
      ${this._model()?m:this._targetTools("chips tools")}`}_quick(){let n=(x(this.st(this.eid("number.wetness_level")))?at.filter(s=>s!=="select.mop_pad_humidity"):at).map(s=>this.eid(s)).filter(s=>!!s&&B(this.st(s))),r=this.value(this.eid("switch.customized_cleaning")??"")==="on";return!n.length&&!r?m:u`<div class="quick">
      ${n.map(s=>{let c=this.st(s),a=this.label(s),l=s.startsWith("number.")?Vt(this,c,a):Ft(this,c,a);return u`<div class="quick-item"><span class="quick-label">${a}</span>${l}</div>`})}
      ${r?u`<button class="chip quick-note" @click=${()=>this._openSheet("rooms")}>
            <ha-icon icon="mdi:tune-vertical"></ha-icon><span>${this.t("rooms.customize")}</span>
          </button>`:m}
    </div>`}_actions(){let e=this.vacuum,t=this._primary(),n=this.res.vacuum,r=x(e),s=r&&V.has(e.state),c=r&&e.state!=="docked"&&e.state!=="returning";return u`<div class="actions">
      <button class="button primary" ?disabled=${!t.run} @click=${()=>t.run?.()}>
        <ha-icon icon=${t.icon}></ha-icon><span>${t.label}</span>
      </button>
      ${s?u`<button class="button icon" aria-label=${this.t("action.stop")} title=${this.t("action.stop")} @click=${()=>this._call("vacuum","stop",{entity_id:n})}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`:m}
      <button class="button icon" ?disabled=${!c} aria-label=${this.t("action.dock")} title=${this.t("action.dock")} @click=${()=>this._call("vacuum","return_to_base",{entity_id:n})}>
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      <button class="button icon" ?disabled=${!r} aria-label=${this.t("action.locate")} title=${this.t("action.locate")} @click=${()=>this._call("vacuum","locate",{entity_id:n})}>
        <ha-icon icon="mdi:bell-ring-outline"></ha-icon>
      </button>
      ${this._hass?.services?.[S]?.vacuum_remote_control_move_step?u`<button class="button icon" ?disabled=${!r} aria-label=${this.t("sheet.remote")} title=${this.t("sheet.remote")} @click=${()=>this._openSheet("remote")}>
            <ha-icon icon="mdi:gamepad-round-outline"></ha-icon>
          </button>`:m}
    </div>`}_menu(){let e=se.some(r=>{let s=this.st(this.eid(`sensor.${r.key}_left`));return x(s)&&Number(s.state)<=10}),t=bo.some(r=>{let s=this.st(this.eid(r));return x(s)&&!fo.has(s.state)}),n={maintenance:e||this.st(this.eid("binary_sensor.maintenance"))?.state==="on",station:t};return u`<div class="menu">
      ${Kt.map(r=>u`<button class="menu-item" @click=${()=>this._openSheet(r.name)}>
        ${n[r.name]?u`<span class="dot"></span>`:m}
        <ha-icon icon=${r.icon}></ha-icon><span>${this.t(`sheet.${r.name}`)}</span>
      </button>`)}
    </div>`}_openSheet(e){this._options.close(),this._obstaclePop.close(),e!=="remote"&&this._remoteHalt(!0),this._sheet=e,this.confirming=void 0,this.requestUpdate()}_closeSheet(){this._options.close(),this._remoteHalt(!0),this._sheet=void 0,this.confirming=void 0,this.requestUpdate()}updated(){this._measureScreen(),this._scrollStripToCurrent(),this._onSheetSwitched(),this.renderRoot.querySelectorAll(".map-rooms, .shortcuts-strip").forEach(Le);let e=this.renderRoot.querySelector("dialog");e&&(this._sheet&&!e.open?e.showModal():!this._sheet&&e.open&&e.close()),e?.open?Xi(this):qt(this)}_selectMenu(){let e=this.menuFor,t=this.st(e),n=e?this.value(e):void 0,r=t?.attributes.options??[],s=t&&e?r.map(c=>u`<button
          class="menu-option"
          role="option"
          aria-selected=${c===n?"true":"false"}
          @click=${()=>{c!==n&&this.setOption(e,c),this._options.close()}}
        >
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(t,c)}</span>
        </button>`):m;return this._options.render(s,"listbox",e?this.label(e):"")}_dialog(){let e=this._sheet,t=(()=>{switch(e){case"cleaning":return ao(this);case"rooms":return co(this);case"station":return lo(this);case"maintenance":return uo(this);case"settings":return po(this);case"history":return mo(this);case"remote":return ho(this);default:return m}})();return u`<dialog
      class=${e&&e!=="remote"?"tabbed":""}
      aria-labelledby="sheet-title"
      @close=${()=>this._sheet&&this._closeSheet()}
      @click=${n=>n.target===n.currentTarget&&Date.now()-this._options.closedAt>300&&this._closeSheet()}
    >
      ${e?u`<div class="dialog-header">
              <h2 class="dialog-title" id="sheet-title">${this.t(`sheet.${e}`)}</h2>
              <button class="icon-button" aria-label=${this.t("sheet.close")} @click=${()=>this._closeSheet()}><ha-icon icon="mdi:close"></ha-icon></button>
            </div>
            ${e==="remote"?m:u`<div class="dialog-tabs" role="tablist">
                  ${Kt.map(n=>u`<button class="chip" role="tab" aria-selected=${n.name===e?"true":"false"} aria-pressed=${n.name===e?"true":"false"} @click=${()=>this._openSheet(n.name)}>
                    <ha-icon icon=${n.icon}></ha-icon><span>${this.t(`sheet.${n.name}`)}</span>
                  </button>`)}
                </div>`}
            <div class="dialog-content">${t}</div>
            ${this._selectMenu()}`:m}
    </dialog>`}};$e.styles=[bi,Ke],$e.properties={layout:{reflect:!0}};var Vn=["header","alerts","status","map","modes","shortcuts","quick","actions","menu"],yo={simplify_map:!0,show_path:!0,show_restrictions:!0,show_room_labels:!0,show_furniture:!0,show_obstacles:!0,rotate:0,map_height:0};async function qn(){if(customElements.get("ha-form"))return;await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}function Un(i){let o=U.map(e=>({value:e,label:T(i,`mode.${e}`)}));return[{name:"device_id",required:!0,selector:{device:{filter:{integration:S}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"color",selector:{ui_color:{include_none:!1,include_state:!1}}},{name:"modes",selector:{select:{multiple:!0,mode:"list",options:o}}},{name:"default_mode",selector:{select:{mode:"dropdown",options:o}}},{type:"expandable",name:"",flatten:!0,title:T(i,"editor.map_options"),icon:"mdi:map-outline",schema:[{name:"simplify_map",selector:{boolean:{}}},{name:"show_room_labels",selector:{boolean:{}}},{name:"show_path",selector:{boolean:{}}},{name:"show_restrictions",selector:{boolean:{}}},{name:"show_furniture",selector:{boolean:{}}},{name:"show_obstacles",selector:{boolean:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:["0","90","180","270"].map(e=>({value:e,label:`${e}\xB0`}))}}},{name:"map_height",selector:{number:{min:0,max:1200,step:10,mode:"box",unit_of_measurement:"px"}}}]},{name:"hide",selector:{select:{multiple:!0,mode:"list",options:Vn.map(e=>({value:e,label:T(i,`editor.section.${e}`)}))}}}]}var dt=class extends HTMLElement{setConfig(o){this._config=o,this._render()}set hass(o){this._hass=o,this._render()}connectedCallback(){qn().then(()=>customElements.whenDefined("ha-form")).then(()=>this._render())}_render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",e=>this._changed(e.detail.value)),this.appendChild(this._form));let o=this._hass;this._form.hass=o,this._form.data={...yo,modes:U,...this._config,rotate:String(this._config.rotate??0)},this._form.schema=Un(o),this._form.computeLabel=e=>T(o,`editor.${e.name}`)}_changed(o){let e={...o};e.rotate!==void 0&&(e.rotate=Number(e.rotate)||0),e.map_height!==void 0&&(e.map_height=Number(e.map_height)||0),Array.isArray(e.modes)&&U.every(t=>e.modes.includes(t))&&e.modes.length===U.length&&delete e.modes;for(let[t,n]of Object.entries(yo))e[t]===n&&delete e[t];for(let t of Object.keys(e)){let n=e[t];(n===""||n===void 0||n===null||Array.isArray(n)&&!n.length)&&delete e[t]}this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};var mt="frhome-dreame-card-rooms-feature",ht="frhome-dreame-card-setting-feature",gt="frhome-dreame-card-station-feature",Zt="frhome-dreame-card-setting-feature-editor",Yt="frhome-dreame-card-station-feature-editor",jn=["cleaning_mode","suction_level","cleangenius","cleangenius_mode","cleaning_route","wetness_level","water_volume","mop_pad_humidity","mop_pressure","mop_extend_frequency","water_temperature","washing_mode","drying_time","auto_empty_mode","self_clean_frequency","auto_recleaning","auto_rewashing","carpet_cleaning","selected_map"],Xt=L`
  :host {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    height: var(--feature-height, 42px);
    --accent: var(--feature-color, var(--state-vacuum-active-color, var(--teal-color, #009688)));
    --radius: var(--feature-border-radius, var(--ha-border-radius-lg, 12px));
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    color: var(--primary-text-color);
    -webkit-font-smoothing: antialiased;
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    margin: 0;
    padding: 0;
    cursor: pointer;
  }
  button:disabled {
    cursor: not-allowed;
    color: var(--disabled-text-color, #bdbdbd);
  }
  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  /* Neutral fill of the native features: --disabled-color at 0.2 */
  .tinted {
    position: relative;
    overflow: hidden;
  }
  .tinted::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
    pointer-events: none;
  }
  @media (hover: hover) and (pointer: fine) {
    .tinted:hover:not(:disabled)::before {
      opacity: 0.3;
    }
  }
  .tinted > * {
    position: relative;
  }
`,W=class extends I{constructor(){super(...arguments);this._resKey=[]}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config=e}get entityId(){return this.context?.entity_id??this.stateObj?.entity_id}get res(){let e=this.hass,t=[e.entities,e.devices,this.entityId];return(!this._res||t.some((n,r)=>n!==this._resKey[r]))&&(this._res=de(e,{type:"custom:frhome-dreame-card",entity:this.entityId}),this._resKey=t),this._res}st(e){return e?this.hass?.states[e]:void 0}eid(e){return this.res.global.get(e)}fmt(e,t){try{return this.hass?.formatEntityState?.(e,t)??t??e.state}catch{return t??e.state}}async call(e,t,n){try{await this.hass?.callService(e,t,n)}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:T(this.hass,"error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}shouldUpdate(e){if(!this.hass||!this.entityId)return!1;if(e.size!==1||!e.has("hass"))return!0;let t=e.get("hass");if(!t||We(t,this.hass))return!0;let n=this.res;return[n.vacuum,...n.all].some(r=>!!r&&t.states[r]!==this.hass.states[r])}};W.properties={hass:{attribute:!1},context:{attribute:!1},stateObj:{attribute:!1},_config:{state:!0}};var ke=class extends W{constructor(){super(),this._selected=[]}static getStubConfig(){return{type:`custom:${mt}`}}willUpdate(){let o=this.hass&&this.entityId?Be(this.st(this.res.vacuum)):void 0;o!==void 0&&(this._floor!==void 0&&o!==this._floor&&(this._selected=[]),this._floor=o)}updated(){Le(this.renderRoot.querySelector(".rooms"))}toggle(o){this._selected=this._selected.includes(o)?this._selected.filter(e=>e!==o):[...this._selected,o]}clean(){!this._selected.length||!this.res.vacuum||(this.call(S,"vacuum_clean_segment",{entity_id:this.res.vacuum,segments:this._selected}),this._selected=[])}render(){let o=pe(this.hass,this.res).filter(n=>!n.hidden);if(!o.length)return m;let e=this._selected.length,t=e===1?T(this.hass,"action.clean_room"):e?T(this.hass,"action.clean_rooms",{n:e}):T(this.hass,"hint.rooms");return u`
      <div class="rooms" role="group" aria-label=${T(this.hass,"mode.rooms")} @wheel=${_e} @scroll=${ve}
        @pointerdown=${ye} @pointermove=${xe} @pointerup=${q} @pointercancel=${q}>
        ${o.map(n=>{let r=this._selected.indexOf(n.id);return u`<button class="room tinted ${r>=0?"on":""}" aria-pressed=${r>=0?"true":"false"} @click=${()=>this.toggle(n.id)}>
            ${r>=0?u`<span class="order">${r+1}</span>`:u`<ha-icon icon=${n.icon||"mdi:home-outline"}></ha-icon>`}<span>${n.name}</span>
          </button>`})}
      </div>
      <button class="play" ?disabled=${!e} aria-label=${t} title=${t} @click=${()=>this.clean()}><ha-icon icon="mdi:play"></ha-icon></button>
    `}};ke.properties={...W.properties,_selected:{state:!0}},ke.styles=[Xt,L`
      .rooms {
        flex: 1;
        min-width: 0;
        height: 100%;
        display: flex;
        gap: var(--ha-space-2, 8px);
        overflow-x: auto;
        scrollbar-width: none;
        overscroll-behavior-x: contain;
        /* Fade only on the sides that hide chips (see scroll.ts) */
        --fade-start: 0px;
        --fade-end: 0px;
        -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
        mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
      }
      /* Mouse drag (see scroll.ts): no text selection, a closed hand while dragging */
      .rooms {
        user-select: none;
        -webkit-user-select: none;
      }
      .rooms[data-dragging],
      .rooms[data-dragging] * {
        cursor: grabbing;
      }
      .rooms[data-more-start] {
        --fade-start: 32px;
      }
      .rooms[data-more-end] {
        --fade-end: 32px;
      }
      .rooms::-webkit-scrollbar {
        display: none;
      }
      .room {
        flex: none;
        height: 100%;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 0 12px 0 10px;
        border-radius: var(--radius);
        font-size: var(--ha-font-size-m, 14px);
        font-weight: var(--ha-font-weight-medium, 500);
        white-space: nowrap;
        --mdc-icon-size: 18px;
      }
      .room ha-icon {
        color: var(--secondary-text-color);
      }
      .room.on {
        color: var(--text-primary-color, #fff);
      }
      .room.on::before {
        background: var(--accent);
        opacity: 1;
      }
      .order {
        min-width: 18px;
        height: 18px;
        border-radius: 9px;
        background: var(--text-primary-color, #fff);
        color: var(--accent);
        font-size: var(--ha-font-size-xs, 10px);
        line-height: 18px;
        text-align: center;
      }
      .play {
        flex: none;
        width: 42px;
        height: 100%;
        border-radius: var(--radius);
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--accent);
        color: var(--text-primary-color, #fff);
        --mdc-icon-size: 22px;
      }
      .play:disabled {
        background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 35%, transparent);
        color: var(--disabled-text-color, #bdbdbd);
      }
    `];var ze=class extends W{constructor(){super(...arguments);this._menu=new oe(this,"select-menu")}static getStubConfig(){return{type:`custom:${ht}`,setting:"cleaning_mode"}}static getConfigElement(){return document.createElement(Zt)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._draftTimer)}get entity(){let e=this._config?.setting||"cleaning_mode";return this.st(this.eid(`select.${e}`))??this.st(this.eid(`number.${e}`))}setNumber(e,t){this._draft=t,window.clearTimeout(this._draftTimer),this._draftTimer=window.setTimeout(()=>{this._draft=void 0,this.call("number","set_value",{entity_id:e.entity_id,value:t})},500)}render(){let e=this.entity;if(!B(e))return m;let t=ue(e,this.res.deviceName);if(e.entity_id.startsWith("number.")){let a=Number.isFinite(Number(e.attributes.min))?Number(e.attributes.min):0,l=Number.isFinite(Number(e.attributes.max))?Number(e.attributes.max):100,d=Number.isFinite(Number(e.attributes.step))&&Number(e.attributes.step)>0?Number(e.attributes.step):1,p=this._draft??Number(e.state),h=Number.isFinite(p)?Math.min(l,Math.max(a,p)):a,f=e.attributes.unit_of_measurement?` ${e.attributes.unit_of_measurement}`:"";return u`<div class="select tinted number-row">
        <ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon>
        <span class="name">${t}</span>
        <input class="tile-slider" type="range" min=${a} max=${l} step=${d} .value=${String(h)} aria-label=${t}
          @input=${g=>this.setNumber(e,Number(g.target.value))} />
        <span class="value">${h}${f}</span>
      </div>`}let n=e.attributes.options??[],r=this._config?.setting==="selected_map"&&V.has(this.st(this.res.vacuum)?.state??""),s=a=>{a!==e.state&&this.call("select","select_option",{entity_id:e.entity_id,option:a}),this._menu.close()},c=u`<ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon><span class="name">${t}</span><span class="value">${this.fmt(e)}</span><ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>`;return F?u`
      <button class="select tinted" ?disabled=${r} aria-haspopup="listbox" aria-expanded=${this._menu.key?"true":"false"} aria-label=${`${t}: ${this.fmt(e)}`}
        @click=${a=>this._menu.open(e.entity_id,a.currentTarget,a.detail===0)}>${c}</button>
      ${this._menu.render(n.map(a=>u`<button class="menu-option" role="option" aria-selected=${a===e.state?"true":"false"} @click=${()=>s(a)}>
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(e,a)}</span>
        </button>`),"listbox",t)}
    `:u`<label class="select tinted">${c}<select aria-label=${t} ?disabled=${r} .value=${e.state} @change=${a=>s(a.target.value)}>
        ${n.map(a=>u`<option value=${a} ?selected=${a===e.state}>${this.fmt(e,a)}</option>`)}
      </select></label>`}};ze.properties={...W.properties,_draft:{state:!0}},ze.styles=[Xt,Ke,L`
      :host {
        --card-accent: var(--accent);
      }
      .select {
        position: relative;
        flex: 1;
        min-width: 0;
        height: 100%;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 0 8px 0 12px;
        border-radius: var(--radius);
        text-align: start;
        --mdc-icon-size: 20px;
      }
      .select ha-state-icon {
        flex: none;
        color: var(--accent);
      }
      .name {
        flex: 1;
        min-width: 0;
        font-size: var(--ha-font-size-s, 12px);
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .value {
        flex: none;
        max-width: 55%;
        font-size: var(--ha-font-size-m, 14px);
        font-weight: var(--ha-font-weight-medium, 500);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .chevron {
        flex: none;
        color: var(--secondary-text-color);
      }
      .select select {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: 0;
        font-size: 16px;
        cursor: pointer;
      }
      .number-row {
        padding-right: 12px;
      }
      .tile-slider {
        flex: 1 1 80px;
        min-width: 60px;
        margin: 0;
        accent-color: var(--accent);
        cursor: pointer;
      }
    `];var Se=class extends W{static getStubConfig(){return{type:`custom:${gt}`}}static getConfigElement(){return document.createElement(Yt)}get buttons(){let e=(this._config?.actions?.length?this._config.actions.map(t=>`button.${t}`):we).map(t=>this.st(this.eid(t))).filter(t=>!!t&&t.state!=="unavailable");return this._config?.actions?.length?e:e.slice(0,4)}press(o){this.call("button","press",{entity_id:o.entity_id}),this._pressed=o.entity_id,window.clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._pressed=void 0,1500)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer)}render(){let o=this.buttons;return!o.length||!x(this.st(this.res.vacuum))?m:u`${o.map(e=>{let t=ue(e,this.res.deviceName);return u`<button class="action tinted ${this._pressed===e.entity_id?"pressed":""}" aria-label=${t} title=${t} @click=${()=>this.press(e)}>
        <ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon>
      </button>`})}`}};Se.properties={...W.properties,_pressed:{state:!0}},Se.styles=[Xt,L`
      .action {
        flex: 1 1 0;
        min-width: 0;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--radius);
        --mdc-icon-size: 22px;
      }
      .action.pressed {
        color: var(--text-primary-color, #fff);
      }
      .action.pressed::before {
        background: var(--accent);
        opacity: 1;
      }
    `];var ut=class extends HTMLElement{setConfig(o){this._config=o,this.render()}set hass(o){this._hass=o,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}render(){!this._hass||!this._config||!customElements.get("ha-form")||(this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",o=>{let e={...this._config,...o.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}),this.appendChild(this._form)),this._form.hass=this._hass,this._form.data={setting:"cleaning_mode",...this._config},this._form.schema=[{name:"setting",required:!0,selector:{select:{mode:"dropdown",options:jn.map(o=>({value:o,label:le(o)}))}}}],this._form.computeLabel=()=>T(this._hass,"editor.setting"))}},pt=class extends HTMLElement{constructor(){super(...arguments);this._optionsKey=[]}setConfig(e){this._config=e,this.render()}set hass(e){this._hass=e,this.render()}set context(e){this._context=e,this.render()}set stateObj(e){this._stateObj=e,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}get entityId(){return this._context?.entity_id??this._stateObj?.entity_id}get stationOptions(){let e=this._hass,t=[e.entities,e.devices,e.language,this.entityId];if(!this._options||t.some((n,r)=>n!==this._optionsKey[r])){let n=de(e,{type:"custom:frhome-dreame-card",entity:this.entityId}),r=[];for(let s of we){let c=e.states[n.global.get(s)??""];c&&r.push({value:s.slice(7),label:ue(c,n.deviceName)})}this._options=r.length?r:we.map(s=>({value:s.slice(7),label:le(s.slice(7))})),this._optionsKey=t}return this._options}render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",n=>this.changed(n.detail.value?.actions)),this.appendChild(this._form));let e=this._config.actions??[],t=[...this.stationOptions];for(let n of e)t.some(r=>r.value===n)||t.push({value:n,label:le(n)});this._form.hass=this._hass,this._form.data={actions:e},this._form.schema=[{name:"actions",selector:{select:{multiple:!0,mode:"list",options:t}}}],this._form.computeLabel=()=>T(this._hass,"editor.station_actions"),this._form.computeHelper=()=>T(this._hass,"editor.station_actions_helper")}changed(e){let t={...this._config},n=Array.isArray(e)?e.map(String):[];if(n.length){let r=[...this.stationOptions.map(s=>s.value),...this._config?.actions??[]];t.actions=n.sort((s,c)=>r.indexOf(s)-r.indexOf(c))}else delete t.actions;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}};function xo(i,o){let e=typeof i?.entity_id=="string"?i.entity_id:o?.entity_id;if(typeof e!="string"||!e.startsWith("vacuum."))return!1;let t=i?.entities?.[e]?.platform;return t===void 0||t===S}var Kn="frhome-dreame-card-map";function wo(){let i=window.customElements,o=[[Kn,ge],[Wt,dt],[mt,ke],[ht,ze],[Zt,ut],[gt,Se],[Yt,pt],[lt,$e]];for(let[e,t]of o)i.get(e)||i.define(e,t)}window.customElements.get("home-assistant")||window.customElements.get("hc-main")?wo():Promise.race([window.customElements.whenDefined("home-assistant"),window.customElements.whenDefined("hc-main"),new Promise(i=>setTimeout(i,3e4))]).then(wo);var X=window;X.customCards=X.customCards||[];X.customCards.some(i=>i.type===lt)||X.customCards.push({type:lt,name:"FRHOME Dreame Card",description:"FRHOME fork (L40 Ultra AE / Gen5): interactive vector map, cleaning, station, obstacles and maintenance.",preview:!0,documentationURL:"https://github.com/FRHOME/dreame-vacuum-card"});X.customCardFeatures=X.customCardFeatures||[];for(let i of[{type:mt,name:"FRHOME Dreame Card rooms",configurable:!1},{type:ht,name:"FRHOME Dreame Card setting",configurable:!0},{type:gt,name:"FRHOME Dreame Card station",configurable:!0}])X.customCardFeatures.some(o=>o.type===i.type)||X.customCardFeatures.push({...i,supported:xo});console.info(`%c FRHOME-DREAME-CARD %c ${ct} `,"color: #fff; background: #009688; font-weight: 500","");
