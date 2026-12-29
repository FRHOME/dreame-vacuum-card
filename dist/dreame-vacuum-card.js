var Ue=globalThis,Ke=Ue.ShadowRoot&&(Ue.ShadyCSS===void 0||Ue.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,vt=Symbol(),li=new WeakMap,Me=class{constructor(n,e,t){if(this._$cssResult$=!0,t!==vt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(Ke&&n===void 0){let t=e!==void 0&&e.length===1;t&&(n=li.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),t&&li.set(e,n))}return n}toString(){return this.cssText}},di=i=>new Me(typeof i=="string"?i:i+"",void 0,vt),F=(i,...n)=>{let e=i.length===1?i[0]:n.reduce((t,o,s)=>t+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+i[s+1],i[0]);return new Me(e,i,vt)},ui=(i,n)=>{if(Ke)i.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let t=document.createElement("style"),o=Ue.litNonce;o!==void 0&&t.setAttribute("nonce",o),t.textContent=e.cssText,i.appendChild(t)}},yt=Ke?i=>i:i=>i instanceof CSSStyleSheet?(n=>{let e="";for(let t of n.cssRules)e+=t.cssText;return di(e)})(i):i;var{is:Gn,defineProperty:Xn,getOwnPropertyDescriptor:Jn,getOwnPropertyNames:Qn,getOwnPropertySymbols:eo,getPrototypeOf:to}=Object,Be=globalThis,pi=Be.trustedTypes,io=pi?pi.emptyScript:"",no=Be.reactiveElementPolyfillSupport,Re=(i,n)=>i,xt={toAttribute(i,n){switch(n){case Boolean:i=i?io:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,n){let e=i;switch(n){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},hi=(i,n)=>!Gn(i,n),mi={attribute:!0,type:String,converter:xt,reflect:!1,useDefault:!1,hasChanged:hi};Symbol.metadata??=Symbol("metadata"),Be.litPropertyMetadata??=new WeakMap;var W=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=mi){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let t=Symbol(),o=this.getPropertyDescriptor(n,t,e);o!==void 0&&Xn(this.prototype,n,o)}}static getPropertyDescriptor(n,e,t){let{get:o,set:s}=Jn(this.prototype,n)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let c=o?.call(this);s?.call(this,r),this.requestUpdate(n,c,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??mi}static _$Ei(){if(this.hasOwnProperty(Re("elementProperties")))return;let n=to(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(Re("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Re("properties"))){let e=this.properties,t=[...Qn(e),...eo(e)];for(let o of t)this.createProperty(o,e[o])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[t,o]of e)this.elementProperties.set(t,o)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let o=this._$Eu(e,t);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let t=new Set(n.flat(1/0).reverse());for(let o of t)e.unshift(yt(o))}else n!==void 0&&e.push(yt(n));return e}static _$Eu(n,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(n.set(t,this[t]),delete this[t]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ui(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,t){this._$AK(n,t)}_$ET(n,e){let t=this.constructor.elementProperties.get(n),o=this.constructor._$Eu(n,t);if(o!==void 0&&t.reflect===!0){let s=(t.converter?.toAttribute!==void 0?t.converter:xt).toAttribute(e,t.type);this._$Em=n,s==null?this.removeAttribute(o):this.setAttribute(o,s),this._$Em=null}}_$AK(n,e){let t=this.constructor,o=t._$Eh.get(n);if(o!==void 0&&this._$Em!==o){let s=t.getPropertyOptions(o),r=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:xt;this._$Em=o;let c=r.fromAttribute(e,s.type);this[o]=c??this._$Ej?.get(o)??c,this._$Em=null}}requestUpdate(n,e,t,o=!1,s){if(n!==void 0){let r=this.constructor;if(o===!1&&(s=this[n]),t??=r.getPropertyOptions(n),!((t.hasChanged??hi)(s,e)||t.useDefault&&t.reflect&&s===this._$Ej?.get(n)&&!this.hasAttribute(r._$Eu(n,t))))return;this.C(n,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:t,reflect:o,wrapped:s},r){t&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,r??e??this[n]),s!==!0||r!==void 0)||(this._$AL.has(n)||(this.hasUpdated||t||(e=void 0),this._$AL.set(n,e)),o===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,s]of this._$Ep)this[o]=s;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[o,s]of t){let{wrapped:r}=s,c=this[o];r!==!0||this._$AL.has(o)||c===void 0||this.C(o,void 0,s,c)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw n=!1,this._$EM(),t}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};W.elementStyles=[],W.shadowRootOptions={mode:"open"},W[Re("elementProperties")]=new Map,W[Re("finalized")]=new Map,no?.({ReactiveElement:W}),(Be.reactiveElementVersions??=[]).push("2.1.2");var Et=globalThis,gi=i=>i,We=Et.trustedTypes,fi=We?We.createPolicy("lit-html",{createHTML:i=>i}):void 0,wi="$lit$",X=`lit$${Math.random().toFixed(9).slice(2)}$`,$i="?"+X,oo=`<${$i}>`,te=document,Ce=()=>te.createComment(""),Ne=i=>i===null||typeof i!="object"&&typeof i!="function",Mt=Array.isArray,so=i=>Mt(i)||typeof i?.[Symbol.iterator]=="function",wt=`[ 	
\f\r]`,Te=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,bi=/-->/g,_i=/>/g,Q=RegExp(`>|${wt}(?:([^\\s"'>=/]+)(${wt}*=${wt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),vi=/'/g,yi=/"/g,ki=/^(?:script|style|textarea|title)$/i,Rt=i=>(n,...e)=>({_$litType$:i,strings:n,values:e}),u=Rt(1),R=Rt(2),ks=Rt(3),ie=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),xi=new WeakMap,ee=te.createTreeWalker(te,129);function Si(i,n){if(!Mt(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return fi!==void 0?fi.createHTML(n):n}var ro=(i,n)=>{let e=i.length-1,t=[],o,s=n===2?"<svg>":n===3?"<math>":"",r=Te;for(let c=0;c<e;c++){let a=i[c],l,d,m=-1,g=0;for(;g<a.length&&(r.lastIndex=g,d=r.exec(a),d!==null);)g=r.lastIndex,r===Te?d[1]==="!--"?r=bi:d[1]!==void 0?r=_i:d[2]!==void 0?(ki.test(d[2])&&(o=RegExp("</"+d[2],"g")),r=Q):d[3]!==void 0&&(r=Q):r===Q?d[0]===">"?(r=o??Te,m=-1):d[1]===void 0?m=-2:(m=r.lastIndex-d[2].length,l=d[1],r=d[3]===void 0?Q:d[3]==='"'?yi:vi):r===yi||r===vi?r=Q:r===bi||r===_i?r=Te:(r=Q,o=void 0);let f=r===Q&&i[c+1].startsWith("/>")?" ":"";s+=r===Te?a+oo:m>=0?(t.push(l),a.slice(0,m)+wi+a.slice(m)+X+f):a+X+(m===-2?c:f)}return[Si(i,s+(i[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),t]},Pe=class i{constructor({strings:n,_$litType$:e},t){let o;this.parts=[];let s=0,r=0,c=n.length-1,a=this.parts,[l,d]=ro(n,e);if(this.el=i.createElement(l,t),ee.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(o=ee.nextNode())!==null&&a.length<c;){if(o.nodeType===1){if(o.hasAttributes())for(let m of o.getAttributeNames())if(m.endsWith(wi)){let g=d[r++],f=o.getAttribute(m).split(X),h=/([.?@])?(.*)/.exec(g);a.push({type:1,index:s,name:h[2],strings:f,ctor:h[1]==="."?kt:h[1]==="?"?St:h[1]==="@"?zt:le}),o.removeAttribute(m)}else m.startsWith(X)&&(a.push({type:6,index:s}),o.removeAttribute(m));if(ki.test(o.tagName)){let m=o.textContent.split(X),g=m.length-1;if(g>0){o.textContent=We?We.emptyScript:"";for(let f=0;f<g;f++)o.append(m[f],Ce()),ee.nextNode(),a.push({type:2,index:++s});o.append(m[g],Ce())}}}else if(o.nodeType===8)if(o.data===$i)a.push({type:2,index:s});else{let m=-1;for(;(m=o.data.indexOf(X,m+1))!==-1;)a.push({type:7,index:s}),m+=X.length-1}s++}}static createElement(n,e){let t=te.createElement("template");return t.innerHTML=n,t}};function ce(i,n,e=i,t){if(n===ie)return n;let o=t!==void 0?e._$Co?.[t]:e._$Cl,s=Ne(n)?void 0:n._$litDirective$;return o?.constructor!==s&&(o?._$AO?.(!1),s===void 0?o=void 0:(o=new s(i),o._$AT(i,e,t)),t!==void 0?(e._$Co??=[])[t]=o:e._$Cl=o),o!==void 0&&(n=ce(i,o._$AS(i,n.values),o,t)),n}var $t=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:t}=this._$AD,o=(n?.creationScope??te).importNode(e,!0);ee.currentNode=o;let s=ee.nextNode(),r=0,c=0,a=t[0];for(;a!==void 0;){if(r===a.index){let l;a.type===2?l=new He(s,s.nextSibling,this,n):a.type===1?l=new a.ctor(s,a.name,a.strings,this,n):a.type===6&&(l=new At(s,this,n)),this._$AV.push(l),a=t[++c]}r!==a?.index&&(s=ee.nextNode(),r++)}return ee.currentNode=te,o}p(n){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(n,t,e),e+=t.strings.length-2):t._$AI(n[e])),e++}},He=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,t,o){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=t,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=ce(this,n,e),Ne(n)?n===p||n==null||n===""?(this._$AH!==p&&this._$AR(),this._$AH=p):n!==this._$AH&&n!==ie&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):so(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==p&&Ne(this._$AH)?this._$AA.nextSibling.data=n:this.T(te.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:t}=n,o=typeof t=="number"?this._$AC(n):(t.el===void 0&&(t.el=Pe.createElement(Si(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===o)this._$AH.p(e);else{let s=new $t(o,this),r=s.u(this.options);s.p(e),this.T(r),this._$AH=s}}_$AC(n){let e=xi.get(n.strings);return e===void 0&&xi.set(n.strings,e=new Pe(n)),e}k(n){Mt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,o=0;for(let s of n)o===e.length?e.push(t=new i(this.O(Ce()),this.O(Ce()),this,this.options)):t=e[o],t._$AI(s),o++;o<e.length&&(this._$AR(t&&t._$AB.nextSibling,o),e.length=o)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let t=gi(n).nextSibling;gi(n).remove(),n=t}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},le=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,t,o,s){this.type=1,this._$AH=p,this._$AN=void 0,this.element=n,this.name=e,this._$AM=o,this.options=s,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=p}_$AI(n,e=this,t,o){let s=this.strings,r=!1;if(s===void 0)n=ce(this,n,e,0),r=!Ne(n)||n!==this._$AH&&n!==ie,r&&(this._$AH=n);else{let c=n,a,l;for(n=s[0],a=0;a<s.length-1;a++)l=ce(this,c[t+a],e,a),l===ie&&(l=this._$AH[a]),r||=!Ne(l)||l!==this._$AH[a],l===p?n=p:n!==p&&(n+=(l??"")+s[a+1]),this._$AH[a]=l}r&&!o&&this.j(n)}j(n){n===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},kt=class extends le{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===p?void 0:n}},St=class extends le{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==p)}},zt=class extends le{constructor(n,e,t,o,s){super(n,e,t,o,s),this.type=5}_$AI(n,e=this){if((n=ce(this,n,e,0)??p)===ie)return;let t=this._$AH,o=n===p&&t!==p||n.capture!==t.capture||n.once!==t.once||n.passive!==t.passive,s=n!==p&&(t===p||o);o&&this.element.removeEventListener(this.name,this,t),s&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},At=class{constructor(n,e,t){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(n){ce(this,n)}};var ao=Et.litHtmlPolyfillSupport;ao?.(Pe,He),(Et.litHtmlVersions??=[]).push("3.3.3");var zi=(i,n,e)=>{let t=e?.renderBefore??n,o=t._$litPart$;if(o===void 0){let s=e?.renderBefore??null;t._$litPart$=o=new He(n.insertBefore(Ce(),s),s,void 0,e??{})}return o._$AI(i),o};var Tt=globalThis,O=class extends W{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=zi(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ie}};O._$litElement$=!0,O.finalized=!0,Tt.litElementHydrateSupport?.({LitElement:O});var co=Tt.litElementPolyfillSupport;co?.({LitElement:O});(Tt.litElementVersions??=[]).push("4.2.2");var Ai=F`
  :host {
    display: block;
    --card-font: var(--primary-font-family, -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", "Segoe UI", Roboto, sans-serif);
    --card-accent: var(--primary-color, #0A84FF);
    --tile-color: var(--state-inactive-color, #8E8E93);
    --surface: var(--card-background-color, #1C1C1E);
    --surface-2: var(--maison-surface-2, color-mix(in srgb, var(--primary-text-color, #fff) 6%, var(--surface)));
    --map-bg: var(--maison-surface-2, color-mix(in srgb, var(--primary-text-color, #fff) 6%, var(--primary-background-color, #12151E)));
    --fill: var(--maison-fill, rgba(118, 118, 128, 0.20));
    --fill-strong: color-mix(in srgb, var(--primary-text-color, #fff) 10%, var(--fill));
    --hairline: var(--maison-border, color-mix(in srgb, var(--primary-text-color, #fff) 10%, transparent));
    --radius: 16px;
    --radius-sm: 12px;
  }
  ha-card {
    height: 100%;
    overflow: hidden;
    border-radius: var(--ha-card-border-radius, 22px);
    background: var(--ha-card-background, var(--surface));
    border: var(--ha-card-border-width, 0px) solid var(--ha-card-border-color, transparent);
    box-shadow: var(--ha-card-box-shadow, none);
  }
  .card {
    padding: 0 12px 12px;
    container-type: inline-size;
    font-family: var(--card-font);
    color: var(--primary-text-color);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  .layout {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  @container (min-width: 560px) {
    .card {
      padding: 0 16px 16px;
    }
    .layout {
      gap: 12px;
    }
  }
  /* Responsive full / short label pair */
  .lbl-short {
    display: none;
  }
  @container (max-width: 479px) {
    .lbl-full {
      display: none;
    }
    .lbl-short {
      display: inline;
    }
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    margin: 0;
    padding: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: transform 110ms ease, background 150ms ease, color 150ms ease, opacity 150ms ease;
  }
  button:active:not(:disabled) {
    transform: scale(0.97);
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
    -webkit-tap-highlight-color: transparent;
  }
  [role="button"]:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--card-accent);
    outline-offset: 2px;
    border-radius: var(--radius-sm);
  }

  /* ---------------------------------------------------------- header (Apple Home tile) */
  .tile {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 60px;
    padding: 14px 2px 0;
    box-sizing: border-box;
  }
  .tile-main {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    border-radius: var(--radius-sm);
  }
  .tile-icon {
    position: relative;
    flex: none;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    color: var(--tile-color);
    --mdc-icon-size: 22px;
  }
  .tile-icon::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--tile-color);
    opacity: 0.22;
    transition: opacity 180ms ease;
  }
  @media (hover: hover) and (pointer: fine) {
    .tile-main:hover .tile-icon::before {
      opacity: 0.32;
    }
  }
  .tile-icon > * {
    position: relative;
  }
  .tile-icon .badge {
    position: absolute;
    top: -2px;
    right: -2px;
    width: 17px;
    height: 17px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--error-color, #FF453A);
    color: #fff;
    --mdc-icon-size: 11px;
    box-shadow: 0 0 0 2px var(--surface);
  }
  .tile-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .primary,
  .secondary {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .primary {
    font-size: 17px;
    font-weight: 700;
    line-height: 21px;
    letter-spacing: -0.3px;
  }
  .secondary {
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    font-size: 13px;
    font-weight: 500;
    line-height: 17px;
    color: var(--secondary-text-color);
  }
  .secondary-text {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .secondary.cg {
    color: var(--card-accent);
    font-weight: 600;
  }
  .cg-ico {
    flex: none;
    --mdc-icon-size: 14px;
  }
  .battery {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    height: 32px;
    padding: 0 11px 0 8px;
    box-sizing: border-box;
    border-radius: 999px;
    background: var(--fill);
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    --mdc-icon-size: 17px;
  }
  .battery ha-icon {
    color: var(--battery-color, var(--secondary-text-color));
  }

  /* ---------------------------------------------------------- alerts */
  .alerts {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .alert {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 14px;
    border-radius: var(--radius);
    overflow: hidden;
    --alert-color: var(--info-color, #0A84FF);
  }
  .alert::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--alert-color);
    opacity: 0.16;
    pointer-events: none;
  }
  .alert > * {
    position: relative;
  }
  .alert > ha-icon {
    flex: none;
    color: var(--alert-color);
    --mdc-icon-size: 20px;
  }
  .alert-text {
    flex: 1;
    min-width: 0;
    font-size: 13px;
    line-height: 18px;
  }
  .alert-title {
    font-weight: 600;
    color: var(--alert-color);
  }
  .alert.warning {
    --alert-color: var(--warning-color, #FF9F0A);
  }
  .alert.error {
    --alert-color: var(--error-color, #FF453A);
  }
  .alert .text-button {
    align-self: center;
  }

  /* ---------------------------------------------------------- chips (iOS pills) */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .chip {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 34px;
    padding: 0 13px 0 10px;
    box-sizing: border-box;
    border-radius: 999px;
    border: none;
    background: var(--fill);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.2;
    white-space: nowrap;
    color: var(--primary-text-color);
    --mdc-icon-size: 17px;
    overflow: hidden;
  }
  .chip ha-icon {
    color: var(--chip-color, var(--secondary-text-color));
  }
  .chip .label {
    color: var(--secondary-text-color);
    font-weight: 500;
  }
  .chip.active,
  .chip[aria-pressed="true"],
  .dialog-tabs .chip[aria-selected="true"] {
    background: color-mix(in srgb, var(--chip-color, var(--card-accent)) 22%, var(--surface));
    color: var(--chip-color, var(--card-accent));
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--chip-color, var(--card-accent)) 42%, transparent);
  }
  .chip.active ha-icon,
  .chip[aria-pressed="true"] ha-icon,
  .dialog-tabs .chip[aria-selected="true"] ha-icon {
    color: var(--chip-color, var(--card-accent));
  }
  .chip > * {
    position: relative;
  }
  @media (hover: hover) and (pointer: fine) {
    button.chip:hover {
      background: var(--fill-strong);
    }
    button.chip.active:hover,
    button.chip[aria-pressed="true"]:hover {
      background: color-mix(in srgb, var(--chip-color, var(--card-accent)) 28%, var(--surface));
    }
  }

  /* ---------------------------------------------------------- status & live progress bar */
  .status {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .live-bar {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 38px;
    padding: 0 12px 2px;
    border-radius: 14px;
    background: var(--fill);
    overflow: hidden;
  }
  .live-metrics {
    flex: none;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .live-stat {
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    color: var(--primary-text-color);
    padding: 4px 2px;
    border-radius: 6px;
  }
  @media (hover: hover) and (pointer: fine) {
    .live-stat:hover {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
  }
  .live-stat.accent {
    color: var(--card-accent);
    font-weight: 700;
  }
  .live-sep {
    color: var(--secondary-text-color);
    opacity: 0.55;
    font-size: 12px;
  }
  .live-room {
    flex: 0 1 auto;
    min-width: 0;
    max-width: 48%;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 8px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--surface) 64%, transparent);
    font-size: 12.5px;
    font-weight: 600;
    color: var(--primary-text-color);
    white-space: nowrap;
    overflow: hidden;
  }
  .live-room span:last-child {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .live-room-dot {
    flex: none;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--success-color, #30D158);
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--success-color, #30D158) 32%, transparent);
  }
  .live-progress {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2.5px;
    background: color-mix(in srgb, var(--card-accent) 18%, transparent);
  }
  .live-progress-fill {
    height: 100%;
    background: var(--card-accent);
    transition: width 320ms ease;
  }

  /* ---------------------------------------------------------- map card (non-overlapping top/canvas/foot) */
  .map-wrap {
    display: flex;
    flex-direction: column;
    border-radius: 20px;
    overflow: hidden;
    background: var(--map-bg);
    box-shadow: inset 0 0 0 0.5px var(--hairline);
  }
  .map-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    padding: 8px 10px;
    border-bottom: 0.5px solid var(--hairline);
  }
  .map-head-start,
  .map-head-end {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .map-head .chip {
    height: 32px;
    padding: 0 11px 0 9px;
    font-size: 12.5px;
    --mdc-icon-size: 16px;
    background: color-mix(in srgb, var(--surface) 72%, transparent);
    box-shadow: inset 0 0 0 0.5px var(--hairline);
  }
  .map-head .chip.active {
    background: color-mix(in srgb, var(--card-accent) 20%, var(--surface));
    color: var(--card-accent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--card-accent) 42%, transparent);
  }
  .map-canvas {
    position: relative;
    width: 100%;
    height: clamp(195px, calc(100cqw / var(--map-aspect, 1.25)), 270px);
  }
  @container (min-width: 560px) {
    .map-canvas {
      height: clamp(260px, calc(100cqw / var(--map-aspect, 1.25)), 420px);
    }
  }
  frhome-dreame-card-map {
    width: 100%;
    height: 100%;
  }
  .map-foot {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 8px 10px;
    border-top: 0.5px solid var(--hairline);
  }
  .map-hint {
    font-size: 12.5px;
    font-weight: 500;
    line-height: 17px;
    color: var(--secondary-text-color);
    padding: 2px 2px;
  }
  .map-sel-tools {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }
  .map-sel-tools .chip {
    height: 30px;
    padding: 0 10px 0 8px;
    font-size: 12px;
    --mdc-icon-size: 15px;
    background: color-mix(in srgb, var(--surface) 72%, transparent);
    box-shadow: inset 0 0 0 0.5px var(--hairline);
  }
  .map-sel-tools .clear-chip {
    margin-left: auto;
    color: var(--secondary-text-color);
  }
  .chip.floor {
    position: relative;
    max-width: 160px;
    padding-right: 7px;
  }
  .chip.floor .chip-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chip.floor .chevron {
    flex: none;
    margin-left: -2px;
    color: var(--secondary-text-color);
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
  /* Bottom room strip: clean horizontal pill bar outside the map canvas */
  .map-rooms {
    display: flex;
    gap: 6px;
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
  .map-rooms[data-dragging],
  .map-rooms[data-dragging] * {
    cursor: grabbing;
  }
  .map-rooms[data-more-start] {
    --fade-start: 24px;
  }
  .map-rooms[data-more-end] {
    --fade-end: 24px;
  }
  .map-rooms::-webkit-scrollbar {
    display: none;
  }
  .map-rooms .chip {
    flex: none;
    height: 32px;
    padding: 0 11px 0 9px;
    font-size: 12.5px;
    --mdc-icon-size: 16px;
    background: color-mix(in srgb, var(--surface) 76%, transparent);
    box-shadow: inset 0 0 0 0.5px var(--hairline);
  }
  .map-rooms .chip[aria-pressed="true"],
  .map-rooms .chip[aria-current="true"] {
    background: var(--card-accent);
    color: #fff;
    box-shadow: 0 2px 10px color-mix(in srgb, var(--card-accent) 36%, transparent);
  }
  .map-rooms .chip[aria-pressed="true"] ha-icon,
  .map-rooms .chip[aria-current="true"] ha-icon {
    color: #fff;
  }
  .map-rooms .strip-label {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 32px;
    padding: 0 10px 0 8px;
    box-sizing: border-box;
    border-radius: 999px;
    background: color-mix(in srgb, var(--surface) 64%, transparent);
    box-shadow: inset 0 0 0 0.5px var(--hairline);
    font-size: 12px;
    font-weight: 600;
    color: var(--secondary-text-color);
    --mdc-icon-size: 15px;
  }
  @container (max-width: 480px) {
    .map-rooms .strip-label {
      padding: 0 8px;
    }
    .map-rooms .strip-label span {
      display: none;
    }
  }
  .map-rooms .chip.queued {
    background: color-mix(in srgb, var(--chip-color, var(--card-accent)) 20%, var(--surface));
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--chip-color, var(--card-accent)) 45%, transparent);
  }
  .map-rooms .chip.done {
    opacity: 0.72;
  }
  .map-rooms .chip.done .order {
    background: var(--success-color, #30D158);
    color: #fff;
  }
  .map-rooms .order.check {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    width: 18px;
    --mdc-icon-size: 12px;
  }
  .map-rooms .order.check ha-icon {
    color: currentColor;
  }
  .rooms .chip[aria-pressed="true"] {
    background: var(--card-accent);
    color: #fff;
    box-shadow: none;
  }
  .rooms .order,
  .map-rooms .order {
    flex: none;
    min-width: 18px;
    height: 18px;
    padding: 0 4px;
    box-sizing: border-box;
    border-radius: 9px;
    background: var(--card-accent);
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    line-height: 18px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .map-rooms .chip[aria-pressed="true"] .order,
  .map-rooms .chip[aria-current="true"] .order,
  .rooms .chip[aria-pressed="true"] .order {
    background: #fff;
    color: var(--card-accent);
  }
  .map-placeholder {
    position: relative;
    min-height: 160px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 16px;
    text-align: center;
    color: var(--secondary-text-color);
    font-size: 13px;
    --mdc-icon-size: 32px;
  }
  .map-note {
    font-size: 12px;
    color: var(--secondary-text-color);
  }

  /* ---------------------------------------------------------- iOS segmented modes */
  .segmented {
    position: relative;
    display: flex;
    gap: 3px;
    padding: 3px;
    height: 44px;
    box-sizing: border-box;
    border-radius: 14px;
    background: var(--fill);
  }
  .option {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    padding: 0 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border-radius: 11px;
    font-size: 13px;
    font-weight: 600;
    color: var(--secondary-text-color);
    --mdc-icon-size: 18px;
    transition: background 140ms ease, color 140ms ease, box-shadow 140ms ease, transform 100ms ease;
  }
  @media (hover: hover) and (pointer: fine) {
    .option:hover:not([aria-checked="true"]) {
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  .option[aria-checked="true"] {
    background: var(--card-accent);
    color: #fff;
    box-shadow: 0 2px 10px color-mix(in srgb, var(--card-accent) 34%, transparent);
  }
  .option span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  @container (max-width: 479px) {
    .segmented {
      height: 50px;
    }
    .option {
      flex-direction: column;
      gap: 2px;
      padding: 4px 2px;
      font-size: 10.5px;
      line-height: 12px;
      --mdc-icon-size: 17px;
    }
  }

  /* ---------------------------------------------------------- quick settings (borderless iOS tiles & compact live summary) */
  .quick {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  @container (min-width: 560px) {
    .quick {
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    }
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
    gap: 2px;
    min-width: 0;
    min-height: 50px;
    padding: 6px 12px;
    box-sizing: border-box;
    border-radius: var(--radius);
    background: var(--fill);
    overflow: hidden;
    transition: background 150ms ease;
  }
  @container (max-width: 559px) {
    .quick-item:has(.slider) {
      grid-column: 1 / -1;
    }
  }
  @media (hover: hover) and (pointer: fine) {
    .quick-item:hover {
      background: var(--fill-strong);
    }
  }
  .quick-item:has(:focus-visible) {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .quick-item > * {
    position: relative;
  }
  .quick-label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.2px;
    color: var(--secondary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .quick-summary {
    display: flex;
    align-items: center;
    gap: 11px;
    width: 100%;
    min-height: 52px;
    padding: 9px 12px;
    box-sizing: border-box;
    border-radius: var(--radius);
    background: var(--fill);
    text-align: start;
  }
  .quick-summary.accent {
    background: color-mix(in srgb, var(--card-accent) 14%, var(--surface));
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--card-accent) 32%, transparent);
  }
  @media (hover: hover) and (pointer: fine) {
    .quick-summary:hover {
      background: var(--fill-strong);
    }
    .quick-summary.accent:hover {
      background: color-mix(in srgb, var(--card-accent) 20%, var(--surface));
    }
  }
  .quick-summary-ico {
    flex: none;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: color-mix(in srgb, var(--card-accent) 18%, transparent);
    color: var(--card-accent);
    --mdc-icon-size: 18px;
  }
  .quick-summary-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .quick-summary-title {
    font-size: 13.5px;
    font-weight: 700;
    color: var(--primary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .quick-summary.accent .quick-summary-title {
    color: var(--card-accent);
  }
  .quick-summary-sub {
    font-size: 12px;
    font-weight: 500;
    color: var(--secondary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .quick-summary-end {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--secondary-text-color);
  }
  .quick-lock {
    flex: none;
    opacity: 0.6;
    --mdc-icon-size: 14px;
  }
  .quick-chev {
    flex: none;
    opacity: 0.55;
    --mdc-icon-size: 18px;
  }
  .quick-item > .pill {
    position: static;
    max-width: 100%;
    height: 22px;
    padding: 0;
    background: none;
    justify-content: flex-start;
    text-align: start;
  }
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
  .quick-item .pill-value {
    font-size: 14px;
    font-weight: 600;
    letter-spacing: -0.1px;
  }
  .quick-item .stepper {
    height: 24px;
    background: none;
    justify-content: space-between;
  }
  .quick-item .stepper button {
    width: 28px;
    height: 24px;
  }
  .quick-item .slider {
    flex: none;
    height: 24px;
    gap: 8px;
  }
  .quick-item .slider input {
    min-width: 0;
    margin: 0;
  }
  .quick-item .slider-value {
    min-width: 24px;
    font-size: 14px;
    font-weight: 600;
    color: var(--primary-text-color);
    white-space: nowrap;
  }
  .slider-value.wide {
    min-width: 72px;
    white-space: nowrap;
  }
  .quick-note {
    grid-column: 1 / -1;
  }

  /* ---------------------------------------------------------- shortcuts strip */
  .shortcuts-strip {
    display: flex;
    gap: 8px;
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

  /* ---------------------------------------------------------- action buttons (Apple squircle) */
  .actions-wrap {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .live-apply-row,
  .actions {
    display: flex;
    gap: 8px;
  }
  .button {
    position: relative;
    overflow: hidden;
    z-index: 0;
    flex: 1 1 0;
    min-width: 0;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0 14px;
    border-radius: 14px;
    background: var(--fill);
    font-size: 14px;
    font-weight: 600;
    letter-spacing: -0.1px;
    color: var(--primary-text-color);
    --mdc-icon-size: 20px;
  }
  @media (hover: hover) and (pointer: fine) {
    .button:hover:not(:disabled) {
      background: var(--fill-strong);
    }
  }
  .button.primary {
    flex: 1 1 0;
    background: var(--card-accent);
    color: #fff;
    box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.24), 0 4px 14px color-mix(in srgb, var(--card-accent) 32%, transparent);
  }
  .button.live-apply {
    flex: 1 1 0;
    background: color-mix(in srgb, var(--success-color, #30D158) 22%, var(--surface));
    color: var(--success-color, #30D158);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--success-color, #30D158) 48%, transparent);
  }
  @media (hover: hover) and (pointer: fine) {
    .button.live-apply:hover:not(:disabled) {
      background: color-mix(in srgb, var(--success-color, #30D158) 30%, var(--surface));
    }
  }
  .button.live-cancel {
    color: var(--secondary-text-color);
  }
  @media (hover: hover) and (pointer: fine) {
    .button.primary:hover:not(:disabled) {
      background: color-mix(in srgb, #fff 8%, var(--card-accent));
    }
  }
  .button.icon {
    flex: 0 0 44px;
    padding: 0;
  }
  @container (max-width: 579px) {
    .button.wide-only {
      display: none;
    }
  }
  .button:disabled {
    color: var(--disabled-text-color, rgba(235, 235, 245, 0.30));
    opacity: 0.65;
  }
  .button.primary:disabled {
    background: var(--fill);
    color: var(--secondary-text-color);
    box-shadow: none;
    opacity: 0.7;
  }
  .button span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* ---------------------------------------------------------- menu (iOS navigation tiles) */
  .menu {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 6px;
  }
  @container (max-width: 559px) {
    .menu {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .menu-item {
      background: var(--fill);
    }
  }
  .menu-item {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    padding: 9px 4px 8px;
    border-radius: 14px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: -0.05px;
    color: var(--secondary-text-color);
    --mdc-icon-size: 20px;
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
      background: var(--fill);
      color: var(--primary-text-color);
    }
  }
  .menu-item .dot {
    position: absolute;
    top: 6px;
    right: calc(50% - 17px);
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--warning-color, #FF9F0A);
    box-shadow: 0 0 0 2px var(--surface);
  }

  /* ---------------------------------------------------------- dialog (iOS / visionOS sheet) */
  dialog {
    width: min(580px, calc(100vw - 24px));
    max-height: min(86vh, 780px);
    padding: 0;
    border: none;
    overflow: hidden;
    border-radius: var(--ha-dialog-border-radius, 28px);
    background: var(--ha-dialog-surface-background, var(--surface));
    color: var(--primary-text-color);
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.52), inset 0 0 0 0.5px rgba(255, 255, 255, 0.12);
    font-family: var(--card-font);
    -webkit-font-smoothing: antialiased;
  }
  dialog.tabbed {
    height: min(82vh, 740px);
  }
  dialog[open] {
    display: flex;
    flex-direction: column;
    animation: dialog-in 220ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  dialog::backdrop {
    background: rgba(0, 0, 0, 0.52);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }
  @keyframes dialog-in {
    from {
      opacity: 0;
      transform: translateY(18px) scale(0.97);
    }
  }
  .dialog-header,
  .dialog-tabs {
    flex: none;
  }
  .dialog-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 18px 18px 10px 22px;
  }
  .dialog-header .icon-button {
    width: 34px;
    height: 34px;
    background: var(--fill);
    --mdc-icon-size: 20px;
  }
  .dialog-title {
    flex: 1;
    margin: 0;
    font-size: 21px;
    line-height: 1.2;
    font-weight: 700;
    letter-spacing: -0.4px;
  }
  .icon-button {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    --mdc-icon-size: 22px;
  }
  @media (hover: hover) and (pointer: fine) {
    .icon-button:hover {
      background: var(--fill-strong);
      color: var(--primary-text-color);
    }
  }
  .dialog-content {
    flex: 1;
    overflow: auto;
    padding: 4px 20px 22px;
    overscroll-behavior: contain;
  }
  .dialog-tabs {
    position: relative;
    display: flex;
    gap: 6px;
    padding: 4px 18px 12px;
    overflow-x: auto;
    scrollbar-width: none;
    border-bottom: 0.5px solid var(--hairline);
  }
  .dialog-tabs .chip {
    flex: none;
    height: 32px;
    font-size: 12.5px;
  }
  @media (max-width: 870px), (max-height: 500px) {
    dialog {
      width: 100vw;
      max-width: 100vw;
      margin: auto 0 0;
      max-height: 92vh;
      border-radius: 26px 26px 0 0;
      padding-bottom: var(--safe-area-inset-bottom, 0px);
    }
    dialog.tabbed {
      height: 86vh;
      height: 86dvh;
    }
    @keyframes dialog-in {
      from {
        transform: translateY(40px);
        opacity: 0;
      }
    }
  }

  /* ---------------------------------------------------------- sheet content (iOS Inset Grouped Lists) */
  .group,
  .dialog-content > .alert {
    margin-top: 16px;
  }
  .group-title {
    margin: 0 0 7px 6px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .group-rows {
    display: flex;
    flex-direction: column;
    background: var(--fill);
    border-radius: var(--radius);
    padding: 0 14px;
    overflow: hidden;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 50px;
    border-bottom: 0.5px solid var(--hairline);
  }
  .group-rows > .row:last-child {
    border-bottom: none;
  }
  .row-head {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 44px;
  }
  .row-icon {
    flex: none;
    color: var(--card-accent);
    --mdc-icon-size: 21px;
  }
  .row-name {
    font-size: 14.5px;
    font-weight: 500;
    line-height: 20px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .row-value {
    flex: none;
    max-width: 50%;
    text-align: end;
    font-size: 14px;
    font-weight: 500;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .note,
  .empty {
    margin: 8px 6px;
    font-size: 12.5px;
    line-height: 17px;
    color: var(--secondary-text-color);
  }

  /* select pill */
  .pill {
    position: relative;
    flex: none;
    max-width: 55%;
    height: 34px;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 0 8px 0 12px;
    box-sizing: border-box;
    border-radius: 10px;
    background: color-mix(in srgb, var(--surface) 60%, transparent);
    overflow: hidden;
    cursor: pointer;
    --mdc-icon-size: 18px;
  }
  @media (hover: hover) and (pointer: fine) {
    .pill:hover {
      background: color-mix(in srgb, var(--surface) 82%, transparent);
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
    font-size: 13px;
    font-weight: 600;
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

  /* true iOS toggle switch (46x28, Apple Green #30D158 when ON) */
  .toggle {
    position: relative;
    flex: none;
    width: 46px;
    height: 28px;
    border-radius: 999px;
    background: rgba(120, 120, 128, 0.36);
    transition: background 180ms ease;
  }
  .toggle:active:not(:disabled) {
    transform: none;
  }
  .toggle-thumb {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.28);
    transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .toggle.on {
    background: var(--success-color, #30D158);
  }
  .toggle.on .toggle-thumb {
    transform: translateX(18px);
    background: #ffffff;
  }

  /* stepper and slider */
  .stepper {
    position: relative;
    flex: none;
    display: flex;
    align-items: center;
    gap: 2px;
    height: 34px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--surface) 60%, transparent);
    overflow: hidden;
  }
  .stepper > * {
    position: relative;
  }
  .stepper button {
    width: 34px;
    height: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    --mdc-icon-size: 18px;
  }
  @media (hover: hover) and (pointer: fine) {
    .stepper button:hover:not(:disabled) {
      background: var(--fill);
    }
  }
  .stepper button:disabled {
    color: var(--disabled-text-color, rgba(235, 235, 245, 0.30));
  }
  .stepper-value {
    min-width: 40px;
    text-align: center;
    font-size: 14px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .slider {
    flex: 0 1 220px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .slider input {
    flex: 1;
    min-width: 80px;
    accent-color: var(--card-accent);
  }
  .slider-value {
    min-width: 44px;
    text-align: end;
    font-size: 13px;
    font-weight: 600;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .time {
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--surface) 60%, transparent);
    border: none;
    border-radius: 10px;
    padding: 6px 10px;
    color-scheme: light dark;
  }

  /* text buttons */
  .text-button {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-height: 34px;
    min-width: 34px;
    justify-content: center;
    padding: 0 12px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
    color: var(--card-accent);
    --mdc-icon-size: 18px;
  }
  @media (hover: hover) and (pointer: fine) {
    .text-button:hover {
      background: color-mix(in srgb, var(--card-accent) 14%, transparent);
    }
  }
  a.text-button {
    text-decoration: none;
  }
  .text-button.strong {
    background: var(--card-accent);
    color: #fff;
  }
  .confirm,
  .confirm-line {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .confirm-line {
    flex-wrap: wrap;
    font-size: 12.5px;
  }
  .confirm-line span {
    flex: 1;
  }

  /* progress bar */
  .bar {
    position: relative;
    height: 7px;
    border-radius: 999px;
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
    --bar-color: var(--warning-color, #FF9F0A);
  }
  .bar.error {
    --bar-color: var(--error-color, #FF453A);
  }
  .progress-row {
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 12.5px;
    padding: 10px 0;
  }

  /* station action tiles (borderless Apple tiles) */
  .action-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(126px, 1fr));
    gap: 8px;
    margin-top: 4px;
  }
  .action-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    min-height: 76px;
    padding: 12px 13px;
    box-sizing: border-box;
    border-radius: var(--radius);
    background: var(--fill);
    text-align: start;
    font-size: 13px;
    font-weight: 600;
    line-height: 17px;
    overflow: hidden;
    --mdc-icon-size: 22px;
  }
  @media (hover: hover) and (pointer: fine) {
    .action-tile:hover {
      background: var(--fill-strong);
    }
  }
  .action-tile ha-state-icon,
  .action-tile ha-icon {
    color: var(--card-accent);
  }
  .action-tile.confirming {
    justify-content: space-between;
    grid-column: span 2;
    background: color-mix(in srgb, var(--warning-color, #FF9F0A) 16%, var(--surface));
  }
  .group-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .floor-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(144px, 1fr));
    gap: 10px;
    margin-top: 6px;
  }
  .floor-card {
    display: flex;
    flex-direction: column;
    gap: 7px;
    padding: 9px;
    border-radius: var(--radius);
    background: var(--fill);
    text-align: start;
    cursor: pointer;
    color: var(--primary-text-color);
  }
  .floor-card.active {
    background: color-mix(in srgb, var(--card-accent) 18%, var(--surface));
    box-shadow: inset 0 0 0 1.5px var(--card-accent);
    cursor: default;
  }
  .floor-card img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: contain;
    border-radius: 10px;
    background: var(--surface);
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
    font-size: 13px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .floor-badge {
    font-size: 11px;
    font-weight: 700;
    color: var(--card-accent);
    flex: none;
  }

  /* maintenance: summary, ring gauges and consumable tiles */
  .ring {
    position: relative;
    flex: none;
    --tone: var(--success-color, #30D158);
  }
  .ring.warning {
    --tone: var(--warning-color, #FF9F0A);
  }
  .ring.error {
    --tone: var(--error-color, #FF453A);
  }
  .ring svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  .ring-track {
    fill: none;
    stroke: var(--tone);
    stroke-opacity: 0.2;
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
    gap: 16px;
    margin-top: 12px;
    padding: 16px;
    border-radius: 18px;
    overflow: hidden;
    --tone: var(--success-color, #30D158);
  }
  .mt-summary.warning {
    --tone: var(--warning-color, #FF9F0A);
  }
  .mt-summary.error {
    --tone: var(--error-color, #FF453A);
  }
  .mt-summary::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--tone);
    opacity: 0.14;
    pointer-events: none;
  }
  .mt-summary > * {
    position: relative;
  }
  .mt-summary-pct {
    font-size: 20px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
  }
  .mt-summary-pct small {
    font-size: 11px;
    color: var(--secondary-text-color);
  }
  .mt-summary-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    font-size: 13px;
    line-height: 17px;
  }
  .mt-summary-title {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -0.2px;
    line-height: 22px;
  }
  .mt-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin-top: 8px;
  }
  .mt-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 13px;
    background: var(--fill);
    border-radius: var(--radius);
    overflow: hidden;
  }
  .mt-tile.warning::before,
  .mt-tile.error::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--warning-color, #FF9F0A);
    opacity: 0.12;
    pointer-events: none;
  }
  .mt-tile.error::before {
    background: var(--error-color, #FF453A);
  }
  .mt-tile > * {
    position: relative;
  }
  .mt-tile-head {
    display: flex;
    align-items: center;
    gap: 12px;
    border-radius: var(--radius-sm);
  }
  .mt-tile-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
    font-size: 12.5px;
    line-height: 16px;
  }
  .mt-name {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    font-size: 14px;
    font-weight: 600;
    line-height: 19px;
  }
  .mt-pct {
    font-size: 16px;
    font-weight: 700;
    line-height: 21px;
    font-variant-numeric: tabular-nums;
  }
  .mt-reset {
    align-self: flex-end;
  }
  .mt-confirm {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 12.5px;
  }
  .mt-confirm .confirm {
    justify-content: flex-end;
  }
  .mt-meta {
    display: flex;
    flex-direction: column;
  }
  @media (max-width: 480px) {
    .mt-summary {
      gap: 12px;
      padding: 13px;
    }
    .mt-summary .ring {
      width: 56px !important;
      height: 56px !important;
    }
    .mt-summary-pct {
      font-size: 16px;
    }
    .mt-summary-title {
      font-size: 14.5px;
      line-height: 20px;
    }
    .mt-grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
      background: var(--fill);
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mt-tile {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 10px 6px 10px 12px;
      background: transparent;
      border-radius: 0;
    }
    .mt-tile + .mt-tile {
      border-top: 0.5px solid var(--hairline);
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
      gap: 4px;
      white-space: nowrap;
    }
    .mt-pct {
      font-size: 12.5px;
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
      padding-right: 8px;
    }
  }

  /* rooms */
  .room-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 12px;
  }
  .room-card {
    background: var(--fill);
    border-radius: var(--radius);
    padding: 0 14px;
  }
  .room-head {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 54px;
  }
  .room-dot {
    position: relative;
    flex: none;
    width: 34px;
    height: 34px;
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
    opacity: 0.22;
  }
  .room-dot > * {
    position: relative;
  }
  .room-name {
    flex: 1;
    min-width: 0;
    font-size: 15px;
    font-weight: 600;
  }
  .order-badge {
    flex: none;
    min-width: 24px;
    height: 24px;
    padding: 0 7px;
    box-sizing: border-box;
    border-radius: 999px;
    background: color-mix(in srgb, var(--surface) 60%, transparent);
    font-size: 12px;
    font-weight: 700;
    line-height: 24px;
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
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    --mdc-icon-size: 17px;
  }
  .order-move:disabled {
    color: var(--disabled-text-color, rgba(235, 235, 245, 0.30));
    opacity: 0.45;
  }
  @media (hover: hover) and (pointer: fine) {
    .order-move:hover:not(:disabled) {
      background: var(--fill-strong);
      color: var(--primary-text-color);
    }
  }
  .chevron {
    flex: none;
    color: var(--secondary-text-color);
    transition: transform 150ms ease;
  }
  .room-card.open .chevron {
    transform: rotate(180deg);
  }
  .room-card .group-rows {
    background: transparent;
    padding: 0;
    border-radius: 0;
    border-top: 0.5px solid var(--hairline);
  }

  /* remote control pad */
  .dpad {
    position: relative;
    display: grid;
    grid-template-columns: repeat(3, 66px);
    grid-template-rows: repeat(3, 66px);
    gap: 8px;
    justify-content: center;
    margin: 18px auto;
    padding: 14px;
    width: max-content;
    border-radius: 50%;
    background: var(--fill);
    outline: none;
  }
  .dpad:focus-visible {
    box-shadow: 0 0 0 2px var(--card-accent);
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
    background: var(--surface);
    color: var(--primary-text-color);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.24);
  }
  .dpad-btn.active {
    background: var(--card-accent);
    color: #fff;
  }
  .dpad-btn.forward { grid-area: 1 / 2; }
  .dpad-btn.left { grid-area: 2 / 1; }
  .dpad-stop {
    grid-area: 2 / 2;
    background: color-mix(in srgb, var(--error-color, #FF453A) 20%, transparent);
    color: var(--error-color, #FF453A);
  }
  .dpad-btn.right { grid-area: 2 / 3; }
  .dpad-btn.back { grid-area: 3 / 2; }
  .remote-row {
    display: flex;
    justify-content: center;
    gap: 8px;
  }

  /* history */
  .runs {
    display: flex;
    flex-direction: column;
    background: var(--fill);
    border-radius: var(--radius);
    padding: 0 14px;
  }
  .run {
    border-bottom: 0.5px solid var(--hairline);
    padding: 11px 0;
  }
  .run:last-child {
    border-bottom: none;
  }
  .run-head {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .run-icon {
    flex: none;
    --mdc-icon-size: 22px;
  }
  .run-icon.ok {
    color: var(--success-color, #30D158);
  }
  .run-icon.ko {
    color: var(--warning-color, #FF9F0A);
  }
  .run-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    font-size: 12.5px;
    line-height: 17px;
  }
  .run-date {
    font-size: 14.5px;
    font-weight: 600;
    line-height: 20px;
  }
  .run-map {
    display: block;
    width: 100%;
    margin-top: 10px;
    border-radius: 12px;
    background: var(--surface);
  }
  .obstacles {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(144px, 1fr));
    gap: 10px;
    margin-top: 6px;
  }
  .obstacle {
    margin: 0;
    border-radius: var(--radius);
    overflow: hidden;
    background: var(--fill);
  }
  .obstacle img,
  .obstacle-ph {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    background: var(--surface);
    color: var(--secondary-text-color);
  }
  .obstacle figcaption {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 8px 10px;
    font-size: 12.5px;
    line-height: 16px;
  }

  /* ---------------------------------------------------------- wide cards (landscape tablets, wide dashboards) */
  @container (min-width: 900px) {
    .layout {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      grid-template-rows: auto auto auto minmax(220px, max-content);
      grid-auto-rows: auto;
      align-content: start;
      gap: 0 12px;
    }
    .layout > * {
      grid-column: 1 / -1;
      margin-top: 12px;
    }
    .layout > .tile {
      grid-area: 1 / 1 / auto / span 6;
      margin-top: 0;
    }
    .layout > .menu {
      grid-area: 1 / 7 / auto / -1;
      align-self: center;
      display: flex;
      justify-content: flex-end;
      gap: 2px;
      margin-top: 6px;
    }
    .menu-item {
      flex: 0 0 auto;
      min-width: 58px;
      padding-inline: 8px;
      background: transparent;
    }
    .menu-item .dot {
      right: calc(50% - 16px);
    }
    .layout > .status {
      grid-row: 2;
      margin-top: 8px;
    }
    .layout > .alerts {
      grid-row: 3;
      flex-flow: row wrap;
    }
    .alert {
      flex: 1 1 300px;
    }
    .layout > .map-wrap {
      grid-row: 4;
    }
    .map-canvas {
      height: clamp(300px, calc(100cqw / var(--map-aspect, 1.25)), max(300px, calc(100vh - 340px)));
    }
    .layout > .map-note {
      grid-row: 5;
    }
    .layout > .rooms {
      grid-row: 6;
    }
    .layout > .segmented {
      grid-area: 7 / 1 / auto / span 7;
      align-self: end;
    }
    .layout > .actions-wrap {
      grid-area: 7 / 8 / auto / -1;
      align-self: end;
    }
    .layout > .tools {
      grid-row: 8;
    }
    .layout > .shortcuts-strip {
      grid-row: 9;
    }
    .layout > .quick,
    .layout > .quick-summary {
      grid-row: 10;
    }
    .layout > .quick {
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    }
    .layout:not(:has(> .map-wrap)) {
      grid-template-rows: none;
    }
    .layout:not(:has(> .menu)) > .tile {
      grid-column-end: -1;
    }
    .layout:not(:has(> .actions-wrap)) > .segmented {
      grid-column-end: -1;
    }
    .layout:not(:has(> .segmented)) > .actions-wrap {
      grid-column-start: 1;
    }
    :host([layout="panel"]) .layout {
      height: max(500px, calc(var(--screen-height, 100vh) - 16px - var(--safe-area-inset-bottom, 0px)));
      grid-template-rows: auto auto auto minmax(220px, 1fr);
    }
    :host([layout="panel"]) .map-wrap {
      min-height: 0;
    }
    :host([layout="panel"]) .map-canvas {
      flex: 1 1 0;
      height: auto;
      min-height: 220px;
    }
  }

  /* ---------------------------------------------------------- scheduler (iOS native look) */
  .sched-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 13px 14px;
    margin-top: 12px;
    border-radius: 18px;
    background: color-mix(in srgb, var(--card-accent) 14%, var(--surface));
  }
  .sched-next {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    --mdc-icon-size: 22px;
  }
  .sched-next ha-icon {
    flex: none;
    color: var(--card-accent);
  }
  .sched-next-label {
    font-size: 11.5px;
    font-weight: 600;
    color: var(--secondary-text-color);
  }
  .sched-next-value {
    font-size: 14.5px;
    font-weight: 600;
    line-height: 1.3;
  }
  .sched-add {
    flex: none;
    height: 36px;
    padding: 0 15px;
    border-radius: 999px;
    font-size: 13px;
  }
  .sched-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 6px;
    padding: 30px 18px;
    border-radius: 18px;
    background: var(--fill);
    --mdc-icon-size: 36px;
    color: var(--secondary-text-color);
  }
  .sched-empty-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .sched-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .sched-card {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 13px 14px;
    border-radius: 18px;
    background: var(--fill);
    transition: opacity 160ms ease, background 150ms ease;
  }
  .sched-card.disabled {
    opacity: 0.52;
  }
  .sched-card-main {
    flex: 1;
    min-width: 0;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .sched-card-head {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }
  .sched-time {
    font-size: 22px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.4px;
    line-height: 1;
  }
  .sched-days-mini {
    display: inline-flex;
    gap: 3px;
  }
  .sched-days-mini span {
    width: 21px;
    height: 21px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 10.5px;
    font-weight: 700;
    color: var(--secondary-text-color);
    background: color-mix(in srgb, var(--surface) 60%, transparent);
  }
  .sched-days-mini span.on {
    background: var(--card-accent);
    color: #fff;
  }
  .sched-target {
    font-size: 13.5px;
    font-weight: 500;
    line-height: 1.3;
  }
  .sched-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .sched-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    color: var(--secondary-text-color);
    background: color-mix(in srgb, var(--surface) 58%, transparent);
    --mdc-icon-size: 13px;
  }
  .sched-card-right {
    flex: none;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .sched-ed-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
  }
  .sched-ed-title {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -0.2px;
  }
  .sched-block {
    display: flex;
    flex-direction: column;
    gap: 11px;
    padding: 14px;
    border-radius: var(--radius);
    background: var(--fill);
  }
  .sched-time-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .sched-time-label {
    font-size: 15px;
    font-weight: 600;
  }
  .sched-time-input {
    font: inherit;
    font-size: 21px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    padding: 6px 13px;
    border-radius: 12px;
    border: none;
    background: color-mix(in srgb, var(--surface) 75%, transparent);
    color: var(--card-accent);
    color-scheme: light dark;
  }
  .sched-seg {
    position: relative;
    display: flex;
    gap: 3px;
    padding: 3px;
    min-height: 40px;
    box-sizing: border-box;
    border-radius: 12px;
    background: color-mix(in srgb, var(--surface) 60%, transparent);
  }
  .sched-seg-opt {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    padding: 6px 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border-radius: 9px;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--secondary-text-color);
    --mdc-icon-size: 17px;
  }
  .sched-seg-opt[aria-checked="true"] {
    background: var(--card-accent);
    color: #fff;
    box-shadow: 0 2px 8px color-mix(in srgb, var(--card-accent) 32%, transparent);
  }
  .sched-seg-opt span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sched-row {
    padding: 10px 0;
    min-height: 54px;
  }
  .sched-row-icon {
    flex: none;
    color: var(--card-accent);
    --mdc-icon-size: 21px;
  }
  .sched-row-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .sched-row-label {
    font-size: 14.5px;
    font-weight: 500;
    line-height: 1.3;
    color: var(--primary-text-color);
  }
  .sched-row-sub {
    font-size: 12px;
    line-height: 1.35;
    color: var(--secondary-text-color);
  }
  .sched-slider {
    flex: 1 1 auto;
    width: 100%;
  }
  .sched-days-row {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 6px;
  }
  .sched-day-btn {
    height: 36px;
    border-radius: 10px;
    font-size: 12px;
    font-weight: 600;
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--surface) 60%, transparent);
  }
  .sched-day-btn[aria-pressed="true"] {
    background: var(--card-accent);
    color: #fff;
  }
  .sched-presets,
  .sched-rooms-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .sched-subrow {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  .sched-alarm-cond {
    align-items: flex-start;
    padding-top: 12px;
    padding-bottom: 12px;
  }
  .sched-alarm-cond .sched-row-text {
    gap: 8px;
  }
  .sched-hint {
    margin: 12px 6px 0;
    font-size: 12.5px;
    font-weight: 500;
    color: var(--warning-color, #FF9F0A);
  }
  .sched-footer {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 16px;
  }
  .sched-footer .button {
    flex: 1 1 120px;
    height: 44px;
  }
  .sched-footer .button.danger {
    flex: 0 1 auto;
    background: color-mix(in srgb, var(--error-color, #FF453A) 16%, transparent);
    color: var(--error-color, #FF453A);
  }
  .sched-footer .button.danger.confirming {
    background: var(--error-color, #FF453A);
    color: #fff;
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 1ms !important;
      transition-duration: 1ms !important;
    }
  }
`,Ze=F`
  .select-menu {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: 6px;
    min-width: 170px;
    max-width: min(290px, calc(100vw - 16px));
    max-height: min(320px, calc(100vh - 16px));
    overflow: auto;
    box-sizing: border-box;
    border: none;
    border-radius: 18px;
    background: color-mix(in srgb, var(--card-background-color, #1C1C1E) 88%, transparent);
    backdrop-filter: blur(24px) saturate(1.8);
    -webkit-backdrop-filter: blur(24px) saturate(1.8);
    color: var(--primary-text-color);
    box-shadow: 0 14px 40px rgba(0, 0, 0, 0.44), inset 0 0 0 0.5px rgba(255, 255, 255, 0.14);
    font-family: var(--primary-font-family, -apple-system, BlinkMacSystemFont, "SF Pro Text", Roboto, sans-serif);
  }
  .obstacle-pop {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    border: none;
    border-radius: 20px;
    background: color-mix(in srgb, var(--card-background-color, #1C1C1E) 90%, transparent);
    backdrop-filter: blur(24px) saturate(1.8);
    -webkit-backdrop-filter: blur(24px) saturate(1.8);
    color: var(--primary-text-color);
    box-shadow: 0 16px 44px rgba(0, 0, 0, 0.46), inset 0 0 0 0.5px rgba(255, 255, 255, 0.14);
    overflow: hidden;
    font-family: var(--primary-font-family, -apple-system, BlinkMacSystemFont, "SF Pro Text", Roboto, sans-serif);
  }
  .obstacle-pop:popover-open,
  .select-menu:popover-open {
    animation: menu-in 160ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .obstacle-photo {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    background: rgba(118, 118, 128, 0.2);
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
    gap: 3px;
    padding: 12px 14px;
    font-size: 12.5px;
    line-height: 17px;
  }
  .obstacle-info strong {
    font-size: 14.5px;
    font-weight: 600;
    line-height: 20px;
  }
  .obstacle-action {
    align-self: flex-start;
    margin-top: 4px;
    padding: 0 10px;
    min-height: 30px;
    --mdc-icon-size: 16px;
  }
  @keyframes menu-in {
    from {
      opacity: 0;
      transform: translateY(-6px) scale(0.98);
    }
  }
  .menu-option {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: 42px;
    padding: 0 12px;
    box-sizing: border-box;
    border-radius: 12px;
    text-align: start;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    color: var(--primary-text-color);
    --mdc-icon-size: 18px;
  }
  @media (hover: hover) and (pointer: fine) {
    .menu-option:hover {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
  }
  .menu-option:focus-visible {
    outline: none;
    background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
  }
  .menu-option[aria-selected="true"] {
    color: var(--card-accent, #0A84FF);
    font-weight: 600;
    background: color-mix(in srgb, var(--card-accent, #0A84FF) 16%, transparent);
  }
  .menu-check {
    flex: none;
    visibility: hidden;
  }
  .menu-option[aria-selected="true"] .menu-check {
    visibility: visible;
  }
`;var Ct={"mode.all":"Whole home","mode.all_short":"Home","mode.rooms":"Rooms","mode.zone":"Zone","mode.spot":"Spot","mode.goto":"Go to","mode.goto_short":"Go to","hint.all":"Cleans every room with the current settings","hint.rooms":"Tap the rooms to clean, in order","hint.zone":"Drag on the map to draw a zone","hint.zone_edit":"Drag a zone to move it, its corner to resize it","hint.spot":"Tap the spot to clean","hint.goto":"Tap where the robot should go","action.start":"Start","action.pause":"Pause","action.resume":"Resume","action.stop":"Stop","action.dock":"Dock","action.locate":"Locate","action.clean_rooms":"Clean {n} rooms","action.clean_room":"Clean 1 room","action.clean_zones":"Clean {n} zones","action.clean_zone":"Clean 1 zone","action.clean_spot":"Clean spot","action.go_here":"Go here","action.clear":"Clear","action.clear_short":"Clear","action.passes":"Passes","action.stain_cleaning":"Stain cleaning","action.stain_short":"Stains","action.skip_room":"Skip {name}","action.skip_short":"Skip","action.update_rooms":"Apply ({n} rooms)","status.locked_while_running":"Locked by the robot during the current cleaning run","map.zoom_in":"Zoom in","map.zoom_out":"Zoom out","map.fit":"Fit map","map.loading":"Loading map","map.unavailable":"Map not available","map.static_hint":"Enable the Current map data camera for the interactive map","map.delete_zone":"Delete zone","map.edit_zone":"Resize zone (arrow keys, Shift + arrows to move)","map.max_zones":"Up to {n} zones","status.battery":"Battery","status.progress":"Progress","status.area":"Area","status.time":"Time","status.room":"Room","status.drying":"Drying","status.last_run":"Last cleaning","status.offline":"The robot is offline","sheet.cleaning":"Cleaning","sheet.rooms":"Rooms","sheet.station":"Station","sheet.maintenance":"Maintenance","sheet.settings":"Settings","sheet.history":"History","sheet.remote":"Remote control","remote.hint":"Hold an arrow to move the robot, let go to stop it.","remote.forward":"Forward","remote.back":"Back","remote.left":"Turn left","remote.right":"Turn right","remote.stop":"Stop","remote.fast":"Fast","sheet.close":"Close","group.mode":"Mode","group.suction":"Vacuuming","group.mopping":"Mopping","group.route":"Route","group.carpets":"Carpets","group.station_status":"Status","group.station_actions":"Actions","group.mop_washing":"Mop washing","group.drying":"Drying","group.emptying":"Emptying and water","group.obstacles":"Obstacles and AI","group.charging":"Charging","group.dnd":"Do not disturb","group.voice":"Voice and lights","group.map":"Map","group.system":"System","group.other":"Other","group.diagnostics":"Diagnostics","group.consumables":"Consumables","group.totals":"Totals","group.order":"Cleaning order","group.room_settings":"Room settings","group.shortcuts":"Shortcuts","group.schedule":"Schedule","group.runs":"Recent cleanings","group.cruising_runs":"Recent patrols","group.saved_floors":"Saved floors","group.map_recovery":"Map backups","group.obstacle_photos":"Obstacles","consumable.main_brush":"Main brush","consumable.side_brush":"Side brush","consumable.filter":"Filter","consumable.mop_pad":"Mop pad","consumable.sensor_dirty":"Sensors","consumable.wheel_dirty":"Wheel","consumable.water_outlet_filter_dirty":"Water outlet filter","consumable.onboard_dirty_water_tank":"Onboard dirty water tank","consumable.reset":"Reset","consumable.reset_name":"Reset {name}","consumable.confirm":"Reset {name}?","consumable.left":"{h} left","maint.all_good":"Everything in order","maint.replace_one":"Replace soon: {name}","maint.due_many":"{n} parts to replace soon","maint.next":"Next: {name}","maint.hours":"{n} h","maint.days":"about {n} days","rooms.customize":"Per-room settings","rooms.customize_off":"Turn on per-room settings to change mode, suction and water for each room.","rooms.hidden":"Hidden","rooms.order":"Order","rooms.move_up":"Move earlier","rooms.move_down":"Move later","rooms.none":"No rooms on this map","history.empty":"No cleanings yet","history.completed":"Completed","history.interrupted":"Interrupted","history.show_map":"Show map","history.hide_map":"Hide map","common.cancel":"Cancel","common.confirm":"Confirm","common.on":"On","common.off":"Off","common.none":"None","common.read_only":"Read only","common.more_info":"More information","error.no_device":"Pick your robot in the card editor","error.not_found":"No Dreame robot found for this device","error.service":"Action failed: {msg}","editor.device_id":"Robot","editor.name":"Name","editor.icon":"Icon","editor.color":"Color","editor.modes":"Cleaning modes","editor.default_mode":"Default mode","editor.rotate":"Extra map rotation","editor.map_height":"Map height (px, 0 = automatic)","editor.show_path":"Show cleaning path","editor.show_restrictions":"Show no-go zones and walls","editor.simplify_map":"Simplified vector map","editor.show_room_labels":"Show room names","wetness.dry":"Dry","wetness.moist":"Moist","wetness.wet":"Wet","sheet.schedule":"Schedule","editor.schedule_entity":"Schedule list (to-do entity)","editor.alarm_entity":"Alarm control panel","editor.alarm_motion_bypass_entity":"Motion bypass toggle","schedule.every_day":"Every day","schedule.weekdays":"Weekdays","schedule.weekends":"Weekends","schedule.day_1":"Mon","schedule.day_2":"Tue","schedule.day_3":"Wed","schedule.day_4":"Thu","schedule.day_5":"Fri","schedule.day_6":"Sat","schedule.day_7":"Sun","schedule.today":"Today","schedule.tomorrow":"Tomorrow","schedule.today_short":"Today","schedule.tomorrow_short":"Tom.","schedule.target_shortcut":"Shortcut","schedule.preset_current":"Current","schedule.preset_custom":"Custom","schedule.cg_routine":"Routine","schedule.cg_deep":"Deep","schedule.cm_sweeping":"Vacuum","schedule.cm_mopping":"Mop","schedule.cm_both":"Vacuum & mop","schedule.cm_after":"Mop after vacuum","schedule.suc_quiet":"Quiet","schedule.suc_standard":"Standard","schedule.suc_strong":"Strong","schedule.suc_turbo":"Turbo","schedule.cleaning_mode":"Cleaning mode","schedule.suction":"Suction","schedule.wetness":"Wetness","schedule.not_configured":"No schedule list linked","schedule.not_configured_hint":"Link a Home Assistant local to-do entity in the card editor to enable scheduling.","schedule.next_run":"Next scheduled cleaning","schedule.none_active":"No active schedule","schedule.add":"Add","schedule.edit":"Edit","schedule.global_bypass_title":"Bypass motion sensors when alarm is armed","schedule.global_bypass_sub":"Front door stays armed; auto re-arms when docked","schedule.bypass_active_now":"Motion sensors temporarily bypassed for cleaning","schedule.empty_title":"No schedules yet","schedule.empty_sub":"Tap Add to schedule automatic cleanings by day, room and mode.","schedule.badge_armed":"Armed","schedule.badge_disarmed":"Disarmed","schedule.badge_motion":"Motion bypass","schedule.native_title":"Dreame app schedules","schedule.native_sub":"Managed in the Dreamehome app","schedule.back":"Back","schedule.new_title":"New schedule","schedule.edit_title":"Edit schedule","schedule.section_when":"When","schedule.section_what":"What to clean","schedule.section_how":"Cleaning settings","schedule.section_safety":"Safety and alarm","schedule.time":"Time","schedule.days":"Days","schedule.floor":"Floor","schedule.require_dock":"Only when docked","schedule.require_floor":"Only when on {floor}","schedule.alarm_condition":"Alarm condition","schedule.alarm_any":"Always","schedule.alarm_armed":"Only armed","schedule.alarm_disarmed":"Only disarmed","schedule.bypass_motion":"Ignore motion sensors if alarm is armed","schedule.bypass_motion_sub":"Keeps perimeter armed and re-arms motion sensors when finished","schedule.save":"Save","schedule.test":"Test now","schedule.test_sent":"Test cleaning started","schedule.delete":"Delete","schedule.hint_days":"Pick at least one day to save this schedule.","schedule.hint_rooms":"Pick at least one room to save this schedule.","map.active_floor":"Active","editor.show_furniture":"Show furniture and carpets","editor.show_obstacles":"Show obstacles","editor.setting":"Setting","editor.station_actions":"Buttons","editor.station_actions_helper":"With none checked, the first four the robot has are shown.","group.about":"About","about.version":"Card version","about.firmware":"Robot firmware","about.debug":"Debug info for a bug report","about.download":"Download","about.copy":"Copy","about.copied":"Debug info copied","about.report":"Report a problem","about.debug_note":"The debug info lists the robot's entities, states and settings, without tokens, IP and MAC addresses, emails or serial numbers. It includes room names and their positions on the map: check it before attaching it to a report.","obstacle.unknown":"Obstacle","obstacle.confidence":"{n}% confidence","obstacle.ignored":"Ignored, the robot cleans over it","obstacle.ignore":"Ignore obstacle","obstacle.unignore":"Stop ignoring","map.restore":"Restore","map.restore_confirm":"Restore {name}?","map.temporary":"Temporary map active","map.save_temp":"Save map","map.discard_temp":"Discard","editor.hide":"Hidden sections","editor.map_options":"Map","editor.section.header":"Header","editor.section.alerts":"Alerts","editor.section.status":"Status chips","editor.section.map":"Map","editor.section.modes":"Mode selector","editor.section.shortcuts":"Shortcuts","editor.section.quick":"Quick settings","editor.section.actions":"Buttons","editor.section.menu":"Menu"},lo={"mode.all":"Tutta la casa","mode.all_short":"Casa","mode.rooms":"Stanze","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Vai a","mode.goto_short":"Vai","hint.all":"Pulisce tutte le stanze con le impostazioni attuali","hint.rooms":"Tocca le stanze da pulire, nell'ordine","hint.zone":"Trascina sulla mappa per disegnare una zona","hint.zone_edit":"Trascina la zona o il suo angolo per modificarla","hint.spot":"Tocca il punto da pulire","hint.goto":"Tocca dove deve andare il robot","action.start":"Avvia","action.pause":"Pausa","action.resume":"Riprendi","action.stop":"Stop","action.dock":"Base","action.locate":"Localizza","action.clean_rooms":"Pulisci {n} stanze","action.clean_room":"Pulisci 1 stanza","action.clean_zones":"Pulisci {n} zone","action.clean_zone":"Pulisci 1 zona","action.clean_spot":"Pulisci qui","action.go_here":"Vai qui","action.clear":"Annulla selezione","action.clear_short":"Azzera","action.passes":"Passaggi","action.stain_cleaning":"Pulizia macchie","action.stain_short":"Macchie","action.skip_room":"Salta {name}","action.skip_short":"Salta","action.update_rooms":"Applica ({n} stanze)","status.locked_while_running":"Bloccato dal robot durante la pulizia in corso","map.zoom_in":"Ingrandisci","map.zoom_out":"Riduci","map.fit":"Adatta la mappa","map.loading":"Caricamento mappa","map.unavailable":"Mappa non disponibile","map.static_hint":"Attiva la camera Dati mappa attuale per la mappa interattiva","map.delete_zone":"Elimina zona","map.edit_zone":"Ridimensiona la zona (frecce, Maiusc + frecce per spostarla)","map.max_zones":"Al massimo {n} zone","status.battery":"Batteria","status.progress":"Avanzamento","status.area":"Area","status.time":"Tempo","status.room":"Stanza","status.drying":"Asciugatura","status.last_run":"Ultima pulizia","status.offline":"Il robot non \xE8 raggiungibile","sheet.cleaning":"Pulizia","sheet.rooms":"Stanze","sheet.station":"Stazione","sheet.maintenance":"Manutenzione","sheet.settings":"Impostazioni","sheet.history":"Cronologia","sheet.remote":"Telecomando","remote.hint":"Tieni premuta una freccia per muovere il robot, lasciala per fermarlo.","remote.forward":"Avanti","remote.back":"Indietro","remote.left":"Ruota a sinistra","remote.right":"Ruota a destra","remote.stop":"Ferma","remote.fast":"Veloce","sheet.close":"Chiudi","group.mode":"Modalit\xE0","group.suction":"Aspirazione","group.mopping":"Lavaggio pavimenti","group.route":"Percorso","group.carpets":"Tappeti","group.station_status":"Stato","group.station_actions":"Azioni","group.mop_washing":"Lavaggio del panno","group.drying":"Asciugatura","group.emptying":"Svuotamento e acqua","group.obstacles":"Ostacoli e AI","group.charging":"Ricarica","group.dnd":"Non disturbare","group.voice":"Voce e luci","group.map":"Mappa","group.system":"Sistema","group.other":"Altro","group.diagnostics":"Diagnostica","group.consumables":"Materiali di consumo","group.totals":"Totali","group.order":"Ordine di pulizia","group.room_settings":"Impostazioni della stanza","group.shortcuts":"Scorciatoie","group.schedule":"Programmazione","group.runs":"Pulizie recenti","group.cruising_runs":"Pattugliamenti recenti","group.saved_floors":"Piani salvati","group.map_recovery":"Backup della mappa","group.obstacle_photos":"Ostacoli","consumable.main_brush":"Spazzola principale","consumable.side_brush":"Spazzola laterale","consumable.filter":"Filtro","consumable.mop_pad":"Panno lavante","consumable.sensor_dirty":"Sensori","consumable.wheel_dirty":"Ruota","consumable.water_outlet_filter_dirty":"Filtro uscita acqua","consumable.onboard_dirty_water_tank":"Serbatoio acqua sporca a bordo","consumable.reset":"Azzera","consumable.reset_name":"Azzera {name}","consumable.confirm":"Azzerare {name}?","consumable.left":"{h} rimanenti","maint.all_good":"Tutto in ordine","maint.replace_one":"Da sostituire: {name}","maint.due_many":"{n} pezzi da sostituire presto","maint.next":"Il prossimo: {name}","maint.hours":"{n} h","maint.days":"circa {n} giorni","rooms.customize":"Impostazioni per stanza","rooms.customize_off":"Attiva le impostazioni per stanza per scegliere modalit\xE0, aspirazione e acqua di ogni stanza.","rooms.hidden":"Nascosta","rooms.order":"Ordine","rooms.move_up":"Sposta prima","rooms.move_down":"Sposta dopo","rooms.none":"Nessuna stanza in questa mappa","history.empty":"Ancora nessuna pulizia","history.completed":"Completata","history.interrupted":"Interrotta","history.show_map":"Mostra la mappa","history.hide_map":"Nascondi la mappa","common.cancel":"Annulla","common.confirm":"Conferma","common.on":"Acceso","common.off":"Spento","common.none":"Nessuno","common.read_only":"Sola lettura","common.more_info":"Altre informazioni","error.no_device":"Scegli il robot nell'editor della card","error.not_found":"Nessun robot Dreame trovato per questo dispositivo","error.service":"Azione non riuscita: {msg}","editor.device_id":"Robot","editor.name":"Nome","editor.icon":"Icona","editor.color":"Colore","editor.modes":"Modalit\xE0 di pulizia","editor.default_mode":"Modalit\xE0 iniziale","editor.rotate":"Rotazione aggiuntiva della mappa","editor.map_height":"Altezza della mappa (px, 0 = automatica)","editor.show_path":"Mostra il percorso di pulizia","editor.show_restrictions":"Mostra zone vietate e muri virtuali","editor.simplify_map":"Mappa vettoriale semplificata","editor.show_room_labels":"Mostra i nomi delle stanze","wetness.dry":"Asciutto","wetness.moist":"Umido","wetness.wet":"Bagnato","sheet.schedule":"Programmazione","editor.schedule_entity":"Lista programmazione (to-do)","editor.alarm_entity":"Pannello allarme","editor.alarm_motion_bypass_entity":"Esclusione sensori movimento","schedule.every_day":"Tutti i giorni","schedule.weekdays":"Giorni feriali","schedule.weekends":"Fine settimana","schedule.day_1":"Lun","schedule.day_2":"Mar","schedule.day_3":"Mer","schedule.day_4":"Gio","schedule.day_5":"Ven","schedule.day_6":"Sab","schedule.day_7":"Dom","schedule.today":"Oggi","schedule.tomorrow":"Domani","schedule.today_short":"Oggi","schedule.tomorrow_short":"Dom.","schedule.target_shortcut":"Scorciatoia","schedule.preset_current":"Attuali","schedule.preset_custom":"Personalizzato","schedule.cg_routine":"Routine","schedule.cg_deep":"Profondo","schedule.cm_sweeping":"Aspira","schedule.cm_mopping":"Lava","schedule.cm_both":"Aspira e lava","schedule.cm_after":"Lava dopo aspira","schedule.suc_quiet":"Silenzioso","schedule.suc_standard":"Standard","schedule.suc_strong":"Forte","schedule.suc_turbo":"Turbo","schedule.cleaning_mode":"Modalit\xE0 pulizia","schedule.suction":"Aspirazione","schedule.wetness":"Umidit\xE0","schedule.not_configured":"Nessuna lista collegata","schedule.not_configured_hint":"Collega un'entit\xE0 to-do locale nell'editor della scheda per attivare la programmazione.","schedule.next_run":"Prossima pulizia","schedule.none_active":"Nessuna programmazione attiva","schedule.add":"Aggiungi","schedule.edit":"Modifica","schedule.global_bypass_title":"Escludi sensori di movimento con allarme attivo","schedule.global_bypass_sub":"La porta resta armata; riarmo automatico alla base","schedule.bypass_active_now":"Sensori di movimento sospesi durante la pulizia","schedule.empty_title":"Nessuna programmazione","schedule.empty_sub":"Tocca Aggiungi per pianificare pulizie automatiche per giorno, stanza e modalit\xE0.","schedule.badge_armed":"Allarme attivo","schedule.badge_disarmed":"Allarme spento","schedule.badge_motion":"Movimento escluso","schedule.native_title":"Programmazioni app Dreame","schedule.native_sub":"Gestite nell'app Dreamehome","schedule.back":"Indietro","schedule.new_title":"Nuova programmazione","schedule.edit_title":"Modifica programmazione","schedule.section_when":"Quando","schedule.section_what":"Cosa pulire","schedule.section_how":"Impostazioni pulizia","schedule.section_safety":"Sicurezza e allarme","schedule.time":"Ora","schedule.days":"Giorni","schedule.floor":"Piano","schedule.require_dock":"Solo se sulla base","schedule.require_floor":"Solo sul piano {floor}","schedule.alarm_condition":"Condizione allarme","schedule.alarm_any":"Sempre","schedule.alarm_armed":"Solo armato","schedule.alarm_disarmed":"Solo disarmato","schedule.bypass_motion":"Ignora sensori di movimento se allarme attivo","schedule.bypass_motion_sub":"Mantiene il perimetro armato e riarma i sensori al termine","schedule.save":"Salva","schedule.test":"Testa ora","schedule.test_sent":"Pulizia di prova avviata","schedule.delete":"Elimina","schedule.hint_days":"Seleziona almeno un giorno per salvare.","schedule.hint_rooms":"Seleziona almeno una stanza per salvare.","map.active_floor":"Attivo","editor.show_furniture":"Mostra mobili e tappeti","editor.show_obstacles":"Mostra gli ostacoli","editor.setting":"Impostazione","editor.station_actions":"Pulsanti","editor.station_actions_helper":"Se non ne scegli nessuno, compaiono i primi quattro che il robot ha.","group.about":"Informazioni","about.version":"Versione della card","about.firmware":"Firmware del robot","about.debug":"Info di debug per una segnalazione","about.download":"Scarica","about.copy":"Copia","about.copied":"Info di debug copiate","about.report":"Segnala un problema","about.debug_note":"Le info di debug elencano entit\xE0, stati e impostazioni del robot, senza token, indirizzi IP e MAC, email o numeri di serie. Contengono i nomi delle stanze e la loro posizione sulla mappa: controllale prima di allegarle a una segnalazione.","obstacle.unknown":"Ostacolo","obstacle.confidence":"Affidabilit\xE0 {n}%","obstacle.ignored":"Ignorato, il robot ci passa sopra","obstacle.ignore":"Ignora ostacolo","obstacle.unignore":"Non ignorare pi\xF9","map.restore":"Ripristina","map.restore_confirm":"Ripristinare {name}?","map.temporary":"Mappa temporanea attiva","map.save_temp":"Salva mappa","map.discard_temp":"Scarta","editor.hide":"Sezioni nascoste","editor.map_options":"Mappa","editor.section.header":"Intestazione","editor.section.alerts":"Avvisi","editor.section.status":"Stato","editor.section.map":"Mappa","editor.section.modes":"Selettore modalit\xE0","editor.section.shortcuts":"Scorciatoie","editor.section.quick":"Impostazioni rapide","editor.section.actions":"Pulsanti","editor.section.menu":"Menu"},uo={"mode.all":"Ganzes Zuhause","mode.all_short":"Haus","mode.rooms":"R\xE4ume","mode.zone":"Zone","mode.spot":"Punkt","mode.goto":"Hinfahren","mode.goto_short":"Ziel","hint.all":"Reinigt alle R\xE4ume mit den aktuellen Einstellungen","hint.rooms":"Tippe die R\xE4ume in der gew\xFCnschten Reihenfolge an","hint.zone":"Ziehe auf der Karte, um eine Zone zu zeichnen","hint.zone_edit":"Ziehe die Zone oder ihre Ecke, um sie anzupassen","hint.spot":"Tippe auf die Stelle, die gereinigt werden soll","hint.goto":"Tippe auf das Ziel des Roboters","action.start":"Starten","action.pause":"Pausieren","action.resume":"Fortsetzen","action.stop":"Stoppen","action.dock":"Zur Station","action.locate":"Orten","action.clean_rooms":"{n} R\xE4ume reinigen","action.clean_room":"1 Raum reinigen","action.clean_zones":"{n} Zonen reinigen","action.clean_zone":"1 Zone reinigen","action.clean_spot":"Stelle reinigen","action.go_here":"Hierhin fahren","action.clear":"Auswahl aufheben","action.clear_short":"Leeren","action.passes":"Durchg\xE4nge","action.stain_cleaning":"Fleckenreinigung","action.stain_short":"Flecken","action.skip_room":"{name} \xFCberspringen","action.skip_short":"\xDCberspr.","action.update_rooms":"Anwenden ({n} R\xE4ume)","status.locked_while_running":"W\xE4hrend der laufenden Reinigung vom Roboter gesperrt","map.zoom_in":"Vergr\xF6\xDFern","map.zoom_out":"Verkleinern","map.fit":"Karte einpassen","map.loading":"Karte wird geladen","map.unavailable":"Karte nicht verf\xFCgbar","map.static_hint":"Aktiviere die Kamera \u201EAktuelle Kartendaten\u201C f\xFCr die interaktive Karte","map.delete_zone":"Zone l\xF6schen","map.edit_zone":"Zonengr\xF6\xDFe \xE4ndern (Pfeiltasten, Umschalt + Pfeiltasten zum Verschieben)","map.max_zones":"H\xF6chstens {n} Zonen","status.battery":"Akku","status.progress":"Fortschritt","status.area":"Fl\xE4che","status.time":"Dauer","status.room":"Raum","status.drying":"Trocknung","status.last_run":"Letzte Reinigung","status.offline":"Der Roboter ist offline","sheet.cleaning":"Reinigung","sheet.rooms":"R\xE4ume","sheet.station":"Station","sheet.maintenance":"Wartung","sheet.settings":"Einstellungen","sheet.history":"Verlauf","sheet.remote":"Fernsteuerung","remote.hint":"Halte einen Pfeil gedr\xFCckt, um den Roboter zu bewegen, und lass ihn los, um ihn anzuhalten.","remote.forward":"Vorw\xE4rts","remote.back":"R\xFCckw\xE4rts","remote.left":"Nach links drehen","remote.right":"Nach rechts drehen","remote.stop":"Anhalten","remote.fast":"Schnell","sheet.close":"Schlie\xDFen","group.mode":"Modus","group.suction":"Saugen","group.mopping":"Wischen","group.route":"Route","group.carpets":"Teppiche","group.station_status":"Status","group.station_actions":"Aktionen","group.mop_washing":"Moppw\xE4sche","group.drying":"Trocknung","group.emptying":"Entleerung und Wasser","group.obstacles":"Hindernisse und KI","group.charging":"Laden","group.dnd":"Nicht st\xF6ren","group.voice":"Stimme und Licht","group.map":"Karte","group.system":"System","group.other":"Sonstiges","group.diagnostics":"Diagnose","group.consumables":"Verbrauchsteile","group.totals":"Gesamt","group.order":"Reinigungsreihenfolge","group.room_settings":"Raumeinstellungen","group.shortcuts":"Kurzbefehle","group.schedule":"Zeitplan","group.runs":"Letzte Reinigungen","group.cruising_runs":"Letzte Patrouillen","group.saved_floors":"Gespeicherte Etagen","group.map_recovery":"Kartensicherungen","group.obstacle_photos":"Hindernisse","consumable.main_brush":"Hauptb\xFCrste","consumable.side_brush":"Seitenb\xFCrste","consumable.filter":"Filter","consumable.mop_pad":"Wischmopp","consumable.sensor_dirty":"Sensoren","consumable.wheel_dirty":"Rad","consumable.water_outlet_filter_dirty":"Wasserauslassfilter","consumable.onboard_dirty_water_tank":"Interner Schmutzwassertank","consumable.reset":"Zur\xFCcksetzen","consumable.reset_name":"{name} zur\xFCcksetzen","consumable.confirm":"{name} zur\xFCcksetzen?","consumable.left":"noch {h}","maint.all_good":"Alles in Ordnung","maint.replace_one":"Bald ersetzen: {name}","maint.due_many":"{n} Teile bald ersetzen","maint.next":"Als N\xE4chstes: {name}","maint.hours":"{n} h","maint.days":"etwa {n} Tage","rooms.customize":"Einstellungen pro Raum","rooms.customize_off":"Aktiviere die Einstellungen pro Raum, um Modus, Saugkraft und Wassermenge f\xFCr jeden Raum festzulegen.","rooms.hidden":"Ausgeblendet","rooms.order":"Reihenfolge","rooms.move_up":"Nach oben","rooms.move_down":"Nach unten","rooms.none":"Keine R\xE4ume auf dieser Karte","history.empty":"Noch keine Reinigungen","history.completed":"Abgeschlossen","history.interrupted":"Unterbrochen","history.show_map":"Karte anzeigen","history.hide_map":"Karte ausblenden","common.cancel":"Abbrechen","common.confirm":"Best\xE4tigen","common.on":"An","common.off":"Aus","common.none":"Keine","common.read_only":"Schreibgesch\xFCtzt","common.more_info":"Weitere Informationen","error.no_device":"W\xE4hle deinen Roboter im Karteneditor aus","error.not_found":"Kein Dreame-Roboter f\xFCr dieses Ger\xE4t gefunden","error.service":"Aktion fehlgeschlagen: {msg}","editor.device_id":"Roboter","editor.name":"Name","editor.icon":"Symbol","editor.color":"Farbe","editor.modes":"Reinigungsmodi","editor.default_mode":"Standardmodus","editor.rotate":"Zus\xE4tzliche Kartendrehung","editor.map_height":"Kartenh\xF6he (px, 0 = automatisch)","editor.show_path":"Reinigungsweg anzeigen","editor.show_restrictions":"Sperrzonen und virtuelle W\xE4nde anzeigen","editor.simplify_map":"Vereinfachte Vektorkarte","editor.show_room_labels":"Raumnamen anzeigen","wetness.dry":"Trocken","wetness.moist":"Feucht","wetness.wet":"Nass","sheet.schedule":"Zeitplan","editor.schedule_entity":"Zeitplanliste (To-do-Entit\xE4t)","editor.alarm_entity":"Alarmanlage","editor.alarm_motion_bypass_entity":"Bewegungssensor-Umgehung","schedule.every_day":"Jeden Tag","schedule.weekdays":"Werktags","schedule.weekends":"Wochenende","schedule.day_1":"Mo","schedule.day_2":"Di","schedule.day_3":"Mi","schedule.day_4":"Do","schedule.day_5":"Fr","schedule.day_6":"Sa","schedule.day_7":"So","schedule.today":"Heute","schedule.tomorrow":"Morgen","schedule.today_short":"Heute","schedule.tomorrow_short":"Morg.","schedule.target_shortcut":"Kurzbefehl","schedule.preset_current":"Aktuell","schedule.preset_custom":"Benutzerdef.","schedule.cg_routine":"Routine","schedule.cg_deep":"Tiefenreinigung","schedule.cm_sweeping":"Saugen","schedule.cm_mopping":"Wischen","schedule.cm_both":"Saugen & Wischen","schedule.cm_after":"Wischen nach Saugen","schedule.suc_quiet":"Leise","schedule.suc_standard":"Standard","schedule.suc_strong":"Stark","schedule.suc_turbo":"Turbo","schedule.cleaning_mode":"Reinigungsmodus","schedule.suction":"Saugstufe","schedule.wetness":"Feuchtigkeit","schedule.not_configured":"Keine Zeitplanliste verkn\xFCpft","schedule.not_configured_hint":"Verkn\xFCpfe eine lokale To-do-Entit\xE4t im Karteneditor f\xFCr Zeitpl\xE4ne.","schedule.next_run":"N\xE4chste Reinigung","schedule.none_active":"Kein aktiver Zeitplan","schedule.add":"Hinzuf\xFCgen","schedule.edit":"Bearbeiten","schedule.global_bypass_title":"Bewegungsmelder bei scharfem Alarm umgehen","schedule.global_bypass_sub":"Haust\xFCr bleibt scharf; automatisches Scharfschalten an der Station","schedule.bypass_active_now":"Bewegungsmelder f\xFCr Reinigung vor\xFCbergehend umgangen","schedule.empty_title":"Noch keine Zeitpl\xE4ne","schedule.empty_sub":"Tippe auf Hinzuf\xFCgen, um automatische Reinigungen zu planen.","schedule.badge_armed":"Alarm scharf","schedule.badge_disarmed":"Alarm aus","schedule.badge_motion":"Bewegung umgangen","schedule.native_title":"Dreame-App-Zeitpl\xE4ne","schedule.native_sub":"In der Dreamehome-App verwaltet","schedule.back":"Zur\xFCck","schedule.new_title":"Neuer Zeitplan","schedule.edit_title":"Zeitplan bearbeiten","schedule.section_when":"Wann","schedule.section_what":"Was reinigen","schedule.section_how":"Reinigungseinstellungen","schedule.section_safety":"Sicherheit und Alarm","schedule.time":"Uhrzeit","schedule.days":"Tage","schedule.floor":"Etage","schedule.require_dock":"Nur an der Ladestation","schedule.require_floor":"Nur auf Etage {floor}","schedule.alarm_condition":"Alarmbedingung","schedule.alarm_any":"Immer","schedule.alarm_armed":"Nur scharf","schedule.alarm_disarmed":"Nur unscharf","schedule.bypass_motion":"Bewegungsmelder bei scharfem Alarm ignorieren","schedule.bypass_motion_sub":"H\xE4lt den Au\xDFenbereich scharf und schaltet am Ende wieder scharf","schedule.save":"Speichern","schedule.test":"Jetzt testen","schedule.test_sent":"Testreinigung gestartet","schedule.delete":"L\xF6schen","schedule.hint_days":"W\xE4hle mindestens einen Tag zum Speichern.","schedule.hint_rooms":"W\xE4hle mindestens einen Raum zum Speichern.","map.active_floor":"Aktiv","editor.show_furniture":"M\xF6bel und Teppiche anzeigen","editor.show_obstacles":"Hindernisse anzeigen","editor.setting":"Einstellung","editor.station_actions":"Schaltfl\xE4chen","editor.station_actions_helper":"Ohne Auswahl werden die ersten vier angezeigt, die der Roboter hat.","group.about":"Info","about.version":"Version der Karte","about.firmware":"Roboter-Firmware","about.debug":"Debug-Infos","about.download":"Herunterladen","about.copy":"Kopieren","about.copied":"Debug-Infos kopiert","about.report":"Problem melden","about.debug_note":"Die Debug-Infos listen Entit\xE4ten, Zust\xE4nde und Einstellungen des Roboters auf, ohne Tokens, IP- und MAC-Adressen, E-Mail-Adressen oder Seriennummern. Sie enthalten die Raumnamen und ihre Position auf der Karte: Pr\xFCfe sie, bevor du sie an einen Bericht anh\xE4ngst.","obstacle.unknown":"Hindernis","obstacle.confidence":"{n} % Sicherheit","obstacle.ignored":"Ignoriert, der Roboter f\xE4hrt dar\xFCber","obstacle.ignore":"Hindernis ignorieren","obstacle.unignore":"Nicht mehr ignorieren","map.restore":"Wiederherstellen","map.restore_confirm":"{name} wiederherstellen?","map.temporary":"Tempor\xE4re Karte aktiv","map.save_temp":"Karte speichern","map.discard_temp":"Verwerfen","editor.hide":"Ausgeblendete Bereiche","editor.map_options":"Karte","editor.section.header":"Kopfzeile","editor.section.alerts":"Warnungen","editor.section.status":"Statusanzeigen","editor.section.map":"Karte","editor.section.modes":"Modusauswahl","editor.section.shortcuts":"Kurzbefehle","editor.section.quick":"Schnelleinstellungen","editor.section.actions":"Schaltfl\xE4chen","editor.section.menu":"Men\xFC"},po={"mode.all":"Toute la maison","mode.all_short":"Maison","mode.rooms":"Pi\xE8ces","mode.zone":"Zone","mode.spot":"Point","mode.goto":"Aller \xE0","mode.goto_short":"Aller","hint.all":"Nettoie toutes les pi\xE8ces avec les r\xE9glages actuels","hint.rooms":"Touchez les pi\xE8ces \xE0 nettoyer, dans l'ordre","hint.zone":"Faites glisser sur la carte pour dessiner une zone","hint.zone_edit":"Faites glisser la zone ou son coin pour l'ajuster","hint.spot":"Touchez le point \xE0 nettoyer","hint.goto":"Touchez l'endroit o\xF9 le robot doit aller","action.start":"D\xE9marrer","action.pause":"Pause","action.resume":"Reprendre","action.stop":"Arr\xEAter","action.dock":"Base","action.locate":"Localiser","action.clean_rooms":"Nettoyer {n} pi\xE8ces","action.clean_room":"Nettoyer 1 pi\xE8ce","action.clean_zones":"Nettoyer {n} zones","action.clean_zone":"Nettoyer 1 zone","action.clean_spot":"Nettoyer ici","action.go_here":"Aller ici","action.clear":"Effacer la s\xE9lection","action.clear_short":"Effacer","action.passes":"Passages","action.stain_cleaning":"Nettoyage de taches","action.stain_short":"Taches","action.skip_room":"Passer {name}","action.skip_short":"Passer","action.update_rooms":"Appliquer ({n} pi\xE8ces)","status.locked_while_running":"Verrouill\xE9 par le robot pendant le nettoyage en cours","map.zoom_in":"Zoom avant","map.zoom_out":"Zoom arri\xE8re","map.fit":"Ajuster la carte","map.loading":"Chargement de la carte","map.unavailable":"Carte non disponible","map.static_hint":"Activez la cam\xE9ra \xAB\xA0Donn\xE9es de la carte actuelle\xA0\xBB pour la carte interactive","map.delete_zone":"Supprimer la zone","map.edit_zone":"Redimensionner la zone (fl\xE8ches, Maj + fl\xE8ches pour la d\xE9placer)","map.max_zones":"{n} zones au maximum","status.battery":"Batterie","status.progress":"Progression","status.area":"Surface","status.time":"Dur\xE9e","status.room":"Pi\xE8ce","status.drying":"S\xE9chage","status.last_run":"Dernier nettoyage","status.offline":"Le robot est hors ligne","sheet.cleaning":"Nettoyage","sheet.rooms":"Pi\xE8ces","sheet.station":"Station","sheet.maintenance":"Entretien","sheet.settings":"Param\xE8tres","sheet.history":"Historique","sheet.remote":"T\xE9l\xE9commande","remote.hint":"Maintenez une fl\xE8che pour d\xE9placer le robot, rel\xE2chez-la pour l'arr\xEAter.","remote.forward":"Avancer","remote.back":"Reculer","remote.left":"Tourner \xE0 gauche","remote.right":"Tourner \xE0 droite","remote.stop":"Arr\xEAter","remote.fast":"Rapide","sheet.close":"Fermer","group.mode":"Mode","group.suction":"Aspiration","group.mopping":"Lavage des sols","group.route":"Itin\xE9raire","group.carpets":"Tapis","group.station_status":"\xC9tat","group.station_actions":"Actions","group.mop_washing":"Lavage de la serpilli\xE8re","group.drying":"S\xE9chage","group.emptying":"Vidage et eau","group.obstacles":"Obstacles et IA","group.charging":"Recharge","group.dnd":"Ne pas d\xE9ranger","group.voice":"Voix et lumi\xE8res","group.map":"Carte","group.system":"Syst\xE8me","group.other":"Autres","group.diagnostics":"Diagnostic","group.consumables":"Consommables","group.totals":"Totaux","group.order":"Ordre de nettoyage","group.room_settings":"R\xE9glages de la pi\xE8ce","group.shortcuts":"Raccourcis","group.schedule":"Programmation","group.runs":"Nettoyages r\xE9cents","group.cruising_runs":"Patrouilles r\xE9centes","group.saved_floors":"\xC9tages enregistr\xE9s","group.map_recovery":"Sauvegardes de la carte","group.obstacle_photos":"Obstacles","consumable.main_brush":"Brosse principale","consumable.side_brush":"Brosse lat\xE9rale","consumable.filter":"Filtre","consumable.mop_pad":"Serpilli\xE8re","consumable.sensor_dirty":"Capteurs","consumable.wheel_dirty":"Roue","consumable.water_outlet_filter_dirty":"Filtre de sortie d'eau","consumable.onboard_dirty_water_tank":"R\xE9servoir d'eau sale embarqu\xE9","consumable.reset":"R\xE9initialiser","consumable.reset_name":"R\xE9initialiser\xA0: {name}","consumable.confirm":"R\xE9initialiser\xA0: {name}\xA0?","consumable.left":"encore {h}","maint.all_good":"Tout est en ordre","maint.replace_one":"\xC0 remplacer bient\xF4t\xA0: {name}","maint.due_many":"{n} \xE9l\xE9ments \xE0 remplacer bient\xF4t","maint.next":"\xC0 suivre\xA0: {name}","maint.hours":"{n} h","maint.days":"environ {n} jours","rooms.customize":"R\xE9glages par pi\xE8ce","rooms.customize_off":"Activez les r\xE9glages par pi\xE8ce pour choisir le mode, l'aspiration et l'eau de chaque pi\xE8ce.","rooms.hidden":"Masqu\xE9e","rooms.order":"Ordre","rooms.move_up":"Monter dans l'ordre","rooms.move_down":"Descendre dans l'ordre","rooms.none":"Aucune pi\xE8ce sur cette carte","history.empty":"Aucun nettoyage pour l'instant","history.completed":"Termin\xE9","history.interrupted":"Interrompu","history.show_map":"Afficher la carte","history.hide_map":"Masquer la carte","common.cancel":"Annuler","common.confirm":"Confirmer","common.on":"Activ\xE9","common.off":"D\xE9sactiv\xE9","common.none":"Aucun","common.read_only":"Lecture seule","common.more_info":"Plus d'informations","error.no_device":"Choisissez votre robot dans l'\xE9diteur de la carte","error.not_found":"Aucun robot Dreame trouv\xE9 pour cet appareil","error.service":"\xC9chec de l'action\xA0: {msg}","editor.device_id":"Robot","editor.name":"Nom","editor.icon":"Ic\xF4ne","editor.color":"Couleur","editor.modes":"Modes de nettoyage","editor.default_mode":"Mode par d\xE9faut","editor.rotate":"Rotation suppl\xE9mentaire de la carte","editor.map_height":"Hauteur de la carte (px, 0 = automatique)","editor.show_path":"Afficher le trajet de nettoyage","editor.show_restrictions":"Afficher les zones interdites et les murs virtuels","editor.simplify_map":"Carte vectoris\xE9e simplifi\xE9e","editor.show_room_labels":"Afficher le nom des pi\xE8ces","wetness.dry":"Sec","wetness.moist":"Humide","wetness.wet":"Mouill\xE9","sheet.schedule":"Planning","editor.schedule_entity":"Liste de planning (entit\xE9 to-do)","editor.alarm_entity":"Panneau d'alarme","editor.alarm_motion_bypass_entity":"Option capteurs de mouvement","schedule.every_day":"Tous les jours","schedule.weekdays":"Semaine","schedule.weekends":"Week-end","schedule.day_1":"Lun","schedule.day_2":"Mar","schedule.day_3":"Mer","schedule.day_4":"Jeu","schedule.day_5":"Ven","schedule.day_6":"Sam","schedule.day_7":"Dim","schedule.today":"Aujourd'hui","schedule.tomorrow":"Demain","schedule.today_short":"Auj.","schedule.tomorrow_short":"Dem.","schedule.target_shortcut":"Raccourci","schedule.preset_current":"Actuels","schedule.preset_custom":"Personnalis\xE9","schedule.cg_routine":"Routine","schedule.cg_deep":"Profond","schedule.cm_sweeping":"Aspiration","schedule.cm_mopping":"Lavage","schedule.cm_both":"Aspirer & laver","schedule.cm_after":"Laver apr\xE8s aspiration","schedule.suc_quiet":"Silencieux","schedule.suc_standard":"Classique","schedule.suc_strong":"Fort","schedule.suc_turbo":"Turbo","schedule.cleaning_mode":"Mode de nettoyage","schedule.suction":"Aspiration","schedule.wetness":"Humidit\xE9","schedule.not_configured":"Aucune liste de planning associ\xE9e","schedule.not_configured_hint":"Associe une entit\xE9 to-do locale dans l'\xE9diteur de la carte pour activer le planning.","schedule.next_run":"Prochain nettoyage","schedule.none_active":"Aucune programmation active","schedule.add":"Ajouter","schedule.edit":"Modifier","schedule.global_bypass_title":"Ignorer les capteurs de mouvement si alarme active","schedule.global_bypass_sub":"La porte d'entr\xE9e reste arm\xE9e, r\xE9armement auto au retour sur la base","schedule.bypass_active_now":"Capteurs de mouvement suspendus pendant le nettoyage","schedule.empty_title":"Aucune programmation","schedule.empty_sub":"Appuie sur Ajouter pour planifier des nettoyages par jour, pi\xE8ce et mode.","schedule.badge_armed":"Alarme active","schedule.badge_disarmed":"Alarme coup\xE9e","schedule.badge_motion":"Mouvement ignor\xE9","schedule.native_title":"Plannings appli Dreame","schedule.native_sub":"G\xE9r\xE9s dans l'application Dreamehome","schedule.back":"Retour","schedule.new_title":"Nouvelle programmation","schedule.edit_title":"Modifier la programmation","schedule.section_when":"Quand","schedule.section_what":"Quoi nettoyer","schedule.section_how":"R\xE9glages de nettoyage","schedule.section_safety":"S\xE9curit\xE9s et alarme","schedule.time":"Heure","schedule.days":"Jours","schedule.floor":"\xC9tage","schedule.require_dock":"Uniquement si sur la base","schedule.require_floor":"Uniquement sur {floor}","schedule.alarm_condition":"Condition d'alarme","schedule.alarm_any":"Peu importe","schedule.alarm_armed":"Alarme activ\xE9e","schedule.alarm_disarmed":"Alarme d\xE9sactiv\xE9e","schedule.bypass_motion":"Ignorer les capteurs de mouvement si alarme active","schedule.bypass_motion_sub":"Garde la porte d'entr\xE9e arm\xE9e et r\xE9arme automatiquement \xE0 la fin","schedule.save":"Enregistrer","schedule.test":"Tester maintenant","schedule.test_sent":"Lancement du test envoy\xE9","schedule.delete":"Supprimer","schedule.hint_days":"S\xE9lectionne au moins un jour pour enregistrer.","schedule.hint_rooms":"S\xE9lectionne au moins une pi\xE8ce pour enregistrer.","map.active_floor":"Actif","editor.show_furniture":"Afficher les meubles et les tapis","editor.show_obstacles":"Afficher les obstacles","editor.setting":"R\xE9glage","editor.station_actions":"Boutons","editor.station_actions_helper":"Sans s\xE9lection, les quatre premiers dont dispose le robot sont affich\xE9s.","group.about":"\xC0 propos","about.version":"Version de la carte","about.firmware":"Firmware du robot","about.debug":"Infos de d\xE9bogage","about.download":"T\xE9l\xE9charger","about.copy":"Copier","about.copied":"Infos de d\xE9bogage copi\xE9es","about.report":"Signaler un probl\xE8me","about.debug_note":"Les infos de d\xE9bogage listent les entit\xE9s, \xE9tats et r\xE9glages du robot, sans jetons, adresses IP et MAC, e-mails ni num\xE9ros de s\xE9rie. Elles contiennent le nom des pi\xE8ces et leur position sur la carte\xA0: v\xE9rifiez-les avant de les joindre \xE0 un rapport.","obstacle.unknown":"Obstacle","obstacle.confidence":"Fiabilit\xE9 {n}\xA0%","obstacle.ignored":"Ignor\xE9, le robot passe dessus","obstacle.ignore":"Ignorer cet obstacle","obstacle.unignore":"Ne plus ignorer","map.restore":"Restaurer","map.restore_confirm":"Restaurer {name}\xA0?","map.temporary":"Carte temporaire active","map.save_temp":"Enregistrer","map.discard_temp":"Supprimer","editor.hide":"Sections masqu\xE9es","editor.map_options":"Carte","editor.section.header":"En-t\xEAte","editor.section.alerts":"Alertes","editor.section.status":"Indicateurs d'\xE9tat","editor.section.map":"Carte","editor.section.modes":"S\xE9lecteur de mode","editor.section.shortcuts":"Raccourcis","editor.section.quick":"R\xE9glages rapides","editor.section.actions":"Boutons","editor.section.menu":"Menu"},mo={"mode.all":"Toda la casa","mode.all_short":"Casa","mode.rooms":"Habitaciones","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Ir a","mode.goto_short":"Ir","hint.all":"Limpia todas las habitaciones con los ajustes actuales","hint.rooms":"Toca las habitaciones que quieres limpiar, en orden","hint.zone":"Arrastra en el mapa para dibujar una zona","hint.zone_edit":"Arrastra la zona o su esquina para ajustarla","hint.spot":"Toca el punto que quieres limpiar","hint.goto":"Toca a d\xF3nde debe ir el robot","action.start":"Iniciar","action.pause":"Pausar","action.resume":"Reanudar","action.stop":"Detener","action.dock":"Base","action.locate":"Localizar","action.clean_rooms":"Limpiar {n} cuartos","action.clean_room":"Limpiar 1 cuarto","action.clean_zones":"Limpiar {n} zonas","action.clean_zone":"Limpiar 1 zona","action.clean_spot":"Limpiar aqu\xED","action.go_here":"Ir aqu\xED","action.clear":"Borrar selecci\xF3n","action.clear_short":"Limpiar","action.passes":"Pasadas","action.stain_cleaning":"Limpieza de manchas","action.stain_short":"Manchas","action.skip_room":"Saltar {name}","action.skip_short":"Saltar","action.update_rooms":"Aplicar ({n} hab.)","status.locked_while_running":"Bloqueado por el robot durante la limpieza en curso","map.zoom_in":"Acercar","map.zoom_out":"Alejar","map.fit":"Ajustar el mapa","map.loading":"Cargando el mapa","map.unavailable":"Mapa no disponible","map.static_hint":"Activa la c\xE1mara \xABDatos del mapa actual\xBB para el mapa interactivo","map.delete_zone":"Eliminar zona","map.edit_zone":"Cambiar el tama\xF1o de la zona (flechas, May\xFAs + flechas para moverla)","map.max_zones":"Como m\xE1ximo {n} zonas","status.battery":"Bater\xEDa","status.progress":"Progreso","status.area":"\xC1rea","status.time":"Tiempo","status.room":"Habitaci\xF3n","status.drying":"Secado","status.last_run":"\xDAltima limpieza","status.offline":"El robot est\xE1 sin conexi\xF3n","sheet.cleaning":"Limpieza","sheet.rooms":"Habitaciones","sheet.station":"Estaci\xF3n","sheet.maintenance":"Mantenimiento","sheet.settings":"Ajustes","sheet.history":"Historial","sheet.remote":"Control remoto","remote.hint":"Mant\xE9n pulsada una flecha para mover el robot y su\xE9ltala para detenerlo.","remote.forward":"Adelante","remote.back":"Atr\xE1s","remote.left":"Girar a la izquierda","remote.right":"Girar a la derecha","remote.stop":"Detener","remote.fast":"R\xE1pido","sheet.close":"Cerrar","group.mode":"Modo","group.suction":"Aspiraci\xF3n","group.mopping":"Fregado","group.route":"Ruta","group.carpets":"Alfombras","group.station_status":"Estado","group.station_actions":"Acciones","group.mop_washing":"Lavado de la mopa","group.drying":"Secado","group.emptying":"Vaciado y agua","group.obstacles":"Obst\xE1culos e IA","group.charging":"Carga","group.dnd":"No molestar","group.voice":"Voz y luces","group.map":"Mapa","group.system":"Sistema","group.other":"Otros","group.diagnostics":"Diagn\xF3stico","group.consumables":"Consumibles","group.totals":"Totales","group.order":"Orden de limpieza","group.room_settings":"Ajustes de la habitaci\xF3n","group.shortcuts":"Atajos","group.schedule":"Programaci\xF3n","group.runs":"Limpiezas recientes","group.cruising_runs":"Patrullas recientes","group.saved_floors":"Plantas guardadas","group.map_recovery":"Copias de seguridad del mapa","group.obstacle_photos":"Obst\xE1culos","consumable.main_brush":"Cepillo principal","consumable.side_brush":"Cepillo lateral","consumable.filter":"Filtro","consumable.mop_pad":"Mopa","consumable.sensor_dirty":"Sensores","consumable.wheel_dirty":"Rueda","consumable.water_outlet_filter_dirty":"Filtro de salida de agua","consumable.onboard_dirty_water_tank":"Dep\xF3sito interno de agua sucia","consumable.reset":"Restablecer","consumable.reset_name":"Restablecer {name}","consumable.confirm":"\xBFRestablecer {name}?","consumable.left":"quedan {h}","maint.all_good":"Todo en orden","maint.replace_one":"Cambiar pronto: {name}","maint.due_many":"{n} piezas por cambiar pronto","maint.next":"Siguiente: {name}","maint.hours":"{n} h","maint.days":"unos {n} d\xEDas","rooms.customize":"Ajustes por habitaci\xF3n","rooms.customize_off":"Activa los ajustes por habitaci\xF3n para elegir el modo, la succi\xF3n y el agua de cada habitaci\xF3n.","rooms.hidden":"Oculta","rooms.order":"Orden","rooms.move_up":"Subir en el orden","rooms.move_down":"Bajar en el orden","rooms.none":"No hay habitaciones en este mapa","history.empty":"Todav\xEDa no hay limpiezas","history.completed":"Completada","history.interrupted":"Interrumpida","history.show_map":"Mostrar el mapa","history.hide_map":"Ocultar el mapa","common.cancel":"Cancelar","common.confirm":"Confirmar","common.on":"Activado","common.off":"Desactivado","common.none":"Ninguno","common.read_only":"Solo lectura","common.more_info":"M\xE1s informaci\xF3n","error.no_device":"Elige tu robot en el editor de la tarjeta","error.not_found":"No se encontr\xF3 ning\xFAn robot Dreame para este dispositivo","error.service":"La acci\xF3n ha fallado: {msg}","editor.device_id":"Robot","editor.name":"Nombre","editor.icon":"Icono","editor.color":"Color","editor.modes":"Modos de limpieza","editor.default_mode":"Modo predeterminado","editor.rotate":"Rotaci\xF3n adicional del mapa","editor.map_height":"Altura del mapa (px, 0 = autom\xE1tica)","editor.show_path":"Mostrar el recorrido de limpieza","editor.show_restrictions":"Mostrar zonas prohibidas y paredes virtuales","editor.simplify_map":"Mapa vectorial simplificado","editor.show_room_labels":"Mostrar los nombres de las habitaciones","wetness.dry":"Seco","wetness.moist":"H\xFAmedo","wetness.wet":"Mojado","sheet.schedule":"Programaci\xF3n","editor.schedule_entity":"Lista de programaci\xF3n (to-do)","editor.alarm_entity":"Panel de alarma","editor.alarm_motion_bypass_entity":"Exclusi\xF3n sensores movimiento","schedule.every_day":"Todos los d\xEDas","schedule.weekdays":"Entre semana","schedule.weekends":"Fin de semana","schedule.day_1":"Lun","schedule.day_2":"Mar","schedule.day_3":"Mi\xE9","schedule.day_4":"Jue","schedule.day_5":"Vie","schedule.day_6":"S\xE1b","schedule.day_7":"Dom","schedule.today":"Hoy","schedule.tomorrow":"Ma\xF1ana","schedule.today_short":"Hoy","schedule.tomorrow_short":"Ma\xF1.","schedule.target_shortcut":"Atajo","schedule.preset_current":"Actuales","schedule.preset_custom":"Personalizado","schedule.cg_routine":"Rutina","schedule.cg_deep":"Profunda","schedule.cm_sweeping":"Aspirar","schedule.cm_mopping":"Fregar","schedule.cm_both":"Aspirar y fregar","schedule.cm_after":"Fregar tras aspirar","schedule.suc_quiet":"Silencioso","schedule.suc_standard":"Est\xE1ndar","schedule.suc_strong":"Fuerte","schedule.suc_turbo":"Turbo","schedule.cleaning_mode":"Modo de limpieza","schedule.suction":"Succi\xF3n","schedule.wetness":"Humedad","schedule.not_configured":"Sin lista vinculada","schedule.not_configured_hint":"Vincula una entidad to-do local en el editor de la tarjeta para programar limpiezas.","schedule.next_run":"Pr\xF3xima limpieza","schedule.none_active":"Sin programaci\xF3n activa","schedule.add":"A\xF1adir","schedule.edit":"Editar","schedule.global_bypass_title":"Ignorar sensores de movimiento si la alarma est\xE1 armada","schedule.global_bypass_sub":"La puerta sigue armada; rearmado autom\xE1tico al volver a la base","schedule.bypass_active_now":"Sensores de movimiento suspendidos durante la limpieza","schedule.empty_title":"Sin programaciones","schedule.empty_sub":"Pulsa A\xF1adir para programar limpiezas autom\xE1ticas por d\xEDa, habitaci\xF3n y modo.","schedule.badge_armed":"Alarma activa","schedule.badge_disarmed":"Alarma apagada","schedule.badge_motion":"Sin movimiento","schedule.native_title":"Programaciones app Dreame","schedule.native_sub":"Gestionadas en la app Dreamehome","schedule.back":"Volver","schedule.new_title":"Nueva programaci\xF3n","schedule.edit_title":"Editar programaci\xF3n","schedule.section_when":"Cu\xE1ndo","schedule.section_what":"Qu\xE9 limpiar","schedule.section_how":"Ajustes de limpieza","schedule.section_safety":"Seguridad y alarma","schedule.time":"Hora","schedule.days":"D\xEDas","schedule.floor":"Planta","schedule.require_dock":"Solo si est\xE1 en la base","schedule.require_floor":"Solo en {floor}","schedule.alarm_condition":"Condici\xF3n de alarma","schedule.alarm_any":"Siempre","schedule.alarm_armed":"Solo armada","schedule.alarm_disarmed":"Solo desarmada","schedule.bypass_motion":"Ignorar sensores de movimiento si la alarma est\xE1 armada","schedule.bypass_motion_sub":"Mantiene el per\xEDmetro armado y rearma los sensores al terminar","schedule.save":"Guardar","schedule.test":"Probar ahora","schedule.test_sent":"Limpieza de prueba iniciada","schedule.delete":"Eliminar","schedule.hint_days":"Selecciona al menos un d\xEDa para guardar.","schedule.hint_rooms":"Selecciona al menos una habitaci\xF3n para guardar.","map.active_floor":"Activo","editor.show_furniture":"Mostrar muebles y alfombras","editor.show_obstacles":"Mostrar obst\xE1culos","editor.setting":"Ajuste","editor.station_actions":"Botones","editor.station_actions_helper":"Sin selecci\xF3n, se muestran los cuatro primeros que tiene el robot.","group.about":"Acerca de","about.version":"Versi\xF3n de la tarjeta","about.firmware":"Firmware del robot","about.debug":"Datos de depuraci\xF3n","about.download":"Descargar","about.copy":"Copiar","about.copied":"Informaci\xF3n de depuraci\xF3n copiada","about.report":"Informar de un problema","about.debug_note":"La informaci\xF3n de depuraci\xF3n incluye las entidades, los estados y los ajustes del robot, sin tokens, direcciones IP y MAC, correos electr\xF3nicos ni n\xFAmeros de serie. Incluye los nombres de las habitaciones y su posici\xF3n en el mapa: rev\xEDsala antes de adjuntarla a un informe.","obstacle.unknown":"Obst\xE1culo","obstacle.confidence":"Confianza del {n}%","obstacle.ignored":"Ignorado, el robot pasa por encima","obstacle.ignore":"Ignorar obst\xE1culo","obstacle.unignore":"Dejar de ignorar","map.restore":"Restaurar","map.restore_confirm":"\xBFRestaurar {name}?","map.temporary":"Mapa temporal activo","map.save_temp":"Guardar mapa","map.discard_temp":"Descartar","editor.hide":"Secciones ocultas","editor.map_options":"Mapa","editor.section.header":"Encabezado","editor.section.alerts":"Alertas","editor.section.status":"Indicadores de estado","editor.section.map":"Mapa","editor.section.modes":"Selector de modo","editor.section.shortcuts":"Atajos","editor.section.quick":"Ajustes r\xE1pidos","editor.section.actions":"Botones","editor.section.menu":"Men\xFA"},Ei={en:Ct,it:lo,de:uo,fr:po,es:mo};function Mi(i){return i?.locale?.language||i?.language||"en"}function Nt(i,n){return Mi(i).split("-")[0]==="de"?n:n.toLowerCase()}function N(i,n,e){let t=Mi(i),s=(Ei[t]||Ei[t.split("-")[0]]||Ct)[n]??Ct[n]??n;if(e)for(let[r,c]of Object.entries(e))s=s.replace(`{${r}}`,String(c));return s}var M="dreame_vacuum",ho=/_room_(\d+)_/,go=new Set(["unavailable","unknown",""]),P=new Set(["cleaning","returning","paused"]);function Ye(i){let n=i?.attributes.selected_map_id??i?.attributes.selected_map;return n==null||n===""?void 0:String(n)}function y(i){return!!i&&!go.has(i.state)}function de(i){return i.charAt(0).toUpperCase()+i.slice(1).replace(/_/g," ")}function Z(i){if(!y(i)||i.attributes.restored)return!1;let n=i.attributes.options;return!(Array.isArray(n)&&(n.length===0||n.length===1&&n[0]==="unavailable"))}function Pt(i,n,e){let t=i.states[n],o=i.states[e],s=r=>r?(y(r)?2:0)+(r.attributes.restored?0:1):-1;return s(t)>s(o)}function Ge(i,n){return i.entities!==n.entities||i.devices!==n.devices||i.locale!==n.locale||i.language!==n.language||i.formatEntityState!==n.formatEntityState}function Ht(i,n){if(n.device_id)return n.device_id;if(n.entity)return i.entities?.[n.entity]?.device_id??void 0}function ue(i,n){let e=Ht(i,n),t=e?i.devices?.[e]:void 0,o={deviceId:e,deviceName:t?.name_by_user||t?.name||"",global:new Map,rooms:new Map,all:[]};if(!e)return n.entity&&(o.vacuum=n.entity),o;for(let s of Object.values(i.entities||{})){if(s.device_id!==e)continue;let r=s.entity_id;o.all.push(r);let c=r.split(".")[0],a=s.translation_key||(c==="vacuum"?"vacuum":void 0);if(c==="vacuum"){(!o.vacuum||Pt(i,r,o.vacuum))&&(o.vacuum=r);continue}if(!a)continue;let l=`${c}.${a}`,d=c!=="camera"?ho.exec(r):null;if(d){let m=Number(d[1]),g=o.rooms.get(m);g||o.rooms.set(m,g=new Map),(!g.has(l)||Pt(i,r,g.get(l)))&&g.set(l,r)}else(!o.global.has(l)||Pt(i,r,o.global.get(l)))&&o.global.set(l,r)}return!o.vacuum&&n.entity&&(o.vacuum=n.entity),o.all.sort(),o}function Ri(i){return Object.values(i.entities||{}).find(e=>e.platform===M&&e.entity_id.startsWith("vacuum.")&&e.device_id)?.device_id??void 0}function Ti(i){let n=/github\.com\/[^/]+\/dreame-vacuum(?:[/?#]|$)/i,t=Object.values(i.states).find(o=>o.entity_id.startsWith("update.")&&(String(o.attributes.entity_picture??"").includes(`/${M}/icon`)||n.test(String(o.attributes.release_url??""))))?.attributes.installed_version;return typeof t=="string"?t:void 0}function pe(i,n,e){if(!i)return"";let t=String(i.attributes.friendly_name??i.entity_id),o=n.trim();return o&&t.startsWith(o)&&(t=t.slice(o.length).trim()),e&&t.endsWith(e)&&(t=t.slice(0,-e.length).trim()),t||(t=String(i.attributes.friendly_name??i.entity_id)),t.charAt(0).toUpperCase()+t.slice(1)}var fo=new Set(["","mdi:home-outline","mdi:home","mdi:foot-print"]),bo=[[/\b(wc|w\.c\.|toilettes?|toilets?|restroom|lavatory)\b/,"mdi:toilet"],[/\b(salle de bains?|sdb|douche|shower|bathroom|bath|badezimmer|bagno|bano)\b/,"mdi:bathtub-outline"],[/\b(dressing|wardrobe|closet|walk[- ]?in|placard|penderie|ankleide|cabina armadio|vestidor)\b/,"mdi:wardrobe-outline"],[/\b(chambre|bedroom|suite|schlafzimmer|camera da letto|dormitorio|habitacion)\b/,"mdi:bed-outline"],[/\b(couloir|hallway|corridor|hall|entree|entry|foyer|palier|flur|corridoio|pasillo)\b/,"mdi:door-open"],[/\b(mezzanine|escalier|stairs?|landing|loft|treppe|soppalco|entresuelo)\b/,"mdi:stairs"],[/\b(cuisine|kitchen|kuche|cucina|cocina)\b/,"mdi:chef-hat"],[/\b(salle a manger|dining|esszimmer|sala da pranzo|comedor)\b/,"mdi:table-furniture"],[/\b(sejour|salon|living|lounge|wohnzimmer|soggiorno)\b/,"mdi:sofa-outline"],[/\b(bureau|office|study|arbeitszimmer|studio|despacho)\b/,"mdi:desk"],[/\b(buanderie|laundry|cellier|lingerie|utility|waschkuche|lavanderia|lavadero)\b/,"mdi:washing-machine"],[/\b(garage|atelier|workshop|werkstatt|taller)\b/,"mdi:garage"],[/\b(balcon|balcony|terrasse|terrace|patio|veranda|balkon|terraza)\b/,"mdi:balcony"],[/\b(cave|sous[- ]?sol|basement|cellar|keller|cantina|sotano)\b/,"mdi:home-floor-b"],[/\b(jeux|playroom|nursery|kinderzimmer|bebe)\b/,"mdi:teddy-bear"]];function Ot(i,n){let e=typeof n=="string"?n.trim():"",t=i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();if(e==="mdi:toilet"&&/\b(salle de bains?|sdb|douche|shower|bathroom|bath|badezimmer|bagno|bano)\b/.test(t))return"mdi:bathtub-outline";if(!fo.has(e))return e;for(let[o,s]of bo)if(o.test(t))return s;return e||void 0}function me(i,n,e){let t=(n.vacuum?i.states[n.vacuum]?.attributes:void 0)??{},o=t.rooms,s;return o&&typeof o=="object"&&!Array.isArray(o)?s=o[t.selected_map]??Object.values(o)[0]:Array.isArray(o)&&(s=o),!s?.length&&e&&(s=e),(s??[]).filter(r=>Number.isFinite(Number(r.id))).map(r=>{let c=Number(r.id),a=String(r.name??`#${c}`),l=n.rooms.get(c)?.get("select.visibility");return{id:c,name:a,icon:Ot(a,r.icon),hidden:l?i.states[l]?.state==="hidden":!1}})}function L(i,n,e){if(i.kind==="vector")return[(n+32768)/10,6554-(e+32768)/10];let[t,o,s,r,c,a]=i.affine;return[t*n+o*e+s,r*n+c*e+a]}function he(i,n,e){if(i.kind==="vector")return[Math.round(n*10-32768),Math.round((6554-e)*10-32768)];let[t,o,s,r,c,a]=i.affine,l=t*c-o*r;if(!l)return[0,0];let d=n-s,m=e-a;return[Math.round((c*d-o*m)/l),Math.round((t*m-r*d)/l)]}function Ft(i,n){return[[n[0],n[1]],[n[2],n[1]],[n[2],n[3]],[n[0],n[3]]].flatMap(([t,o])=>L(i,t,o))}function Lt(i,n,e){let t=he(i,n[0],n[1]),o=he(i,e[0],e[1]);return[Math.min(t[0],o[0]),Math.min(t[1],o[1]),Math.max(t[0],o[0]),Math.max(t[1],o[1])]}function qt(i,n,e=0){let t=(r,c)=>Math.abs(c-r)>=e?c:r+(c>=r?e:-e),o=t(i[0],n[0]),s=t(i[1],n[1]);return[Math.min(i[0],o),Math.min(i[1],s),Math.max(i[0],o),Math.max(i[1],s)]}function Di(i,n){for(let e=i.length-1;e>=0;e--){let t=i[e];if(n[0]>=t[0]&&n[0]<=t[2]&&n[1]>=t[1]&&n[1]<=t[3])return e}return-1}function _o(i){if(!Array.isArray(i)||i.length<3)return;let[n,e,t]=i,o=[[n.vacuum.x,n.vacuum.y,1],[e.vacuum.x,e.vacuum.y,1],[t.vacuum.x,t.vacuum.y,1]],s=h=>h[0][0]*(h[1][1]*h[2][2]-h[1][2]*h[2][1])-h[0][1]*(h[1][0]*h[2][2]-h[1][2]*h[2][0])+h[0][2]*(h[1][0]*h[2][1]-h[1][1]*h[2][0]),r=s(o);if(!r)return;let c=h=>[0,1,2].map(b=>s(o.map((v,x)=>v.map((S,_)=>_===b?h[x]:S)))/r),[a,l,d]=c([n.map.x,e.map.x,t.map.x]),[m,g,f]=c([n.map.y,e.map.y,t.map.y]);return[a,l,d,m,g,f]}function vo(i,n){let e=[137,80,78,71,13,10,26,10];for(let s=0;s<8;s++)if(i[s]!==e[s])throw new Error("Not a PNG image");let t=new DataView(i.buffer,i.byteOffset,i.byteLength),o=8;for(;o+8<=i.length;){let s=t.getUint32(o),r=String.fromCharCode(...i.subarray(o+4,o+8)),c=i.subarray(o+8,o+8+s);if(o+=12+s,r==="IEND")break;if(r!=="zTXt"&&r!=="tEXt")continue;let a=c.indexOf(0);if(!(a<0||String.fromCharCode(...c.subarray(0,a))!==n))return r==="zTXt"?{data:c.subarray(a+2),compressed:!0}:{data:c.subarray(a+1),compressed:!1}}}async function yo(i){let n=new Blob([i]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(n).arrayBuffer())}async function Ii(i){let n=vo(i,"ValetudoMap");if(!n)throw new Error("No ValetudoMap data in the image");let e=n.compressed?await yo(n.data):n.data;return zo(JSON.parse(new TextDecoder().decode(e)))}function xo(i){let n=[],e=i.compressedPixels;if(Array.isArray(e)&&e.length){for(let s=0;s+2<e.length;s+=3)e[s+2]>0&&n.push([e[s],e[s+1],e[s+2]]);return n}let t=i.pixels;if(!Array.isArray(t))return n;let o=[];for(let s=0;s+1<t.length;s+=2)o.push([t[s],t[s+1]]);o.sort((s,r)=>s[1]-r[1]||s[0]-r[0]);for(let[s,r]of o){let c=n[n.length-1];c&&c[1]===r&&c[0]+c[2]===s?c[2]++:c&&c[1]===r&&s<c[0]+c[2]||n.push([s,r,1])}return n}function Oe(i){let n=[...i].sort((o,s)=>o[1]-s[1]||o[0]-s[0]),e=new Map,t=[];for(let[o,s,r]of n){let c=`${o}:${r}`,a=e.get(c);if(a&&a.y+a.h===s)a.h++;else{let l={x:o,y:s,n:r,h:1};e.set(c,l),t.push(l)}}return t.map(o=>`M${o.x} ${o.y}h${o.n}v${o.h}h${-o.n}z`).join("")}var Ci=(i,n)=>(i+32768)*65536+(n+32768);function wo(i,n,e){let t=e[0]-n[0],o=e[1]-n[1],s=t*t+o*o;if(s===0)return(i[0]-n[0])**2+(i[1]-n[1])**2;let r=Math.max(0,Math.min(1,((i[0]-n[0])*t+(i[1]-n[1])*o)/s)),c=n[0]+r*t,a=n[1]+r*o;return(i[0]-c)**2+(i[1]-a)**2}function Qe(i,n){if(i.length<=2)return i;let e=i[0],t=i[i.length-1],o=-1,s=0;for(let r=1;r<i.length-1;r++){let c=wo(i[r],e,t);c>o&&(o=c,s=r)}if(o>n){let r=Qe(i.slice(0,s+1),n),c=Qe(i.slice(s),n);return[...r.slice(0,-1),...c]}return[e,t]}function Ni(i){let n=i.length;if(n<3)return i;let e=[];for(let t=0;t<n;t++){let o=i[(t-1+n)%n],s=i[t],r=i[(t+1)%n];(s[0]-o[0])*(r[1]-s[1])-(s[1]-o[1])*(r[0]-s[0])!==0&&e.push(s)}return e}function Pi(i,n){let e=Ni(i);if(e.length<=4||n<=0)return e;let t=1,o=-1;for(let l=1;l<e.length;l++){let d=(e[l][0]-e[0][0])**2+(e[l][1]-e[0][1])**2;d>o&&(o=d,t=l)}let s=n*n,r=Qe(e.slice(0,t+1),s),c=Qe([...e.slice(t),e[0]],s),a=Ni([...r.slice(0,-1),...c.slice(0,-1)]);return a.length>=3?a:e}function Hi(i){let n=0;for(let e=0;e<i.length;e++){let[t,o]=i[e],[s,r]=i[(e+1)%i.length];n+=t*r-s*o}return n/2}function $o(i,n=.5){let e=[];for(let s of i){let r=e[e.length-1];(!r||Math.hypot(s[0]-r[0],s[1]-r[1])>=n)&&e.push([s[0],s[1]])}for(;e.length>1&&Math.hypot(e[0][0]-e[e.length-1][0],e[0][1]-e[e.length-1][1])<n;)e.pop();if(e.length<3)return e;let t=[],o=e.length;for(let s=0;s<o;s++){let r=e[(s-1+o)%o],c=e[s],a=e[(s+1)%o],l=c[0]-r[0],d=c[1]-r[1],m=a[0]-c[0],g=a[1]-c[1];Math.abs(l*g-d*m)/Math.max(1e-6,Math.hypot(l,d)*Math.hypot(m,g))>.02&&t.push(c)}return t.length>=3?t:e}function ko(i,n=.12,e=1.5){let t=i.map(([s,r])=>[s,r]),o=t.length;if(o<3)return t;for(let s=0;s<2;s++)for(let r=0;r<o;r++){let c=t[r],a=t[(r+1)%o],l=Math.abs(a[0]-c[0]),d=Math.abs(a[1]-c[1]);if(!(Math.hypot(l,d)<3)){if(d>0&&d<=l*n&&d<=e){let m=(c[1]+a[1])/2;c[1]=m,a[1]=m}else if(l>0&&l<=d*n&&l<=e){let m=(c[0]+a[0])/2;c[0]=m,a[0]=m}}}return $o(t,.5)}function So(i,n){let e=s=>Number.isInteger(s)?String(s):String(Math.round(s*10)/10),t=i.length;if(n<=0||t<3)return`M${e(i[0][0])} ${e(i[0][1])}${i.slice(1).map(([s,r])=>`L${e(s)} ${e(r)}`).join("")}Z`;let o="";for(let s=0;s<t;s++){let r=i[(s-1+t)%t],c=i[s],a=i[(s+1)%t],l=c[0]-r[0],d=c[1]-r[1],m=a[0]-c[0],g=a[1]-c[1],f=Math.hypot(l,d),h=Math.hypot(m,g),b=Math.min(n,f*.35,h*.35);if(b<.25)o+=s===0?`M${e(c[0])} ${e(c[1])}`:`L${e(c[0])} ${e(c[1])}`;else{let v=c[0]-l/f*b,x=c[1]-d/f*b,S=c[0]+m/h*b,_=c[1]+g/h*b;o+=s===0?`M${e(v)} ${e(x)}`:`L${e(v)} ${e(x)}`,o+=`Q${e(c[0])} ${e(c[1])} ${e(S)} ${e(_)}`}}return`${o}Z`}function Dt(i,n={}){if(!i.length)return"";let e=n.denoise??!0,t=n.epsilon??1.35,o=n.minArea??12,s=n.minHoleArea??50,r=n.snapOrtho??!0,c=n.cornerRadius??0,a=1/0,l=1/0,d=-1/0,m=-1/0;for(let[w,$,k]of i)w<a&&(a=w),$<l&&(l=$),w+k>d&&(d=w+k),$+1>m&&(m=$+1);let g=d-a+2,f=m-l+2;if(g*f>4e6)return Oe(i);let h=new Uint8Array(g*f),b=(w,$)=>$*g+w;for(let[w,$,k]of i){let E=($-l+1)*g+(w-a+1);h.fill(1,E,E+k)}if(e){let w=new Uint8Array(g*f);w.set(h);for(let $=1;$<f-1;$++)for(let k=1;k<g-1;k++){let A=b(k,$);if(h[A])continue;h[A-1]+h[A+1]+h[A-g]+h[A+g]>=3&&(w[A]=1)}h.set(w);for(let $=1;$<f-1;$++)for(let k=1;k<g-1;k++){let A=b(k,$);if(!h[A])continue;h[A-1]+h[A+1]+h[A-g]+h[A+g]<=1&&(w[A]=0)}h.set(w)}else for(let w=1;w<f-1;w++)for(let $=1;$<g-1;$++){let k=b($,w);if(!h[k])continue;h[k-1]+h[k+1]+h[k-g]+h[k+g]+h[k-g-1]+h[k-g+1]+h[k+g-1]+h[k+g+1]===0&&(h[k]=0)}let v=new Map,x=(w,$,k,A)=>{let E=Ci(w,$),C=v.get(E);C||v.set(E,C=[]),C.push([k,A])};for(let w=1;w<f-1;w++){let $=w-1+l;for(let k=1;k<g-1;k++){let A=b(k,w);if(!h[A])continue;let E=k-1+a;h[A-g]||x(E,$,E+1,$),h[A+1]||x(E+1,$,E+1,$+1),h[A+g]||x(E+1,$+1,E,$+1),h[A-1]||x(E,$+1,E,$)}}let S=[];for(let[w,$]of v)for(;$.length;){let k=w%65536-32768,A=Math.floor(w/65536)-32768,E=$.pop(),C=[[A,k]],I=A,G=k,V=E[0],j=E[1],jn=0;for(;(V!==A||j!==k)&&jn++<5e5;){C.push([V,j]);let Ee=v.get(Ci(V,j));if(!Ee||!Ee.length)break;let ai=0;if(Ee.length>1){let Bn=V-I,Wn=j-G,ci=Ee.findIndex(([Zn,Yn])=>Bn*(Yn-j)-Wn*(Zn-V)>0);ai=ci>=0?ci:0}let[Un,Kn]=Ee.splice(ai,1)[0];I=V,G=j,V=Un,j=Kn}C.length>=3&&S.push(C)}if(!S.length)return Oe(i);let _=S.map(w=>{let $=Hi(w),k=$<0,A=Math.abs($),E=Pi(w,t);return r&&E.length>=3&&(E=ko(E),t>0&&(E=Pi(E,t*.55))),{pts:E,isHole:k,area:Math.max(A,Math.abs(Hi(E)))}}).filter(w=>w.pts.length>=3),z=_.filter(w=>w.isHole?w.area>=s:w.area>=o),T=_.filter(w=>!w.isHole);return(z.some(w=>!w.isHole)?z:(T.length?T:_).sort((w,$)=>$.area-w.area).slice(0,1)).map(({pts:w})=>So(w,c)).join("")}function zo(i){if(!i||!Array.isArray(i.layers))throw new Error("Invalid map data");let n=Number(i.pixelSize)||5,e={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},t=(b,v)=>{e.minX=Math.min(e.minX,b),e.minY=Math.min(e.minY,v),e.maxX=Math.max(e.maxX,b),e.maxY=Math.max(e.maxY,v)},o="",s="",r=[],c=[],a=[];for(let b of i.layers){let v=xo(b);if(v.length){for(let[x,S,_]of v)t(x*n,S*n),t((x+_)*n,(S+1)*n);if(b.type==="floor")o+=Oe(v),r.push(...v);else if(b.type==="wall")s+=Oe(v),c.push(...v);else if(b.type==="segment"){let x=Number(b.metaData?.segmentId);if(!Number.isFinite(x))continue;let S=new Map,_=0,z=0,T=0,D=1/0,w=1/0,$=-1/0,k=-1/0;for(let[E,C,I]of v){let G=S.get(C);G||S.set(C,G=[]),G.push([E,I]),_+=(E+I/2)*I,z+=(C+.5)*I,T+=I,D=Math.min(D,E),w=Math.min(w,C),$=Math.max($,E+I),k=Math.max(k,C+1)}let A=[_/T*n,z/T*n];if(!Li(S,A[0]/n,A[1]/n)){let E=Math.round((w+k)/2),C=Eo(S,E);if(C){let[I,G]=C.runs.reduce((V,j)=>j[1]>V[1]?j:V);A=[(I+G/2)*n,(C.y+.5)*n]}}a.push({id:x,name:b.metaData?.name??void 0,d:Oe(v),smoothD:Dt(v,{denoise:!0,epsilon:1.35,minArea:12,minHoleArea:50,snapOrtho:!0,cornerRadius:0}),rows:S,mid:A,size:[($-D)*n,(k-w)*n]})}}}let l=b=>b&&b.points?.length>=2?{x:b.points[0],y:b.points[1],angle:Number(b.metaData?.angle)||0}:void 0,d=Array.isArray(i.entities)?i.entities:[],m=l(d.find(b=>b.type==="robot_position")),g=l(d.find(b=>b.type==="charger_location"));m&&t(m.x,m.y),g&&t(g.x,g.y);let f=(b,v=0)=>d.filter(x=>x.type===b&&Array.isArray(x.points)&&x.points.length>=v).map(x=>x.points),h=f("path").map(Ao).filter(b=>b.length>=4);return Number.isFinite(e.minX)||Object.assign(e,{minX:0,minY:0,maxX:100,maxY:100}),a.sort((b,v)=>b.id-v.id),{kind:"vector",pixelSize:n,rotation:Mo(360-(Number(i.metaData?.rotation)||0)),floor:o,walls:s,smoothFloor:Dt(r,{denoise:!0,epsilon:1.35,minArea:12,minHoleArea:50,snapOrtho:!0,cornerRadius:0}),smoothWalls:Dt(c,{denoise:!1,epsilon:1.1,minArea:12,minHoleArea:50,snapOrtho:!0,cornerRadius:0}),segments:a,robot:m,charger:g,paths:h,noGo:f("no_go_area",6),noMop:f("no_mop_area",6),virtualWalls:f("virtual_wall",4),activeZones:f("active_zone",6),bounds:e}}function Ao(i){let n=[];for(let e=0;e+1<i.length;e+=2){let t=i[e],o=i[e+1];!Number.isFinite(t)||!Number.isFinite(o)||n.length>=2&&n[n.length-2]===t&&n[n.length-1]===o||n.push(t,o)}return n}function Fi(i){let n="";for(let e of i){let t=e.length&-2;if(!(t<4)){n+=`M${e[0]} ${e[1]}L`;for(let o=2;o<t;o+=2)n+=(o>2?" ":"")+`${e[o]} ${e[o+1]}`}}return n}function Eo(i,n){let e;for(let[t,o]of i)(!e||Math.abs(t-n)<Math.abs(e.y-n))&&(e={y:t,runs:o});return e}function Li(i,n,e){return!!i.get(Math.floor(e))?.some(([o,s])=>n>=o&&n<o+s)}function qi(i,n,e){if(i.kind==="vector"){let r=n/i.pixelSize,c=e/i.pixelSize;return i.segments.find(a=>Li(a.rows,r,c))?.id}let[t,o]=he(i,n,e),s=i.rooms.filter(r=>t>=r.box[0]&&t<=r.box[2]&&o>=r.box[1]&&o<=r.box[3]);return s.sort((r,c)=>(r.box[2]-r.box[0])*(r.box[3]-r.box[1])-(c.box[2]-c.box[0])*(c.box[3]-c.box[1])),s[0]?.id}function Mo(i){return(Math.round((Number(i)||0)/90)*90%360+360)%360}function Vi(i,n,e,t){let o=_o(i.calibration_points);if(!o)return;let s={kind:"image",url:n,width:e,height:t,rotation:0,affine:o,rooms:[],bounds:{minX:0,minY:0,maxX:e,maxY:t}},r=i.rooms&&typeof i.rooms=="object"?Object.values(i.rooms):[];for(let a of r){let l=Number(a.room_id??a.id);if(!Number.isFinite(l)||![a.x0,a.y0,a.x1,a.y1].every(Number.isFinite))continue;let d=[Math.min(a.x0,a.x1),Math.min(a.y0,a.y1),Math.max(a.x0,a.x1),Math.max(a.y0,a.y1)],m=Number.isFinite(a.x)?a.x:(d[0]+d[2])/2,g=Number.isFinite(a.y)?a.y:(d[1]+d[3])/2;s.rooms.push({id:l,box:d,mid:L(s,m,g)})}let c=i.vacuum_position;if(c&&Number.isFinite(c.x)){let[a,l]=L(s,c.x,c.y);s.robot={x:a,y:l,angle:0}}return s}var H=i=>typeof i=="number"&&Number.isFinite(i)?i:Number(i);function ji(i,n,e,t,o){let s=o*Math.PI/180,r=Math.cos(s),c=Math.sin(s);return[[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]].map(([a,l])=>[i+a*r-l*c,n+a*c+l*r])}function Ui(i){return(Array.isArray(i?.furnitures)?i.furnitures:[]).map(e=>({x:H(e.x),y:H(e.y),w:H(e.width),h:H(e.height),angle:H(e.angle)||0,type:e.type?String(e.type):void 0})).filter(e=>[e.x,e.y,e.w,e.h].every(Number.isFinite)&&e.w>0&&e.h>0)}var Xe=50;function It(i){return(Array.isArray(i)?i:[]).map(e=>[e.x0,e.y0,e.x1,e.y1,e.x2,e.y2,e.x3,e.y3].map(H)).filter(e=>e.every(Number.isFinite))}function Oi(i){let n=i.filter((t,o)=>o%2===0),e=i.filter((t,o)=>o%2===1);return[Math.min(...n),Math.min(...e),Math.max(...n),Math.max(...e)]}function Ki(i){let n=It(i?.deleted_carpets).map(Oi),e=It(i?.detected_carpets).filter(t=>{let[o,s,r,c]=Oi(t);return!n.some(a=>o>=a[0]-Xe&&s>=a[1]-Xe&&r<=a[2]+Xe&&c<=a[3]+Xe)});return[...It(i?.carpets),...e]}var De={passableThresholds:[],impassableThresholds:[],ramps:[],curtains:[]};function Je(i){let n=Array.isArray(i)?i:[],e=[];for(let t of n){if(!t||typeof t!="object")continue;if(Array.isArray(t)){let c=t.map(H);c.length>=8&&c.slice(0,8).every(Number.isFinite)?e.push({kind:"area",points:c.slice(0,8)}):c.length>=4&&c.slice(0,4).every(Number.isFinite)&&e.push({kind:"line",points:c.slice(0,4)});continue}let o=t,s=[o.x0,o.y0,o.x1,o.y1,o.x2,o.y2,o.x3,o.y3].map(H);if(s.every(Number.isFinite)){e.push({kind:"area",points:s});continue}let r=[o.x0,o.y0,o.x1,o.y1].map(H);r.every(Number.isFinite)&&e.push({kind:"line",points:r})}return e}function Bi(i){return i?{passableThresholds:Je(i.passable_thresholds),impassableThresholds:Je(i.impassable_thresholds),ramps:Je(i.ramps),curtains:Je(i.curtains)}:De}function Wi(i){let n=i?.obstacles&&typeof i.obstacles=="object"?Object.entries(i.obstacles):[],e=Object.entries(i?.obstacle_picture??{});return n.map(([t,o])=>({id:t,x:H(o.x),y:H(o.y),type:o.type?String(o.type):void 0,room:o.room?String(o.room):void 0,possibility:Number.isFinite(H(o.possibility))?H(o.possibility):void 0,ignored:/ignored/i.test(String(o.ignore_status??""))&&!/not ignored/i.test(String(o.ignore_status??"")),picture:e.find(([s])=>s.split(":")[0].trim()===t)?.[1]})).filter(t=>Number.isFinite(t.x)&&Number.isFinite(t.y))}function Ro(i,n){if(i.segments.length!==n.segments.length)return!1;for(let e=0;e<i.segments.length;e++)if(i.segments[e].id!==n.segments[e].id)return!1;return Math.abs(i.bounds.minX-n.bounds.minX)<100&&Math.abs(i.bounds.maxY-n.bounds.maxY)<100}var et=class{constructor(n,e=2500,t=15e3,o=5e3){this.onChange=n;this.minInterval=e;this.fetchTimeout=t;this.retryDelay=o;this.loading=!1;this.keepPath=!1;this.nextAllowed=0;this.disposed=!1}update(n,e,t=e,o=!1){if(this.disposed=!1,this.hass=n,this.keepPath=o,!e){this._cancelPending(),this.loadedKey=void 0,(this.map||this.error||this.loading)&&(this.map=void 0,this.error=void 0,this.loading=!1,this.onChange());return}let s=t||e;s===this.loadedKey||s===this.inflight||s===this.queued?.key||(this.queued={url:e,key:s},this.schedule())}dispose(){this.disposed=!0,this._cancelPending(),this.hass=void 0,this.loading=!1}reset(){this._cancelPending(),this.map=void 0,this.error=void 0,this.loadedKey=void 0,this.loading=!1,this.nextAllowed=0}_cancelPending(){this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0;let n=this.abort;this.abort=void 0,n?.abort(),this.inflight=void 0}schedule(){if(this.disposed||this.inflight!==void 0)return;this.timer!==void 0&&clearTimeout(this.timer);let n=Math.max(0,this.nextAllowed-Date.now());this.timer=setTimeout(()=>{this.timer=void 0,this.fetch()},n)}async fetch(){let n=this.queued,e=this.hass;if(this.disposed||!n||!e)return;this.queued=void 0,this.inflight=n.key,this.nextAllowed=Date.now()+this.minInterval,this.map||(this.loading=!0,this.onChange());let t=new AbortController;this.abort=t;let o=setTimeout(()=>t.abort(),this.fetchTimeout);try{let{url:s}=n,c=!/[?&]token=/.test(s)&&e.fetchWithAuth?await e.fetchWithAuth(s,{signal:t.signal,cache:"no-store"}):await fetch(e.hassUrl?e.hassUrl(s):s,{credentials:"same-origin",cache:"no-store",signal:t.signal});if(!c.ok)throw new Error(`HTTP ${c.status}`);let a=await Ii(new Uint8Array(await c.arrayBuffer()));if(this.abort!==t)return;!a.paths.length&&this.keepPath&&this.map?.paths.length&&Ro(this.map,a)&&(a.paths=this.map.paths),this.map=a,this.loadedKey=n.key,this.error=void 0}catch(s){if(this.abort!==t||this.disposed)return;this.error=s?.name==="AbortError"?"Request timed out":s?.message??String(s),this.nextAllowed=Date.now()+this.retryDelay}finally{clearTimeout(o),this.abort===t&&(this.abort=void 0,this.loading=!1,this.inflight=void 0,this.disposed||(this.onChange(),this.queued&&this.schedule()))}}};function ne([i,n],e){switch((e%360+360)%360){case 90:return[-n,i];case 180:return[-i,-n];case 270:return[n,-i];default:return[i,n]}}function tt(i,n){let e=[ne([i.minX,i.minY],n),ne([i.maxX,i.minY],n),ne([i.maxX,i.maxY],n),ne([i.minX,i.maxY],n)];return{minX:Math.min(...e.map(t=>t[0])),minY:Math.min(...e.map(t=>t[1])),maxX:Math.max(...e.map(t=>t[0])),maxY:Math.max(...e.map(t=>t[1]))}}function Zi(i,n,e,t=.04){let o=Math.max(1,i.maxX-i.minX),s=Math.max(1,i.maxY-i.minY),r=(i.minX+i.maxX)/2,c=(i.minY+i.maxY)/2,a=n>0&&e>0?n/e:o/s,l=o*(1+t*2),d=s*(1+t*2);return l/d>a?d=l/a:l=d*a,{x:r-l/2,y:c-d/2,w:l,h:d}}var ge=(i,n)=>n>0?n/i.w:1;function Yi(i,n,e){let t=ge(i,n);return[(e[0]-i.x)*t,(e[1]-i.y)*t]}function Vt(i,n,e){let t=ge(i,n);return[e[0]/t+i.x,e[1]/t+i.y]}function Ie(i,n,e,t,o,s){let r=Math.min(s,Math.max(o,i.w/e)),c=r/i.w,a=Vt(i,n,t);return{x:a[0]-(a[0]-i.x)*c,y:a[1]-(a[1]-i.y)*c,w:r,h:i.h*c}}function jt(i,n,e,t){let o=ge(i,n);return{...i,x:i.x-e/o,y:i.y-t/o}}function Gi(i,n){let e=Math.min(n.maxX,Math.max(n.minX,i.x+i.w/2)),t=Math.min(n.maxY,Math.max(n.minY,i.y+i.h/2));return{...i,x:e-i.w/2,y:t-i.h/2}}function Xi(i,n,e){if(!(n>0&&e>0))return i;let t=i.w*(e/n),o=i.y+i.h/2;return{...i,y:o-t/2,h:t}}var Ut=["blue","green","amber","purple","cyan","deep-orange","pink","light-green","indigo","teal","lime","orange","light-blue","brown"],U=i=>`var(--${Ut[(Math.abs(i)-1+Ut.length)%Ut.length]}-color)`,To=8,Co=6,No=400,Po=24,it=5,Ji=200,Qi=100;function Ho(i,n,e){return!!i&&n-i.at<=No&&Math.hypot(e[0]-i.pos[0],e[1]-i.pos[1])<=Po}var Oo=i=>i.replace(/[^a-z0-9:_-]/gi,""),fe=class extends O{constructor(){super();this._pointers=new Map;this._onDown=e=>{if(!this._view||!this.model||e.button>0||e.target.closest?.(".overlay-control"))return;e.currentTarget.setPointerCapture?.(e.pointerId);let t=this._local(e);if(this._pointers.set(e.pointerId,t),this._pointers.size===2){let[s,r]=[...this._pointers.values()];this._draft=void 0,this._edit=void 0,this._gesture={kind:"pinch",start:t,last:[(s[0]+r[0])/2,(s[1]+r[1])/2],dist:Math.hypot(s[0]-r[0],s[1]-r[1]),moved:!0};return}if(this.mode==="zone"){let s=this._toMm(t),r=Di(this.zones,s);if(r>=0){this._gesture={kind:"move",start:t,last:t,moved:!1,index:r,origin:this.zones[r],grab:s};return}}let o=this.mode==="zone"&&this.zones.length<it;this._gesture={kind:o?"draw":"tap",start:t,last:t,moved:!1}};this._onMove=e=>{let t=this._gesture;if(!t||!this._pointers.has(e.pointerId))return;let o=this._local(e);if(this._pointers.set(e.pointerId,o),t.kind==="pinch"&&this._pointers.size>=2){let[s,r]=[...this._pointers.values()],c=[(s[0]+r[0])/2,(s[1]+r[1])/2],a=Math.hypot(s[0]-r[0],s[1]-r[1]),l=jt(this._view,this._size[0],c[0]-t.last[0],c[1]-t.last[1]);t.dist&&a>0&&(l=Ie(l,this._size[0],a/t.dist,c,...this._limits())),this._setView(l),t.last=c,t.dist=a,e.preventDefault();return}if(!(!t.moved&&Math.hypot(o[0]-t.start[0],o[1]-t.start[1])<Co)){if(t.moved=!0,t.kind==="move"&&t.origin&&t.grab&&t.index!==void 0){let s=this._toMm(o),r=s[0]-t.grab[0],c=s[1]-t.grab[1],a=t.origin;this._edit={index:t.index,zone:[a[0]+r,a[1]+c,a[2]+r,a[3]+c]}}else if(t.kind==="resize"&&t.fixed&&t.index!==void 0)this._edit={index:t.index,zone:qt(t.fixed,this._toMm(o),Ji)};else if(t.kind==="draw")this._draft=[this._toContent(t.start),this._toContent(o)];else{if(t.kind==="tap"&&(t.kind="pan"),!this.zoomed&&e.pointerType==="touch")return;this._setView(jt(this._view,this._size[0],o[0]-t.last[0],o[1]-t.last[1]))}t.last=o}};this._onUp=e=>{let t=this._gesture;if(this._pointers.delete(e.pointerId),!!t){if(t.kind==="pinch"){if(this._pointers.size===0)this._gesture=void 0;else{let[o]=[...this._pointers.values()];this._gesture={kind:"pan",start:o,last:o,moved:!0}}return}if(this._gesture=void 0,e.type==="pointercancel"){this._draft=void 0,this._edit=void 0;return}if(t.kind==="move"||t.kind==="resize"){let o=this._edit;this._edit=void 0,t.moved&&o&&this._emit("zones-change",{zones:this.zones.map((s,r)=>r===o.index?o.zone:s)});return}if(t.kind==="draw"&&t.moved&&this._draft){let[o,s]=this._draft;this._draft=void 0;let r=Lt(this.model,o,s);r[2]-r[0]>=200&&r[3]-r[1]>=200&&this._emit("zones-change",{zones:[...this.zones,r]});return}t.moved?this._lastTap=void 0:this._onTap(t.start,e.timeStamp)}};this._onWheel=e=>{if(!this._view||!(e.ctrlKey||e.metaKey))return;e.preventDefault();let t=Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0025));this._setView(Ie(this._view,this._size[0],t,this._local(e),...this._limits()))};this.mode="all",this.rooms=[],this.selected=[],this.zones=[],this.extraRotation=0,this.insetTop=0,this.insetBottom=0,this.showPath=!0,this.showRestrictions=!0,this.showLabels=!0,this.simplifyMap=!0,this.activeRooms=[],this.completedRooms=[],this.furniture=[],this.carpets=[],this.obstacles=[],this.features=De,this.labels={zoomIn:"+",zoomOut:"-",fit:"Fit",deleteZone:"x",editZone:"Zone"},this._size=[0,0],this.addEventListener("pointermove",this._onMove),this.addEventListener("pointerup",this._onUp),this.addEventListener("pointercancel",this._onUp)}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(([e])=>{let{width:t,height:o}=e.contentRect;if(t===this._size[0]&&o===this._size[1])return;let s=this._size[0]>0&&this.zoomed;this._size=[t,o],s&&(this._view=Xi(this._view,t,o)),(!s||!this.zoomed)&&this._fit()}),this._ro.observe(this)}disconnectedCallback(){this._ro?.disconnect(),this._ro=void 0,this._pointers.clear(),this._gesture=void 0,this._draft=void 0,this._edit=void 0,super.disconnectedCallback()}get rotation(){return(((this.model?.rotation??0)+(this.extraRotation||0))%360+360)%360}get _world(){return this.model?tt(this.model.bounds,this.rotation):void 0}get preferredAspect(){let e=this._world;return e?Math.min(1.8,Math.max(.8,(e.maxX-e.minX)/Math.max(1,e.maxY-e.minY))):1.25}willUpdate(e){(e.has("insetTop")&&e.get("insetTop")!==void 0||e.has("insetBottom")&&e.get("insetBottom")!==void 0)&&this._fit(),(e.has("model")||e.has("extraRotation"))&&(this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")!==this._fitted&&this._fit()}fit(){this._fit()}zoom(e){this._view&&this._setView(Ie(this._view,this._size[0],e,[this._size[0]/2,this._size[1]/2],...this._limits()))}_fitView(){let e=this._world,[t,o]=this._size;if(!e||!(t>0)||!(o>0))return;let s=Math.min(this.insetTop||0,o*.28),r=Math.min(this.insetBottom||0,o*.35),c=Math.max(40,o-s-r),a=Zi(e,t,c),l=a.w/t;return{x:a.x,y:a.y-s*l,w:a.w,h:o*l}}_fit(){let e=this._fitView();e&&(this._view=e,this._fitted=this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")}_limits(){let e=this._fitView()?.w??this._view?.w??1;return[e/To,e]}_setView(e){let t=this._world;this._view=t?Gi(e,t):e}get zoomed(){return!this._view||!this._world?!1:this._view.w<this._limits()[1]*.98}_local(e){let t=this.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]}_toContent(e){return ne(Vt(this._view,this._size[0],e),-this.rotation)}_toScreen(e){return Yi(this._view,this._size[0],ne(e,this.rotation))}get _shownZones(){if(this.mode!=="zone")return[];let e=this._edit;return e?this.zones.map((t,o)=>o===e.index?e.zone:t):this.zones}_toMm(e){let t=this._toContent(e);return he(this.model,t[0],t[1])}_corners(e){let t=[[e[0],e[1]],[e[2],e[1]],[e[2],e[3]],[e[0],e[3]]];return{mm:t,screen:t.map(o=>this._toScreen(L(this.model,o[0],o[1])))}}_handleCorner(e){return e.reduce((t,o,s)=>o[0]+o[1]>e[t][0]+e[t][1]?s:t,0)}_onHandleDown(e,t){if(e.button>0)return;e.stopPropagation(),e.preventDefault(),e.currentTarget.setPointerCapture?.(e.pointerId);let{mm:o,screen:s}=this._corners(this.zones[t]),r=o[(this._handleCorner(s)+2)%4],c=this._local(e);this._pointers.set(e.pointerId,c),this._gesture={kind:"resize",start:c,last:c,moved:!1,index:t,fixed:r}}_onHandleKey(e,t){let s={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!s)return;e.preventDefault();let r=this.zones[t],{mm:c,screen:a}=this._corners(r),l=this._handleCorner(a),d=this._toMm(a[l]),m=this._toMm([a[l][0]+s[0]*20,a[l][1]+s[1]*20]),g=Math.hypot(m[0]-d[0],m[1]-d[1])||1,f=[Math.round((m[0]-d[0])/g*Qi),Math.round((m[1]-d[1])/g*Qi)],h=e.shiftKey?[r[0]+f[0],r[1]+f[1],r[2]+f[0],r[3]+f[1]]:qt(c[(l+2)%4],[c[l][0]+f[0],c[l][1]+f[1]],Ji);this._emit("zones-change",{zones:this.zones.map((b,v)=>v===t?h:b)})}_onTap(e,t){if(this.mode==="zone")return;let o=this._lastTap;if(!Ho(o,t,e)){this._lastTap={at:t,pos:e,picked:this._pick(e)};return}this._lastTap=void 0,o.picked&&this._emit("tap-undo",void 0),this._setView(Ie(this._view,this._size[0],2,e,...this._limits()))}_pick(e){let t=this.model,o=this._toContent(e);if(this.mode==="spot"||this.mode==="goto")return this._emit("point-change",{point:he(t,o[0],o[1])}),!0;let s=qi(t,o[0],o[1]);return s===void 0||this.rooms.find(r=>r.id===s)?.hidden?!1:(this._emit("room-tap",{id:s}),!0)}_emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}updated(){this.setAttribute("mode",this.mode),this.toggleAttribute("interactive",this.mode==="zone"||this.mode==="spot"||this.mode==="goto"||this.zoomed)}render(){let e=this.model,t=this._view;if(!e||!t)return u``;let o=this.rotation;return u`
      <svg
        class="map"
        viewBox="${t.x} ${t.y} ${t.w} ${t.h}"
        preserveAspectRatio="xMidYMid meet"
        @pointerdown=${this._onDown}
        @wheel=${this._onWheel}
        aria-hidden="true"
      >
        <g transform="rotate(${o})">${e.kind==="vector"?this._vector(e):this._image(e)}${this._overlays(e)}</g>
      </svg>
      ${this._labels(e)}
      <div class="controls overlay-control">
        <button @click=${()=>this.zoom(1.6)} aria-label=${this.labels.zoomIn} title=${this.labels.zoomIn}><ha-icon icon="mdi:plus"></ha-icon></button>
        <button @click=${()=>this.zoom(1/1.6)} aria-label=${this.labels.zoomOut} title=${this.labels.zoomOut}><ha-icon icon="mdi:minus"></ha-icon></button>
        <button @click=${()=>this.fit()} aria-label=${this.labels.fit} title=${this.labels.fit}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button>
      </div>
    `}_vector(e){let t=e.pixelSize,o=new Set(this.selected),s=new Set(this.activeRooms),r=new Set(this.completedRooms),c=s.size>0&&o.size===0,a=new Set(this.rooms.filter(h=>h.hidden).map(h=>h.id)),l=h=>h.join(" "),d=this.simplifyMap,m=e.segments.filter(h=>!a.has(h.id)),g=!!(e.smoothFloor||m.length),f=h=>{if(a.has(h))return"room hidden-room";let b=["room"];return o.has(h)&&b.push("selected"),h===this.currentRoom?b.push("current"):c&&(r.has(h)?b.push("done"):s.has(h)?b.push("queued"):b.push("excluded")),b.join(" ")};return R`
      <g transform="scale(${t})" class=${d?"smooth":""} shape-rendering=${d?"geometricPrecision":"crispEdges"}>
        ${d&&g?R`
            <g class="wall-halo">
              ${e.smoothFloor?R`<path class="halo-stroke" fill-rule="evenodd" d=${e.smoothFloor}></path>`:p}
              ${m.map(h=>R`<path class="halo-stroke" fill-rule="evenodd" d=${h.smoothD}></path>`)}
            </g>
            <g class="wall-mask">
              ${e.smoothFloor?R`<path class="halo-mask" fill-rule="evenodd" d=${e.smoothFloor}></path>`:p}
              ${m.map(h=>R`<path class="halo-mask" fill-rule="evenodd" d=${h.smoothD}></path>`)}
            </g>
            ${e.smoothFloor?R`<path class="floor" fill-rule="evenodd" d=${e.smoothFloor}></path>`:p}
            ${e.segments.map(h=>R`<path class=${f(h.id)} style="--room-color:${U(h.id)}" fill-rule="evenodd" d=${h.smoothD}></path>`)}
          `:R`
            <path class="floor" fill-rule=${d?"evenodd":"nonzero"} d=${d?e.smoothFloor:e.floor}></path>
            ${e.segments.map(h=>R`<path class=${f(h.id)} style="--room-color:${U(h.id)}" fill-rule=${d?"evenodd":"nonzero"} d=${d?h.smoothD:h.d}></path>`)}
            <path class="walls" fill-rule=${d?"evenodd":"nonzero"} d=${d?e.smoothWalls:e.walls}></path>
          `}
      </g>
      ${this._extras(e)}
      ${this.showRestrictions?R`
          ${e.noGo.map(h=>R`<polygon class="nogo" vector-effect="non-scaling-stroke" points=${l(h)}></polygon>`)}
          ${e.noMop.map(h=>R`<polygon class="nomop" vector-effect="non-scaling-stroke" points=${l(h)}></polygon>`)}
          ${e.virtualWalls.map(h=>R`<line class="vwall" vector-effect="non-scaling-stroke" x1=${h[0]} y1=${h[1]} x2=${h[2]} y2=${h[3]}></line>`)}
          ${this._featureLayer(e,this.features.ramps,"ramp")}
          ${this._featureLayer(e,this.features.passableThresholds,"threshold-passable")}
          ${this._featureLayer(e,this.features.impassableThresholds,"threshold-impassable")}
          ${this._featureLayer(e,this.features.curtains,"curtain")}`:p}
      ${e.activeZones.map(h=>R`<polygon class="active-zone" vector-effect="non-scaling-stroke" points=${l(h)}></polygon>`)}
      ${this.showPath&&e.paths.length?this._path(e.paths):p}
      ${e.charger?this._charger(e.charger.x,e.charger.y,this._markerScale(15,9)):p}
      ${e.robot?this._robot(e.robot.x,e.robot.y,e.robot.angle,this._markerScale(17,10)):p}
    `}_path(e){let t=Fi(e);return t?R`<path class="path" vector-effect="non-scaling-stroke" d=${t}></path>`:p}_featureLayer(e,t,o){return t.length?t.map(s=>{if(s.kind==="area"){let d=[];for(let m=0;m+1<s.points.length;m+=2)d.push(...L(e,s.points[m],s.points[m+1]));return R`<polygon class=${o} vector-effect="non-scaling-stroke" points=${d.join(" ")}></polygon>`}let[r,c]=L(e,s.points[0],s.points[1]),[a,l]=L(e,s.points[2],s.points[3]);return R`<line class=${o} vector-effect="non-scaling-stroke" x1=${r} y1=${c} x2=${a} y2=${l}></line>`}):p}_extras(e){let t=o=>{let s=[];for(let r=0;r+1<o.length;r+=2)s.push(...L(e,o[r],o[r+1]));return s.join(" ")};return R`
      ${this.carpets.map(o=>R`<polygon class="carpet" vector-effect="non-scaling-stroke" points=${t(o)}></polygon>`)}
      ${this.furniture.map(o=>R`<polygon class="furniture" vector-effect="non-scaling-stroke" points=${t(ji(o.x,o.y,o.w,o.h,o.angle).flat())}>${o.type?R`<title>${o.type}</title>`:p}</polygon>`)}`}_image(e){return R`<image href=${e.url} x="0" y="0" width=${e.width} height=${e.height}></image>`}_markerScale(e,t){let o=e*ge(this._view,this._size[0]);return o>=t?1:t/Math.max(o,.001)}_charger(e,t,o){return R`
      <g transform="translate(${e} ${t}) rotate(${-this.rotation}) scale(${o})">
        <circle class="charger-base" vector-effect="non-scaling-stroke" r="15"></circle>
        <path class="charger-bolt" transform="translate(-9 -9) scale(0.75)" d="M7,2V13H10V22L17,10H13L17,2H7Z"></path>
      </g>`}_robot(e,t,o,s){return R`
      <g transform="translate(${e} ${t}) rotate(${o}) scale(${s})">
        <circle class="robot-body" vector-effect="non-scaling-stroke" r="17"></circle>
        <circle class="robot-lidar" cx="0" cy="-8" r="5.5"></circle>
      </g>`}_overlays(e){let t=this._shownZones.map((s,r)=>R`<polygon class="zone ${this._edit?.index===r?"editing":""}" vector-effect="non-scaling-stroke" points=${Ft(e,s).join(" ")}></polygon>`),o=R``;if(this._draft){let s=Lt(e,this._draft[0],this._draft[1]);o=R`<polygon class="zone draft" vector-effect="non-scaling-stroke" points=${Ft(e,s).join(" ")}></polygon>`}return R`${t}${o}`}_labels(e){let t=this._view,o=ge(t,this._size[0]),s=new Map(this.selected.map((g,f)=>[g,f+1])),r=new Set(this.completedRooms),c=new Map;if(e.kind==="vector")for(let g of e.segments)c.set(g.id,{mid:g.mid,size:g.size});else for(let g of e.rooms)c.set(g.id,{mid:g.mid});let a=this.showLabels?this.rooms.map(g=>{let f=c.get(g.id);if(!f||g.hidden)return p;let[h,b]=this._toScreen(f.mid);if(h<-40||b<-20||h>this._size[0]+40||b>this._size[1]+20)return p;let v=s.get(g.id);if(e.kind==="image"&&!v)return p;let x=this.rotation%180?f.size?.[1]:f.size?.[0],S=x?x*o:999,_=g.id===this.currentRoom,z=!v&&!_&&r.has(g.id),T=S>46||_,D=g.icon&&/^mdi:[a-z0-9-]+$/.test(g.icon)?g.icon:"mdi:home-outline";return u`<div class="label ${T||v?"":"icon-only"}" style="left:${h}px;top:${b}px;--room-color:${U(g.id)}">
            ${v?u`<span class="order">${v}</span>`:_?u`<span class="live-dot"></span>`:z?u`<span class="done-dot"><ha-icon icon="mdi:check"></ha-icon></span>`:u`<ha-icon icon=${Oo(D)}></ha-icon>`}
            ${T?u`<span class="name">${g.name}</span>`:p}
          </div>`}):[],l=this._shownZones.map((g,f)=>{let{screen:h}=this._corners(g),b=h.reduce((x,S)=>S[0]-S[1]>x[0]-x[1]?S:x),v=h[this._handleCorner(h)];return u`<button
          class="zone-delete overlay-control"
          style="left:${b[0]}px;top:${b[1]}px"
          aria-label=${this.labels.deleteZone}
          title=${this.labels.deleteZone}
          @pointerdown=${x=>x.stopPropagation()}
          @click=${()=>this._emit("zones-change",{zones:this.zones.filter((x,S)=>S!==f)})}
        ><ha-icon icon="mdi:close"></ha-icon></button>
        <button
          class="zone-handle overlay-control"
          style="left:${v[0]}px;top:${v[1]}px"
          aria-label=${this.labels.editZone}
          title=${this.labels.editZone}
          @pointerdown=${x=>this._onHandleDown(x,f)}
          @keydown=${x=>this._onHandleKey(x,f)}
        ><ha-icon icon="mdi:arrow-top-left-bottom-right"></ha-icon></button>`}),d=u``;if(this.point&&(this.mode==="spot"||this.mode==="goto")){let[g,f]=this._toScreen(L(e,this.point[0],this.point[1]));d=u`<ha-icon class="pin" style="left:${g}px;top:${f}px" icon=${this.mode==="goto"?"mdi:map-marker":"mdi:map-marker-radius"}></ha-icon>`}let m=this.mode==="all"||this.mode==="rooms"?this.obstacles.map(g=>{let[f,h]=this._toScreen(L(e,g.x,g.y));if(f<0||h<0||f>this._size[0]||h>this._size[1])return p;let b=[g.type,g.room].filter(Boolean).join(", ");return u`<button
            class="obstacle overlay-control ${g.ignored?"ignored":""}"
            style="left:${f}px;top:${h}px"
            aria-label=${b}
            title=${b}
            @pointerdown=${v=>v.stopPropagation()}
            @click=${v=>this._emit("obstacle-tap",{id:g.id,anchor:v.currentTarget,keyboard:v.detail===0})}
          ><ha-icon icon=${g.picture?"mdi:camera-outline":"mdi:alert-outline"}></ha-icon></button>`}):[];return u`<div class="labels">${m}${a}${d}${l}</div>`}};fe.properties={model:{attribute:!1},mode:{attribute:!1},rooms:{attribute:!1},selected:{attribute:!1},zones:{attribute:!1},point:{attribute:!1},extraRotation:{attribute:!1},insetTop:{attribute:!1},insetBottom:{attribute:!1},showPath:{attribute:!1},showRestrictions:{attribute:!1},showLabels:{attribute:!1},simplifyMap:{attribute:!1},currentRoom:{attribute:!1},activeRooms:{attribute:!1},completedRooms:{attribute:!1},furniture:{attribute:!1},carpets:{attribute:!1},obstacles:{attribute:!1},features:{attribute:!1},labels:{attribute:!1},_view:{state:!0},_draft:{state:!0},_edit:{state:!0},_size:{state:!0}},fe.styles=F`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      user-select: none;
      -webkit-user-select: none;
      touch-action: pan-y;
      border-radius: 0;
      --map-accent: var(--card-accent, var(--primary-color, #0A84FF));
      font-family: var(--primary-font-family, -apple-system, BlinkMacSystemFont, "SF Pro Text", Roboto, sans-serif);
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
    .halo-stroke {
      fill: none;
      stroke: var(--primary-text-color);
      stroke-opacity: 0.58;
      stroke-width: 4.5;
      stroke-linejoin: round;
      stroke-linecap: round;
      vector-effect: non-scaling-stroke;
    }
    .halo-mask {
      fill: var(--map-bg, var(--maison-surface-2, color-mix(in srgb, var(--primary-text-color, #fff) 6%, var(--primary-background-color, #12151E))));
    }
    .room {
      fill: var(--room-color);
      opacity: 0.4;
      transition: opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
    }
    .smooth .room {
      stroke: var(--card-background-color, #fff);
      stroke-opacity: 0.5;
      stroke-width: 1;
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
    .room.queued {
      opacity: 0.52;
    }
    .room.excluded {
      opacity: 0.14;
    }
    .room.done {
      opacity: 0.34;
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
      max-width: 148px;
      padding: 3px 9px 3px 5px;
      box-sizing: border-box;
      border-radius: 999px;
      background: color-mix(in srgb, var(--card-background-color, #1C1C1E) 78%, transparent);
      backdrop-filter: blur(14px) saturate(1.6);
      -webkit-backdrop-filter: blur(14px) saturate(1.6);
      box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 3px 10px rgba(0, 0, 0, 0.28);
      font-size: 11px;
      font-weight: 600;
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
    .label .done-dot {
      flex: none;
      width: 15px;
      height: 15px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--success-color, #30D158);
      color: #fff;
      --mdc-icon-size: 11px;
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
      top: 8px;
      right: 8px;
      display: flex;
      flex-direction: column;
      border-radius: 12px;
      overflow: hidden;
      background: color-mix(in srgb, var(--card-background-color, #1C1C1E) 76%, transparent);
      backdrop-filter: blur(16px) saturate(1.6);
      -webkit-backdrop-filter: blur(16px) saturate(1.6);
      box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.14), 0 3px 12px rgba(0, 0, 0, 0.22);
    }
    .controls button {
      width: 32px;
      height: 32px;
      border: none;
      background: transparent;
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      --mdc-icon-size: 17px;
      -webkit-tap-highlight-color: transparent;
      transition: background 140ms ease;
    }
    .controls button + button {
      border-top: 0.5px solid rgba(255, 255, 255, 0.10);
    }
    @media (hover: hover) and (pointer: fine) {
      .controls button:hover {
        background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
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
  `;var q=typeof HTMLElement<"u"&&"showPopover"in HTMLElement.prototype;function Do(i,n,e){let t=n.getBoundingClientRect(),o=8,s=4,r=Math.min(Math.max(t.width,e),window.innerWidth-o*2),c=Math.min(Math.max(o,t.right-r),window.innerWidth-r-o),a=window.innerHeight-t.bottom-s-o,l=t.top-s-o;i.style.left=`${Math.max(o,Math.min(c,t.left))}px`,i.style.width=`${r}px`,i.scrollHeight<=a||a>=l?(i.style.top=`${t.bottom+s}px`,i.style.bottom="auto",i.style.maxHeight=`${Math.max(120,a)}px`):(i.style.top="auto",i.style.bottom=`${window.innerHeight-t.top+s}px`,i.style.maxHeight=`${Math.max(120,l)}px`)}var oe=class{constructor(n,e,t=260){this.host=n;this.cls=e;this.minWidth=t;this.closedAt=0;this.keyboard=!1;this.onToggle=n=>{n.newState==="closed"&&this.key&&this.closed()};this.onScroll=n=>{let e=this.el;e&&n.composedPath().includes(e)||this.close()};this.onResize=()=>this.close();this.onKey=n=>{this.keyboard=!0;let e=[...n.currentTarget.querySelectorAll('[role="option"]')],t=e.indexOf(this.host.renderRoot.activeElement),o=-1;n.key==="ArrowDown"?o=(t+1)%e.length:n.key==="ArrowUp"?o=(t-1+e.length)%e.length:n.key==="Home"?o=0:n.key==="End"?o=e.length-1:n.key==="Tab"&&this.close(),o>=0&&e.length&&(n.preventDefault(),e[o].focus())};n.addController(this)}get el(){return this.host.renderRoot?.querySelector(`.${this.cls}`)??null}open(n,e,t){if(this.key===n){this.close();return}this.key=n,this.anchor=e,this.keyboard=t,this.host.requestUpdate()}close(){let n=this.el;n?.matches(":popover-open")&&n.hidePopover(),this.key&&this.closed()}hostUpdated(){let n=this.el;if(!n||!q)return;if(!this.key){n.matches(":popover-open")&&n.hidePopover();return}if(!this.anchor?.isConnected){this.close();return}let e=n.matches(":popover-open"),t=this.shownKey!==this.key||this.shownAnchor!==this.anchor;if(e||(n.showPopover(),window.addEventListener("scroll",this.onScroll,!0),window.addEventListener("resize",this.onResize)),!e||t){Do(n,this.anchor,this.minWidth);let o=n.querySelector('[aria-selected="true"]')??n.querySelector('[role="option"]');o?.focus({preventScroll:!0}),o?.scrollIntoView({block:"nearest"}),this.shownKey=this.key,this.shownAnchor=this.anchor}}hostDisconnected(){this.close()}render(n,e,t){return q?u`<div class=${this.cls} popover="auto" role=${e} aria-label=${t} @toggle=${this.onToggle} @keydown=${this.onKey}>${n}</div>`:p}closed(){window.removeEventListener("scroll",this.onScroll,!0),window.removeEventListener("resize",this.onResize);let n=this.anchor,e=this.host.renderRoot,t=!!e.activeElement?.closest?.(`.${this.cls}`);this.key=void 0,this.anchor=void 0,this.shownKey=void 0,this.shownAnchor=void 0,this.closedAt=Date.now(),this.host.requestUpdate(),t&&this.keyboard&&n?.isConnected?n.focus({preventScroll:!0}):t&&e.activeElement.blur()}};function se(i){return n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),i())}}function be(i,n,e){let t=()=>i.moreInfo(n.entity_id);return u`<div class="row-head" role="button" tabindex="0" @click=${t} @keydown=${se(t)} aria-label=${`${e}: ${i.t("common.more_info")}`}>
    <ha-state-icon class="row-icon" .hass=${i.hass} .stateObj=${n}></ha-state-icon>
    <span class="row-name">${e}</span>
  </div>`}function re(i,n,e={}){let t=i.st(n);if(!n||!t)return p;let o=n.split(".")[0],s=e.label??i.label(n,e.roomName);switch(o){case"select":return Z(t)?u`<div class="row">${be(i,t,s)}${Kt(i,t,s)}</div>`:p;case"switch":return y(t)?u`<div class="row">${be(i,t,s)}${Io(i,t,s)}</div>`:p;case"number":return y(t)?u`<div class="row">${be(i,t,s)}${Bt(i,t,s)}</div>`:p;case"button":return t.state!=="unavailable"?u`<div class="row">${be(i,t,s)}${Fo(i,t,s,!!e.confirm)}</div>`:p;case"time":return y(t)?u`<div class="row">${be(i,t,s)}${Lo(i,t,s)}</div>`:p;case"sensor":case"binary_sensor":return y(t)?u`<div class="row">${be(i,t,s)}<span class="row-value">${i.fmt(t)}</span></div>`:p;default:return p}}function en(i,n,e=()=>({})){return n.map(t=>re(i,i.eid(t),e(t)))}function tn(i,n){return n.some(e=>{let t=i.st(i.eid(e));if(!t)return!1;let o=t.entity_id.split(".")[0];return o==="select"?Z(t):o==="button"?t.state!=="unavailable":y(t)})}function Kt(i,n,e,t="pill"){let o=i.value(n.entity_id)??n.state,s=n.attributes.options??[];if(q){let r=i.menuFor===n.entity_id;return u`<button
      class="${t}"
      aria-haspopup="listbox"
      aria-expanded=${r?"true":"false"}
      aria-label=${`${e}: ${i.fmt(n,o)}`}
      @click=${c=>i.openMenu(n.entity_id,c.currentTarget,c.detail===0)}
    >
      <span class="pill-value">${i.fmt(n,o)}</span>
      <ha-icon class="pill-chevron" icon=${r?"mdi:menu-up":"mdi:menu-down"}></ha-icon>
    </button>`}return u`<label class="${t}">
    <span class="pill-value">${i.fmt(n,o)}</span>
    <ha-icon class="pill-chevron" icon="mdi:menu-down"></ha-icon>
    <select
      aria-label=${e}
      .value=${o}
      @change=${r=>i.setOption(n.entity_id,r.target.value)}
    >
      ${s.map(r=>u`<option value=${r} ?selected=${r===o}>${i.fmt(n,r)}</option>`)}
    </select>
  </label>`}function Io(i,n,e){let t=(i.value(n.entity_id)??n.state)==="on";return u`<button
    class="toggle ${t?"on":""}"
    role="switch"
    aria-checked=${t?"true":"false"}
    aria-label=${e}
    @click=${()=>i.setSwitch(n.entity_id,!t)}
  ><span class="toggle-thumb"></span></button>`}function Fe(i){return i<=10?"wetness.dry":i<=22?"wetness.moist":"wetness.wet"}function Bt(i,n,e){let t=Number(n.attributes.min??0),o=Number(n.attributes.max??100),s=Number.isFinite(t)?t:0,r=Number.isFinite(o)&&o>=s?o:s,c=Number(n.attributes.step??1),a=Number.isFinite(c)&&c>0?c:1,l=Number(i.value(n.entity_id)??n.state),d=Number.isFinite(l)?Math.min(r,Math.max(s,l)):s,m=n.attributes.unit_of_measurement?` ${n.attributes.unit_of_measurement}`:"",g=String(a).split(".")[1]?.length??0,f=/_wetness_level$/.test(n.entity_id)&&s===1&&r===32,h=f?Fe(d):void 0,b=Number.isFinite(d)?h?`${i.t(h)} \xB7 ${d.toFixed(g)}`:`${d.toFixed(g)}${m}`:n.state;if((r-s)/a>15)return u`<div class="slider">
      <input
        type="range"
        min=${s}
        max=${r}
        step=${a}
        .value=${String(d)}
        aria-label=${e}
        @input=${x=>i.stepNumber(n.entity_id,Number(x.target.value))}
      />
      <span class="slider-value ${f?"wide":""}">${b}</span>
    </div>`;let v=x=>i.stepNumber(n.entity_id,Math.min(r,Math.max(s,Math.round(x/a)*a)));return u`<div class="stepper" role="group" aria-label=${e}>
    <button aria-label="-" ?disabled=${d<=s} @click=${()=>v(d-a)}><ha-icon icon="mdi:minus"></ha-icon></button>
    <span class="stepper-value">${b}</span>
    <button aria-label="+" ?disabled=${d>=r} @click=${()=>v(d+a)}><ha-icon icon="mdi:plus"></ha-icon></button>
  </div>`}function Fo(i,n,e,t){return t&&i.confirming===n.entity_id?u`<div class="confirm">
      <button class="text-button" @click=${()=>i.confirm(void 0)}>${i.t("common.cancel")}</button>
      <button class="text-button strong" @click=${()=>{i.confirm(void 0),i.press(n.entity_id)}}>${i.t("common.confirm")}</button>
    </div>`:u`<button class="text-button" aria-label=${e} @click=${()=>t?i.confirm(n.entity_id):i.press(n.entity_id)}>
    <ha-icon icon="mdi:play"></ha-icon>
  </button>`}function Lo(i,n,e){let t=(i.value(n.entity_id)??n.state).slice(0,5);return u`<input
    class="time"
    type="time"
    aria-label=${e}
    .value=${t}
    step="60"
    @change=${o=>{let s=o.target;s.value?i.setTime(n.entity_id,`${s.value}:00`):s.value=t}}
  />`}var nn={forward:i=>({rotation:0,velocity:i?300:150}),back:i=>({rotation:0,velocity:i?-200:-100}),left:i=>({rotation:i?90:45,velocity:0}),right:i=>({rotation:i?-90:-45,velocity:0})},nt=class{constructor(n,e=400,t=()=>{}){this.send=n;this.intervalMs=e;this.onError=t;this.generation=0;this.active=!1;this.inFlight=!1}start(n){this.stop(!1);let e=++this.generation;this.active=!0;let t=()=>{!this.active||e!==this.generation||(this.dispatch(n(),e),this.timer=setTimeout(t,this.intervalMs))};t()}stop(n){if(!this.active)return;let e=++this.generation;this.active=!1,this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0,n&&this.dispatch({rotation:0,velocity:0},e)}dispatch(n,e){if(this.inFlight){this.queued={move:n,generation:e};return}this.inFlight=!0,this.send(n).catch(t=>{e===this.generation&&this.onError(t)}).finally(()=>{this.inFlight=!1;let t=this.queued;this.queued=void 0,t&&t.generation===this.generation&&this.dispatch(t.move,t.generation)})}};var qo=/\b(?:\d{1,3}\.){3}\d{1,3}\b/g,Vo=/\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi,jo=/[\w.+-]+@[\w-]+\.[\w.-]+/g,Uo=/([?&](?:token|access_token|authSig)=)[^&"\s]+/g,Ko=/^(serial(_number)?|sn|mac(_address)?|token|access_token|did|uid|ip(_address)?|ssid|bssid|password|api_key|host|username|email|cloud_.*|account.*)$/i;function Le(i){return typeof i=="string"?i.replace(Uo,"$1REDACTED").replace(jo,"x@x").replace(qo,"x.x.x.x").replace(Vo,"xx:xx:xx:xx:xx:xx"):Array.isArray(i)?i.map(Le):i&&typeof i=="object"?Object.fromEntries(Object.entries(i).map(([n,e])=>[n,Ko.test(n)?"REDACTED":Le(e)])):i}function on(i,n,e,t,o,s){let r=e.deviceId?i.devices?.[e.deviceId]:void 0,c=[...e.vacuum&&!e.all.includes(e.vacuum)?[e.vacuum]:[],...e.all].map(l=>{let d=i.states[l],m=i.entities?.[l];return{entity_id:l,translation_key:m?.translation_key??null,entity_category:m?.entity_category??null,hidden:m?.hidden??!1,state:d?.state??null,attributes:d?Le(d.attributes):null}}),a=o.model;return{generated_at:new Date().toISOString(),card:{version:t,config:Le(n)},home_assistant:{version:i.config?.version,language:i.language,locale:i.locale,dark_mode:i.themes?.darkMode??null},client:{user_agent:navigator.userAgent,viewport:[window.innerWidth,window.innerHeight],device_pixel_ratio:window.devicePixelRatio,card_width:Math.round(s),popover_api:q},robot:{device_id:e.deviceId??null,manufacturer:r?.manufacturer??null,model:r?.model??null,vacuum:e.vacuum??null,integration:M,integration_version:Ti(i)??null,services:Object.keys(i.services?.[M]??{}).sort(),entities_found:e.all.length,global_keys:[...e.global.keys()].sort(),rooms_with_entities:[...e.rooms.keys()].sort((l,d)=>l-d)},rooms:me(i,e),map:{map_data_entity:o.mapData??null,map_data_state:o.mapData?i.states[o.mapData]?.state??null:null,map_camera_entity:o.mapCamera??null,loaded:o.loaded,loading:o.loading,error:o.error??null,uses_image_fallback:o.usesImage,model:a?{kind:a.kind,rotation:a.rotation,bounds:a.bounds,rooms:a.kind==="vector"?a.segments.map(l=>l.id):a.rooms.map(l=>l.id),robot:a.kind==="vector"?!!a.robot:null,charger:a.kind==="vector"?!!a.charger:null,paths:a.kind==="vector"?a.paths.length:null}:null},entities:c}}function sn(i,n){let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([JSON.stringify(i,null,2)],{type:"application/json"})),e.download=n,document.body.appendChild(e),e.click(),window.setTimeout(()=>{URL.revokeObjectURL(e.href),e.remove()},2e3)}function _e(i){let n=i.currentTarget;if(Math.abs(i.deltaY)<=Math.abs(i.deltaX)||n.scrollWidth<=n.clientWidth)return;let e=n.scrollWidth-n.clientWidth,t=Math.max(0,Math.min(e,n.scrollLeft+i.deltaY));t!==n.scrollLeft&&(i.preventDefault(),n.scrollLeft=t)}function ve(i){if(!(i instanceof HTMLElement))return;let n=i.scrollWidth-i.clientWidth;i.toggleAttribute("data-more-start",i.scrollLeft>1),i.toggleAttribute("data-more-end",i.scrollLeft<n-1)}var ye=i=>ve(i.currentTarget),ot=new WeakMap;function xe(i){if(i.pointerType!=="mouse"||i.button!==0)return;let n=i.currentTarget;n.scrollWidth<=n.clientWidth||ot.set(n,{pointerId:i.pointerId,startX:i.clientX,startLeft:n.scrollLeft,moved:!1})}function we(i){let n=i.currentTarget,e=ot.get(n);if(!e||e.pointerId!==i.pointerId)return;let t=i.clientX-e.startX;if(!e.moved){if(Math.abs(t)<5)return;e.moved=!0,n.setPointerCapture(i.pointerId),n.setAttribute("data-dragging","")}i.preventDefault(),n.scrollLeft=e.startLeft-t}function K(i){let n=i.currentTarget,e=ot.get(n);if(!e||e.pointerId!==i.pointerId||(ot.delete(n),n.removeAttribute("data-dragging"),!e.moved))return;let t=o=>{o.stopPropagation(),o.preventDefault()};n.addEventListener("click",t,{capture:!0,once:!0}),window.setTimeout(()=>n.removeEventListener("click",t,{capture:!0}),0)}var st=new Set,rn={overflow:"",scrollbarGutter:""};function an(i){if(!st.size){let n=document.documentElement;rn={overflow:n.style.overflow,scrollbarGutter:n.style.scrollbarGutter},window.innerWidth>n.clientWidth&&(n.style.scrollbarGutter="stable"),n.style.overflow="hidden"}st.add(i)}function Wt(i){st.delete(i)&&!st.size&&Object.assign(document.documentElement.style,rn)}var ae=[{key:"main_brush",reset:"button.reset_main_brush"},{key:"side_brush",reset:"button.reset_side_brush"},{key:"filter",reset:"button.reset_filter"},{key:"mop_pad",reset:"button.reset_mop_pad"},{key:"sensor_dirty",reset:"button.reset_sensor"},{key:"wheel_dirty",reset:"button.reset_wheel"},{key:"water_outlet_filter_dirty",reset:"button.reset_water_outlet_filter"},{key:"onboard_dirty_water_tank",reset:"button.reset_onboard_dirty_water_tank"}];function Zt(i,n){return{name:i.t(`consumable.${n.key}`),left:i.st(i.eid(`sensor.${n.key}_left`))}}function rt(i,n){let e=ae.find(o=>o.reset===`button.reset_${n}`);if(e)return Zt(i,e);let t=i.eid(`sensor.${n}_left`)??i.eid(`sensor.${n}_dirty_left`);return t?{name:i.label(t),left:i.st(t)}:{name:de(n)}}function at(i){let n=new Set;return i.filter(e=>{let t=e.left?.entity_id??e.name;return n.has(t)?!1:(n.add(t),!0)})}function ct(i,n){return y(n.left)?`${n.name} ${i.fmt(n.left)}`:n.name}var Ve=[{name:"cleaning",icon:"mdi:tune-variant"},{name:"rooms",icon:"mdi:floor-plan"},{name:"station",icon:"mdi:home-lightning-bolt-outline"},{name:"maintenance",icon:"mdi:wrench-outline"},{name:"settings",icon:"mdi:cog-outline"},{name:"history",icon:"mdi:history"}],lt=["select.cleangenius","select.cleaning_mode","select.cleangenius_mode","select.suction_level","number.wetness_level","select.water_volume","select.mop_pad_humidity","select.mop_pressure","select.cleaning_route"],pn=[["group.mode",["select.cleangenius","select.cleangenius_mode","select.cleaning_mode","switch.customized_cleaning"]],["group.suction",["select.suction_level","switch.max_suction_power","switch.large_particles_boost"]],["group.mopping",["number.wetness_level","select.water_volume","select.mop_pad_humidity","select.mop_pressure","switch.mopping_with_detergent","switch.mop_extend","select.mop_extend_frequency","switch.gap_cleaning_extension","switch.mopping_under_furnitures","switch.side_reach","switch.floor_direction_cleaning"]],["group.route",["select.cleaning_route","select.auto_recleaning","button.start_recleaning","select.low_lying_area_frequency","switch.dynamic_obstacle_cleaning"]],["group.carpets",["select.carpet_cleaning","switch.carpet_boost","switch.intensive_carpet_cleaning","switch.clean_carpets_first","switch.lift_chassis_on_carpet","switch.side_brush_carpet_rotate"]]],mn=["sensor.self_wash_base_status","sensor.auto_empty_status","sensor.drainage_status","sensor.station_drainage_status","sensor.dust_bag_drying_status","sensor.dust_bag_drying_left","sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status","sensor.hot_water_status","sensor.mop_pad","sensor.dust_collection","sensor.low_water_warning"],$e=["button.self_clean","button.manual_drying","button.start_auto_empty","button.manual_dust_bag_drying","button.base_station_cleaning","button.empty_water_tank","button.water_tank_draining","button.base_station_self_repair"],hn=new Set(["button.base_station_self_repair","button.empty_water_tank","button.water_tank_draining","button.start_fast_mapping","button.start_mapping"]),gn=[["group.mop_washing",["switch.self_clean","select.self_clean_frequency","number.self_clean_area","number.self_clean_time","select.washing_mode","select.water_temperature","switch.smart_mop_washing","switch.mop_washing_with_detergent","switch.auto_add_detergent","select.auto_rewashing"]],["group.drying",["switch.auto_drying","select.drying_time","switch.silent_drying"]],["group.emptying",["select.auto_empty_mode","switch.dust_bag_drying","switch.auto_water_refilling"]]],fn=[["group.obstacles",["switch.obstacle_avoidance","switch.ai_obstacle_detection","switch.ai_furniture_detection","switch.ai_pet_detection","switch.ai_fluid_detection","switch.fuzzy_obstacle_detection","switch.collision_avoidance","switch.stain_avoidance","select.stain_recognition","switch.active_light_enhanced_detection","switch.pet_focused_detection","switch.intelligent_recognition","switch.ai_obstacle_picture","switch.ai_obstacle_image_upload","switch.pet_picture","switch.obstacle_crossing","select.obstacle_crossing","switch.clearance_leg_obstacle_crossing","switch.active_suspension_crossing","select.auto_lds_coverage","switch.fill_light","switch.camera_light_brightness_auto","number.camera_light_brightness"]],["group.charging",["select.battery_charge_level","switch.power_saving","switch.resume_cleaning","switch.off_peak_charging","time.off_peak_charging_start","time.off_peak_charging_end"]],["group.dnd",["switch.dnd","time.dnd_start","time.dnd_end","switch.dnd_disable_auto_empty","switch.dnd_disable_resume_cleaning","switch.dnd_reduce_volume"]],["group.voice",["number.volume","switch.voice_assistant","switch.disable_voice_wake_up","select.voice_assistant_language","switch.streaming_voice_prompt","select.streaming_voice_prompt","switch.minimal_voice_prompts","switch.ring_light_always_on"]],["group.map",["select.selected_map","select.map_rotation","switch.multi_floor_map","sensor.relocation_status","sensor.mapping_time","button.start_fast_mapping","button.start_mapping","button.backup_saved_map","button.reload_shortcuts"]],["group.system",["switch.child_lock","switch.human_follow","switch.lds_state","sensor.task_type","sensor.stream_status","button.clear_warning"]]],bn=["sensor.total_cleaned_area","sensor.total_cleaning_time","sensor.cleaning_count","sensor.first_cleaning_date","sensor.cleaning_history","sensor.cruising_history"],cn=["select.order","select.name","select.visibility","select.floor_material","select.floor_material_direction"],ln=["select.cleaning_mode","select.suction_level","number.wetness_level","select.water_volume","select.mop_pad_humidity","select.mop_pressure","select.cleaning_times","select.cleaning_route"],Bo=["sensor.status","sensor.state","sensor.task_status","sensor.battery_level","sensor.charging_status","binary_sensor.charging_state","sensor.error","binary_sensor.problem","binary_sensor.maintenance","sensor.cleaned_area","sensor.cleaning_time","sensor.cleaning_progress","sensor.current_room","sensor.drying_progress","sensor.drying_left","sensor.firmware_version"];function Wo(){let i=new Set([...lt,...mn,...$e,...bn]);for(let[,n]of[...pn,...gn,...fn])n.forEach(e=>i.add(e));for(let n of ae)i.add(n.reset),i.add(`sensor.${n.key}_left`),i.add(`sensor.${n.key}_time_left`);return i}var Zo=Wo();function qe(i,n,e,t){return tn(i,e)?u`<section class="group">
    <h3 class="group-title">${i.t(n)}</h3>
    <div class="group-rows">${en(i,e,t)}</div>
  </section>`:p}function Yo(i){let n=Math.max(0,Math.min(100,i)),e=n<=10?"error":n<=25?"warning":"";return u`<div class="bar ${e}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${n}>
    <div class="bar-fill" style="width:${n}%"></div>
  </div>`}function _n(i){let n=Object.values(i.vacuum?.attributes.shortcuts??{}),e=i.eid("button.reload_shortcuts"),t=y(i.st(i.eid("number.wetness_level")));return u`
    ${n.length?u`<section class="group">
          <div class="group-head">
            <h3 class="group-title">${i.t("group.shortcuts")}</h3>
            ${e&&i.st(e)?.state!=="unavailable"?u`<button class="text-button" aria-label=${i.label(e)} title=${i.label(e)} @click=${()=>i.press(e)}>
                  <ha-icon icon="mdi:refresh"></ha-icon>
                </button>`:p}
          </div>
          <div class="chips">
            ${n.map(o=>u`<button class="chip ${o.running?"active":""}" @click=${()=>i.startShortcut(o.id)}>
              <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${o.name}</span>
            </button>`)}
          </div>
        </section>`:p}
    ${pn.map(([o,s])=>qe(i,o,t?s.filter(r=>r!=="select.mop_pad_humidity"):s))}
  `}function vn(i){let n=i.value(i.eid("switch.customized_cleaning")??"")==="on",e=new Map(i.cleaningOrder.map((a,l)=>[a,l+1])),t=a=>{let l=e.get(a.id);if(l!==void 0)return l;let d=Number(i.value(i.roomEntity(a.id,"select.order")??"")??NaN);return Number.isFinite(d)&&d>0?d:NaN},o=[...i.rooms].sort((a,l)=>(t(a)||99)-(t(l)||99)||a.id-l.id);if(!o.length)return u`<p class="empty">${i.t("rooms.none")}</p>`;let s=o.filter(a=>!a.hidden),r=i.canReorderRooms&&s.length>=2,c=(a,l)=>{let d=s.map(f=>f.id),m=d.indexOf(a),g=m+l;m<0||g<0||g>=d.length||([d[m],d[g]]=[d[g],d[m]],i.setCleaningSequence(d))};return u`
    <div class="group-rows">${re(i,i.eid("switch.customized_cleaning"))}</div>
    ${n?p:u`<p class="note">${i.t("rooms.customize_off")}</p>`}
    <div class="room-list">
      ${o.map(a=>{let d=y(i.st(i.roomEntity(a.id,"number.wetness_level")))?ln.filter(v=>v!=="select.mop_pad_humidity"):ln,m=n?[...cn,...d]:cn,g=`room-${a.id}`,f=i.expanded.has(g),h=t(a),b=s.findIndex(v=>v.id===a.id);return u`<div class="room-card ${f?"open":""}">
          <div class="room-head" role="button" tabindex="0" aria-expanded=${f?"true":"false"}
            @click=${()=>i.toggleExpanded(g)} @keydown=${se(()=>i.toggleExpanded(g))}>
            <span class="room-dot" style="--room-color:${U(a.id)}"><ha-icon icon=${a.icon||"mdi:home-outline"}></ha-icon></span>
            <span class="room-name">${a.name}${a.hidden?u` <span class="muted">(${i.t("rooms.hidden")})</span>`:p}</span>
            ${r&&!a.hidden?u`<div class="room-order-btns" @click=${v=>v.stopPropagation()} @keydown=${v=>v.stopPropagation()}>
                  <button class="order-move" ?disabled=${b<=0} aria-label=${i.t("rooms.move_up")} title=${i.t("rooms.move_up")}
                    @click=${()=>c(a.id,-1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
                  <button class="order-move" ?disabled=${b<0||b>=s.length-1} aria-label=${i.t("rooms.move_down")} title=${i.t("rooms.move_down")}
                    @click=${()=>c(a.id,1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
                </div>`:p}
            ${Number.isFinite(h)?u`<span class="order-badge" title=${i.t("rooms.order")}>${h}</span>`:p}
            <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
          </div>
          ${f?u`<div class="group-rows">${m.map(v=>re(i,i.roomEntity(a.id,v),{roomName:a.name}))}</div>`:p}
        </div>`})}
    </div>
  `}function yn(i){let n=i.st(i.eid("sensor.drying_progress")),e=i.st(i.eid("sensor.drying_left")),t=y(i.vacuum),o=$e.map(s=>({key:s,id:i.eid(s)})).filter(s=>!!s.id&&i.st(s.id)?.state!=="unavailable");return u`
    ${y(n)&&Number(n.state)>0?u`<section class="group">
          <h3 class="group-title">${i.t("status.drying")}</h3>
          <div class="progress-row">
            ${Yo(Number(n.state))}
            <span class="muted">${i.fmt(n)}${y(e)?u` · ${i.fmt(e)}`:p}</span>
          </div>
        </section>`:p}
    ${o.length||t?u`<section class="group">
          <h3 class="group-title">${i.t("group.station_actions")}</h3>
          <div class="action-grid">
            ${o.map(({key:s,id:r})=>{let c=i.st(r),a=hn.has(s);return a&&i.confirming===r?u`<div class="action-tile confirming">
                  <span>${i.label(r)}</span>
                  <div class="confirm">
                    <button class="text-button" @click=${()=>i.confirm(void 0)}>${i.t("common.cancel")}</button>
                    <button class="text-button strong" @click=${()=>{i.confirm(void 0),i.press(r)}}>${i.t("common.confirm")}</button>
                  </div>
                </div>`:u`<button class="action-tile" @click=${()=>a?i.confirm(r):i.press(r)}>
                <ha-state-icon .hass=${i.hass} .stateObj=${c}></ha-state-icon>
                <span>${i.label(r)}</span>
              </button>`})}
            ${t?u`<button class="action-tile" @click=${()=>i.locate()}>
                  <ha-icon icon="mdi:bell-ring-outline"></ha-icon>
                  <span>${i.t("action.locate")}</span>
                </button>`:p}
            ${t&&i.canRemote?u`<button class="action-tile" @click=${()=>i.openRemote()}>
                  <ha-icon icon="mdi:gamepad-round-outline"></ha-icon>
                  <span>${i.t("sheet.remote")}</span>
                </button>`:p}
          </div>
        </section>`:p}
    ${qe(i,"group.station_status",mn)}
    ${gn.map(([s,r])=>qe(i,s,r))}
  `}var Yt=i=>i<=10?"error":i<=25?"warning":"ok";function dn(i,n,e,t,o,s){let r=(n-e)/2,c=2*Math.PI*r,a=Math.max(0,Math.min(100,i));return u`<div class="ring ${t}" style="width:${n}px;height:${n}px" role="img" aria-label=${s}>
    <svg viewBox="0 0 ${n} ${n}" aria-hidden="true">
      <circle class="ring-track" cx=${n/2} cy=${n/2} r=${r} stroke-width=${e}></circle>
      <circle class="ring-value" cx=${n/2} cy=${n/2} r=${r} stroke-width=${e}
        stroke-dasharray="${c*a/100} ${c}" transform="rotate(-90 ${n/2} ${n/2})"></circle>
    </svg>
    <div class="ring-inner">${o}</div>
  </div>`}function Go(i,n){if(!y(n))return"";let e=Number(n.state),t=n.attributes.unit_of_measurement,o=t==="d"?e*24:t==="min"?e/60:t==="h"?e:NaN;if(!Number.isFinite(o))return i.t("consumable.left",{h:i.fmt(n)});let s=o<48?i.t("maint.hours",{n:Math.round(o)}):i.t("maint.days",{n:Math.round(o/24)});return i.t("consumable.left",{h:s})}function xn(i){let n=ae.map(a=>{let l=i.st(i.eid(`sensor.${a.key}_left`));return{...a,left:l,time:i.st(i.eid(`sensor.${a.key}_time_left`)),resetId:i.eid(a.reset),pct:Number(l?.state)}}).filter(a=>y(a.left)&&Number.isFinite(a.pct)).sort((a,l)=>a.pct-l.pct),e=new Set(n.map(a=>a.left.entity_id)),t=at((i.st(i.eid("binary_sensor.maintenance"))?.attributes.items??[]).map(a=>rt(i,a))).filter(a=>!a.left||!e.has(a.left.entity_id)),o=a=>i.t(`consumable.${a}`),s=a=>Go(i,a.time),r=n.filter(a=>a.pct<=25),c=n[0];return u`
    ${t.length?u`<div class="alert info"><ha-icon icon="mdi:wrench-clock"></ha-icon><div class="alert-text">${t.map(a=>u`<div>${ct(i,a)}</div>`)}</div></div>`:p}
    ${c?u`<div class="mt-summary ${Yt(c.pct)}">
          ${dn(c.pct,72,7,Yt(c.pct),u`<span class="mt-summary-pct">${Math.round(c.pct)}<small>%</small></span>`,`${o(c.key)} ${i.fmt(c.left)}`)}
          <div class="mt-summary-text">
            <span class="mt-summary-title">${r.length===0?i.t("maint.all_good"):r.length===1?i.t("maint.replace_one",{name:o(c.key)}):i.t("maint.due_many",{n:r.length})}</span>
            <span class="muted">${[r.length===1?"":i.t("maint.next",{name:o(c.key)}),i.fmt(c.left),s(c)].filter(Boolean).join(" \xB7 ")}</span>
          </div>
        </div>`:p}
    <section class="group">
      <h3 class="group-title">${i.t("group.consumables")}</h3>
      <div class="mt-grid">
        ${n.map(a=>{let l=o(a.key),d=Yt(a.pct),m=()=>i.moreInfo(a.left.entity_id);return u`<div class="mt-tile ${d}">
            <div class="mt-tile-head" role="button" tabindex="0" aria-label=${`${l}: ${i.t("common.more_info")}`} @click=${m} @keydown=${se(m)}>
              ${dn(a.pct,48,4,d,u`<ha-state-icon .hass=${i.hass} .stateObj=${a.left}></ha-state-icon>`,i.fmt(a.left))}
              <div class="mt-tile-text">
                <span class="mt-name">${l}</span>
                <span class="mt-meta">
                  <span class="mt-pct">${i.fmt(a.left)}</span>
                  ${s(a)?u`<span class="mt-time muted">${s(a)}</span>`:p}
                </span>
              </div>
            </div>
            ${a.resetId?i.confirming===a.resetId?u`<div class="mt-confirm">
                    <span>${i.t("consumable.confirm",{name:Nt(i.hass,l)})}</span>
                    <div class="confirm">
                      <button class="text-button" @click=${()=>i.confirm(void 0)}>${i.t("common.cancel")}</button>
                      <button class="text-button strong" @click=${()=>{i.confirm(void 0),i.press(a.resetId)}}>${i.t("consumable.reset")}</button>
                    </div>
                  </div>`:u`<button class="text-button mt-reset" aria-label=${i.t("consumable.reset_name",{name:Nt(i.hass,l)})} @click=${()=>i.confirm(a.resetId)}>
                    <ha-icon icon="mdi:restore"></ha-icon><span class="mt-reset-label">${i.t("consumable.reset")}</span>
                  </button>`:p}
          </div>`})}
      </div>
    </section>
  `}function Xo(i){if(!i||typeof i!="object"||Array.isArray(i))return[];let n=[];for(let[e,t]of Object.entries(i)){if(!e.trim()||typeof t!="string"||!t)continue;let o=/[?&]index=(\d+)/.exec(t),s=o?Number(o[1]):NaN;Number.isFinite(s)&&s>0&&n.push({label:e.trim(),index:s,url:t})}return n}function Jo(i){let n=i.res.all.map(s=>{let r=/^camera\..+_map_(\d+)$/.exec(s);if(!r||/_wifi_map_/.test(s))return;let a=i.st(s)?.attributes.entity_picture;return typeof a=="string"&&a?{index:Number(r[1]),id:s,pic:a}:void 0}).filter(s=>!!s).sort((s,r)=>s.index-r.index);if(n.length<2)return[];let e=Array.isArray(i.vacuum?.attributes.maps)?i.vacuum.attributes.maps:[],t=String(i.vacuum?.attributes.selected_map??i.st(i.eid("select.selected_map"))?.state??""),o=Number(i.vacuum?.attributes.selected_map_id);return n.map(s=>{let r=e.find(d=>Number(d.index)===s.index)??e[s.index-1],c=String(r?.custom_name||r?.name||i.label(s.id)),a=r&&Number.isFinite(Number(r.id))?Number(r.id):void 0,l=Number.isFinite(o)&&a===o||!!t&&c===t;return{index:s.index,mapId:a,name:c,pic:s.pic,active:l}})}function wn(i){let n=[],e=[];for(let[l,d]of i.res.global){if(Zo.has(l))continue;let m=l.split(".")[0];m!=="camera"&&(m==="sensor"||m==="binary_sensor"?Bo.includes(l)||e.push(d):n.push(d))}let t=i.vacuum?.attributes.schedule??[],o=!!i.vacuum?.attributes.has_temporary_map&&i.canManageTempMap,s=Jo(i),r=Xo(i.mapCamera?.attributes.recovery_map_picture),c=Number(i.vacuum?.attributes.selected_map_id??i.mapCamera?.attributes.saved_map_id),a=i.canRestoreMap&&Number.isFinite(c)&&c>0;return u`
    ${o?u`<div class="alert info">
          <ha-icon icon="mdi:map-clock-outline"></ha-icon>
          <div class="alert-text"><div class="alert-title">${i.t("map.temporary")}</div></div>
          <div class="confirm">
            <button class="text-button" @click=${()=>i.discardTemporaryMap()}>${i.t("map.discard_temp")}</button>
            <button class="text-button strong" @click=${()=>i.saveTemporaryMap()}>${i.t("map.save_temp")}</button>
          </div>
        </div>`:p}
    ${fn.map(([l,d])=>qe(i,l,d,m=>hn.has(m)?{confirm:!0}:{}))}
    ${s.length?u`<section class="group">
          <h3 class="group-title">${i.t("group.saved_floors")}</h3>
          <div class="floor-grid">
            ${s.map(l=>u`<button class="floor-card ${l.active?"active":""}" aria-pressed=${l.active?"true":"false"} @click=${()=>!l.active&&i.selectFloor(l.name,l.mapId)}>
              <img src=${l.pic} alt=${l.name} loading="lazy" />
              <div class="floor-meta">
                <span class="floor-name">${l.name}</span>
                ${l.active?u`<span class="floor-badge">${i.t("map.active_floor")}</span>`:p}
              </div>
            </button>`)}
          </div>
        </section>`:p}
    ${r.length?u`<section class="group">
          <h3 class="group-title">${i.t("group.map_recovery")}</h3>
          <div class="runs">
            ${r.map(l=>{let d=`recovery-${l.index}`,m=`restore-map-${l.index}`,g=i.expanded.has(d);return u`<div class="run">
                <div class="run-head">
                  <ha-icon class="run-icon" icon="mdi:map-clock-outline"></ha-icon>
                  <div class="run-text"><span class="run-date">${l.label}</span></div>
                  <button class="text-button" aria-expanded=${g?"true":"false"} @click=${()=>i.toggleExpanded(d)}>
                    <ha-icon icon=${g?"mdi:map-minus":"mdi:map-search-outline"}></ha-icon>
                    <span class="sr-only">${i.t(g?"history.hide_map":"history.show_map")}</span>
                  </button>
                  ${a?i.confirming===m?u`<div class="confirm">
                          <button class="text-button" @click=${()=>i.confirm(void 0)}>${i.t("common.cancel")}</button>
                          <button class="text-button strong" @click=${()=>{i.confirm(void 0),i.restoreMap(c,l.index)}}>${i.t("map.restore")}</button>
                        </div>`:u`<button class="text-button" title=${i.t("map.restore_confirm",{name:l.label})} @click=${()=>i.confirm(m)}>${i.t("map.restore")}</button>`:p}
                </div>
                ${g?u`<img class="run-map" src=${l.url} alt=${l.label} loading="lazy" />`:p}
              </div>`})}
          </div>
        </section>`:p}
    ${t.length&&!i.hasScheduler?u`<section class="group">
          <h3 class="group-title">${i.t("group.schedule")} <span class="muted">· ${i.t("common.read_only")}</span></h3>
          <div class="group-rows">
            ${t.map(l=>u`<div class="row">
              <div class="row-head"><ha-icon class="row-icon" icon=${l.enabled?"mdi:calendar-clock":"mdi:calendar-remove-outline"}></ha-icon><span class="row-name">${l.time}</span></div>
              <span class="row-value">${Gt(i.hass.locale?.language,l.repeats)}</span>
            </div>`)}
          </div>
        </section>`:p}
    ${n.some(l=>re(i,l)!==p)?u`<section class="group"><h3 class="group-title">${i.t("group.other")}</h3><div class="group-rows">${n.map(l=>re(i,l))}</div></section>`:p}
    ${e.length?u`<section class="group"><h3 class="group-title">${i.t("group.diagnostics")}</h3><div class="group-rows">${e.map(l=>re(i,l))}</div></section>`:p}
    ${Qo(i)}
  `}function Qo(i){let n=i.st(i.eid("sensor.firmware_version")),e=y(n)?i.fmt(n):i.vacuum?.attributes.firmware_version;return u`<section class="group">
    <h3 class="group-title">${i.t("group.about")}</h3>
    <div class="group-rows">
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:information-outline"></ha-icon><span class="row-name">${i.t("about.version")}</span></div>
        <span class="row-value">${i.version}</span>
      </div>
      ${e?u`<div class="row">
            <div class="row-head"><ha-icon class="row-icon" icon="mdi:chip"></ha-icon><span class="row-name">${i.t("about.firmware")}</span></div>
            <span class="row-value">${e}</span>
          </div>`:p}
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:bug-outline"></ha-icon><span class="row-name">${i.t("about.debug")}</span></div>
        <div class="confirm">
          ${i.canCopy?u`<button class="text-button" @click=${()=>i.copyDebug()}><ha-icon icon="mdi:content-copy"></ha-icon>${i.t("about.copy")}</button>`:p}
          <button class="text-button strong" @click=${()=>i.downloadDebug()}><ha-icon icon="mdi:download"></ha-icon>${i.t("about.download")}</button>
        </div>
      </div>
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:github"></ha-icon><span class="row-name">${i.t("about.report")}</span></div>
        <a class="text-button" href=${i.issueUrl} target="_blank" rel="noopener noreferrer" aria-label=${i.t("about.report")}><ha-icon icon="mdi:open-in-new"></ha-icon></a>
      </div>
    </div>
    <p class="note">${i.t("about.debug_note")}</p>
  </section>`}function Gt(i,n){if(!/^[01]{7}$/.test(n??""))return String(n??"");let e=new Intl.DateTimeFormat(i||"en",{weekday:"short"});return[...n].map((t,o)=>t==="1"?e.format(new Date(2023,0,1+o)):"").filter(Boolean).join(", ")}function un(i){return Object.entries(i).filter(([n,e])=>{if(!n.trim()||!e||typeof e!="object")return!1;let t=Number(e.timestamp);return Number.isFinite(t)&&t>0}).map(([n,e])=>({key:n,...e}))}function es(i,n){let e=Math.trunc(Number(n));return Object.values(i).find(t=>Number(/[?&]v=(\d+)/.exec(t)?.[1])===e)}function $n(i){let n=i.st(i.eid("sensor.cleaning_history")),e=n?un(n.attributes):[],t=i.st(i.eid("sensor.cruising_history")),o=t?un(t.attributes):[],s=i.mapCamera?.attributes.cleaning_history_picture??{},r=Object.entries(i.mapCamera?.attributes.obstacles??{}),c=Object.entries(i.mapCamera?.attributes.obstacle_picture??{}),a=d=>c.find(([m])=>m.split(":")[0]===d)?.[1],l=d=>/ignored/i.test(String(d.ignore_status??""))&&!/not ignored/i.test(String(d.ignore_status??""));return u`
    ${qe(i,"group.totals",bn.slice(0,4))}
    <section class="group">
      <h3 class="group-title">${i.t("group.runs")}</h3>
      ${e.length?u`<div class="runs">
            ${e.map(d=>{let m=`run-${d.key}`,g=i.expanded.has(m),f=es(s,d.timestamp);return u`<div class="run">
                <div class="run-head">
                  <ha-icon class="run-icon ${d.completed?"ok":"ko"}" icon=${d.completed?"mdi:check-circle-outline":"mdi:alert-circle-outline"}
                    title=${i.t(d.completed?"history.completed":"history.interrupted")}></ha-icon>
                  <div class="run-text">
                    <span class="run-date">${i.formatDate(Number(d.timestamp))}</span>
                    <span class="muted">${[d.cleaned_area,d.cleaning_time,d.status].filter(Boolean).join(" \xB7 ")}</span>
                  </div>
                  ${f?u`<button class="text-button" aria-expanded=${g?"true":"false"} @click=${()=>i.toggleExpanded(m)}>
                        <ha-icon icon=${g?"mdi:map-minus":"mdi:map-search-outline"}></ha-icon>
                        <span class="sr-only">${i.t(g?"history.hide_map":"history.show_map")}</span>
                      </button>`:p}
                </div>
                ${g&&f?u`<img class="run-map" src=${f} alt="" loading="lazy" />`:p}
              </div>`})}
          </div>`:u`<p class="empty">${i.t("history.empty")}</p>`}
    </section>
    ${o.length?u`<section class="group">
          <h3 class="group-title">${i.t("group.cruising_runs")}</h3>
          <div class="runs">
            ${o.map(d=>u`<div class="run">
              <div class="run-head">
                <ha-icon class="run-icon ${d.completed?"ok":"ko"}" icon=${d.completed?"mdi:check-circle-outline":"mdi:alert-circle-outline"}></ha-icon>
                <div class="run-text">
                  <span class="run-date">${i.formatDate(Number(d.timestamp))}</span>
                  <span class="muted">${[d.cruising_time??d.cleaning_time,d.status].filter(Boolean).join(" \xB7 ")}</span>
                </div>
              </div>
            </div>`)}
          </div>
        </section>`:p}
    ${r.length?u`<section class="group">
          <h3 class="group-title">${i.t("group.obstacle_photos")}</h3>
          <div class="obstacles">
            ${r.map(([d,m])=>{let g=a(d),f=l(m),h=Number(m.x),b=Number(m.y),v=i.canIgnoreObstacle&&Number.isFinite(h)&&Number.isFinite(b);return u`<figure class="obstacle">
                ${g?u`<img src=${g} alt=${m.type??""} loading="lazy" />`:u`<div class="obstacle-ph"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
                <figcaption>
                  <strong>${m.type??""}</strong>
                  <span class="muted">${[m.room,m.possibility?`${m.possibility}%`:""].filter(Boolean).join(" \xB7 ")}</span>
                  ${v?u`<button class="text-button obstacle-action" @click=${()=>i.setObstacleIgnore(h,b,!f)}>
                        <ha-icon icon=${f?"mdi:eye-outline":"mdi:eye-off-outline"}></ha-icon>
                        <span>${i.t(f?"obstacle.unignore":"obstacle.ignore")}</span>
                      </button>`:p}
                </figcaption>
              </figure>`})}
          </div>
        </section>`:p}
  `}function kn(i){let n={ArrowUp:"forward",ArrowDown:"back",ArrowLeft:"left",ArrowRight:"right"},e=s=>r=>{r.preventDefault(),r.currentTarget.setPointerCapture?.(r.pointerId),i.remoteStart(s)},t=()=>i.remoteStop(),o=(s,r,c)=>u`<button
    class="dpad-btn ${s} ${i.remoteDir===s?"active":""}"
    aria-label=${i.t(c)}
    title=${i.t(c)}
    @pointerdown=${e(s)}
    @pointerup=${t}
    @pointercancel=${t}
    @lostpointercapture=${t}
    @keydown=${a=>(a.key===" "||a.key==="Enter")&&!a.repeat&&(a.preventDefault(),i.remoteStart(s))}
    @keyup=${a=>(a.key===" "||a.key==="Enter")&&i.remoteStop()}
    @contextmenu=${a=>a.preventDefault()}
  ><ha-icon icon=${r}></ha-icon></button>`;return u`
    <p class="note">${i.t("remote.hint")}</p>
    <div
      class="dpad"
      role="group"
      tabindex="0"
      aria-label=${i.t("sheet.remote")}
      @keydown=${s=>n[s.key]&&(s.preventDefault(),!s.repeat&&i.remoteStart(n[s.key]))}
      @keyup=${s=>n[s.key]&&i.remoteStop()}
    >
      ${o("forward","mdi:arrow-up-bold","remote.forward")}
      ${o("left","mdi:rotate-left","remote.left")}
      <button class="dpad-stop" aria-label=${i.t("remote.stop")} title=${i.t("remote.stop")} @click=${t}><ha-icon icon="mdi:stop"></ha-icon></button>
      ${o("right","mdi:rotate-right","remote.right")}
      ${o("back","mdi:arrow-down-bold","remote.back")}
    </div>
    <div class="remote-row">
      <button class="chip" aria-pressed=${i.remoteFast?"true":"false"} @click=${()=>i.setRemoteFast(!i.remoteFast)}>
        <ha-icon icon=${i.remoteFast?"mdi:speedometer":"mdi:speedometer-slow"}></ha-icon><span>${i.t("remote.fast")}</span>
      </button>
      <button class="chip" @click=${()=>i.dock()}><ha-icon icon="mdi:home-import-outline"></ha-icon><span>${i.t("action.dock")}</span></button>
    </div>
  `}var Xt=/^([01]\d|2[0-3]):([0-5]\d)$/;function Jt(i=""){return{v:1,time:"09:30",days:[1,3,5],target:"all",rooms:[],shortcut:null,floor:i,passes:1,preset:"current",cleangenius:"routine_cleaning",cleangenius_mode:"vacuum_and_mop",cleaning_mode:"sweeping_and_mopping",suction:"standard",wetness:16,require_dock:!0,require_floor:!0,alarm_mode:"any",bypass_motion:!0}}function ts(i,n=""){let e=Jt(n);if(!i||typeof i!="object")return e;let t=i,o=typeof t.time=="string"&&Xt.test(t.time)?t.time:e.time,s=Array.isArray(t.days)?[...new Set(t.days.map(Number).filter(h=>Number.isInteger(h)&&h>=1&&h<=7))].sort((h,b)=>h-b):e.days,r=t.target==="rooms"||t.target==="shortcut"?t.target:"all",c=Array.isArray(t.rooms)?[...new Set(t.rooms.map(Number).filter(Number.isFinite))]:[],a=Number.isFinite(Number(t.shortcut))&&t.shortcut!==null&&t.shortcut!==""?Number(t.shortcut):null,l=typeof t.floor=="string"?t.floor:e.floor,d=Math.min(3,Math.max(1,Math.round(Number(t.passes)||1))),m=t.preset==="cleangenius"||t.preset==="custom"?t.preset:"current",g=t.alarm_mode==="armed"||t.alarm_mode==="disarmed"?t.alarm_mode:"any",f=Math.min(32,Math.max(1,Math.round(Number(t.wetness)||e.wetness)));return{v:1,time:o,days:s,target:r,rooms:c,shortcut:a,floor:l,passes:d,preset:m,cleangenius:typeof t.cleangenius=="string"&&t.cleangenius?t.cleangenius:e.cleangenius,cleangenius_mode:typeof t.cleangenius_mode=="string"&&t.cleangenius_mode?t.cleangenius_mode:e.cleangenius_mode,cleaning_mode:typeof t.cleaning_mode=="string"&&t.cleaning_mode?t.cleaning_mode:e.cleaning_mode,suction:typeof t.suction=="string"&&t.suction?t.suction:e.suction,wetness:f,require_dock:t.require_dock!==!1,require_floor:t.require_floor!==!1,alarm_mode:g,bypass_motion:t.bypass_motion!==!1}}function zn(i,n=""){if(!(!i?.uid||!i.description))try{let e=JSON.parse(i.description);return!e||typeof e!="object"||typeof e.time!="string"?void 0:{uid:i.uid,summary:i.summary??"",enabled:i.status!=="completed",config:ts(e,n)}}catch{return}}function Qt(i){return[...i].sort((n,e)=>n.enabled!==e.enabled?n.enabled?-1:1:n.config.time.localeCompare(e.config.time)||n.uid.localeCompare(e.uid))}function ei(i,n=new Date){let e=n.getDay()===0?7:n.getDay(),t=n.getHours()*60+n.getMinutes(),o;for(let s of i){if(!s.enabled||!s.config.days.length)continue;let r=Xt.exec(s.config.time);if(!r)continue;let c=Number(r[1])*60+Number(r[2]);for(let a of s.config.days){let l=(a-e+7)%7;l===0&&c<=t&&(l=7);let d=l*1440+(c-t);(!o||d<o.delta)&&(o={delta:d,run:{entry:s,day:a,time:s.config.time,isToday:l===0,isTomorrow:l===1}})}}return o?.run}function is(i,n){let e=[...i].sort((o,s)=>o-s);if(e.length===7)return n("schedule.every_day");if(e.length===5&&e[0]===1&&e[4]===5)return n("schedule.weekdays");if(e.length===2&&e[0]===6&&e[1]===7)return n("schedule.weekends");let t=[n("schedule.day_1"),n("schedule.day_2"),n("schedule.day_3"),n("schedule.day_4"),n("schedule.day_5"),n("schedule.day_6"),n("schedule.day_7")];return e.map(o=>t[o-1]).filter(Boolean).join(", ")}function An(i,n,e){return`${i.time} \xB7 ${is(i.days,e)} \xB7 ${n}`}function En(i,n){let e=i?.attributes.rooms;return!e||typeof e!="object"?[]:(Array.isArray(e)?e:n&&Array.isArray(e[n])?e[n]:Object.values(e)[0]??[]).filter(o=>Number.isFinite(Number(o.id))).map(o=>{let s=String(o.name??`#${o.id}`);return{id:Number(o.id),name:s,icon:Ot(s,o.icon)}})}function ns(i){let n=i?.attributes.maps;if(Array.isArray(n)&&n.length)return n.map(o=>String(o.custom_name||o.name||"")).filter(Boolean);let e=i?.attributes.rooms;if(e&&typeof e=="object"&&!Array.isArray(e))return Object.keys(e);let t=i?.attributes.selected_map;return t?[String(t)]:[]}function dt(i,n,e){if(i.target==="rooms"){let t=En(n,i.floor),o=i.rooms.map(s=>t.find(r=>r.id===s)?.name??`#${s}`).filter(Boolean);return o.length?o.join(", "):e("mode.rooms")}return i.target==="shortcut"&&i.shortcut!==null?Object.values(n?.attributes.shortcuts??{}).find(s=>Number(s.id)===i.shortcut)?.name??`${e("schedule.target_shortcut")} #${i.shortcut}`:e("mode.all")}function os(i,n){return i.preset==="current"?n("schedule.preset_current"):i.preset==="cleangenius"?i.cleangenius==="deep_cleaning"?n("schedule.cg_deep"):n("schedule.cg_routine"):n({sweeping:"schedule.cm_sweeping",mopping:"schedule.cm_mopping",sweeping_and_mopping:"schedule.cm_both",mopping_after_sweeping:"schedule.cm_after"}[i.cleaning_mode]??"schedule.preset_custom")}function ss(i,n){return`${n(Fe(i))} \xB7 ${i}`}function Mn(i,n){return n&&i.states[n]?n:i.states["todo.dreame_planning"]?"todo.dreame_planning":Object.keys(i.states).find(e=>e.startsWith("todo.")&&/dreame.*(plan|sched)/i.test(e))}function Rn(i,n){return n&&i.states[n]?n:i.states["script.dreame_lancer_programmation"]?"script.dreame_lancer_programmation":Object.keys(i.states).find(e=>e.startsWith("script.")&&/dreame.*(plan|prog|sched)/i.test(e))}function Tn(i,n){return n&&i.states[n]?n:i.states["input_boolean.dreame_ignorer_mouvement_si_alarme_active"]?"input_boolean.dreame_ignorer_mouvement_si_alarme_active":Object.keys(i.states).find(e=>e.startsWith("input_boolean.")&&/dreame.*(ignorer|bypass).*(mouvement|motion)/i.test(e))}function Cn(i){return i.states["input_boolean.dreame_alarme_mouvement_suspendu"]?"input_boolean.dreame_alarme_mouvement_suspendu":Object.keys(i.states).find(n=>n.startsWith("input_boolean.")&&/dreame.*(suspendu|suspended)/i.test(n))}function Nn(i,n){return n&&i.states[n]?n:i.states["alarm_control_panel.alarmo"]?"alarm_control_panel.alarmo":Object.keys(i.states).find(e=>e.startsWith("alarm_control_panel."))}var ti=["schedule.day_1","schedule.day_2","schedule.day_3","schedule.day_4","schedule.day_5","schedule.day_6","schedule.day_7"];function je(i,n,e){return u`<button
    type="button"
    class="toggle ${i?"on":""}"
    role="switch"
    aria-checked=${i?"true":"false"}
    aria-label=${n}
    @click=${e}
  ><span class="toggle-thumb"></span></button>`}function Pn(i){let n=(d,m)=>i.t(d,m);if(i.scheduleDraft)return as(i,i.scheduleDraft,n);let e=i.scheduleEntity,t=ei(i.schedules),o=i.alarmMotionBypassEntity,s=i.st(o),r=o?(i.value(o)??s?.state)==="on":!1,c=i.st(i.alarmMotionSuspendedEntity)?.state==="on",a=Array.isArray(i.vacuum?.attributes.schedule)?i.vacuum.attributes.schedule:[];if(!e)return u`<div class="group">
      <div class="sched-empty">
        <ha-icon icon="mdi:calendar-clock-outline"></ha-icon>
        <div class="sched-empty-title">${n("schedule.not_configured")}</div>
        <div class="muted">${n("schedule.not_configured_hint")}</div>
      </div>
      ${Sn(i,n,a)}
    </div>`;let l=t?t.isToday?n("schedule.today"):t.isTomorrow?n("schedule.tomorrow"):n(ti[t.day-1]):"";return u`
    <div class="sched-top">
      <div class="sched-next">
        <ha-icon icon=${t?"mdi:calendar-check-outline":"mdi:calendar-blank-outline"}></ha-icon>
        <div>
          <div class="sched-next-label">${n(t?"schedule.next_run":"schedule.none_active")}</div>
          ${t?u`<div class="sched-next-value">${l} ${t.time} · ${dt(t.entry.config,i.vacuum,n)}</div>`:p}
        </div>
      </div>
      <button type="button" class="button primary sched-add" @click=${()=>i.startNewSchedule()}>
        <ha-icon icon="mdi:plus"></ha-icon><span>${n("schedule.add")}</span>
      </button>
    </div>

    ${s&&o?u`<div class="group">
          <div class="group-rows">
            <div class="row sched-row">
              <ha-icon class="sched-row-icon" icon="mdi:motion-sensor-off"></ha-icon>
              <div class="sched-row-text">
                <span class="sched-row-label">${n("schedule.global_bypass_title")}</span>
                <span class="sched-row-sub">${n(c?"schedule.bypass_active_now":"schedule.global_bypass_sub")}</span>
              </div>
              ${je(r,n("schedule.global_bypass_title"),()=>i.toggleSwitch(o))}
            </div>
          </div>
        </div>`:p}

    <div class="group">
      ${i.schedulesLoading&&!i.schedules.length?u`<div class="empty">${n("map.loading")}</div>`:i.schedules.length?u`<div class="sched-list">
              ${i.schedules.map(d=>rs(i,d,n))}
            </div>`:u`<div class="sched-empty">
              <ha-icon icon="mdi:calendar-plus-outline"></ha-icon>
              <div class="sched-empty-title">${n("schedule.empty_title")}</div>
              <div class="muted">${n("schedule.empty_sub")}</div>
            </div>`}
    </div>

    ${Sn(i,n,a)}
  `}function rs(i,n,e){let t=n.config,o=dt(t,i.vacuum,e),s=os(t,e),r=[];return t.require_floor&&t.floor&&r.push({icon:"mdi:layers-outline",text:t.floor}),t.passes>1&&t.target==="rooms"&&r.push({icon:"mdi:repeat",text:`\xD7${t.passes}`}),t.alarm_mode==="armed"&&r.push({icon:"mdi:shield-lock-outline",text:e("schedule.badge_armed")}),t.alarm_mode==="disarmed"&&r.push({icon:"mdi:shield-off-outline",text:e("schedule.badge_disarmed")}),t.bypass_motion&&i.alarmEntity&&r.push({icon:"mdi:motion-sensor-off",text:e("schedule.badge_motion")}),u`<div class="sched-card ${n.enabled?"":"disabled"}">
    <div class="sched-card-main" role="button" tabindex="0"
      @click=${()=>i.editSchedule(n)}
      @keydown=${c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),i.editSchedule(n))}}>
      <div class="sched-card-head">
        <span class="sched-time">${t.time}</span>
        <div class="sched-days-mini">
          ${[1,2,3,4,5,6,7].map(c=>u`<span class=${t.days.includes(c)?"on":""}>${e(ti[c-1]).slice(0,1)}</span>`)}
        </div>
      </div>
      <div class="sched-target">${o} · <span class="muted">${s}</span></div>
      ${r.length?u`<div class="sched-badges">
            ${r.map(c=>u`<span class="sched-badge"><ha-icon icon=${c.icon}></ha-icon>${c.text}</span>`)}
          </div>`:p}
    </div>
    <div class="sched-card-right">
      ${je(n.enabled,`${t.time} ${o}`,c=>{c.stopPropagation(),i.toggleSchedule(n)})}
      <button type="button" class="icon-button" aria-label=${e("schedule.edit")} title=${e("schedule.edit")}
        @click=${()=>i.editSchedule(n)}>
        <ha-icon icon="mdi:pencil-outline"></ha-icon>
      </button>
    </div>
  </div>`}function Sn(i,n,e){if(!e.length)return p;let t=i.hass.locale?.language||i.hass.language;return u`<div class="group">
    <div class="group-title">${n("schedule.native_title")}</div>
    <div class="group-rows">
      ${e.map((o,s)=>{let r=o.time??(o.hour!==void 0?`${String(o.hour??0).padStart(2,"0")}:${String(o.minute??0).padStart(2,"0")}`:`#${s+1}`),c=typeof o.repeats=="string"&&o.repeats?Gt(t,o.repeats):"";return u`<div class="row sched-row">
          <ha-icon class="sched-row-icon" icon=${o.enabled===!1?"mdi:calendar-remove-outline":"mdi:cellphone-link"}></ha-icon>
          <div class="sched-row-text">
            <span class="sched-row-label">${r}${c?` \xB7 ${c}`:""}</span>
            <span class="sched-row-sub">${n("schedule.native_sub")}</span>
          </div>
          <span class="row-value">${o.enabled===!1?n("common.off"):n("common.on")}</span>
        </div>`})}
    </div>
  </div>`}function as(i,n,e){let t=n.config,o=ns(i.vacuum),s=t.floor||o[0]||"",r=String(i.vacuum?.attributes.selected_map??""),c=new Set(s===r?i.rooms.filter(_=>_.hidden).map(_=>_.id):[]),a=En(i.vacuum,s).filter(_=>!c.has(_.id)),l=Object.values(i.vacuum?.attributes.shortcuts??{}),d=t.cleaning_mode==="mopping"||t.cleaning_mode==="sweeping_and_mopping"||t.cleaning_mode==="mopping_after_sweeping",m=t.days.length===0,g=t.target==="rooms"&&t.rooms.length===0,f=!i.scheduleSaving&&!m&&!g&&(t.target!=="shortcut"||t.shortcut!==null),h=`sched-del-${n.uid}`,b=i.confirming===h,v=_=>{let z=t.days.includes(_)?t.days.filter(T=>T!==_):[...t.days,_].sort((T,D)=>T-D);i.updateScheduleDraft({days:z})},x=_=>{let z=t.rooms.includes(_)?t.rooms.filter(T=>T!==_):[...t.rooms,_];i.updateScheduleDraft({rooms:z,floor:s})},S=_=>{let z=_.target.value;Xt.test(z)&&i.updateScheduleDraft({time:z})};return u`
    <div class="sched-ed-bar">
      <button type="button" class="text-button" @click=${()=>i.cancelScheduleEdit()}>
        <ha-icon icon="mdi:arrow-left"></ha-icon><span>${e("schedule.back")}</span>
      </button>
      <span class="sched-ed-title">${e(n.uid?"schedule.edit_title":"schedule.new_title")}</span>
    </div>

    <!-- 1. When -->
    <div class="group">
      <div class="group-title">${e("schedule.section_when")}</div>
      <div class="sched-block">
        <div class="sched-time-row">
          <label class="sched-time-label" for="sched-time">${e("schedule.time")}</label>
          <input id="sched-time" class="sched-time-input" type="time" .value=${t.time}
            @input=${S} @change=${S} />
        </div>
        <div class="sched-days-row" role="group" aria-label=${e("schedule.days")}>
          ${[1,2,3,4,5,6,7].map(_=>u`<button type="button" class="sched-day-btn"
            aria-pressed=${t.days.includes(_)?"true":"false"}
            @click=${()=>v(_)}>${e(ti[_-1])}</button>`)}
        </div>
        <div class="sched-presets">
          <button type="button" class="chip" aria-pressed=${t.days.length===5&&t.days[0]===1&&t.days[4]===5?"true":"false"}
            @click=${()=>i.updateScheduleDraft({days:[1,2,3,4,5]})}>${e("schedule.weekdays")}</button>
          <button type="button" class="chip" aria-pressed=${t.days.length===2&&t.days[0]===6&&t.days[1]===7?"true":"false"}
            @click=${()=>i.updateScheduleDraft({days:[6,7]})}>${e("schedule.weekends")}</button>
          <button type="button" class="chip" aria-pressed=${t.days.length===7?"true":"false"}
            @click=${()=>i.updateScheduleDraft({days:[1,2,3,4,5,6,7]})}>${e("schedule.every_day")}</button>
        </div>
      </div>
    </div>

    <!-- 2. What -->
    <div class="group">
      <div class="group-title">${e("schedule.section_what")}</div>
      <div class="sched-block">
        <div class="sched-seg" role="radiogroup">
          <button type="button" class="sched-seg-opt" role="radio" aria-checked=${t.target==="all"?"true":"false"}
            @click=${()=>i.updateScheduleDraft({target:"all"})}>
            <ha-icon icon="mdi:home-outline"></ha-icon><span>${e("mode.all")}</span>
          </button>
          <button type="button" class="sched-seg-opt" role="radio" aria-checked=${t.target==="rooms"?"true":"false"}
            @click=${()=>i.updateScheduleDraft({target:"rooms",floor:s})}>
            <ha-icon icon="mdi:floor-plan"></ha-icon><span>${e("mode.rooms")}</span>
          </button>
          ${l.length?u`<button type="button" class="sched-seg-opt" role="radio" aria-checked=${t.target==="shortcut"?"true":"false"}
                @click=${()=>i.updateScheduleDraft({target:"shortcut",shortcut:t.shortcut??l[0].id})}>
                <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${e("schedule.target_shortcut")}</span>
              </button>`:p}
        </div>

        ${o.length>1?u`<div class="sched-subrow">
              <span class="muted">${e("schedule.floor")}</span>
              <div class="sched-presets">
                ${o.map(_=>u`<button type="button" class="chip" aria-pressed=${s===_?"true":"false"}
                  @click=${()=>i.updateScheduleDraft({floor:_,rooms:_===s?t.rooms:[]})}>
                  <ha-icon icon="mdi:layers-outline"></ha-icon><span>${_}</span>
                </button>`)}
              </div>
            </div>`:p}

        ${t.target==="rooms"?u`<div class="sched-rooms-grid">
                ${a.map(_=>{let z=t.rooms.includes(_.id);return u`<button type="button" class="chip" aria-pressed=${z?"true":"false"}
                    style="--chip-color:${U(_.id)}" @click=${()=>x(_.id)}>
                    <ha-icon icon=${_.icon||"mdi:home-outline"}></ha-icon><span>${_.name}</span>
                  </button>`})}
              </div>
              <div class="sched-subrow">
                <span class="muted">${e("action.passes")}</span>
                <div class="sched-presets">
                  ${[1,2,3].map(_=>u`<button type="button" class="chip" aria-pressed=${t.passes===_?"true":"false"}
                    @click=${()=>i.updateScheduleDraft({passes:_})}>×${_}</button>`)}
                </div>
              </div>`:p}

        ${t.target==="shortcut"&&l.length?u`<div class="sched-rooms-grid">
              ${l.map(_=>u`<button type="button" class="chip" aria-pressed=${t.shortcut===_.id?"true":"false"}
                @click=${()=>i.updateScheduleDraft({shortcut:_.id})}>
                <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${_.name}</span>
              </button>`)}
            </div>`:p}
      </div>
    </div>

    <!-- 3. How -->
    <div class="group">
      <div class="group-title">${e("schedule.section_how")}</div>
      <div class="sched-block">
        <div class="sched-seg" role="radiogroup">
          <button type="button" class="sched-seg-opt" role="radio" aria-checked=${t.preset==="current"?"true":"false"}
            @click=${()=>i.updateScheduleDraft({preset:"current"})}>
            <span>${e("schedule.preset_current")}</span>
          </button>
          <button type="button" class="sched-seg-opt" role="radio" aria-checked=${t.preset==="cleangenius"?"true":"false"}
            @click=${()=>i.updateScheduleDraft({preset:"cleangenius"})}>
            <span>CleanGenius</span>
          </button>
          <button type="button" class="sched-seg-opt" role="radio" aria-checked=${t.preset==="custom"?"true":"false"}
            @click=${()=>i.updateScheduleDraft({preset:"custom"})}>
            <span>${e("schedule.preset_custom")}</span>
          </button>
        </div>

        ${t.preset==="cleangenius"?u`<div class="sched-subrow">
                <div class="sched-presets">
                  <button type="button" class="chip" aria-pressed=${t.cleangenius==="routine_cleaning"?"true":"false"}
                    @click=${()=>i.updateScheduleDraft({cleangenius:"routine_cleaning"})}>${e("schedule.cg_routine")}</button>
                  <button type="button" class="chip" aria-pressed=${t.cleangenius==="deep_cleaning"?"true":"false"}
                    @click=${()=>i.updateScheduleDraft({cleangenius:"deep_cleaning"})}>${e("schedule.cg_deep")}</button>
                </div>
              </div>
              <div class="sched-subrow">
                <div class="sched-presets">
                  <button type="button" class="chip" aria-pressed=${t.cleangenius_mode==="vacuum_and_mop"?"true":"false"}
                    @click=${()=>i.updateScheduleDraft({cleangenius_mode:"vacuum_and_mop"})}>${e("schedule.cm_both")}</button>
                  <button type="button" class="chip" aria-pressed=${t.cleangenius_mode==="mop_after_vacuum"?"true":"false"}
                    @click=${()=>i.updateScheduleDraft({cleangenius_mode:"mop_after_vacuum"})}>${e("schedule.cm_after")}</button>
                </div>
              </div>`:p}

        ${t.preset==="custom"?u`<div class="sched-subrow">
                <span class="muted">${e("schedule.cleaning_mode")}</span>
                <div class="sched-presets">
                  ${[["sweeping","schedule.cm_sweeping"],["mopping","schedule.cm_mopping"],["sweeping_and_mopping","schedule.cm_both"],["mopping_after_sweeping","schedule.cm_after"]].map(([_,z])=>u`<button type="button" class="chip"
                    aria-pressed=${t.cleaning_mode===_?"true":"false"}
                    @click=${()=>i.updateScheduleDraft({cleaning_mode:_})}>${e(z)}</button>`)}
                </div>
              </div>
              ${t.cleaning_mode!=="mopping"?u`<div class="sched-subrow">
                    <span class="muted">${e("schedule.suction")}</span>
                    <div class="sched-presets">
                      ${[["quiet","schedule.suc_quiet"],["standard","schedule.suc_standard"],["strong","schedule.suc_strong"],["turbo","schedule.suc_turbo"]].map(([_,z])=>u`<button type="button" class="chip"
                        aria-pressed=${t.suction===_?"true":"false"}
                        @click=${()=>i.updateScheduleDraft({suction:_})}>${e(z)}</button>`)}
                    </div>
                  </div>`:p}
              ${d?u`<div class="sched-subrow">
                    <span class="muted">${e("schedule.wetness")}</span>
                    <div class="slider sched-slider">
                      <input type="range" min="1" max="32" step="1" .value=${String(t.wetness)}
                        @input=${_=>i.updateScheduleDraft({wetness:Number(_.target.value)})} />
                      <span class="slider-value wide">${ss(t.wetness,e)}</span>
                    </div>
                  </div>`:p}`:p}
      </div>
    </div>

    <!-- 4. Safety & Alarm -->
    <div class="group">
      <div class="group-title">${e("schedule.section_safety")}</div>
      <div class="group-rows">
        <div class="row sched-row">
          <ha-icon class="sched-row-icon" icon="mdi:home-import-outline"></ha-icon>
          <div class="sched-row-text">
            <span class="sched-row-label">${e("schedule.require_dock")}</span>
          </div>
          ${je(t.require_dock,e("schedule.require_dock"),()=>i.updateScheduleDraft({require_dock:!t.require_dock}))}
        </div>
        ${o.length>1?u`<div class="row sched-row">
              <ha-icon class="sched-row-icon" icon="mdi:layers-outline"></ha-icon>
              <div class="sched-row-text">
                <span class="sched-row-label">${e("schedule.require_floor",{floor:s})}</span>
              </div>
              ${je(t.require_floor,e("schedule.require_floor",{floor:s}),()=>i.updateScheduleDraft({require_floor:!t.require_floor}))}
            </div>`:p}
        ${i.alarmEntity?u`<div class="row sched-row sched-alarm-cond">
                <ha-icon class="sched-row-icon" icon="mdi:shield-home-outline"></ha-icon>
                <div class="sched-row-text">
                  <span class="sched-row-label">${e("schedule.alarm_condition")}</span>
                  <div class="sched-presets">
                    ${[["any","schedule.alarm_any"],["armed","schedule.alarm_armed"],["disarmed","schedule.alarm_disarmed"]].map(([_,z])=>u`<button type="button" class="chip"
                      aria-pressed=${t.alarm_mode===_?"true":"false"}
                      @click=${()=>i.updateScheduleDraft({alarm_mode:_})}>${e(z)}</button>`)}
                  </div>
                </div>
              </div>
              <div class="row sched-row">
                <ha-icon class="sched-row-icon" icon="mdi:motion-sensor-off"></ha-icon>
                <div class="sched-row-text">
                  <span class="sched-row-label">${e("schedule.bypass_motion")}</span>
                  <span class="sched-row-sub">${e("schedule.bypass_motion_sub")}</span>
                </div>
                ${je(t.bypass_motion,e("schedule.bypass_motion"),()=>i.updateScheduleDraft({bypass_motion:!t.bypass_motion}))}
              </div>`:p}
      </div>
    </div>

    <!-- Actions -->
    ${m||g?u`<p class="sched-hint">${e(m?"schedule.hint_days":"schedule.hint_rooms")}</p>`:p}
    <div class="sched-footer">
      <button type="button" class="button primary" ?disabled=${!f} @click=${()=>i.saveScheduleDraft()}>
        <ha-icon icon="mdi:content-save-outline"></ha-icon><span>${e("schedule.save")}</span>
      </button>
      ${i.scheduleScript?u`<button type="button" class="button" ?disabled=${!f} @click=${()=>i.testSchedule(t)}>
            <ha-icon icon="mdi:play-outline"></ha-icon><span>${e("schedule.test")}</span>
          </button>`:p}
      ${n.uid?b?u`<button type="button" class="button" @click=${()=>i.confirm(void 0)}>
                <span>${e("common.cancel")}</span>
              </button>
              <button type="button" class="button danger confirming"
                @click=${()=>{i.confirm(void 0),i.deleteSchedule({uid:n.uid,summary:"",enabled:n.enabled,config:t})}}>
                <ha-icon icon="mdi:delete-outline"></ha-icon><span>${e("common.confirm")}</span>
              </button>`:u`<button type="button" class="button danger" @click=${()=>i.confirm(h)}>
                <ha-icon icon="mdi:delete-outline"></ha-icon><span>${e("schedule.delete")}</span>
              </button>`:p}
    </div>
  `}var B=["all","rooms","zone","spot","goto"];var ut="0.1.17-frhome.2",pt="frhome-dreame-card",ni="frhome-dreame-card-editor",cs="https://github.com/FRHOME/dreame-vacuum-card/issues/new?template=bug_report.yml",ls=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),ds=i=>ls.has(i)?`var(--${i}-color)`:i,us={all:"mdi:home-outline",rooms:"mdi:floor-plan",zone:"mdi:selection-drag",spot:"mdi:target",goto:"mdi:map-marker-outline"},Hn=new Set(["no_error","none","0",""]),ps=new Set(["idle","completed","complete","off","standby","no_task","not_performed","drying_complete"]),On=new Set(["installed","enabled","normal","ok","sufficient","available","idle"]),Dn=["sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status"],In=5e3,ii=[],Fn=8,ms=700;function hs(i,n){if(!Number.isFinite(i))return"mdi:battery-unknown";let e=Math.round(i/10)*10;return n?e>=100?"mdi:battery-charging-100":e<=0?"mdi:battery-charging-outline":`mdi:battery-charging-${e}`:e>=100?"mdi:battery":e<=0?"mdi:battery-outline":`mdi:battery-${e}`}var ke=class extends O{constructor(){super(...arguments);this.res={deviceName:"",global:new Map,rooms:new Map,all:[]};this.expanded=new Set;this._mode="all";this._selected=[];this._zones=[];this._repeats=1;this._stainCleaning=!1;this._pending=new Map;this._drafts=new Map;this._loader=new et(()=>this.requestUpdate());this._options=new oe(this,"select-menu");this.remoteFast=!1;this._remote=new nt(e=>this._sendRemoteMove(e),400,e=>this._handleRemoteError(e));this._obstaclePop=new oe(this,"obstacle-pop",240);this.schedules=[];this.schedulesLoading=!1;this.scheduleSaving=!1;this._scheduleReq=0;this._onVisibility=()=>{document.visibilityState==="visible"&&this._syncMap()};this._measureScreen=()=>{if(this.renderRoot?.querySelectorAll(".map-rooms, .shortcuts-strip").forEach(ve),this.layout!=="panel")return;let e=Math.round(window.innerHeight-this.getBoundingClientRect().top-window.scrollY);this.style.setProperty("--screen-height",`${e}px`)}}static getConfigElement(){return document.createElement(ni)}static getStubConfig(e){let t=Ri(e);return t?{device_id:t}:{}}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.modes&&(!Array.isArray(e.modes)||e.modes.some(s=>!B.includes(s))))throw new Error(`modes must be a list of: ${B.join(", ")}`);let t=!!this._config&&(this._config.device_id!==e.device_id||this._config.entity!==e.entity),o=!!this._config&&this._config.schedule_entity!==e.schedule_entity;this._config={...e},this._mode=e.default_mode&&B.includes(e.default_mode)?e.default_mode:e.modes?.[0]??"all",t&&this._resetRobotState(),o&&(this._scheduleKey=void 0),e.color?this.style.setProperty("--card-accent",ds(e.color)):this.style.removeProperty("--card-accent"),this._hass&&(this.res=ue(this._hass,this._config),this._syncMap(),this._syncSchedules(o)),this.requestUpdate()}_resetRobotState(){this.isConnected&&(this._options.close(),this._obstaclePop.close()),this._remoteHalt(!1),this._sheet=void 0,this._shownSheet=void 0,this._stripRoom=void 0,this.confirming=void 0,this.expanded.clear(),this._selected=[],this._zones=[],this._point=void 0,this._beforeTap=void 0,this._floor=void 0,this._repeats=1,this._stainCleaning=!1,this._pendingSequence=void 0,this._pending.clear(),this._pendingExpiryTimer!==void 0&&(clearTimeout(this._pendingExpiryTimer),this._pendingExpiryTimer=void 0);for(let e of this._drafts.values())window.clearTimeout(e.timer);this._drafts.clear(),this._image=void 0,this._imageLoading=void 0,this._imageModel=void 0,this._extrasCache=void 0,this._roomsCache=void 0,this.schedules=[],this.schedulesLoading=!1,this.scheduleSaving=!1,this.scheduleDraft=void 0,this._scheduleKey=void 0,this._scheduleReq++,this._syncClockTimer(),this._loader.reset()}set hass(e){let t=this._hass;this._hass=e,this._config&&((!t||t.entities!==e.entities||t.devices!==e.devices)&&(this.res=ue(e,this._config)),this._followFloor(),this._dropSettledPending(),this._syncMap(),this._syncSchedules(),(!t||this._changed(t,e))&&this.requestUpdate())}_followFloor(){let e=Ye(this.vacuum);e!==void 0&&(this._floor!==void 0&&e!==this._floor&&this._clearSelection(),this._floor=e)}_syncMap(){let e=this._hass;if(!e||!this._config||!this.isConnected)return;let t=this.st(this.eid("camera.map_data")),o=y(t)?t.attributes.entity_picture:void 0,s=this.mapCamera?.attributes.frame_id,r=o?`${o}#${s??t?.last_updated??""}`:void 0,c=this.vacuum,a=Number(this.st(this.eid("sensor.cleaned_area"))?.state),l=!!c&&P.has(c.state)&&Number.isFinite(a)&&a>0;this._loader.update(e,o,r,l),this._usesImage()&&this._loadImage()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibility),window.addEventListener("resize",this._measureScreen),this._syncMap(),this._syncSchedules()}get hass(){return this._hass}_changed(e,t){return Ge(e,t)||e.themes!==t.themes||[this.scheduleEntity,this.alarmMotionBypassEntity,this.alarmEntity,this.alarmMotionSuspendedEntity].some(s=>!!s&&e.states[s]!==t.states[s])?!0:this.res.all.some(s=>e.states[s]!==t.states[s])||!!this.res.vacuum&&e.states[this.res.vacuum]!==t.states[this.res.vacuum]}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisibility),window.removeEventListener("resize",this._measureScreen),this._clockTimer!==void 0&&(clearInterval(this._clockTimer),this._clockTimer=void 0),this._sheet&&this._closeSheet(),Wt(this),this._remoteHalt(!0),this._loader.dispose(),this._imageLoading=void 0;for(let e of this._drafts.values())window.clearTimeout(e.timer);this._drafts.clear(),this._pending.clear(),this._pendingExpiryTimer!==void 0&&(clearTimeout(this._pendingExpiryTimer),this._pendingExpiryTimer=void 0)}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6}}t(e,t){return N(this._hass,e,t)}st(e){return e?this._hass?.states[e]:void 0}eid(e){return this.res.global.get(e)}roomEntity(e,t){return this.res.rooms.get(e)?.get(t)}get vacuum(){return this.st(this.res.vacuum)}get mapCamera(){return this.st(this.eid("camera.map"))}value(e){let t=this._drafts.get(e);if(t)return String(t.value);let o=this._pending.get(e);return o&&o.until>Date.now()?o.value:this.st(e)?.state}label(e,t){return pe(this.st(e),this.res.deviceName,t)}fmt(e,t){try{return this._hass?.formatEntityState?.(e,t)??t??e.state}catch{return t??e.state}}setOption(e,t){this._optimistic(e,t),this._call("select","select_option",{entity_id:e,option:t})}setSwitch(e,t){this._optimistic(e,t?"on":"off"),this._call("switch",t?"turn_on":"turn_off",{entity_id:e})}stepNumber(e,t){let o=this._drafts.get(e);o&&window.clearTimeout(o.timer);let s=window.setTimeout(()=>{this._drafts.delete(e),this._optimistic(e,String(t)),this._call("number","set_value",{entity_id:e,value:t})},ms);this._drafts.set(e,{value:t,timer:s}),this.requestUpdate()}press(e){this._call("button","press",{entity_id:e})}setTime(e,t){this._optimistic(e,t),this._call("time","set_value",{entity_id:e,time:t})}moreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}confirm(e){this.confirming=e,this.requestUpdate()}toggleExpanded(e){this.expanded.has(e)?this.expanded.delete(e):this.expanded.add(e),this.requestUpdate()}openMenu(e,t,o){this._options.open(e,t,o)}get menuFor(){return this._options.key}remoteStart(e){this.remoteDir!==e&&(this.remoteDir=e,this._remote.start(()=>nn[e](this.remoteFast)),this.requestUpdate())}remoteStop(){this._remoteHalt(!0)}setRemoteFast(e){this.remoteFast=e,this.requestUpdate()}dock(){this._call("vacuum","return_to_base",{entity_id:this.res.vacuum})}locate(){this._call("vacuum","locate",{entity_id:this.res.vacuum})}get canRemote(){return!!this._hass?.services?.[M]?.vacuum_remote_control_move_step}openRemote(){this._openSheet("remote")}_remoteHalt(e){let t=!!this.remoteDir;this.remoteDir=void 0,this._remote.stop(e&&t),t&&this.requestUpdate()}_sendRemoteMove(e){let t=this._hass;return t?t.callService(M,"vacuum_remote_control_move_step",{entity_id:this.res.vacuum,...e}):Promise.reject(new Error("Home Assistant is unavailable"))}_handleRemoteError(e){this._remote.stop(!1);let t=e instanceof Error?e.message:String(e);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:t})},bubbles:!0,composed:!0})),this.remoteDir&&(this.remoteDir=void 0,this.requestUpdate())}get version(){return ut}get issueUrl(){return cs}get canCopy(){return!!navigator.clipboard?.writeText}_debugInfo(){return on(this._hass,this._config,this.res,ut,{mapData:this.eid("camera.map_data"),mapCamera:this.eid("camera.map"),loaded:!!this._loader.map,loading:this._loader.loading,error:this._loader.error,model:this._model(),usesImage:this._usesImage()},this.getBoundingClientRect().width)}downloadDebug(){let e=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");sn(this._debugInfo(),`dreame-vacuum-card-debug-${e}.json`)}async copyDebug(){try{await navigator.clipboard.writeText(JSON.stringify(this._debugInfo(),null,2)),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("about.copied")},bubbles:!0,composed:!0}))}catch(e){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:e?.message??String(e)})},bubbles:!0,composed:!0}))}}startShortcut(e){this._call(M,"vacuum_start_shortcut",{entity_id:this.res.vacuum,shortcut_id:e})}get canReorderRooms(){return!!this._hass?.services?.[M]?.vacuum_set_cleaning_sequence&&!!this.res.vacuum}get cleaningOrder(){if(this._pendingSequence&&this._pendingSequence.until>Date.now())return this._pendingSequence.order;let e=this.vacuum?.attributes.cleaning_sequence;return Array.isArray(e)?e.map(Number).filter(Number.isFinite):[]}setCleaningSequence(e){!this.res.vacuum||!e.length||(this._pendingSequence={order:[...e],until:Date.now()+In},this._schedulePendingExpiry(),this.requestUpdate(),this._call(M,"vacuum_set_cleaning_sequence",{entity_id:this.res.vacuum,cleaning_sequence:e}))}get canIgnoreObstacle(){return!!this._hass?.services?.[M]?.vacuum_set_obstacle_ignore&&!!this.res.vacuum}setObstacleIgnore(e,t,o){this.res.vacuum&&this._call(M,"vacuum_set_obstacle_ignore",{entity_id:this.res.vacuum,x:e,y:t,obstacle_ignored:o})}get canRestoreMap(){return!!this._hass?.services?.[M]?.vacuum_restore_map&&!!this.res.vacuum}restoreMap(e,t){this.res.vacuum&&this._call(M,"vacuum_restore_map",{entity_id:this.res.vacuum,map_id:e,recovery_map_index:t})}selectFloor(e,t){let o=this.eid("select.selected_map"),s=this.st(o),r=s?.attributes.options??[];o&&Z(s)&&r.includes(e)?this.setOption(o,e):this.res.vacuum&&t!==void 0&&this._call(M,"vacuum_select_map",{entity_id:this.res.vacuum,map_id:t})}get scheduleEntity(){return this._hass?Mn(this._hass,this._config?.schedule_entity):void 0}get scheduleScript(){return this._hass?Rn(this._hass,this._config?.schedule_script):void 0}get alarmEntity(){return this._hass?Nn(this._hass,this._config?.alarm_entity):void 0}get hasScheduler(){return!!this.scheduleEntity}get alarmMotionBypassEntity(){return this._hass?Tn(this._hass,this._config?.alarm_motion_bypass_entity):void 0}get alarmMotionSuspendedEntity(){return this._hass?Cn(this._hass):void 0}_syncClockTimer(){let e=this.isConnected&&this.schedules.some(t=>t.enabled);e&&this._clockTimer===void 0?this._clockTimer=setInterval(()=>this.requestUpdate(),6e4):!e&&this._clockTimer!==void 0&&(clearInterval(this._clockTimer),this._clockTimer=void 0)}_syncSchedules(e=!1){let t=this._hass,o=this.scheduleEntity;if(!t||!o||!this.isConnected)return;let s=t.states[o],r=`${o}#${s?.state??""}#${s?.last_updated??""}`;!e&&r===this._scheduleKey||(this._scheduleKey=r,this._loadSchedules(o))}async _loadSchedules(e){let t=this._hass;if(!t)return;let o=++this._scheduleReq;this.schedulesLoading=!0,this.requestUpdate();try{let s=await t.callWS({type:"todo/item/list",entity_id:e});if(o!==this._scheduleReq)return;let r=String(this.vacuum?.attributes.selected_map??""),c=(s?.items??[]).map(a=>zn(a,r)).filter(a=>!!a);this.schedules=Qt(c),this._syncClockTimer()}catch{}finally{o===this._scheduleReq&&(this.schedulesLoading=!1,this.requestUpdate())}}startNewSchedule(){let e=String(this.vacuum?.attributes.selected_map??"");this.scheduleDraft={enabled:!0,config:Jt(e)},this.confirming=void 0,this.requestUpdate()}editSchedule(e){this.scheduleDraft={uid:e.uid,enabled:e.enabled,config:{...e.config,days:[...e.config.days],rooms:[...e.config.rooms]}},this.confirming=void 0,this.requestUpdate()}cancelScheduleEdit(){this.scheduleDraft=void 0,this.confirming=void 0,this.requestUpdate()}updateScheduleDraft(e){this.scheduleDraft&&(this.scheduleDraft={...this.scheduleDraft,config:{...this.scheduleDraft.config,...e}},this.requestUpdate())}async saveScheduleDraft(){let e=this.scheduleEntity,t=this.scheduleDraft,o=this._hass;if(!e||!t||!o||this.scheduleSaving)return;this.scheduleSaving=!0,this.requestUpdate();let s=String(this.vacuum?.attributes.selected_map??""),r={...t.config,floor:t.config.floor||s},c=(d,m)=>this.t(d,m),a=An(r,dt(r,this.vacuum,c),c),l=JSON.stringify(r);try{t.uid?await o.callService("todo","update_item",{item:t.uid,rename:a,status:t.enabled?"needs_action":"completed",description:l},{entity_id:e}):await o.callService("todo","add_item",{item:a,description:l},{entity_id:e}),this.scheduleDraft=void 0,this.confirming=void 0,await this._loadSchedules(e)}catch(d){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:d?.message??String(d)})},bubbles:!0,composed:!0}))}finally{this.scheduleSaving=!1,this.requestUpdate()}}async toggleSchedule(e){let t=this.scheduleEntity,o=this._hass;if(!t||!o)return;let s=!e.enabled;this.schedules=Qt(this.schedules.map(r=>r.uid===e.uid?{...r,enabled:s}:r)),this.requestUpdate();try{await o.callService("todo","update_item",{item:e.uid,status:s?"needs_action":"completed"},{entity_id:t}),await this._loadSchedules(t)}catch(r){await this._loadSchedules(t),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}async deleteSchedule(e){let t=this.scheduleEntity,o=this._hass;if(!(!t||!o))try{await o.callService("todo","remove_item",{item:e.uid},{entity_id:t}),this.scheduleDraft=void 0,this.confirming=void 0,await this._loadSchedules(t)}catch(s){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:s?.message??String(s)})},bubbles:!0,composed:!0}))}}toggleSwitch(e){let o=!(this.value(e)==="on"),s=e.split(".")[0]||"switch";this._optimistic(e,o?"on":"off"),this._call(s,o?"turn_on":"turn_off",{entity_id:e})}async testSchedule(e){let t=this.scheduleScript,o=this._hass;if(!t||!o)return;let s=t.replace(/^script\./,"");try{await o.callService("script",s,{schedule:e,force_test:!0}),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("schedule.test_sent")},bubbles:!0,composed:!0}))}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}get canManageTempMap(){let e=this._hass?.services?.[M];return!!this.res.vacuum&&!!(e?.vacuum_save_temporary_map&&e?.vacuum_discard_temporary_map)}saveTemporaryMap(){this.res.vacuum&&this._call(M,"vacuum_save_temporary_map",{entity_id:this.res.vacuum})}discardTemporaryMap(){this.res.vacuum&&this._call(M,"vacuum_discard_temporary_map",{entity_id:this.res.vacuum})}formatDate(e){let t=this._hass;if(!t||!Number.isFinite(e))return"";let o=t.locale??{language:t.language},s=o.time_format==="12"?!0:o.time_format==="24"?!1:void 0,r=o.time_zone==="server"?t.config?.time_zone:void 0;try{return new Intl.DateTimeFormat(o.language||t.language,{day:"numeric",month:"short",hour:"numeric",minute:"2-digit",hour12:s,timeZone:r}).format(new Date(e*1e3))}catch{return new Date(e*1e3).toLocaleString()}}async _call(e,t,o){try{await this._hass?.callService(e,t,o)}catch(s){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:s?.message??String(s)})},bubbles:!0,composed:!0}))}}_optimistic(e,t){this._pending.set(e,{value:t,until:Date.now()+In}),this._schedulePendingExpiry(),this.requestUpdate()}_schedulePendingExpiry(){this._pendingExpiryTimer!==void 0&&clearTimeout(this._pendingExpiryTimer);let e=[...this._pending.values()].map(o=>o.until);if(this._pendingSequence&&e.push(this._pendingSequence.until),!e.length){this._pendingExpiryTimer=void 0;return}let t=Math.min(...e);this._pendingExpiryTimer=setTimeout(()=>{this._pendingExpiryTimer=void 0,this._dropSettledPending(),this.requestUpdate()},Math.max(0,t-Date.now()+1))}_dropSettledPending(){let e=Date.now();for(let[t,o]of this._pending)(o.until<=e||this.st(t)?.state===o.value)&&this._pending.delete(t);if(this._pendingSequence){let t=this.vacuum?.attributes.cleaning_sequence,o=Array.isArray(t)&&t.length===this._pendingSequence.order.length&&t.every((s,r)=>Number(s)===this._pendingSequence.order[r]);(this._pendingSequence.until<=e||o)&&(this._pendingSequence=void 0)}this._schedulePendingExpiry()}_modes(){let e=this._config?.modes?.length?this._config.modes:B,t=!!this._model();return e.filter(o=>t||o==="all"||o==="rooms")}get mode(){let e=this._modes();return e.includes(this._mode)?this._mode:e[0]??"all"}_setMode(e){this._mode=e,e!=="spot"&&e!=="goto"&&(this._point=void 0),this.requestUpdate()}_activeSegments(){let e=this.vacuum;if(!e||!P.has(e.state))return[];let t=e.attributes.active_segments;return Array.isArray(t)?t.map(Number).filter(Number.isFinite):[]}_completedSegments(){let e=this.vacuum;if(!e||!P.has(e.state))return[];let t=e.attributes.completed_segments;return Array.isArray(t)?t.map(Number).filter(Number.isFinite):[]}_remainingSegments(){let e=new Set(this._completedSegments());return this._activeSegments().filter(t=>!e.has(t))}_skipCurrentRoom(){let e=this.vacuum;if(!e||!this.res.vacuum)return;let t=Number(e.attributes.current_segment),o=this._remainingSegments().filter(s=>s!==t);o.length&&this._call(M,"vacuum_clean_segment",{entity_id:this.res.vacuum,segments:o,repeats:this._repeats})}_toggleRoom(e){if(this.mode!=="rooms"){if(!this._modes().includes("rooms"))return;this._mode="rooms",this._selected=[]}let t=this.vacuum;if(t&&P.has(t.state)&&this._selected.length===0){let o=this._remainingSegments();if(o.length){this._selected=o.includes(e)?o.filter(s=>s!==e):[...o,e],this.requestUpdate();return}}this._selected=this._selected.includes(e)?this._selected.filter(o=>o!==e):[...this._selected,e],this.requestUpdate()}_onMapTap(e){this._beforeTap={mode:this._mode,selected:this._selected,point:this._point},e(),this.requestUpdate()}_undoMapTap(){if(!this._beforeTap)return;let{mode:e,selected:t,point:o}=this._beforeTap;this._beforeTap=void 0,this._mode=e,this._selected=t,this._point=o,this.requestUpdate()}_clearSelection(){this._selected=[],this._zones=[],this._point=void 0,this._beforeTap=void 0,this._stainCleaning=!1,this.requestUpdate()}get rooms(){let e=this.vacuum,t=this._loader.map?.segments,o="";for(let[c,a]of this.res.rooms){let l=a.get("select.visibility");l&&(o+=`${c}:${this._hass?.states[l]?.state??""};`)}if(this._roomsCache&&this._roomsCache.vacuum===e&&this._roomsCache.segments===t&&this._roomsCache.visKey===o)return this._roomsCache.rooms;let s=t?.map(c=>({id:c.id,name:c.name??`#${c.id}`})),r=me(this._hass,this.res,s);return this._roomsCache={vacuum:e,segments:t,visKey:o,rooms:r},r}_usesImage(){if(this._loader.map)return!1;let e=this.st(this.eid("camera.map_data"));return!y(e)||!!this._loader.error&&!this._loader.loading}_loadImage(){let e=this.mapCamera,t=y(e)?e.attributes.entity_picture:void 0;if(!t||t===this._image?.url||t===this._imageLoading||!Array.isArray(e?.attributes.calibration_points))return;this._imageLoading=t;let o=new Image;o.onload=()=>{this._imageLoading===t&&(this._image={url:t,width:o.naturalWidth,height:o.naturalHeight},this._imageLoading=void 0,this.requestUpdate())},o.onerror=()=>{this._imageLoading===t&&(this._imageLoading=void 0),this.requestUpdate()},o.src=this._hass?.hassUrl?this._hass.hassUrl(t):t}_model(){if(this._loader.map)return this._loader.map;if(!this._usesImage()||!this._image)return;let e=this.mapCamera;if(e)return(this._imageModel?.key!==e||this._imageModel.image!==this._image)&&(this._imageModel={key:e,image:this._image,model:Vi(e.attributes,this._image.url,this._image.width,this._image.height)}),this._imageModel.model}_canStainClean(){let e=this.vacuum;if(!e)return!1;let t=e.attributes.capabilities;if(!(Array.isArray(t)&&(t.includes("mopping_settings")||t.includes("self_wash_base"))))return!1;let s=this.eid("select.cleaning_mode");return(s?this.value(s)??this.st(s)?.state:void 0)!=="sweeping"}_liveRunAction(){let e=this.vacuum,t=this.res.vacuum;if(!e||!t||!P.has(e.state))return;let o=this._repeats,s=this._stainCleaning&&this._canStainClean()?{water_stain_cleaning:!0}:{};if(this.mode==="rooms"&&this._selected.length){let r=this._selected.length;return{label:this.t("action.update_rooms",{n:r}),icon:"mdi:playlist-check",run:()=>{let c=[...this._selected];this._selected=[],this._call(M,"vacuum_clean_segment",{entity_id:t,segments:c,repeats:o,...s}),this.requestUpdate()}}}if(this.mode==="zone"&&this._zones.length){let r=this._zones.length;return{label:r===1?this.t("action.clean_zone"):this.t("action.clean_zones",{n:r}),icon:"mdi:selection-drag",run:()=>{let c=[...this._zones];this._zones=[],this._call(M,"vacuum_clean_zone",{entity_id:t,zone:c,repeats:o,...s}),this.requestUpdate()}}}if(this.mode==="spot"&&this._point)return{label:this.t("action.clean_spot"),icon:"mdi:target",run:()=>{let r=this._point;this._point=void 0,this._call(M,"vacuum_clean_spot",{entity_id:t,points:[r],repeats:o,...s}),this.requestUpdate()}};if(this.mode==="goto"&&this._point)return{label:this.t("action.go_here"),icon:"mdi:map-marker-right-outline",run:()=>{let[r,c]=this._point;this._point=void 0,this._call(M,"vacuum_goto",{entity_id:t,x:r,y:c}),this.requestUpdate()}}}_primary(){let e=this.vacuum,t=this.res.vacuum;if(!e||!y(e))return{label:this.t("action.start"),icon:"mdi:play"};let o=e.attributes;if(e.state==="cleaning"||e.state==="returning"&&!o.returning_paused)return{label:this.t("action.pause"),icon:"mdi:pause",run:()=>this._call("vacuum","pause",{entity_id:t})};if(e.state==="paused"||o.returning_paused)return{label:this.t("action.resume"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:t})};let s=this._repeats,r=this._stainCleaning&&this._canStainClean()?{water_stain_cleaning:!0}:{};switch(this.mode){case"rooms":{let c=this._selected.length;return{label:c===1?this.t("action.clean_room"):c?this.t("action.clean_rooms",{n:c}):this.t("action.start"),icon:"mdi:play",run:c?()=>this._call(M,"vacuum_clean_segment",{entity_id:t,segments:this._selected,repeats:s,...r}):void 0}}case"zone":{let c=this._zones.length;return{label:c===1?this.t("action.clean_zone"):c?this.t("action.clean_zones",{n:c}):this.t("action.start"),icon:"mdi:play",run:c?()=>this._call(M,"vacuum_clean_zone",{entity_id:t,zone:this._zones,repeats:s,...r}):void 0}}case"spot":return{label:this.t("action.clean_spot"),icon:"mdi:play",run:this._point?()=>this._call(M,"vacuum_clean_spot",{entity_id:t,points:[this._point],repeats:s,...r}):void 0};case"goto":return{label:this.t("action.go_here"),icon:"mdi:map-marker-right-outline",run:this._point?()=>this._call(M,"vacuum_goto",{entity_id:t,x:this._point[0],y:this._point[1]}):void 0};default:return{label:this.t("action.start"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:t})}}}_hidden(e){return!!this._config?.hide?.includes(e)}render(){return!this._config||!this._hass?p:!this.res.deviceId&&!this.res.vacuum?u`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum"></ha-icon><div class="alert-text">${this.t("error.no_device")}</div></div></div></ha-card>`:this.vacuum?u`<ha-card>
      <div class="card">
        <div class="layout">
          ${this._hidden("header")?p:this._header()}
          ${this._hidden("alerts")?p:this._alerts()}
          ${this._hidden("status")?p:this._status()}
          ${this._hidden("map")?p:this._map()}
          ${this._hidden("modes")?p:this._modesBar()}
          ${this._hidden("actions")?p:this._actions()}
          ${this._hidden("shortcuts")?p:this._shortcutsBar()}
          ${this._hidden("quick")?p:this._quick()}
          ${this._hidden("menu")?p:this._menu()}
        </div>
      </div>
      ${this._sheet?p:this._selectMenu()}
      ${this._sheet?p:this._obstaclePanel()}
      ${this._dialog()}
    </ha-card>`:u`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum-alert"></ha-icon><div class="alert-text">${this.t("error.not_found")}</div></div></div></ha-card>`}_runningModeLine(e){let t=e.attributes;if(t.cleangenius_cleaning||typeof t.cleangenius=="string"&&t.cleangenius&&t.cleangenius.toLowerCase()!=="off"){let o=this._attrModeLabel(t.cleangenius),s=this._attrModeLabel(t.cleangenius_mode||t.cleaning_mode);return["CleanGenius",o,s].filter(Boolean).join(" \xB7 ")}if(t.cleaning_mode)return this._attrModeLabel(t.cleaning_mode)||void 0}_header(){let e=this.vacuum,t=this.st(this.eid("sensor.error")),o=e.state==="error"||y(t)&&!Hn.has(t.state),s=String(e.attributes.vacuum_state??""),r=P.has(e.state),c=r||!!e.attributes.washing||!!e.attributes.drying||s==="washing"||s==="washing_paused"||s==="drying",a=o?"var(--error-color, #db4437)":c?"var(--card-accent)":"var(--state-inactive-color, #9e9e9e)",l=this.st(this.eid("sensor.state")),d=this.st(this.eid("sensor.status")),m=y(l)?this.fmt(l):y(d)?this.fmt(d):this.fmt(e),g=r?this._runningModeLine(e):void 0,f=r&&!!(e.attributes.cleangenius_cleaning||typeof e.attributes.cleangenius=="string"&&e.attributes.cleangenius.toLowerCase()!=="off"),b=e.state==="cleaning"&&!e.attributes.washing&&!e.attributes.drying&&!e.attributes.returning_to_wash&&s!=="washing"&&s!=="washing_paused"&&s!=="drying"&&g?g:r&&f?`${m} \xB7 CleanGenius`:m,v=this._config.name||this.res.deviceName||String(e.attributes.friendly_name??""),x=this.st(this.eid("sensor.battery_level")),S=y(x)?Number(x.state):Number(e.attributes.battery_level??e.attributes.battery),_=this.st(this.eid("binary_sensor.charging_state"))?.state==="on"||!!e.attributes.charging,z=S<=15?"var(--error-color, #db4437)":S<=30?"var(--warning-color, #ffa600)":_?"var(--success-color, #43a047)":"var(--secondary-text-color)",T=this._config.icon||(o?"mdi:robot-vacuum-alert":"mdi:robot-vacuum"),D=()=>this.moreInfo(e.entity_id);return u`<div class="tile" style="--tile-color:${a}">
      <div class="tile-main" role="button" tabindex="0" @click=${D} @keydown=${se(D)}>
        <div class="tile-icon"><ha-icon icon=${T}></ha-icon>${o?u`<span class="badge"><ha-icon icon="mdi:exclamation-thick"></ha-icon></span>`:p}</div>
        <div class="tile-info">
          <span class="primary">${v}</span>
          <span class="secondary ${f?"cg":""}">${f?u`<ha-icon class="cg-ico" icon="mdi:auto-fix"></ha-icon>`:p}<span class="secondary-text">${b}</span></span>
        </div>
      </div>
      ${Number.isFinite(S)?u`<button class="battery" style="--battery-color:${z}" title=${this.t("status.battery")}
            @click=${()=>this.moreInfo(x?.entity_id??e.entity_id)}>
            <ha-icon icon=${hs(S,_)}></ha-icon>${Math.round(S)}%
          </button>`:p}
    </div>`}_alerts(){let e=[],t=this.vacuum;y(t)||e.push({type:"warning",icon:"mdi:wifi-off",title:this.t("status.offline")});let o=this.st(this.eid("sensor.error")),s=this.eid("button.clear_warning");if(y(o)&&!Hn.has(o.state)){let d=String(o.attributes.description??"");e.push({type:"error",icon:"mdi:alert-circle-outline",title:this.fmt(o),text:d&&d!==this.fmt(o)?d:void 0,entity:o.entity_id,action:s&&this.st(s)?.state!=="unavailable"?{label:this.label(s),run:()=>this.press(s)}:void 0})}else{let d=this.st(this.eid("binary_sensor.problem"));d?.state==="on"&&e.push({type:"warning",icon:"mdi:alert-outline",title:this.label(d.entity_id),text:[d.attributes.type,d.attributes.code].filter(Boolean).join(" "),entity:d.entity_id})}let r=this.st(this.eid("sensor.low_water_warning"));y(r)&&r.state!=="no_warning"&&e.push({type:"warning",icon:"mdi:water-alert-outline",title:this.fmt(r),entity:r.entity_id});for(let d of Dn){let m=this.st(this.eid(d));y(m)&&!On.has(m.state)&&e.push({type:"warning",icon:"mdi:alert-outline",title:`${this.label(m.entity_id)}: ${this.fmt(m)}`,entity:m.entity_id})}let c=this.st(this.eid("binary_sensor.maintenance")),a=c?.state==="on"?c.attributes.items??[]:[],l=at([...ae.map(d=>Zt(this,d)).filter(({left:d})=>y(d)&&Number(d.state)<=5),...a.map(d=>rt(this,d))]);return l.length&&e.push({type:"info",icon:"mdi:wrench-clock",title:this.t("sheet.maintenance"),text:l.map(d=>ct(this,d)).join(" \xB7 "),action:{label:this.t("common.more_info"),run:()=>this._openSheet("maintenance")}}),e.length?u`<div class="alerts">
      ${e.map(d=>u`<div class="alert ${d.type}" role=${d.type==="error"?"alert":"status"}>
        <ha-icon icon=${d.icon}></ha-icon>
        <div class="alert-text" role=${d.entity?"button":p} tabindex=${d.entity?"0":p}
          @click=${()=>d.entity&&this.moreInfo(d.entity)} @keydown=${se(()=>d.entity&&this.moreInfo(d.entity))}>
          <div class="alert-title">${d.title}</div>
          ${d.text?u`<div>${d.text}</div>`:p}
        </div>
        ${d.action?u`<button class="text-button" @click=${d.action.run}>${d.action.label}</button>`:p}
      </div>`)}
    </div>`:p}_attrModeLabel(e){let t=String(e??"").trim().toLowerCase().replace(/\s+/g,"_");if(!t||t==="off"||t==="unknown"||t==="unavailable")return"";let s={routine_cleaning:"schedule.cg_routine",deep_cleaning:"schedule.cg_deep",sweeping:"schedule.cm_sweeping",mopping:"schedule.cm_mopping",sweeping_and_mopping:"schedule.cm_both",vacuum_and_mop:"schedule.cm_both",mopping_after_sweeping:"schedule.cm_after",mop_after_vacuum:"schedule.cm_after",quiet:"schedule.suc_quiet",silent:"schedule.suc_quiet",standard:"schedule.suc_standard",strong:"schedule.suc_strong",turbo:"schedule.suc_turbo"}[t];return s?this.t(s):String(e)}_status(){let e=this.vacuum;if(!y(e))return p;let t=[],o=(l,d,m,g)=>{let f=this.st(this.eid(l));y(f)&&t.push(u`<button class="chip" @click=${()=>this.moreInfo(f.entity_id)}>
        <ha-icon icon=${d}></ha-icon>${g?u`<span class="label">${g}</span>`:p}<span>${m??this.fmt(f)}</span>
      </button>`)},s=P.has(e.state),r=p;if(s){let l=this.st(this.eid("sensor.cleaning_progress")),d=this.st(this.eid("sensor.cleaned_area")),m=this.st(this.eid("sensor.cleaning_time")),g=e.state==="cleaning"?this.st(this.eid("sensor.current_room")):void 0,f=y(l)?Math.max(0,Math.min(100,Number(l.state))):NaN,h=[];Number.isFinite(f)&&f>0&&h.push(u`<button class="live-stat accent" @click=${()=>this.moreInfo(l.entity_id)}>${Math.round(f)}%</button>`),y(d)&&h.push(u`<button class="live-stat" @click=${()=>this.moreInfo(d.entity_id)}>${this.fmt(d)}</button>`),y(m)&&h.push(u`<button class="live-stat" @click=${()=>this.moreInfo(m.entity_id)}>${this.fmt(m)}</button>`),(h.length||y(g))&&(r=u`<div class="live-bar">
          <div class="live-metrics">
            ${h.map((b,v)=>u`${v>0?u`<span class="live-sep" aria-hidden="true">·</span>`:p}${b}`)}
          </div>
          ${y(g)?u`<button class="live-room" @click=${()=>this.moreInfo(g.entity_id)}>
                <span class="live-room-dot"></span><span>${g.state}</span>
              </button>`:p}
          ${Number.isFinite(f)&&f>0?u`<div class="live-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(f)}>
                <div class="live-progress-fill" style="width:${f}%"></div>
              </div>`:p}
        </div>`)}let c=!1;for(let[l,d]of[["sensor.self_wash_base_status","mdi:water-sync"],["sensor.auto_empty_status","mdi:delete-empty-outline"],["sensor.drainage_status","mdi:water-pump"],["sensor.station_drainage_status","mdi:water-pump"],["sensor.dust_bag_drying_status","mdi:sack"]]){if(l==="sensor.station_drainage_status"&&c)continue;let m=this.st(this.eid(l));y(m)&&!ps.has(m.state)&&(o(l,d),l==="sensor.drainage_status"&&(c=!0))}let a=this.st(this.eid("sensor.drying_progress"));if(y(a)&&Number(a.state)>0){let l=this.st(this.eid("sensor.drying_left"));o("sensor.drying_progress","mdi:fan",`${this.fmt(a)}${y(l)?` \xB7 ${this.fmt(l)}`:""}`,this.t("status.drying"))}if(!s){let l=this.st(this.eid("sensor.cleaned_area")),d=this.st(this.eid("sensor.cleaning_time"));y(l)&&Number(l.state)>0&&o("sensor.cleaned_area","mdi:history",[this.fmt(l),y(d)?this.fmt(d):""].filter(Boolean).join(" \xB7 "),this.t("status.last_run"))}return r===p&&!t.length?p:u`<div class="status">
      ${r}
      ${t.length?u`<div class="chips">${t}</div>`:p}
    </div>`}_map(){let e=this._model(),t=this.mode;if(e){let c=this._config,a=(((e.rotation??0)+(c.rotate??0))%360+360)%360,l=tt(e.bounds,a),d=Math.min(1.8,Math.max(.8,(l.maxX-l.minX)/Math.max(1,l.maxY-l.minY))),m=c.map_height?`height:${Number(c.map_height)}px`:`--map-aspect:${d.toFixed(3)}`,g="";t==="zone"?g=this._zones.length>=it?this.t("map.max_zones",{n:it}):this.t(this._zones.length?"hint.zone_edit":"hint.zone"):t==="spot"&&!this._point?g=this.t("hint.spot"):t==="goto"&&!this._point&&(g=this.t("hint.goto"));let f=t==="rooms"?this._roomChips("map-rooms"):t==="all"?this._orderStrip():p,h=this._selectionTools("map-sel-tools"),b=this._mapHead(),v=f!==p||!!g||h!==p,x=this._mapExtras(),S=this.vacuum,_=S&&S.state==="cleaning"?Number(S.attributes.current_segment):NaN;return u`<div class="map-wrap">
          ${b}
          <div class="map-canvas" style=${m}>
            <frhome-dreame-card-map
              .model=${e}
              .mode=${t}
              .rooms=${this.rooms}
              .selected=${this._selected}
              .zones=${this._zones}
              .point=${this._point}
              .extraRotation=${c.rotate??0}
              .insetTop=${Fn}
              .insetBottom=${Fn}
              .simplifyMap=${c.simplify_map!==!1}
              .currentRoom=${Number.isFinite(_)?_:void 0}
              .activeRooms=${this._activeSegments()}
              .completedRooms=${this._completedSegments()}
              .showPath=${c.show_path!==!1}
              .showRestrictions=${c.show_restrictions!==!1}
              .showLabels=${c.show_room_labels!==!1}
              .furniture=${c.show_furniture===!1?ii:x.furniture}
              .carpets=${c.show_furniture===!1?ii:x.carpets}
              .obstacles=${c.show_obstacles===!1?ii:x.obstacles}
              .features=${c.show_restrictions===!1?De:x.features}
              @obstacle-tap=${z=>this._obstaclePop.open(z.detail.id,z.detail.anchor,z.detail.keyboard)}
              .labels=${{zoomIn:this.t("map.zoom_in"),zoomOut:this.t("map.zoom_out"),fit:this.t("map.fit"),deleteZone:this.t("map.delete_zone"),editZone:this.t("map.edit_zone")}}
              @room-tap=${z=>this._onMapTap(()=>this._toggleRoom(z.detail.id))}
              @zones-change=${z=>{this._zones=z.detail.zones,this.requestUpdate()}}
              @point-change=${z=>this._onMapTap(()=>this._point=z.detail.point)}
              @tap-undo=${()=>this._undoMapTap()}
            ></frhome-dreame-card-map>
          </div>
          ${v?u`<div class="map-foot">
                ${f!==p?f:g?u`<div class="map-hint">${g}</div>`:p}
                ${h}
              </div>`:p}
        </div>
        ${e.kind==="image"?u`<div class="map-note">${this.t("map.static_hint")}</div>`:p}`}let o=!!this.eid("camera.map_data")||!!this.eid("camera.map"),s=this._loader.loading||!!this._imageLoading,r=o?u`<div class="map-wrap"><div class="map-placeholder">
          <ha-icon icon=${s?"mdi:map-clock-outline":"mdi:map-marker-off-outline"}></ha-icon>
          <span>${this.t(s?"map.loading":"map.unavailable")}</span>
          ${!s&&!this.eid("camera.map_data")?u`<span>${this.t("map.static_hint")}</span>`:p}
        </div></div>`:p;return u`${r}${this._roomChips("chips rooms")}`}_cleaningOrder(){let e=this.rooms.filter(s=>!s.hidden),t=this.cleaningOrder;if(t.length){let s=new Map(t.map((r,c)=>[r,c]));return[...e].sort((r,c)=>(s.get(r.id)??99)-(s.get(c.id)??99))}let o=s=>Number(this.value(this.roomEntity(s.id,"select.order")??""));return e.every(s=>Number.isFinite(o(s)))?[...e].sort((s,r)=>o(s)-o(r)):e}_orderStrip(){let e=this._cleaningOrder();if(e.length<2)return p;let t=this.vacuum,o=!!t&&P.has(t.state),s=o?Number(t.attributes.current_segment):NaN,r=new Set(o&&Array.isArray(t.attributes.completed_segments)?t.attributes.completed_segments.map(Number):[]),c=this.t("group.order");return u`<div class="map-rooms" role="group" aria-label=${c} @wheel=${_e} @scroll=${ye}
      @pointerdown=${xe} @pointermove=${we} @pointerup=${K} @pointercancel=${K}>
      <span class="strip-label" title=${c}><ha-icon icon="mdi:sort-numeric-ascending"></ha-icon><span>${c}</span></span>
      ${e.map((a,l)=>{let d=r.has(a.id);return u`<button
          class="chip ${d?"done":""}"
          aria-current=${a.id===s?"true":p}
          title=${`${l+1}. ${a.name}`}
          @click=${()=>this._openRoom(a.id)}
        >
          <span class="order ${d?"check":""}">${d?u`<ha-icon icon="mdi:check"></ha-icon>`:l+1}</span><span>${a.name}</span>
        </button>`})}
    </div>`}_onSheetSwitched(){if(this._sheet===this._shownSheet||(this._shownSheet=this._sheet,!this._sheet))return;let e=this.renderRoot.querySelector(".dialog-content");e&&(e.scrollTop=0);let t=this.renderRoot.querySelector(".dialog-tabs"),o=t?.querySelector('[aria-selected="true"]');if(t&&o){let s=o.offsetLeft-(t.clientWidth-o.offsetWidth)/2;t.scrollTo({left:Math.max(0,s),behavior:"auto"})}}_scrollStripToCurrent(){let e=this.renderRoot.querySelector('.map-rooms .chip[aria-current="true"]'),t=e?.title;if(!e||t===this._stripRoom){e||(this._stripRoom=void 0);return}this._stripRoom=t;let o=e.parentElement,s=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;o.scrollTo({left:e.offsetLeft-(o.clientWidth-e.offsetWidth)/2,behavior:s?"auto":"smooth"})}_openRoom(e){this.expanded.add(`room-${e}`),this._openSheet("rooms")}_mapExtras(){let e=this.mapCamera;if(!this._extrasCache||this._extrasCache.key!==e){let t=e?.attributes;this._extrasCache={key:e,furniture:Ui(t),carpets:Ki(t),obstacles:Wi(t),features:Bi(t)}}return this._extrasCache}_obstaclePanel(){let e=this._mapExtras().obstacles.find(o=>o.id===this._obstaclePop.key),t=e?u`${e.picture?u`<img class="obstacle-photo" src=${e.picture} alt=${e.type??""} />`:u`<div class="obstacle-photo none"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
          <div class="obstacle-info">
            <strong>${e.type??this.t("obstacle.unknown")}</strong>
            <span class="muted">${[e.room,e.possibility!==void 0?this.t("obstacle.confidence",{n:e.possibility}):""].filter(Boolean).join(" \xB7 ")}</span>
            ${e.ignored?u`<span class="muted">${this.t("obstacle.ignored")}</span>`:p}
            ${this.canIgnoreObstacle?u`<button class="text-button obstacle-action" @click=${()=>{this.setObstacleIgnore(e.x,e.y,!e.ignored),this._obstaclePop.close()}}>
                  <ha-icon icon=${e.ignored?"mdi:eye-outline":"mdi:eye-off-outline"}></ha-icon>
                  <span>${this.t(e.ignored?"obstacle.unignore":"obstacle.ignore")}</span>
                </button>`:p}
          </div>`:p;return this._obstaclePop.render(t,"dialog",e?.type??this.t("obstacle.unknown"))}_roomChips(e){let t=this.rooms.filter(d=>!d.hidden);if(this.mode!=="rooms"||!t.length)return p;let o=this.vacuum,s=!!o&&P.has(o.state),r=this._selected.length>0,c=s?Number(o.attributes.current_segment):NaN,a=new Set(this._completedSegments()),l=this._remainingSegments();return u`<div class=${e} role="group" aria-label=${this.t("mode.rooms")} @wheel=${_e} @scroll=${ye}
      @pointerdown=${xe} @pointermove=${we} @pointerup=${K} @pointercancel=${K}>
      ${t.map(d=>{if(r||!s){let h=this._selected.indexOf(d.id);return u`<button class="chip" aria-pressed=${h>=0?"true":"false"} style="--chip-color:${U(d.id)}" @click=${()=>this._toggleRoom(d.id)}>
            ${h>=0?u`<span class="order">${h+1}</span>`:u`<ha-icon icon=${d.icon||"mdi:home-outline"}></ha-icon>`}<span>${d.name}</span>
          </button>`}let m=d.id===c,g=a.has(d.id),f=l.indexOf(d.id);return u`<button
          class="chip ${g?"done":""} ${f>=0&&!m?"queued":""}"
          aria-current=${m?"true":p}
          style="--chip-color:${U(d.id)}"
          @click=${()=>this._toggleRoom(d.id)}
        >
          ${g?u`<span class="order check"><ha-icon icon="mdi:check"></ha-icon></span>`:f>=0?u`<span class="order">${f+1}</span>`:u`<ha-icon icon=${d.icon||"mdi:home-outline"}></ha-icon>`}
          <span>${d.name}</span>
        </button>`})}
    </div>`}_floorChip(){let e=this.eid("select.selected_map"),t=this.st(e),o=t?.attributes.options??[];if(!e||!Z(t)||o.length<2)return p;let s=this.label(e),r=this.value(e)??t.state,c=`${s}: ${this.fmt(t,r)}`,a=u`<ha-icon icon="mdi:layers-outline"></ha-icon><span class="chip-value">${this.fmt(t,r)}</span>`,l=this.vacuum;if(l&&P.has(l.state))return u`<span class="chip floor" title=${c}>${a}</span>`;if(!q)return u`<label class="chip floor" title=${c}>${a}<ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>
        <select aria-label=${s} .value=${r} @change=${m=>this.setOption(e,m.target.value)}>
          ${o.map(m=>u`<option value=${m} ?selected=${m===r}>${this.fmt(t,m)}</option>`)}
        </select>
      </label>`;let d=this.menuFor===e;return u`<button class="chip floor" aria-haspopup="listbox" aria-expanded=${d?"true":"false"} aria-label=${c} title=${c}
      @click=${m=>this.openMenu(e,m.currentTarget,m.detail===0)}>
      ${a}<ha-icon class="chevron" icon=${d?"mdi:menu-up":"mdi:menu-down"}></ha-icon>
    </button>`}_scheduleChip(){if(!this.scheduleEntity)return p;let e=ei(this.schedules),t=["schedule.day_1","schedule.day_2","schedule.day_3","schedule.day_4","schedule.day_5","schedule.day_6","schedule.day_7"],o=e?`${e.isToday?this.t("schedule.today_short"):e.isTomorrow?this.t("schedule.tomorrow_short"):this.t(t[e.day-1])} ${e.time}`:this.t("sheet.schedule");return u`<button class="chip ${e?"active":""}" aria-label=${this.t("sheet.schedule")} title=${this.t("sheet.schedule")}
      @click=${()=>this._openSheet("schedule")}>
      <ha-icon icon=${e?"mdi:calendar-clock":"mdi:calendar-clock-outline"}></ha-icon><span>${o}</span>
    </button>`}_hasSelection(){switch(this.mode){case"rooms":return this._selected.length>0;case"zone":return this._zones.length>0;case"spot":case"goto":return!!this._point;default:return!1}}_mapHead(){let e=this.vacuum,t=!!e&&P.has(e.state),o=this._hasSelection(),s=this._floorChip(),r=this._scheduleChip(),c=t&&e.state==="cleaning"?Number(e.attributes.current_segment):NaN,l=!o&&Number.isFinite(c)&&this._remainingSegments().some(d=>d!==c)?this.rooms.find(d=>d.id===c)?.name:void 0;return s===p&&r===p&&!l?p:u`<div class="map-head">
      <div class="map-head-start">${s}</div>
      <div class="map-head-end">
        ${l?u`<button class="chip" aria-label=${this.t("action.skip_room",{name:l})} title=${this.t("action.skip_room",{name:l})}
              @click=${()=>this._skipCurrentRoom()}>
              <ha-icon icon="mdi:skip-next"></ha-icon>
              <span class="lbl-full">${this.t("action.skip_room",{name:l})}</span>
              <span class="lbl-short">${this.t("action.skip_short")}</span>
            </button>`:p}
        ${r}
      </div>
    </div>`}_selectionTools(e){if(!this._hasSelection())return p;let t=this.mode,o=t==="rooms"||t==="zone"||t==="spot",s=`${this.t("action.passes")} \xD7${this._repeats}`,r=o&&this._canStainClean();return u`<div class=${e}>
      ${o?u`<button class="chip" aria-label=${s} title=${s} @click=${()=>{this._repeats=this._repeats%3+1,this.requestUpdate()}}>
            <ha-icon icon="mdi:repeat"></ha-icon><span>×${this._repeats}</span>
          </button>`:p}
      ${r?u`<button class="chip" aria-pressed=${this._stainCleaning?"true":"false"} aria-label=${this.t("action.stain_cleaning")} title=${this.t("action.stain_cleaning")}
            @click=${()=>{this._stainCleaning=!this._stainCleaning,this.requestUpdate()}}>
            <ha-icon icon="mdi:water-check-outline"></ha-icon>
            <span class="lbl-full">${this.t("action.stain_cleaning")}</span>
            <span class="lbl-short">${this.t("action.stain_short")}</span>
          </button>`:p}
      <button class="chip clear-chip" aria-label=${this.t("action.clear")} title=${this.t("action.clear")} @click=${()=>this._clearSelection()}>
        <ha-icon icon="mdi:close-circle-outline"></ha-icon>
        <span class="lbl-full">${this.t("action.clear")}</span>
        <span class="lbl-short">${this.t("action.clear_short")}</span>
      </button>
    </div>`}_shortcutsBar(){let e=Object.values(this.vacuum?.attributes.shortcuts??{});return e.length?u`<div class="shortcuts-strip" role="group" aria-label=${this.t("group.shortcuts")} @wheel=${_e} @scroll=${ye}
      @pointerdown=${xe} @pointermove=${we} @pointerup=${K} @pointercancel=${K}>
      ${e.map(t=>u`<button class="chip ${t.running?"active":""}" @click=${()=>this.startShortcut(t.id)}>
        <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${t.name}</span>
      </button>`)}
    </div>`:p}_modesBar(){let e=this._modes();if(e.length<2)return p;let t=this.mode,o=s=>s==="all"?"mode.all_short":s==="goto"?"mode.goto_short":`mode.${s}`;return u`<div class="segmented" role="radiogroup">
        ${e.map(s=>u`<button class="option" role="radio" aria-checked=${t===s?"true":"false"} aria-label=${this.t(`mode.${s}`)} title=${this.t(`mode.${s}`)} @click=${()=>this._setMode(s)}>
          <ha-icon icon=${us[s]}></ha-icon>
          <span class="lbl-full">${this.t(`mode.${s}`)}</span>
          <span class="lbl-short">${this.t(o(s))}</span>
        </button>`)}
      </div>
      ${this._model()?p:this._selectionTools("chips tools")}`}_quick(){let e=this.vacuum,t=!!e&&P.has(e.state),r=(y(this.st(this.eid("number.wetness_level")))?lt.filter(a=>a!=="select.mop_pad_humidity"):lt).map(a=>this.eid(a)).filter(a=>!!a&&Z(this.st(a))),c=this.value(this.eid("switch.customized_cleaning")??"")==="on";if(t&&r.length===0&&e){let a=e.attributes,l=!!(a.cleangenius_cleaning||typeof a.cleangenius=="string"&&a.cleangenius&&a.cleangenius.toLowerCase()!=="off"),d=l?this._attrModeLabel(a.cleangenius):"",m=this._attrModeLabel(l&&a.cleangenius_mode||a.cleaning_mode),g=l?`CleanGenius${d?` \xB7 ${d}`:""}`:m,f=[];if(l&&m&&f.push(m),a.suction_level&&String(a.cleaning_mode).toLowerCase()!=="mopping"){let b=this._attrModeLabel(a.suction_level);b&&f.push(b)}let h=Number(a.wetness_level);if(Number.isFinite(h)&&h>=1&&h<=32&&String(a.cleaning_mode).toLowerCase()!=="sweeping"&&f.push(`${this.t(Fe(h))} ${h}`),a.cleaning_route){let b=this._attrModeLabel(a.cleaning_route);b&&f.push(b)}return!g&&!f.length?p:u`<button class="quick-summary ${l?"accent":""}" title=${this.t("status.locked_while_running")} @click=${()=>this._openSheet("cleaning")}>
        <span class="quick-summary-ico"><ha-icon icon=${l?"mdi:auto-fix":"mdi:tune-variant"}></ha-icon></span>
        <span class="quick-summary-text">
          <span class="quick-summary-title">${g}</span>
          ${f.length?u`<span class="quick-summary-sub">${f.join(" \xB7 ")}</span>`:p}
        </span>
        <span class="quick-summary-end">
          <ha-icon class="quick-lock" icon="mdi:lock-outline"></ha-icon>
          <ha-icon class="quick-chev" icon="mdi:chevron-right"></ha-icon>
        </span>
      </button>`}return!r.length&&!c?p:u`<div class="quick">
      ${r.map(a=>{let l=this.st(a),d=this.label(a),m=a.startsWith("number.")?Bt(this,l,d):Kt(this,l,d);return u`<div class="quick-item"><span class="quick-label">${d}</span>${m}</div>`})}
      ${c?u`<button class="chip quick-note" @click=${()=>this._openSheet("rooms")}>
            <ha-icon icon="mdi:tune-vertical"></ha-icon><span>${this.t("rooms.customize")}</span>
          </button>`:p}
    </div>`}_actions(){let e=this.vacuum,t=this._primary(),o=this._liveRunAction(),s=this.res.vacuum,r=y(e),c=r&&P.has(e.state),a=r&&e.state!=="docked"&&e.state!=="returning";return u`<div class="actions-wrap">
      ${o?u`<div class="live-apply-row">
            <button class="button live-apply" @click=${()=>o.run()}>
              <ha-icon icon=${o.icon}></ha-icon><span>${o.label}</span>
            </button>
            <button class="button icon live-cancel" aria-label=${this.t("common.cancel")} title=${this.t("common.cancel")} @click=${()=>this._clearSelection()}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>`:p}
      <div class="actions">
        <button class="button primary" ?disabled=${!t.run} @click=${()=>t.run?.()}>
          <ha-icon icon=${t.icon}></ha-icon><span>${t.label}</span>
        </button>
        ${c?u`<button class="button icon" aria-label=${this.t("action.stop")} title=${this.t("action.stop")} @click=${()=>this._call("vacuum","stop",{entity_id:s})}>
              <ha-icon icon="mdi:stop"></ha-icon>
            </button>`:p}
        <button class="button icon" ?disabled=${!a} aria-label=${this.t("action.dock")} title=${this.t("action.dock")} @click=${()=>this._call("vacuum","return_to_base",{entity_id:s})}>
          <ha-icon icon="mdi:home-import-outline"></ha-icon>
        </button>
        <button class="button icon wide-only" ?disabled=${!r} aria-label=${this.t("action.locate")} title=${this.t("action.locate")} @click=${()=>this.locate()}>
          <ha-icon icon="mdi:bell-ring-outline"></ha-icon>
        </button>
        ${this.canRemote?u`<button class="button icon wide-only" ?disabled=${!r} aria-label=${this.t("sheet.remote")} title=${this.t("sheet.remote")} @click=${()=>this.openRemote()}>
              <ha-icon icon="mdi:gamepad-round-outline"></ha-icon>
            </button>`:p}
      </div>
    </div>`}_menu(){let e=ae.some(s=>{let r=this.st(this.eid(`sensor.${s.key}_left`));return y(r)&&Number(r.state)<=10}),t=Dn.some(s=>{let r=this.st(this.eid(s));return y(r)&&!On.has(r.state)}),o={maintenance:e||this.st(this.eid("binary_sensor.maintenance"))?.state==="on",station:t};return u`<div class="menu">
      ${Ve.map(s=>u`<button class="menu-item" @click=${()=>this._openSheet(s.name)}>
        ${o[s.name]?u`<span class="dot"></span>`:p}
        <ha-icon icon=${s.icon}></ha-icon><span>${this.t(`sheet.${s.name}`)}</span>
      </button>`)}
    </div>`}_openSheet(e){this._options.close(),this._obstaclePop.close(),e!=="remote"&&this._remoteHalt(!0),this._sheet=e,this.confirming=void 0,e==="schedule"&&(this.scheduleDraft=void 0,this._syncSchedules(!0)),this.requestUpdate()}_closeSheet(){this._options.close(),this._remoteHalt(!0),this._sheet=void 0,this.scheduleDraft=void 0,this.confirming=void 0,this.requestUpdate()}updated(){this._measureScreen(),this._scrollStripToCurrent(),this._onSheetSwitched(),this.renderRoot.querySelectorAll(".map-rooms, .shortcuts-strip").forEach(ve);let e=this.renderRoot.querySelector("dialog");e&&(this._sheet&&!e.open?e.showModal():!this._sheet&&e.open&&e.close()),e?.open?an(this):Wt(this)}_selectMenu(){let e=this.menuFor,t=this.st(e),o=e?this.value(e):void 0,s=t?.attributes.options??[],r=t&&e?s.map(c=>u`<button
          class="menu-option"
          role="option"
          aria-selected=${c===o?"true":"false"}
          @click=${()=>{c!==o&&this.setOption(e,c),this._options.close()}}
        >
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(t,c)}</span>
        </button>`):p;return this._options.render(r,"listbox",e?this.label(e):"")}_dialog(){let e=this._sheet,t=(()=>{switch(e){case"cleaning":return _n(this);case"rooms":return vn(this);case"station":return yn(this);case"maintenance":return xn(this);case"settings":return wn(this);case"history":return $n(this);case"schedule":return Pn(this);case"remote":return kn(this);default:return p}})(),o=this.scheduleEntity?[...Ve.slice(0,2),{name:"schedule",icon:"mdi:calendar-clock-outline"},...Ve.slice(2)]:Ve;return u`<dialog
      class=${e&&e!=="remote"?"tabbed":""}
      aria-labelledby="sheet-title"
      @close=${()=>this._sheet&&this._closeSheet()}
      @click=${s=>s.target===s.currentTarget&&Date.now()-this._options.closedAt>300&&this._closeSheet()}
    >
      ${e?u`<div class="dialog-header">
              <h2 class="dialog-title" id="sheet-title">${this.t(`sheet.${e}`)}</h2>
              <button class="icon-button" aria-label=${this.t("sheet.close")} @click=${()=>this._closeSheet()}><ha-icon icon="mdi:close"></ha-icon></button>
            </div>
            ${e==="remote"?p:u`<div class="dialog-tabs" role="tablist">
                  ${o.map(s=>u`<button class="chip" role="tab" aria-selected=${s.name===e?"true":"false"} @click=${()=>this._openSheet(s.name)}>
                    <ha-icon icon=${s.icon}></ha-icon><span>${this.t(`sheet.${s.name}`)}</span>
                  </button>`)}
                </div>`}
            <div class="dialog-content">${t}</div>
            ${this._selectMenu()}`:p}
    </dialog>`}};ke.styles=[Ai,Ze],ke.properties={layout:{reflect:!0}};var gs=["header","alerts","status","map","modes","shortcuts","quick","actions","menu"],Ln={simplify_map:!0,show_path:!0,show_restrictions:!0,show_room_labels:!0,show_furniture:!0,show_obstacles:!0,rotate:0,map_height:0};async function fs(){if(customElements.get("ha-form"))return;await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}function bs(i){let n=B.map(e=>({value:e,label:N(i,`mode.${e}`)}));return[{name:"device_id",required:!0,selector:{device:{filter:{integration:M}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"color",selector:{ui_color:{include_none:!1,include_state:!1}}},{name:"modes",selector:{select:{multiple:!0,mode:"list",options:n}}},{name:"default_mode",selector:{select:{mode:"dropdown",options:n}}},{type:"expandable",name:"",flatten:!0,title:N(i,"editor.map_options"),icon:"mdi:map-outline",schema:[{name:"simplify_map",selector:{boolean:{}}},{name:"show_room_labels",selector:{boolean:{}}},{name:"show_path",selector:{boolean:{}}},{name:"show_restrictions",selector:{boolean:{}}},{name:"show_furniture",selector:{boolean:{}}},{name:"show_obstacles",selector:{boolean:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:["0","90","180","270"].map(e=>({value:e,label:`${e}\xB0`}))}}},{name:"map_height",selector:{number:{min:0,max:1200,step:10,mode:"box",unit_of_measurement:"px"}}}]},{type:"expandable",name:"",flatten:!0,title:N(i,"sheet.schedule"),icon:"mdi:calendar-clock-outline",schema:[{name:"schedule_entity",selector:{entity:{domain:"todo"}}},{name:"alarm_entity",selector:{entity:{domain:"alarm_control_panel"}}},{name:"alarm_motion_bypass_entity",selector:{entity:{domain:"input_boolean"}}}]},{name:"hide",selector:{select:{multiple:!0,mode:"list",options:gs.map(e=>({value:e,label:N(i,`editor.section.${e}`)}))}}}]}var mt=class extends HTMLElement{setConfig(n){this._config=n,this._render()}set hass(n){this._hass=n,this._render()}connectedCallback(){fs().then(()=>customElements.whenDefined("ha-form")).then(()=>this._render())}_render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",e=>this._changed(e.detail.value)),this.appendChild(this._form));let n=this._hass;this._form.hass=n,this._form.data={...Ln,modes:B,...this._config,device_id:this._config.device_id??Ht(n,this._config),rotate:String(this._config.rotate??0)},this._form.schema=bs(n),this._form.computeLabel=e=>N(n,`editor.${e.name}`)}_changed(n){let e={...n};e.device_id&&delete e.entity,e.rotate!==void 0&&(e.rotate=Number(e.rotate)||0),e.map_height!==void 0&&(e.map_height=Number(e.map_height)||0),Array.isArray(e.modes)&&B.every(t=>e.modes.includes(t))&&e.modes.length===B.length&&delete e.modes;for(let[t,o]of Object.entries(Ln))e[t]===o&&delete e[t];for(let t of Object.keys(e)){let o=e[t];(o===""||o===void 0||o===null||Array.isArray(o)&&!o.length)&&delete e[t]}this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};var ft="frhome-dreame-card-rooms-feature",bt="frhome-dreame-card-setting-feature",_t="frhome-dreame-card-station-feature",oi="frhome-dreame-card-setting-feature-editor",si="frhome-dreame-card-station-feature-editor",_s=["cleaning_mode","suction_level","cleangenius","cleangenius_mode","cleaning_route","wetness_level","water_volume","mop_pad_humidity","mop_pressure","mop_extend_frequency","water_temperature","washing_mode","drying_time","auto_empty_mode","self_clean_frequency","auto_recleaning","auto_rewashing","carpet_cleaning","selected_map"],ri=F`
  :host {
    display: flex;
    align-items: center;
    gap: 8px;
    height: var(--feature-height, 42px);
    --accent: var(--feature-color, var(--primary-color, #0A84FF));
    --radius: var(--feature-border-radius, 14px);
    font-family: var(--primary-font-family, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", Roboto, sans-serif);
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
    -webkit-tap-highlight-color: transparent;
    transition: transform 100ms ease, background 150ms ease;
  }
  button:active:not(:disabled) {
    transform: scale(0.97);
  }
  button:disabled {
    cursor: not-allowed;
    color: var(--disabled-text-color, rgba(235, 235, 245, 0.30));
  }
  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  .tinted {
    position: relative;
    overflow: hidden;
    background: var(--maison-fill, rgba(118, 118, 128, 0.20));
  }
  @media (hover: hover) and (pointer: fine) {
    .tinted:hover:not(:disabled) {
      background: color-mix(in srgb, var(--primary-text-color, #fff) 8%, var(--maison-fill, rgba(118, 118, 128, 0.20)));
    }
  }
  .tinted > * {
    position: relative;
  }
`,Y=class extends O{constructor(){super(...arguments);this._resKey=[]}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config=e}get entityId(){return this.context?.entity_id??this.stateObj?.entity_id}get res(){let e=this.hass,t=[e.entities,e.devices,this.entityId];return(!this._res||t.some((o,s)=>o!==this._resKey[s]))&&(this._res=ue(e,{type:"custom:frhome-dreame-card",entity:this.entityId}),this._resKey=t),this._res}st(e){return e?this.hass?.states[e]:void 0}eid(e){return this.res.global.get(e)}fmt(e,t){try{return this.hass?.formatEntityState?.(e,t)??t??e.state}catch{return t??e.state}}async call(e,t,o){try{await this.hass?.callService(e,t,o)}catch(s){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:N(this.hass,"error.service",{msg:s?.message??String(s)})},bubbles:!0,composed:!0}))}}shouldUpdate(e){if(!this.hass||!this.entityId)return!1;if(e.size!==1||!e.has("hass"))return!0;let t=e.get("hass");if(!t||Ge(t,this.hass))return!0;let o=this.res;return[o.vacuum,...o.all].some(s=>!!s&&t.states[s]!==this.hass.states[s])}};Y.properties={hass:{attribute:!1},context:{attribute:!1},stateObj:{attribute:!1},_config:{state:!0}};var Se=class extends Y{constructor(){super(),this._selected=[]}static getStubConfig(){return{type:`custom:${ft}`}}willUpdate(){let n=this.hass&&this.entityId?Ye(this.st(this.res.vacuum)):void 0;n!==void 0&&(this._floor!==void 0&&n!==this._floor&&(this._selected=[]),this._floor=n)}updated(){ve(this.renderRoot.querySelector(".rooms"))}toggle(n){this._selected=this._selected.includes(n)?this._selected.filter(e=>e!==n):[...this._selected,n]}clean(){!this._selected.length||!this.res.vacuum||(this.call(M,"vacuum_clean_segment",{entity_id:this.res.vacuum,segments:this._selected}),this._selected=[])}render(){let n=me(this.hass,this.res).filter(o=>!o.hidden);if(!n.length)return p;let e=this._selected.length,t=e===1?N(this.hass,"action.clean_room"):e?N(this.hass,"action.clean_rooms",{n:e}):N(this.hass,"hint.rooms");return u`
      <div class="rooms" role="group" aria-label=${N(this.hass,"mode.rooms")} @wheel=${_e} @scroll=${ye}
        @pointerdown=${xe} @pointermove=${we} @pointerup=${K} @pointercancel=${K}>
        ${n.map(o=>{let s=this._selected.indexOf(o.id);return u`<button class="room tinted ${s>=0?"on":""}" aria-pressed=${s>=0?"true":"false"} @click=${()=>this.toggle(o.id)}>
            ${s>=0?u`<span class="order">${s+1}</span>`:u`<ha-icon icon=${o.icon||"mdi:home-outline"}></ha-icon>`}<span>${o.name}</span>
          </button>`})}
      </div>
      <button class="play" ?disabled=${!e} aria-label=${t} title=${t} @click=${()=>this.clean()}><ha-icon icon="mdi:play"></ha-icon></button>
    `}};Se.properties={...Y.properties,_selected:{state:!0}},Se.styles=[ri,F`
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
        background: var(--accent);
        color: #fff;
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
    `];var ze=class extends Y{constructor(){super(...arguments);this._menu=new oe(this,"select-menu")}static getStubConfig(){return{type:`custom:${bt}`,setting:"cleaning_mode"}}static getConfigElement(){return document.createElement(oi)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._draftTimer)}get entity(){let e=this._config?.setting||"cleaning_mode";return this.st(this.eid(`select.${e}`))??this.st(this.eid(`number.${e}`))}setNumber(e,t){this._draft=t,window.clearTimeout(this._draftTimer),this._draftTimer=window.setTimeout(()=>{this._draft=void 0,this.call("number","set_value",{entity_id:e.entity_id,value:t})},500)}render(){let e=this.entity;if(!Z(e))return p;let t=pe(e,this.res.deviceName);if(e.entity_id.startsWith("number.")){let a=Number.isFinite(Number(e.attributes.min))?Number(e.attributes.min):0,l=Number.isFinite(Number(e.attributes.max))?Number(e.attributes.max):100,d=Number.isFinite(Number(e.attributes.step))&&Number(e.attributes.step)>0?Number(e.attributes.step):1,m=this._draft??Number(e.state),g=Number.isFinite(m)?Math.min(l,Math.max(a,m)):a,f=e.attributes.unit_of_measurement?` ${e.attributes.unit_of_measurement}`:"";return u`<div class="select tinted number-row">
        <ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon>
        <span class="name">${t}</span>
        <input class="tile-slider" type="range" min=${a} max=${l} step=${d} .value=${String(g)} aria-label=${t}
          @input=${h=>this.setNumber(e,Number(h.target.value))} />
        <span class="value">${g}${f}</span>
      </div>`}let o=e.attributes.options??[],s=this._config?.setting==="selected_map"&&P.has(this.st(this.res.vacuum)?.state??""),r=a=>{a!==e.state&&this.call("select","select_option",{entity_id:e.entity_id,option:a}),this._menu.close()},c=u`<ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon><span class="name">${t}</span><span class="value">${this.fmt(e)}</span><ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>`;return q?u`
      <button class="select tinted" ?disabled=${s} aria-haspopup="listbox" aria-expanded=${this._menu.key?"true":"false"} aria-label=${`${t}: ${this.fmt(e)}`}
        @click=${a=>this._menu.open(e.entity_id,a.currentTarget,a.detail===0)}>${c}</button>
      ${this._menu.render(o.map(a=>u`<button class="menu-option" role="option" aria-selected=${a===e.state?"true":"false"} @click=${()=>r(a)}>
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(e,a)}</span>
        </button>`),"listbox",t)}
    `:u`<label class="select tinted">${c}<select aria-label=${t} ?disabled=${s} .value=${e.state} @change=${a=>r(a.target.value)}>
        ${o.map(a=>u`<option value=${a} ?selected=${a===e.state}>${this.fmt(e,a)}</option>`)}
      </select></label>`}};ze.properties={...Y.properties,_draft:{state:!0}},ze.styles=[ri,Ze,F`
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
    `];var Ae=class extends Y{static getStubConfig(){return{type:`custom:${_t}`}}static getConfigElement(){return document.createElement(si)}get buttons(){let e=(this._config?.actions?.length?this._config.actions.map(t=>`button.${t}`):$e).map(t=>this.st(this.eid(t))).filter(t=>!!t&&t.state!=="unavailable");return this._config?.actions?.length?e:e.slice(0,4)}press(n){this.call("button","press",{entity_id:n.entity_id}),this._pressed=n.entity_id,window.clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._pressed=void 0,1500)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer)}render(){let n=this.buttons;return!n.length||!y(this.st(this.res.vacuum))?p:u`${n.map(e=>{let t=pe(e,this.res.deviceName);return u`<button class="action tinted ${this._pressed===e.entity_id?"pressed":""}" aria-label=${t} title=${t} @click=${()=>this.press(e)}>
        <ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon>
      </button>`})}`}};Ae.properties={...Y.properties,_pressed:{state:!0}},Ae.styles=[ri,F`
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
        background: var(--accent);
        color: #fff;
      }
    `];var ht=class extends HTMLElement{setConfig(n){this._config=n,this.render()}set hass(n){this._hass=n,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}render(){!this._hass||!this._config||!customElements.get("ha-form")||(this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",n=>{let e={...this._config,...n.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}),this.appendChild(this._form)),this._form.hass=this._hass,this._form.data={setting:"cleaning_mode",...this._config},this._form.schema=[{name:"setting",required:!0,selector:{select:{mode:"dropdown",options:_s.map(n=>({value:n,label:de(n)}))}}}],this._form.computeLabel=()=>N(this._hass,"editor.setting"))}},gt=class extends HTMLElement{constructor(){super(...arguments);this._optionsKey=[]}setConfig(e){this._config=e,this.render()}set hass(e){this._hass=e,this.render()}set context(e){this._context=e,this.render()}set stateObj(e){this._stateObj=e,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}get entityId(){return this._context?.entity_id??this._stateObj?.entity_id}get stationOptions(){let e=this._hass,t=[e.entities,e.devices,e.language,this.entityId];if(!this._options||t.some((o,s)=>o!==this._optionsKey[s])){let o=ue(e,{type:"custom:frhome-dreame-card",entity:this.entityId}),s=[];for(let r of $e){let c=e.states[o.global.get(r)??""];c&&s.push({value:r.slice(7),label:pe(c,o.deviceName)})}this._options=s.length?s:$e.map(r=>({value:r.slice(7),label:de(r.slice(7))})),this._optionsKey=t}return this._options}render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",o=>this.changed(o.detail.value?.actions)),this.appendChild(this._form));let e=this._config.actions??[],t=[...this.stationOptions];for(let o of e)t.some(s=>s.value===o)||t.push({value:o,label:de(o)});this._form.hass=this._hass,this._form.data={actions:e},this._form.schema=[{name:"actions",selector:{select:{multiple:!0,mode:"list",options:t}}}],this._form.computeLabel=()=>N(this._hass,"editor.station_actions"),this._form.computeHelper=()=>N(this._hass,"editor.station_actions_helper")}changed(e){let t={...this._config},o=Array.isArray(e)?e.map(String):[];if(o.length){let s=[...this.stationOptions.map(r=>r.value),...this._config?.actions??[]];t.actions=o.sort((r,c)=>s.indexOf(r)-s.indexOf(c))}else delete t.actions;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}};function qn(i,n){let e=typeof i?.entity_id=="string"?i.entity_id:n?.entity_id;if(typeof e!="string"||!e.startsWith("vacuum."))return!1;let t=i?.entities?.[e]?.platform;return t===void 0||t===M}var vs="frhome-dreame-card-map";function Vn(){let i=window.customElements,n=[[vs,fe],[ni,mt],[ft,Se],[bt,ze],[oi,ht],[_t,Ae],[si,gt],[pt,ke]];for(let[e,t]of n)i.get(e)||i.define(e,t)}window.customElements.get("home-assistant")||window.customElements.get("hc-main")?Vn():Promise.race([window.customElements.whenDefined("home-assistant"),window.customElements.whenDefined("hc-main"),new Promise(i=>setTimeout(i,3e4))]).then(Vn);var J=window;J.customCards=J.customCards||[];J.customCards.some(i=>i.type===pt)||J.customCards.push({type:pt,name:"FRHOME Dreame Card",description:"FRHOME fork (L40 Ultra AE / Gen5): interactive vector map, cleaning, station, obstacles and maintenance.",preview:!0,documentationURL:"https://github.com/FRHOME/dreame-vacuum-card"});J.customCardFeatures=J.customCardFeatures||[];for(let i of[{type:ft,name:"FRHOME Dreame Card rooms",configurable:!1},{type:bt,name:"FRHOME Dreame Card setting",configurable:!0},{type:_t,name:"FRHOME Dreame Card station",configurable:!0}])J.customCardFeatures.some(n=>n.type===i.type)||J.customCardFeatures.push({...i,supported:qn});console.info(`%c FRHOME-DREAME-CARD %c ${ut} `,"color: #fff; background: #0A84FF; font-weight: 600; border-radius: 4px 0 0 4px","color: #0A84FF; font-weight: 600");
