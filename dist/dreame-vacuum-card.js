var Pe=globalThis,Ne=Pe.ShadowRoot&&(Pe.ShadyCSS===void 0||Pe.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,at=Symbol(),Kt=new WeakMap,_e=class{constructor(i,e,t){if(this._$cssResult$=!0,t!==at)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=e}get styleSheet(){let i=this.o,e=this.t;if(Ne&&i===void 0){let t=e!==void 0&&e.length===1;t&&(i=Kt.get(e)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),t&&Kt.set(e,i))}return i}toString(){return this.cssText}},Bt=o=>new _e(typeof o=="string"?o:o+"",void 0,at),S=(o,...i)=>{let e=o.length===1?o[0]:i.reduce((t,n,r)=>t+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+o[r+1],o[0]);return new _e(e,o,at)},Wt=(o,i)=>{if(Ne)o.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of i){let t=document.createElement("style"),n=Pe.litNonce;n!==void 0&&t.setAttribute("nonce",n),t.textContent=e.cssText,o.appendChild(t)}},ct=Ne?o=>o:o=>o instanceof CSSStyleSheet?(i=>{let e="";for(let t of i.cssRules)e+=t.cssText;return Bt(e)})(o):o;var{is:co,defineProperty:lo,getOwnPropertyDescriptor:po,getOwnPropertyNames:uo,getOwnPropertySymbols:mo,getPrototypeOf:ho}=Object,He=globalThis,Zt=He.trustedTypes,go=Zt?Zt.emptyScript:"",fo=He.reactiveElementPolyfillSupport,ve=(o,i)=>o,lt={toAttribute(o,i){switch(i){case Boolean:o=o?go:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,i){let e=o;switch(i){case Boolean:e=o!==null;break;case Number:e=o===null?null:Number(o);break;case Object:case Array:try{e=JSON.parse(o)}catch{e=null}}return e}},Xt=(o,i)=>!co(o,i),Yt={attribute:!0,type:String,converter:lt,reflect:!1,useDefault:!1,hasChanged:Xt};Symbol.metadata??=Symbol("metadata"),He.litPropertyMetadata??=new WeakMap;var N=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,e=Yt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(i,e),!e.noAccessor){let t=Symbol(),n=this.getPropertyDescriptor(i,t,e);n!==void 0&&lo(this.prototype,i,n)}}static getPropertyDescriptor(i,e,t){let{get:n,set:r}=po(this.prototype,i)??{get(){return this[e]},set(a){this[e]=a}};return{get:n,set(a){let c=n?.call(this);r?.call(this,a),this.requestUpdate(i,c,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??Yt}static _$Ei(){if(this.hasOwnProperty(ve("elementProperties")))return;let i=ho(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(ve("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ve("properties"))){let e=this.properties,t=[...uo(e),...mo(e)];for(let n of t)this.createProperty(n,e[n])}let i=this[Symbol.metadata];if(i!==null){let e=litPropertyMetadata.get(i);if(e!==void 0)for(let[t,n]of e)this.elementProperties.set(t,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let e=[];if(Array.isArray(i)){let t=new Set(i.flat(1/0).reverse());for(let n of t)e.unshift(ct(n))}else i!==void 0&&e.push(ct(i));return e}static _$Eu(i,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(i.set(t,this[t]),delete this[t]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Wt(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,e,t){this._$AK(i,t)}_$ET(i,e){let t=this.constructor.elementProperties.get(i),n=this.constructor._$Eu(i,t);if(n!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:lt).toAttribute(e,t.type);this._$Em=i,r==null?this.removeAttribute(n):this.setAttribute(n,r),this._$Em=null}}_$AK(i,e){let t=this.constructor,n=t._$Eh.get(i);if(n!==void 0&&this._$Em!==n){let r=t.getPropertyOptions(n),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:lt;this._$Em=n;let c=a.fromAttribute(e,r.type);this[n]=c??this._$Ej?.get(n)??c,this._$Em=null}}requestUpdate(i,e,t,n=!1,r){if(i!==void 0){let a=this.constructor;if(n===!1&&(r=this[i]),t??=a.getPropertyOptions(i),!((t.hasChanged??Xt)(r,e)||t.useDefault&&t.reflect&&r===this._$Ej?.get(i)&&!this.hasAttribute(a._$Eu(i,t))))return;this.C(i,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,e,{useDefault:t,reflect:n,wrapped:r},a){t&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,a??e??this[i]),r!==!0||a!==void 0)||(this._$AL.has(i)||(this.hasUpdated||t||(e=void 0),this._$AL.set(i,e)),n===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,r]of this._$Ep)this[n]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[n,r]of t){let{wrapped:a}=r,c=this[n];a!==!0||this._$AL.has(n)||c===void 0||this.C(n,void 0,r,c)}}let i=!1,e=this._$AL;try{i=this.shouldUpdate(e),i?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw i=!1,this._$EM(),t}i&&this._$AE(e)}willUpdate(i){}_$AE(i){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(i){}firstUpdated(i){}};N.elementStyles=[],N.shadowRootOptions={mode:"open"},N[ve("elementProperties")]=new Map,N[ve("finalized")]=new Map,fo?.({ReactiveElement:N}),(He.reactiveElementVersions??=[]).push("2.1.2");var ft=globalThis,Gt=o=>o,Oe=ft.trustedTypes,Jt=Oe?Oe.createPolicy("lit-html",{createHTML:o=>o}):void 0,ni="$lit$",I=`lit$${Math.random().toFixed(9).slice(2)}$`,ri="?"+I,bo=`<${ri}>`,U=document,xe=()=>U.createComment(""),we=o=>o===null||typeof o!="object"&&typeof o!="function",bt=Array.isArray,_o=o=>bt(o)||typeof o?.[Symbol.iterator]=="function",dt=`[ 	
\f\r]`,ye=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Qt=/-->/g,ei=/>/g,q=RegExp(`>|${dt}(?:([^\\s"'>=/]+)(${dt}*=${dt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ti=/'/g,ii=/"/g,si=/^(?:script|style|textarea|title)$/i,_t=o=>(i,...e)=>({_$litType$:o,strings:i,values:e}),d=_t(1),x=_t(2),Sn=_t(3),j=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),oi=new WeakMap,V=U.createTreeWalker(U,129);function ai(o,i){if(!bt(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Jt!==void 0?Jt.createHTML(i):i}var vo=(o,i)=>{let e=o.length-1,t=[],n,r=i===2?"<svg>":i===3?"<math>":"",a=ye;for(let c=0;c<e;c++){let s=o[c],p,l,u=-1,f=0;for(;f<s.length&&(a.lastIndex=f,l=a.exec(s),l!==null);)f=a.lastIndex,a===ye?l[1]==="!--"?a=Qt:l[1]!==void 0?a=ei:l[2]!==void 0?(si.test(l[2])&&(n=RegExp("</"+l[2],"g")),a=q):l[3]!==void 0&&(a=q):a===q?l[0]===">"?(a=n??ye,u=-1):l[1]===void 0?u=-2:(u=a.lastIndex-l[2].length,p=l[1],a=l[3]===void 0?q:l[3]==='"'?ii:ti):a===ii||a===ti?a=q:a===Qt||a===ei?a=ye:(a=q,n=void 0);let h=a===q&&o[c+1].startsWith("/>")?" ":"";r+=a===ye?s+bo:u>=0?(t.push(p),s.slice(0,u)+ni+s.slice(u)+I+h):s+I+(u===-2?c:h)}return[ai(o,r+(o[e]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),t]},$e=class o{constructor({strings:i,_$litType$:e},t){let n;this.parts=[];let r=0,a=0,c=i.length-1,s=this.parts,[p,l]=vo(i,e);if(this.el=o.createElement(p,t),V.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(n=V.nextNode())!==null&&s.length<c;){if(n.nodeType===1){if(n.hasAttributes())for(let u of n.getAttributeNames())if(u.endsWith(ni)){let f=l[a++],h=n.getAttribute(u).split(I),g=/([.?@])?(.*)/.exec(f);s.push({type:1,index:r,name:g[2],strings:h,ctor:g[1]==="."?ut:g[1]==="?"?mt:g[1]==="@"?ht:J}),n.removeAttribute(u)}else u.startsWith(I)&&(s.push({type:6,index:r}),n.removeAttribute(u));if(si.test(n.tagName)){let u=n.textContent.split(I),f=u.length-1;if(f>0){n.textContent=Oe?Oe.emptyScript:"";for(let h=0;h<f;h++)n.append(u[h],xe()),V.nextNode(),s.push({type:2,index:++r});n.append(u[f],xe())}}}else if(n.nodeType===8)if(n.data===ri)s.push({type:2,index:r});else{let u=-1;for(;(u=n.data.indexOf(I,u+1))!==-1;)s.push({type:7,index:r}),u+=I.length-1}r++}}static createElement(i,e){let t=U.createElement("template");return t.innerHTML=i,t}};function G(o,i,e=o,t){if(i===j)return i;let n=t!==void 0?e._$Co?.[t]:e._$Cl,r=we(i)?void 0:i._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),r===void 0?n=void 0:(n=new r(o),n._$AT(o,e,t)),t!==void 0?(e._$Co??=[])[t]=n:e._$Cl=n),n!==void 0&&(i=G(o,n._$AS(o,i.values),n,t)),i}var pt=class{constructor(i,e){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:e},parts:t}=this._$AD,n=(i?.creationScope??U).importNode(e,!0);V.currentNode=n;let r=V.nextNode(),a=0,c=0,s=t[0];for(;s!==void 0;){if(a===s.index){let p;s.type===2?p=new ke(r,r.nextSibling,this,i):s.type===1?p=new s.ctor(r,s.name,s.strings,this,i):s.type===6&&(p=new gt(r,this,i)),this._$AV.push(p),s=t[++c]}a!==s?.index&&(r=V.nextNode(),a++)}return V.currentNode=U,n}p(i){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(i,t,e),e+=t.strings.length-2):t._$AI(i[e])),e++}},ke=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,e,t,n){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=i,this._$AB=e,this._$AM=t,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,e=this._$AM;return e!==void 0&&i?.nodeType===11&&(i=e.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,e=this){i=G(this,i,e),we(i)?i===m||i==null||i===""?(this._$AH!==m&&this._$AR(),this._$AH=m):i!==this._$AH&&i!==j&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):_o(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==m&&we(this._$AH)?this._$AA.nextSibling.data=i:this.T(U.createTextNode(i)),this._$AH=i}$(i){let{values:e,_$litType$:t}=i,n=typeof t=="number"?this._$AC(i):(t.el===void 0&&(t.el=$e.createElement(ai(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===n)this._$AH.p(e);else{let r=new pt(n,this),a=r.u(this.options);r.p(e),this.T(a),this._$AH=r}}_$AC(i){let e=oi.get(i.strings);return e===void 0&&oi.set(i.strings,e=new $e(i)),e}k(i){bt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,n=0;for(let r of i)n===e.length?e.push(t=new o(this.O(xe()),this.O(xe()),this,this.options)):t=e[n],t._$AI(r),n++;n<e.length&&(this._$AR(t&&t._$AB.nextSibling,n),e.length=n)}_$AR(i=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);i!==this._$AB;){let t=Gt(i).nextSibling;Gt(i).remove(),i=t}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},J=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,e,t,n,r){this.type=1,this._$AH=m,this._$AN=void 0,this.element=i,this.name=e,this._$AM=n,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=m}_$AI(i,e=this,t,n){let r=this.strings,a=!1;if(r===void 0)i=G(this,i,e,0),a=!we(i)||i!==this._$AH&&i!==j,a&&(this._$AH=i);else{let c=i,s,p;for(i=r[0],s=0;s<r.length-1;s++)p=G(this,c[t+s],e,s),p===j&&(p=this._$AH[s]),a||=!we(p)||p!==this._$AH[s],p===m?i=m:i!==m&&(i+=(p??"")+r[s+1]),this._$AH[s]=p}a&&!n&&this.j(i)}j(i){i===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},ut=class extends J{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===m?void 0:i}},mt=class extends J{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==m)}},ht=class extends J{constructor(i,e,t,n,r){super(i,e,t,n,r),this.type=5}_$AI(i,e=this){if((i=G(this,i,e,0)??m)===j)return;let t=this._$AH,n=i===m&&t!==m||i.capture!==t.capture||i.once!==t.once||i.passive!==t.passive,r=i!==m&&(t===m||n);n&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},gt=class{constructor(i,e,t){this.element=i,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(i){G(this,i)}};var yo=ft.litHtmlPolyfillSupport;yo?.($e,ke),(ft.litHtmlVersions??=[]).push("3.3.3");var ci=(o,i,e)=>{let t=e?.renderBefore??i,n=t._$litPart$;if(n===void 0){let r=e?.renderBefore??null;t._$litPart$=n=new ke(i.insertBefore(xe(),r),r,void 0,e??{})}return n._$AI(o),n};var vt=globalThis,z=class extends N{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=ci(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}};z._$litElement$=!0,z.finalized=!0,vt.litElementHydrateSupport?.({LitElement:z});var xo=vt.litElementPolyfillSupport;xo?.({LitElement:z});(vt.litElementVersions??=[]).push("4.2.2");var li=S`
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
`,Ie=S`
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
`;var yt={"mode.all":"Whole home","mode.rooms":"Rooms","mode.zone":"Zone","mode.spot":"Spot","mode.goto":"Go to","hint.all":"Cleans every room with the current settings","hint.rooms":"Tap the rooms to clean, in order","hint.zone":"Drag on the map to draw a zone","hint.zone_edit":"Drag a zone to move it, its corner to resize it","hint.spot":"Tap the spot to clean","hint.goto":"Tap where the robot should go","action.start":"Start","action.pause":"Pause","action.resume":"Resume","action.stop":"Stop","action.dock":"Dock","action.locate":"Locate","action.clean_rooms":"Clean {n} rooms","action.clean_room":"Clean 1 room","action.clean_zones":"Clean {n} zones","action.clean_zone":"Clean 1 zone","action.clean_spot":"Clean spot","action.go_here":"Go here","action.clear":"Clear","action.passes":"Passes","action.stain_cleaning":"Stain cleaning","map.zoom_in":"Zoom in","map.zoom_out":"Zoom out","map.fit":"Fit map","map.loading":"Loading map","map.unavailable":"Map not available","map.static_hint":"Enable the Current map data camera for the interactive map","map.delete_zone":"Delete zone","map.edit_zone":"Resize zone (arrow keys, Shift + arrows to move)","map.max_zones":"Up to {n} zones","status.battery":"Battery","status.progress":"Progress","status.area":"Area","status.time":"Time","status.room":"Room","status.drying":"Drying","status.last_run":"Last cleaning","status.offline":"The robot is offline","sheet.cleaning":"Cleaning","sheet.rooms":"Rooms","sheet.station":"Station","sheet.maintenance":"Maintenance","sheet.settings":"Settings","sheet.history":"History","sheet.remote":"Remote control","remote.hint":"Hold an arrow to move the robot, let go to stop it.","remote.forward":"Forward","remote.back":"Back","remote.left":"Turn left","remote.right":"Turn right","remote.stop":"Stop","remote.fast":"Fast","sheet.close":"Close","group.mode":"Mode","group.suction":"Vacuuming","group.mopping":"Mopping","group.route":"Route","group.carpets":"Carpets","group.station_status":"Status","group.station_actions":"Actions","group.mop_washing":"Mop washing","group.drying":"Drying","group.emptying":"Emptying and water","group.obstacles":"Obstacles and AI","group.charging":"Charging","group.dnd":"Do not disturb","group.voice":"Voice and lights","group.map":"Map","group.system":"System","group.other":"Other","group.diagnostics":"Diagnostics","group.consumables":"Consumables","group.totals":"Totals","group.order":"Cleaning order","group.room_settings":"Room settings","group.shortcuts":"Shortcuts","group.schedule":"Schedule","group.runs":"Recent cleanings","group.cruising_runs":"Recent patrols","group.map_recovery":"Map backups","group.obstacle_photos":"Obstacles","consumable.main_brush":"Main brush","consumable.side_brush":"Side brush","consumable.filter":"Filter","consumable.mop_pad":"Mop pad","consumable.sensor_dirty":"Sensors","consumable.wheel_dirty":"Wheel","consumable.water_outlet_filter_dirty":"Water outlet filter","consumable.onboard_dirty_water_tank":"Onboard dirty water tank","consumable.reset":"Reset","consumable.reset_name":"Reset {name}","consumable.confirm":"Reset {name}?","consumable.left":"{h} left","maint.all_good":"Everything in order","maint.replace_one":"Replace soon: {name}","maint.due_many":"{n} parts to replace soon","maint.next":"Next: {name}","maint.hours":"{n} h","maint.days":"about {n} days","rooms.customize":"Per-room settings","rooms.customize_off":"Turn on per-room settings to change mode, suction and water for each room.","rooms.hidden":"Hidden","rooms.order":"Order","rooms.move_up":"Move earlier","rooms.move_down":"Move later","rooms.none":"No rooms on this map","history.empty":"No cleanings yet","history.completed":"Completed","history.interrupted":"Interrupted","history.show_map":"Show map","history.hide_map":"Hide map","common.cancel":"Cancel","common.confirm":"Confirm","common.on":"On","common.off":"Off","common.none":"None","common.read_only":"Read only","common.more_info":"More information","error.no_device":"Pick your robot in the card editor","error.not_found":"No Dreame robot found for this device","error.service":"Action failed: {msg}","editor.device_id":"Robot","editor.name":"Name","editor.icon":"Icon","editor.color":"Color","editor.modes":"Cleaning modes","editor.default_mode":"Default mode","editor.rotate":"Extra map rotation","editor.map_height":"Map height (px, 0 = automatic)","editor.show_path":"Show cleaning path","editor.show_restrictions":"Show no-go zones and walls","editor.show_room_labels":"Show room names","editor.show_furniture":"Show furniture and carpets","editor.show_obstacles":"Show obstacles","editor.setting":"Setting","editor.station_actions":"Buttons","editor.station_actions_helper":"With none checked, the first four the robot has are shown.","group.about":"About","about.version":"Card version","about.firmware":"Robot firmware","about.debug":"Debug info for a bug report","about.download":"Download","about.copy":"Copy","about.copied":"Debug info copied","about.report":"Report a problem","about.debug_note":"The debug info lists the robot's entities, states and settings, without tokens, IP and MAC addresses, emails or serial numbers. It includes room names and their positions on the map: check it before attaching it to a report.","obstacle.unknown":"Obstacle","obstacle.confidence":"{n}% confidence","obstacle.ignored":"Ignored, the robot cleans over it","obstacle.ignore":"Ignore obstacle","obstacle.unignore":"Stop ignoring","map.restore":"Restore","map.restore_confirm":"Restore {name}?","map.temporary":"Temporary map active","map.save_temp":"Save map","map.discard_temp":"Discard","editor.hide":"Hidden sections","editor.map_options":"Map","editor.section.header":"Header","editor.section.alerts":"Alerts","editor.section.status":"Status chips","editor.section.map":"Map","editor.section.modes":"Mode selector","editor.section.shortcuts":"Shortcuts","editor.section.quick":"Quick settings","editor.section.actions":"Buttons","editor.section.menu":"Menu"},wo={"mode.all":"Tutta la casa","mode.rooms":"Stanze","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Vai a","hint.all":"Pulisce tutte le stanze con le impostazioni attuali","hint.rooms":"Tocca le stanze da pulire, nell'ordine","hint.zone":"Trascina sulla mappa per disegnare una zona","hint.zone_edit":"Trascina una zona per spostarla, l'angolo per ridimensionarla","hint.spot":"Tocca il punto da pulire","hint.goto":"Tocca dove deve andare il robot","action.start":"Avvia","action.pause":"Pausa","action.resume":"Riprendi","action.stop":"Stop","action.dock":"Base","action.locate":"Localizza","action.clean_rooms":"Pulisci {n} stanze","action.clean_room":"Pulisci 1 stanza","action.clean_zones":"Pulisci {n} zone","action.clean_zone":"Pulisci 1 zona","action.clean_spot":"Pulisci qui","action.go_here":"Vai qui","action.clear":"Annulla selezione","action.passes":"Passaggi","action.stain_cleaning":"Pulizia macchie","map.zoom_in":"Ingrandisci","map.zoom_out":"Riduci","map.fit":"Adatta la mappa","map.loading":"Caricamento mappa","map.unavailable":"Mappa non disponibile","map.static_hint":"Attiva la camera Dati mappa attuale per la mappa interattiva","map.delete_zone":"Elimina zona","map.edit_zone":"Ridimensiona la zona (frecce, Maiusc + frecce per spostarla)","map.max_zones":"Al massimo {n} zone","status.battery":"Batteria","status.progress":"Avanzamento","status.area":"Area","status.time":"Tempo","status.room":"Stanza","status.drying":"Asciugatura","status.last_run":"Ultima pulizia","status.offline":"Il robot non \xE8 raggiungibile","sheet.cleaning":"Pulizia","sheet.rooms":"Stanze","sheet.station":"Stazione","sheet.maintenance":"Manutenzione","sheet.settings":"Impostazioni","sheet.history":"Cronologia","sheet.remote":"Telecomando","remote.hint":"Tieni premuta una freccia per muovere il robot, lasciala per fermarlo.","remote.forward":"Avanti","remote.back":"Indietro","remote.left":"Ruota a sinistra","remote.right":"Ruota a destra","remote.stop":"Ferma","remote.fast":"Veloce","sheet.close":"Chiudi","group.mode":"Modalit\xE0","group.suction":"Aspirazione","group.mopping":"Lavaggio pavimenti","group.route":"Percorso","group.carpets":"Tappeti","group.station_status":"Stato","group.station_actions":"Azioni","group.mop_washing":"Lavaggio del panno","group.drying":"Asciugatura","group.emptying":"Svuotamento e acqua","group.obstacles":"Ostacoli e AI","group.charging":"Ricarica","group.dnd":"Non disturbare","group.voice":"Voce e luci","group.map":"Mappa","group.system":"Sistema","group.other":"Altro","group.diagnostics":"Diagnostica","group.consumables":"Materiali di consumo","group.totals":"Totali","group.order":"Ordine di pulizia","group.room_settings":"Impostazioni della stanza","group.shortcuts":"Scorciatoie","group.schedule":"Programmazione","group.runs":"Pulizie recenti","group.cruising_runs":"Pattugliamenti recenti","group.map_recovery":"Backup della mappa","group.obstacle_photos":"Ostacoli","consumable.main_brush":"Spazzola principale","consumable.side_brush":"Spazzola laterale","consumable.filter":"Filtro","consumable.mop_pad":"Panno lavante","consumable.sensor_dirty":"Sensori","consumable.wheel_dirty":"Ruota","consumable.water_outlet_filter_dirty":"Filtro uscita acqua","consumable.onboard_dirty_water_tank":"Serbatoio acqua sporca a bordo","consumable.reset":"Azzera","consumable.reset_name":"Azzera {name}","consumable.confirm":"Azzerare {name}?","consumable.left":"{h} rimanenti","maint.all_good":"Tutto in ordine","maint.replace_one":"Da sostituire: {name}","maint.due_many":"{n} pezzi da sostituire presto","maint.next":"Il prossimo: {name}","maint.hours":"{n} h","maint.days":"circa {n} giorni","rooms.customize":"Impostazioni per stanza","rooms.customize_off":"Attiva le impostazioni per stanza per scegliere modalit\xE0, aspirazione e acqua di ogni stanza.","rooms.hidden":"Nascosta","rooms.order":"Ordine","rooms.move_up":"Sposta prima","rooms.move_down":"Sposta dopo","rooms.none":"Nessuna stanza in questa mappa","history.empty":"Ancora nessuna pulizia","history.completed":"Completata","history.interrupted":"Interrotta","history.show_map":"Mostra la mappa","history.hide_map":"Nascondi la mappa","common.cancel":"Annulla","common.confirm":"Conferma","common.on":"Acceso","common.off":"Spento","common.none":"Nessuno","common.read_only":"Sola lettura","common.more_info":"Altre informazioni","error.no_device":"Scegli il robot nell'editor della card","error.not_found":"Nessun robot Dreame trovato per questo dispositivo","error.service":"Azione non riuscita: {msg}","editor.device_id":"Robot","editor.name":"Nome","editor.icon":"Icona","editor.color":"Colore","editor.modes":"Modalit\xE0 di pulizia","editor.default_mode":"Modalit\xE0 iniziale","editor.rotate":"Rotazione aggiuntiva della mappa","editor.map_height":"Altezza della mappa (px, 0 = automatica)","editor.show_path":"Mostra il percorso di pulizia","editor.show_restrictions":"Mostra zone vietate e muri virtuali","editor.show_room_labels":"Mostra i nomi delle stanze","editor.show_furniture":"Mostra mobili e tappeti","editor.show_obstacles":"Mostra gli ostacoli","editor.setting":"Impostazione","editor.station_actions":"Pulsanti","editor.station_actions_helper":"Se non ne scegli nessuno, compaiono i primi quattro che il robot ha.","group.about":"Informazioni","about.version":"Versione della card","about.firmware":"Firmware del robot","about.debug":"Info di debug per una segnalazione","about.download":"Scarica","about.copy":"Copia","about.copied":"Info di debug copiate","about.report":"Segnala un problema","about.debug_note":"Le info di debug elencano entit\xE0, stati e impostazioni del robot, senza token, indirizzi IP e MAC, email o numeri di serie. Contengono i nomi delle stanze e la loro posizione sulla mappa: controllale prima di allegarle a una segnalazione.","obstacle.unknown":"Ostacolo","obstacle.confidence":"Affidabilit\xE0 {n}%","obstacle.ignored":"Ignorato, il robot ci passa sopra","obstacle.ignore":"Ignora ostacolo","obstacle.unignore":"Non ignorare pi\xF9","map.restore":"Ripristina","map.restore_confirm":"Ripristinare {name}?","map.temporary":"Mappa temporanea attiva","map.save_temp":"Salva mappa","map.discard_temp":"Scarta","editor.hide":"Sezioni nascoste","editor.map_options":"Mappa","editor.section.header":"Intestazione","editor.section.alerts":"Avvisi","editor.section.status":"Stato","editor.section.map":"Mappa","editor.section.modes":"Selettore modalit\xE0","editor.section.shortcuts":"Scorciatoie","editor.section.quick":"Impostazioni rapide","editor.section.actions":"Pulsanti","editor.section.menu":"Menu"},$o={"mode.all":"Ganzes Zuhause","mode.rooms":"R\xE4ume","mode.zone":"Zone","mode.spot":"Punkt","mode.goto":"Hinfahren","hint.all":"Reinigt alle R\xE4ume mit den aktuellen Einstellungen","hint.rooms":"Tippe die R\xE4ume in der gew\xFCnschten Reihenfolge an","hint.zone":"Ziehe auf der Karte, um eine Zone zu zeichnen","hint.zone_edit":"Ziehe eine Zone, um sie zu verschieben, oder ihre Ecke, um die Gr\xF6\xDFe zu \xE4ndern","hint.spot":"Tippe auf die Stelle, die gereinigt werden soll","hint.goto":"Tippe auf das Ziel des Roboters","action.start":"Starten","action.pause":"Pausieren","action.resume":"Fortsetzen","action.stop":"Stoppen","action.dock":"Zur Station","action.locate":"Orten","action.clean_rooms":"{n} R\xE4ume reinigen","action.clean_room":"1 Raum reinigen","action.clean_zones":"{n} Zonen reinigen","action.clean_zone":"1 Zone reinigen","action.clean_spot":"Stelle reinigen","action.go_here":"Hierhin fahren","action.clear":"Auswahl aufheben","action.passes":"Durchg\xE4nge","action.stain_cleaning":"Fleckenreinigung","map.zoom_in":"Vergr\xF6\xDFern","map.zoom_out":"Verkleinern","map.fit":"Karte einpassen","map.loading":"Karte wird geladen","map.unavailable":"Karte nicht verf\xFCgbar","map.static_hint":"Aktiviere die Kamera \u201EAktuelle Kartendaten\u201C f\xFCr die interaktive Karte","map.delete_zone":"Zone l\xF6schen","map.edit_zone":"Zonengr\xF6\xDFe \xE4ndern (Pfeiltasten, Umschalt + Pfeiltasten zum Verschieben)","map.max_zones":"H\xF6chstens {n} Zonen","status.battery":"Akku","status.progress":"Fortschritt","status.area":"Fl\xE4che","status.time":"Dauer","status.room":"Raum","status.drying":"Trocknung","status.last_run":"Letzte Reinigung","status.offline":"Der Roboter ist offline","sheet.cleaning":"Reinigung","sheet.rooms":"R\xE4ume","sheet.station":"Station","sheet.maintenance":"Wartung","sheet.settings":"Einstellungen","sheet.history":"Verlauf","sheet.remote":"Fernsteuerung","remote.hint":"Halte einen Pfeil gedr\xFCckt, um den Roboter zu bewegen, und lass ihn los, um ihn anzuhalten.","remote.forward":"Vorw\xE4rts","remote.back":"R\xFCckw\xE4rts","remote.left":"Nach links drehen","remote.right":"Nach rechts drehen","remote.stop":"Anhalten","remote.fast":"Schnell","sheet.close":"Schlie\xDFen","group.mode":"Modus","group.suction":"Saugen","group.mopping":"Wischen","group.route":"Route","group.carpets":"Teppiche","group.station_status":"Status","group.station_actions":"Aktionen","group.mop_washing":"Moppw\xE4sche","group.drying":"Trocknung","group.emptying":"Entleerung und Wasser","group.obstacles":"Hindernisse und KI","group.charging":"Laden","group.dnd":"Nicht st\xF6ren","group.voice":"Stimme und Licht","group.map":"Karte","group.system":"System","group.other":"Sonstiges","group.diagnostics":"Diagnose","group.consumables":"Verbrauchsteile","group.totals":"Gesamt","group.order":"Reinigungsreihenfolge","group.room_settings":"Raumeinstellungen","group.shortcuts":"Kurzbefehle","group.schedule":"Zeitplan","group.runs":"Letzte Reinigungen","group.cruising_runs":"Letzte Patrouillen","group.map_recovery":"Kartensicherungen","group.obstacle_photos":"Hindernisse","consumable.main_brush":"Hauptb\xFCrste","consumable.side_brush":"Seitenb\xFCrste","consumable.filter":"Filter","consumable.mop_pad":"Wischmopp","consumable.sensor_dirty":"Sensoren","consumable.wheel_dirty":"Rad","consumable.water_outlet_filter_dirty":"Wasserauslassfilter","consumable.onboard_dirty_water_tank":"Interner Schmutzwassertank","consumable.reset":"Zur\xFCcksetzen","consumable.reset_name":"{name} zur\xFCcksetzen","consumable.confirm":"{name} zur\xFCcksetzen?","consumable.left":"noch {h}","maint.all_good":"Alles in Ordnung","maint.replace_one":"Bald ersetzen: {name}","maint.due_many":"{n} Teile bald ersetzen","maint.next":"Als N\xE4chstes: {name}","maint.hours":"{n} h","maint.days":"etwa {n} Tage","rooms.customize":"Einstellungen pro Raum","rooms.customize_off":"Aktiviere die Einstellungen pro Raum, um Modus, Saugkraft und Wassermenge f\xFCr jeden Raum festzulegen.","rooms.hidden":"Ausgeblendet","rooms.order":"Reihenfolge","rooms.move_up":"Nach oben","rooms.move_down":"Nach unten","rooms.none":"Keine R\xE4ume auf dieser Karte","history.empty":"Noch keine Reinigungen","history.completed":"Abgeschlossen","history.interrupted":"Unterbrochen","history.show_map":"Karte anzeigen","history.hide_map":"Karte ausblenden","common.cancel":"Abbrechen","common.confirm":"Best\xE4tigen","common.on":"An","common.off":"Aus","common.none":"Keine","common.read_only":"Schreibgesch\xFCtzt","common.more_info":"Weitere Informationen","error.no_device":"W\xE4hle deinen Roboter im Karteneditor aus","error.not_found":"Kein Dreame-Roboter f\xFCr dieses Ger\xE4t gefunden","error.service":"Aktion fehlgeschlagen: {msg}","editor.device_id":"Roboter","editor.name":"Name","editor.icon":"Symbol","editor.color":"Farbe","editor.modes":"Reinigungsmodi","editor.default_mode":"Standardmodus","editor.rotate":"Zus\xE4tzliche Kartendrehung","editor.map_height":"Kartenh\xF6he (px, 0 = automatisch)","editor.show_path":"Reinigungsweg anzeigen","editor.show_restrictions":"Sperrzonen und virtuelle W\xE4nde anzeigen","editor.show_room_labels":"Raumnamen anzeigen","editor.show_furniture":"M\xF6bel und Teppiche anzeigen","editor.show_obstacles":"Hindernisse anzeigen","editor.setting":"Einstellung","editor.station_actions":"Schaltfl\xE4chen","editor.station_actions_helper":"Ohne Auswahl werden die ersten vier angezeigt, die der Roboter hat.","group.about":"Info","about.version":"Version der Karte","about.firmware":"Roboter-Firmware","about.debug":"Debug-Infos","about.download":"Herunterladen","about.copy":"Kopieren","about.copied":"Debug-Infos kopiert","about.report":"Problem melden","about.debug_note":"Die Debug-Infos listen Entit\xE4ten, Zust\xE4nde und Einstellungen des Roboters auf, ohne Tokens, IP- und MAC-Adressen, E-Mail-Adressen oder Seriennummern. Sie enthalten die Raumnamen und ihre Position auf der Karte: Pr\xFCfe sie, bevor du sie an einen Bericht anh\xE4ngst.","obstacle.unknown":"Hindernis","obstacle.confidence":"{n} % Sicherheit","obstacle.ignored":"Ignoriert, der Roboter f\xE4hrt dar\xFCber","obstacle.ignore":"Hindernis ignorieren","obstacle.unignore":"Nicht mehr ignorieren","map.restore":"Wiederherstellen","map.restore_confirm":"{name} wiederherstellen?","map.temporary":"Tempor\xE4re Karte aktiv","map.save_temp":"Karte speichern","map.discard_temp":"Verwerfen","editor.hide":"Ausgeblendete Bereiche","editor.map_options":"Karte","editor.section.header":"Kopfzeile","editor.section.alerts":"Warnungen","editor.section.status":"Statusanzeigen","editor.section.map":"Karte","editor.section.modes":"Modusauswahl","editor.section.shortcuts":"Kurzbefehle","editor.section.quick":"Schnelleinstellungen","editor.section.actions":"Schaltfl\xE4chen","editor.section.menu":"Men\xFC"},ko={"mode.all":"Toute la maison","mode.rooms":"Pi\xE8ces","mode.zone":"Zone","mode.spot":"Point","mode.goto":"Aller \xE0","hint.all":"Nettoie toutes les pi\xE8ces avec les r\xE9glages actuels","hint.rooms":"Touchez les pi\xE8ces \xE0 nettoyer, dans l'ordre","hint.zone":"Faites glisser sur la carte pour dessiner une zone","hint.zone_edit":"Faites glisser une zone pour la d\xE9placer, son coin pour la redimensionner","hint.spot":"Touchez le point \xE0 nettoyer","hint.goto":"Touchez l'endroit o\xF9 le robot doit aller","action.start":"D\xE9marrer","action.pause":"Pause","action.resume":"Reprendre","action.stop":"Arr\xEAter","action.dock":"Base","action.locate":"Localiser","action.clean_rooms":"Nettoyer {n} pi\xE8ces","action.clean_room":"Nettoyer 1 pi\xE8ce","action.clean_zones":"Nettoyer {n} zones","action.clean_zone":"Nettoyer 1 zone","action.clean_spot":"Nettoyer ici","action.go_here":"Aller ici","action.clear":"Effacer la s\xE9lection","action.passes":"Passages","action.stain_cleaning":"Nettoyage de taches","map.zoom_in":"Zoom avant","map.zoom_out":"Zoom arri\xE8re","map.fit":"Ajuster la carte","map.loading":"Chargement de la carte","map.unavailable":"Carte non disponible","map.static_hint":"Activez la cam\xE9ra \xAB\xA0Donn\xE9es de la carte actuelle\xA0\xBB pour la carte interactive","map.delete_zone":"Supprimer la zone","map.edit_zone":"Redimensionner la zone (fl\xE8ches, Maj + fl\xE8ches pour la d\xE9placer)","map.max_zones":"{n} zones au maximum","status.battery":"Batterie","status.progress":"Progression","status.area":"Surface","status.time":"Dur\xE9e","status.room":"Pi\xE8ce","status.drying":"S\xE9chage","status.last_run":"Dernier nettoyage","status.offline":"Le robot est hors ligne","sheet.cleaning":"Nettoyage","sheet.rooms":"Pi\xE8ces","sheet.station":"Station","sheet.maintenance":"Entretien","sheet.settings":"Param\xE8tres","sheet.history":"Historique","sheet.remote":"T\xE9l\xE9commande","remote.hint":"Maintenez une fl\xE8che pour d\xE9placer le robot, rel\xE2chez-la pour l'arr\xEAter.","remote.forward":"Avancer","remote.back":"Reculer","remote.left":"Tourner \xE0 gauche","remote.right":"Tourner \xE0 droite","remote.stop":"Arr\xEAter","remote.fast":"Rapide","sheet.close":"Fermer","group.mode":"Mode","group.suction":"Aspiration","group.mopping":"Lavage des sols","group.route":"Itin\xE9raire","group.carpets":"Tapis","group.station_status":"\xC9tat","group.station_actions":"Actions","group.mop_washing":"Lavage de la serpilli\xE8re","group.drying":"S\xE9chage","group.emptying":"Vidage et eau","group.obstacles":"Obstacles et IA","group.charging":"Recharge","group.dnd":"Ne pas d\xE9ranger","group.voice":"Voix et lumi\xE8res","group.map":"Carte","group.system":"Syst\xE8me","group.other":"Autres","group.diagnostics":"Diagnostic","group.consumables":"Consommables","group.totals":"Totaux","group.order":"Ordre de nettoyage","group.room_settings":"R\xE9glages de la pi\xE8ce","group.shortcuts":"Raccourcis","group.schedule":"Programmation","group.runs":"Nettoyages r\xE9cents","group.cruising_runs":"Patrouilles r\xE9centes","group.map_recovery":"Sauvegardes de la carte","group.obstacle_photos":"Obstacles","consumable.main_brush":"Brosse principale","consumable.side_brush":"Brosse lat\xE9rale","consumable.filter":"Filtre","consumable.mop_pad":"Serpilli\xE8re","consumable.sensor_dirty":"Capteurs","consumable.wheel_dirty":"Roue","consumable.water_outlet_filter_dirty":"Filtre de sortie d'eau","consumable.onboard_dirty_water_tank":"R\xE9servoir d'eau sale embarqu\xE9","consumable.reset":"R\xE9initialiser","consumable.reset_name":"R\xE9initialiser\xA0: {name}","consumable.confirm":"R\xE9initialiser\xA0: {name}\xA0?","consumable.left":"encore {h}","maint.all_good":"Tout est en ordre","maint.replace_one":"\xC0 remplacer bient\xF4t\xA0: {name}","maint.due_many":"{n} \xE9l\xE9ments \xE0 remplacer bient\xF4t","maint.next":"\xC0 suivre\xA0: {name}","maint.hours":"{n} h","maint.days":"environ {n} jours","rooms.customize":"R\xE9glages par pi\xE8ce","rooms.customize_off":"Activez les r\xE9glages par pi\xE8ce pour choisir le mode, l'aspiration et l'eau de chaque pi\xE8ce.","rooms.hidden":"Masqu\xE9e","rooms.order":"Ordre","rooms.move_up":"Monter dans l'ordre","rooms.move_down":"Descendre dans l'ordre","rooms.none":"Aucune pi\xE8ce sur cette carte","history.empty":"Aucun nettoyage pour l'instant","history.completed":"Termin\xE9","history.interrupted":"Interrompu","history.show_map":"Afficher la carte","history.hide_map":"Masquer la carte","common.cancel":"Annuler","common.confirm":"Confirmer","common.on":"Activ\xE9","common.off":"D\xE9sactiv\xE9","common.none":"Aucun","common.read_only":"Lecture seule","common.more_info":"Plus d'informations","error.no_device":"Choisissez votre robot dans l'\xE9diteur de la carte","error.not_found":"Aucun robot Dreame trouv\xE9 pour cet appareil","error.service":"\xC9chec de l'action\xA0: {msg}","editor.device_id":"Robot","editor.name":"Nom","editor.icon":"Ic\xF4ne","editor.color":"Couleur","editor.modes":"Modes de nettoyage","editor.default_mode":"Mode par d\xE9faut","editor.rotate":"Rotation suppl\xE9mentaire de la carte","editor.map_height":"Hauteur de la carte (px, 0 = automatique)","editor.show_path":"Afficher le trajet de nettoyage","editor.show_restrictions":"Afficher les zones interdites et les murs virtuels","editor.show_room_labels":"Afficher le nom des pi\xE8ces","editor.show_furniture":"Afficher les meubles et les tapis","editor.show_obstacles":"Afficher les obstacles","editor.setting":"R\xE9glage","editor.station_actions":"Boutons","editor.station_actions_helper":"Sans s\xE9lection, les quatre premiers dont dispose le robot sont affich\xE9s.","group.about":"\xC0 propos","about.version":"Version de la carte","about.firmware":"Firmware du robot","about.debug":"Infos de d\xE9bogage","about.download":"T\xE9l\xE9charger","about.copy":"Copier","about.copied":"Infos de d\xE9bogage copi\xE9es","about.report":"Signaler un probl\xE8me","about.debug_note":"Les infos de d\xE9bogage listent les entit\xE9s, \xE9tats et r\xE9glages du robot, sans jetons, adresses IP et MAC, e-mails ni num\xE9ros de s\xE9rie. Elles contiennent le nom des pi\xE8ces et leur position sur la carte\xA0: v\xE9rifiez-les avant de les joindre \xE0 un rapport.","obstacle.unknown":"Obstacle","obstacle.confidence":"Fiabilit\xE9 {n}\xA0%","obstacle.ignored":"Ignor\xE9, le robot passe dessus","obstacle.ignore":"Ignorer cet obstacle","obstacle.unignore":"Ne plus ignorer","map.restore":"Restaurer","map.restore_confirm":"Restaurer {name}\xA0?","map.temporary":"Carte temporaire active","map.save_temp":"Enregistrer","map.discard_temp":"Supprimer","editor.hide":"Sections masqu\xE9es","editor.map_options":"Carte","editor.section.header":"En-t\xEAte","editor.section.alerts":"Alertes","editor.section.status":"Indicateurs d'\xE9tat","editor.section.map":"Carte","editor.section.modes":"S\xE9lecteur de mode","editor.section.shortcuts":"Raccourcis","editor.section.quick":"R\xE9glages rapides","editor.section.actions":"Boutons","editor.section.menu":"Menu"},zo={"mode.all":"Toda la casa","mode.rooms":"Habitaciones","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Ir a","hint.all":"Limpia todas las habitaciones con los ajustes actuales","hint.rooms":"Toca las habitaciones que quieres limpiar, en orden","hint.zone":"Arrastra en el mapa para dibujar una zona","hint.zone_edit":"Arrastra una zona para moverla, o su esquina para cambiar su tama\xF1o","hint.spot":"Toca el punto que quieres limpiar","hint.goto":"Toca a d\xF3nde debe ir el robot","action.start":"Iniciar","action.pause":"Pausar","action.resume":"Reanudar","action.stop":"Detener","action.dock":"Base","action.locate":"Localizar","action.clean_rooms":"Limpiar {n} cuartos","action.clean_room":"Limpiar 1 cuarto","action.clean_zones":"Limpiar {n} zonas","action.clean_zone":"Limpiar 1 zona","action.clean_spot":"Limpiar aqu\xED","action.go_here":"Ir aqu\xED","action.clear":"Borrar selecci\xF3n","action.passes":"Pasadas","action.stain_cleaning":"Limpieza de manchas","map.zoom_in":"Acercar","map.zoom_out":"Alejar","map.fit":"Ajustar el mapa","map.loading":"Cargando el mapa","map.unavailable":"Mapa no disponible","map.static_hint":"Activa la c\xE1mara \xABDatos del mapa actual\xBB para el mapa interactivo","map.delete_zone":"Eliminar zona","map.edit_zone":"Cambiar el tama\xF1o de la zona (flechas, May\xFAs + flechas para moverla)","map.max_zones":"Como m\xE1ximo {n} zonas","status.battery":"Bater\xEDa","status.progress":"Progreso","status.area":"\xC1rea","status.time":"Tiempo","status.room":"Habitaci\xF3n","status.drying":"Secado","status.last_run":"\xDAltima limpieza","status.offline":"El robot est\xE1 sin conexi\xF3n","sheet.cleaning":"Limpieza","sheet.rooms":"Habitaciones","sheet.station":"Estaci\xF3n","sheet.maintenance":"Mantenimiento","sheet.settings":"Ajustes","sheet.history":"Historial","sheet.remote":"Control remoto","remote.hint":"Mant\xE9n pulsada una flecha para mover el robot y su\xE9ltala para detenerlo.","remote.forward":"Adelante","remote.back":"Atr\xE1s","remote.left":"Girar a la izquierda","remote.right":"Girar a la derecha","remote.stop":"Detener","remote.fast":"R\xE1pido","sheet.close":"Cerrar","group.mode":"Modo","group.suction":"Aspiraci\xF3n","group.mopping":"Fregado","group.route":"Ruta","group.carpets":"Alfombras","group.station_status":"Estado","group.station_actions":"Acciones","group.mop_washing":"Lavado de la mopa","group.drying":"Secado","group.emptying":"Vaciado y agua","group.obstacles":"Obst\xE1culos e IA","group.charging":"Carga","group.dnd":"No molestar","group.voice":"Voz y luces","group.map":"Mapa","group.system":"Sistema","group.other":"Otros","group.diagnostics":"Diagn\xF3stico","group.consumables":"Consumibles","group.totals":"Totales","group.order":"Orden de limpieza","group.room_settings":"Ajustes de la habitaci\xF3n","group.shortcuts":"Atajos","group.schedule":"Programaci\xF3n","group.runs":"Limpiezas recientes","group.cruising_runs":"Patrullas recientes","group.map_recovery":"Copias de seguridad del mapa","group.obstacle_photos":"Obst\xE1culos","consumable.main_brush":"Cepillo principal","consumable.side_brush":"Cepillo lateral","consumable.filter":"Filtro","consumable.mop_pad":"Mopa","consumable.sensor_dirty":"Sensores","consumable.wheel_dirty":"Rueda","consumable.water_outlet_filter_dirty":"Filtro de salida de agua","consumable.onboard_dirty_water_tank":"Dep\xF3sito interno de agua sucia","consumable.reset":"Restablecer","consumable.reset_name":"Restablecer {name}","consumable.confirm":"\xBFRestablecer {name}?","consumable.left":"quedan {h}","maint.all_good":"Todo en orden","maint.replace_one":"Cambiar pronto: {name}","maint.due_many":"{n} piezas por cambiar pronto","maint.next":"Siguiente: {name}","maint.hours":"{n} h","maint.days":"unos {n} d\xEDas","rooms.customize":"Ajustes por habitaci\xF3n","rooms.customize_off":"Activa los ajustes por habitaci\xF3n para elegir el modo, la succi\xF3n y el agua de cada habitaci\xF3n.","rooms.hidden":"Oculta","rooms.order":"Orden","rooms.move_up":"Subir en el orden","rooms.move_down":"Bajar en el orden","rooms.none":"No hay habitaciones en este mapa","history.empty":"Todav\xEDa no hay limpiezas","history.completed":"Completada","history.interrupted":"Interrumpida","history.show_map":"Mostrar el mapa","history.hide_map":"Ocultar el mapa","common.cancel":"Cancelar","common.confirm":"Confirmar","common.on":"Activado","common.off":"Desactivado","common.none":"Ninguno","common.read_only":"Solo lectura","common.more_info":"M\xE1s informaci\xF3n","error.no_device":"Elige tu robot en el editor de la tarjeta","error.not_found":"No se encontr\xF3 ning\xFAn robot Dreame para este dispositivo","error.service":"La acci\xF3n ha fallado: {msg}","editor.device_id":"Robot","editor.name":"Nombre","editor.icon":"Icono","editor.color":"Color","editor.modes":"Modos de limpieza","editor.default_mode":"Modo predeterminado","editor.rotate":"Rotaci\xF3n adicional del mapa","editor.map_height":"Altura del mapa (px, 0 = autom\xE1tica)","editor.show_path":"Mostrar el recorrido de limpieza","editor.show_restrictions":"Mostrar zonas prohibidas y paredes virtuales","editor.show_room_labels":"Mostrar los nombres de las habitaciones","editor.show_furniture":"Mostrar muebles y alfombras","editor.show_obstacles":"Mostrar obst\xE1culos","editor.setting":"Ajuste","editor.station_actions":"Botones","editor.station_actions_helper":"Sin selecci\xF3n, se muestran los cuatro primeros que tiene el robot.","group.about":"Acerca de","about.version":"Versi\xF3n de la tarjeta","about.firmware":"Firmware del robot","about.debug":"Datos de depuraci\xF3n","about.download":"Descargar","about.copy":"Copiar","about.copied":"Informaci\xF3n de depuraci\xF3n copiada","about.report":"Informar de un problema","about.debug_note":"La informaci\xF3n de depuraci\xF3n incluye las entidades, los estados y los ajustes del robot, sin tokens, direcciones IP y MAC, correos electr\xF3nicos ni n\xFAmeros de serie. Incluye los nombres de las habitaciones y su posici\xF3n en el mapa: rev\xEDsala antes de adjuntarla a un informe.","obstacle.unknown":"Obst\xE1culo","obstacle.confidence":"Confianza del {n}%","obstacle.ignored":"Ignorado, el robot pasa por encima","obstacle.ignore":"Ignorar obst\xE1culo","obstacle.unignore":"Dejar de ignorar","map.restore":"Restaurar","map.restore_confirm":"\xBFRestaurar {name}?","map.temporary":"Mapa temporal activo","map.save_temp":"Guardar mapa","map.discard_temp":"Descartar","editor.hide":"Secciones ocultas","editor.map_options":"Mapa","editor.section.header":"Encabezado","editor.section.alerts":"Alertas","editor.section.status":"Indicadores de estado","editor.section.map":"Mapa","editor.section.modes":"Selector de modo","editor.section.shortcuts":"Atajos","editor.section.quick":"Ajustes r\xE1pidos","editor.section.actions":"Botones","editor.section.menu":"Men\xFA"},di={en:yt,it:wo,de:$o,fr:ko,es:zo};function pi(o){return o?.locale?.language||o?.language||"en"}function xt(o,i){return pi(o).split("-")[0]==="de"?i:i.toLowerCase()}function w(o,i,e){let t=pi(o),r=(di[t]||di[t.split("-")[0]]||yt)[i]??yt[i]??i;if(e)for(let[a,c]of Object.entries(e))r=r.replace(`{${a}}`,String(c));return r}var y="dreame_vacuum",So=/_room_(\d+)_/,Eo=new Set(["unavailable","unknown",""]),R=new Set(["cleaning","returning","paused"]);function Le(o){let i=o?.attributes.selected_map_id??o?.attributes.selected_map;return i==null||i===""?void 0:String(i)}function _(o){return!!o&&!Eo.has(o.state)}function Q(o){return o.charAt(0).toUpperCase()+o.slice(1).replace(/_/g," ")}function L(o){if(!_(o)||o.attributes.restored)return!1;let i=o.attributes.options;return!(Array.isArray(i)&&(i.length===0||i.length===1&&i[0]==="unavailable"))}function wt(o,i,e){let t=o.states[i],n=o.states[e],r=a=>a?(_(a)?2:0)+(a.attributes.restored?0:1):-1;return r(t)>r(n)}function De(o,i){return o.entities!==i.entities||o.devices!==i.devices||o.locale!==i.locale||o.language!==i.language||o.formatEntityState!==i.formatEntityState}function Mo(o,i){if(i.device_id)return i.device_id;if(i.entity)return o.entities?.[i.entity]?.device_id??void 0}function ee(o,i){let e=Mo(o,i),t=e?o.devices?.[e]:void 0,n={deviceId:e,deviceName:t?.name_by_user||t?.name||"",global:new Map,rooms:new Map,all:[]};if(!e)return i.entity&&(n.vacuum=i.entity),n;for(let r of Object.values(o.entities||{})){if(r.device_id!==e)continue;let a=r.entity_id;n.all.push(a);let c=a.split(".")[0],s=r.translation_key||(c==="vacuum"?"vacuum":void 0);if(c==="vacuum"){(!n.vacuum||wt(o,a,n.vacuum))&&(n.vacuum=a);continue}if(!s)continue;let p=`${c}.${s}`,l=c!=="camera"?So.exec(a):null;if(l){let u=Number(l[1]),f=n.rooms.get(u);f||n.rooms.set(u,f=new Map),(!f.has(p)||wt(o,a,f.get(p)))&&f.set(p,a)}else(!n.global.has(p)||wt(o,a,n.global.get(p)))&&n.global.set(p,a)}return!n.vacuum&&i.entity&&(n.vacuum=i.entity),n.all.sort(),n}function ui(o){return Object.values(o.entities||{}).find(e=>e.platform===y&&e.entity_id.startsWith("vacuum.")&&e.device_id)?.device_id??void 0}function mi(o){let i=/github\.com\/[^/]+\/dreame-vacuum(?:[/?#]|$)/i,t=Object.values(o.states).find(n=>n.entity_id.startsWith("update.")&&(String(n.attributes.entity_picture??"").includes(`/${y}/icon`)||i.test(String(n.attributes.release_url??""))))?.attributes.installed_version;return typeof t=="string"?t:void 0}function te(o,i,e){if(!o)return"";let t=String(o.attributes.friendly_name??o.entity_id),n=i.trim();return n&&t.startsWith(n)&&(t=t.slice(n.length).trim()),e&&t.endsWith(e)&&(t=t.slice(0,-e.length).trim()),t||(t=String(o.attributes.friendly_name??o.entity_id)),t.charAt(0).toUpperCase()+t.slice(1)}function ie(o,i,e){let t=(i.vacuum?o.states[i.vacuum]?.attributes:void 0)??{},n=t.rooms,r;return n&&typeof n=="object"&&!Array.isArray(n)?r=n[t.selected_map]??Object.values(n)[0]:Array.isArray(n)&&(r=n),!r?.length&&e&&(r=e),(r??[]).filter(a=>Number.isFinite(Number(a.id))).map(a=>{let c=Number(a.id),s=i.rooms.get(c)?.get("select.visibility");return{id:c,name:String(a.name??`#${c}`),icon:a.icon,hidden:s?o.states[s]?.state==="hidden":!1}})}function E(o,i,e){if(o.kind==="vector")return[(i+32768)/10,6554-(e+32768)/10];let[t,n,r,a,c,s]=o.affine;return[t*i+n*e+r,a*i+c*e+s]}function oe(o,i,e){if(o.kind==="vector")return[Math.round(i*10-32768),Math.round((6554-e)*10-32768)];let[t,n,r,a,c,s]=o.affine,p=t*c-n*a;if(!p)return[0,0];let l=i-r,u=e-s;return[Math.round((c*l-n*u)/p),Math.round((t*u-a*l)/p)]}function zt(o,i){return[[i[0],i[1]],[i[2],i[1]],[i[2],i[3]],[i[0],i[3]]].flatMap(([t,n])=>E(o,t,n))}function St(o,i,e){let t=oe(o,i[0],i[1]),n=oe(o,e[0],e[1]);return[Math.min(t[0],n[0]),Math.min(t[1],n[1]),Math.max(t[0],n[0]),Math.max(t[1],n[1])]}function Et(o,i,e=0){let t=(a,c)=>Math.abs(c-a)>=e?c:a+(c>=a?e:-e),n=t(o[0],i[0]),r=t(o[1],i[1]);return[Math.min(o[0],n),Math.min(o[1],r),Math.max(o[0],n),Math.max(o[1],r)]}function gi(o,i){for(let e=o.length-1;e>=0;e--){let t=o[e];if(i[0]>=t[0]&&i[0]<=t[2]&&i[1]>=t[1]&&i[1]<=t[3])return e}return-1}function Ao(o){if(!Array.isArray(o)||o.length<3)return;let[i,e,t]=o,n=[[i.vacuum.x,i.vacuum.y,1],[e.vacuum.x,e.vacuum.y,1],[t.vacuum.x,t.vacuum.y,1]],r=g=>g[0][0]*(g[1][1]*g[2][2]-g[1][2]*g[2][1])-g[0][1]*(g[1][0]*g[2][2]-g[1][2]*g[2][0])+g[0][2]*(g[1][0]*g[2][1]-g[1][1]*g[2][0]),a=r(n);if(!a)return;let c=g=>[0,1,2].map(b=>r(n.map((v,$)=>v.map((A,F)=>F===b?g[$]:A)))/a),[s,p,l]=c([i.map.x,e.map.x,t.map.x]),[u,f,h]=c([i.map.y,e.map.y,t.map.y]);return[s,p,l,u,f,h]}function Ro(o,i){let e=[137,80,78,71,13,10,26,10];for(let r=0;r<8;r++)if(o[r]!==e[r])throw new Error("Not a PNG image");let t=new DataView(o.buffer,o.byteOffset,o.byteLength),n=8;for(;n+8<=o.length;){let r=t.getUint32(n),a=String.fromCharCode(...o.subarray(n+4,n+8)),c=o.subarray(n+8,n+8+r);if(n+=12+r,a==="IEND")break;if(a!=="zTXt"&&a!=="tEXt")continue;let s=c.indexOf(0);if(!(s<0||String.fromCharCode(...c.subarray(0,s))!==i))return a==="zTXt"?{data:c.subarray(s+2),compressed:!0}:{data:c.subarray(s+1),compressed:!1}}}async function To(o){let i=new Blob([o]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(i).arrayBuffer())}async function fi(o){let i=Ro(o,"ValetudoMap");if(!i)throw new Error("No ValetudoMap data in the image");let e=i.compressed?await To(i.data):i.data;return Po(JSON.parse(new TextDecoder().decode(e)))}function Co(o){let i=[],e=o.compressedPixels;if(Array.isArray(e)&&e.length){for(let r=0;r+2<e.length;r+=3)e[r+2]>0&&i.push([e[r],e[r+1],e[r+2]]);return i}let t=o.pixels;if(!Array.isArray(t))return i;let n=[];for(let r=0;r+1<t.length;r+=2)n.push([t[r],t[r+1]]);n.sort((r,a)=>r[1]-a[1]||r[0]-a[0]);for(let[r,a]of n){let c=i[i.length-1];c&&c[1]===a&&c[0]+c[2]===r?c[2]++:c&&c[1]===a&&r<c[0]+c[2]||i.push([r,a,1])}return i}function $t(o){let i=[...o].sort((n,r)=>n[1]-r[1]||n[0]-r[0]),e=new Map,t=[];for(let[n,r,a]of i){let c=`${n}:${a}`,s=e.get(c);if(s&&s.y+s.h===r)s.h++;else{let p={x:n,y:r,n:a,h:1};e.set(c,p),t.push(p)}}return t.map(n=>`M${n.x} ${n.y}h${n.n}v${n.h}h${-n.n}z`).join("")}function Po(o){if(!o||!Array.isArray(o.layers))throw new Error("Invalid map data");let i=Number(o.pixelSize)||5,e={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},t=(h,g)=>{e.minX=Math.min(e.minX,h),e.minY=Math.min(e.minY,g),e.maxX=Math.max(e.maxX,h),e.maxY=Math.max(e.maxY,g)},n="",r="",a=[];for(let h of o.layers){let g=Co(h);if(g.length){for(let[b,v,$]of g)t(b*i,v*i),t((b+$)*i,(v+1)*i);if(h.type==="floor")n+=$t(g);else if(h.type==="wall")r+=$t(g);else if(h.type==="segment"){let b=Number(h.metaData?.segmentId);if(!Number.isFinite(b))continue;let v=new Map,$=0,A=0,F=0,rt=1/0,Re=1/0,st=-1/0,Te=-1/0;for(let[X,P,O]of g){let be=v.get(P);be||v.set(P,be=[]),be.push([X,O]),$+=(X+O/2)*O,A+=(P+.5)*O,F+=O,rt=Math.min(rt,X),Re=Math.min(Re,P),st=Math.max(st,X+O),Te=Math.max(Te,P+1)}let Ce=[$/F*i,A/F*i];if(!_i(v,Ce[0]/i,Ce[1]/i)){let X=Math.round((Re+Te)/2),P=Ho(v,X);if(P){let[O,be]=P.runs.reduce((Ut,jt)=>jt[1]>Ut[1]?jt:Ut);Ce=[(O+be/2)*i,(P.y+.5)*i]}}a.push({id:b,name:h.metaData?.name??void 0,d:$t(g),rows:v,mid:Ce,size:[(st-rt)*i,(Te-Re)*i]})}}}let c=h=>h&&h.points?.length>=2?{x:h.points[0],y:h.points[1],angle:Number(h.metaData?.angle)||0}:void 0,s=Array.isArray(o.entities)?o.entities:[],p=c(s.find(h=>h.type==="robot_position")),l=c(s.find(h=>h.type==="charger_location"));p&&t(p.x,p.y),l&&t(l.x,l.y);let u=(h,g=0)=>s.filter(b=>b.type===h&&Array.isArray(b.points)&&b.points.length>=g).map(b=>b.points),f=u("path").map(No).filter(h=>h.length>=4);return Number.isFinite(e.minX)||Object.assign(e,{minX:0,minY:0,maxX:100,maxY:100}),a.sort((h,g)=>h.id-g.id),{kind:"vector",pixelSize:i,rotation:Oo(360-(Number(o.metaData?.rotation)||0)),floor:n,walls:r,segments:a,robot:p,charger:l,paths:f,noGo:u("no_go_area",6),noMop:u("no_mop_area",6),virtualWalls:u("virtual_wall",4),activeZones:u("active_zone",6),bounds:e}}function No(o){let i=[];for(let e=0;e+1<o.length;e+=2){let t=o[e],n=o[e+1];!Number.isFinite(t)||!Number.isFinite(n)||i.length>=2&&i[i.length-2]===t&&i[i.length-1]===n||i.push(t,n)}return i}function bi(o){let i="";for(let e of o){let t=e.length&-2;if(!(t<4)){i+=`M${e[0]} ${e[1]}L`;for(let n=2;n<t;n+=2)i+=(n>2?" ":"")+`${e[n]} ${e[n+1]}`}}return i}function Ho(o,i){let e;for(let[t,n]of o)(!e||Math.abs(t-i)<Math.abs(e.y-i))&&(e={y:t,runs:n});return e}function _i(o,i,e){return!!o.get(Math.floor(e))?.some(([n,r])=>i>=n&&i<n+r)}function vi(o,i,e){if(o.kind==="vector"){let a=i/o.pixelSize,c=e/o.pixelSize;return o.segments.find(s=>_i(s.rows,a,c))?.id}let[t,n]=oe(o,i,e),r=o.rooms.filter(a=>t>=a.box[0]&&t<=a.box[2]&&n>=a.box[1]&&n<=a.box[3]);return r.sort((a,c)=>(a.box[2]-a.box[0])*(a.box[3]-a.box[1])-(c.box[2]-c.box[0])*(c.box[3]-c.box[1])),r[0]?.id}function Oo(o){return(Math.round((Number(o)||0)/90)*90%360+360)%360}function yi(o,i,e,t){let n=Ao(o.calibration_points);if(!n)return;let r={kind:"image",url:i,width:e,height:t,rotation:0,affine:n,rooms:[],bounds:{minX:0,minY:0,maxX:e,maxY:t}},a=o.rooms&&typeof o.rooms=="object"?Object.values(o.rooms):[];for(let s of a){let p=Number(s.room_id??s.id);if(!Number.isFinite(p)||![s.x0,s.y0,s.x1,s.y1].every(Number.isFinite))continue;let l=[Math.min(s.x0,s.x1),Math.min(s.y0,s.y1),Math.max(s.x0,s.x1),Math.max(s.y0,s.y1)],u=Number.isFinite(s.x)?s.x:(l[0]+l[2])/2,f=Number.isFinite(s.y)?s.y:(l[1]+l[3])/2;r.rooms.push({id:p,box:l,mid:E(r,u,f)})}let c=o.vacuum_position;if(c&&Number.isFinite(c.x)){let[s,p]=E(r,c.x,c.y);r.robot={x:s,y:p,angle:0}}return r}var k=o=>typeof o=="number"&&Number.isFinite(o)?o:Number(o);function xi(o,i,e,t,n){let r=n*Math.PI/180,a=Math.cos(r),c=Math.sin(r);return[[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]].map(([s,p])=>[o+s*a-p*c,i+s*c+p*a])}function wi(o){return(Array.isArray(o?.furnitures)?o.furnitures:[]).map(e=>({x:k(e.x),y:k(e.y),w:k(e.width),h:k(e.height),angle:k(e.angle)||0,type:e.type?String(e.type):void 0})).filter(e=>[e.x,e.y,e.w,e.h].every(Number.isFinite)&&e.w>0&&e.h>0)}var Fe=50;function kt(o){return(Array.isArray(o)?o:[]).map(e=>[e.x0,e.y0,e.x1,e.y1,e.x2,e.y2,e.x3,e.y3].map(k)).filter(e=>e.every(Number.isFinite))}function hi(o){let i=o.filter((t,n)=>n%2===0),e=o.filter((t,n)=>n%2===1);return[Math.min(...i),Math.min(...e),Math.max(...i),Math.max(...e)]}function $i(o){let i=kt(o?.deleted_carpets).map(hi),e=kt(o?.detected_carpets).filter(t=>{let[n,r,a,c]=hi(t);return!i.some(s=>n>=s[0]-Fe&&r>=s[1]-Fe&&a<=s[2]+Fe&&c<=s[3]+Fe)});return[...kt(o?.carpets),...e]}var ze={passableThresholds:[],impassableThresholds:[],ramps:[],curtains:[]};function qe(o){let i=Array.isArray(o)?o:[],e=[];for(let t of i){if(!t||typeof t!="object")continue;if(Array.isArray(t)){let c=t.map(k);c.length>=8&&c.slice(0,8).every(Number.isFinite)?e.push({kind:"area",points:c.slice(0,8)}):c.length>=4&&c.slice(0,4).every(Number.isFinite)&&e.push({kind:"line",points:c.slice(0,4)});continue}let n=t,r=[n.x0,n.y0,n.x1,n.y1,n.x2,n.y2,n.x3,n.y3].map(k);if(r.every(Number.isFinite)){e.push({kind:"area",points:r});continue}let a=[n.x0,n.y0,n.x1,n.y1].map(k);a.every(Number.isFinite)&&e.push({kind:"line",points:a})}return e}function ki(o){return o?{passableThresholds:qe(o.passable_thresholds),impassableThresholds:qe(o.impassable_thresholds),ramps:qe(o.ramps),curtains:qe(o.curtains)}:ze}function zi(o){let i=o?.obstacles&&typeof o.obstacles=="object"?Object.entries(o.obstacles):[],e=Object.entries(o?.obstacle_picture??{});return i.map(([t,n])=>({id:t,x:k(n.x),y:k(n.y),type:n.type?String(n.type):void 0,room:n.room?String(n.room):void 0,possibility:Number.isFinite(k(n.possibility))?k(n.possibility):void 0,ignored:/ignored/i.test(String(n.ignore_status??""))&&!/not ignored/i.test(String(n.ignore_status??"")),picture:e.find(([r])=>r.split(":")[0].trim()===t)?.[1]})).filter(t=>Number.isFinite(t.x)&&Number.isFinite(t.y))}function Io(o,i){if(o.segments.length!==i.segments.length)return!1;for(let e=0;e<o.segments.length;e++)if(o.segments[e].id!==i.segments[e].id)return!1;return Math.abs(o.bounds.minX-i.bounds.minX)<100&&Math.abs(o.bounds.maxY-i.bounds.maxY)<100}var Ve=class{constructor(i,e=2500,t=15e3,n=5e3){this.onChange=i;this.minInterval=e;this.fetchTimeout=t;this.retryDelay=n;this.loading=!1;this.keepPath=!1;this.nextAllowed=0;this.disposed=!1}update(i,e,t=e,n=!1){if(this.disposed=!1,this.hass=i,this.keepPath=n,!e){this._cancelPending(),this.loadedKey=void 0,(this.map||this.error||this.loading)&&(this.map=void 0,this.error=void 0,this.loading=!1,this.onChange());return}let r=t||e;r===this.loadedKey||r===this.inflight||r===this.queued?.key||(this.queued={url:e,key:r},this.schedule())}dispose(){this.disposed=!0,this._cancelPending(),this.hass=void 0,this.loading=!1}reset(){this._cancelPending(),this.map=void 0,this.error=void 0,this.loadedKey=void 0,this.loading=!1,this.nextAllowed=0}_cancelPending(){this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0;let i=this.abort;this.abort=void 0,i?.abort(),this.inflight=void 0}schedule(){if(this.disposed||this.inflight!==void 0)return;this.timer!==void 0&&clearTimeout(this.timer);let i=Math.max(0,this.nextAllowed-Date.now());this.timer=setTimeout(()=>{this.timer=void 0,this.fetch()},i)}async fetch(){let i=this.queued,e=this.hass;if(this.disposed||!i||!e)return;this.queued=void 0,this.inflight=i.key,this.nextAllowed=Date.now()+this.minInterval,this.map||(this.loading=!0,this.onChange());let t=new AbortController;this.abort=t;let n=setTimeout(()=>t.abort(),this.fetchTimeout);try{let{url:r}=i,c=!/[?&]token=/.test(r)&&e.fetchWithAuth?await e.fetchWithAuth(r,{signal:t.signal,cache:"no-store"}):await fetch(e.hassUrl?e.hassUrl(r):r,{credentials:"same-origin",cache:"no-store",signal:t.signal});if(!c.ok)throw new Error(`HTTP ${c.status}`);let s=await fi(new Uint8Array(await c.arrayBuffer()));if(this.abort!==t)return;!s.paths.length&&this.keepPath&&this.map?.paths.length&&Io(this.map,s)&&(s.paths=this.map.paths),this.map=s,this.loadedKey=i.key,this.error=void 0}catch(r){if(this.abort!==t||this.disposed)return;this.error=r?.name==="AbortError"?"Request timed out":r?.message??String(r),this.nextAllowed=Date.now()+this.retryDelay}finally{clearTimeout(n),this.abort===t&&(this.abort=void 0,this.loading=!1,this.inflight=void 0,this.disposed||(this.onChange(),this.queued&&this.schedule()))}}};function K([o,i],e){switch((e%360+360)%360){case 90:return[-i,o];case 180:return[-o,-i];case 270:return[i,-o];default:return[o,i]}}function Ue(o,i){let e=[K([o.minX,o.minY],i),K([o.maxX,o.minY],i),K([o.maxX,o.maxY],i),K([o.minX,o.maxY],i)];return{minX:Math.min(...e.map(t=>t[0])),minY:Math.min(...e.map(t=>t[1])),maxX:Math.max(...e.map(t=>t[0])),maxY:Math.max(...e.map(t=>t[1]))}}function Si(o,i,e,t=.04){let n=Math.max(1,o.maxX-o.minX),r=Math.max(1,o.maxY-o.minY),a=(o.minX+o.maxX)/2,c=(o.minY+o.maxY)/2,s=i>0&&e>0?i/e:n/r,p=n*(1+t*2),l=r*(1+t*2);return p/l>s?l=p/s:p=l*s,{x:a-p/2,y:c-l/2,w:p,h:l}}var ne=(o,i)=>i>0?i/o.w:1;function Ei(o,i,e){let t=ne(o,i);return[(e[0]-o.x)*t,(e[1]-o.y)*t]}function Mt(o,i,e){let t=ne(o,i);return[e[0]/t+o.x,e[1]/t+o.y]}function Se(o,i,e,t,n,r){let a=Math.min(r,Math.max(n,o.w/e)),c=a/o.w,s=Mt(o,i,t);return{x:s[0]-(s[0]-o.x)*c,y:s[1]-(s[1]-o.y)*c,w:a,h:o.h*c}}function At(o,i,e,t){let n=ne(o,i);return{...o,x:o.x-e/n,y:o.y-t/n}}function Mi(o,i){let e=Math.min(i.maxX,Math.max(i.minX,o.x+o.w/2)),t=Math.min(i.maxY,Math.max(i.minY,o.y+o.h/2));return{...o,x:e-o.w/2,y:t-o.h/2}}function Ai(o,i,e){if(!(i>0&&e>0))return o;let t=o.w*(e/i),n=o.y+o.h/2;return{...o,y:n-t/2,h:t}}var Rt=["blue","green","amber","purple","cyan","deep-orange","pink","light-green","indigo","teal","lime","orange","light-blue","brown"],se=o=>`var(--${Rt[(Math.abs(o)-1+Rt.length)%Rt.length]}-color)`,Lo=8,Do=6,Fo=400,qo=24,je=5,Ri=200,Ti=100;function Vo(o,i,e){return!!o&&i-o.at<=Fo&&Math.hypot(e[0]-o.pos[0],e[1]-o.pos[1])<=qo}var Uo=o=>o.replace(/[^a-z0-9:_-]/gi,""),re=class extends z{constructor(){super();this._pointers=new Map;this._onDown=e=>{if(!this._view||!this.model||e.button>0||e.target.closest?.(".overlay-control"))return;e.currentTarget.setPointerCapture?.(e.pointerId);let t=this._local(e);if(this._pointers.set(e.pointerId,t),this._pointers.size===2){let[r,a]=[...this._pointers.values()];this._draft=void 0,this._edit=void 0,this._gesture={kind:"pinch",start:t,last:[(r[0]+a[0])/2,(r[1]+a[1])/2],dist:Math.hypot(r[0]-a[0],r[1]-a[1]),moved:!0};return}if(this.mode==="zone"){let r=this._toMm(t),a=gi(this.zones,r);if(a>=0){this._gesture={kind:"move",start:t,last:t,moved:!1,index:a,origin:this.zones[a],grab:r};return}}let n=this.mode==="zone"&&this.zones.length<je;this._gesture={kind:n?"draw":"tap",start:t,last:t,moved:!1}};this._onMove=e=>{let t=this._gesture;if(!t||!this._pointers.has(e.pointerId))return;let n=this._local(e);if(this._pointers.set(e.pointerId,n),t.kind==="pinch"&&this._pointers.size>=2){let[r,a]=[...this._pointers.values()],c=[(r[0]+a[0])/2,(r[1]+a[1])/2],s=Math.hypot(r[0]-a[0],r[1]-a[1]),p=At(this._view,this._size[0],c[0]-t.last[0],c[1]-t.last[1]);t.dist&&s>0&&(p=Se(p,this._size[0],s/t.dist,c,...this._limits())),this._setView(p),t.last=c,t.dist=s,e.preventDefault();return}if(!(!t.moved&&Math.hypot(n[0]-t.start[0],n[1]-t.start[1])<Do)){if(t.moved=!0,t.kind==="move"&&t.origin&&t.grab&&t.index!==void 0){let r=this._toMm(n),a=r[0]-t.grab[0],c=r[1]-t.grab[1],s=t.origin;this._edit={index:t.index,zone:[s[0]+a,s[1]+c,s[2]+a,s[3]+c]}}else if(t.kind==="resize"&&t.fixed&&t.index!==void 0)this._edit={index:t.index,zone:Et(t.fixed,this._toMm(n),Ri)};else if(t.kind==="draw")this._draft=[this._toContent(t.start),this._toContent(n)];else{if(t.kind==="tap"&&(t.kind="pan"),!this.zoomed&&e.pointerType==="touch")return;this._setView(At(this._view,this._size[0],n[0]-t.last[0],n[1]-t.last[1]))}t.last=n}};this._onUp=e=>{let t=this._gesture;if(this._pointers.delete(e.pointerId),!!t){if(t.kind==="pinch"){if(this._pointers.size===0)this._gesture=void 0;else{let[n]=[...this._pointers.values()];this._gesture={kind:"pan",start:n,last:n,moved:!0}}return}if(this._gesture=void 0,e.type==="pointercancel"){this._draft=void 0,this._edit=void 0;return}if(t.kind==="move"||t.kind==="resize"){let n=this._edit;this._edit=void 0,t.moved&&n&&this._emit("zones-change",{zones:this.zones.map((r,a)=>a===n.index?n.zone:r)});return}if(t.kind==="draw"&&t.moved&&this._draft){let[n,r]=this._draft;this._draft=void 0;let a=St(this.model,n,r);a[2]-a[0]>=200&&a[3]-a[1]>=200&&this._emit("zones-change",{zones:[...this.zones,a]});return}t.moved?this._lastTap=void 0:this._onTap(t.start,e.timeStamp)}};this._onWheel=e=>{if(!this._view||!(e.ctrlKey||e.metaKey))return;e.preventDefault();let t=Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0025));this._setView(Se(this._view,this._size[0],t,this._local(e),...this._limits()))};this.mode="all",this.rooms=[],this.selected=[],this.zones=[],this.extraRotation=0,this.insetBottom=0,this.showPath=!0,this.showRestrictions=!0,this.showLabels=!0,this.furniture=[],this.carpets=[],this.obstacles=[],this.features=ze,this.labels={zoomIn:"+",zoomOut:"-",fit:"Fit",deleteZone:"x",editZone:"Zone"},this._size=[0,0],this.addEventListener("pointermove",this._onMove),this.addEventListener("pointerup",this._onUp),this.addEventListener("pointercancel",this._onUp)}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(([e])=>{let{width:t,height:n}=e.contentRect;if(t===this._size[0]&&n===this._size[1])return;let r=this._size[0]>0&&this.zoomed;this._size=[t,n],r&&(this._view=Ai(this._view,t,n)),(!r||!this.zoomed)&&this._fit()}),this._ro.observe(this)}disconnectedCallback(){this._ro?.disconnect(),this._ro=void 0,this._pointers.clear(),this._gesture=void 0,this._draft=void 0,this._edit=void 0,super.disconnectedCallback()}get rotation(){return(((this.model?.rotation??0)+(this.extraRotation||0))%360+360)%360}get _world(){return this.model?Ue(this.model.bounds,this.rotation):void 0}get preferredAspect(){let e=this._world;return e?Math.min(1.8,Math.max(.8,(e.maxX-e.minX)/Math.max(1,e.maxY-e.minY))):1.25}willUpdate(e){e.has("insetBottom")&&e.get("insetBottom")!==void 0&&this._fit(),(e.has("model")||e.has("extraRotation"))&&(this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")!==this._fitted&&this._fit()}fit(){this._fit()}zoom(e){this._view&&this._setView(Se(this._view,this._size[0],e,[this._size[0]/2,this._size[1]/2],...this._limits()))}_fitView(){let e=this._world,[t,n]=this._size;if(!e||!(t>0))return;let r=Math.min(this.insetBottom||0,n*.4),a=Si(e,t,n-r);return{...a,h:n*(a.w/t)}}_fit(){let e=this._fitView();e&&(this._view=e,this._fitted=this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")}_limits(){let e=this._fitView()?.w??this._view?.w??1;return[e/Lo,e]}_setView(e){let t=this._world;this._view=t?Mi(e,t):e}get zoomed(){return!this._view||!this._world?!1:this._view.w<this._limits()[1]*.98}_local(e){let t=this.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]}_toContent(e){return K(Mt(this._view,this._size[0],e),-this.rotation)}_toScreen(e){return Ei(this._view,this._size[0],K(e,this.rotation))}get _shownZones(){if(this.mode!=="zone")return[];let e=this._edit;return e?this.zones.map((t,n)=>n===e.index?e.zone:t):this.zones}_toMm(e){let t=this._toContent(e);return oe(this.model,t[0],t[1])}_corners(e){let t=[[e[0],e[1]],[e[2],e[1]],[e[2],e[3]],[e[0],e[3]]];return{mm:t,screen:t.map(n=>this._toScreen(E(this.model,n[0],n[1])))}}_handleCorner(e){return e.reduce((t,n,r)=>n[0]+n[1]>e[t][0]+e[t][1]?r:t,0)}_onHandleDown(e,t){if(e.button>0)return;e.stopPropagation(),e.preventDefault(),e.currentTarget.setPointerCapture?.(e.pointerId);let{mm:n,screen:r}=this._corners(this.zones[t]),a=n[(this._handleCorner(r)+2)%4],c=this._local(e);this._pointers.set(e.pointerId,c),this._gesture={kind:"resize",start:c,last:c,moved:!1,index:t,fixed:a}}_onHandleKey(e,t){let r={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!r)return;e.preventDefault();let a=this.zones[t],{mm:c,screen:s}=this._corners(a),p=this._handleCorner(s),l=this._toMm(s[p]),u=this._toMm([s[p][0]+r[0]*20,s[p][1]+r[1]*20]),f=Math.hypot(u[0]-l[0],u[1]-l[1])||1,h=[Math.round((u[0]-l[0])/f*Ti),Math.round((u[1]-l[1])/f*Ti)],g=e.shiftKey?[a[0]+h[0],a[1]+h[1],a[2]+h[0],a[3]+h[1]]:Et(c[(p+2)%4],[c[p][0]+h[0],c[p][1]+h[1]],Ri);this._emit("zones-change",{zones:this.zones.map((b,v)=>v===t?g:b)})}_onTap(e,t){if(this.mode==="zone")return;let n=this._lastTap;if(!Vo(n,t,e)){this._lastTap={at:t,pos:e,picked:this._pick(e)};return}this._lastTap=void 0,n.picked&&this._emit("tap-undo",void 0),this._setView(Se(this._view,this._size[0],2,e,...this._limits()))}_pick(e){let t=this.model,n=this._toContent(e);if(this.mode==="spot"||this.mode==="goto")return this._emit("point-change",{point:oe(t,n[0],n[1])}),!0;let r=vi(t,n[0],n[1]);return r===void 0||this.rooms.find(a=>a.id===r)?.hidden?!1:(this._emit("room-tap",{id:r}),!0)}_emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}updated(){this.setAttribute("mode",this.mode),this.toggleAttribute("interactive",this.mode==="zone"||this.mode==="spot"||this.mode==="goto"||this.zoomed)}render(){let e=this.model,t=this._view;if(!e||!t)return d``;let n=this.rotation;return d`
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
    `}_vector(e){let t=e.pixelSize,n=new Set(this.selected),r=new Set(this.rooms.filter(c=>c.hidden).map(c=>c.id)),a=c=>c.join(" ");return x`
      <g transform="scale(${t})" shape-rendering="crispEdges">
        <path class="floor" d=${e.floor}></path>
        ${e.segments.map(c=>x`<path class="room ${n.has(c.id)?"selected":""} ${r.has(c.id)?"hidden-room":""}" style="--room-color:${se(c.id)}" d=${c.d}></path>`)}
        <path class="walls" d=${e.walls}></path>
      </g>
      ${this._extras(e)}
      ${this.showRestrictions?x`
          ${e.noGo.map(c=>x`<polygon class="nogo" vector-effect="non-scaling-stroke" points=${a(c)}></polygon>`)}
          ${e.noMop.map(c=>x`<polygon class="nomop" vector-effect="non-scaling-stroke" points=${a(c)}></polygon>`)}
          ${e.virtualWalls.map(c=>x`<line class="vwall" vector-effect="non-scaling-stroke" x1=${c[0]} y1=${c[1]} x2=${c[2]} y2=${c[3]}></line>`)}
          ${this._featureLayer(e,this.features.ramps,"ramp")}
          ${this._featureLayer(e,this.features.passableThresholds,"threshold-passable")}
          ${this._featureLayer(e,this.features.impassableThresholds,"threshold-impassable")}
          ${this._featureLayer(e,this.features.curtains,"curtain")}`:m}
      ${e.activeZones.map(c=>x`<polygon class="active-zone" vector-effect="non-scaling-stroke" points=${a(c)}></polygon>`)}
      ${this.showPath&&e.paths.length?this._path(e.paths):m}
      ${e.charger?this._charger(e.charger.x,e.charger.y,this._markerScale(15,9)):m}
      ${e.robot?this._robot(e.robot.x,e.robot.y,e.robot.angle,this._markerScale(17,10)):m}
    `}_path(e){let t=bi(e);return t?x`<path class="path" vector-effect="non-scaling-stroke" d=${t}></path>`:m}_featureLayer(e,t,n){return t.length?t.map(r=>{if(r.kind==="area"){let l=[];for(let u=0;u+1<r.points.length;u+=2)l.push(...E(e,r.points[u],r.points[u+1]));return x`<polygon class=${n} vector-effect="non-scaling-stroke" points=${l.join(" ")}></polygon>`}let[a,c]=E(e,r.points[0],r.points[1]),[s,p]=E(e,r.points[2],r.points[3]);return x`<line class=${n} vector-effect="non-scaling-stroke" x1=${a} y1=${c} x2=${s} y2=${p}></line>`}):m}_extras(e){let t=n=>{let r=[];for(let a=0;a+1<n.length;a+=2)r.push(...E(e,n[a],n[a+1]));return r.join(" ")};return x`
      ${this.carpets.map(n=>x`<polygon class="carpet" vector-effect="non-scaling-stroke" points=${t(n)}></polygon>`)}
      ${this.furniture.map(n=>x`<polygon class="furniture" vector-effect="non-scaling-stroke" points=${t(xi(n.x,n.y,n.w,n.h,n.angle).flat())}>${n.type?x`<title>${n.type}</title>`:m}</polygon>`)}`}_image(e){return x`<image href=${e.url} x="0" y="0" width=${e.width} height=${e.height}></image>`}_markerScale(e,t){let n=e*ne(this._view,this._size[0]);return n>=t?1:t/Math.max(n,.001)}_charger(e,t,n){return x`
      <g transform="translate(${e} ${t}) rotate(${-this.rotation}) scale(${n})">
        <circle class="charger-base" vector-effect="non-scaling-stroke" r="15"></circle>
        <path class="charger-bolt" transform="translate(-9 -9) scale(0.75)" d="M7,2V13H10V22L17,10H13L17,2H7Z"></path>
      </g>`}_robot(e,t,n,r){return x`
      <g transform="translate(${e} ${t}) rotate(${n}) scale(${r})">
        <circle class="robot-body" vector-effect="non-scaling-stroke" r="17"></circle>
        <circle class="robot-lidar" cx="0" cy="-8" r="5.5"></circle>
      </g>`}_overlays(e){let t=this._shownZones.map((r,a)=>x`<polygon class="zone ${this._edit?.index===a?"editing":""}" vector-effect="non-scaling-stroke" points=${zt(e,r).join(" ")}></polygon>`),n=x``;if(this._draft){let r=St(e,this._draft[0],this._draft[1]);n=x`<polygon class="zone draft" vector-effect="non-scaling-stroke" points=${zt(e,r).join(" ")}></polygon>`}return x`${t}${n}`}_labels(e){let t=this._view,n=ne(t,this._size[0]),r=new Map(this.selected.map((u,f)=>[u,f+1])),a=new Map;if(e.kind==="vector")for(let u of e.segments)a.set(u.id,{mid:u.mid,size:u.size});else for(let u of e.rooms)a.set(u.id,{mid:u.mid});let c=this.showLabels?this.rooms.map(u=>{let f=a.get(u.id);if(!f||u.hidden)return m;let[h,g]=this._toScreen(f.mid);if(h<-40||g<-20||h>this._size[0]+40||g>this._size[1]+20)return m;let b=r.get(u.id);if(e.kind==="image"&&!b)return m;let v=this.rotation%180?f.size?.[1]:f.size?.[0],A=(v?v*n:999)>70,F=u.icon&&/^mdi:[a-z0-9-]+$/.test(u.icon)?u.icon:"mdi:home-outline";return d`<div class="label ${A||b?"":"icon-only"}" style="left:${h}px;top:${g}px;--room-color:${se(u.id)}">
            ${b?d`<span class="order">${b}</span>`:d`<ha-icon icon=${Uo(F)}></ha-icon>`}
            ${A?d`<span class="name">${u.name}</span>`:m}
          </div>`}):[],s=this._shownZones.map((u,f)=>{let{screen:h}=this._corners(u),g=h.reduce((v,$)=>$[0]-$[1]>v[0]-v[1]?$:v),b=h[this._handleCorner(h)];return d`<button
          class="zone-delete overlay-control"
          style="left:${g[0]}px;top:${g[1]}px"
          aria-label=${this.labels.deleteZone}
          title=${this.labels.deleteZone}
          @pointerdown=${v=>v.stopPropagation()}
          @click=${()=>this._emit("zones-change",{zones:this.zones.filter((v,$)=>$!==f)})}
        ><ha-icon icon="mdi:close"></ha-icon></button>
        <button
          class="zone-handle overlay-control"
          style="left:${b[0]}px;top:${b[1]}px"
          aria-label=${this.labels.editZone}
          title=${this.labels.editZone}
          @pointerdown=${v=>this._onHandleDown(v,f)}
          @keydown=${v=>this._onHandleKey(v,f)}
        ><ha-icon icon="mdi:arrow-top-left-bottom-right"></ha-icon></button>`}),p=d``;if(this.point&&(this.mode==="spot"||this.mode==="goto")){let[u,f]=this._toScreen(E(e,this.point[0],this.point[1]));p=d`<ha-icon class="pin" style="left:${u}px;top:${f}px" icon=${this.mode==="goto"?"mdi:map-marker":"mdi:map-marker-radius"}></ha-icon>`}let l=this.mode==="all"||this.mode==="rooms"?this.obstacles.map(u=>{let[f,h]=this._toScreen(E(e,u.x,u.y));if(f<0||h<0||f>this._size[0]||h>this._size[1])return m;let g=[u.type,u.room].filter(Boolean).join(", ");return d`<button
            class="obstacle overlay-control ${u.ignored?"ignored":""}"
            style="left:${f}px;top:${h}px"
            aria-label=${g}
            title=${g}
            @pointerdown=${b=>b.stopPropagation()}
            @click=${b=>this._emit("obstacle-tap",{id:u.id,anchor:b.currentTarget,keyboard:b.detail===0})}
          ><ha-icon icon=${u.picture?"mdi:camera-outline":"mdi:alert-outline"}></ha-icon></button>`}):[];return d`<div class="labels">${l}${c}${p}${s}</div>`}};re.properties={model:{attribute:!1},mode:{attribute:!1},rooms:{attribute:!1},selected:{attribute:!1},zones:{attribute:!1},point:{attribute:!1},extraRotation:{attribute:!1},insetBottom:{attribute:!1},showPath:{attribute:!1},showRestrictions:{attribute:!1},showLabels:{attribute:!1},furniture:{attribute:!1},carpets:{attribute:!1},obstacles:{attribute:!1},features:{attribute:!1},labels:{attribute:!1},_view:{state:!0},_draft:{state:!0},_edit:{state:!0},_size:{state:!0}},re.styles=S`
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
    .walls {
      fill: var(--primary-text-color);
      opacity: 0.55;
    }
    .room {
      fill: var(--room-color);
      opacity: 0.4;
      transition: opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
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
      opacity: 0.6;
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
      .room {
        transition: none;
      }
    }
  `;var M=typeof HTMLElement<"u"&&"showPopover"in HTMLElement.prototype;function jo(o,i,e){let t=i.getBoundingClientRect(),n=8,r=4,a=Math.min(Math.max(t.width,e),window.innerWidth-n*2),c=Math.min(Math.max(n,t.right-a),window.innerWidth-a-n),s=window.innerHeight-t.bottom-r-n,p=t.top-r-n;o.style.left=`${Math.max(n,Math.min(c,t.left))}px`,o.style.width=`${a}px`,o.scrollHeight<=s||s>=p?(o.style.top=`${t.bottom+r}px`,o.style.bottom="auto",o.style.maxHeight=`${Math.max(120,s)}px`):(o.style.top="auto",o.style.bottom=`${window.innerHeight-t.top+r}px`,o.style.maxHeight=`${Math.max(120,p)}px`)}var B=class{constructor(i,e,t=260){this.host=i;this.cls=e;this.minWidth=t;this.closedAt=0;this.keyboard=!1;this.onToggle=i=>{i.newState==="closed"&&this.key&&this.closed()};this.onScroll=i=>{let e=this.el;e&&i.composedPath().includes(e)||this.close()};this.onResize=()=>this.close();this.onKey=i=>{this.keyboard=!0;let e=[...i.currentTarget.querySelectorAll('[role="option"]')],t=e.indexOf(this.host.renderRoot.activeElement),n=-1;i.key==="ArrowDown"?n=(t+1)%e.length:i.key==="ArrowUp"?n=(t-1+e.length)%e.length:i.key==="Home"?n=0:i.key==="End"?n=e.length-1:i.key==="Tab"&&this.close(),n>=0&&e.length&&(i.preventDefault(),e[n].focus())};i.addController(this)}get el(){return this.host.renderRoot?.querySelector(`.${this.cls}`)??null}open(i,e,t){if(this.key===i){this.close();return}this.key=i,this.anchor=e,this.keyboard=t,this.host.requestUpdate()}close(){let i=this.el;i?.matches(":popover-open")&&i.hidePopover(),this.key&&this.closed()}hostUpdated(){let i=this.el;if(!i||!M)return;if(!this.key){i.matches(":popover-open")&&i.hidePopover();return}if(!this.anchor?.isConnected){this.close();return}let e=i.matches(":popover-open"),t=this.shownKey!==this.key||this.shownAnchor!==this.anchor;if(e||(i.showPopover(),window.addEventListener("scroll",this.onScroll,!0),window.addEventListener("resize",this.onResize)),!e||t){jo(i,this.anchor,this.minWidth);let n=i.querySelector('[aria-selected="true"]')??i.querySelector('[role="option"]');n?.focus({preventScroll:!0}),n?.scrollIntoView({block:"nearest"}),this.shownKey=this.key,this.shownAnchor=this.anchor}}hostDisconnected(){this.close()}render(i,e,t){return M?d`<div class=${this.cls} popover="auto" role=${e} aria-label=${t} @toggle=${this.onToggle} @keydown=${this.onKey}>${i}</div>`:m}closed(){window.removeEventListener("scroll",this.onScroll,!0),window.removeEventListener("resize",this.onResize);let i=this.anchor,e=this.host.renderRoot,t=!!e.activeElement?.closest?.(`.${this.cls}`);this.key=void 0,this.anchor=void 0,this.shownKey=void 0,this.shownAnchor=void 0,this.closedAt=Date.now(),this.host.requestUpdate(),t&&this.keyboard&&i?.isConnected?i.focus({preventScroll:!0}):t&&e.activeElement.blur()}};function W(o){return i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),o())}}function ae(o,i,e){let t=()=>o.moreInfo(i.entity_id);return d`<div class="row-head" role="button" tabindex="0" @click=${t} @keydown=${W(t)} aria-label=${`${e}: ${o.t("common.more_info")}`}>
    <ha-state-icon class="row-icon" .hass=${o.hass} .stateObj=${i}></ha-state-icon>
    <span class="row-name">${e}</span>
  </div>`}function Z(o,i,e={}){let t=o.st(i);if(!i||!t)return m;let n=i.split(".")[0],r=e.label??o.label(i,e.roomName);switch(n){case"select":return L(t)?d`<div class="row">${ae(o,t,r)}${Tt(o,t,r)}</div>`:m;case"switch":return _(t)?d`<div class="row">${ae(o,t,r)}${Ko(o,t,r)}</div>`:m;case"number":return _(t)?d`<div class="row">${ae(o,t,r)}${Ct(o,t,r)}</div>`:m;case"button":return t.state!=="unavailable"?d`<div class="row">${ae(o,t,r)}${Bo(o,t,r,!!e.confirm)}</div>`:m;case"time":return _(t)?d`<div class="row">${ae(o,t,r)}${Wo(o,t,r)}</div>`:m;case"sensor":case"binary_sensor":return _(t)?d`<div class="row">${ae(o,t,r)}<span class="row-value">${o.fmt(t)}</span></div>`:m;default:return m}}function Ci(o,i,e=()=>({})){return i.map(t=>Z(o,o.eid(t),e(t)))}function Pi(o,i){return i.some(e=>{let t=o.st(o.eid(e));if(!t)return!1;let n=t.entity_id.split(".")[0];return n==="select"?L(t):n==="button"?t.state!=="unavailable":_(t)})}function Tt(o,i,e,t="pill"){let n=o.value(i.entity_id)??i.state,r=i.attributes.options??[];if(M){let a=o.menuFor===i.entity_id;return d`<button
      class="${t}"
      aria-haspopup="listbox"
      aria-expanded=${a?"true":"false"}
      aria-label=${`${e}: ${o.fmt(i,n)}`}
      @click=${c=>o.openMenu(i.entity_id,c.currentTarget,c.detail===0)}
    >
      <span class="pill-value">${o.fmt(i,n)}</span>
      <ha-icon class="pill-chevron" icon=${a?"mdi:menu-up":"mdi:menu-down"}></ha-icon>
    </button>`}return d`<label class="${t}">
    <span class="pill-value">${o.fmt(i,n)}</span>
    <ha-icon class="pill-chevron" icon="mdi:menu-down"></ha-icon>
    <select
      aria-label=${e}
      .value=${n}
      @change=${a=>o.setOption(i.entity_id,a.target.value)}
    >
      ${r.map(a=>d`<option value=${a} ?selected=${a===n}>${o.fmt(i,a)}</option>`)}
    </select>
  </label>`}function Ko(o,i,e){let t=(o.value(i.entity_id)??i.state)==="on";return d`<button
    class="toggle ${t?"on":""}"
    role="switch"
    aria-checked=${t?"true":"false"}
    aria-label=${e}
    @click=${()=>o.setSwitch(i.entity_id,!t)}
  ><span class="toggle-thumb"></span></button>`}function Ct(o,i,e){let t=Number(i.attributes.min??0),n=Number(i.attributes.max??100),r=Number.isFinite(t)?t:0,a=Number.isFinite(n)&&n>=r?n:r,c=Number(i.attributes.step??1),s=Number.isFinite(c)&&c>0?c:1,p=Number(o.value(i.entity_id)??i.state),l=Number.isFinite(p)?Math.min(a,Math.max(r,p)):r,u=i.attributes.unit_of_measurement?` ${i.attributes.unit_of_measurement}`:"",f=String(s).split(".")[1]?.length??0,h=Number.isFinite(l)?`${l.toFixed(f)}${u}`:i.state;if((a-r)/s>15)return d`<div class="slider">
      <input
        type="range"
        min=${r}
        max=${a}
        step=${s}
        .value=${String(l)}
        aria-label=${e}
        @input=${b=>o.stepNumber(i.entity_id,Number(b.target.value))}
      />
      <span class="slider-value">${h}</span>
    </div>`;let g=b=>o.stepNumber(i.entity_id,Math.min(a,Math.max(r,Math.round(b/s)*s)));return d`<div class="stepper" role="group" aria-label=${e}>
    <button aria-label="-" ?disabled=${l<=r} @click=${()=>g(l-s)}><ha-icon icon="mdi:minus"></ha-icon></button>
    <span class="stepper-value">${h}</span>
    <button aria-label="+" ?disabled=${l>=a} @click=${()=>g(l+s)}><ha-icon icon="mdi:plus"></ha-icon></button>
  </div>`}function Bo(o,i,e,t){return t&&o.confirming===i.entity_id?d`<div class="confirm">
      <button class="text-button" @click=${()=>o.confirm(void 0)}>${o.t("common.cancel")}</button>
      <button class="text-button strong" @click=${()=>{o.confirm(void 0),o.press(i.entity_id)}}>${o.t("common.confirm")}</button>
    </div>`:d`<button class="text-button" aria-label=${e} @click=${()=>t?o.confirm(i.entity_id):o.press(i.entity_id)}>
    <ha-icon icon="mdi:play"></ha-icon>
  </button>`}function Wo(o,i,e){let t=(o.value(i.entity_id)??i.state).slice(0,5);return d`<input
    class="time"
    type="time"
    aria-label=${e}
    .value=${t}
    step="60"
    @change=${n=>{let r=n.target;r.value?o.setTime(i.entity_id,`${r.value}:00`):r.value=t}}
  />`}var Ni={forward:o=>({rotation:0,velocity:o?300:150}),back:o=>({rotation:0,velocity:o?-200:-100}),left:o=>({rotation:o?90:45,velocity:0}),right:o=>({rotation:o?-90:-45,velocity:0})},Ke=class{constructor(i,e=400,t=()=>{}){this.send=i;this.intervalMs=e;this.onError=t;this.generation=0;this.active=!1;this.inFlight=!1}start(i){this.stop(!1);let e=++this.generation;this.active=!0;let t=()=>{!this.active||e!==this.generation||(this.dispatch(i(),e),this.timer=setTimeout(t,this.intervalMs))};t()}stop(i){if(!this.active)return;let e=++this.generation;this.active=!1,this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0,i&&this.dispatch({rotation:0,velocity:0},e)}dispatch(i,e){if(this.inFlight){this.queued={move:i,generation:e};return}this.inFlight=!0,this.send(i).catch(t=>{e===this.generation&&this.onError(t)}).finally(()=>{this.inFlight=!1;let t=this.queued;this.queued=void 0,t&&t.generation===this.generation&&this.dispatch(t.move,t.generation)})}};var Zo=/\b(?:\d{1,3}\.){3}\d{1,3}\b/g,Yo=/\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi,Xo=/[\w.+-]+@[\w-]+\.[\w.-]+/g,Go=/([?&](?:token|access_token|authSig)=)[^&"\s]+/g,Jo=/^(serial(_number)?|sn|mac(_address)?|token|access_token|did|uid|ip(_address)?|ssid|bssid|password|api_key|host|username|email|cloud_.*|account.*)$/i;function Ee(o){return typeof o=="string"?o.replace(Go,"$1REDACTED").replace(Xo,"x@x").replace(Zo,"x.x.x.x").replace(Yo,"xx:xx:xx:xx:xx:xx"):Array.isArray(o)?o.map(Ee):o&&typeof o=="object"?Object.fromEntries(Object.entries(o).map(([i,e])=>[i,Jo.test(i)?"REDACTED":Ee(e)])):o}function Hi(o,i,e,t,n,r){let a=e.deviceId?o.devices?.[e.deviceId]:void 0,c=[...e.vacuum&&!e.all.includes(e.vacuum)?[e.vacuum]:[],...e.all].map(p=>{let l=o.states[p],u=o.entities?.[p];return{entity_id:p,translation_key:u?.translation_key??null,entity_category:u?.entity_category??null,hidden:u?.hidden??!1,state:l?.state??null,attributes:l?Ee(l.attributes):null}}),s=n.model;return{generated_at:new Date().toISOString(),card:{version:t,config:Ee(i)},home_assistant:{version:o.config?.version,language:o.language,locale:o.locale,dark_mode:o.themes?.darkMode??null},client:{user_agent:navigator.userAgent,viewport:[window.innerWidth,window.innerHeight],device_pixel_ratio:window.devicePixelRatio,card_width:Math.round(r),popover_api:M},robot:{device_id:e.deviceId??null,manufacturer:a?.manufacturer??null,model:a?.model??null,vacuum:e.vacuum??null,integration:y,integration_version:mi(o)??null,services:Object.keys(o.services?.[y]??{}).sort(),entities_found:e.all.length,global_keys:[...e.global.keys()].sort(),rooms_with_entities:[...e.rooms.keys()].sort((p,l)=>p-l)},rooms:ie(o,e),map:{map_data_entity:n.mapData??null,map_data_state:n.mapData?o.states[n.mapData]?.state??null:null,map_camera_entity:n.mapCamera??null,loaded:n.loaded,loading:n.loading,error:n.error??null,uses_image_fallback:n.usesImage,model:s?{kind:s.kind,rotation:s.rotation,bounds:s.bounds,rooms:s.kind==="vector"?s.segments.map(p=>p.id):s.rooms.map(p=>p.id),robot:s.kind==="vector"?!!s.robot:null,charger:s.kind==="vector"?!!s.charger:null,paths:s.kind==="vector"?s.paths.length:null}:null},entities:c}}function Oi(o,i){let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),e.download=i,document.body.appendChild(e),e.click(),window.setTimeout(()=>{URL.revokeObjectURL(e.href),e.remove()},2e3)}function ce(o){let i=o.currentTarget;if(Math.abs(o.deltaY)<=Math.abs(o.deltaX)||i.scrollWidth<=i.clientWidth)return;let e=i.scrollWidth-i.clientWidth,t=Math.max(0,Math.min(e,i.scrollLeft+o.deltaY));t!==i.scrollLeft&&(o.preventDefault(),i.scrollLeft=t)}function Me(o){if(!(o instanceof HTMLElement))return;let i=o.scrollWidth-o.clientWidth;o.toggleAttribute("data-more-start",o.scrollLeft>1),o.toggleAttribute("data-more-end",o.scrollLeft<i-1)}var le=o=>Me(o.currentTarget),Be=new WeakMap;function de(o){if(o.pointerType!=="mouse"||o.button!==0)return;let i=o.currentTarget;i.scrollWidth<=i.clientWidth||Be.set(i,{pointerId:o.pointerId,startX:o.clientX,startLeft:i.scrollLeft,moved:!1})}function pe(o){let i=o.currentTarget,e=Be.get(i);if(!e||e.pointerId!==o.pointerId)return;let t=o.clientX-e.startX;if(!e.moved){if(Math.abs(t)<5)return;e.moved=!0,i.setPointerCapture(o.pointerId),i.setAttribute("data-dragging","")}o.preventDefault(),i.scrollLeft=e.startLeft-t}function T(o){let i=o.currentTarget,e=Be.get(i);if(!e||e.pointerId!==o.pointerId||(Be.delete(i),i.removeAttribute("data-dragging"),!e.moved))return;let t=n=>{n.stopPropagation(),n.preventDefault()};i.addEventListener("click",t,{capture:!0,once:!0}),window.setTimeout(()=>i.removeEventListener("click",t,{capture:!0}),0)}var We=new Set,Ii={overflow:"",scrollbarGutter:""};function Li(o){if(!We.size){let i=document.documentElement;Ii={overflow:i.style.overflow,scrollbarGutter:i.style.scrollbarGutter},window.innerWidth>i.clientWidth&&(i.style.scrollbarGutter="stable"),i.style.overflow="hidden"}We.add(o)}function Pt(o){We.delete(o)&&!We.size&&Object.assign(document.documentElement.style,Ii)}var Y=[{key:"main_brush",reset:"button.reset_main_brush"},{key:"side_brush",reset:"button.reset_side_brush"},{key:"filter",reset:"button.reset_filter"},{key:"mop_pad",reset:"button.reset_mop_pad"},{key:"sensor_dirty",reset:"button.reset_sensor"},{key:"wheel_dirty",reset:"button.reset_wheel"},{key:"water_outlet_filter_dirty",reset:"button.reset_water_outlet_filter"},{key:"onboard_dirty_water_tank",reset:"button.reset_onboard_dirty_water_tank"}];function Nt(o,i){return{name:o.t(`consumable.${i.key}`),left:o.st(o.eid(`sensor.${i.key}_left`))}}function Ze(o,i){let e=Y.find(n=>n.reset===`button.reset_${i}`);if(e)return Nt(o,e);let t=o.eid(`sensor.${i}_left`)??o.eid(`sensor.${i}_dirty_left`);return t?{name:o.label(t),left:o.st(t)}:{name:Q(i)}}function Ye(o){let i=new Set;return o.filter(e=>{let t=e.left?.entity_id??e.name;return i.has(t)?!1:(i.add(t),!0)})}function Xe(o,i){return _(i.left)?`${i.name} ${o.fmt(i.left)}`:i.name}var Ot=[{name:"cleaning",icon:"mdi:tune-variant"},{name:"rooms",icon:"mdi:floor-plan"},{name:"station",icon:"mdi:home-lightning-bolt-outline"},{name:"maintenance",icon:"mdi:wrench-outline"},{name:"settings",icon:"mdi:cog-outline"},{name:"history",icon:"mdi:history"}],It=["select.cleangenius","select.cleaning_mode","select.cleangenius_mode","select.suction_level","number.wetness_level","select.water_volume","select.mop_pad_humidity","select.mop_pressure","select.cleaning_route"],Vi=[["group.mode",["select.cleangenius","select.cleangenius_mode","select.cleaning_mode","switch.customized_cleaning"]],["group.suction",["select.suction_level","switch.max_suction_power","switch.large_particles_boost"]],["group.mopping",["number.wetness_level","select.water_volume","select.mop_pad_humidity","select.mop_pressure","switch.mopping_with_detergent","switch.mop_extend","select.mop_extend_frequency","switch.gap_cleaning_extension","switch.mopping_under_furnitures","switch.side_reach","switch.floor_direction_cleaning"]],["group.route",["select.cleaning_route","select.auto_recleaning","button.start_recleaning","select.low_lying_area_frequency","switch.dynamic_obstacle_cleaning"]],["group.carpets",["select.carpet_cleaning","switch.carpet_boost","switch.intensive_carpet_cleaning","switch.clean_carpets_first","switch.lift_chassis_on_carpet","switch.side_brush_carpet_rotate"]]],Ui=["sensor.self_wash_base_status","sensor.auto_empty_status","sensor.drainage_status","sensor.station_drainage_status","sensor.dust_bag_drying_status","sensor.dust_bag_drying_left","sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status","sensor.hot_water_status","sensor.mop_pad","sensor.dust_collection","sensor.low_water_warning"],ue=["button.self_clean","button.manual_drying","button.start_auto_empty","button.manual_dust_bag_drying","button.base_station_cleaning","button.empty_water_tank","button.water_tank_draining","button.base_station_self_repair"],ji=[["group.mop_washing",["switch.self_clean","select.self_clean_frequency","number.self_clean_area","number.self_clean_time","select.washing_mode","select.water_temperature","switch.smart_mop_washing","switch.mop_washing_with_detergent","switch.auto_add_detergent","select.auto_rewashing"]],["group.drying",["switch.auto_drying","select.drying_time","switch.silent_drying"]],["group.emptying",["select.auto_empty_mode","switch.dust_bag_drying","switch.auto_water_refilling"]]],Ki=[["group.obstacles",["switch.obstacle_avoidance","switch.ai_obstacle_detection","switch.ai_furniture_detection","switch.ai_pet_detection","switch.ai_fluid_detection","switch.fuzzy_obstacle_detection","switch.collision_avoidance","switch.stain_avoidance","select.stain_recognition","switch.active_light_enhanced_detection","switch.pet_focused_detection","switch.intelligent_recognition","switch.ai_obstacle_picture","switch.ai_obstacle_image_upload","switch.pet_picture","switch.obstacle_crossing","select.obstacle_crossing","switch.clearance_leg_obstacle_crossing","switch.active_suspension_crossing","select.auto_lds_coverage","switch.fill_light","switch.camera_light_brightness_auto","number.camera_light_brightness"]],["group.charging",["select.battery_charge_level","switch.power_saving","switch.resume_cleaning","switch.off_peak_charging","time.off_peak_charging_start","time.off_peak_charging_end"]],["group.dnd",["switch.dnd","time.dnd_start","time.dnd_end","switch.dnd_disable_auto_empty","switch.dnd_disable_resume_cleaning","switch.dnd_reduce_volume"]],["group.voice",["number.volume","switch.voice_assistant","switch.disable_voice_wake_up","select.voice_assistant_language","switch.streaming_voice_prompt","select.streaming_voice_prompt","switch.minimal_voice_prompts","switch.ring_light_always_on"]],["group.map",["select.selected_map","select.map_rotation","switch.multi_floor_map","sensor.relocation_status","sensor.mapping_time","button.start_fast_mapping","button.start_mapping","button.backup_saved_map","button.reload_shortcuts"]],["group.system",["switch.child_lock","switch.human_follow","switch.lds_state","sensor.task_type","sensor.stream_status","button.clear_warning"]]],Bi=["sensor.total_cleaned_area","sensor.total_cleaning_time","sensor.cleaning_count","sensor.first_cleaning_date","sensor.cleaning_history","sensor.cruising_history"],Di=["select.order","select.name","select.visibility","select.floor_material","select.floor_material_direction"],Qo=["select.cleaning_mode","select.suction_level","number.wetness_level","select.water_volume","select.mop_pad_humidity","select.mop_pressure","select.cleaning_times","select.cleaning_route"],en=["sensor.status","sensor.state","sensor.task_status","sensor.battery_level","sensor.charging_status","binary_sensor.charging_state","sensor.error","binary_sensor.problem","binary_sensor.maintenance","sensor.cleaned_area","sensor.cleaning_time","sensor.cleaning_progress","sensor.current_room","sensor.drying_progress","sensor.drying_left","sensor.firmware_version"];function tn(){let o=new Set([...It,...Ui,...ue,...Bi]);for(let[,i]of[...Vi,...ji,...Ki])i.forEach(e=>o.add(e));for(let i of Y)o.add(i.reset),o.add(`sensor.${i.key}_left`),o.add(`sensor.${i.key}_time_left`);return o}var on=tn();function Ae(o,i,e){return Pi(o,e)?d`<section class="group">
    <h3 class="group-title">${o.t(i)}</h3>
    <div class="group-rows">${Ci(o,e)}</div>
  </section>`:m}function nn(o){let i=Math.max(0,Math.min(100,o)),e=i<=10?"error":i<=25?"warning":"";return d`<div class="bar ${e}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${i}>
    <div class="bar-fill" style="width:${i}%"></div>
  </div>`}function Wi(o){let i=Object.values(o.vacuum?.attributes.shortcuts??{});return d`
    ${i.length?d`<section class="group">
          <h3 class="group-title">${o.t("group.shortcuts")}</h3>
          <div class="chips">
            ${i.map(e=>d`<button class="chip ${e.running?"active":""}" @click=${()=>o.startShortcut(e.id)}>
              <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${e.name}</span>
            </button>`)}
          </div>
        </section>`:m}
    ${Vi.map(([e,t])=>Ae(o,e,t))}
  `}function Zi(o){let i=o.value(o.eid("switch.customized_cleaning")??"")==="on",e=new Map(o.cleaningOrder.map((s,p)=>[s,p+1])),t=s=>{let p=e.get(s.id);if(p!==void 0)return p;let l=Number(o.value(o.roomEntity(s.id,"select.order")??"")??NaN);return Number.isFinite(l)&&l>0?l:NaN},n=[...o.rooms].sort((s,p)=>(t(s)||99)-(t(p)||99)||s.id-p.id);if(!n.length)return d`<p class="empty">${o.t("rooms.none")}</p>`;let r=n.filter(s=>!s.hidden),a=o.canReorderRooms&&r.length>=2,c=(s,p)=>{let l=r.map(h=>h.id),u=l.indexOf(s),f=u+p;u<0||f<0||f>=l.length||([l[u],l[f]]=[l[f],l[u]],o.setCleaningSequence(l))};return d`
    <div class="group-rows">${Z(o,o.eid("switch.customized_cleaning"))}</div>
    ${i?m:d`<p class="note">${o.t("rooms.customize_off")}</p>`}
    <div class="room-list">
      ${n.map(s=>{let p=i?[...Di,...Qo]:Di,l=`room-${s.id}`,u=o.expanded.has(l),f=t(s),h=r.findIndex(g=>g.id===s.id);return d`<div class="room-card ${u?"open":""}">
          <div class="room-head" role="button" tabindex="0" aria-expanded=${u?"true":"false"}
            @click=${()=>o.toggleExpanded(l)} @keydown=${W(()=>o.toggleExpanded(l))}>
            <span class="room-dot" style="--room-color:${se(s.id)}"><ha-icon icon=${s.icon||"mdi:home-outline"}></ha-icon></span>
            <span class="room-name">${s.name}${s.hidden?d` <span class="muted">(${o.t("rooms.hidden")})</span>`:m}</span>
            ${a&&!s.hidden?d`<div class="room-order-btns" @click=${g=>g.stopPropagation()} @keydown=${g=>g.stopPropagation()}>
                  <button class="order-move" ?disabled=${h<=0} aria-label=${o.t("rooms.move_up")} title=${o.t("rooms.move_up")}
                    @click=${()=>c(s.id,-1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
                  <button class="order-move" ?disabled=${h<0||h>=r.length-1} aria-label=${o.t("rooms.move_down")} title=${o.t("rooms.move_down")}
                    @click=${()=>c(s.id,1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
                </div>`:m}
            ${Number.isFinite(f)?d`<span class="order-badge" title=${o.t("rooms.order")}>${f}</span>`:m}
            <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
          </div>
          ${u?d`<div class="group-rows">${p.map(g=>Z(o,o.roomEntity(s.id,g),{roomName:s.name}))}</div>`:m}
        </div>`})}
    </div>
  `}function Yi(o){let i=o.st(o.eid("sensor.drying_progress")),e=o.st(o.eid("sensor.drying_left")),t=ue.map(n=>o.eid(n)).filter(n=>!!n&&o.st(n)?.state!=="unavailable");return d`
    ${_(i)&&Number(i.state)>0?d`<section class="group">
          <h3 class="group-title">${o.t("status.drying")}</h3>
          <div class="progress-row">
            ${nn(Number(i.state))}
            <span class="muted">${o.fmt(i)}${_(e)?d` · ${o.fmt(e)}`:m}</span>
          </div>
        </section>`:m}
    ${t.length?d`<section class="group">
          <h3 class="group-title">${o.t("group.station_actions")}</h3>
          <div class="action-grid">
            ${t.map(n=>{let r=o.st(n);return d`<button class="action-tile" @click=${()=>o.press(n)}>
                <ha-state-icon .hass=${o.hass} .stateObj=${r}></ha-state-icon>
                <span>${o.label(n)}</span>
              </button>`})}
          </div>
        </section>`:m}
    ${Ae(o,"group.station_status",Ui)}
    ${ji.map(([n,r])=>Ae(o,n,r))}
  `}var Ht=o=>o<=10?"error":o<=25?"warning":"ok";function Fi(o,i,e,t,n,r){let a=(i-e)/2,c=2*Math.PI*a,s=Math.max(0,Math.min(100,o));return d`<div class="ring ${t}" style="width:${i}px;height:${i}px" role="img" aria-label=${r}>
    <svg viewBox="0 0 ${i} ${i}" aria-hidden="true">
      <circle class="ring-track" cx=${i/2} cy=${i/2} r=${a} stroke-width=${e}></circle>
      <circle class="ring-value" cx=${i/2} cy=${i/2} r=${a} stroke-width=${e}
        stroke-dasharray="${c*s/100} ${c}" transform="rotate(-90 ${i/2} ${i/2})"></circle>
    </svg>
    <div class="ring-inner">${n}</div>
  </div>`}function rn(o,i){if(!_(i))return"";let e=Number(i.state),t=i.attributes.unit_of_measurement,n=t==="d"?e*24:t==="min"?e/60:t==="h"?e:NaN;if(!Number.isFinite(n))return o.t("consumable.left",{h:o.fmt(i)});let r=n<48?o.t("maint.hours",{n:Math.round(n)}):o.t("maint.days",{n:Math.round(n/24)});return o.t("consumable.left",{h:r})}function Xi(o){let i=Y.map(s=>{let p=o.st(o.eid(`sensor.${s.key}_left`));return{...s,left:p,time:o.st(o.eid(`sensor.${s.key}_time_left`)),resetId:o.eid(s.reset),pct:Number(p?.state)}}).filter(s=>_(s.left)&&Number.isFinite(s.pct)).sort((s,p)=>s.pct-p.pct),e=new Set(i.map(s=>s.left.entity_id)),t=Ye((o.st(o.eid("binary_sensor.maintenance"))?.attributes.items??[]).map(s=>Ze(o,s))).filter(s=>!s.left||!e.has(s.left.entity_id)),n=s=>o.t(`consumable.${s}`),r=s=>rn(o,s.time),a=i.filter(s=>s.pct<=25),c=i[0];return d`
    ${t.length?d`<div class="alert info"><ha-icon icon="mdi:wrench-clock"></ha-icon><div class="alert-text">${t.map(s=>d`<div>${Xe(o,s)}</div>`)}</div></div>`:m}
    ${c?d`<div class="mt-summary ${Ht(c.pct)}">
          ${Fi(c.pct,72,7,Ht(c.pct),d`<span class="mt-summary-pct">${Math.round(c.pct)}<small>%</small></span>`,`${n(c.key)} ${o.fmt(c.left)}`)}
          <div class="mt-summary-text">
            <span class="mt-summary-title">${a.length===0?o.t("maint.all_good"):a.length===1?o.t("maint.replace_one",{name:n(c.key)}):o.t("maint.due_many",{n:a.length})}</span>
            <span class="muted">${[a.length===1?"":o.t("maint.next",{name:n(c.key)}),o.fmt(c.left),r(c)].filter(Boolean).join(" \xB7 ")}</span>
          </div>
        </div>`:m}
    <section class="group">
      <h3 class="group-title">${o.t("group.consumables")}</h3>
      <div class="mt-grid">
        ${i.map(s=>{let p=n(s.key),l=Ht(s.pct),u=()=>o.moreInfo(s.left.entity_id);return d`<div class="mt-tile ${l}">
            <div class="mt-tile-head" role="button" tabindex="0" aria-label=${`${p}: ${o.t("common.more_info")}`} @click=${u} @keydown=${W(u)}>
              ${Fi(s.pct,48,4,l,d`<ha-state-icon .hass=${o.hass} .stateObj=${s.left}></ha-state-icon>`,o.fmt(s.left))}
              <div class="mt-tile-text">
                <span class="mt-name">${p}</span>
                <span class="mt-meta">
                  <span class="mt-pct">${o.fmt(s.left)}</span>
                  ${r(s)?d`<span class="mt-time muted">${r(s)}</span>`:m}
                </span>
              </div>
            </div>
            ${s.resetId?o.confirming===s.resetId?d`<div class="mt-confirm">
                    <span>${o.t("consumable.confirm",{name:xt(o.hass,p)})}</span>
                    <div class="confirm">
                      <button class="text-button" @click=${()=>o.confirm(void 0)}>${o.t("common.cancel")}</button>
                      <button class="text-button strong" @click=${()=>{o.confirm(void 0),o.press(s.resetId)}}>${o.t("consumable.reset")}</button>
                    </div>
                  </div>`:d`<button class="text-button mt-reset" aria-label=${o.t("consumable.reset_name",{name:xt(o.hass,p)})} @click=${()=>o.confirm(s.resetId)}>
                    <ha-icon icon="mdi:restore"></ha-icon><span class="mt-reset-label">${o.t("consumable.reset")}</span>
                  </button>`:m}
          </div>`})}
      </div>
    </section>
  `}function sn(o){if(!o||typeof o!="object"||Array.isArray(o))return[];let i=[];for(let[e,t]of Object.entries(o)){if(!e.trim()||typeof t!="string"||!t)continue;let n=/[?&]index=(\d+)/.exec(t),r=n?Number(n[1]):NaN;Number.isFinite(r)&&r>0&&i.push({label:e.trim(),index:r,url:t})}return i}function Gi(o){let i=[],e=[];for(let[s,p]of o.res.global){if(on.has(s))continue;let l=s.split(".")[0];l!=="camera"&&(l==="sensor"||l==="binary_sensor"?en.includes(s)||e.push(p):i.push(p))}let t=o.vacuum?.attributes.schedule??[],n=!!o.vacuum?.attributes.has_temporary_map&&o.canManageTempMap,r=sn(o.mapCamera?.attributes.recovery_map_picture),a=Number(o.vacuum?.attributes.selected_map_id??o.mapCamera?.attributes.saved_map_id),c=o.canRestoreMap&&Number.isFinite(a)&&a>0;return d`
    ${n?d`<div class="alert info">
          <ha-icon icon="mdi:map-clock-outline"></ha-icon>
          <div class="alert-text"><div class="alert-title">${o.t("map.temporary")}</div></div>
          <div class="confirm">
            <button class="text-button" @click=${()=>o.discardTemporaryMap()}>${o.t("map.discard_temp")}</button>
            <button class="text-button strong" @click=${()=>o.saveTemporaryMap()}>${o.t("map.save_temp")}</button>
          </div>
        </div>`:m}
    ${Ki.map(([s,p])=>Ae(o,s,p))}
    ${r.length?d`<section class="group">
          <h3 class="group-title">${o.t("group.map_recovery")}</h3>
          <div class="runs">
            ${r.map(s=>{let p=`recovery-${s.index}`,l=`restore-map-${s.index}`,u=o.expanded.has(p);return d`<div class="run">
                <div class="run-head">
                  <ha-icon class="run-icon" icon="mdi:map-clock-outline"></ha-icon>
                  <div class="run-text"><span class="run-date">${s.label}</span></div>
                  <button class="text-button" aria-expanded=${u?"true":"false"} @click=${()=>o.toggleExpanded(p)}>
                    <ha-icon icon=${u?"mdi:map-minus":"mdi:map-search-outline"}></ha-icon>
                    <span class="sr-only">${o.t(u?"history.hide_map":"history.show_map")}</span>
                  </button>
                  ${c?o.confirming===l?d`<div class="confirm">
                          <button class="text-button" @click=${()=>o.confirm(void 0)}>${o.t("common.cancel")}</button>
                          <button class="text-button strong" @click=${()=>{o.confirm(void 0),o.restoreMap(a,s.index)}}>${o.t("map.restore")}</button>
                        </div>`:d`<button class="text-button" title=${o.t("map.restore_confirm",{name:s.label})} @click=${()=>o.confirm(l)}>${o.t("map.restore")}</button>`:m}
                </div>
                ${u?d`<img class="run-map" src=${s.url} alt=${s.label} loading="lazy" />`:m}
              </div>`})}
          </div>
        </section>`:m}
    ${t.length?d`<section class="group">
          <h3 class="group-title">${o.t("group.schedule")} <span class="muted">· ${o.t("common.read_only")}</span></h3>
          <div class="group-rows">
            ${t.map(s=>d`<div class="row">
              <div class="row-head"><ha-icon class="row-icon" icon=${s.enabled?"mdi:calendar-clock":"mdi:calendar-remove-outline"}></ha-icon><span class="row-name">${s.time}</span></div>
              <span class="row-value">${cn(o,s.repeats)}</span>
            </div>`)}
          </div>
        </section>`:m}
    ${i.some(s=>Z(o,s)!==m)?d`<section class="group"><h3 class="group-title">${o.t("group.other")}</h3><div class="group-rows">${i.map(s=>Z(o,s))}</div></section>`:m}
    ${e.length?d`<section class="group"><h3 class="group-title">${o.t("group.diagnostics")}</h3><div class="group-rows">${e.map(s=>Z(o,s))}</div></section>`:m}
    ${an(o)}
  `}function an(o){let i=o.st(o.eid("sensor.firmware_version")),e=_(i)?o.fmt(i):o.vacuum?.attributes.firmware_version;return d`<section class="group">
    <h3 class="group-title">${o.t("group.about")}</h3>
    <div class="group-rows">
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:information-outline"></ha-icon><span class="row-name">${o.t("about.version")}</span></div>
        <span class="row-value">${o.version}</span>
      </div>
      ${e?d`<div class="row">
            <div class="row-head"><ha-icon class="row-icon" icon="mdi:chip"></ha-icon><span class="row-name">${o.t("about.firmware")}</span></div>
            <span class="row-value">${e}</span>
          </div>`:m}
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:bug-outline"></ha-icon><span class="row-name">${o.t("about.debug")}</span></div>
        <div class="confirm">
          ${o.canCopy?d`<button class="text-button" @click=${()=>o.copyDebug()}><ha-icon icon="mdi:content-copy"></ha-icon>${o.t("about.copy")}</button>`:m}
          <button class="text-button strong" @click=${()=>o.downloadDebug()}><ha-icon icon="mdi:download"></ha-icon>${o.t("about.download")}</button>
        </div>
      </div>
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:github"></ha-icon><span class="row-name">${o.t("about.report")}</span></div>
        <a class="text-button" href=${o.issueUrl} target="_blank" rel="noopener noreferrer" aria-label=${o.t("about.report")}><ha-icon icon="mdi:open-in-new"></ha-icon></a>
      </div>
    </div>
    <p class="note">${o.t("about.debug_note")}</p>
  </section>`}function cn(o,i){if(!/^[01]{7}$/.test(i??""))return String(i??"");let e=new Intl.DateTimeFormat(o.hass.locale?.language||"en",{weekday:"short"});return[...i].map((t,n)=>t==="1"?e.format(new Date(2023,0,1+n)):"").filter(Boolean).join(", ")}function qi(o){return Object.entries(o).filter(([i,e])=>{if(!i.trim()||!e||typeof e!="object")return!1;let t=Number(e.timestamp);return Number.isFinite(t)&&t>0}).map(([i,e])=>({key:i,...e}))}function ln(o,i){let e=Math.trunc(Number(i));return Object.values(o).find(t=>Number(/[?&]v=(\d+)/.exec(t)?.[1])===e)}function Ji(o){let i=o.st(o.eid("sensor.cleaning_history")),e=i?qi(i.attributes):[],t=o.st(o.eid("sensor.cruising_history")),n=t?qi(t.attributes):[],r=o.mapCamera?.attributes.cleaning_history_picture??{},a=Object.entries(o.mapCamera?.attributes.obstacles??{}),c=Object.entries(o.mapCamera?.attributes.obstacle_picture??{}),s=l=>c.find(([u])=>u.split(":")[0]===l)?.[1],p=l=>/ignored/i.test(String(l.ignore_status??""))&&!/not ignored/i.test(String(l.ignore_status??""));return d`
    ${Ae(o,"group.totals",Bi.slice(0,4))}
    <section class="group">
      <h3 class="group-title">${o.t("group.runs")}</h3>
      ${e.length?d`<div class="runs">
            ${e.map(l=>{let u=`run-${l.key}`,f=o.expanded.has(u),h=ln(r,l.timestamp);return d`<div class="run">
                <div class="run-head">
                  <ha-icon class="run-icon ${l.completed?"ok":"ko"}" icon=${l.completed?"mdi:check-circle-outline":"mdi:alert-circle-outline"}
                    title=${o.t(l.completed?"history.completed":"history.interrupted")}></ha-icon>
                  <div class="run-text">
                    <span class="run-date">${o.formatDate(Number(l.timestamp))}</span>
                    <span class="muted">${[l.cleaned_area,l.cleaning_time,l.status].filter(Boolean).join(" \xB7 ")}</span>
                  </div>
                  ${h?d`<button class="text-button" aria-expanded=${f?"true":"false"} @click=${()=>o.toggleExpanded(u)}>
                        <ha-icon icon=${f?"mdi:map-minus":"mdi:map-search-outline"}></ha-icon>
                        <span class="sr-only">${o.t(f?"history.hide_map":"history.show_map")}</span>
                      </button>`:m}
                </div>
                ${f&&h?d`<img class="run-map" src=${h} alt="" loading="lazy" />`:m}
              </div>`})}
          </div>`:d`<p class="empty">${o.t("history.empty")}</p>`}
    </section>
    ${n.length?d`<section class="group">
          <h3 class="group-title">${o.t("group.cruising_runs")}</h3>
          <div class="runs">
            ${n.map(l=>d`<div class="run">
              <div class="run-head">
                <ha-icon class="run-icon ${l.completed?"ok":"ko"}" icon=${l.completed?"mdi:check-circle-outline":"mdi:alert-circle-outline"}></ha-icon>
                <div class="run-text">
                  <span class="run-date">${o.formatDate(Number(l.timestamp))}</span>
                  <span class="muted">${[l.cruising_time??l.cleaning_time,l.status].filter(Boolean).join(" \xB7 ")}</span>
                </div>
              </div>
            </div>`)}
          </div>
        </section>`:m}
    ${a.length?d`<section class="group">
          <h3 class="group-title">${o.t("group.obstacle_photos")}</h3>
          <div class="obstacles">
            ${a.map(([l,u])=>{let f=s(l),h=p(u),g=Number(u.x),b=Number(u.y),v=o.canIgnoreObstacle&&Number.isFinite(g)&&Number.isFinite(b);return d`<figure class="obstacle">
                ${f?d`<img src=${f} alt=${u.type??""} loading="lazy" />`:d`<div class="obstacle-ph"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
                <figcaption>
                  <strong>${u.type??""}</strong>
                  <span class="muted">${[u.room,u.possibility?`${u.possibility}%`:""].filter(Boolean).join(" \xB7 ")}</span>
                  ${v?d`<button class="text-button obstacle-action" @click=${()=>o.setObstacleIgnore(g,b,!h)}>
                        <ha-icon icon=${h?"mdi:eye-outline":"mdi:eye-off-outline"}></ha-icon>
                        <span>${o.t(h?"obstacle.unignore":"obstacle.ignore")}</span>
                      </button>`:m}
                </figcaption>
              </figure>`})}
          </div>
        </section>`:m}
  `}function Qi(o){let i={ArrowUp:"forward",ArrowDown:"back",ArrowLeft:"left",ArrowRight:"right"},e=r=>a=>{a.preventDefault(),a.currentTarget.setPointerCapture?.(a.pointerId),o.remoteStart(r)},t=()=>o.remoteStop(),n=(r,a,c)=>d`<button
    class="dpad-btn ${r} ${o.remoteDir===r?"active":""}"
    aria-label=${o.t(c)}
    title=${o.t(c)}
    @pointerdown=${e(r)}
    @pointerup=${t}
    @pointercancel=${t}
    @lostpointercapture=${t}
    @keydown=${s=>(s.key===" "||s.key==="Enter")&&!s.repeat&&(s.preventDefault(),o.remoteStart(r))}
    @keyup=${s=>(s.key===" "||s.key==="Enter")&&o.remoteStop()}
    @contextmenu=${s=>s.preventDefault()}
  ><ha-icon icon=${a}></ha-icon></button>`;return d`
    <p class="note">${o.t("remote.hint")}</p>
    <div
      class="dpad"
      role="group"
      tabindex="0"
      aria-label=${o.t("sheet.remote")}
      @keydown=${r=>i[r.key]&&(r.preventDefault(),!r.repeat&&o.remoteStart(i[r.key]))}
      @keyup=${r=>i[r.key]&&o.remoteStop()}
    >
      ${n("forward","mdi:arrow-up-bold","remote.forward")}
      ${n("left","mdi:rotate-left","remote.left")}
      <button class="dpad-stop" aria-label=${o.t("remote.stop")} title=${o.t("remote.stop")} @click=${t}><ha-icon icon="mdi:stop"></ha-icon></button>
      ${n("right","mdi:rotate-right","remote.right")}
      ${n("back","mdi:arrow-down-bold","remote.back")}
    </div>
    <div class="remote-row">
      <button class="chip" aria-pressed=${o.remoteFast?"true":"false"} @click=${()=>o.setRemoteFast(!o.remoteFast)}>
        <ha-icon icon=${o.remoteFast?"mdi:speedometer":"mdi:speedometer-slow"}></ha-icon><span>${o.t("remote.fast")}</span>
      </button>
      <button class="chip" @click=${()=>o.dock()}><ha-icon icon="mdi:home-import-outline"></ha-icon><span>${o.t("action.dock")}</span></button>
    </div>
  `}var C=["all","rooms","zone","spot","goto"];var Ge="0.1.13",Je="frhome-dreame-card",Dt="frhome-dreame-card-editor",dn="https://github.com/FRHOME/dreame-vacuum-card/issues/new?template=bug_report.yml",pn=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),un=o=>pn.has(o)?`var(--${o}-color)`:o,mn={all:"mdi:home-outline",rooms:"mdi:floor-plan",zone:"mdi:selection-drag",spot:"mdi:target",goto:"mdi:map-marker-outline"},eo=new Set(["no_error","none","0",""]),hn=new Set(["idle","completed","complete","off","standby","no_task","not_performed","drying_complete"]),to=new Set(["installed","enabled","normal","ok","sufficient","available","idle"]),io=["sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status"],oo=5e3,Lt=[],no=48,gn=700;function fn(o,i){if(!Number.isFinite(o))return"mdi:battery-unknown";let e=Math.round(o/10)*10;return i?e>=100?"mdi:battery-charging-100":e<=0?"mdi:battery-charging-outline":`mdi:battery-charging-${e}`:e>=100?"mdi:battery":e<=0?"mdi:battery-outline":`mdi:battery-${e}`}var me=class extends z{constructor(){super(...arguments);this.res={deviceName:"",global:new Map,rooms:new Map,all:[]};this.expanded=new Set;this._mode="all";this._selected=[];this._zones=[];this._repeats=1;this._stainCleaning=!1;this._pending=new Map;this._drafts=new Map;this._loader=new Ve(()=>this.requestUpdate());this._options=new B(this,"select-menu");this.remoteFast=!1;this._remote=new Ke(e=>this._sendRemoteMove(e),400,e=>this._handleRemoteError(e));this._obstaclePop=new B(this,"obstacle-pop",240);this._onVisibility=()=>{document.visibilityState==="visible"&&this._syncMap()};this._measureScreen=()=>{if(this.layout!=="panel")return;let e=Math.round(window.innerHeight-this.getBoundingClientRect().top-window.scrollY);this.style.setProperty("--screen-height",`${e}px`)}}static getConfigElement(){return document.createElement(Dt)}static getStubConfig(e){let t=ui(e);return t?{device_id:t}:{}}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.modes&&(!Array.isArray(e.modes)||e.modes.some(n=>!C.includes(n))))throw new Error(`modes must be a list of: ${C.join(", ")}`);let t=!!this._config&&(this._config.device_id!==e.device_id||this._config.entity!==e.entity);this._config={...e},this._mode=e.default_mode&&C.includes(e.default_mode)?e.default_mode:e.modes?.[0]??"all",t&&this._resetRobotState(),e.color?this.style.setProperty("--card-accent",un(e.color)):this.style.removeProperty("--card-accent"),this._hass&&(this.res=ee(this._hass,this._config),this._syncMap()),this.requestUpdate()}_resetRobotState(){this.isConnected&&(this._options.close(),this._obstaclePop.close()),this._remoteHalt(!1),this._sheet=void 0,this._shownSheet=void 0,this._stripRoom=void 0,this.confirming=void 0,this.expanded.clear(),this._selected=[],this._zones=[],this._point=void 0,this._beforeTap=void 0,this._floor=void 0,this._repeats=1,this._stainCleaning=!1,this._pendingSequence=void 0,this._pending.clear(),this._pendingExpiryTimer!==void 0&&(clearTimeout(this._pendingExpiryTimer),this._pendingExpiryTimer=void 0);for(let e of this._drafts.values())window.clearTimeout(e.timer);this._drafts.clear(),this._image=void 0,this._imageLoading=void 0,this._imageModel=void 0,this._extrasCache=void 0,this._loader.reset()}set hass(e){let t=this._hass;this._hass=e,this._config&&((!t||t.entities!==e.entities||t.devices!==e.devices)&&(this.res=ee(e,this._config)),this._followFloor(),this._dropSettledPending(),this._syncMap(),(!t||this._changed(t,e))&&this.requestUpdate())}_followFloor(){let e=Le(this.vacuum);e!==void 0&&(this._floor!==void 0&&e!==this._floor&&this._clearSelection(),this._floor=e)}_syncMap(){let e=this._hass;if(!e||!this._config||!this.isConnected)return;let t=this.st(this.eid("camera.map_data")),n=_(t)?t.attributes.entity_picture:void 0,r=this.mapCamera?.attributes.frame_id,a=n?`${n}#${r??t?.last_updated??""}`:void 0,c=this.vacuum,s=Number(this.st(this.eid("sensor.cleaned_area"))?.state),p=!!c&&R.has(c.state)&&Number.isFinite(s)&&s>0;this._loader.update(e,n,a,p),this._usesImage()&&this._loadImage()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibility),window.addEventListener("resize",this._measureScreen),this._syncMap()}get hass(){return this._hass}_changed(e,t){return De(e,t)||e.themes!==t.themes?!0:this.res.all.some(n=>e.states[n]!==t.states[n])||!!this.res.vacuum&&e.states[this.res.vacuum]!==t.states[this.res.vacuum]}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisibility),window.removeEventListener("resize",this._measureScreen),this._sheet&&this._closeSheet(),Pt(this),this._remoteHalt(!0),this._loader.dispose(),this._imageLoading=void 0;for(let e of this._drafts.values())window.clearTimeout(e.timer);this._drafts.clear(),this._pending.clear(),this._pendingExpiryTimer!==void 0&&(clearTimeout(this._pendingExpiryTimer),this._pendingExpiryTimer=void 0)}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6}}t(e,t){return w(this._hass,e,t)}st(e){return e?this._hass?.states[e]:void 0}eid(e){return this.res.global.get(e)}roomEntity(e,t){return this.res.rooms.get(e)?.get(t)}get vacuum(){return this.st(this.res.vacuum)}get mapCamera(){return this.st(this.eid("camera.map"))}value(e){let t=this._drafts.get(e);if(t)return String(t.value);let n=this._pending.get(e);return n&&n.until>Date.now()?n.value:this.st(e)?.state}label(e,t){return te(this.st(e),this.res.deviceName,t)}fmt(e,t){try{return this._hass?.formatEntityState?.(e,t)??t??e.state}catch{return t??e.state}}setOption(e,t){this._optimistic(e,t),this._call("select","select_option",{entity_id:e,option:t})}setSwitch(e,t){this._optimistic(e,t?"on":"off"),this._call("switch",t?"turn_on":"turn_off",{entity_id:e})}stepNumber(e,t){let n=this._drafts.get(e);n&&window.clearTimeout(n.timer);let r=window.setTimeout(()=>{this._drafts.delete(e),this._optimistic(e,String(t)),this._call("number","set_value",{entity_id:e,value:t})},gn);this._drafts.set(e,{value:t,timer:r}),this.requestUpdate()}press(e){this._call("button","press",{entity_id:e})}setTime(e,t){this._optimistic(e,t),this._call("time","set_value",{entity_id:e,time:t})}moreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}confirm(e){this.confirming=e,this.requestUpdate()}toggleExpanded(e){this.expanded.has(e)?this.expanded.delete(e):this.expanded.add(e),this.requestUpdate()}openMenu(e,t,n){this._options.open(e,t,n)}get menuFor(){return this._options.key}remoteStart(e){this.remoteDir!==e&&(this.remoteDir=e,this._remote.start(()=>Ni[e](this.remoteFast)),this.requestUpdate())}remoteStop(){this._remoteHalt(!0)}setRemoteFast(e){this.remoteFast=e,this.requestUpdate()}dock(){this._call("vacuum","return_to_base",{entity_id:this.res.vacuum})}_remoteHalt(e){let t=!!this.remoteDir;this.remoteDir=void 0,this._remote.stop(e&&t),t&&this.requestUpdate()}_sendRemoteMove(e){let t=this._hass;return t?t.callService(y,"vacuum_remote_control_move_step",{entity_id:this.res.vacuum,...e}):Promise.reject(new Error("Home Assistant is unavailable"))}_handleRemoteError(e){this._remote.stop(!1);let t=e instanceof Error?e.message:String(e);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:t})},bubbles:!0,composed:!0})),this.remoteDir&&(this.remoteDir=void 0,this.requestUpdate())}get version(){return Ge}get issueUrl(){return dn}get canCopy(){return!!navigator.clipboard?.writeText}_debugInfo(){return Hi(this._hass,this._config,this.res,Ge,{mapData:this.eid("camera.map_data"),mapCamera:this.eid("camera.map"),loaded:!!this._loader.map,loading:this._loader.loading,error:this._loader.error,model:this._model(),usesImage:this._usesImage()},this.getBoundingClientRect().width)}downloadDebug(){let e=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");Oi(this._debugInfo(),`dreame-vacuum-card-debug-${e}.json`)}async copyDebug(){try{await navigator.clipboard.writeText(JSON.stringify(this._debugInfo(),null,2)),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("about.copied")},bubbles:!0,composed:!0}))}catch(e){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:e?.message??String(e)})},bubbles:!0,composed:!0}))}}startShortcut(e){this._call(y,"vacuum_start_shortcut",{entity_id:this.res.vacuum,shortcut_id:e})}get canReorderRooms(){return!!this._hass?.services?.[y]?.vacuum_set_cleaning_sequence&&!!this.res.vacuum}get cleaningOrder(){if(this._pendingSequence&&this._pendingSequence.until>Date.now())return this._pendingSequence.order;let e=this.vacuum?.attributes.cleaning_sequence;return Array.isArray(e)?e.map(Number).filter(Number.isFinite):[]}setCleaningSequence(e){!this.res.vacuum||!e.length||(this._pendingSequence={order:[...e],until:Date.now()+oo},this._schedulePendingExpiry(),this.requestUpdate(),this._call(y,"vacuum_set_cleaning_sequence",{entity_id:this.res.vacuum,cleaning_sequence:e}))}get canIgnoreObstacle(){return!!this._hass?.services?.[y]?.vacuum_set_obstacle_ignore&&!!this.res.vacuum}setObstacleIgnore(e,t,n){this.res.vacuum&&this._call(y,"vacuum_set_obstacle_ignore",{entity_id:this.res.vacuum,x:e,y:t,obstacle_ignored:n})}get canRestoreMap(){return!!this._hass?.services?.[y]?.vacuum_restore_map&&!!this.res.vacuum}restoreMap(e,t){this.res.vacuum&&this._call(y,"vacuum_restore_map",{entity_id:this.res.vacuum,map_id:e,recovery_map_index:t})}get canManageTempMap(){let e=this._hass?.services?.[y];return!!this.res.vacuum&&!!(e?.vacuum_save_temporary_map&&e?.vacuum_discard_temporary_map)}saveTemporaryMap(){this.res.vacuum&&this._call(y,"vacuum_save_temporary_map",{entity_id:this.res.vacuum})}discardTemporaryMap(){this.res.vacuum&&this._call(y,"vacuum_discard_temporary_map",{entity_id:this.res.vacuum})}formatDate(e){let t=this._hass;if(!t||!Number.isFinite(e))return"";let n=t.locale??{language:t.language},r=n.time_format==="12"?!0:n.time_format==="24"?!1:void 0,a=n.time_zone==="server"?t.config?.time_zone:void 0;try{return new Intl.DateTimeFormat(n.language||t.language,{day:"numeric",month:"short",hour:"numeric",minute:"2-digit",hour12:r,timeZone:a}).format(new Date(e*1e3))}catch{return new Date(e*1e3).toLocaleString()}}async _call(e,t,n){try{await this._hass?.callService(e,t,n)}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}_optimistic(e,t){this._pending.set(e,{value:t,until:Date.now()+oo}),this._schedulePendingExpiry(),this.requestUpdate()}_schedulePendingExpiry(){this._pendingExpiryTimer!==void 0&&clearTimeout(this._pendingExpiryTimer);let e=[...this._pending.values()].map(n=>n.until);if(this._pendingSequence&&e.push(this._pendingSequence.until),!e.length){this._pendingExpiryTimer=void 0;return}let t=Math.min(...e);this._pendingExpiryTimer=setTimeout(()=>{this._pendingExpiryTimer=void 0,this._dropSettledPending(),this.requestUpdate()},Math.max(0,t-Date.now()+1))}_dropSettledPending(){let e=Date.now();for(let[t,n]of this._pending)(n.until<=e||this.st(t)?.state===n.value)&&this._pending.delete(t);if(this._pendingSequence){let t=this.vacuum?.attributes.cleaning_sequence,n=Array.isArray(t)&&t.length===this._pendingSequence.order.length&&t.every((r,a)=>Number(r)===this._pendingSequence.order[a]);(this._pendingSequence.until<=e||n)&&(this._pendingSequence=void 0)}this._schedulePendingExpiry()}_modes(){let e=this._config?.modes?.length?this._config.modes:C,t=!!this._model();return e.filter(n=>t||n==="all"||n==="rooms")}get mode(){let e=this._modes();return e.includes(this._mode)?this._mode:e[0]??"all"}_setMode(e){this._mode=e,e!=="spot"&&e!=="goto"&&(this._point=void 0),this.requestUpdate()}_toggleRoom(e){if(this.mode!=="rooms"){if(!this._modes().includes("rooms"))return;this._mode="rooms",this._selected=[]}this._selected=this._selected.includes(e)?this._selected.filter(t=>t!==e):[...this._selected,e],this.requestUpdate()}_onMapTap(e){this._beforeTap={mode:this._mode,selected:this._selected,point:this._point},e(),this.requestUpdate()}_undoMapTap(){if(!this._beforeTap)return;let{mode:e,selected:t,point:n}=this._beforeTap;this._beforeTap=void 0,this._mode=e,this._selected=t,this._point=n,this.requestUpdate()}_clearSelection(){this._selected=[],this._zones=[],this._point=void 0,this._beforeTap=void 0,this._stainCleaning=!1,this.requestUpdate()}get rooms(){let e=this._loader.map?.segments.map(t=>({id:t.id,name:t.name??`#${t.id}`}));return ie(this._hass,this.res,e)}_usesImage(){if(this._loader.map)return!1;let e=this.st(this.eid("camera.map_data"));return!_(e)||!!this._loader.error&&!this._loader.loading}_loadImage(){let e=this.mapCamera,t=_(e)?e.attributes.entity_picture:void 0;if(!t||t===this._image?.url||t===this._imageLoading||!Array.isArray(e?.attributes.calibration_points))return;this._imageLoading=t;let n=new Image;n.onload=()=>{this._imageLoading===t&&(this._image={url:t,width:n.naturalWidth,height:n.naturalHeight},this._imageLoading=void 0,this.requestUpdate())},n.onerror=()=>{this._imageLoading===t&&(this._imageLoading=void 0),this.requestUpdate()},n.src=this._hass?.hassUrl?this._hass.hassUrl(t):t}_model(){if(this._loader.map)return this._loader.map;if(!this._usesImage()||!this._image)return;let e=this.mapCamera;if(e)return(this._imageModel?.key!==e||this._imageModel.image!==this._image)&&(this._imageModel={key:e,image:this._image,model:yi(e.attributes,this._image.url,this._image.width,this._image.height)}),this._imageModel.model}_canStainClean(){let e=this.vacuum;if(!e)return!1;let t=e.attributes.capabilities;if(!(Array.isArray(t)&&(t.includes("mopping_settings")||t.includes("self_wash_base"))))return!1;let r=this.eid("select.cleaning_mode");return(r?this.value(r)??this.st(r)?.state:void 0)!=="sweeping"}_primary(){let e=this.vacuum,t=this.res.vacuum;if(!e||!_(e))return{label:this.t("action.start"),icon:"mdi:play"};let n=e.attributes;if(e.state==="cleaning"||e.state==="returning"&&!n.returning_paused)return{label:this.t("action.pause"),icon:"mdi:pause",run:()=>this._call("vacuum","pause",{entity_id:t})};if(e.state==="paused"||n.returning_paused)return{label:this.t("action.resume"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:t})};let r=this._repeats,a=this._stainCleaning&&this._canStainClean()?{water_stain_cleaning:!0}:{};switch(this.mode){case"rooms":{let c=this._selected.length;return{label:c===1?this.t("action.clean_room"):c?this.t("action.clean_rooms",{n:c}):this.t("action.start"),icon:"mdi:play",run:c?()=>this._call(y,"vacuum_clean_segment",{entity_id:t,segments:this._selected,repeats:r,...a}):void 0}}case"zone":{let c=this._zones.length;return{label:c===1?this.t("action.clean_zone"):c?this.t("action.clean_zones",{n:c}):this.t("action.start"),icon:"mdi:play",run:c?()=>this._call(y,"vacuum_clean_zone",{entity_id:t,zone:this._zones,repeats:r,...a}):void 0}}case"spot":return{label:this.t("action.clean_spot"),icon:"mdi:play",run:this._point?()=>this._call(y,"vacuum_clean_spot",{entity_id:t,points:[this._point],repeats:r,...a}):void 0};case"goto":return{label:this.t("action.go_here"),icon:"mdi:map-marker-right-outline",run:this._point?()=>this._call(y,"vacuum_goto",{entity_id:t,x:this._point[0],y:this._point[1]}):void 0};default:return{label:this.t("action.start"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:t})}}}_hidden(e){return!!this._config?.hide?.includes(e)}render(){return!this._config||!this._hass?m:!this.res.deviceId&&!this.res.vacuum?d`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum"></ha-icon><div class="alert-text">${this.t("error.no_device")}</div></div></div></ha-card>`:this.vacuum?d`<ha-card>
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
    </ha-card>`:d`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum-alert"></ha-icon><div class="alert-text">${this.t("error.not_found")}</div></div></div></ha-card>`}_header(){let e=this.vacuum,t=this.st(this.eid("sensor.error")),n=e.state==="error"||_(t)&&!eo.has(t.state),r=R.has(e.state)||!!e.attributes.washing||!!e.attributes.drying,a=n?"var(--error-color, #db4437)":r?"var(--card-accent)":"var(--state-inactive-color, #9e9e9e)",c=this.st(this.eid("sensor.state")),s=this.st(this.eid("sensor.status")),p=[_(c)?this.fmt(c):_(s)?this.fmt(s):this.fmt(e)],l=this.st(this.eid("sensor.cleaning_progress"));R.has(e.state)&&_(l)&&Number(l.state)>0&&p.push(this.fmt(l));let u=this.st(this.eid("sensor.current_room"));e.state==="cleaning"&&_(u)&&p.push(u.state);let f=this._config.name||this.res.deviceName||String(e.attributes.friendly_name??""),h=this.st(this.eid("sensor.battery_level")),g=_(h)?Number(h.state):Number(e.attributes.battery_level??e.attributes.battery),b=this.st(this.eid("binary_sensor.charging_state"))?.state==="on"||!!e.attributes.charging,v=g<=15?"var(--error-color, #db4437)":g<=30?"var(--warning-color, #ffa600)":b?"var(--success-color, #43a047)":"var(--secondary-text-color)",$=this._config.icon||(n?"mdi:robot-vacuum-alert":"mdi:robot-vacuum"),A=()=>this.moreInfo(e.entity_id);return d`<div class="tile" style="--tile-color:${a}">
      <div class="tile-main" role="button" tabindex="0" @click=${A} @keydown=${W(A)}>
        <div class="tile-icon"><ha-icon icon=${$}></ha-icon>${n?d`<span class="badge"><ha-icon icon="mdi:exclamation-thick"></ha-icon></span>`:m}</div>
        <div class="tile-info">
          <span class="primary">${f}</span>
          <span class="secondary">${p.filter(Boolean).join(" \xB7 ")}</span>
        </div>
      </div>
      ${Number.isFinite(g)?d`<button class="battery" style="--battery-color:${v}" title=${this.t("status.battery")}
            @click=${()=>this.moreInfo(h?.entity_id??e.entity_id)}>
            <ha-icon icon=${fn(g,b)}></ha-icon>${Math.round(g)}%
          </button>`:m}
    </div>`}_alerts(){let e=[],t=this.vacuum;_(t)||e.push({type:"warning",icon:"mdi:wifi-off",title:this.t("status.offline")});let n=this.st(this.eid("sensor.error")),r=this.eid("button.clear_warning");if(_(n)&&!eo.has(n.state)){let l=String(n.attributes.description??"");e.push({type:"error",icon:"mdi:alert-circle-outline",title:this.fmt(n),text:l&&l!==this.fmt(n)?l:void 0,entity:n.entity_id,action:r&&this.st(r)?.state!=="unavailable"?{label:this.label(r),run:()=>this.press(r)}:void 0})}else{let l=this.st(this.eid("binary_sensor.problem"));l?.state==="on"&&e.push({type:"warning",icon:"mdi:alert-outline",title:this.label(l.entity_id),text:[l.attributes.type,l.attributes.code].filter(Boolean).join(" "),entity:l.entity_id})}let a=this.st(this.eid("sensor.low_water_warning"));_(a)&&a.state!=="no_warning"&&e.push({type:"warning",icon:"mdi:water-alert-outline",title:this.fmt(a),entity:a.entity_id});for(let l of io){let u=this.st(this.eid(l));_(u)&&!to.has(u.state)&&e.push({type:"warning",icon:"mdi:alert-outline",title:`${this.label(u.entity_id)}: ${this.fmt(u)}`,entity:u.entity_id})}let c=this.st(this.eid("binary_sensor.maintenance")),s=c?.state==="on"?c.attributes.items??[]:[],p=Ye([...Y.map(l=>Nt(this,l)).filter(({left:l})=>_(l)&&Number(l.state)<=5),...s.map(l=>Ze(this,l))]);return p.length&&e.push({type:"info",icon:"mdi:wrench-clock",title:this.t("sheet.maintenance"),text:p.map(l=>Xe(this,l)).join(" \xB7 "),action:{label:this.t("common.more_info"),run:()=>this._openSheet("maintenance")}}),e.length?d`<div class="alerts">
      ${e.map(l=>d`<div class="alert ${l.type}" role=${l.type==="error"?"alert":"status"}>
        <ha-icon icon=${l.icon}></ha-icon>
        <div class="alert-text" role=${l.entity?"button":m} tabindex=${l.entity?"0":m}
          @click=${()=>l.entity&&this.moreInfo(l.entity)} @keydown=${W(()=>l.entity&&this.moreInfo(l.entity))}>
          <div class="alert-title">${l.title}</div>
          ${l.text?d`<div>${l.text}</div>`:m}
        </div>
        ${l.action?d`<button class="text-button" @click=${l.action.run}>${l.action.label}</button>`:m}
      </div>`)}
    </div>`:m}_status(){let e=this.vacuum;if(!_(e))return m;let t=[],n=(s,p,l,u)=>{let f=this.st(this.eid(s));_(f)&&t.push(d`<button class="chip" @click=${()=>this.moreInfo(f.entity_id)}>
        <ha-icon icon=${p}></ha-icon>${u?d`<span class="label">${u}</span>`:m}<span>${l??this.fmt(f)}</span>
      </button>`)},r=R.has(e.state);if(r){let s=this.st(this.eid("sensor.cleaning_progress"));_(s)&&Number(s.state)>0&&n("sensor.cleaning_progress","mdi:progress-check"),n("sensor.cleaned_area","mdi:texture-box"),n("sensor.cleaning_time","mdi:timer-outline"),e.state==="cleaning"&&n("sensor.current_room","mdi:map-marker-outline")}let a=!1;for(let[s,p]of[["sensor.self_wash_base_status","mdi:water-sync"],["sensor.auto_empty_status","mdi:delete-empty-outline"],["sensor.drainage_status","mdi:water-pump"],["sensor.station_drainage_status","mdi:water-pump"],["sensor.dust_bag_drying_status","mdi:sack"]]){if(s==="sensor.station_drainage_status"&&a)continue;let l=this.st(this.eid(s));_(l)&&!hn.has(l.state)&&(n(s,p),s==="sensor.drainage_status"&&(a=!0))}let c=this.st(this.eid("sensor.drying_progress"));if(_(c)&&Number(c.state)>0){let s=this.st(this.eid("sensor.drying_left"));n("sensor.drying_progress","mdi:fan",`${this.fmt(c)}${_(s)?` \xB7 ${this.fmt(s)}`:""}`,this.t("status.drying"))}if(!r){let s=this.st(this.eid("sensor.cleaned_area")),p=this.st(this.eid("sensor.cleaning_time"));_(s)&&Number(s.state)>0&&n("sensor.cleaned_area","mdi:history",[this.fmt(s),_(p)?this.fmt(p):""].filter(Boolean).join(" \xB7 "),this.t("status.last_run"))}return t.length?d`<div class="chips status">${t}</div>`:m}_map(){let e=this._model(),t=this.mode;if(e){let c=this._config,s=(((e.rotation??0)+(c.rotate??0))%360+360)%360,p=Ue(e.bounds,s),l=Math.min(1.8,Math.max(.8,(p.maxX-p.minX)/Math.max(1,p.maxY-p.minY))),u=c.map_height?`height:${Number(c.map_height)}px`:`height:calc(100cqw / ${l.toFixed(3)} + ${no}px)`,f="";t==="zone"?f=this._zones.length>=je?this.t("map.max_zones",{n:je}):this.t(this._zones.length?"hint.zone_edit":"hint.zone"):t==="spot"&&!this._point?f=this.t("hint.spot"):t==="goto"&&!this._point&&(f=this.t("hint.goto"));let h=t==="rooms"?this._roomChips("map-rooms"):t==="all"?this._orderStrip():m,g=this._mapExtras();return d`<div class="map-wrap">
          <frhome-dreame-card-map
            style=${u}
            .model=${e}
            .mode=${t}
            .rooms=${this.rooms}
            .selected=${this._selected}
            .zones=${this._zones}
            .point=${this._point}
            .extraRotation=${c.rotate??0}
            .insetBottom=${no}
            .showPath=${c.show_path!==!1}
            .showRestrictions=${c.show_restrictions!==!1}
            .showLabels=${c.show_room_labels!==!1}
            .furniture=${c.show_furniture===!1?Lt:g.furniture}
            .carpets=${c.show_furniture===!1?Lt:g.carpets}
            .obstacles=${c.show_obstacles===!1?Lt:g.obstacles}
            .features=${c.show_restrictions===!1?ze:g.features}
            @obstacle-tap=${b=>this._obstaclePop.open(b.detail.id,b.detail.anchor,b.detail.keyboard)}
            .labels=${{zoomIn:this.t("map.zoom_in"),zoomOut:this.t("map.zoom_out"),fit:this.t("map.fit"),deleteZone:this.t("map.delete_zone"),editZone:this.t("map.edit_zone")}}
            @room-tap=${b=>this._onMapTap(()=>this._toggleRoom(b.detail.id))}
            @zones-change=${b=>{this._zones=b.detail.zones,this.requestUpdate()}}
            @point-change=${b=>this._onMapTap(()=>this._point=b.detail.point)}
            @tap-undo=${()=>this._undoMapTap()}
          ></frhome-dreame-card-map>
          ${this._targetTools("map-tools")}
          ${h!==m?h:f?d`<div class="map-hint">${f}</div>`:m}
        </div>
        ${e.kind==="image"?d`<div class="map-note">${this.t("map.static_hint")}</div>`:m}`}let n=!!this.eid("camera.map_data")||!!this.eid("camera.map"),r=this._loader.loading||!!this._imageLoading,a=n?d`<div class="map-wrap"><div class="map-placeholder">
          <ha-icon icon=${r?"mdi:map-clock-outline":"mdi:map-marker-off-outline"}></ha-icon>
          <span>${this.t(r?"map.loading":"map.unavailable")}</span>
          ${!r&&!this.eid("camera.map_data")?d`<span>${this.t("map.static_hint")}</span>`:m}
        </div></div>`:m;return d`${a}${this._roomChips("chips rooms")}`}_cleaningOrder(){let e=this.rooms.filter(r=>!r.hidden),t=this.cleaningOrder;if(t.length){let r=new Map(t.map((a,c)=>[a,c]));return[...e].sort((a,c)=>(r.get(a.id)??99)-(r.get(c.id)??99))}let n=r=>Number(this.value(this.roomEntity(r.id,"select.order")??""));return e.every(r=>Number.isFinite(n(r)))?[...e].sort((r,a)=>n(r)-n(a)):e}_orderStrip(){let e=this._cleaningOrder();if(e.length<2)return m;let t=this.vacuum,n=!!t&&R.has(t.state),r=n?Number(t.attributes.current_segment):NaN,a=new Set(n&&Array.isArray(t.attributes.completed_segments)?t.attributes.completed_segments.map(Number):[]),c=this.t("group.order");return d`<div class="map-rooms" role="group" aria-label=${c} @wheel=${ce} @scroll=${le}
      @pointerdown=${de} @pointermove=${pe} @pointerup=${T} @pointercancel=${T}>
      <span class="strip-label" title=${c}><ha-icon icon="mdi:sort-numeric-ascending"></ha-icon><span>${c}</span></span>
      ${e.map((s,p)=>{let l=a.has(s.id);return d`<button
          class="chip ${l?"done":""}"
          aria-current=${s.id===r?"true":m}
          title=${`${p+1}. ${s.name}`}
          @click=${()=>this._openRoom(s.id)}
        >
          <span class="order ${l?"check":""}">${l?d`<ha-icon icon="mdi:check"></ha-icon>`:p+1}</span><span>${s.name}</span>
        </button>`})}
    </div>`}_onSheetSwitched(){if(this._sheet===this._shownSheet||(this._shownSheet=this._sheet,!this._sheet))return;let e=this.renderRoot.querySelector(".dialog-content");e&&(e.scrollTop=0);let t=this.renderRoot.querySelector(".dialog-tabs"),n=t?.querySelector('[aria-selected="true"]');if(t&&n){let r=n.offsetLeft-(t.clientWidth-n.offsetWidth)/2;t.scrollTo({left:Math.max(0,r),behavior:"auto"})}}_scrollStripToCurrent(){let e=this.renderRoot.querySelector('.map-rooms .chip[aria-current="true"]'),t=e?.title;if(!e||t===this._stripRoom){e||(this._stripRoom=void 0);return}this._stripRoom=t;let n=e.parentElement,r=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;n.scrollTo({left:e.offsetLeft-(n.clientWidth-e.offsetWidth)/2,behavior:r?"auto":"smooth"})}_openRoom(e){this.expanded.add(`room-${e}`),this._openSheet("rooms")}_mapExtras(){let e=this.mapCamera;if(!this._extrasCache||this._extrasCache.key!==e){let t=e?.attributes;this._extrasCache={key:e,furniture:wi(t),carpets:$i(t),obstacles:zi(t),features:ki(t)}}return this._extrasCache}_obstaclePanel(){let e=this._mapExtras().obstacles.find(n=>n.id===this._obstaclePop.key),t=e?d`${e.picture?d`<img class="obstacle-photo" src=${e.picture} alt=${e.type??""} />`:d`<div class="obstacle-photo none"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
          <div class="obstacle-info">
            <strong>${e.type??this.t("obstacle.unknown")}</strong>
            <span class="muted">${[e.room,e.possibility!==void 0?this.t("obstacle.confidence",{n:e.possibility}):""].filter(Boolean).join(" \xB7 ")}</span>
            ${e.ignored?d`<span class="muted">${this.t("obstacle.ignored")}</span>`:m}
            ${this.canIgnoreObstacle?d`<button class="text-button obstacle-action" @click=${()=>{this.setObstacleIgnore(e.x,e.y,!e.ignored),this._obstaclePop.close()}}>
                  <ha-icon icon=${e.ignored?"mdi:eye-outline":"mdi:eye-off-outline"}></ha-icon>
                  <span>${this.t(e.ignored?"obstacle.unignore":"obstacle.ignore")}</span>
                </button>`:m}
          </div>`:m;return this._obstaclePop.render(t,"dialog",e?.type??this.t("obstacle.unknown"))}_roomChips(e){let t=this.rooms.filter(n=>!n.hidden);return this.mode!=="rooms"||!t.length?m:d`<div class=${e} role="group" aria-label=${this.t("mode.rooms")} @wheel=${ce} @scroll=${le}
      @pointerdown=${de} @pointermove=${pe} @pointerup=${T} @pointercancel=${T}>
      ${t.map(n=>{let r=this._selected.indexOf(n.id);return d`<button class="chip" aria-pressed=${r>=0?"true":"false"} style="--chip-color:${se(n.id)}" @click=${()=>this._toggleRoom(n.id)}>
          ${r>=0?d`<span class="order">${r+1}</span>`:d`<ha-icon icon=${n.icon||"mdi:home-outline"}></ha-icon>`}<span>${n.name}</span>
        </button>`})}
    </div>`}_floorChip(){let e=this.eid("select.selected_map"),t=this.st(e),n=t?.attributes.options??[];if(!e||!L(t)||n.length<2)return m;let r=this.label(e),a=this.value(e)??t.state,c=`${r}: ${this.fmt(t,a)}`,s=d`<ha-icon icon="mdi:layers-outline"></ha-icon><span class="chip-value">${this.fmt(t,a)}</span>`,p=this.vacuum;if(p&&R.has(p.state))return d`<span class="chip floor" title=${c}>${s}</span>`;if(!M)return d`<label class="chip floor" title=${c}>${s}<ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>
        <select aria-label=${r} .value=${a} @change=${u=>this.setOption(e,u.target.value)}>
          ${n.map(u=>d`<option value=${u} ?selected=${u===a}>${this.fmt(t,u)}</option>`)}
        </select>
      </label>`;let l=this.menuFor===e;return d`<button class="chip floor" aria-haspopup="listbox" aria-expanded=${l?"true":"false"} aria-label=${c} title=${c}
      @click=${u=>this.openMenu(e,u.currentTarget,u.detail===0)}>
      ${s}<ha-icon class="chevron" icon=${l?"mdi:menu-up":"mdi:menu-down"}></ha-icon>
    </button>`}_targetTools(e){let t=this.mode,n=t==="rooms"||t==="zone"||t==="spot",r=this._selected.length||this._zones.length||this._point,a=this._floorChip();if(!n&&!r&&a===m)return m;let c=`${this.t("action.passes")} \xD7${this._repeats}`,s=n&&this._canStainClean();return d`<div class=${e}>
      ${a}
      ${n?d`<button class="chip" aria-label=${c} title=${c} @click=${()=>{this._repeats=this._repeats%3+1,this.requestUpdate()}}>
            <ha-icon icon="mdi:repeat"></ha-icon><span>×${this._repeats}</span>
          </button>`:m}
      ${s?d`<button class="chip" aria-pressed=${this._stainCleaning?"true":"false"} aria-label=${this.t("action.stain_cleaning")} title=${this.t("action.stain_cleaning")}
            @click=${()=>{this._stainCleaning=!this._stainCleaning,this.requestUpdate()}}>
            <ha-icon icon="mdi:water-check-outline"></ha-icon><span>${this.t("action.stain_cleaning")}</span>
          </button>`:m}
      ${r?d`<button class="chip" aria-label=${this.t("action.clear")} title=${this.t("action.clear")} @click=${()=>this._clearSelection()}>
            <ha-icon icon="mdi:close-circle-outline"></ha-icon><span>${this.t("action.clear")}</span>
          </button>`:m}
    </div>`}_shortcutsBar(){let e=Object.values(this.vacuum?.attributes.shortcuts??{});return e.length?d`<div class="shortcuts-strip" role="group" aria-label=${this.t("group.shortcuts")} @wheel=${ce} @scroll=${le}
      @pointerdown=${de} @pointermove=${pe} @pointerup=${T} @pointercancel=${T}>
      ${e.map(t=>d`<button class="chip ${t.running?"active":""}" @click=${()=>this.startShortcut(t.id)}>
        <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${t.name}</span>
      </button>`)}
    </div>`:m}_modesBar(){let e=this._modes();if(e.length<2)return m;let t=this.mode;return d`<div class="segmented" role="radiogroup">
        ${e.map(n=>d`<button class="option" role="radio" aria-checked=${t===n?"true":"false"} aria-label=${this.t(`mode.${n}`)} title=${this.t(`mode.${n}`)} @click=${()=>this._setMode(n)}>
          <ha-icon icon=${mn[n]}></ha-icon><span>${this.t(`mode.${n}`)}</span>
        </button>`)}
      </div>
      ${this._model()?m:this._targetTools("chips tools")}`}_quick(){let e=It.map(n=>this.eid(n)).filter(n=>!!n&&L(this.st(n))),t=this.value(this.eid("switch.customized_cleaning")??"")==="on";return!e.length&&!t?m:d`<div class="quick">
      ${e.map(n=>{let r=this.st(n),a=this.label(n),c=n.startsWith("number.")?Ct(this,r,a):Tt(this,r,a);return d`<div class="quick-item"><span class="quick-label">${a}</span>${c}</div>`})}
      ${t?d`<button class="chip quick-note" @click=${()=>this._openSheet("rooms")}>
            <ha-icon icon="mdi:tune-vertical"></ha-icon><span>${this.t("rooms.customize")}</span>
          </button>`:m}
    </div>`}_actions(){let e=this.vacuum,t=this._primary(),n=this.res.vacuum,r=_(e),a=r&&R.has(e.state),c=r&&e.state!=="docked"&&e.state!=="returning";return d`<div class="actions">
      <button class="button primary" ?disabled=${!t.run} @click=${()=>t.run?.()}>
        <ha-icon icon=${t.icon}></ha-icon><span>${t.label}</span>
      </button>
      ${a?d`<button class="button icon" aria-label=${this.t("action.stop")} title=${this.t("action.stop")} @click=${()=>this._call("vacuum","stop",{entity_id:n})}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`:m}
      <button class="button icon" ?disabled=${!c} aria-label=${this.t("action.dock")} title=${this.t("action.dock")} @click=${()=>this._call("vacuum","return_to_base",{entity_id:n})}>
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      <button class="button icon" ?disabled=${!r} aria-label=${this.t("action.locate")} title=${this.t("action.locate")} @click=${()=>this._call("vacuum","locate",{entity_id:n})}>
        <ha-icon icon="mdi:bell-ring-outline"></ha-icon>
      </button>
      ${this._hass?.services?.[y]?.vacuum_remote_control_move_step?d`<button class="button icon" ?disabled=${!r} aria-label=${this.t("sheet.remote")} title=${this.t("sheet.remote")} @click=${()=>this._openSheet("remote")}>
            <ha-icon icon="mdi:gamepad-round-outline"></ha-icon>
          </button>`:m}
    </div>`}_menu(){let e=Y.some(r=>{let a=this.st(this.eid(`sensor.${r.key}_left`));return _(a)&&Number(a.state)<=10}),t=io.some(r=>{let a=this.st(this.eid(r));return _(a)&&!to.has(a.state)}),n={maintenance:e||this.st(this.eid("binary_sensor.maintenance"))?.state==="on",station:t};return d`<div class="menu">
      ${Ot.map(r=>d`<button class="menu-item" @click=${()=>this._openSheet(r.name)}>
        ${n[r.name]?d`<span class="dot"></span>`:m}
        <ha-icon icon=${r.icon}></ha-icon><span>${this.t(`sheet.${r.name}`)}</span>
      </button>`)}
    </div>`}_openSheet(e){this._options.close(),this._obstaclePop.close(),e!=="remote"&&this._remoteHalt(!0),this._sheet=e,this.confirming=void 0,this.requestUpdate()}_closeSheet(){this._options.close(),this._remoteHalt(!0),this._sheet=void 0,this.confirming=void 0,this.requestUpdate()}updated(){this._measureScreen(),this._scrollStripToCurrent(),this._onSheetSwitched(),this.renderRoot.querySelectorAll(".map-rooms, .shortcuts-strip").forEach(Me);let e=this.renderRoot.querySelector("dialog");e&&(this._sheet&&!e.open?e.showModal():!this._sheet&&e.open&&e.close()),e?.open?Li(this):Pt(this)}_selectMenu(){let e=this.menuFor,t=this.st(e),n=e?this.value(e):void 0,r=t?.attributes.options??[],a=t&&e?r.map(c=>d`<button
          class="menu-option"
          role="option"
          aria-selected=${c===n?"true":"false"}
          @click=${()=>{c!==n&&this.setOption(e,c),this._options.close()}}
        >
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(t,c)}</span>
        </button>`):m;return this._options.render(a,"listbox",e?this.label(e):"")}_dialog(){let e=this._sheet,t=(()=>{switch(e){case"cleaning":return Wi(this);case"rooms":return Zi(this);case"station":return Yi(this);case"maintenance":return Xi(this);case"settings":return Gi(this);case"history":return Ji(this);case"remote":return Qi(this);default:return m}})();return d`<dialog
      class=${e&&e!=="remote"?"tabbed":""}
      aria-labelledby="sheet-title"
      @close=${()=>this._sheet&&this._closeSheet()}
      @click=${n=>n.target===n.currentTarget&&Date.now()-this._options.closedAt>300&&this._closeSheet()}
    >
      ${e?d`<div class="dialog-header">
              <h2 class="dialog-title" id="sheet-title">${this.t(`sheet.${e}`)}</h2>
              <button class="icon-button" aria-label=${this.t("sheet.close")} @click=${()=>this._closeSheet()}><ha-icon icon="mdi:close"></ha-icon></button>
            </div>
            ${e==="remote"?m:d`<div class="dialog-tabs" role="tablist">
                  ${Ot.map(n=>d`<button class="chip" role="tab" aria-selected=${n.name===e?"true":"false"} aria-pressed=${n.name===e?"true":"false"} @click=${()=>this._openSheet(n.name)}>
                    <ha-icon icon=${n.icon}></ha-icon><span>${this.t(`sheet.${n.name}`)}</span>
                  </button>`)}
                </div>`}
            <div class="dialog-content">${t}</div>
            ${this._selectMenu()}`:m}
    </dialog>`}};me.styles=[li,Ie],me.properties={layout:{reflect:!0}};var bn=["header","alerts","status","map","modes","shortcuts","quick","actions","menu"],ro={show_path:!0,show_restrictions:!0,show_room_labels:!0,show_furniture:!0,show_obstacles:!0,rotate:0,map_height:0};async function _n(){if(customElements.get("ha-form"))return;await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}function vn(o){let i=C.map(e=>({value:e,label:w(o,`mode.${e}`)}));return[{name:"device_id",required:!0,selector:{device:{filter:{integration:y}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"color",selector:{ui_color:{include_none:!1,include_state:!1}}},{name:"modes",selector:{select:{multiple:!0,mode:"list",options:i}}},{name:"default_mode",selector:{select:{mode:"dropdown",options:i}}},{type:"expandable",name:"",flatten:!0,title:w(o,"editor.map_options"),icon:"mdi:map-outline",schema:[{name:"show_room_labels",selector:{boolean:{}}},{name:"show_path",selector:{boolean:{}}},{name:"show_restrictions",selector:{boolean:{}}},{name:"show_furniture",selector:{boolean:{}}},{name:"show_obstacles",selector:{boolean:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:["0","90","180","270"].map(e=>({value:e,label:`${e}\xB0`}))}}},{name:"map_height",selector:{number:{min:0,max:1200,step:10,mode:"box",unit_of_measurement:"px"}}}]},{name:"hide",selector:{select:{multiple:!0,mode:"list",options:bn.map(e=>({value:e,label:w(o,`editor.section.${e}`)}))}}}]}var Qe=class extends HTMLElement{setConfig(i){this._config=i,this._render()}set hass(i){this._hass=i,this._render()}connectedCallback(){_n().then(()=>customElements.whenDefined("ha-form")).then(()=>this._render())}_render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",e=>this._changed(e.detail.value)),this.appendChild(this._form));let i=this._hass;this._form.hass=i,this._form.data={...ro,modes:C,...this._config,rotate:String(this._config.rotate??0)},this._form.schema=vn(i),this._form.computeLabel=e=>w(i,`editor.${e.name}`)}_changed(i){let e={...i};e.rotate!==void 0&&(e.rotate=Number(e.rotate)||0),e.map_height!==void 0&&(e.map_height=Number(e.map_height)||0),Array.isArray(e.modes)&&C.every(t=>e.modes.includes(t))&&e.modes.length===C.length&&delete e.modes;for(let[t,n]of Object.entries(ro))e[t]===n&&delete e[t];for(let t of Object.keys(e)){let n=e[t];(n===""||n===void 0||n===null||Array.isArray(n)&&!n.length)&&delete e[t]}this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};var it="frhome-dreame-card-rooms-feature",ot="frhome-dreame-card-setting-feature",nt="frhome-dreame-card-station-feature",Ft="frhome-dreame-card-setting-feature-editor",qt="frhome-dreame-card-station-feature-editor",yn=["cleaning_mode","suction_level","cleangenius","cleangenius_mode","cleaning_route","wetness_level","water_volume","mop_pad_humidity","mop_pressure","mop_extend_frequency","water_temperature","washing_mode","drying_time","auto_empty_mode","self_clean_frequency","auto_recleaning","auto_rewashing","carpet_cleaning","selected_map"],Vt=S`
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
`,H=class extends z{constructor(){super(...arguments);this._resKey=[]}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config=e}get entityId(){return this.context?.entity_id??this.stateObj?.entity_id}get res(){let e=this.hass,t=[e.entities,e.devices,this.entityId];return(!this._res||t.some((n,r)=>n!==this._resKey[r]))&&(this._res=ee(e,{type:"custom:frhome-dreame-card",entity:this.entityId}),this._resKey=t),this._res}st(e){return e?this.hass?.states[e]:void 0}eid(e){return this.res.global.get(e)}fmt(e,t){try{return this.hass?.formatEntityState?.(e,t)??t??e.state}catch{return t??e.state}}async call(e,t,n){try{await this.hass?.callService(e,t,n)}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:w(this.hass,"error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}shouldUpdate(e){if(!this.hass||!this.entityId)return!1;if(e.size!==1||!e.has("hass"))return!0;let t=e.get("hass");if(!t||De(t,this.hass))return!0;let n=this.res;return[n.vacuum,...n.all].some(r=>!!r&&t.states[r]!==this.hass.states[r])}};H.properties={hass:{attribute:!1},context:{attribute:!1},stateObj:{attribute:!1},_config:{state:!0}};var he=class extends H{constructor(){super(),this._selected=[]}static getStubConfig(){return{type:`custom:${it}`}}willUpdate(){let i=this.hass&&this.entityId?Le(this.st(this.res.vacuum)):void 0;i!==void 0&&(this._floor!==void 0&&i!==this._floor&&(this._selected=[]),this._floor=i)}updated(){Me(this.renderRoot.querySelector(".rooms"))}toggle(i){this._selected=this._selected.includes(i)?this._selected.filter(e=>e!==i):[...this._selected,i]}clean(){!this._selected.length||!this.res.vacuum||(this.call(y,"vacuum_clean_segment",{entity_id:this.res.vacuum,segments:this._selected}),this._selected=[])}render(){let i=ie(this.hass,this.res).filter(n=>!n.hidden);if(!i.length)return m;let e=this._selected.length,t=e===1?w(this.hass,"action.clean_room"):e?w(this.hass,"action.clean_rooms",{n:e}):w(this.hass,"hint.rooms");return d`
      <div class="rooms" role="group" aria-label=${w(this.hass,"mode.rooms")} @wheel=${ce} @scroll=${le}
        @pointerdown=${de} @pointermove=${pe} @pointerup=${T} @pointercancel=${T}>
        ${i.map(n=>{let r=this._selected.indexOf(n.id);return d`<button class="room tinted ${r>=0?"on":""}" aria-pressed=${r>=0?"true":"false"} @click=${()=>this.toggle(n.id)}>
            ${r>=0?d`<span class="order">${r+1}</span>`:d`<ha-icon icon=${n.icon||"mdi:home-outline"}></ha-icon>`}<span>${n.name}</span>
          </button>`})}
      </div>
      <button class="play" ?disabled=${!e} aria-label=${t} title=${t} @click=${()=>this.clean()}><ha-icon icon="mdi:play"></ha-icon></button>
    `}};he.properties={...H.properties,_selected:{state:!0}},he.styles=[Vt,S`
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
    `];var ge=class extends H{constructor(){super(...arguments);this._menu=new B(this,"select-menu")}static getStubConfig(){return{type:`custom:${ot}`,setting:"cleaning_mode"}}static getConfigElement(){return document.createElement(Ft)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._draftTimer)}get entity(){let e=this._config?.setting||"cleaning_mode";return this.st(this.eid(`select.${e}`))??this.st(this.eid(`number.${e}`))}setNumber(e,t){this._draft=t,window.clearTimeout(this._draftTimer),this._draftTimer=window.setTimeout(()=>{this._draft=void 0,this.call("number","set_value",{entity_id:e.entity_id,value:t})},500)}render(){let e=this.entity;if(!L(e))return m;let t=te(e,this.res.deviceName);if(e.entity_id.startsWith("number.")){let s=Number.isFinite(Number(e.attributes.min))?Number(e.attributes.min):0,p=Number.isFinite(Number(e.attributes.max))?Number(e.attributes.max):100,l=Number.isFinite(Number(e.attributes.step))&&Number(e.attributes.step)>0?Number(e.attributes.step):1,u=this._draft??Number(e.state),f=Number.isFinite(u)?Math.min(p,Math.max(s,u)):s,h=e.attributes.unit_of_measurement?` ${e.attributes.unit_of_measurement}`:"";return d`<div class="select tinted number-row">
        <ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon>
        <span class="name">${t}</span>
        <input class="tile-slider" type="range" min=${s} max=${p} step=${l} .value=${String(f)} aria-label=${t}
          @input=${g=>this.setNumber(e,Number(g.target.value))} />
        <span class="value">${f}${h}</span>
      </div>`}let n=e.attributes.options??[],r=this._config?.setting==="selected_map"&&R.has(this.st(this.res.vacuum)?.state??""),a=s=>{s!==e.state&&this.call("select","select_option",{entity_id:e.entity_id,option:s}),this._menu.close()},c=d`<ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon><span class="name">${t}</span><span class="value">${this.fmt(e)}</span><ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>`;return M?d`
      <button class="select tinted" ?disabled=${r} aria-haspopup="listbox" aria-expanded=${this._menu.key?"true":"false"} aria-label=${`${t}: ${this.fmt(e)}`}
        @click=${s=>this._menu.open(e.entity_id,s.currentTarget,s.detail===0)}>${c}</button>
      ${this._menu.render(n.map(s=>d`<button class="menu-option" role="option" aria-selected=${s===e.state?"true":"false"} @click=${()=>a(s)}>
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(e,s)}</span>
        </button>`),"listbox",t)}
    `:d`<label class="select tinted">${c}<select aria-label=${t} ?disabled=${r} .value=${e.state} @change=${s=>a(s.target.value)}>
        ${n.map(s=>d`<option value=${s} ?selected=${s===e.state}>${this.fmt(e,s)}</option>`)}
      </select></label>`}};ge.properties={...H.properties,_draft:{state:!0}},ge.styles=[Vt,Ie,S`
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
    `];var fe=class extends H{static getStubConfig(){return{type:`custom:${nt}`}}static getConfigElement(){return document.createElement(qt)}get buttons(){let e=(this._config?.actions?.length?this._config.actions.map(t=>`button.${t}`):ue).map(t=>this.st(this.eid(t))).filter(t=>!!t&&t.state!=="unavailable");return this._config?.actions?.length?e:e.slice(0,4)}press(i){this.call("button","press",{entity_id:i.entity_id}),this._pressed=i.entity_id,window.clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._pressed=void 0,1500)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer)}render(){let i=this.buttons;return!i.length||!_(this.st(this.res.vacuum))?m:d`${i.map(e=>{let t=te(e,this.res.deviceName);return d`<button class="action tinted ${this._pressed===e.entity_id?"pressed":""}" aria-label=${t} title=${t} @click=${()=>this.press(e)}>
        <ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon>
      </button>`})}`}};fe.properties={...H.properties,_pressed:{state:!0}},fe.styles=[Vt,S`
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
    `];var et=class extends HTMLElement{setConfig(i){this._config=i,this.render()}set hass(i){this._hass=i,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}render(){!this._hass||!this._config||!customElements.get("ha-form")||(this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",i=>{let e={...this._config,...i.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}),this.appendChild(this._form)),this._form.hass=this._hass,this._form.data={setting:"cleaning_mode",...this._config},this._form.schema=[{name:"setting",required:!0,selector:{select:{mode:"dropdown",options:yn.map(i=>({value:i,label:Q(i)}))}}}],this._form.computeLabel=()=>w(this._hass,"editor.setting"))}},tt=class extends HTMLElement{constructor(){super(...arguments);this._optionsKey=[]}setConfig(e){this._config=e,this.render()}set hass(e){this._hass=e,this.render()}set context(e){this._context=e,this.render()}set stateObj(e){this._stateObj=e,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}get entityId(){return this._context?.entity_id??this._stateObj?.entity_id}get stationOptions(){let e=this._hass,t=[e.entities,e.devices,e.language,this.entityId];if(!this._options||t.some((n,r)=>n!==this._optionsKey[r])){let n=ee(e,{type:"custom:frhome-dreame-card",entity:this.entityId}),r=[];for(let a of ue){let c=e.states[n.global.get(a)??""];c&&r.push({value:a.slice(7),label:te(c,n.deviceName)})}this._options=r.length?r:ue.map(a=>({value:a.slice(7),label:Q(a.slice(7))})),this._optionsKey=t}return this._options}render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",n=>this.changed(n.detail.value?.actions)),this.appendChild(this._form));let e=this._config.actions??[],t=[...this.stationOptions];for(let n of e)t.some(r=>r.value===n)||t.push({value:n,label:Q(n)});this._form.hass=this._hass,this._form.data={actions:e},this._form.schema=[{name:"actions",selector:{select:{multiple:!0,mode:"list",options:t}}}],this._form.computeLabel=()=>w(this._hass,"editor.station_actions"),this._form.computeHelper=()=>w(this._hass,"editor.station_actions_helper")}changed(e){let t={...this._config},n=Array.isArray(e)?e.map(String):[];if(n.length){let r=[...this.stationOptions.map(a=>a.value),...this._config?.actions??[]];t.actions=n.sort((a,c)=>r.indexOf(a)-r.indexOf(c))}else delete t.actions;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}};function so(o,i){let e=typeof o?.entity_id=="string"?o.entity_id:i?.entity_id;if(typeof e!="string"||!e.startsWith("vacuum."))return!1;let t=o?.entities?.[e]?.platform;return t===void 0||t===y}var xn="frhome-dreame-card-map";function ao(){let o=window.customElements,i=[[xn,re],[Dt,Qe],[it,he],[ot,ge],[Ft,et],[nt,fe],[qt,tt],[Je,me]];for(let[e,t]of i)o.get(e)||o.define(e,t)}window.customElements.get("home-assistant")||window.customElements.get("hc-main")?ao():Promise.race([window.customElements.whenDefined("home-assistant"),window.customElements.whenDefined("hc-main"),new Promise(o=>setTimeout(o,3e4))]).then(ao);var D=window;D.customCards=D.customCards||[];D.customCards.some(o=>o.type===Je)||D.customCards.push({type:Je,name:"FRHOME Dreame Card",description:"FRHOME fork (L40 Ultra AE / Gen5): interactive vector map, cleaning, station, obstacles and maintenance.",preview:!0,documentationURL:"https://github.com/FRHOME/dreame-vacuum-card"});D.customCardFeatures=D.customCardFeatures||[];for(let o of[{type:it,name:"FRHOME Dreame Card rooms",configurable:!1},{type:ot,name:"FRHOME Dreame Card setting",configurable:!0},{type:nt,name:"FRHOME Dreame Card station",configurable:!0}])D.customCardFeatures.some(i=>i.type===o.type)||D.customCardFeatures.push({...o,supported:so});console.info(`%c FRHOME-DREAME-CARD %c ${Ge} `,"color: #fff; background: #009688; font-weight: 500","");
