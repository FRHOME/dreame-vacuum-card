var Ve=globalThis,je=Ve.ShadowRoot&&(Ve.ShadyCSS===void 0||Ve.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,bt=Symbol(),si=new WeakMap,Ee=class{constructor(o,e,i){if(this._$cssResult$=!0,i!==bt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=o,this.t=e}get styleSheet(){let o=this.o,e=this.t;if(je&&o===void 0){let i=e!==void 0&&e.length===1;i&&(o=si.get(e)),o===void 0&&((this.o=o=new CSSStyleSheet).replaceSync(this.cssText),i&&si.set(e,o))}return o}toString(){return this.cssText}},ri=t=>new Ee(typeof t=="string"?t:t+"",void 0,bt),P=(t,...o)=>{let e=t.length===1?t[0]:o.reduce((i,n,s)=>i+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+t[s+1],t[0]);return new Ee(e,t,bt)},ai=(t,o)=>{if(je)t.adoptedStyleSheets=o.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of o){let i=document.createElement("style"),n=Ve.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=e.cssText,t.appendChild(i)}},_t=je?t=>t:t=>t instanceof CSSStyleSheet?(o=>{let e="";for(let i of o.cssRules)e+=i.cssText;return ri(e)})(t):t;var{is:Ko,defineProperty:Bo,getOwnPropertyDescriptor:Wo,getOwnPropertyNames:Zo,getOwnPropertySymbols:Yo,getPrototypeOf:Go}=Object,Ue=globalThis,ci=Ue.trustedTypes,Xo=ci?ci.emptyScript:"",Jo=Ue.reactiveElementPolyfillSupport,Me=(t,o)=>t,vt={toAttribute(t,o){switch(o){case Boolean:t=t?Xo:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,o){let e=t;switch(o){case Boolean:e=t!==null;break;case Number:e=t===null?null:Number(t);break;case Object:case Array:try{e=JSON.parse(t)}catch{e=null}}return e}},di=(t,o)=>!Ko(t,o),li={attribute:!0,type:String,converter:vt,reflect:!1,useDefault:!1,hasChanged:di};Symbol.metadata??=Symbol("metadata"),Ue.litPropertyMetadata??=new WeakMap;var j=class extends HTMLElement{static addInitializer(o){this._$Ei(),(this.l??=[]).push(o)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(o,e=li){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(o)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(o,e),!e.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(o,i,e);n!==void 0&&Bo(this.prototype,o,n)}}static getPropertyDescriptor(o,e,i){let{get:n,set:s}=Wo(this.prototype,o)??{get(){return this[e]},set(r){this[e]=r}};return{get:n,set(r){let c=n?.call(this);s?.call(this,r),this.requestUpdate(o,c,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(o){return this.elementProperties.get(o)??li}static _$Ei(){if(this.hasOwnProperty(Me("elementProperties")))return;let o=Go(this);o.finalize(),o.l!==void 0&&(this.l=[...o.l]),this.elementProperties=new Map(o.elementProperties)}static finalize(){if(this.hasOwnProperty(Me("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Me("properties"))){let e=this.properties,i=[...Zo(e),...Yo(e)];for(let n of i)this.createProperty(n,e[n])}let o=this[Symbol.metadata];if(o!==null){let e=litPropertyMetadata.get(o);if(e!==void 0)for(let[i,n]of e)this.elementProperties.set(i,n)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let n=this._$Eu(e,i);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(o){let e=[];if(Array.isArray(o)){let i=new Set(o.flat(1/0).reverse());for(let n of i)e.unshift(_t(n))}else o!==void 0&&e.push(_t(o));return e}static _$Eu(o,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof o=="string"?o.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(o=>this.enableUpdating=o),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(o=>o(this))}addController(o){(this._$EO??=new Set).add(o),this.renderRoot!==void 0&&this.isConnected&&o.hostConnected?.()}removeController(o){this._$EO?.delete(o)}_$E_(){let o=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(o.set(i,this[i]),delete this[i]);o.size>0&&(this._$Ep=o)}createRenderRoot(){let o=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ai(o,this.constructor.elementStyles),o}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(o=>o.hostConnected?.())}enableUpdating(o){}disconnectedCallback(){this._$EO?.forEach(o=>o.hostDisconnected?.())}attributeChangedCallback(o,e,i){this._$AK(o,i)}_$ET(o,e){let i=this.constructor.elementProperties.get(o),n=this.constructor._$Eu(o,i);if(n!==void 0&&i.reflect===!0){let s=(i.converter?.toAttribute!==void 0?i.converter:vt).toAttribute(e,i.type);this._$Em=o,s==null?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(o,e){let i=this.constructor,n=i._$Eh.get(o);if(n!==void 0&&this._$Em!==n){let s=i.getPropertyOptions(n),r=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:vt;this._$Em=n;let c=r.fromAttribute(e,s.type);this[n]=c??this._$Ej?.get(n)??c,this._$Em=null}}requestUpdate(o,e,i,n=!1,s){if(o!==void 0){let r=this.constructor;if(n===!1&&(s=this[o]),i??=r.getPropertyOptions(o),!((i.hasChanged??di)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(o)&&!this.hasAttribute(r._$Eu(o,i))))return;this.C(o,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(o,e,{useDefault:i,reflect:n,wrapped:s},r){i&&!(this._$Ej??=new Map).has(o)&&(this._$Ej.set(o,r??e??this[o]),s!==!0||r!==void 0)||(this._$AL.has(o)||(this.hasUpdated||i||(e=void 0),this._$AL.set(o,e)),n===!0&&this._$Em!==o&&(this._$Eq??=new Set).add(o))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let o=this.scheduleUpdate();return o!=null&&await o,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,s]of this._$Ep)this[n]=s;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[n,s]of i){let{wrapped:r}=s,c=this[n];r!==!0||this._$AL.has(n)||c===void 0||this.C(n,void 0,s,c)}}let o=!1,e=this._$AL;try{o=this.shouldUpdate(e),o?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw o=!1,this._$EM(),i}o&&this._$AE(e)}willUpdate(o){}_$AE(o){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(o)),this.updated(o)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(o){return!0}update(o){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(o){}firstUpdated(o){}};j.elementStyles=[],j.shadowRootOptions={mode:"open"},j[Me("elementProperties")]=new Map,j[Me("finalized")]=new Map,Jo?.({ReactiveElement:j}),(Ue.reactiveElementVersions??=[]).push("2.1.2");var zt=globalThis,ui=t=>t,Ke=zt.trustedTypes,pi=Ke?Ke.createPolicy("lit-html",{createHTML:t=>t}):void 0,_i="$lit$",Z=`lit$${Math.random().toFixed(9).slice(2)}$`,vi="?"+Z,Qo=`<${vi}>`,Q=document,Re=()=>Q.createComment(""),Te=t=>t===null||typeof t!="object"&&typeof t!="function",Et=Array.isArray,en=t=>Et(t)||typeof t?.[Symbol.iterator]=="function",yt=`[ 	
\f\r]`,Ae=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,mi=/-->/g,hi=/>/g,X=RegExp(`>|${yt}(?:([^\\s"'>=/]+)(${yt}*=${yt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),gi=/'/g,fi=/"/g,yi=/^(?:script|style|textarea|title)$/i,Mt=t=>(o,...e)=>({_$litType$:t,strings:o,values:e}),u=Mt(1),z=Mt(2),xs=Mt(3),ee=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),bi=new WeakMap,J=Q.createTreeWalker(Q,129);function xi(t,o){if(!Et(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return pi!==void 0?pi.createHTML(o):o}var tn=(t,o)=>{let e=t.length-1,i=[],n,s=o===2?"<svg>":o===3?"<math>":"",r=Ae;for(let c=0;c<e;c++){let a=t[c],d,l,p=-1,g=0;for(;g<a.length&&(r.lastIndex=g,l=r.exec(a),l!==null);)g=r.lastIndex,r===Ae?l[1]==="!--"?r=mi:l[1]!==void 0?r=hi:l[2]!==void 0?(yi.test(l[2])&&(n=RegExp("</"+l[2],"g")),r=X):l[3]!==void 0&&(r=X):r===X?l[0]===">"?(r=n??Ae,p=-1):l[1]===void 0?p=-2:(p=r.lastIndex-l[2].length,d=l[1],r=l[3]===void 0?X:l[3]==='"'?fi:gi):r===fi||r===gi?r=X:r===mi||r===hi?r=Ae:(r=X,n=void 0);let h=r===X&&t[c+1].startsWith("/>")?" ":"";s+=r===Ae?a+Qo:p>=0?(i.push(d),a.slice(0,p)+_i+a.slice(p)+Z+h):a+Z+(p===-2?c:h)}return[xi(t,s+(t[e]||"<?>")+(o===2?"</svg>":o===3?"</math>":"")),i]},Ce=class t{constructor({strings:o,_$litType$:e},i){let n;this.parts=[];let s=0,r=0,c=o.length-1,a=this.parts,[d,l]=tn(o,e);if(this.el=t.createElement(d,i),J.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(n=J.nextNode())!==null&&a.length<c;){if(n.nodeType===1){if(n.hasAttributes())for(let p of n.getAttributeNames())if(p.endsWith(_i)){let g=l[r++],h=n.getAttribute(p).split(Z),f=/([.?@])?(.*)/.exec(g);a.push({type:1,index:s,name:f[2],strings:h,ctor:f[1]==="."?wt:f[1]==="?"?$t:f[1]==="@"?kt:ce}),n.removeAttribute(p)}else p.startsWith(Z)&&(a.push({type:6,index:s}),n.removeAttribute(p));if(yi.test(n.tagName)){let p=n.textContent.split(Z),g=p.length-1;if(g>0){n.textContent=Ke?Ke.emptyScript:"";for(let h=0;h<g;h++)n.append(p[h],Re()),J.nextNode(),a.push({type:2,index:++s});n.append(p[g],Re())}}}else if(n.nodeType===8)if(n.data===vi)a.push({type:2,index:s});else{let p=-1;for(;(p=n.data.indexOf(Z,p+1))!==-1;)a.push({type:7,index:s}),p+=Z.length-1}s++}}static createElement(o,e){let i=Q.createElement("template");return i.innerHTML=o,i}};function ae(t,o,e=t,i){if(o===ee)return o;let n=i!==void 0?e._$Co?.[i]:e._$Cl,s=Te(o)?void 0:o._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),s===void 0?n=void 0:(n=new s(t),n._$AT(t,e,i)),i!==void 0?(e._$Co??=[])[i]=n:e._$Cl=n),n!==void 0&&(o=ae(t,n._$AS(t,o.values),n,i)),o}var xt=class{constructor(o,e){this._$AV=[],this._$AN=void 0,this._$AD=o,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(o){let{el:{content:e},parts:i}=this._$AD,n=(o?.creationScope??Q).importNode(e,!0);J.currentNode=n;let s=J.nextNode(),r=0,c=0,a=i[0];for(;a!==void 0;){if(r===a.index){let d;a.type===2?d=new Ne(s,s.nextSibling,this,o):a.type===1?d=new a.ctor(s,a.name,a.strings,this,o):a.type===6&&(d=new St(s,this,o)),this._$AV.push(d),a=i[++c]}r!==a?.index&&(s=J.nextNode(),r++)}return J.currentNode=Q,n}p(o){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(o,i,e),e+=i.strings.length-2):i._$AI(o[e])),e++}},Ne=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(o,e,i,n){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=o,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let o=this._$AA.parentNode,e=this._$AM;return e!==void 0&&o?.nodeType===11&&(o=e.parentNode),o}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(o,e=this){o=ae(this,o,e),Te(o)?o===m||o==null||o===""?(this._$AH!==m&&this._$AR(),this._$AH=m):o!==this._$AH&&o!==ee&&this._(o):o._$litType$!==void 0?this.$(o):o.nodeType!==void 0?this.T(o):en(o)?this.k(o):this._(o)}O(o){return this._$AA.parentNode.insertBefore(o,this._$AB)}T(o){this._$AH!==o&&(this._$AR(),this._$AH=this.O(o))}_(o){this._$AH!==m&&Te(this._$AH)?this._$AA.nextSibling.data=o:this.T(Q.createTextNode(o)),this._$AH=o}$(o){let{values:e,_$litType$:i}=o,n=typeof i=="number"?this._$AC(o):(i.el===void 0&&(i.el=Ce.createElement(xi(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{let s=new xt(n,this),r=s.u(this.options);s.p(e),this.T(r),this._$AH=s}}_$AC(o){let e=bi.get(o.strings);return e===void 0&&bi.set(o.strings,e=new Ce(o)),e}k(o){Et(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,n=0;for(let s of o)n===e.length?e.push(i=new t(this.O(Re()),this.O(Re()),this,this.options)):i=e[n],i._$AI(s),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(o=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);o!==this._$AB;){let i=ui(o).nextSibling;ui(o).remove(),o=i}}setConnected(o){this._$AM===void 0&&(this._$Cv=o,this._$AP?.(o))}},ce=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(o,e,i,n,s){this.type=1,this._$AH=m,this._$AN=void 0,this.element=o,this.name=e,this._$AM=n,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=m}_$AI(o,e=this,i,n){let s=this.strings,r=!1;if(s===void 0)o=ae(this,o,e,0),r=!Te(o)||o!==this._$AH&&o!==ee,r&&(this._$AH=o);else{let c=o,a,d;for(o=s[0],a=0;a<s.length-1;a++)d=ae(this,c[i+a],e,a),d===ee&&(d=this._$AH[a]),r||=!Te(d)||d!==this._$AH[a],d===m?o=m:o!==m&&(o+=(d??"")+s[a+1]),this._$AH[a]=d}r&&!n&&this.j(o)}j(o){o===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,o??"")}},wt=class extends ce{constructor(){super(...arguments),this.type=3}j(o){this.element[this.name]=o===m?void 0:o}},$t=class extends ce{constructor(){super(...arguments),this.type=4}j(o){this.element.toggleAttribute(this.name,!!o&&o!==m)}},kt=class extends ce{constructor(o,e,i,n,s){super(o,e,i,n,s),this.type=5}_$AI(o,e=this){if((o=ae(this,o,e,0)??m)===ee)return;let i=this._$AH,n=o===m&&i!==m||o.capture!==i.capture||o.once!==i.once||o.passive!==i.passive,s=o!==m&&(i===m||n);n&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,o),this._$AH=o}handleEvent(o){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,o):this._$AH.handleEvent(o)}},St=class{constructor(o,e,i){this.element=o,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(o){ae(this,o)}};var on=zt.litHtmlPolyfillSupport;on?.(Ce,Ne),(zt.litHtmlVersions??=[]).push("3.3.3");var wi=(t,o,e)=>{let i=e?.renderBefore??o,n=i._$litPart$;if(n===void 0){let s=e?.renderBefore??null;i._$litPart$=n=new Ne(o.insertBefore(Re(),s),s,void 0,e??{})}return n._$AI(t),n};var At=globalThis,N=class extends j{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let o=super.createRenderRoot();return this.renderOptions.renderBefore??=o.firstChild,o}update(o){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(o),this._$Do=wi(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ee}};N._$litElement$=!0,N.finalized=!0,At.litElementHydrateSupport?.({LitElement:N});var nn=At.litElementPolyfillSupport;nn?.({LitElement:N});(At.litElementVersions??=[]).push("4.2.2");var $i=P`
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

  /* ---------------------------------------------------------- scheduler */
  .sched-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ha-space-3, 12px);
    padding: var(--ha-space-3, 12px);
    margin-bottom: var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-lg, 12px);
    background: color-mix(in srgb, var(--card-accent) 10%, var(--card-background-color, #fff));
    border: 1px solid color-mix(in srgb, var(--card-accent) 25%, transparent);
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
    font-size: var(--ha-font-size-xs, 11px);
    color: var(--secondary-text-color);
  }
  .sched-next-value {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.3;
  }
  .sched-add {
    flex: none;
    height: 36px;
    padding: 0 14px;
    border-radius: var(--ha-border-radius-pill, 9999px);
    font-size: var(--ha-font-size-s, 13px);
  }
  .sched-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 6px;
    padding: 28px 16px;
    border-radius: var(--ha-border-radius-lg, 12px);
    border: 1px dashed var(--divider-color, rgba(0, 0, 0, 0.16));
    --mdc-icon-size: 36px;
    color: var(--secondary-text-color);
  }
  .sched-empty-title {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
  }
  .sched-list {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
  }
  .sched-card {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-lg, 12px);
    border: 1px solid var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, 0.12)));
    background: color-mix(in srgb, var(--primary-text-color) 2%, var(--card-background-color, #fff));
    transition: opacity 150ms ease;
  }
  .sched-card.disabled {
    opacity: 0.56;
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
    font-size: 20px;
    font-weight: var(--ha-font-weight-bold, 600);
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
    line-height: 1;
  }
  .sched-days-mini {
    display: inline-flex;
    gap: 3px;
  }
  .sched-days-mini span {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 600;
    color: var(--secondary-text-color);
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  .sched-days-mini span.on {
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
  }
  .sched-target {
    font-size: var(--ha-font-size-s, 13px);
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
    padding: 2px 8px;
    border-radius: var(--ha-border-radius-pill, 9999px);
    font-size: 11px;
    color: var(--secondary-text-color);
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    --mdc-icon-size: 13px;
  }
  .sched-card-right {
    flex: none;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .sched-ed-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: var(--ha-space-2, 8px);
  }
  .sched-ed-title {
    font-size: var(--ha-font-size-m, 15px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .sched-block {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-lg, 12px);
    border: 1px solid var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, 0.12)));
  }
  .sched-time-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .sched-time-label {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .sched-time-input {
    font: inherit;
    font-size: 20px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    padding: 6px 12px;
    border-radius: var(--ha-border-radius-md, 10px);
    border: 1px solid var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, 0.2)));
    background: color-mix(in srgb, var(--primary-text-color) 4%, var(--card-background-color, #fff));
    color: var(--primary-text-color);
  }
  .sched-days-row {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 6px;
  }
  .sched-day-btn {
    height: 36px;
    border-radius: var(--ha-border-radius-md, 10px);
    border: 1px solid var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, 0.14)));
    font-size: 12px;
    font-weight: 500;
    color: var(--primary-text-color);
    background: transparent;
  }
  .sched-day-btn[aria-pressed="true"] {
    background: var(--card-accent);
    border-color: var(--card-accent);
    color: var(--text-primary-color, #fff);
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
    gap: 6px;
  }
  .sched-alarm-cond {
    align-items: flex-start;
    padding-top: 10px;
    padding-bottom: 10px;
  }
  .sched-alarm-cond .row-text {
    gap: 6px;
  }
  .sched-footer {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-3, 12px);
  }
  .sched-footer .button {
    flex: 1 1 120px;
    height: 42px;
  }
  .sched-footer .button.danger {
    flex: 0 1 auto;
    color: var(--error-color, #db4437);
    border-color: color-mix(in srgb, var(--error-color, #db4437) 40%, transparent);
  }
  .sched-footer .button.danger.confirming {
    background: var(--error-color, #db4437);
    color: #fff;
    border-color: var(--error-color, #db4437);
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 1ms !important;
      transition-duration: 1ms !important;
    }
  }
`,Be=P`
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
`;var Rt={"mode.all":"Whole home","mode.rooms":"Rooms","mode.zone":"Zone","mode.spot":"Spot","mode.goto":"Go to","hint.all":"Cleans every room with the current settings","hint.rooms":"Tap the rooms to clean, in order","hint.zone":"Drag on the map to draw a zone","hint.zone_edit":"Drag a zone to move it, its corner to resize it","hint.spot":"Tap the spot to clean","hint.goto":"Tap where the robot should go","action.start":"Start","action.pause":"Pause","action.resume":"Resume","action.stop":"Stop","action.dock":"Dock","action.locate":"Locate","action.clean_rooms":"Clean {n} rooms","action.clean_room":"Clean 1 room","action.clean_zones":"Clean {n} zones","action.clean_zone":"Clean 1 zone","action.clean_spot":"Clean spot","action.go_here":"Go here","action.clear":"Clear","action.passes":"Passes","action.stain_cleaning":"Stain cleaning","map.zoom_in":"Zoom in","map.zoom_out":"Zoom out","map.fit":"Fit map","map.loading":"Loading map","map.unavailable":"Map not available","map.static_hint":"Enable the Current map data camera for the interactive map","map.delete_zone":"Delete zone","map.edit_zone":"Resize zone (arrow keys, Shift + arrows to move)","map.max_zones":"Up to {n} zones","status.battery":"Battery","status.progress":"Progress","status.area":"Area","status.time":"Time","status.room":"Room","status.drying":"Drying","status.last_run":"Last cleaning","status.offline":"The robot is offline","sheet.cleaning":"Cleaning","sheet.rooms":"Rooms","sheet.station":"Station","sheet.maintenance":"Maintenance","sheet.settings":"Settings","sheet.history":"History","sheet.remote":"Remote control","remote.hint":"Hold an arrow to move the robot, let go to stop it.","remote.forward":"Forward","remote.back":"Back","remote.left":"Turn left","remote.right":"Turn right","remote.stop":"Stop","remote.fast":"Fast","sheet.close":"Close","group.mode":"Mode","group.suction":"Vacuuming","group.mopping":"Mopping","group.route":"Route","group.carpets":"Carpets","group.station_status":"Status","group.station_actions":"Actions","group.mop_washing":"Mop washing","group.drying":"Drying","group.emptying":"Emptying and water","group.obstacles":"Obstacles and AI","group.charging":"Charging","group.dnd":"Do not disturb","group.voice":"Voice and lights","group.map":"Map","group.system":"System","group.other":"Other","group.diagnostics":"Diagnostics","group.consumables":"Consumables","group.totals":"Totals","group.order":"Cleaning order","group.room_settings":"Room settings","group.shortcuts":"Shortcuts","group.schedule":"Schedule","group.runs":"Recent cleanings","group.cruising_runs":"Recent patrols","group.saved_floors":"Saved floors","group.map_recovery":"Map backups","group.obstacle_photos":"Obstacles","consumable.main_brush":"Main brush","consumable.side_brush":"Side brush","consumable.filter":"Filter","consumable.mop_pad":"Mop pad","consumable.sensor_dirty":"Sensors","consumable.wheel_dirty":"Wheel","consumable.water_outlet_filter_dirty":"Water outlet filter","consumable.onboard_dirty_water_tank":"Onboard dirty water tank","consumable.reset":"Reset","consumable.reset_name":"Reset {name}","consumable.confirm":"Reset {name}?","consumable.left":"{h} left","maint.all_good":"Everything in order","maint.replace_one":"Replace soon: {name}","maint.due_many":"{n} parts to replace soon","maint.next":"Next: {name}","maint.hours":"{n} h","maint.days":"about {n} days","rooms.customize":"Per-room settings","rooms.customize_off":"Turn on per-room settings to change mode, suction and water for each room.","rooms.hidden":"Hidden","rooms.order":"Order","rooms.move_up":"Move earlier","rooms.move_down":"Move later","rooms.none":"No rooms on this map","history.empty":"No cleanings yet","history.completed":"Completed","history.interrupted":"Interrupted","history.show_map":"Show map","history.hide_map":"Hide map","common.cancel":"Cancel","common.confirm":"Confirm","common.on":"On","common.off":"Off","common.none":"None","common.read_only":"Read only","common.more_info":"More information","error.no_device":"Pick your robot in the card editor","error.not_found":"No Dreame robot found for this device","error.service":"Action failed: {msg}","editor.device_id":"Robot","editor.name":"Name","editor.icon":"Icon","editor.color":"Color","editor.modes":"Cleaning modes","editor.default_mode":"Default mode","editor.rotate":"Extra map rotation","editor.map_height":"Map height (px, 0 = automatic)","editor.show_path":"Show cleaning path","editor.show_restrictions":"Show no-go zones and walls","editor.simplify_map":"Simplified vector map","editor.show_room_labels":"Show room names","wetness.dry":"Dry","wetness.moist":"Moist","wetness.wet":"Wet","sheet.schedule":"Schedule","editor.schedule_entity":"Schedule list (to-do entity)","editor.alarm_entity":"Alarm control panel","editor.alarm_motion_bypass_entity":"Motion bypass toggle","schedule.every_day":"Every day","schedule.weekdays":"Weekdays","schedule.weekends":"Weekends","schedule.day_1":"Mon","schedule.day_2":"Tue","schedule.day_3":"Wed","schedule.day_4":"Thu","schedule.day_5":"Fri","schedule.day_6":"Sat","schedule.day_7":"Sun","schedule.today":"Today","schedule.tomorrow":"Tomorrow","schedule.today_short":"Today","schedule.tomorrow_short":"Tom.","schedule.target_shortcut":"Shortcut","schedule.preset_current":"Current","schedule.preset_custom":"Custom","schedule.cg_routine":"Routine","schedule.cg_deep":"Deep","schedule.cm_sweeping":"Vacuum","schedule.cm_mopping":"Mop","schedule.cm_both":"Vacuum & mop","schedule.cm_after":"Mop after vacuum","schedule.suc_quiet":"Quiet","schedule.suc_standard":"Standard","schedule.suc_strong":"Strong","schedule.suc_turbo":"Turbo","schedule.cleaning_mode":"Cleaning mode","schedule.suction":"Suction","schedule.wetness":"Wetness","schedule.not_configured":"No schedule list linked","schedule.not_configured_hint":"Link a Home Assistant local to-do entity in the card editor to enable scheduling.","schedule.next_run":"Next scheduled cleaning","schedule.none_active":"No active schedule","schedule.add":"Add","schedule.edit":"Edit","schedule.global_bypass_title":"Bypass motion sensors when alarm is armed","schedule.global_bypass_sub":"Front door stays armed; auto re-arms when docked","schedule.bypass_active_now":"Motion sensors temporarily bypassed for cleaning","schedule.empty_title":"No schedules yet","schedule.empty_sub":"Tap Add to schedule automatic cleanings by day, room and mode.","schedule.badge_armed":"Armed","schedule.badge_disarmed":"Disarmed","schedule.badge_motion":"Motion bypass","schedule.native_title":"Dreame app schedules","schedule.native_sub":"Managed in the Dreamehome app","schedule.back":"Back","schedule.new_title":"New schedule","schedule.edit_title":"Edit schedule","schedule.section_when":"When","schedule.section_what":"What to clean","schedule.section_how":"Cleaning settings","schedule.section_safety":"Safety and alarm","schedule.time":"Time","schedule.days":"Days","schedule.floor":"Floor","schedule.require_dock":"Only when docked","schedule.require_floor":"Only when on {floor}","schedule.alarm_condition":"Alarm condition","schedule.alarm_any":"Always","schedule.alarm_armed":"Only armed","schedule.alarm_disarmed":"Only disarmed","schedule.bypass_motion":"Ignore motion sensors if alarm is armed","schedule.bypass_motion_sub":"Keeps perimeter armed and re-arms motion sensors when finished","schedule.save":"Save","schedule.test":"Test now","schedule.test_sent":"Test cleaning started","schedule.delete":"Delete","map.active_floor":"Active","editor.show_furniture":"Show furniture and carpets","editor.show_obstacles":"Show obstacles","editor.setting":"Setting","editor.station_actions":"Buttons","editor.station_actions_helper":"With none checked, the first four the robot has are shown.","group.about":"About","about.version":"Card version","about.firmware":"Robot firmware","about.debug":"Debug info for a bug report","about.download":"Download","about.copy":"Copy","about.copied":"Debug info copied","about.report":"Report a problem","about.debug_note":"The debug info lists the robot's entities, states and settings, without tokens, IP and MAC addresses, emails or serial numbers. It includes room names and their positions on the map: check it before attaching it to a report.","obstacle.unknown":"Obstacle","obstacle.confidence":"{n}% confidence","obstacle.ignored":"Ignored, the robot cleans over it","obstacle.ignore":"Ignore obstacle","obstacle.unignore":"Stop ignoring","map.restore":"Restore","map.restore_confirm":"Restore {name}?","map.temporary":"Temporary map active","map.save_temp":"Save map","map.discard_temp":"Discard","editor.hide":"Hidden sections","editor.map_options":"Map","editor.section.header":"Header","editor.section.alerts":"Alerts","editor.section.status":"Status chips","editor.section.map":"Map","editor.section.modes":"Mode selector","editor.section.shortcuts":"Shortcuts","editor.section.quick":"Quick settings","editor.section.actions":"Buttons","editor.section.menu":"Menu"},sn={"mode.all":"Tutta la casa","mode.rooms":"Stanze","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Vai a","hint.all":"Pulisce tutte le stanze con le impostazioni attuali","hint.rooms":"Tocca le stanze da pulire, nell'ordine","hint.zone":"Trascina sulla mappa per disegnare una zona","hint.zone_edit":"Trascina la zona o il suo angolo per modificarla","hint.spot":"Tocca il punto da pulire","hint.goto":"Tocca dove deve andare il robot","action.start":"Avvia","action.pause":"Pausa","action.resume":"Riprendi","action.stop":"Stop","action.dock":"Base","action.locate":"Localizza","action.clean_rooms":"Pulisci {n} stanze","action.clean_room":"Pulisci 1 stanza","action.clean_zones":"Pulisci {n} zone","action.clean_zone":"Pulisci 1 zona","action.clean_spot":"Pulisci qui","action.go_here":"Vai qui","action.clear":"Annulla selezione","action.passes":"Passaggi","action.stain_cleaning":"Pulizia macchie","map.zoom_in":"Ingrandisci","map.zoom_out":"Riduci","map.fit":"Adatta la mappa","map.loading":"Caricamento mappa","map.unavailable":"Mappa non disponibile","map.static_hint":"Attiva la camera Dati mappa attuale per la mappa interattiva","map.delete_zone":"Elimina zona","map.edit_zone":"Ridimensiona la zona (frecce, Maiusc + frecce per spostarla)","map.max_zones":"Al massimo {n} zone","status.battery":"Batteria","status.progress":"Avanzamento","status.area":"Area","status.time":"Tempo","status.room":"Stanza","status.drying":"Asciugatura","status.last_run":"Ultima pulizia","status.offline":"Il robot non \xE8 raggiungibile","sheet.cleaning":"Pulizia","sheet.rooms":"Stanze","sheet.station":"Stazione","sheet.maintenance":"Manutenzione","sheet.settings":"Impostazioni","sheet.history":"Cronologia","sheet.remote":"Telecomando","remote.hint":"Tieni premuta una freccia per muovere il robot, lasciala per fermarlo.","remote.forward":"Avanti","remote.back":"Indietro","remote.left":"Ruota a sinistra","remote.right":"Ruota a destra","remote.stop":"Ferma","remote.fast":"Veloce","sheet.close":"Chiudi","group.mode":"Modalit\xE0","group.suction":"Aspirazione","group.mopping":"Lavaggio pavimenti","group.route":"Percorso","group.carpets":"Tappeti","group.station_status":"Stato","group.station_actions":"Azioni","group.mop_washing":"Lavaggio del panno","group.drying":"Asciugatura","group.emptying":"Svuotamento e acqua","group.obstacles":"Ostacoli e AI","group.charging":"Ricarica","group.dnd":"Non disturbare","group.voice":"Voce e luci","group.map":"Mappa","group.system":"Sistema","group.other":"Altro","group.diagnostics":"Diagnostica","group.consumables":"Materiali di consumo","group.totals":"Totali","group.order":"Ordine di pulizia","group.room_settings":"Impostazioni della stanza","group.shortcuts":"Scorciatoie","group.schedule":"Programmazione","group.runs":"Pulizie recenti","group.cruising_runs":"Pattugliamenti recenti","group.saved_floors":"Piani salvati","group.map_recovery":"Backup della mappa","group.obstacle_photos":"Ostacoli","consumable.main_brush":"Spazzola principale","consumable.side_brush":"Spazzola laterale","consumable.filter":"Filtro","consumable.mop_pad":"Panno lavante","consumable.sensor_dirty":"Sensori","consumable.wheel_dirty":"Ruota","consumable.water_outlet_filter_dirty":"Filtro uscita acqua","consumable.onboard_dirty_water_tank":"Serbatoio acqua sporca a bordo","consumable.reset":"Azzera","consumable.reset_name":"Azzera {name}","consumable.confirm":"Azzerare {name}?","consumable.left":"{h} rimanenti","maint.all_good":"Tutto in ordine","maint.replace_one":"Da sostituire: {name}","maint.due_many":"{n} pezzi da sostituire presto","maint.next":"Il prossimo: {name}","maint.hours":"{n} h","maint.days":"circa {n} giorni","rooms.customize":"Impostazioni per stanza","rooms.customize_off":"Attiva le impostazioni per stanza per scegliere modalit\xE0, aspirazione e acqua di ogni stanza.","rooms.hidden":"Nascosta","rooms.order":"Ordine","rooms.move_up":"Sposta prima","rooms.move_down":"Sposta dopo","rooms.none":"Nessuna stanza in questa mappa","history.empty":"Ancora nessuna pulizia","history.completed":"Completata","history.interrupted":"Interrotta","history.show_map":"Mostra la mappa","history.hide_map":"Nascondi la mappa","common.cancel":"Annulla","common.confirm":"Conferma","common.on":"Acceso","common.off":"Spento","common.none":"Nessuno","common.read_only":"Sola lettura","common.more_info":"Altre informazioni","error.no_device":"Scegli il robot nell'editor della card","error.not_found":"Nessun robot Dreame trovato per questo dispositivo","error.service":"Azione non riuscita: {msg}","editor.device_id":"Robot","editor.name":"Nome","editor.icon":"Icona","editor.color":"Colore","editor.modes":"Modalit\xE0 di pulizia","editor.default_mode":"Modalit\xE0 iniziale","editor.rotate":"Rotazione aggiuntiva della mappa","editor.map_height":"Altezza della mappa (px, 0 = automatica)","editor.show_path":"Mostra il percorso di pulizia","editor.show_restrictions":"Mostra zone vietate e muri virtuali","editor.simplify_map":"Mappa vettoriale semplificata","editor.show_room_labels":"Mostra i nomi delle stanze","wetness.dry":"Asciutto","wetness.moist":"Umido","wetness.wet":"Bagnato","sheet.schedule":"Programmazione","editor.schedule_entity":"Lista programmazione (to-do)","editor.alarm_entity":"Pannello allarme","editor.alarm_motion_bypass_entity":"Esclusione sensori movimento","schedule.every_day":"Tutti i giorni","schedule.weekdays":"Giorni feriali","schedule.weekends":"Fine settimana","schedule.day_1":"Lun","schedule.day_2":"Mar","schedule.day_3":"Mer","schedule.day_4":"Gio","schedule.day_5":"Ven","schedule.day_6":"Sab","schedule.day_7":"Dom","schedule.today":"Oggi","schedule.tomorrow":"Domani","schedule.today_short":"Oggi","schedule.tomorrow_short":"Dom.","schedule.target_shortcut":"Scorciatoia","schedule.preset_current":"Attuali","schedule.preset_custom":"Personalizzato","schedule.cg_routine":"Routine","schedule.cg_deep":"Profondo","schedule.cm_sweeping":"Aspira","schedule.cm_mopping":"Lava","schedule.cm_both":"Aspira e lava","schedule.cm_after":"Lava dopo aspira","schedule.suc_quiet":"Silenzioso","schedule.suc_standard":"Standard","schedule.suc_strong":"Forte","schedule.suc_turbo":"Turbo","schedule.cleaning_mode":"Modalit\xE0 pulizia","schedule.suction":"Aspirazione","schedule.wetness":"Umidit\xE0","schedule.not_configured":"Nessuna lista collegata","schedule.not_configured_hint":"Collega un'entit\xE0 to-do locale nell'editor della scheda per attivare la programmazione.","schedule.next_run":"Prossima pulizia","schedule.none_active":"Nessuna programmazione attiva","schedule.add":"Aggiungi","schedule.edit":"Modifica","schedule.global_bypass_title":"Escludi sensori di movimento con allarme attivo","schedule.global_bypass_sub":"La porta resta armata; riarmo automatico alla base","schedule.bypass_active_now":"Sensori di movimento sospesi durante la pulizia","schedule.empty_title":"Nessuna programmazione","schedule.empty_sub":"Tocca Aggiungi per pianificare pulizie automatiche per giorno, stanza e modalit\xE0.","schedule.badge_armed":"Allarme attivo","schedule.badge_disarmed":"Allarme spento","schedule.badge_motion":"Movimento escluso","schedule.native_title":"Programmazioni app Dreame","schedule.native_sub":"Gestite nell'app Dreamehome","schedule.back":"Indietro","schedule.new_title":"Nuova programmazione","schedule.edit_title":"Modifica programmazione","schedule.section_when":"Quando","schedule.section_what":"Cosa pulire","schedule.section_how":"Impostazioni pulizia","schedule.section_safety":"Sicurezza e allarme","schedule.time":"Ora","schedule.days":"Giorni","schedule.floor":"Piano","schedule.require_dock":"Solo se sulla base","schedule.require_floor":"Solo sul piano {floor}","schedule.alarm_condition":"Condizione allarme","schedule.alarm_any":"Sempre","schedule.alarm_armed":"Solo armato","schedule.alarm_disarmed":"Solo disarmato","schedule.bypass_motion":"Ignora sensori di movimento se allarme attivo","schedule.bypass_motion_sub":"Mantiene il perimetro armato e riarma i sensori al termine","schedule.save":"Salva","schedule.test":"Testa ora","schedule.test_sent":"Pulizia di prova avviata","schedule.delete":"Elimina","map.active_floor":"Attivo","editor.show_furniture":"Mostra mobili e tappeti","editor.show_obstacles":"Mostra gli ostacoli","editor.setting":"Impostazione","editor.station_actions":"Pulsanti","editor.station_actions_helper":"Se non ne scegli nessuno, compaiono i primi quattro che il robot ha.","group.about":"Informazioni","about.version":"Versione della card","about.firmware":"Firmware del robot","about.debug":"Info di debug per una segnalazione","about.download":"Scarica","about.copy":"Copia","about.copied":"Info di debug copiate","about.report":"Segnala un problema","about.debug_note":"Le info di debug elencano entit\xE0, stati e impostazioni del robot, senza token, indirizzi IP e MAC, email o numeri di serie. Contengono i nomi delle stanze e la loro posizione sulla mappa: controllale prima di allegarle a una segnalazione.","obstacle.unknown":"Ostacolo","obstacle.confidence":"Affidabilit\xE0 {n}%","obstacle.ignored":"Ignorato, il robot ci passa sopra","obstacle.ignore":"Ignora ostacolo","obstacle.unignore":"Non ignorare pi\xF9","map.restore":"Ripristina","map.restore_confirm":"Ripristinare {name}?","map.temporary":"Mappa temporanea attiva","map.save_temp":"Salva mappa","map.discard_temp":"Scarta","editor.hide":"Sezioni nascoste","editor.map_options":"Mappa","editor.section.header":"Intestazione","editor.section.alerts":"Avvisi","editor.section.status":"Stato","editor.section.map":"Mappa","editor.section.modes":"Selettore modalit\xE0","editor.section.shortcuts":"Scorciatoie","editor.section.quick":"Impostazioni rapide","editor.section.actions":"Pulsanti","editor.section.menu":"Menu"},rn={"mode.all":"Ganzes Zuhause","mode.rooms":"R\xE4ume","mode.zone":"Zone","mode.spot":"Punkt","mode.goto":"Hinfahren","hint.all":"Reinigt alle R\xE4ume mit den aktuellen Einstellungen","hint.rooms":"Tippe die R\xE4ume in der gew\xFCnschten Reihenfolge an","hint.zone":"Ziehe auf der Karte, um eine Zone zu zeichnen","hint.zone_edit":"Ziehe die Zone oder ihre Ecke, um sie anzupassen","hint.spot":"Tippe auf die Stelle, die gereinigt werden soll","hint.goto":"Tippe auf das Ziel des Roboters","action.start":"Starten","action.pause":"Pausieren","action.resume":"Fortsetzen","action.stop":"Stoppen","action.dock":"Zur Station","action.locate":"Orten","action.clean_rooms":"{n} R\xE4ume reinigen","action.clean_room":"1 Raum reinigen","action.clean_zones":"{n} Zonen reinigen","action.clean_zone":"1 Zone reinigen","action.clean_spot":"Stelle reinigen","action.go_here":"Hierhin fahren","action.clear":"Auswahl aufheben","action.passes":"Durchg\xE4nge","action.stain_cleaning":"Fleckenreinigung","map.zoom_in":"Vergr\xF6\xDFern","map.zoom_out":"Verkleinern","map.fit":"Karte einpassen","map.loading":"Karte wird geladen","map.unavailable":"Karte nicht verf\xFCgbar","map.static_hint":"Aktiviere die Kamera \u201EAktuelle Kartendaten\u201C f\xFCr die interaktive Karte","map.delete_zone":"Zone l\xF6schen","map.edit_zone":"Zonengr\xF6\xDFe \xE4ndern (Pfeiltasten, Umschalt + Pfeiltasten zum Verschieben)","map.max_zones":"H\xF6chstens {n} Zonen","status.battery":"Akku","status.progress":"Fortschritt","status.area":"Fl\xE4che","status.time":"Dauer","status.room":"Raum","status.drying":"Trocknung","status.last_run":"Letzte Reinigung","status.offline":"Der Roboter ist offline","sheet.cleaning":"Reinigung","sheet.rooms":"R\xE4ume","sheet.station":"Station","sheet.maintenance":"Wartung","sheet.settings":"Einstellungen","sheet.history":"Verlauf","sheet.remote":"Fernsteuerung","remote.hint":"Halte einen Pfeil gedr\xFCckt, um den Roboter zu bewegen, und lass ihn los, um ihn anzuhalten.","remote.forward":"Vorw\xE4rts","remote.back":"R\xFCckw\xE4rts","remote.left":"Nach links drehen","remote.right":"Nach rechts drehen","remote.stop":"Anhalten","remote.fast":"Schnell","sheet.close":"Schlie\xDFen","group.mode":"Modus","group.suction":"Saugen","group.mopping":"Wischen","group.route":"Route","group.carpets":"Teppiche","group.station_status":"Status","group.station_actions":"Aktionen","group.mop_washing":"Moppw\xE4sche","group.drying":"Trocknung","group.emptying":"Entleerung und Wasser","group.obstacles":"Hindernisse und KI","group.charging":"Laden","group.dnd":"Nicht st\xF6ren","group.voice":"Stimme und Licht","group.map":"Karte","group.system":"System","group.other":"Sonstiges","group.diagnostics":"Diagnose","group.consumables":"Verbrauchsteile","group.totals":"Gesamt","group.order":"Reinigungsreihenfolge","group.room_settings":"Raumeinstellungen","group.shortcuts":"Kurzbefehle","group.schedule":"Zeitplan","group.runs":"Letzte Reinigungen","group.cruising_runs":"Letzte Patrouillen","group.saved_floors":"Gespeicherte Etagen","group.map_recovery":"Kartensicherungen","group.obstacle_photos":"Hindernisse","consumable.main_brush":"Hauptb\xFCrste","consumable.side_brush":"Seitenb\xFCrste","consumable.filter":"Filter","consumable.mop_pad":"Wischmopp","consumable.sensor_dirty":"Sensoren","consumable.wheel_dirty":"Rad","consumable.water_outlet_filter_dirty":"Wasserauslassfilter","consumable.onboard_dirty_water_tank":"Interner Schmutzwassertank","consumable.reset":"Zur\xFCcksetzen","consumable.reset_name":"{name} zur\xFCcksetzen","consumable.confirm":"{name} zur\xFCcksetzen?","consumable.left":"noch {h}","maint.all_good":"Alles in Ordnung","maint.replace_one":"Bald ersetzen: {name}","maint.due_many":"{n} Teile bald ersetzen","maint.next":"Als N\xE4chstes: {name}","maint.hours":"{n} h","maint.days":"etwa {n} Tage","rooms.customize":"Einstellungen pro Raum","rooms.customize_off":"Aktiviere die Einstellungen pro Raum, um Modus, Saugkraft und Wassermenge f\xFCr jeden Raum festzulegen.","rooms.hidden":"Ausgeblendet","rooms.order":"Reihenfolge","rooms.move_up":"Nach oben","rooms.move_down":"Nach unten","rooms.none":"Keine R\xE4ume auf dieser Karte","history.empty":"Noch keine Reinigungen","history.completed":"Abgeschlossen","history.interrupted":"Unterbrochen","history.show_map":"Karte anzeigen","history.hide_map":"Karte ausblenden","common.cancel":"Abbrechen","common.confirm":"Best\xE4tigen","common.on":"An","common.off":"Aus","common.none":"Keine","common.read_only":"Schreibgesch\xFCtzt","common.more_info":"Weitere Informationen","error.no_device":"W\xE4hle deinen Roboter im Karteneditor aus","error.not_found":"Kein Dreame-Roboter f\xFCr dieses Ger\xE4t gefunden","error.service":"Aktion fehlgeschlagen: {msg}","editor.device_id":"Roboter","editor.name":"Name","editor.icon":"Symbol","editor.color":"Farbe","editor.modes":"Reinigungsmodi","editor.default_mode":"Standardmodus","editor.rotate":"Zus\xE4tzliche Kartendrehung","editor.map_height":"Kartenh\xF6he (px, 0 = automatisch)","editor.show_path":"Reinigungsweg anzeigen","editor.show_restrictions":"Sperrzonen und virtuelle W\xE4nde anzeigen","editor.simplify_map":"Vereinfachte Vektorkarte","editor.show_room_labels":"Raumnamen anzeigen","wetness.dry":"Trocken","wetness.moist":"Feucht","wetness.wet":"Nass","sheet.schedule":"Zeitplan","editor.schedule_entity":"Zeitplanliste (To-do-Entit\xE4t)","editor.alarm_entity":"Alarmanlage","editor.alarm_motion_bypass_entity":"Bewegungssensor-Umgehung","schedule.every_day":"Jeden Tag","schedule.weekdays":"Werktags","schedule.weekends":"Wochenende","schedule.day_1":"Mo","schedule.day_2":"Di","schedule.day_3":"Mi","schedule.day_4":"Do","schedule.day_5":"Fr","schedule.day_6":"Sa","schedule.day_7":"So","schedule.today":"Heute","schedule.tomorrow":"Morgen","schedule.today_short":"Heute","schedule.tomorrow_short":"Morg.","schedule.target_shortcut":"Kurzbefehl","schedule.preset_current":"Aktuell","schedule.preset_custom":"Benutzerdef.","schedule.cg_routine":"Routine","schedule.cg_deep":"Tiefenreinigung","schedule.cm_sweeping":"Saugen","schedule.cm_mopping":"Wischen","schedule.cm_both":"Saugen & Wischen","schedule.cm_after":"Wischen nach Saugen","schedule.suc_quiet":"Leise","schedule.suc_standard":"Standard","schedule.suc_strong":"Stark","schedule.suc_turbo":"Turbo","schedule.cleaning_mode":"Reinigungsmodus","schedule.suction":"Saugstufe","schedule.wetness":"Feuchtigkeit","schedule.not_configured":"Keine Zeitplanliste verkn\xFCpft","schedule.not_configured_hint":"Verkn\xFCpfe eine lokale To-do-Entit\xE4t im Karteneditor f\xFCr Zeitpl\xE4ne.","schedule.next_run":"N\xE4chste Reinigung","schedule.none_active":"Kein aktiver Zeitplan","schedule.add":"Hinzuf\xFCgen","schedule.edit":"Bearbeiten","schedule.global_bypass_title":"Bewegungsmelder bei scharfem Alarm umgehen","schedule.global_bypass_sub":"Haust\xFCr bleibt scharf; automatisches Scharfschalten an der Station","schedule.bypass_active_now":"Bewegungsmelder f\xFCr Reinigung vor\xFCbergehend umgangen","schedule.empty_title":"Noch keine Zeitpl\xE4ne","schedule.empty_sub":"Tippe auf Hinzuf\xFCgen, um automatische Reinigungen zu planen.","schedule.badge_armed":"Alarm scharf","schedule.badge_disarmed":"Alarm aus","schedule.badge_motion":"Bewegung umgangen","schedule.native_title":"Dreame-App-Zeitpl\xE4ne","schedule.native_sub":"In der Dreamehome-App verwaltet","schedule.back":"Zur\xFCck","schedule.new_title":"Neuer Zeitplan","schedule.edit_title":"Zeitplan bearbeiten","schedule.section_when":"Wann","schedule.section_what":"Was reinigen","schedule.section_how":"Reinigungseinstellungen","schedule.section_safety":"Sicherheit und Alarm","schedule.time":"Uhrzeit","schedule.days":"Tage","schedule.floor":"Etage","schedule.require_dock":"Nur an der Ladestation","schedule.require_floor":"Nur auf Etage {floor}","schedule.alarm_condition":"Alarmbedingung","schedule.alarm_any":"Immer","schedule.alarm_armed":"Nur scharf","schedule.alarm_disarmed":"Nur unscharf","schedule.bypass_motion":"Bewegungsmelder bei scharfem Alarm ignorieren","schedule.bypass_motion_sub":"H\xE4lt den Au\xDFenbereich scharf und schaltet am Ende wieder scharf","schedule.save":"Speichern","schedule.test":"Jetzt testen","schedule.test_sent":"Testreinigung gestartet","schedule.delete":"L\xF6schen","map.active_floor":"Aktiv","editor.show_furniture":"M\xF6bel und Teppiche anzeigen","editor.show_obstacles":"Hindernisse anzeigen","editor.setting":"Einstellung","editor.station_actions":"Schaltfl\xE4chen","editor.station_actions_helper":"Ohne Auswahl werden die ersten vier angezeigt, die der Roboter hat.","group.about":"Info","about.version":"Version der Karte","about.firmware":"Roboter-Firmware","about.debug":"Debug-Infos","about.download":"Herunterladen","about.copy":"Kopieren","about.copied":"Debug-Infos kopiert","about.report":"Problem melden","about.debug_note":"Die Debug-Infos listen Entit\xE4ten, Zust\xE4nde und Einstellungen des Roboters auf, ohne Tokens, IP- und MAC-Adressen, E-Mail-Adressen oder Seriennummern. Sie enthalten die Raumnamen und ihre Position auf der Karte: Pr\xFCfe sie, bevor du sie an einen Bericht anh\xE4ngst.","obstacle.unknown":"Hindernis","obstacle.confidence":"{n} % Sicherheit","obstacle.ignored":"Ignoriert, der Roboter f\xE4hrt dar\xFCber","obstacle.ignore":"Hindernis ignorieren","obstacle.unignore":"Nicht mehr ignorieren","map.restore":"Wiederherstellen","map.restore_confirm":"{name} wiederherstellen?","map.temporary":"Tempor\xE4re Karte aktiv","map.save_temp":"Karte speichern","map.discard_temp":"Verwerfen","editor.hide":"Ausgeblendete Bereiche","editor.map_options":"Karte","editor.section.header":"Kopfzeile","editor.section.alerts":"Warnungen","editor.section.status":"Statusanzeigen","editor.section.map":"Karte","editor.section.modes":"Modusauswahl","editor.section.shortcuts":"Kurzbefehle","editor.section.quick":"Schnelleinstellungen","editor.section.actions":"Schaltfl\xE4chen","editor.section.menu":"Men\xFC"},an={"mode.all":"Toute la maison","mode.rooms":"Pi\xE8ces","mode.zone":"Zone","mode.spot":"Point","mode.goto":"Aller \xE0","hint.all":"Nettoie toutes les pi\xE8ces avec les r\xE9glages actuels","hint.rooms":"Touchez les pi\xE8ces \xE0 nettoyer, dans l'ordre","hint.zone":"Faites glisser sur la carte pour dessiner une zone","hint.zone_edit":"Faites glisser la zone ou son coin pour l'ajuster","hint.spot":"Touchez le point \xE0 nettoyer","hint.goto":"Touchez l'endroit o\xF9 le robot doit aller","action.start":"D\xE9marrer","action.pause":"Pause","action.resume":"Reprendre","action.stop":"Arr\xEAter","action.dock":"Base","action.locate":"Localiser","action.clean_rooms":"Nettoyer {n} pi\xE8ces","action.clean_room":"Nettoyer 1 pi\xE8ce","action.clean_zones":"Nettoyer {n} zones","action.clean_zone":"Nettoyer 1 zone","action.clean_spot":"Nettoyer ici","action.go_here":"Aller ici","action.clear":"Effacer la s\xE9lection","action.passes":"Passages","action.stain_cleaning":"Nettoyage de taches","map.zoom_in":"Zoom avant","map.zoom_out":"Zoom arri\xE8re","map.fit":"Ajuster la carte","map.loading":"Chargement de la carte","map.unavailable":"Carte non disponible","map.static_hint":"Activez la cam\xE9ra \xAB\xA0Donn\xE9es de la carte actuelle\xA0\xBB pour la carte interactive","map.delete_zone":"Supprimer la zone","map.edit_zone":"Redimensionner la zone (fl\xE8ches, Maj + fl\xE8ches pour la d\xE9placer)","map.max_zones":"{n} zones au maximum","status.battery":"Batterie","status.progress":"Progression","status.area":"Surface","status.time":"Dur\xE9e","status.room":"Pi\xE8ce","status.drying":"S\xE9chage","status.last_run":"Dernier nettoyage","status.offline":"Le robot est hors ligne","sheet.cleaning":"Nettoyage","sheet.rooms":"Pi\xE8ces","sheet.station":"Station","sheet.maintenance":"Entretien","sheet.settings":"Param\xE8tres","sheet.history":"Historique","sheet.remote":"T\xE9l\xE9commande","remote.hint":"Maintenez une fl\xE8che pour d\xE9placer le robot, rel\xE2chez-la pour l'arr\xEAter.","remote.forward":"Avancer","remote.back":"Reculer","remote.left":"Tourner \xE0 gauche","remote.right":"Tourner \xE0 droite","remote.stop":"Arr\xEAter","remote.fast":"Rapide","sheet.close":"Fermer","group.mode":"Mode","group.suction":"Aspiration","group.mopping":"Lavage des sols","group.route":"Itin\xE9raire","group.carpets":"Tapis","group.station_status":"\xC9tat","group.station_actions":"Actions","group.mop_washing":"Lavage de la serpilli\xE8re","group.drying":"S\xE9chage","group.emptying":"Vidage et eau","group.obstacles":"Obstacles et IA","group.charging":"Recharge","group.dnd":"Ne pas d\xE9ranger","group.voice":"Voix et lumi\xE8res","group.map":"Carte","group.system":"Syst\xE8me","group.other":"Autres","group.diagnostics":"Diagnostic","group.consumables":"Consommables","group.totals":"Totaux","group.order":"Ordre de nettoyage","group.room_settings":"R\xE9glages de la pi\xE8ce","group.shortcuts":"Raccourcis","group.schedule":"Programmation","group.runs":"Nettoyages r\xE9cents","group.cruising_runs":"Patrouilles r\xE9centes","group.saved_floors":"\xC9tages enregistr\xE9s","group.map_recovery":"Sauvegardes de la carte","group.obstacle_photos":"Obstacles","consumable.main_brush":"Brosse principale","consumable.side_brush":"Brosse lat\xE9rale","consumable.filter":"Filtre","consumable.mop_pad":"Serpilli\xE8re","consumable.sensor_dirty":"Capteurs","consumable.wheel_dirty":"Roue","consumable.water_outlet_filter_dirty":"Filtre de sortie d'eau","consumable.onboard_dirty_water_tank":"R\xE9servoir d'eau sale embarqu\xE9","consumable.reset":"R\xE9initialiser","consumable.reset_name":"R\xE9initialiser\xA0: {name}","consumable.confirm":"R\xE9initialiser\xA0: {name}\xA0?","consumable.left":"encore {h}","maint.all_good":"Tout est en ordre","maint.replace_one":"\xC0 remplacer bient\xF4t\xA0: {name}","maint.due_many":"{n} \xE9l\xE9ments \xE0 remplacer bient\xF4t","maint.next":"\xC0 suivre\xA0: {name}","maint.hours":"{n} h","maint.days":"environ {n} jours","rooms.customize":"R\xE9glages par pi\xE8ce","rooms.customize_off":"Activez les r\xE9glages par pi\xE8ce pour choisir le mode, l'aspiration et l'eau de chaque pi\xE8ce.","rooms.hidden":"Masqu\xE9e","rooms.order":"Ordre","rooms.move_up":"Monter dans l'ordre","rooms.move_down":"Descendre dans l'ordre","rooms.none":"Aucune pi\xE8ce sur cette carte","history.empty":"Aucun nettoyage pour l'instant","history.completed":"Termin\xE9","history.interrupted":"Interrompu","history.show_map":"Afficher la carte","history.hide_map":"Masquer la carte","common.cancel":"Annuler","common.confirm":"Confirmer","common.on":"Activ\xE9","common.off":"D\xE9sactiv\xE9","common.none":"Aucun","common.read_only":"Lecture seule","common.more_info":"Plus d'informations","error.no_device":"Choisissez votre robot dans l'\xE9diteur de la carte","error.not_found":"Aucun robot Dreame trouv\xE9 pour cet appareil","error.service":"\xC9chec de l'action\xA0: {msg}","editor.device_id":"Robot","editor.name":"Nom","editor.icon":"Ic\xF4ne","editor.color":"Couleur","editor.modes":"Modes de nettoyage","editor.default_mode":"Mode par d\xE9faut","editor.rotate":"Rotation suppl\xE9mentaire de la carte","editor.map_height":"Hauteur de la carte (px, 0 = automatique)","editor.show_path":"Afficher le trajet de nettoyage","editor.show_restrictions":"Afficher les zones interdites et les murs virtuels","editor.simplify_map":"Carte vectoris\xE9e simplifi\xE9e","editor.show_room_labels":"Afficher le nom des pi\xE8ces","wetness.dry":"Sec","wetness.moist":"Humide","wetness.wet":"Mouill\xE9","sheet.schedule":"Planning","editor.schedule_entity":"Liste de planning (entit\xE9 to-do)","editor.alarm_entity":"Panneau d'alarme","editor.alarm_motion_bypass_entity":"Option capteurs de mouvement","schedule.every_day":"Tous les jours","schedule.weekdays":"Semaine","schedule.weekends":"Week-end","schedule.day_1":"Lun","schedule.day_2":"Mar","schedule.day_3":"Mer","schedule.day_4":"Jeu","schedule.day_5":"Ven","schedule.day_6":"Sam","schedule.day_7":"Dim","schedule.today":"Aujourd'hui","schedule.tomorrow":"Demain","schedule.today_short":"Auj.","schedule.tomorrow_short":"Dem.","schedule.target_shortcut":"Raccourci","schedule.preset_current":"Actuels","schedule.preset_custom":"Personnalis\xE9","schedule.cg_routine":"Routine","schedule.cg_deep":"Profond","schedule.cm_sweeping":"Aspiration","schedule.cm_mopping":"Lavage","schedule.cm_both":"Aspirer & laver","schedule.cm_after":"Laver apr\xE8s aspiration","schedule.suc_quiet":"Silencieux","schedule.suc_standard":"Classique","schedule.suc_strong":"Fort","schedule.suc_turbo":"Turbo","schedule.cleaning_mode":"Mode de nettoyage","schedule.suction":"Aspiration","schedule.wetness":"Humidit\xE9","schedule.not_configured":"Aucune liste de planning associ\xE9e","schedule.not_configured_hint":"Associe une entit\xE9 to-do locale dans l'\xE9diteur de la carte pour activer le planning.","schedule.next_run":"Prochain nettoyage","schedule.none_active":"Aucune programmation active","schedule.add":"Ajouter","schedule.edit":"Modifier","schedule.global_bypass_title":"Ignorer les capteurs de mouvement si alarme active","schedule.global_bypass_sub":"La porte d'entr\xE9e reste arm\xE9e, r\xE9armement auto au retour sur la base","schedule.bypass_active_now":"Capteurs de mouvement suspendus pendant le nettoyage","schedule.empty_title":"Aucune programmation","schedule.empty_sub":"Appuie sur Ajouter pour planifier des nettoyages par jour, pi\xE8ce et mode.","schedule.badge_armed":"Alarme active","schedule.badge_disarmed":"Alarme coup\xE9e","schedule.badge_motion":"Mouvement ignor\xE9","schedule.native_title":"Plannings appli Dreame","schedule.native_sub":"G\xE9r\xE9s dans l'application Dreamehome","schedule.back":"Retour","schedule.new_title":"Nouvelle programmation","schedule.edit_title":"Modifier la programmation","schedule.section_when":"Quand","schedule.section_what":"Quoi nettoyer","schedule.section_how":"R\xE9glages de nettoyage","schedule.section_safety":"S\xE9curit\xE9s et alarme","schedule.time":"Heure","schedule.days":"Jours","schedule.floor":"\xC9tage","schedule.require_dock":"Uniquement si sur la base","schedule.require_floor":"Uniquement sur {floor}","schedule.alarm_condition":"Condition d'alarme","schedule.alarm_any":"Peu importe","schedule.alarm_armed":"Alarme activ\xE9e","schedule.alarm_disarmed":"Alarme d\xE9sactiv\xE9e","schedule.bypass_motion":"Ignorer les capteurs de mouvement si alarme active","schedule.bypass_motion_sub":"Garde la porte d'entr\xE9e arm\xE9e et r\xE9arme automatiquement \xE0 la fin","schedule.save":"Enregistrer","schedule.test":"Tester maintenant","schedule.test_sent":"Lancement du test envoy\xE9","schedule.delete":"Supprimer","map.active_floor":"Actif","editor.show_furniture":"Afficher les meubles et les tapis","editor.show_obstacles":"Afficher les obstacles","editor.setting":"R\xE9glage","editor.station_actions":"Boutons","editor.station_actions_helper":"Sans s\xE9lection, les quatre premiers dont dispose le robot sont affich\xE9s.","group.about":"\xC0 propos","about.version":"Version de la carte","about.firmware":"Firmware du robot","about.debug":"Infos de d\xE9bogage","about.download":"T\xE9l\xE9charger","about.copy":"Copier","about.copied":"Infos de d\xE9bogage copi\xE9es","about.report":"Signaler un probl\xE8me","about.debug_note":"Les infos de d\xE9bogage listent les entit\xE9s, \xE9tats et r\xE9glages du robot, sans jetons, adresses IP et MAC, e-mails ni num\xE9ros de s\xE9rie. Elles contiennent le nom des pi\xE8ces et leur position sur la carte\xA0: v\xE9rifiez-les avant de les joindre \xE0 un rapport.","obstacle.unknown":"Obstacle","obstacle.confidence":"Fiabilit\xE9 {n}\xA0%","obstacle.ignored":"Ignor\xE9, le robot passe dessus","obstacle.ignore":"Ignorer cet obstacle","obstacle.unignore":"Ne plus ignorer","map.restore":"Restaurer","map.restore_confirm":"Restaurer {name}\xA0?","map.temporary":"Carte temporaire active","map.save_temp":"Enregistrer","map.discard_temp":"Supprimer","editor.hide":"Sections masqu\xE9es","editor.map_options":"Carte","editor.section.header":"En-t\xEAte","editor.section.alerts":"Alertes","editor.section.status":"Indicateurs d'\xE9tat","editor.section.map":"Carte","editor.section.modes":"S\xE9lecteur de mode","editor.section.shortcuts":"Raccourcis","editor.section.quick":"R\xE9glages rapides","editor.section.actions":"Boutons","editor.section.menu":"Menu"},cn={"mode.all":"Toda la casa","mode.rooms":"Habitaciones","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Ir a","hint.all":"Limpia todas las habitaciones con los ajustes actuales","hint.rooms":"Toca las habitaciones que quieres limpiar, en orden","hint.zone":"Arrastra en el mapa para dibujar una zona","hint.zone_edit":"Arrastra la zona o su esquina para ajustarla","hint.spot":"Toca el punto que quieres limpiar","hint.goto":"Toca a d\xF3nde debe ir el robot","action.start":"Iniciar","action.pause":"Pausar","action.resume":"Reanudar","action.stop":"Detener","action.dock":"Base","action.locate":"Localizar","action.clean_rooms":"Limpiar {n} cuartos","action.clean_room":"Limpiar 1 cuarto","action.clean_zones":"Limpiar {n} zonas","action.clean_zone":"Limpiar 1 zona","action.clean_spot":"Limpiar aqu\xED","action.go_here":"Ir aqu\xED","action.clear":"Borrar selecci\xF3n","action.passes":"Pasadas","action.stain_cleaning":"Limpieza de manchas","map.zoom_in":"Acercar","map.zoom_out":"Alejar","map.fit":"Ajustar el mapa","map.loading":"Cargando el mapa","map.unavailable":"Mapa no disponible","map.static_hint":"Activa la c\xE1mara \xABDatos del mapa actual\xBB para el mapa interactivo","map.delete_zone":"Eliminar zona","map.edit_zone":"Cambiar el tama\xF1o de la zona (flechas, May\xFAs + flechas para moverla)","map.max_zones":"Como m\xE1ximo {n} zonas","status.battery":"Bater\xEDa","status.progress":"Progreso","status.area":"\xC1rea","status.time":"Tiempo","status.room":"Habitaci\xF3n","status.drying":"Secado","status.last_run":"\xDAltima limpieza","status.offline":"El robot est\xE1 sin conexi\xF3n","sheet.cleaning":"Limpieza","sheet.rooms":"Habitaciones","sheet.station":"Estaci\xF3n","sheet.maintenance":"Mantenimiento","sheet.settings":"Ajustes","sheet.history":"Historial","sheet.remote":"Control remoto","remote.hint":"Mant\xE9n pulsada una flecha para mover el robot y su\xE9ltala para detenerlo.","remote.forward":"Adelante","remote.back":"Atr\xE1s","remote.left":"Girar a la izquierda","remote.right":"Girar a la derecha","remote.stop":"Detener","remote.fast":"R\xE1pido","sheet.close":"Cerrar","group.mode":"Modo","group.suction":"Aspiraci\xF3n","group.mopping":"Fregado","group.route":"Ruta","group.carpets":"Alfombras","group.station_status":"Estado","group.station_actions":"Acciones","group.mop_washing":"Lavado de la mopa","group.drying":"Secado","group.emptying":"Vaciado y agua","group.obstacles":"Obst\xE1culos e IA","group.charging":"Carga","group.dnd":"No molestar","group.voice":"Voz y luces","group.map":"Mapa","group.system":"Sistema","group.other":"Otros","group.diagnostics":"Diagn\xF3stico","group.consumables":"Consumibles","group.totals":"Totales","group.order":"Orden de limpieza","group.room_settings":"Ajustes de la habitaci\xF3n","group.shortcuts":"Atajos","group.schedule":"Programaci\xF3n","group.runs":"Limpiezas recientes","group.cruising_runs":"Patrullas recientes","group.saved_floors":"Plantas guardadas","group.map_recovery":"Copias de seguridad del mapa","group.obstacle_photos":"Obst\xE1culos","consumable.main_brush":"Cepillo principal","consumable.side_brush":"Cepillo lateral","consumable.filter":"Filtro","consumable.mop_pad":"Mopa","consumable.sensor_dirty":"Sensores","consumable.wheel_dirty":"Rueda","consumable.water_outlet_filter_dirty":"Filtro de salida de agua","consumable.onboard_dirty_water_tank":"Dep\xF3sito interno de agua sucia","consumable.reset":"Restablecer","consumable.reset_name":"Restablecer {name}","consumable.confirm":"\xBFRestablecer {name}?","consumable.left":"quedan {h}","maint.all_good":"Todo en orden","maint.replace_one":"Cambiar pronto: {name}","maint.due_many":"{n} piezas por cambiar pronto","maint.next":"Siguiente: {name}","maint.hours":"{n} h","maint.days":"unos {n} d\xEDas","rooms.customize":"Ajustes por habitaci\xF3n","rooms.customize_off":"Activa los ajustes por habitaci\xF3n para elegir el modo, la succi\xF3n y el agua de cada habitaci\xF3n.","rooms.hidden":"Oculta","rooms.order":"Orden","rooms.move_up":"Subir en el orden","rooms.move_down":"Bajar en el orden","rooms.none":"No hay habitaciones en este mapa","history.empty":"Todav\xEDa no hay limpiezas","history.completed":"Completada","history.interrupted":"Interrumpida","history.show_map":"Mostrar el mapa","history.hide_map":"Ocultar el mapa","common.cancel":"Cancelar","common.confirm":"Confirmar","common.on":"Activado","common.off":"Desactivado","common.none":"Ninguno","common.read_only":"Solo lectura","common.more_info":"M\xE1s informaci\xF3n","error.no_device":"Elige tu robot en el editor de la tarjeta","error.not_found":"No se encontr\xF3 ning\xFAn robot Dreame para este dispositivo","error.service":"La acci\xF3n ha fallado: {msg}","editor.device_id":"Robot","editor.name":"Nombre","editor.icon":"Icono","editor.color":"Color","editor.modes":"Modos de limpieza","editor.default_mode":"Modo predeterminado","editor.rotate":"Rotaci\xF3n adicional del mapa","editor.map_height":"Altura del mapa (px, 0 = autom\xE1tica)","editor.show_path":"Mostrar el recorrido de limpieza","editor.show_restrictions":"Mostrar zonas prohibidas y paredes virtuales","editor.simplify_map":"Mapa vectorial simplificado","editor.show_room_labels":"Mostrar los nombres de las habitaciones","wetness.dry":"Seco","wetness.moist":"H\xFAmedo","wetness.wet":"Mojado","sheet.schedule":"Programaci\xF3n","editor.schedule_entity":"Lista de programaci\xF3n (to-do)","editor.alarm_entity":"Panel de alarma","editor.alarm_motion_bypass_entity":"Exclusi\xF3n sensores movimiento","schedule.every_day":"Todos los d\xEDas","schedule.weekdays":"Entre semana","schedule.weekends":"Fin de semana","schedule.day_1":"Lun","schedule.day_2":"Mar","schedule.day_3":"Mi\xE9","schedule.day_4":"Jue","schedule.day_5":"Vie","schedule.day_6":"S\xE1b","schedule.day_7":"Dom","schedule.today":"Hoy","schedule.tomorrow":"Ma\xF1ana","schedule.today_short":"Hoy","schedule.tomorrow_short":"Ma\xF1.","schedule.target_shortcut":"Atajo","schedule.preset_current":"Actuales","schedule.preset_custom":"Personalizado","schedule.cg_routine":"Rutina","schedule.cg_deep":"Profunda","schedule.cm_sweeping":"Aspirar","schedule.cm_mopping":"Fregar","schedule.cm_both":"Aspirar y fregar","schedule.cm_after":"Fregar tras aspirar","schedule.suc_quiet":"Silencioso","schedule.suc_standard":"Est\xE1ndar","schedule.suc_strong":"Fuerte","schedule.suc_turbo":"Turbo","schedule.cleaning_mode":"Modo de limpieza","schedule.suction":"Succi\xF3n","schedule.wetness":"Humedad","schedule.not_configured":"Sin lista vinculada","schedule.not_configured_hint":"Vincula una entidad to-do local en el editor de la tarjeta para programar limpiezas.","schedule.next_run":"Pr\xF3xima limpieza","schedule.none_active":"Sin programaci\xF3n activa","schedule.add":"A\xF1adir","schedule.edit":"Editar","schedule.global_bypass_title":"Ignorar sensores de movimiento si la alarma est\xE1 armada","schedule.global_bypass_sub":"La puerta sigue armada; rearmado autom\xE1tico al volver a la base","schedule.bypass_active_now":"Sensores de movimiento suspendidos durante la limpieza","schedule.empty_title":"Sin programaciones","schedule.empty_sub":"Pulsa A\xF1adir para programar limpiezas autom\xE1ticas por d\xEDa, habitaci\xF3n y modo.","schedule.badge_armed":"Alarma activa","schedule.badge_disarmed":"Alarma apagada","schedule.badge_motion":"Sin movimiento","schedule.native_title":"Programaciones app Dreame","schedule.native_sub":"Gestionadas en la app Dreamehome","schedule.back":"Volver","schedule.new_title":"Nueva programaci\xF3n","schedule.edit_title":"Editar programaci\xF3n","schedule.section_when":"Cu\xE1ndo","schedule.section_what":"Qu\xE9 limpiar","schedule.section_how":"Ajustes de limpieza","schedule.section_safety":"Seguridad y alarma","schedule.time":"Hora","schedule.days":"D\xEDas","schedule.floor":"Planta","schedule.require_dock":"Solo si est\xE1 en la base","schedule.require_floor":"Solo en {floor}","schedule.alarm_condition":"Condici\xF3n de alarma","schedule.alarm_any":"Siempre","schedule.alarm_armed":"Solo armada","schedule.alarm_disarmed":"Solo desarmada","schedule.bypass_motion":"Ignorar sensores de movimiento si la alarma est\xE1 armada","schedule.bypass_motion_sub":"Mantiene el per\xEDmetro armado y rearma los sensores al terminar","schedule.save":"Guardar","schedule.test":"Probar ahora","schedule.test_sent":"Limpieza de prueba iniciada","schedule.delete":"Eliminar","map.active_floor":"Activo","editor.show_furniture":"Mostrar muebles y alfombras","editor.show_obstacles":"Mostrar obst\xE1culos","editor.setting":"Ajuste","editor.station_actions":"Botones","editor.station_actions_helper":"Sin selecci\xF3n, se muestran los cuatro primeros que tiene el robot.","group.about":"Acerca de","about.version":"Versi\xF3n de la tarjeta","about.firmware":"Firmware del robot","about.debug":"Datos de depuraci\xF3n","about.download":"Descargar","about.copy":"Copiar","about.copied":"Informaci\xF3n de depuraci\xF3n copiada","about.report":"Informar de un problema","about.debug_note":"La informaci\xF3n de depuraci\xF3n incluye las entidades, los estados y los ajustes del robot, sin tokens, direcciones IP y MAC, correos electr\xF3nicos ni n\xFAmeros de serie. Incluye los nombres de las habitaciones y su posici\xF3n en el mapa: rev\xEDsala antes de adjuntarla a un informe.","obstacle.unknown":"Obst\xE1culo","obstacle.confidence":"Confianza del {n}%","obstacle.ignored":"Ignorado, el robot pasa por encima","obstacle.ignore":"Ignorar obst\xE1culo","obstacle.unignore":"Dejar de ignorar","map.restore":"Restaurar","map.restore_confirm":"\xBFRestaurar {name}?","map.temporary":"Mapa temporal activo","map.save_temp":"Guardar mapa","map.discard_temp":"Descartar","editor.hide":"Secciones ocultas","editor.map_options":"Mapa","editor.section.header":"Encabezado","editor.section.alerts":"Alertas","editor.section.status":"Indicadores de estado","editor.section.map":"Mapa","editor.section.modes":"Selector de modo","editor.section.shortcuts":"Atajos","editor.section.quick":"Ajustes r\xE1pidos","editor.section.actions":"Botones","editor.section.menu":"Men\xFA"},ki={en:Rt,it:sn,de:rn,fr:an,es:cn};function Si(t){return t?.locale?.language||t?.language||"en"}function Tt(t,o){return Si(t).split("-")[0]==="de"?o:o.toLowerCase()}function T(t,o,e){let i=Si(t),s=(ki[i]||ki[i.split("-")[0]]||Rt)[o]??Rt[o]??o;if(e)for(let[r,c]of Object.entries(e))s=s.replace(`{${r}}`,String(c));return s}var E="dreame_vacuum",ln=/_room_(\d+)_/,dn=new Set(["unavailable","unknown",""]),F=new Set(["cleaning","returning","paused"]);function We(t){let o=t?.attributes.selected_map_id??t?.attributes.selected_map;return o==null||o===""?void 0:String(o)}function y(t){return!!t&&!dn.has(t.state)}function le(t){return t.charAt(0).toUpperCase()+t.slice(1).replace(/_/g," ")}function U(t){if(!y(t)||t.attributes.restored)return!1;let o=t.attributes.options;return!(Array.isArray(o)&&(o.length===0||o.length===1&&o[0]==="unavailable"))}function Ct(t,o,e){let i=t.states[o],n=t.states[e],s=r=>r?(y(r)?2:0)+(r.attributes.restored?0:1):-1;return s(i)>s(n)}function Ze(t,o){return t.entities!==o.entities||t.devices!==o.devices||t.locale!==o.locale||t.language!==o.language||t.formatEntityState!==o.formatEntityState}function un(t,o){if(o.device_id)return o.device_id;if(o.entity)return t.entities?.[o.entity]?.device_id??void 0}function de(t,o){let e=un(t,o),i=e?t.devices?.[e]:void 0,n={deviceId:e,deviceName:i?.name_by_user||i?.name||"",global:new Map,rooms:new Map,all:[]};if(!e)return o.entity&&(n.vacuum=o.entity),n;for(let s of Object.values(t.entities||{})){if(s.device_id!==e)continue;let r=s.entity_id;n.all.push(r);let c=r.split(".")[0],a=s.translation_key||(c==="vacuum"?"vacuum":void 0);if(c==="vacuum"){(!n.vacuum||Ct(t,r,n.vacuum))&&(n.vacuum=r);continue}if(!a)continue;let d=`${c}.${a}`,l=c!=="camera"?ln.exec(r):null;if(l){let p=Number(l[1]),g=n.rooms.get(p);g||n.rooms.set(p,g=new Map),(!g.has(d)||Ct(t,r,g.get(d)))&&g.set(d,r)}else(!n.global.has(d)||Ct(t,r,n.global.get(d)))&&n.global.set(d,r)}return!n.vacuum&&o.entity&&(n.vacuum=o.entity),n.all.sort(),n}function zi(t){return Object.values(t.entities||{}).find(e=>e.platform===E&&e.entity_id.startsWith("vacuum.")&&e.device_id)?.device_id??void 0}function Ei(t){let o=/github\.com\/[^/]+\/dreame-vacuum(?:[/?#]|$)/i,i=Object.values(t.states).find(n=>n.entity_id.startsWith("update.")&&(String(n.attributes.entity_picture??"").includes(`/${E}/icon`)||o.test(String(n.attributes.release_url??""))))?.attributes.installed_version;return typeof i=="string"?i:void 0}function ue(t,o,e){if(!t)return"";let i=String(t.attributes.friendly_name??t.entity_id),n=o.trim();return n&&i.startsWith(n)&&(i=i.slice(n.length).trim()),e&&i.endsWith(e)&&(i=i.slice(0,-e.length).trim()),i||(i=String(t.attributes.friendly_name??t.entity_id)),i.charAt(0).toUpperCase()+i.slice(1)}var pn=new Set(["","mdi:home-outline","mdi:home","mdi:foot-print"]),mn=[[/\b(wc|w\.c\.|toilettes?|toilets?|restroom|lavatory)\b/,"mdi:toilet"],[/\b(salle de bains?|sdb|douche|shower|bathroom|bath|badezimmer|bagno|bano)\b/,"mdi:bathtub-outline"],[/\b(dressing|wardrobe|closet|walk[- ]?in|placard|penderie|ankleide|cabina armadio|vestidor)\b/,"mdi:wardrobe-outline"],[/\b(chambre|bedroom|suite|schlafzimmer|camera da letto|dormitorio|habitacion)\b/,"mdi:bed-outline"],[/\b(couloir|hallway|corridor|hall|entree|entry|foyer|palier|flur|corridoio|pasillo)\b/,"mdi:door-open"],[/\b(mezzanine|escalier|stairs?|landing|loft|treppe|soppalco|entresuelo)\b/,"mdi:stairs"],[/\b(cuisine|kitchen|kuche|cucina|cocina)\b/,"mdi:chef-hat"],[/\b(salle a manger|dining|esszimmer|sala da pranzo|comedor)\b/,"mdi:table-furniture"],[/\b(sejour|salon|living|lounge|wohnzimmer|soggiorno)\b/,"mdi:sofa-outline"],[/\b(bureau|office|study|arbeitszimmer|studio|despacho)\b/,"mdi:desk"],[/\b(buanderie|laundry|cellier|lingerie|utility|waschkuche|lavanderia|lavadero)\b/,"mdi:washing-machine"],[/\b(garage|atelier|workshop|werkstatt|taller)\b/,"mdi:garage"],[/\b(balcon|balcony|terrasse|terrace|patio|veranda|balkon|terraza)\b/,"mdi:balcony"],[/\b(cave|sous[- ]?sol|basement|cellar|keller|cantina|sotano)\b/,"mdi:home-floor-b"],[/\b(jeux|playroom|nursery|kinderzimmer|bebe)\b/,"mdi:teddy-bear"]];function Nt(t,o){let e=typeof o=="string"?o.trim():"",i=t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();if(e==="mdi:toilet"&&/\b(salle de bains?|sdb|douche|shower|bathroom|bath|badezimmer|bagno|bano)\b/.test(i))return"mdi:bathtub-outline";if(!pn.has(e))return e;for(let[n,s]of mn)if(n.test(i))return s;return e||void 0}function pe(t,o,e){let i=(o.vacuum?t.states[o.vacuum]?.attributes:void 0)??{},n=i.rooms,s;return n&&typeof n=="object"&&!Array.isArray(n)?s=n[i.selected_map]??Object.values(n)[0]:Array.isArray(n)&&(s=n),!s?.length&&e&&(s=e),(s??[]).filter(r=>Number.isFinite(Number(r.id))).map(r=>{let c=Number(r.id),a=String(r.name??`#${c}`),d=o.rooms.get(c)?.get("select.visibility");return{id:c,name:a,icon:Nt(a,r.icon),hidden:d?t.states[d]?.state==="hidden":!1}})}function O(t,o,e){if(t.kind==="vector")return[(o+32768)/10,6554-(e+32768)/10];let[i,n,s,r,c,a]=t.affine;return[i*o+n*e+s,r*o+c*e+a]}function me(t,o,e){if(t.kind==="vector")return[Math.round(o*10-32768),Math.round((6554-e)*10-32768)];let[i,n,s,r,c,a]=t.affine,d=i*c-n*r;if(!d)return[0,0];let l=o-s,p=e-a;return[Math.round((c*l-n*p)/d),Math.round((i*p-r*l)/d)]}function Ot(t,o){return[[o[0],o[1]],[o[2],o[1]],[o[2],o[3]],[o[0],o[3]]].flatMap(([i,n])=>O(t,i,n))}function Dt(t,o,e){let i=me(t,o[0],o[1]),n=me(t,e[0],e[1]);return[Math.min(i[0],n[0]),Math.min(i[1],n[1]),Math.max(i[0],n[0]),Math.max(i[1],n[1])]}function It(t,o,e=0){let i=(r,c)=>Math.abs(c-r)>=e?c:r+(c>=r?e:-e),n=i(t[0],o[0]),s=i(t[1],o[1]);return[Math.min(t[0],n),Math.min(t[1],s),Math.max(t[0],n),Math.max(t[1],s)]}function Ni(t,o){for(let e=t.length-1;e>=0;e--){let i=t[e];if(o[0]>=i[0]&&o[0]<=i[2]&&o[1]>=i[1]&&o[1]<=i[3])return e}return-1}function hn(t){if(!Array.isArray(t)||t.length<3)return;let[o,e,i]=t,n=[[o.vacuum.x,o.vacuum.y,1],[e.vacuum.x,e.vacuum.y,1],[i.vacuum.x,i.vacuum.y,1]],s=f=>f[0][0]*(f[1][1]*f[2][2]-f[1][2]*f[2][1])-f[0][1]*(f[1][0]*f[2][2]-f[1][2]*f[2][0])+f[0][2]*(f[1][0]*f[2][1]-f[1][1]*f[2][0]),r=s(n);if(!r)return;let c=f=>[0,1,2].map(b=>s(n.map((_,x)=>_.map((M,A)=>A===b?f[x]:M)))/r),[a,d,l]=c([o.map.x,e.map.x,i.map.x]),[p,g,h]=c([o.map.y,e.map.y,i.map.y]);return[a,d,l,p,g,h]}function gn(t,o){let e=[137,80,78,71,13,10,26,10];for(let s=0;s<8;s++)if(t[s]!==e[s])throw new Error("Not a PNG image");let i=new DataView(t.buffer,t.byteOffset,t.byteLength),n=8;for(;n+8<=t.length;){let s=i.getUint32(n),r=String.fromCharCode(...t.subarray(n+4,n+8)),c=t.subarray(n+8,n+8+s);if(n+=12+s,r==="IEND")break;if(r!=="zTXt"&&r!=="tEXt")continue;let a=c.indexOf(0);if(!(a<0||String.fromCharCode(...c.subarray(0,a))!==o))return r==="zTXt"?{data:c.subarray(a+2),compressed:!0}:{data:c.subarray(a+1),compressed:!1}}}async function fn(t){let o=new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(o).arrayBuffer())}async function Hi(t){let o=gn(t,"ValetudoMap");if(!o)throw new Error("No ValetudoMap data in the image");let e=o.compressed?await fn(o.data):o.data;return wn(JSON.parse(new TextDecoder().decode(e)))}function bn(t){let o=[],e=t.compressedPixels;if(Array.isArray(e)&&e.length){for(let s=0;s+2<e.length;s+=3)e[s+2]>0&&o.push([e[s],e[s+1],e[s+2]]);return o}let i=t.pixels;if(!Array.isArray(i))return o;let n=[];for(let s=0;s+1<i.length;s+=2)n.push([i[s],i[s+1]]);n.sort((s,r)=>s[1]-r[1]||s[0]-r[0]);for(let[s,r]of n){let c=o[o.length-1];c&&c[1]===r&&c[0]+c[2]===s?c[2]++:c&&c[1]===r&&s<c[0]+c[2]||o.push([s,r,1])}return o}function He(t){let o=[...t].sort((n,s)=>n[1]-s[1]||n[0]-s[0]),e=new Map,i=[];for(let[n,s,r]of o){let c=`${n}:${r}`,a=e.get(c);if(a&&a.y+a.h===s)a.h++;else{let d={x:n,y:s,n:r,h:1};e.set(c,d),i.push(d)}}return i.map(n=>`M${n.x} ${n.y}h${n.n}v${n.h}h${-n.n}z`).join("")}var Mi=(t,o)=>(t+32768)*65536+(o+32768);function _n(t,o,e){let i=e[0]-o[0],n=e[1]-o[1],s=i*i+n*n;if(s===0)return(t[0]-o[0])**2+(t[1]-o[1])**2;let r=Math.max(0,Math.min(1,((t[0]-o[0])*i+(t[1]-o[1])*n)/s)),c=o[0]+r*i,a=o[1]+r*n;return(t[0]-c)**2+(t[1]-a)**2}function Xe(t,o){if(t.length<=2)return t;let e=t[0],i=t[t.length-1],n=-1,s=0;for(let r=1;r<t.length-1;r++){let c=_n(t[r],e,i);c>n&&(n=c,s=r)}if(n>o){let r=Xe(t.slice(0,s+1),o),c=Xe(t.slice(s),o);return[...r.slice(0,-1),...c]}return[e,i]}function Ai(t){let o=t.length;if(o<3)return t;let e=[];for(let i=0;i<o;i++){let n=t[(i-1+o)%o],s=t[i],r=t[(i+1)%o];(s[0]-n[0])*(r[1]-s[1])-(s[1]-n[1])*(r[0]-s[0])!==0&&e.push(s)}return e}function Ri(t,o){let e=Ai(t);if(e.length<=4||o<=0)return e;let i=1,n=-1;for(let d=1;d<e.length;d++){let l=(e[d][0]-e[0][0])**2+(e[d][1]-e[0][1])**2;l>n&&(n=l,i=d)}let s=o*o,r=Xe(e.slice(0,i+1),s),c=Xe([...e.slice(i),e[0]],s),a=Ai([...r.slice(0,-1),...c.slice(0,-1)]);return a.length>=3?a:e}function Ti(t){let o=0;for(let e=0;e<t.length;e++){let[i,n]=t[e],[s,r]=t[(e+1)%t.length];o+=i*r-s*n}return o/2}function vn(t,o=.5){let e=[];for(let s of t){let r=e[e.length-1];(!r||Math.hypot(s[0]-r[0],s[1]-r[1])>=o)&&e.push([s[0],s[1]])}for(;e.length>1&&Math.hypot(e[0][0]-e[e.length-1][0],e[0][1]-e[e.length-1][1])<o;)e.pop();if(e.length<3)return e;let i=[],n=e.length;for(let s=0;s<n;s++){let r=e[(s-1+n)%n],c=e[s],a=e[(s+1)%n],d=c[0]-r[0],l=c[1]-r[1],p=a[0]-c[0],g=a[1]-c[1];Math.abs(d*g-l*p)/Math.max(1e-6,Math.hypot(d,l)*Math.hypot(p,g))>.02&&i.push(c)}return i.length>=3?i:e}function yn(t,o=.12,e=1.5){let i=t.map(([s,r])=>[s,r]),n=i.length;if(n<3)return i;for(let s=0;s<2;s++)for(let r=0;r<n;r++){let c=i[r],a=i[(r+1)%n],d=Math.abs(a[0]-c[0]),l=Math.abs(a[1]-c[1]);if(!(Math.hypot(d,l)<3)){if(l>0&&l<=d*o&&l<=e){let p=(c[1]+a[1])/2;c[1]=p,a[1]=p}else if(d>0&&d<=l*o&&d<=e){let p=(c[0]+a[0])/2;c[0]=p,a[0]=p}}}return vn(i,.5)}function xn(t,o){let e=s=>Number.isInteger(s)?String(s):String(Math.round(s*10)/10),i=t.length;if(o<=0||i<3)return`M${e(t[0][0])} ${e(t[0][1])}${t.slice(1).map(([s,r])=>`L${e(s)} ${e(r)}`).join("")}Z`;let n="";for(let s=0;s<i;s++){let r=t[(s-1+i)%i],c=t[s],a=t[(s+1)%i],d=c[0]-r[0],l=c[1]-r[1],p=a[0]-c[0],g=a[1]-c[1],h=Math.hypot(d,l),f=Math.hypot(p,g),b=Math.min(o,h*.35,f*.35);if(b<.25)n+=s===0?`M${e(c[0])} ${e(c[1])}`:`L${e(c[0])} ${e(c[1])}`;else{let _=c[0]-d/h*b,x=c[1]-l/h*b,M=c[0]+p/f*b,A=c[1]+g/f*b;n+=s===0?`M${e(_)} ${e(x)}`:`L${e(_)} ${e(x)}`,n+=`Q${e(c[0])} ${e(c[1])} ${e(M)} ${e(A)}`}}return`${n}Z`}function Ht(t,o={}){if(!t.length)return"";let e=o.denoise??!0,i=o.epsilon??1.35,n=o.minArea??12,s=o.minHoleArea??50,r=o.snapOrtho??!0,c=o.cornerRadius??0,a=1/0,d=1/0,l=-1/0,p=-1/0;for(let[v,w,$]of t)v<a&&(a=v),w<d&&(d=w),v+$>l&&(l=v+$),w+1>p&&(p=w+1);let g=l-a+2,h=p-d+2;if(g*h>4e6)return He(t);let f=new Uint8Array(g*h),b=(v,w)=>w*g+v;for(let[v,w,$]of t){let S=(w-d+1)*g+(v-a+1);f.fill(1,S,S+$)}if(e){let v=new Uint8Array(g*h);v.set(f);for(let w=1;w<h-1;w++)for(let $=1;$<g-1;$++){let k=b($,w);if(f[k])continue;f[k-1]+f[k+1]+f[k-g]+f[k+g]>=3&&(v[k]=1)}f.set(v);for(let w=1;w<h-1;w++)for(let $=1;$<g-1;$++){let k=b($,w);if(!f[k])continue;f[k-1]+f[k+1]+f[k-g]+f[k+g]<=1&&(v[k]=0)}f.set(v)}else for(let v=1;v<h-1;v++)for(let w=1;w<g-1;w++){let $=b(w,v);if(!f[$])continue;f[$-1]+f[$+1]+f[$-g]+f[$+g]+f[$-g-1]+f[$-g+1]+f[$+g-1]+f[$+g+1]===0&&(f[$]=0)}let _=new Map,x=(v,w,$,k)=>{let S=Mi(v,w),R=_.get(S);R||_.set(S,R=[]),R.push([$,k])};for(let v=1;v<h-1;v++){let w=v-1+d;for(let $=1;$<g-1;$++){let k=b($,v);if(!f[k])continue;let S=$-1+a;f[k-g]||x(S,w,S+1,w),f[k+1]||x(S+1,w,S+1,w+1),f[k+g]||x(S+1,w+1,S,w+1),f[k-1]||x(S,w+1,S,w)}}let M=[];for(let[v,w]of _)for(;w.length;){let $=v%65536-32768,k=Math.floor(v/65536)-32768,S=w.pop(),R=[[k,$]],H=k,W=$,I=S[0],L=S[1],Io=0;for(;(I!==k||L!==$)&&Io++<5e5;){R.push([I,L]);let ze=_.get(Mi(I,L));if(!ze||!ze.length)break;let oi=0;if(ze.length>1){let qo=I-H,Vo=L-W,ni=ze.findIndex(([jo,Uo])=>qo*(Uo-L)-Vo*(jo-I)>0);oi=ni>=0?ni:0}let[Lo,Fo]=ze.splice(oi,1)[0];H=I,W=L,I=Lo,L=Fo}R.length>=3&&M.push(R)}if(!M.length)return He(t);let A=M.map(v=>{let w=Ti(v),$=w<0,k=Math.abs(w),S=Ri(v,i);return r&&S.length>=3&&(S=yn(S),i>0&&(S=Ri(S,i*.55))),{pts:S,isHole:$,area:Math.max(k,Math.abs(Ti(S)))}}).filter(v=>v.pts.length>=3),G=A.filter(v=>v.isHole?v.area>=s:v.area>=n),re=A.filter(v=>!v.isHole);return(G.some(v=>!v.isHole)?G:(re.length?re:A).sort((v,w)=>w.area-v.area).slice(0,1)).map(({pts:v})=>xn(v,c)).join("")}function wn(t){if(!t||!Array.isArray(t.layers))throw new Error("Invalid map data");let o=Number(t.pixelSize)||5,e={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},i=(b,_)=>{e.minX=Math.min(e.minX,b),e.minY=Math.min(e.minY,_),e.maxX=Math.max(e.maxX,b),e.maxY=Math.max(e.maxY,_)},n="",s="",r=[],c=[],a=[];for(let b of t.layers){let _=bn(b);if(_.length){for(let[x,M,A]of _)i(x*o,M*o),i((x+A)*o,(M+1)*o);if(b.type==="floor")n+=He(_),r.push(..._);else if(b.type==="wall")s+=He(_),c.push(..._);else if(b.type==="segment"){let x=Number(b.metaData?.segmentId);if(!Number.isFinite(x))continue;let M=new Map,A=0,G=0,re=0,qe=1/0,v=1/0,w=-1/0,$=-1/0;for(let[S,R,H]of _){let W=M.get(R);W||M.set(R,W=[]),W.push([S,H]),A+=(S+H/2)*H,G+=(R+.5)*H,re+=H,qe=Math.min(qe,S),v=Math.min(v,R),w=Math.max(w,S+H),$=Math.max($,R+1)}let k=[A/re*o,G/re*o];if(!Oi(M,k[0]/o,k[1]/o)){let S=Math.round((v+$)/2),R=kn(M,S);if(R){let[H,W]=R.runs.reduce((I,L)=>L[1]>I[1]?L:I);k=[(H+W/2)*o,(R.y+.5)*o]}}a.push({id:x,name:b.metaData?.name??void 0,d:He(_),smoothD:Ht(_,{denoise:!0,epsilon:1.35,minArea:12,minHoleArea:50,snapOrtho:!0,cornerRadius:0}),rows:M,mid:k,size:[(w-qe)*o,($-v)*o]})}}}let d=b=>b&&b.points?.length>=2?{x:b.points[0],y:b.points[1],angle:Number(b.metaData?.angle)||0}:void 0,l=Array.isArray(t.entities)?t.entities:[],p=d(l.find(b=>b.type==="robot_position")),g=d(l.find(b=>b.type==="charger_location"));p&&i(p.x,p.y),g&&i(g.x,g.y);let h=(b,_=0)=>l.filter(x=>x.type===b&&Array.isArray(x.points)&&x.points.length>=_).map(x=>x.points),f=h("path").map($n).filter(b=>b.length>=4);return Number.isFinite(e.minX)||Object.assign(e,{minX:0,minY:0,maxX:100,maxY:100}),a.sort((b,_)=>b.id-_.id),{kind:"vector",pixelSize:o,rotation:Sn(360-(Number(t.metaData?.rotation)||0)),floor:n,walls:s,smoothFloor:Ht(r,{denoise:!0,epsilon:1.35,minArea:12,minHoleArea:50,snapOrtho:!0,cornerRadius:0}),smoothWalls:Ht(c,{denoise:!1,epsilon:1.1,minArea:12,minHoleArea:50,snapOrtho:!0,cornerRadius:0}),segments:a,robot:p,charger:g,paths:f,noGo:h("no_go_area",6),noMop:h("no_mop_area",6),virtualWalls:h("virtual_wall",4),activeZones:h("active_zone",6),bounds:e}}function $n(t){let o=[];for(let e=0;e+1<t.length;e+=2){let i=t[e],n=t[e+1];!Number.isFinite(i)||!Number.isFinite(n)||o.length>=2&&o[o.length-2]===i&&o[o.length-1]===n||o.push(i,n)}return o}function Pi(t){let o="";for(let e of t){let i=e.length&-2;if(!(i<4)){o+=`M${e[0]} ${e[1]}L`;for(let n=2;n<i;n+=2)o+=(n>2?" ":"")+`${e[n]} ${e[n+1]}`}}return o}function kn(t,o){let e;for(let[i,n]of t)(!e||Math.abs(i-o)<Math.abs(e.y-o))&&(e={y:i,runs:n});return e}function Oi(t,o,e){return!!t.get(Math.floor(e))?.some(([n,s])=>o>=n&&o<n+s)}function Di(t,o,e){if(t.kind==="vector"){let r=o/t.pixelSize,c=e/t.pixelSize;return t.segments.find(a=>Oi(a.rows,r,c))?.id}let[i,n]=me(t,o,e),s=t.rooms.filter(r=>i>=r.box[0]&&i<=r.box[2]&&n>=r.box[1]&&n<=r.box[3]);return s.sort((r,c)=>(r.box[2]-r.box[0])*(r.box[3]-r.box[1])-(c.box[2]-c.box[0])*(c.box[3]-c.box[1])),s[0]?.id}function Sn(t){return(Math.round((Number(t)||0)/90)*90%360+360)%360}function Ii(t,o,e,i){let n=hn(t.calibration_points);if(!n)return;let s={kind:"image",url:o,width:e,height:i,rotation:0,affine:n,rooms:[],bounds:{minX:0,minY:0,maxX:e,maxY:i}},r=t.rooms&&typeof t.rooms=="object"?Object.values(t.rooms):[];for(let a of r){let d=Number(a.room_id??a.id);if(!Number.isFinite(d)||![a.x0,a.y0,a.x1,a.y1].every(Number.isFinite))continue;let l=[Math.min(a.x0,a.x1),Math.min(a.y0,a.y1),Math.max(a.x0,a.x1),Math.max(a.y0,a.y1)],p=Number.isFinite(a.x)?a.x:(l[0]+l[2])/2,g=Number.isFinite(a.y)?a.y:(l[1]+l[3])/2;s.rooms.push({id:d,box:l,mid:O(s,p,g)})}let c=t.vacuum_position;if(c&&Number.isFinite(c.x)){let[a,d]=O(s,c.x,c.y);s.robot={x:a,y:d,angle:0}}return s}var C=t=>typeof t=="number"&&Number.isFinite(t)?t:Number(t);function Li(t,o,e,i,n){let s=n*Math.PI/180,r=Math.cos(s),c=Math.sin(s);return[[-e/2,-i/2],[e/2,-i/2],[e/2,i/2],[-e/2,i/2]].map(([a,d])=>[t+a*r-d*c,o+a*c+d*r])}function Fi(t){return(Array.isArray(t?.furnitures)?t.furnitures:[]).map(e=>({x:C(e.x),y:C(e.y),w:C(e.width),h:C(e.height),angle:C(e.angle)||0,type:e.type?String(e.type):void 0})).filter(e=>[e.x,e.y,e.w,e.h].every(Number.isFinite)&&e.w>0&&e.h>0)}var Ye=50;function Pt(t){return(Array.isArray(t)?t:[]).map(e=>[e.x0,e.y0,e.x1,e.y1,e.x2,e.y2,e.x3,e.y3].map(C)).filter(e=>e.every(Number.isFinite))}function Ci(t){let o=t.filter((i,n)=>n%2===0),e=t.filter((i,n)=>n%2===1);return[Math.min(...o),Math.min(...e),Math.max(...o),Math.max(...e)]}function qi(t){let o=Pt(t?.deleted_carpets).map(Ci),e=Pt(t?.detected_carpets).filter(i=>{let[n,s,r,c]=Ci(i);return!o.some(a=>n>=a[0]-Ye&&s>=a[1]-Ye&&r<=a[2]+Ye&&c<=a[3]+Ye)});return[...Pt(t?.carpets),...e]}var Pe={passableThresholds:[],impassableThresholds:[],ramps:[],curtains:[]};function Ge(t){let o=Array.isArray(t)?t:[],e=[];for(let i of o){if(!i||typeof i!="object")continue;if(Array.isArray(i)){let c=i.map(C);c.length>=8&&c.slice(0,8).every(Number.isFinite)?e.push({kind:"area",points:c.slice(0,8)}):c.length>=4&&c.slice(0,4).every(Number.isFinite)&&e.push({kind:"line",points:c.slice(0,4)});continue}let n=i,s=[n.x0,n.y0,n.x1,n.y1,n.x2,n.y2,n.x3,n.y3].map(C);if(s.every(Number.isFinite)){e.push({kind:"area",points:s});continue}let r=[n.x0,n.y0,n.x1,n.y1].map(C);r.every(Number.isFinite)&&e.push({kind:"line",points:r})}return e}function Vi(t){return t?{passableThresholds:Ge(t.passable_thresholds),impassableThresholds:Ge(t.impassable_thresholds),ramps:Ge(t.ramps),curtains:Ge(t.curtains)}:Pe}function ji(t){let o=t?.obstacles&&typeof t.obstacles=="object"?Object.entries(t.obstacles):[],e=Object.entries(t?.obstacle_picture??{});return o.map(([i,n])=>({id:i,x:C(n.x),y:C(n.y),type:n.type?String(n.type):void 0,room:n.room?String(n.room):void 0,possibility:Number.isFinite(C(n.possibility))?C(n.possibility):void 0,ignored:/ignored/i.test(String(n.ignore_status??""))&&!/not ignored/i.test(String(n.ignore_status??"")),picture:e.find(([s])=>s.split(":")[0].trim()===i)?.[1]})).filter(i=>Number.isFinite(i.x)&&Number.isFinite(i.y))}function zn(t,o){if(t.segments.length!==o.segments.length)return!1;for(let e=0;e<t.segments.length;e++)if(t.segments[e].id!==o.segments[e].id)return!1;return Math.abs(t.bounds.minX-o.bounds.minX)<100&&Math.abs(t.bounds.maxY-o.bounds.maxY)<100}var Je=class{constructor(o,e=2500,i=15e3,n=5e3){this.onChange=o;this.minInterval=e;this.fetchTimeout=i;this.retryDelay=n;this.loading=!1;this.keepPath=!1;this.nextAllowed=0;this.disposed=!1}update(o,e,i=e,n=!1){if(this.disposed=!1,this.hass=o,this.keepPath=n,!e){this._cancelPending(),this.loadedKey=void 0,(this.map||this.error||this.loading)&&(this.map=void 0,this.error=void 0,this.loading=!1,this.onChange());return}let s=i||e;s===this.loadedKey||s===this.inflight||s===this.queued?.key||(this.queued={url:e,key:s},this.schedule())}dispose(){this.disposed=!0,this._cancelPending(),this.hass=void 0,this.loading=!1}reset(){this._cancelPending(),this.map=void 0,this.error=void 0,this.loadedKey=void 0,this.loading=!1,this.nextAllowed=0}_cancelPending(){this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0;let o=this.abort;this.abort=void 0,o?.abort(),this.inflight=void 0}schedule(){if(this.disposed||this.inflight!==void 0)return;this.timer!==void 0&&clearTimeout(this.timer);let o=Math.max(0,this.nextAllowed-Date.now());this.timer=setTimeout(()=>{this.timer=void 0,this.fetch()},o)}async fetch(){let o=this.queued,e=this.hass;if(this.disposed||!o||!e)return;this.queued=void 0,this.inflight=o.key,this.nextAllowed=Date.now()+this.minInterval,this.map||(this.loading=!0,this.onChange());let i=new AbortController;this.abort=i;let n=setTimeout(()=>i.abort(),this.fetchTimeout);try{let{url:s}=o,c=!/[?&]token=/.test(s)&&e.fetchWithAuth?await e.fetchWithAuth(s,{signal:i.signal,cache:"no-store"}):await fetch(e.hassUrl?e.hassUrl(s):s,{credentials:"same-origin",cache:"no-store",signal:i.signal});if(!c.ok)throw new Error(`HTTP ${c.status}`);let a=await Hi(new Uint8Array(await c.arrayBuffer()));if(this.abort!==i)return;!a.paths.length&&this.keepPath&&this.map?.paths.length&&zn(this.map,a)&&(a.paths=this.map.paths),this.map=a,this.loadedKey=o.key,this.error=void 0}catch(s){if(this.abort!==i||this.disposed)return;this.error=s?.name==="AbortError"?"Request timed out":s?.message??String(s),this.nextAllowed=Date.now()+this.retryDelay}finally{clearTimeout(n),this.abort===i&&(this.abort=void 0,this.loading=!1,this.inflight=void 0,this.disposed||(this.onChange(),this.queued&&this.schedule()))}}};function te([t,o],e){switch((e%360+360)%360){case 90:return[-o,t];case 180:return[-t,-o];case 270:return[o,-t];default:return[t,o]}}function Qe(t,o){let e=[te([t.minX,t.minY],o),te([t.maxX,t.minY],o),te([t.maxX,t.maxY],o),te([t.minX,t.maxY],o)];return{minX:Math.min(...e.map(i=>i[0])),minY:Math.min(...e.map(i=>i[1])),maxX:Math.max(...e.map(i=>i[0])),maxY:Math.max(...e.map(i=>i[1]))}}function Ui(t,o,e,i=.04){let n=Math.max(1,t.maxX-t.minX),s=Math.max(1,t.maxY-t.minY),r=(t.minX+t.maxX)/2,c=(t.minY+t.maxY)/2,a=o>0&&e>0?o/e:n/s,d=n*(1+i*2),l=s*(1+i*2);return d/l>a?l=d/a:d=l*a,{x:r-d/2,y:c-l/2,w:d,h:l}}var he=(t,o)=>o>0?o/t.w:1;function Ki(t,o,e){let i=he(t,o);return[(e[0]-t.x)*i,(e[1]-t.y)*i]}function Lt(t,o,e){let i=he(t,o);return[e[0]/i+t.x,e[1]/i+t.y]}function Oe(t,o,e,i,n,s){let r=Math.min(s,Math.max(n,t.w/e)),c=r/t.w,a=Lt(t,o,i);return{x:a[0]-(a[0]-t.x)*c,y:a[1]-(a[1]-t.y)*c,w:r,h:t.h*c}}function Ft(t,o,e,i){let n=he(t,o);return{...t,x:t.x-e/n,y:t.y-i/n}}function Bi(t,o){let e=Math.min(o.maxX,Math.max(o.minX,t.x+t.w/2)),i=Math.min(o.maxY,Math.max(o.minY,t.y+t.h/2));return{...t,x:e-t.w/2,y:i-t.h/2}}function Wi(t,o,e){if(!(o>0&&e>0))return t;let i=t.w*(e/o),n=t.y+t.h/2;return{...t,y:n-i/2,h:i}}var qt=["blue","green","amber","purple","cyan","deep-orange","pink","light-green","indigo","teal","lime","orange","light-blue","brown"],K=t=>`var(--${qt[(Math.abs(t)-1+qt.length)%qt.length]}-color)`,En=8,Mn=6,An=400,Rn=24,et=5,Zi=200,Yi=100;function Tn(t,o,e){return!!t&&o-t.at<=An&&Math.hypot(e[0]-t.pos[0],e[1]-t.pos[1])<=Rn}var Cn=t=>t.replace(/[^a-z0-9:_-]/gi,""),ge=class extends N{constructor(){super();this._pointers=new Map;this._onDown=e=>{if(!this._view||!this.model||e.button>0||e.target.closest?.(".overlay-control"))return;e.currentTarget.setPointerCapture?.(e.pointerId);let i=this._local(e);if(this._pointers.set(e.pointerId,i),this._pointers.size===2){let[s,r]=[...this._pointers.values()];this._draft=void 0,this._edit=void 0,this._gesture={kind:"pinch",start:i,last:[(s[0]+r[0])/2,(s[1]+r[1])/2],dist:Math.hypot(s[0]-r[0],s[1]-r[1]),moved:!0};return}if(this.mode==="zone"){let s=this._toMm(i),r=Ni(this.zones,s);if(r>=0){this._gesture={kind:"move",start:i,last:i,moved:!1,index:r,origin:this.zones[r],grab:s};return}}let n=this.mode==="zone"&&this.zones.length<et;this._gesture={kind:n?"draw":"tap",start:i,last:i,moved:!1}};this._onMove=e=>{let i=this._gesture;if(!i||!this._pointers.has(e.pointerId))return;let n=this._local(e);if(this._pointers.set(e.pointerId,n),i.kind==="pinch"&&this._pointers.size>=2){let[s,r]=[...this._pointers.values()],c=[(s[0]+r[0])/2,(s[1]+r[1])/2],a=Math.hypot(s[0]-r[0],s[1]-r[1]),d=Ft(this._view,this._size[0],c[0]-i.last[0],c[1]-i.last[1]);i.dist&&a>0&&(d=Oe(d,this._size[0],a/i.dist,c,...this._limits())),this._setView(d),i.last=c,i.dist=a,e.preventDefault();return}if(!(!i.moved&&Math.hypot(n[0]-i.start[0],n[1]-i.start[1])<Mn)){if(i.moved=!0,i.kind==="move"&&i.origin&&i.grab&&i.index!==void 0){let s=this._toMm(n),r=s[0]-i.grab[0],c=s[1]-i.grab[1],a=i.origin;this._edit={index:i.index,zone:[a[0]+r,a[1]+c,a[2]+r,a[3]+c]}}else if(i.kind==="resize"&&i.fixed&&i.index!==void 0)this._edit={index:i.index,zone:It(i.fixed,this._toMm(n),Zi)};else if(i.kind==="draw")this._draft=[this._toContent(i.start),this._toContent(n)];else{if(i.kind==="tap"&&(i.kind="pan"),!this.zoomed&&e.pointerType==="touch")return;this._setView(Ft(this._view,this._size[0],n[0]-i.last[0],n[1]-i.last[1]))}i.last=n}};this._onUp=e=>{let i=this._gesture;if(this._pointers.delete(e.pointerId),!!i){if(i.kind==="pinch"){if(this._pointers.size===0)this._gesture=void 0;else{let[n]=[...this._pointers.values()];this._gesture={kind:"pan",start:n,last:n,moved:!0}}return}if(this._gesture=void 0,e.type==="pointercancel"){this._draft=void 0,this._edit=void 0;return}if(i.kind==="move"||i.kind==="resize"){let n=this._edit;this._edit=void 0,i.moved&&n&&this._emit("zones-change",{zones:this.zones.map((s,r)=>r===n.index?n.zone:s)});return}if(i.kind==="draw"&&i.moved&&this._draft){let[n,s]=this._draft;this._draft=void 0;let r=Dt(this.model,n,s);r[2]-r[0]>=200&&r[3]-r[1]>=200&&this._emit("zones-change",{zones:[...this.zones,r]});return}i.moved?this._lastTap=void 0:this._onTap(i.start,e.timeStamp)}};this._onWheel=e=>{if(!this._view||!(e.ctrlKey||e.metaKey))return;e.preventDefault();let i=Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0025));this._setView(Oe(this._view,this._size[0],i,this._local(e),...this._limits()))};this.mode="all",this.rooms=[],this.selected=[],this.zones=[],this.extraRotation=0,this.insetBottom=0,this.showPath=!0,this.showRestrictions=!0,this.showLabels=!0,this.simplifyMap=!0,this.furniture=[],this.carpets=[],this.obstacles=[],this.features=Pe,this.labels={zoomIn:"+",zoomOut:"-",fit:"Fit",deleteZone:"x",editZone:"Zone"},this._size=[0,0],this.addEventListener("pointermove",this._onMove),this.addEventListener("pointerup",this._onUp),this.addEventListener("pointercancel",this._onUp)}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(([e])=>{let{width:i,height:n}=e.contentRect;if(i===this._size[0]&&n===this._size[1])return;let s=this._size[0]>0&&this.zoomed;this._size=[i,n],s&&(this._view=Wi(this._view,i,n)),(!s||!this.zoomed)&&this._fit()}),this._ro.observe(this)}disconnectedCallback(){this._ro?.disconnect(),this._ro=void 0,this._pointers.clear(),this._gesture=void 0,this._draft=void 0,this._edit=void 0,super.disconnectedCallback()}get rotation(){return(((this.model?.rotation??0)+(this.extraRotation||0))%360+360)%360}get _world(){return this.model?Qe(this.model.bounds,this.rotation):void 0}get preferredAspect(){let e=this._world;return e?Math.min(1.8,Math.max(.8,(e.maxX-e.minX)/Math.max(1,e.maxY-e.minY))):1.25}willUpdate(e){e.has("insetBottom")&&e.get("insetBottom")!==void 0&&this._fit(),(e.has("model")||e.has("extraRotation"))&&(this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")!==this._fitted&&this._fit()}fit(){this._fit()}zoom(e){this._view&&this._setView(Oe(this._view,this._size[0],e,[this._size[0]/2,this._size[1]/2],...this._limits()))}_fitView(){let e=this._world,[i,n]=this._size;if(!e||!(i>0))return;let s=Math.min(this.insetBottom||0,n*.4),r=Ui(e,i,n-s);return{...r,h:n*(r.w/i)}}_fit(){let e=this._fitView();e&&(this._view=e,this._fitted=this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")}_limits(){let e=this._fitView()?.w??this._view?.w??1;return[e/En,e]}_setView(e){let i=this._world;this._view=i?Bi(e,i):e}get zoomed(){return!this._view||!this._world?!1:this._view.w<this._limits()[1]*.98}_local(e){let i=this.getBoundingClientRect();return[e.clientX-i.left,e.clientY-i.top]}_toContent(e){return te(Lt(this._view,this._size[0],e),-this.rotation)}_toScreen(e){return Ki(this._view,this._size[0],te(e,this.rotation))}get _shownZones(){if(this.mode!=="zone")return[];let e=this._edit;return e?this.zones.map((i,n)=>n===e.index?e.zone:i):this.zones}_toMm(e){let i=this._toContent(e);return me(this.model,i[0],i[1])}_corners(e){let i=[[e[0],e[1]],[e[2],e[1]],[e[2],e[3]],[e[0],e[3]]];return{mm:i,screen:i.map(n=>this._toScreen(O(this.model,n[0],n[1])))}}_handleCorner(e){return e.reduce((i,n,s)=>n[0]+n[1]>e[i][0]+e[i][1]?s:i,0)}_onHandleDown(e,i){if(e.button>0)return;e.stopPropagation(),e.preventDefault(),e.currentTarget.setPointerCapture?.(e.pointerId);let{mm:n,screen:s}=this._corners(this.zones[i]),r=n[(this._handleCorner(s)+2)%4],c=this._local(e);this._pointers.set(e.pointerId,c),this._gesture={kind:"resize",start:c,last:c,moved:!1,index:i,fixed:r}}_onHandleKey(e,i){let s={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!s)return;e.preventDefault();let r=this.zones[i],{mm:c,screen:a}=this._corners(r),d=this._handleCorner(a),l=this._toMm(a[d]),p=this._toMm([a[d][0]+s[0]*20,a[d][1]+s[1]*20]),g=Math.hypot(p[0]-l[0],p[1]-l[1])||1,h=[Math.round((p[0]-l[0])/g*Yi),Math.round((p[1]-l[1])/g*Yi)],f=e.shiftKey?[r[0]+h[0],r[1]+h[1],r[2]+h[0],r[3]+h[1]]:It(c[(d+2)%4],[c[d][0]+h[0],c[d][1]+h[1]],Zi);this._emit("zones-change",{zones:this.zones.map((b,_)=>_===i?f:b)})}_onTap(e,i){if(this.mode==="zone")return;let n=this._lastTap;if(!Tn(n,i,e)){this._lastTap={at:i,pos:e,picked:this._pick(e)};return}this._lastTap=void 0,n.picked&&this._emit("tap-undo",void 0),this._setView(Oe(this._view,this._size[0],2,e,...this._limits()))}_pick(e){let i=this.model,n=this._toContent(e);if(this.mode==="spot"||this.mode==="goto")return this._emit("point-change",{point:me(i,n[0],n[1])}),!0;let s=Di(i,n[0],n[1]);return s===void 0||this.rooms.find(r=>r.id===s)?.hidden?!1:(this._emit("room-tap",{id:s}),!0)}_emit(e,i){this.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:!0,composed:!0}))}updated(){this.setAttribute("mode",this.mode),this.toggleAttribute("interactive",this.mode==="zone"||this.mode==="spot"||this.mode==="goto"||this.zoomed)}render(){let e=this.model,i=this._view;if(!e||!i)return u``;let n=this.rotation;return u`
      <svg
        class="map"
        viewBox="${i.x} ${i.y} ${i.w} ${i.h}"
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
    `}_vector(e){let i=e.pixelSize,n=new Set(this.selected),s=new Set(this.rooms.filter(l=>l.hidden).map(l=>l.id)),r=l=>l.join(" "),c=this.simplifyMap,a=e.segments.filter(l=>!s.has(l.id)),d=!!(e.smoothFloor||a.length);return z`
      <g transform="scale(${i})" class=${c?"smooth":""} shape-rendering=${c?"geometricPrecision":"crispEdges"}>
        ${c&&d?z`
            <g class="wall-halo">
              ${e.smoothFloor?z`<path class="halo-stroke" fill-rule="evenodd" d=${e.smoothFloor}></path>`:m}
              ${a.map(l=>z`<path class="halo-stroke" fill-rule="evenodd" d=${l.smoothD}></path>`)}
            </g>
            <g class="wall-mask">
              ${e.smoothFloor?z`<path class="halo-mask" fill-rule="evenodd" d=${e.smoothFloor}></path>`:m}
              ${a.map(l=>z`<path class="halo-mask" fill-rule="evenodd" d=${l.smoothD}></path>`)}
            </g>
            ${e.smoothFloor?z`<path class="floor" fill-rule="evenodd" d=${e.smoothFloor}></path>`:m}
            ${e.segments.map(l=>z`<path class="room ${n.has(l.id)?"selected":""} ${l.id===this.currentRoom?"current":""} ${s.has(l.id)?"hidden-room":""}" style="--room-color:${K(l.id)}" fill-rule="evenodd" d=${l.smoothD}></path>`)}
          `:z`
            <path class="floor" fill-rule=${c?"evenodd":"nonzero"} d=${c?e.smoothFloor:e.floor}></path>
            ${e.segments.map(l=>z`<path class="room ${n.has(l.id)?"selected":""} ${l.id===this.currentRoom?"current":""} ${s.has(l.id)?"hidden-room":""}" style="--room-color:${K(l.id)}" fill-rule=${c?"evenodd":"nonzero"} d=${c?l.smoothD:l.d}></path>`)}
            <path class="walls" fill-rule=${c?"evenodd":"nonzero"} d=${c?e.smoothWalls:e.walls}></path>
          `}
      </g>
      ${this._extras(e)}
      ${this.showRestrictions?z`
          ${e.noGo.map(l=>z`<polygon class="nogo" vector-effect="non-scaling-stroke" points=${r(l)}></polygon>`)}
          ${e.noMop.map(l=>z`<polygon class="nomop" vector-effect="non-scaling-stroke" points=${r(l)}></polygon>`)}
          ${e.virtualWalls.map(l=>z`<line class="vwall" vector-effect="non-scaling-stroke" x1=${l[0]} y1=${l[1]} x2=${l[2]} y2=${l[3]}></line>`)}
          ${this._featureLayer(e,this.features.ramps,"ramp")}
          ${this._featureLayer(e,this.features.passableThresholds,"threshold-passable")}
          ${this._featureLayer(e,this.features.impassableThresholds,"threshold-impassable")}
          ${this._featureLayer(e,this.features.curtains,"curtain")}`:m}
      ${e.activeZones.map(l=>z`<polygon class="active-zone" vector-effect="non-scaling-stroke" points=${r(l)}></polygon>`)}
      ${this.showPath&&e.paths.length?this._path(e.paths):m}
      ${e.charger?this._charger(e.charger.x,e.charger.y,this._markerScale(15,9)):m}
      ${e.robot?this._robot(e.robot.x,e.robot.y,e.robot.angle,this._markerScale(17,10)):m}
    `}_path(e){let i=Pi(e);return i?z`<path class="path" vector-effect="non-scaling-stroke" d=${i}></path>`:m}_featureLayer(e,i,n){return i.length?i.map(s=>{if(s.kind==="area"){let l=[];for(let p=0;p+1<s.points.length;p+=2)l.push(...O(e,s.points[p],s.points[p+1]));return z`<polygon class=${n} vector-effect="non-scaling-stroke" points=${l.join(" ")}></polygon>`}let[r,c]=O(e,s.points[0],s.points[1]),[a,d]=O(e,s.points[2],s.points[3]);return z`<line class=${n} vector-effect="non-scaling-stroke" x1=${r} y1=${c} x2=${a} y2=${d}></line>`}):m}_extras(e){let i=n=>{let s=[];for(let r=0;r+1<n.length;r+=2)s.push(...O(e,n[r],n[r+1]));return s.join(" ")};return z`
      ${this.carpets.map(n=>z`<polygon class="carpet" vector-effect="non-scaling-stroke" points=${i(n)}></polygon>`)}
      ${this.furniture.map(n=>z`<polygon class="furniture" vector-effect="non-scaling-stroke" points=${i(Li(n.x,n.y,n.w,n.h,n.angle).flat())}>${n.type?z`<title>${n.type}</title>`:m}</polygon>`)}`}_image(e){return z`<image href=${e.url} x="0" y="0" width=${e.width} height=${e.height}></image>`}_markerScale(e,i){let n=e*he(this._view,this._size[0]);return n>=i?1:i/Math.max(n,.001)}_charger(e,i,n){return z`
      <g transform="translate(${e} ${i}) rotate(${-this.rotation}) scale(${n})">
        <circle class="charger-base" vector-effect="non-scaling-stroke" r="15"></circle>
        <path class="charger-bolt" transform="translate(-9 -9) scale(0.75)" d="M7,2V13H10V22L17,10H13L17,2H7Z"></path>
      </g>`}_robot(e,i,n,s){return z`
      <g transform="translate(${e} ${i}) rotate(${n}) scale(${s})">
        <circle class="robot-body" vector-effect="non-scaling-stroke" r="17"></circle>
        <circle class="robot-lidar" cx="0" cy="-8" r="5.5"></circle>
      </g>`}_overlays(e){let i=this._shownZones.map((s,r)=>z`<polygon class="zone ${this._edit?.index===r?"editing":""}" vector-effect="non-scaling-stroke" points=${Ot(e,s).join(" ")}></polygon>`),n=z``;if(this._draft){let s=Dt(e,this._draft[0],this._draft[1]);n=z`<polygon class="zone draft" vector-effect="non-scaling-stroke" points=${Ot(e,s).join(" ")}></polygon>`}return z`${i}${n}`}_labels(e){let i=this._view,n=he(i,this._size[0]),s=new Map(this.selected.map((p,g)=>[p,g+1])),r=new Map;if(e.kind==="vector")for(let p of e.segments)r.set(p.id,{mid:p.mid,size:p.size});else for(let p of e.rooms)r.set(p.id,{mid:p.mid});let c=this.showLabels?this.rooms.map(p=>{let g=r.get(p.id);if(!g||p.hidden)return m;let[h,f]=this._toScreen(g.mid);if(h<-40||f<-20||h>this._size[0]+40||f>this._size[1]+20)return m;let b=s.get(p.id);if(e.kind==="image"&&!b)return m;let _=this.rotation%180?g.size?.[1]:g.size?.[0],x=_?_*n:999,M=p.id===this.currentRoom,A=x>46||M,G=p.icon&&/^mdi:[a-z0-9-]+$/.test(p.icon)?p.icon:"mdi:home-outline";return u`<div class="label ${A||b?"":"icon-only"}" style="left:${h}px;top:${f}px;--room-color:${K(p.id)}">
            ${b?u`<span class="order">${b}</span>`:M?u`<span class="live-dot"></span>`:u`<ha-icon icon=${Cn(G)}></ha-icon>`}
            ${A?u`<span class="name">${p.name}</span>`:m}
          </div>`}):[],a=this._shownZones.map((p,g)=>{let{screen:h}=this._corners(p),f=h.reduce((_,x)=>x[0]-x[1]>_[0]-_[1]?x:_),b=h[this._handleCorner(h)];return u`<button
          class="zone-delete overlay-control"
          style="left:${f[0]}px;top:${f[1]}px"
          aria-label=${this.labels.deleteZone}
          title=${this.labels.deleteZone}
          @pointerdown=${_=>_.stopPropagation()}
          @click=${()=>this._emit("zones-change",{zones:this.zones.filter((_,x)=>x!==g)})}
        ><ha-icon icon="mdi:close"></ha-icon></button>
        <button
          class="zone-handle overlay-control"
          style="left:${b[0]}px;top:${b[1]}px"
          aria-label=${this.labels.editZone}
          title=${this.labels.editZone}
          @pointerdown=${_=>this._onHandleDown(_,g)}
          @keydown=${_=>this._onHandleKey(_,g)}
        ><ha-icon icon="mdi:arrow-top-left-bottom-right"></ha-icon></button>`}),d=u``;if(this.point&&(this.mode==="spot"||this.mode==="goto")){let[p,g]=this._toScreen(O(e,this.point[0],this.point[1]));d=u`<ha-icon class="pin" style="left:${p}px;top:${g}px" icon=${this.mode==="goto"?"mdi:map-marker":"mdi:map-marker-radius"}></ha-icon>`}let l=this.mode==="all"||this.mode==="rooms"?this.obstacles.map(p=>{let[g,h]=this._toScreen(O(e,p.x,p.y));if(g<0||h<0||g>this._size[0]||h>this._size[1])return m;let f=[p.type,p.room].filter(Boolean).join(", ");return u`<button
            class="obstacle overlay-control ${p.ignored?"ignored":""}"
            style="left:${g}px;top:${h}px"
            aria-label=${f}
            title=${f}
            @pointerdown=${b=>b.stopPropagation()}
            @click=${b=>this._emit("obstacle-tap",{id:p.id,anchor:b.currentTarget,keyboard:b.detail===0})}
          ><ha-icon icon=${p.picture?"mdi:camera-outline":"mdi:alert-outline"}></ha-icon></button>`}):[];return u`<div class="labels">${l}${c}${d}${a}</div>`}};ge.properties={model:{attribute:!1},mode:{attribute:!1},rooms:{attribute:!1},selected:{attribute:!1},zones:{attribute:!1},point:{attribute:!1},extraRotation:{attribute:!1},insetBottom:{attribute:!1},showPath:{attribute:!1},showRestrictions:{attribute:!1},showLabels:{attribute:!1},simplifyMap:{attribute:!1},currentRoom:{attribute:!1},furniture:{attribute:!1},carpets:{attribute:!1},obstacles:{attribute:!1},features:{attribute:!1},labels:{attribute:!1},_view:{state:!0},_draft:{state:!0},_edit:{state:!0},_size:{state:!0}},ge.styles=P`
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
      fill: color-mix(in srgb, var(--disabled-color, #bdbdbd) 12%, var(--card-background-color, #fff));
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
  `;var D=typeof HTMLElement<"u"&&"showPopover"in HTMLElement.prototype;function Nn(t,o,e){let i=o.getBoundingClientRect(),n=8,s=4,r=Math.min(Math.max(i.width,e),window.innerWidth-n*2),c=Math.min(Math.max(n,i.right-r),window.innerWidth-r-n),a=window.innerHeight-i.bottom-s-n,d=i.top-s-n;t.style.left=`${Math.max(n,Math.min(c,i.left))}px`,t.style.width=`${r}px`,t.scrollHeight<=a||a>=d?(t.style.top=`${i.bottom+s}px`,t.style.bottom="auto",t.style.maxHeight=`${Math.max(120,a)}px`):(t.style.top="auto",t.style.bottom=`${window.innerHeight-i.top+s}px`,t.style.maxHeight=`${Math.max(120,d)}px`)}var ie=class{constructor(o,e,i=260){this.host=o;this.cls=e;this.minWidth=i;this.closedAt=0;this.keyboard=!1;this.onToggle=o=>{o.newState==="closed"&&this.key&&this.closed()};this.onScroll=o=>{let e=this.el;e&&o.composedPath().includes(e)||this.close()};this.onResize=()=>this.close();this.onKey=o=>{this.keyboard=!0;let e=[...o.currentTarget.querySelectorAll('[role="option"]')],i=e.indexOf(this.host.renderRoot.activeElement),n=-1;o.key==="ArrowDown"?n=(i+1)%e.length:o.key==="ArrowUp"?n=(i-1+e.length)%e.length:o.key==="Home"?n=0:o.key==="End"?n=e.length-1:o.key==="Tab"&&this.close(),n>=0&&e.length&&(o.preventDefault(),e[n].focus())};o.addController(this)}get el(){return this.host.renderRoot?.querySelector(`.${this.cls}`)??null}open(o,e,i){if(this.key===o){this.close();return}this.key=o,this.anchor=e,this.keyboard=i,this.host.requestUpdate()}close(){let o=this.el;o?.matches(":popover-open")&&o.hidePopover(),this.key&&this.closed()}hostUpdated(){let o=this.el;if(!o||!D)return;if(!this.key){o.matches(":popover-open")&&o.hidePopover();return}if(!this.anchor?.isConnected){this.close();return}let e=o.matches(":popover-open"),i=this.shownKey!==this.key||this.shownAnchor!==this.anchor;if(e||(o.showPopover(),window.addEventListener("scroll",this.onScroll,!0),window.addEventListener("resize",this.onResize)),!e||i){Nn(o,this.anchor,this.minWidth);let n=o.querySelector('[aria-selected="true"]')??o.querySelector('[role="option"]');n?.focus({preventScroll:!0}),n?.scrollIntoView({block:"nearest"}),this.shownKey=this.key,this.shownAnchor=this.anchor}}hostDisconnected(){this.close()}render(o,e,i){return D?u`<div class=${this.cls} popover="auto" role=${e} aria-label=${i} @toggle=${this.onToggle} @keydown=${this.onKey}>${o}</div>`:m}closed(){window.removeEventListener("scroll",this.onScroll,!0),window.removeEventListener("resize",this.onResize);let o=this.anchor,e=this.host.renderRoot,i=!!e.activeElement?.closest?.(`.${this.cls}`);this.key=void 0,this.anchor=void 0,this.shownKey=void 0,this.shownAnchor=void 0,this.closedAt=Date.now(),this.host.requestUpdate(),i&&this.keyboard&&o?.isConnected?o.focus({preventScroll:!0}):i&&e.activeElement.blur()}};function oe(t){return o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),t())}}function fe(t,o,e){let i=()=>t.moreInfo(o.entity_id);return u`<div class="row-head" role="button" tabindex="0" @click=${i} @keydown=${oe(i)} aria-label=${`${e}: ${t.t("common.more_info")}`}>
    <ha-state-icon class="row-icon" .hass=${t.hass} .stateObj=${o}></ha-state-icon>
    <span class="row-name">${e}</span>
  </div>`}function ne(t,o,e={}){let i=t.st(o);if(!o||!i)return m;let n=o.split(".")[0],s=e.label??t.label(o,e.roomName);switch(n){case"select":return U(i)?u`<div class="row">${fe(t,i,s)}${Vt(t,i,s)}</div>`:m;case"switch":return y(i)?u`<div class="row">${fe(t,i,s)}${Hn(t,i,s)}</div>`:m;case"number":return y(i)?u`<div class="row">${fe(t,i,s)}${jt(t,i,s)}</div>`:m;case"button":return i.state!=="unavailable"?u`<div class="row">${fe(t,i,s)}${Pn(t,i,s,!!e.confirm)}</div>`:m;case"time":return y(i)?u`<div class="row">${fe(t,i,s)}${On(t,i,s)}</div>`:m;case"sensor":case"binary_sensor":return y(i)?u`<div class="row">${fe(t,i,s)}<span class="row-value">${t.fmt(i)}</span></div>`:m;default:return m}}function Gi(t,o,e=()=>({})){return o.map(i=>ne(t,t.eid(i),e(i)))}function Xi(t,o){return o.some(e=>{let i=t.st(t.eid(e));if(!i)return!1;let n=i.entity_id.split(".")[0];return n==="select"?U(i):n==="button"?i.state!=="unavailable":y(i)})}function Vt(t,o,e,i="pill"){let n=t.value(o.entity_id)??o.state,s=o.attributes.options??[];if(D){let r=t.menuFor===o.entity_id;return u`<button
      class="${i}"
      aria-haspopup="listbox"
      aria-expanded=${r?"true":"false"}
      aria-label=${`${e}: ${t.fmt(o,n)}`}
      @click=${c=>t.openMenu(o.entity_id,c.currentTarget,c.detail===0)}
    >
      <span class="pill-value">${t.fmt(o,n)}</span>
      <ha-icon class="pill-chevron" icon=${r?"mdi:menu-up":"mdi:menu-down"}></ha-icon>
    </button>`}return u`<label class="${i}">
    <span class="pill-value">${t.fmt(o,n)}</span>
    <ha-icon class="pill-chevron" icon="mdi:menu-down"></ha-icon>
    <select
      aria-label=${e}
      .value=${n}
      @change=${r=>t.setOption(o.entity_id,r.target.value)}
    >
      ${s.map(r=>u`<option value=${r} ?selected=${r===n}>${t.fmt(o,r)}</option>`)}
    </select>
  </label>`}function Hn(t,o,e){let i=(t.value(o.entity_id)??o.state)==="on";return u`<button
    class="toggle ${i?"on":""}"
    role="switch"
    aria-checked=${i?"true":"false"}
    aria-label=${e}
    @click=${()=>t.setSwitch(o.entity_id,!i)}
  ><span class="toggle-thumb"></span></button>`}function jt(t,o,e){let i=Number(o.attributes.min??0),n=Number(o.attributes.max??100),s=Number.isFinite(i)?i:0,r=Number.isFinite(n)&&n>=s?n:s,c=Number(o.attributes.step??1),a=Number.isFinite(c)&&c>0?c:1,d=Number(t.value(o.entity_id)??o.state),l=Number.isFinite(d)?Math.min(r,Math.max(s,d)):s,p=o.attributes.unit_of_measurement?` ${o.attributes.unit_of_measurement}`:"",g=String(a).split(".")[1]?.length??0,h=/_wetness_level$/.test(o.entity_id)&&s===1&&r===32,f=h?l<=5?"wetness.dry":l<=26?"wetness.moist":"wetness.wet":void 0,b=Number.isFinite(l)?f?`${t.t(f)} \xB7 ${l.toFixed(g)}`:`${l.toFixed(g)}${p}`:o.state;if((r-s)/a>15)return u`<div class="slider">
      <input
        type="range"
        min=${s}
        max=${r}
        step=${a}
        .value=${String(l)}
        aria-label=${e}
        @input=${x=>t.stepNumber(o.entity_id,Number(x.target.value))}
      />
      <span class="slider-value ${h?"wide":""}">${b}</span>
    </div>`;let _=x=>t.stepNumber(o.entity_id,Math.min(r,Math.max(s,Math.round(x/a)*a)));return u`<div class="stepper" role="group" aria-label=${e}>
    <button aria-label="-" ?disabled=${l<=s} @click=${()=>_(l-a)}><ha-icon icon="mdi:minus"></ha-icon></button>
    <span class="stepper-value">${b}</span>
    <button aria-label="+" ?disabled=${l>=r} @click=${()=>_(l+a)}><ha-icon icon="mdi:plus"></ha-icon></button>
  </div>`}function Pn(t,o,e,i){return i&&t.confirming===o.entity_id?u`<div class="confirm">
      <button class="text-button" @click=${()=>t.confirm(void 0)}>${t.t("common.cancel")}</button>
      <button class="text-button strong" @click=${()=>{t.confirm(void 0),t.press(o.entity_id)}}>${t.t("common.confirm")}</button>
    </div>`:u`<button class="text-button" aria-label=${e} @click=${()=>i?t.confirm(o.entity_id):t.press(o.entity_id)}>
    <ha-icon icon="mdi:play"></ha-icon>
  </button>`}function On(t,o,e){let i=(t.value(o.entity_id)??o.state).slice(0,5);return u`<input
    class="time"
    type="time"
    aria-label=${e}
    .value=${i}
    step="60"
    @change=${n=>{let s=n.target;s.value?t.setTime(o.entity_id,`${s.value}:00`):s.value=i}}
  />`}var Ji={forward:t=>({rotation:0,velocity:t?300:150}),back:t=>({rotation:0,velocity:t?-200:-100}),left:t=>({rotation:t?90:45,velocity:0}),right:t=>({rotation:t?-90:-45,velocity:0})},tt=class{constructor(o,e=400,i=()=>{}){this.send=o;this.intervalMs=e;this.onError=i;this.generation=0;this.active=!1;this.inFlight=!1}start(o){this.stop(!1);let e=++this.generation;this.active=!0;let i=()=>{!this.active||e!==this.generation||(this.dispatch(o(),e),this.timer=setTimeout(i,this.intervalMs))};i()}stop(o){if(!this.active)return;let e=++this.generation;this.active=!1,this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0,o&&this.dispatch({rotation:0,velocity:0},e)}dispatch(o,e){if(this.inFlight){this.queued={move:o,generation:e};return}this.inFlight=!0,this.send(o).catch(i=>{e===this.generation&&this.onError(i)}).finally(()=>{this.inFlight=!1;let i=this.queued;this.queued=void 0,i&&i.generation===this.generation&&this.dispatch(i.move,i.generation)})}};var Dn=/\b(?:\d{1,3}\.){3}\d{1,3}\b/g,In=/\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi,Ln=/[\w.+-]+@[\w-]+\.[\w.-]+/g,Fn=/([?&](?:token|access_token|authSig)=)[^&"\s]+/g,qn=/^(serial(_number)?|sn|mac(_address)?|token|access_token|did|uid|ip(_address)?|ssid|bssid|password|api_key|host|username|email|cloud_.*|account.*)$/i;function De(t){return typeof t=="string"?t.replace(Fn,"$1REDACTED").replace(Ln,"x@x").replace(Dn,"x.x.x.x").replace(In,"xx:xx:xx:xx:xx:xx"):Array.isArray(t)?t.map(De):t&&typeof t=="object"?Object.fromEntries(Object.entries(t).map(([o,e])=>[o,qn.test(o)?"REDACTED":De(e)])):t}function Qi(t,o,e,i,n,s){let r=e.deviceId?t.devices?.[e.deviceId]:void 0,c=[...e.vacuum&&!e.all.includes(e.vacuum)?[e.vacuum]:[],...e.all].map(d=>{let l=t.states[d],p=t.entities?.[d];return{entity_id:d,translation_key:p?.translation_key??null,entity_category:p?.entity_category??null,hidden:p?.hidden??!1,state:l?.state??null,attributes:l?De(l.attributes):null}}),a=n.model;return{generated_at:new Date().toISOString(),card:{version:i,config:De(o)},home_assistant:{version:t.config?.version,language:t.language,locale:t.locale,dark_mode:t.themes?.darkMode??null},client:{user_agent:navigator.userAgent,viewport:[window.innerWidth,window.innerHeight],device_pixel_ratio:window.devicePixelRatio,card_width:Math.round(s),popover_api:D},robot:{device_id:e.deviceId??null,manufacturer:r?.manufacturer??null,model:r?.model??null,vacuum:e.vacuum??null,integration:E,integration_version:Ei(t)??null,services:Object.keys(t.services?.[E]??{}).sort(),entities_found:e.all.length,global_keys:[...e.global.keys()].sort(),rooms_with_entities:[...e.rooms.keys()].sort((d,l)=>d-l)},rooms:pe(t,e),map:{map_data_entity:n.mapData??null,map_data_state:n.mapData?t.states[n.mapData]?.state??null:null,map_camera_entity:n.mapCamera??null,loaded:n.loaded,loading:n.loading,error:n.error??null,uses_image_fallback:n.usesImage,model:a?{kind:a.kind,rotation:a.rotation,bounds:a.bounds,rooms:a.kind==="vector"?a.segments.map(d=>d.id):a.rooms.map(d=>d.id),robot:a.kind==="vector"?!!a.robot:null,charger:a.kind==="vector"?!!a.charger:null,paths:a.kind==="vector"?a.paths.length:null}:null},entities:c}}function eo(t,o){let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),e.download=o,document.body.appendChild(e),e.click(),window.setTimeout(()=>{URL.revokeObjectURL(e.href),e.remove()},2e3)}function be(t){let o=t.currentTarget;if(Math.abs(t.deltaY)<=Math.abs(t.deltaX)||o.scrollWidth<=o.clientWidth)return;let e=o.scrollWidth-o.clientWidth,i=Math.max(0,Math.min(e,o.scrollLeft+t.deltaY));i!==o.scrollLeft&&(t.preventDefault(),o.scrollLeft=i)}function Ie(t){if(!(t instanceof HTMLElement))return;let o=t.scrollWidth-t.clientWidth;t.toggleAttribute("data-more-start",t.scrollLeft>1),t.toggleAttribute("data-more-end",t.scrollLeft<o-1)}var _e=t=>Ie(t.currentTarget),it=new WeakMap;function ve(t){if(t.pointerType!=="mouse"||t.button!==0)return;let o=t.currentTarget;o.scrollWidth<=o.clientWidth||it.set(o,{pointerId:t.pointerId,startX:t.clientX,startLeft:o.scrollLeft,moved:!1})}function ye(t){let o=t.currentTarget,e=it.get(o);if(!e||e.pointerId!==t.pointerId)return;let i=t.clientX-e.startX;if(!e.moved){if(Math.abs(i)<5)return;e.moved=!0,o.setPointerCapture(t.pointerId),o.setAttribute("data-dragging","")}t.preventDefault(),o.scrollLeft=e.startLeft-i}function q(t){let o=t.currentTarget,e=it.get(o);if(!e||e.pointerId!==t.pointerId||(it.delete(o),o.removeAttribute("data-dragging"),!e.moved))return;let i=n=>{n.stopPropagation(),n.preventDefault()};o.addEventListener("click",i,{capture:!0,once:!0}),window.setTimeout(()=>o.removeEventListener("click",i,{capture:!0}),0)}var ot=new Set,to={overflow:"",scrollbarGutter:""};function io(t){if(!ot.size){let o=document.documentElement;to={overflow:o.style.overflow,scrollbarGutter:o.style.scrollbarGutter},window.innerWidth>o.clientWidth&&(o.style.scrollbarGutter="stable"),o.style.overflow="hidden"}ot.add(t)}function Ut(t){ot.delete(t)&&!ot.size&&Object.assign(document.documentElement.style,to)}var se=[{key:"main_brush",reset:"button.reset_main_brush"},{key:"side_brush",reset:"button.reset_side_brush"},{key:"filter",reset:"button.reset_filter"},{key:"mop_pad",reset:"button.reset_mop_pad"},{key:"sensor_dirty",reset:"button.reset_sensor"},{key:"wheel_dirty",reset:"button.reset_wheel"},{key:"water_outlet_filter_dirty",reset:"button.reset_water_outlet_filter"},{key:"onboard_dirty_water_tank",reset:"button.reset_onboard_dirty_water_tank"}];function Kt(t,o){return{name:t.t(`consumable.${o.key}`),left:t.st(t.eid(`sensor.${o.key}_left`))}}function nt(t,o){let e=se.find(n=>n.reset===`button.reset_${o}`);if(e)return Kt(t,e);let i=t.eid(`sensor.${o}_left`)??t.eid(`sensor.${o}_dirty_left`);return i?{name:t.label(i),left:t.st(i)}:{name:le(o)}}function st(t){let o=new Set;return t.filter(e=>{let i=e.left?.entity_id??e.name;return o.has(i)?!1:(o.add(i),!0)})}function rt(t,o){return y(o.left)?`${o.name} ${t.fmt(o.left)}`:o.name}var Fe=[{name:"cleaning",icon:"mdi:tune-variant"},{name:"rooms",icon:"mdi:floor-plan"},{name:"station",icon:"mdi:home-lightning-bolt-outline"},{name:"maintenance",icon:"mdi:wrench-outline"},{name:"settings",icon:"mdi:cog-outline"},{name:"history",icon:"mdi:history"}],at=["select.cleangenius","select.cleaning_mode","select.cleangenius_mode","select.suction_level","number.wetness_level","select.water_volume","select.mop_pad_humidity","select.mop_pressure","select.cleaning_route"],ao=[["group.mode",["select.cleangenius","select.cleangenius_mode","select.cleaning_mode","switch.customized_cleaning"]],["group.suction",["select.suction_level","switch.max_suction_power","switch.large_particles_boost"]],["group.mopping",["number.wetness_level","select.water_volume","select.mop_pad_humidity","select.mop_pressure","switch.mopping_with_detergent","switch.mop_extend","select.mop_extend_frequency","switch.gap_cleaning_extension","switch.mopping_under_furnitures","switch.side_reach","switch.floor_direction_cleaning"]],["group.route",["select.cleaning_route","select.auto_recleaning","button.start_recleaning","select.low_lying_area_frequency","switch.dynamic_obstacle_cleaning"]],["group.carpets",["select.carpet_cleaning","switch.carpet_boost","switch.intensive_carpet_cleaning","switch.clean_carpets_first","switch.lift_chassis_on_carpet","switch.side_brush_carpet_rotate"]]],co=["sensor.self_wash_base_status","sensor.auto_empty_status","sensor.drainage_status","sensor.station_drainage_status","sensor.dust_bag_drying_status","sensor.dust_bag_drying_left","sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status","sensor.hot_water_status","sensor.mop_pad","sensor.dust_collection","sensor.low_water_warning"],xe=["button.self_clean","button.manual_drying","button.start_auto_empty","button.manual_dust_bag_drying","button.base_station_cleaning","button.empty_water_tank","button.water_tank_draining","button.base_station_self_repair"],lo=new Set(["button.base_station_self_repair","button.empty_water_tank","button.water_tank_draining","button.start_fast_mapping","button.start_mapping"]),uo=[["group.mop_washing",["switch.self_clean","select.self_clean_frequency","number.self_clean_area","number.self_clean_time","select.washing_mode","select.water_temperature","switch.smart_mop_washing","switch.mop_washing_with_detergent","switch.auto_add_detergent","select.auto_rewashing"]],["group.drying",["switch.auto_drying","select.drying_time","switch.silent_drying"]],["group.emptying",["select.auto_empty_mode","switch.dust_bag_drying","switch.auto_water_refilling"]]],po=[["group.obstacles",["switch.obstacle_avoidance","switch.ai_obstacle_detection","switch.ai_furniture_detection","switch.ai_pet_detection","switch.ai_fluid_detection","switch.fuzzy_obstacle_detection","switch.collision_avoidance","switch.stain_avoidance","select.stain_recognition","switch.active_light_enhanced_detection","switch.pet_focused_detection","switch.intelligent_recognition","switch.ai_obstacle_picture","switch.ai_obstacle_image_upload","switch.pet_picture","switch.obstacle_crossing","select.obstacle_crossing","switch.clearance_leg_obstacle_crossing","switch.active_suspension_crossing","select.auto_lds_coverage","switch.fill_light","switch.camera_light_brightness_auto","number.camera_light_brightness"]],["group.charging",["select.battery_charge_level","switch.power_saving","switch.resume_cleaning","switch.off_peak_charging","time.off_peak_charging_start","time.off_peak_charging_end"]],["group.dnd",["switch.dnd","time.dnd_start","time.dnd_end","switch.dnd_disable_auto_empty","switch.dnd_disable_resume_cleaning","switch.dnd_reduce_volume"]],["group.voice",["number.volume","switch.voice_assistant","switch.disable_voice_wake_up","select.voice_assistant_language","switch.streaming_voice_prompt","select.streaming_voice_prompt","switch.minimal_voice_prompts","switch.ring_light_always_on"]],["group.map",["select.selected_map","select.map_rotation","switch.multi_floor_map","sensor.relocation_status","sensor.mapping_time","button.start_fast_mapping","button.start_mapping","button.backup_saved_map","button.reload_shortcuts"]],["group.system",["switch.child_lock","switch.human_follow","switch.lds_state","sensor.task_type","sensor.stream_status","button.clear_warning"]]],mo=["sensor.total_cleaned_area","sensor.total_cleaning_time","sensor.cleaning_count","sensor.first_cleaning_date","sensor.cleaning_history","sensor.cruising_history"],oo=["select.order","select.name","select.visibility","select.floor_material","select.floor_material_direction"],no=["select.cleaning_mode","select.suction_level","number.wetness_level","select.water_volume","select.mop_pad_humidity","select.mop_pressure","select.cleaning_times","select.cleaning_route"],Vn=["sensor.status","sensor.state","sensor.task_status","sensor.battery_level","sensor.charging_status","binary_sensor.charging_state","sensor.error","binary_sensor.problem","binary_sensor.maintenance","sensor.cleaned_area","sensor.cleaning_time","sensor.cleaning_progress","sensor.current_room","sensor.drying_progress","sensor.drying_left","sensor.firmware_version"];function jn(){let t=new Set([...at,...co,...xe,...mo]);for(let[,o]of[...ao,...uo,...po])o.forEach(e=>t.add(e));for(let o of se)t.add(o.reset),t.add(`sensor.${o.key}_left`),t.add(`sensor.${o.key}_time_left`);return t}var Un=jn();function Le(t,o,e,i){return Xi(t,e)?u`<section class="group">
    <h3 class="group-title">${t.t(o)}</h3>
    <div class="group-rows">${Gi(t,e,i)}</div>
  </section>`:m}function Kn(t){let o=Math.max(0,Math.min(100,t)),e=o<=10?"error":o<=25?"warning":"";return u`<div class="bar ${e}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${o}>
    <div class="bar-fill" style="width:${o}%"></div>
  </div>`}function ho(t){let o=Object.values(t.vacuum?.attributes.shortcuts??{}),e=t.eid("button.reload_shortcuts"),i=y(t.st(t.eid("number.wetness_level")));return u`
    ${o.length?u`<section class="group">
          <div class="group-head">
            <h3 class="group-title">${t.t("group.shortcuts")}</h3>
            ${e&&t.st(e)?.state!=="unavailable"?u`<button class="text-button" aria-label=${t.label(e)} title=${t.label(e)} @click=${()=>t.press(e)}>
                  <ha-icon icon="mdi:refresh"></ha-icon>
                </button>`:m}
          </div>
          <div class="chips">
            ${o.map(n=>u`<button class="chip ${n.running?"active":""}" @click=${()=>t.startShortcut(n.id)}>
              <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${n.name}</span>
            </button>`)}
          </div>
        </section>`:m}
    ${ao.map(([n,s])=>Le(t,n,i?s.filter(r=>r!=="select.mop_pad_humidity"):s))}
  `}function go(t){let o=t.value(t.eid("switch.customized_cleaning")??"")==="on",e=new Map(t.cleaningOrder.map((a,d)=>[a,d+1])),i=a=>{let d=e.get(a.id);if(d!==void 0)return d;let l=Number(t.value(t.roomEntity(a.id,"select.order")??"")??NaN);return Number.isFinite(l)&&l>0?l:NaN},n=[...t.rooms].sort((a,d)=>(i(a)||99)-(i(d)||99)||a.id-d.id);if(!n.length)return u`<p class="empty">${t.t("rooms.none")}</p>`;let s=n.filter(a=>!a.hidden),r=t.canReorderRooms&&s.length>=2,c=(a,d)=>{let l=s.map(h=>h.id),p=l.indexOf(a),g=p+d;p<0||g<0||g>=l.length||([l[p],l[g]]=[l[g],l[p]],t.setCleaningSequence(l))};return u`
    <div class="group-rows">${ne(t,t.eid("switch.customized_cleaning"))}</div>
    ${o?m:u`<p class="note">${t.t("rooms.customize_off")}</p>`}
    <div class="room-list">
      ${n.map(a=>{let l=y(t.st(t.roomEntity(a.id,"number.wetness_level")))?no.filter(_=>_!=="select.mop_pad_humidity"):no,p=o?[...oo,...l]:oo,g=`room-${a.id}`,h=t.expanded.has(g),f=i(a),b=s.findIndex(_=>_.id===a.id);return u`<div class="room-card ${h?"open":""}">
          <div class="room-head" role="button" tabindex="0" aria-expanded=${h?"true":"false"}
            @click=${()=>t.toggleExpanded(g)} @keydown=${oe(()=>t.toggleExpanded(g))}>
            <span class="room-dot" style="--room-color:${K(a.id)}"><ha-icon icon=${a.icon||"mdi:home-outline"}></ha-icon></span>
            <span class="room-name">${a.name}${a.hidden?u` <span class="muted">(${t.t("rooms.hidden")})</span>`:m}</span>
            ${r&&!a.hidden?u`<div class="room-order-btns" @click=${_=>_.stopPropagation()} @keydown=${_=>_.stopPropagation()}>
                  <button class="order-move" ?disabled=${b<=0} aria-label=${t.t("rooms.move_up")} title=${t.t("rooms.move_up")}
                    @click=${()=>c(a.id,-1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
                  <button class="order-move" ?disabled=${b<0||b>=s.length-1} aria-label=${t.t("rooms.move_down")} title=${t.t("rooms.move_down")}
                    @click=${()=>c(a.id,1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
                </div>`:m}
            ${Number.isFinite(f)?u`<span class="order-badge" title=${t.t("rooms.order")}>${f}</span>`:m}
            <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
          </div>
          ${h?u`<div class="group-rows">${p.map(_=>ne(t,t.roomEntity(a.id,_),{roomName:a.name}))}</div>`:m}
        </div>`})}
    </div>
  `}function fo(t){let o=t.st(t.eid("sensor.drying_progress")),e=t.st(t.eid("sensor.drying_left")),i=xe.map(n=>({key:n,id:t.eid(n)})).filter(n=>!!n.id&&t.st(n.id)?.state!=="unavailable");return u`
    ${y(o)&&Number(o.state)>0?u`<section class="group">
          <h3 class="group-title">${t.t("status.drying")}</h3>
          <div class="progress-row">
            ${Kn(Number(o.state))}
            <span class="muted">${t.fmt(o)}${y(e)?u` · ${t.fmt(e)}`:m}</span>
          </div>
        </section>`:m}
    ${i.length?u`<section class="group">
          <h3 class="group-title">${t.t("group.station_actions")}</h3>
          <div class="action-grid">
            ${i.map(({key:n,id:s})=>{let r=t.st(s),c=lo.has(n);return c&&t.confirming===s?u`<div class="action-tile confirming">
                  <span>${t.label(s)}</span>
                  <div class="confirm">
                    <button class="text-button" @click=${()=>t.confirm(void 0)}>${t.t("common.cancel")}</button>
                    <button class="text-button strong" @click=${()=>{t.confirm(void 0),t.press(s)}}>${t.t("common.confirm")}</button>
                  </div>
                </div>`:u`<button class="action-tile" @click=${()=>c?t.confirm(s):t.press(s)}>
                <ha-state-icon .hass=${t.hass} .stateObj=${r}></ha-state-icon>
                <span>${t.label(s)}</span>
              </button>`})}
          </div>
        </section>`:m}
    ${Le(t,"group.station_status",co)}
    ${uo.map(([n,s])=>Le(t,n,s))}
  `}var Bt=t=>t<=10?"error":t<=25?"warning":"ok";function so(t,o,e,i,n,s){let r=(o-e)/2,c=2*Math.PI*r,a=Math.max(0,Math.min(100,t));return u`<div class="ring ${i}" style="width:${o}px;height:${o}px" role="img" aria-label=${s}>
    <svg viewBox="0 0 ${o} ${o}" aria-hidden="true">
      <circle class="ring-track" cx=${o/2} cy=${o/2} r=${r} stroke-width=${e}></circle>
      <circle class="ring-value" cx=${o/2} cy=${o/2} r=${r} stroke-width=${e}
        stroke-dasharray="${c*a/100} ${c}" transform="rotate(-90 ${o/2} ${o/2})"></circle>
    </svg>
    <div class="ring-inner">${n}</div>
  </div>`}function Bn(t,o){if(!y(o))return"";let e=Number(o.state),i=o.attributes.unit_of_measurement,n=i==="d"?e*24:i==="min"?e/60:i==="h"?e:NaN;if(!Number.isFinite(n))return t.t("consumable.left",{h:t.fmt(o)});let s=n<48?t.t("maint.hours",{n:Math.round(n)}):t.t("maint.days",{n:Math.round(n/24)});return t.t("consumable.left",{h:s})}function bo(t){let o=se.map(a=>{let d=t.st(t.eid(`sensor.${a.key}_left`));return{...a,left:d,time:t.st(t.eid(`sensor.${a.key}_time_left`)),resetId:t.eid(a.reset),pct:Number(d?.state)}}).filter(a=>y(a.left)&&Number.isFinite(a.pct)).sort((a,d)=>a.pct-d.pct),e=new Set(o.map(a=>a.left.entity_id)),i=st((t.st(t.eid("binary_sensor.maintenance"))?.attributes.items??[]).map(a=>nt(t,a))).filter(a=>!a.left||!e.has(a.left.entity_id)),n=a=>t.t(`consumable.${a}`),s=a=>Bn(t,a.time),r=o.filter(a=>a.pct<=25),c=o[0];return u`
    ${i.length?u`<div class="alert info"><ha-icon icon="mdi:wrench-clock"></ha-icon><div class="alert-text">${i.map(a=>u`<div>${rt(t,a)}</div>`)}</div></div>`:m}
    ${c?u`<div class="mt-summary ${Bt(c.pct)}">
          ${so(c.pct,72,7,Bt(c.pct),u`<span class="mt-summary-pct">${Math.round(c.pct)}<small>%</small></span>`,`${n(c.key)} ${t.fmt(c.left)}`)}
          <div class="mt-summary-text">
            <span class="mt-summary-title">${r.length===0?t.t("maint.all_good"):r.length===1?t.t("maint.replace_one",{name:n(c.key)}):t.t("maint.due_many",{n:r.length})}</span>
            <span class="muted">${[r.length===1?"":t.t("maint.next",{name:n(c.key)}),t.fmt(c.left),s(c)].filter(Boolean).join(" \xB7 ")}</span>
          </div>
        </div>`:m}
    <section class="group">
      <h3 class="group-title">${t.t("group.consumables")}</h3>
      <div class="mt-grid">
        ${o.map(a=>{let d=n(a.key),l=Bt(a.pct),p=()=>t.moreInfo(a.left.entity_id);return u`<div class="mt-tile ${l}">
            <div class="mt-tile-head" role="button" tabindex="0" aria-label=${`${d}: ${t.t("common.more_info")}`} @click=${p} @keydown=${oe(p)}>
              ${so(a.pct,48,4,l,u`<ha-state-icon .hass=${t.hass} .stateObj=${a.left}></ha-state-icon>`,t.fmt(a.left))}
              <div class="mt-tile-text">
                <span class="mt-name">${d}</span>
                <span class="mt-meta">
                  <span class="mt-pct">${t.fmt(a.left)}</span>
                  ${s(a)?u`<span class="mt-time muted">${s(a)}</span>`:m}
                </span>
              </div>
            </div>
            ${a.resetId?t.confirming===a.resetId?u`<div class="mt-confirm">
                    <span>${t.t("consumable.confirm",{name:Tt(t.hass,d)})}</span>
                    <div class="confirm">
                      <button class="text-button" @click=${()=>t.confirm(void 0)}>${t.t("common.cancel")}</button>
                      <button class="text-button strong" @click=${()=>{t.confirm(void 0),t.press(a.resetId)}}>${t.t("consumable.reset")}</button>
                    </div>
                  </div>`:u`<button class="text-button mt-reset" aria-label=${t.t("consumable.reset_name",{name:Tt(t.hass,d)})} @click=${()=>t.confirm(a.resetId)}>
                    <ha-icon icon="mdi:restore"></ha-icon><span class="mt-reset-label">${t.t("consumable.reset")}</span>
                  </button>`:m}
          </div>`})}
      </div>
    </section>
  `}function Wn(t){if(!t||typeof t!="object"||Array.isArray(t))return[];let o=[];for(let[e,i]of Object.entries(t)){if(!e.trim()||typeof i!="string"||!i)continue;let n=/[?&]index=(\d+)/.exec(i),s=n?Number(n[1]):NaN;Number.isFinite(s)&&s>0&&o.push({label:e.trim(),index:s,url:i})}return o}function Zn(t){let o=t.res.all.map(s=>{let r=/^camera\..+_map_(\d+)$/.exec(s);if(!r||/_wifi_map_/.test(s))return;let a=t.st(s)?.attributes.entity_picture;return typeof a=="string"&&a?{index:Number(r[1]),id:s,pic:a}:void 0}).filter(s=>!!s).sort((s,r)=>s.index-r.index);if(o.length<2)return[];let e=Array.isArray(t.vacuum?.attributes.maps)?t.vacuum.attributes.maps:[],i=String(t.vacuum?.attributes.selected_map??t.st(t.eid("select.selected_map"))?.state??""),n=Number(t.vacuum?.attributes.selected_map_id);return o.map(s=>{let r=e.find(l=>Number(l.index)===s.index)??e[s.index-1],c=String(r?.custom_name||r?.name||t.label(s.id)),a=r&&Number.isFinite(Number(r.id))?Number(r.id):void 0,d=Number.isFinite(n)&&a===n||!!i&&c===i;return{index:s.index,mapId:a,name:c,pic:s.pic,active:d}})}function _o(t){let o=[],e=[];for(let[d,l]of t.res.global){if(Un.has(d))continue;let p=d.split(".")[0];p!=="camera"&&(p==="sensor"||p==="binary_sensor"?Vn.includes(d)||e.push(l):o.push(l))}let i=t.vacuum?.attributes.schedule??[],n=!!t.vacuum?.attributes.has_temporary_map&&t.canManageTempMap,s=Zn(t),r=Wn(t.mapCamera?.attributes.recovery_map_picture),c=Number(t.vacuum?.attributes.selected_map_id??t.mapCamera?.attributes.saved_map_id),a=t.canRestoreMap&&Number.isFinite(c)&&c>0;return u`
    ${n?u`<div class="alert info">
          <ha-icon icon="mdi:map-clock-outline"></ha-icon>
          <div class="alert-text"><div class="alert-title">${t.t("map.temporary")}</div></div>
          <div class="confirm">
            <button class="text-button" @click=${()=>t.discardTemporaryMap()}>${t.t("map.discard_temp")}</button>
            <button class="text-button strong" @click=${()=>t.saveTemporaryMap()}>${t.t("map.save_temp")}</button>
          </div>
        </div>`:m}
    ${po.map(([d,l])=>Le(t,d,l,p=>lo.has(p)?{confirm:!0}:{}))}
    ${s.length?u`<section class="group">
          <h3 class="group-title">${t.t("group.saved_floors")}</h3>
          <div class="floor-grid">
            ${s.map(d=>u`<button class="floor-card ${d.active?"active":""}" aria-pressed=${d.active?"true":"false"} @click=${()=>!d.active&&t.selectFloor(d.name,d.mapId)}>
              <img src=${d.pic} alt=${d.name} loading="lazy" />
              <div class="floor-meta">
                <span class="floor-name">${d.name}</span>
                ${d.active?u`<span class="floor-badge">${t.t("map.active_floor")}</span>`:m}
              </div>
            </button>`)}
          </div>
        </section>`:m}
    ${r.length?u`<section class="group">
          <h3 class="group-title">${t.t("group.map_recovery")}</h3>
          <div class="runs">
            ${r.map(d=>{let l=`recovery-${d.index}`,p=`restore-map-${d.index}`,g=t.expanded.has(l);return u`<div class="run">
                <div class="run-head">
                  <ha-icon class="run-icon" icon="mdi:map-clock-outline"></ha-icon>
                  <div class="run-text"><span class="run-date">${d.label}</span></div>
                  <button class="text-button" aria-expanded=${g?"true":"false"} @click=${()=>t.toggleExpanded(l)}>
                    <ha-icon icon=${g?"mdi:map-minus":"mdi:map-search-outline"}></ha-icon>
                    <span class="sr-only">${t.t(g?"history.hide_map":"history.show_map")}</span>
                  </button>
                  ${a?t.confirming===p?u`<div class="confirm">
                          <button class="text-button" @click=${()=>t.confirm(void 0)}>${t.t("common.cancel")}</button>
                          <button class="text-button strong" @click=${()=>{t.confirm(void 0),t.restoreMap(c,d.index)}}>${t.t("map.restore")}</button>
                        </div>`:u`<button class="text-button" title=${t.t("map.restore_confirm",{name:d.label})} @click=${()=>t.confirm(p)}>${t.t("map.restore")}</button>`:m}
                </div>
                ${g?u`<img class="run-map" src=${d.url} alt=${d.label} loading="lazy" />`:m}
              </div>`})}
          </div>
        </section>`:m}
    ${i.length?u`<section class="group">
          <h3 class="group-title">${t.t("group.schedule")} <span class="muted">· ${t.t("common.read_only")}</span></h3>
          <div class="group-rows">
            ${i.map(d=>u`<div class="row">
              <div class="row-head"><ha-icon class="row-icon" icon=${d.enabled?"mdi:calendar-clock":"mdi:calendar-remove-outline"}></ha-icon><span class="row-name">${d.time}</span></div>
              <span class="row-value">${Gn(t,d.repeats)}</span>
            </div>`)}
          </div>
        </section>`:m}
    ${o.some(d=>ne(t,d)!==m)?u`<section class="group"><h3 class="group-title">${t.t("group.other")}</h3><div class="group-rows">${o.map(d=>ne(t,d))}</div></section>`:m}
    ${e.length?u`<section class="group"><h3 class="group-title">${t.t("group.diagnostics")}</h3><div class="group-rows">${e.map(d=>ne(t,d))}</div></section>`:m}
    ${Yn(t)}
  `}function Yn(t){let o=t.st(t.eid("sensor.firmware_version")),e=y(o)?t.fmt(o):t.vacuum?.attributes.firmware_version;return u`<section class="group">
    <h3 class="group-title">${t.t("group.about")}</h3>
    <div class="group-rows">
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:information-outline"></ha-icon><span class="row-name">${t.t("about.version")}</span></div>
        <span class="row-value">${t.version}</span>
      </div>
      ${e?u`<div class="row">
            <div class="row-head"><ha-icon class="row-icon" icon="mdi:chip"></ha-icon><span class="row-name">${t.t("about.firmware")}</span></div>
            <span class="row-value">${e}</span>
          </div>`:m}
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:bug-outline"></ha-icon><span class="row-name">${t.t("about.debug")}</span></div>
        <div class="confirm">
          ${t.canCopy?u`<button class="text-button" @click=${()=>t.copyDebug()}><ha-icon icon="mdi:content-copy"></ha-icon>${t.t("about.copy")}</button>`:m}
          <button class="text-button strong" @click=${()=>t.downloadDebug()}><ha-icon icon="mdi:download"></ha-icon>${t.t("about.download")}</button>
        </div>
      </div>
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:github"></ha-icon><span class="row-name">${t.t("about.report")}</span></div>
        <a class="text-button" href=${t.issueUrl} target="_blank" rel="noopener noreferrer" aria-label=${t.t("about.report")}><ha-icon icon="mdi:open-in-new"></ha-icon></a>
      </div>
    </div>
    <p class="note">${t.t("about.debug_note")}</p>
  </section>`}function Gn(t,o){if(!/^[01]{7}$/.test(o??""))return String(o??"");let e=new Intl.DateTimeFormat(t.hass.locale?.language||"en",{weekday:"short"});return[...o].map((i,n)=>i==="1"?e.format(new Date(2023,0,1+n)):"").filter(Boolean).join(", ")}function ro(t){return Object.entries(t).filter(([o,e])=>{if(!o.trim()||!e||typeof e!="object")return!1;let i=Number(e.timestamp);return Number.isFinite(i)&&i>0}).map(([o,e])=>({key:o,...e}))}function Xn(t,o){let e=Math.trunc(Number(o));return Object.values(t).find(i=>Number(/[?&]v=(\d+)/.exec(i)?.[1])===e)}function vo(t){let o=t.st(t.eid("sensor.cleaning_history")),e=o?ro(o.attributes):[],i=t.st(t.eid("sensor.cruising_history")),n=i?ro(i.attributes):[],s=t.mapCamera?.attributes.cleaning_history_picture??{},r=Object.entries(t.mapCamera?.attributes.obstacles??{}),c=Object.entries(t.mapCamera?.attributes.obstacle_picture??{}),a=l=>c.find(([p])=>p.split(":")[0]===l)?.[1],d=l=>/ignored/i.test(String(l.ignore_status??""))&&!/not ignored/i.test(String(l.ignore_status??""));return u`
    ${Le(t,"group.totals",mo.slice(0,4))}
    <section class="group">
      <h3 class="group-title">${t.t("group.runs")}</h3>
      ${e.length?u`<div class="runs">
            ${e.map(l=>{let p=`run-${l.key}`,g=t.expanded.has(p),h=Xn(s,l.timestamp);return u`<div class="run">
                <div class="run-head">
                  <ha-icon class="run-icon ${l.completed?"ok":"ko"}" icon=${l.completed?"mdi:check-circle-outline":"mdi:alert-circle-outline"}
                    title=${t.t(l.completed?"history.completed":"history.interrupted")}></ha-icon>
                  <div class="run-text">
                    <span class="run-date">${t.formatDate(Number(l.timestamp))}</span>
                    <span class="muted">${[l.cleaned_area,l.cleaning_time,l.status].filter(Boolean).join(" \xB7 ")}</span>
                  </div>
                  ${h?u`<button class="text-button" aria-expanded=${g?"true":"false"} @click=${()=>t.toggleExpanded(p)}>
                        <ha-icon icon=${g?"mdi:map-minus":"mdi:map-search-outline"}></ha-icon>
                        <span class="sr-only">${t.t(g?"history.hide_map":"history.show_map")}</span>
                      </button>`:m}
                </div>
                ${g&&h?u`<img class="run-map" src=${h} alt="" loading="lazy" />`:m}
              </div>`})}
          </div>`:u`<p class="empty">${t.t("history.empty")}</p>`}
    </section>
    ${n.length?u`<section class="group">
          <h3 class="group-title">${t.t("group.cruising_runs")}</h3>
          <div class="runs">
            ${n.map(l=>u`<div class="run">
              <div class="run-head">
                <ha-icon class="run-icon ${l.completed?"ok":"ko"}" icon=${l.completed?"mdi:check-circle-outline":"mdi:alert-circle-outline"}></ha-icon>
                <div class="run-text">
                  <span class="run-date">${t.formatDate(Number(l.timestamp))}</span>
                  <span class="muted">${[l.cruising_time??l.cleaning_time,l.status].filter(Boolean).join(" \xB7 ")}</span>
                </div>
              </div>
            </div>`)}
          </div>
        </section>`:m}
    ${r.length?u`<section class="group">
          <h3 class="group-title">${t.t("group.obstacle_photos")}</h3>
          <div class="obstacles">
            ${r.map(([l,p])=>{let g=a(l),h=d(p),f=Number(p.x),b=Number(p.y),_=t.canIgnoreObstacle&&Number.isFinite(f)&&Number.isFinite(b);return u`<figure class="obstacle">
                ${g?u`<img src=${g} alt=${p.type??""} loading="lazy" />`:u`<div class="obstacle-ph"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
                <figcaption>
                  <strong>${p.type??""}</strong>
                  <span class="muted">${[p.room,p.possibility?`${p.possibility}%`:""].filter(Boolean).join(" \xB7 ")}</span>
                  ${_?u`<button class="text-button obstacle-action" @click=${()=>t.setObstacleIgnore(f,b,!h)}>
                        <ha-icon icon=${h?"mdi:eye-outline":"mdi:eye-off-outline"}></ha-icon>
                        <span>${t.t(h?"obstacle.unignore":"obstacle.ignore")}</span>
                      </button>`:m}
                </figcaption>
              </figure>`})}
          </div>
        </section>`:m}
  `}function yo(t){let o={ArrowUp:"forward",ArrowDown:"back",ArrowLeft:"left",ArrowRight:"right"},e=s=>r=>{r.preventDefault(),r.currentTarget.setPointerCapture?.(r.pointerId),t.remoteStart(s)},i=()=>t.remoteStop(),n=(s,r,c)=>u`<button
    class="dpad-btn ${s} ${t.remoteDir===s?"active":""}"
    aria-label=${t.t(c)}
    title=${t.t(c)}
    @pointerdown=${e(s)}
    @pointerup=${i}
    @pointercancel=${i}
    @lostpointercapture=${i}
    @keydown=${a=>(a.key===" "||a.key==="Enter")&&!a.repeat&&(a.preventDefault(),t.remoteStart(s))}
    @keyup=${a=>(a.key===" "||a.key==="Enter")&&t.remoteStop()}
    @contextmenu=${a=>a.preventDefault()}
  ><ha-icon icon=${r}></ha-icon></button>`;return u`
    <p class="note">${t.t("remote.hint")}</p>
    <div
      class="dpad"
      role="group"
      tabindex="0"
      aria-label=${t.t("sheet.remote")}
      @keydown=${s=>o[s.key]&&(s.preventDefault(),!s.repeat&&t.remoteStart(o[s.key]))}
      @keyup=${s=>o[s.key]&&t.remoteStop()}
    >
      ${n("forward","mdi:arrow-up-bold","remote.forward")}
      ${n("left","mdi:rotate-left","remote.left")}
      <button class="dpad-stop" aria-label=${t.t("remote.stop")} title=${t.t("remote.stop")} @click=${i}><ha-icon icon="mdi:stop"></ha-icon></button>
      ${n("right","mdi:rotate-right","remote.right")}
      ${n("back","mdi:arrow-down-bold","remote.back")}
    </div>
    <div class="remote-row">
      <button class="chip" aria-pressed=${t.remoteFast?"true":"false"} @click=${()=>t.setRemoteFast(!t.remoteFast)}>
        <ha-icon icon=${t.remoteFast?"mdi:speedometer":"mdi:speedometer-slow"}></ha-icon><span>${t.t("remote.fast")}</span>
      </button>
      <button class="chip" @click=${()=>t.dock()}><ha-icon icon="mdi:home-import-outline"></ha-icon><span>${t.t("action.dock")}</span></button>
    </div>
  `}var Wt=/^([01]\d|2[0-3]):([0-5]\d)$/;function Zt(t=""){return{v:1,time:"09:30",days:[1,3,5],target:"all",rooms:[],shortcut:null,floor:t,passes:1,preset:"current",cleangenius:"routine_cleaning",cleangenius_mode:"vacuum_and_mop",cleaning_mode:"sweeping_and_mopping",suction:"standard",wetness:16,require_dock:!0,require_floor:!0,alarm_mode:"any",bypass_motion:!0}}function Jn(t,o=""){let e=Zt(o);if(!t||typeof t!="object")return e;let i=t,n=typeof i.time=="string"&&Wt.test(i.time)?i.time:e.time,s=Array.isArray(i.days)?[...new Set(i.days.map(Number).filter(f=>Number.isInteger(f)&&f>=1&&f<=7))].sort((f,b)=>f-b):e.days,r=i.target==="rooms"||i.target==="shortcut"?i.target:"all",c=Array.isArray(i.rooms)?[...new Set(i.rooms.map(Number).filter(Number.isFinite))]:[],a=Number.isFinite(Number(i.shortcut))&&i.shortcut!==null&&i.shortcut!==""?Number(i.shortcut):null,d=typeof i.floor=="string"?i.floor:e.floor,l=Math.min(3,Math.max(1,Math.round(Number(i.passes)||1))),p=i.preset==="cleangenius"||i.preset==="custom"?i.preset:"current",g=i.alarm_mode==="armed"||i.alarm_mode==="disarmed"?i.alarm_mode:"any",h=Math.min(32,Math.max(1,Math.round(Number(i.wetness)||e.wetness)));return{v:1,time:n,days:s,target:r,rooms:c,shortcut:a,floor:d,passes:l,preset:p,cleangenius:typeof i.cleangenius=="string"&&i.cleangenius?i.cleangenius:e.cleangenius,cleangenius_mode:typeof i.cleangenius_mode=="string"&&i.cleangenius_mode?i.cleangenius_mode:e.cleangenius_mode,cleaning_mode:typeof i.cleaning_mode=="string"&&i.cleaning_mode?i.cleaning_mode:e.cleaning_mode,suction:typeof i.suction=="string"&&i.suction?i.suction:e.suction,wetness:h,require_dock:i.require_dock!==!1,require_floor:i.require_floor!==!1,alarm_mode:g,bypass_motion:i.bypass_motion!==!1}}function wo(t,o=""){if(!(!t?.uid||!t.description))try{let e=JSON.parse(t.description);return!e||typeof e!="object"||typeof e.time!="string"?void 0:{uid:t.uid,summary:t.summary??"",enabled:t.status!=="completed",config:Jn(e,o)}}catch{return}}function Yt(t){return[...t].sort((o,e)=>o.enabled!==e.enabled?o.enabled?-1:1:o.config.time.localeCompare(e.config.time)||o.uid.localeCompare(e.uid))}function Gt(t,o=new Date){let e=o.getDay()===0?7:o.getDay(),i=o.getHours()*60+o.getMinutes(),n;for(let s of t){if(!s.enabled||!s.config.days.length)continue;let r=Wt.exec(s.config.time);if(!r)continue;let c=Number(r[1])*60+Number(r[2]);for(let a of s.config.days){let d=(a-e+7)%7;d===0&&c<=i&&(d=7);let l=d*1440+(c-i);(!n||l<n.delta)&&(n={delta:l,run:{entry:s,day:a,time:s.config.time,isToday:d===0,isTomorrow:d===1}})}}return n?.run}function Qn(t,o){let e=[...t].sort((n,s)=>n-s);if(e.length===7)return o("schedule.every_day");if(e.length===5&&e[0]===1&&e[4]===5)return o("schedule.weekdays");if(e.length===2&&e[0]===6&&e[1]===7)return o("schedule.weekends");let i=[o("schedule.day_1"),o("schedule.day_2"),o("schedule.day_3"),o("schedule.day_4"),o("schedule.day_5"),o("schedule.day_6"),o("schedule.day_7")];return e.map(n=>i[n-1]).filter(Boolean).join(", ")}function $o(t,o,e){return`${t.time} \xB7 ${Qn(t.days,e)} \xB7 ${o}`}function ko(t,o){let e=t?.attributes.rooms;return!e||typeof e!="object"?[]:(Array.isArray(e)?e:o&&Array.isArray(e[o])?e[o]:Object.values(e)[0]??[]).filter(n=>Number.isFinite(Number(n.id))).map(n=>{let s=String(n.name??`#${n.id}`);return{id:Number(n.id),name:s,icon:Nt(s,n.icon)}})}function es(t){let o=t?.attributes.maps;if(Array.isArray(o)&&o.length)return o.map(n=>String(n.custom_name||n.name||"")).filter(Boolean);let e=t?.attributes.rooms;if(e&&typeof e=="object"&&!Array.isArray(e))return Object.keys(e);let i=t?.attributes.selected_map;return i?[String(i)]:[]}function ct(t,o,e){if(t.target==="rooms"){let i=ko(o,t.floor),n=t.rooms.map(s=>i.find(r=>r.id===s)?.name??`#${s}`).filter(Boolean);return n.length?n.join(", "):e("mode.rooms")}return t.target==="shortcut"&&t.shortcut!==null?Object.values(o?.attributes.shortcuts??{}).find(s=>Number(s.id)===t.shortcut)?.name??`${e("schedule.target_shortcut")} #${t.shortcut}`:e("mode.all")}function ts(t,o){return t.preset==="current"?o("schedule.preset_current"):t.preset==="cleangenius"?t.cleangenius==="deep_cleaning"?o("schedule.cg_deep"):o("schedule.cg_routine"):o({sweeping:"schedule.cm_sweeping",mopping:"schedule.cm_mopping",sweeping_and_mopping:"schedule.cm_both",mopping_after_sweeping:"schedule.cm_after"}[t.cleaning_mode]??"schedule.preset_custom")}function is(t,o){return`${t<=10?o("wetness.dry"):t<=22?o("wetness.moist"):o("wetness.wet")} \xB7 ${t}`}function So(t,o){return o&&t.states[o]?o:t.states["todo.dreame_planning"]?"todo.dreame_planning":Object.keys(t.states).find(e=>e.startsWith("todo.")&&/dreame.*(plan|sched)/i.test(e))}function zo(t,o){return o&&t.states[o]?o:t.states["script.dreame_lancer_programmation"]?"script.dreame_lancer_programmation":Object.keys(t.states).find(e=>e.startsWith("script.")&&/dreame.*(plan|prog|sched)/i.test(e))}function Eo(t,o){return o&&t.states[o]?o:t.states["input_boolean.dreame_ignorer_mouvement_si_alarme_active"]?"input_boolean.dreame_ignorer_mouvement_si_alarme_active":Object.keys(t.states).find(e=>e.startsWith("input_boolean.")&&/dreame.*mouvement|dreame.*motion/i.test(e))}function Mo(t,o){return o&&t.states[o]?o:t.states["alarm_control_panel.alarmo"]?"alarm_control_panel.alarmo":Object.keys(t.states).find(e=>e.startsWith("alarm_control_panel."))}var Xt=["schedule.day_1","schedule.day_2","schedule.day_3","schedule.day_4","schedule.day_5","schedule.day_6","schedule.day_7"];function Ao(t){if(t.scheduleDraft)return ns(t,t.scheduleDraft);let o=t.scheduleEntity,e=Gt(t.schedules),i=t.alarmMotionBypassEntity,n=t.st(i),s=n?.state==="on",r=t.st("input_boolean.dreame_alarme_mouvement_suspendu")?.state==="on",c=Array.isArray(t.vacuum?.attributes.schedule)?t.vacuum.attributes.schedule:[];if(!o)return u`<div class="group">
      <div class="sched-empty">
        <ha-icon icon="mdi:calendar-clock-outline"></ha-icon>
        <div class="sched-empty-title">${t.t("schedule.not_configured")}</div>
        <div class="muted">${t.t("schedule.not_configured_hint")}</div>
      </div>
      ${xo(t,c)}
    </div>`;let a=e?e.isToday?t.t("schedule.today"):e.isTomorrow?t.t("schedule.tomorrow"):t.t(Xt[e.day-1]):"";return u`
    <div class="sched-top">
      <div class="sched-next">
        <ha-icon icon=${e?"mdi:calendar-check-outline":"mdi:calendar-blank-outline"}></ha-icon>
        <div>
          <div class="sched-next-label">${t.t(e?"schedule.next_run":"schedule.none_active")}</div>
          ${e?u`<div class="sched-next-value">${a} ${e.time} · ${ct(e.entry.config,t.vacuum,t.t)}</div>`:m}
        </div>
      </div>
      <button class="button primary sched-add" @click=${()=>t.startNewSchedule()}>
        <ha-icon icon="mdi:plus"></ha-icon><span>${t.t("schedule.add")}</span>
      </button>
    </div>

    ${n&&i?u`<div class="group">
          <div class="list">
            <div class="row sched-alarm-row">
              <ha-icon icon="mdi:motion-sensor-off"></ha-icon>
              <div class="row-text">
                <span class="row-label">${t.t("schedule.global_bypass_title")}</span>
                <span class="row-sub">${t.t(r?"schedule.bypass_active_now":"schedule.global_bypass_sub")}</span>
              </div>
              <button class="switch" role="switch" aria-checked=${s?"true":"false"}
                aria-label=${t.t("schedule.global_bypass_title")}
                @click=${()=>t.toggleSwitch(i)}></button>
            </div>
          </div>
        </div>`:m}

    <div class="group">
      ${t.schedulesLoading&&!t.schedules.length?u`<div class="empty">${t.t("map.loading")}</div>`:t.schedules.length?u`<div class="sched-list">
              ${t.schedules.map(d=>os(t,d))}
            </div>`:u`<div class="sched-empty">
              <ha-icon icon="mdi:calendar-plus-outline"></ha-icon>
              <div class="sched-empty-title">${t.t("schedule.empty_title")}</div>
              <div class="muted">${t.t("schedule.empty_sub")}</div>
            </div>`}
    </div>

    ${xo(t,c)}
  `}function os(t,o){let e=o.config,i=ct(e,t.vacuum,t.t),n=ts(e,t.t),s=[];return e.require_floor&&e.floor&&s.push({icon:"mdi:layers-outline",text:e.floor}),e.passes>1&&e.target==="rooms"&&s.push({icon:"mdi:repeat",text:`\xD7${e.passes}`}),e.alarm_mode==="armed"&&s.push({icon:"mdi:shield-lock-outline",text:t.t("schedule.badge_armed")}),e.alarm_mode==="disarmed"&&s.push({icon:"mdi:shield-off-outline",text:t.t("schedule.badge_disarmed")}),e.bypass_motion&&t.alarmEntity&&s.push({icon:"mdi:motion-sensor-off",text:t.t("schedule.badge_motion")}),u`<div class="sched-card ${o.enabled?"":"disabled"}">
    <div class="sched-card-main" role="button" tabindex="0"
      @click=${()=>t.editSchedule(o)}
      @keydown=${r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),t.editSchedule(o))}}>
      <div class="sched-card-head">
        <span class="sched-time">${e.time}</span>
        <div class="sched-days-mini">
          ${[1,2,3,4,5,6,7].map(r=>u`<span class=${e.days.includes(r)?"on":""}>${t.t(Xt[r-1]).slice(0,1)}</span>`)}
        </div>
      </div>
      <div class="sched-target">${i} · <span class="muted">${n}</span></div>
      ${s.length?u`<div class="sched-badges">
            ${s.map(r=>u`<span class="sched-badge"><ha-icon icon=${r.icon}></ha-icon>${r.text}</span>`)}
          </div>`:m}
    </div>
    <div class="sched-card-right">
      <button class="switch" role="switch" aria-checked=${o.enabled?"true":"false"}
        aria-label=${`${e.time} ${i}`}
        @click=${r=>{r.stopPropagation(),t.toggleSchedule(o)}}></button>
      <button class="icon-button" aria-label=${t.t("schedule.edit")} title=${t.t("schedule.edit")}
        @click=${()=>t.editSchedule(o)}>
        <ha-icon icon="mdi:pencil-outline"></ha-icon>
      </button>
    </div>
  </div>`}function xo(t,o){return o.length?u`<div class="group">
    <div class="group-title">${t.t("schedule.native_title")}</div>
    <div class="list">
      ${o.map((e,i)=>u`<div class="row">
        <ha-icon icon="mdi:cellphone-link"></ha-icon>
        <div class="row-text">
          <span class="row-label">${e.time??e.hour!==void 0?`${String(e.hour??0).padStart(2,"0")}:${String(e.minute??0).padStart(2,"0")}`:`#${i+1}`}</span>
          <span class="row-sub">${t.t("schedule.native_sub")}</span>
        </div>
        <span class="row-value">${e.enabled===!1?t.t("common.off"):t.t("common.on")}</span>
      </div>`)}
    </div>
  </div>`:m}function ns(t,o){let e=o.config,i=es(t.vacuum),n=e.floor||i[0]||"",s=ko(t.vacuum,n),r=Object.values(t.vacuum?.attributes.shortcuts??{}),c=e.cleaning_mode==="mopping"||e.cleaning_mode==="sweeping_and_mopping"||e.cleaning_mode==="mopping_after_sweeping",a=e.days.length>0&&(e.target!=="rooms"||e.rooms.length>0)&&(e.target!=="shortcut"||e.shortcut!==null),d=`sched-del-${o.uid}`,l=t.confirming===d,p=h=>{let f=e.days.includes(h)?e.days.filter(b=>b!==h):[...e.days,h].sort((b,_)=>b-_);t.updateScheduleDraft({days:f})},g=h=>{let f=e.rooms.includes(h)?e.rooms.filter(b=>b!==h):[...e.rooms,h];t.updateScheduleDraft({rooms:f})};return u`
    <div class="sched-ed-bar">
      <button class="text-button" @click=${()=>t.cancelScheduleEdit()}>
        <ha-icon icon="mdi:arrow-left"></ha-icon><span>${t.t("schedule.back")}</span>
      </button>
      <span class="sched-ed-title">${t.t(o.uid?"schedule.edit_title":"schedule.new_title")}</span>
    </div>

    <!-- 1. When -->
    <div class="group">
      <div class="group-title">${t.t("schedule.section_when")}</div>
      <div class="sched-block">
        <div class="sched-time-row">
          <label class="sched-time-label" for="sched-time">${t.t("schedule.time")}</label>
          <input id="sched-time" class="sched-time-input" type="time" .value=${e.time}
            @change=${h=>{let f=h.target.value;Wt.test(f)&&t.updateScheduleDraft({time:f})}} />
        </div>
        <div class="sched-days-row" role="group" aria-label=${t.t("schedule.days")}>
          ${[1,2,3,4,5,6,7].map(h=>u`<button type="button" class="sched-day-btn"
            aria-pressed=${e.days.includes(h)?"true":"false"}
            @click=${()=>p(h)}>${t.t(Xt[h-1])}</button>`)}
        </div>
        <div class="sched-presets">
          <button type="button" class="chip" @click=${()=>t.updateScheduleDraft({days:[1,2,3,4,5]})}>${t.t("schedule.weekdays")}</button>
          <button type="button" class="chip" @click=${()=>t.updateScheduleDraft({days:[6,7]})}>${t.t("schedule.weekends")}</button>
          <button type="button" class="chip" @click=${()=>t.updateScheduleDraft({days:[1,2,3,4,5,6,7]})}>${t.t("schedule.every_day")}</button>
        </div>
      </div>
    </div>

    <!-- 2. What -->
    <div class="group">
      <div class="group-title">${t.t("schedule.section_what")}</div>
      <div class="sched-block">
        <div class="segmented" role="radiogroup">
          <button type="button" class="option" role="radio" aria-checked=${e.target==="all"?"true":"false"}
            @click=${()=>t.updateScheduleDraft({target:"all"})}>
            <ha-icon icon="mdi:home-outline"></ha-icon><span>${t.t("mode.all")}</span>
          </button>
          <button type="button" class="option" role="radio" aria-checked=${e.target==="rooms"?"true":"false"}
            @click=${()=>t.updateScheduleDraft({target:"rooms"})}>
            <ha-icon icon="mdi:floor-plan"></ha-icon><span>${t.t("mode.rooms")}</span>
          </button>
          ${r.length?u`<button type="button" class="option" role="radio" aria-checked=${e.target==="shortcut"?"true":"false"}
                @click=${()=>t.updateScheduleDraft({target:"shortcut",shortcut:e.shortcut??r[0].id})}>
                <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${t.t("schedule.target_shortcut")}</span>
              </button>`:m}
        </div>

        ${i.length>1?u`<div class="sched-subrow">
              <span class="muted">${t.t("schedule.floor")}</span>
              <div class="sched-presets">
                ${i.map(h=>u`<button type="button" class="chip" aria-pressed=${n===h?"true":"false"}
                  @click=${()=>t.updateScheduleDraft({floor:h,rooms:h===n?e.rooms:[]})}>
                  <ha-icon icon="mdi:layers-outline"></ha-icon><span>${h}</span>
                </button>`)}
              </div>
            </div>`:m}

        ${e.target==="rooms"?u`<div class="sched-rooms-grid">
                ${s.map(h=>{let f=e.rooms.includes(h.id);return u`<button type="button" class="chip" aria-pressed=${f?"true":"false"}
                    style="--chip-color:${K(h.id)}" @click=${()=>g(h.id)}>
                    <ha-icon icon=${h.icon||"mdi:home-outline"}></ha-icon><span>${h.name}</span>
                  </button>`})}
              </div>
              <div class="sched-subrow">
                <span class="muted">${t.t("action.passes")}</span>
                <div class="sched-presets">
                  ${[1,2,3].map(h=>u`<button type="button" class="chip" aria-pressed=${e.passes===h?"true":"false"}
                    @click=${()=>t.updateScheduleDraft({passes:h})}>×${h}</button>`)}
                </div>
              </div>`:m}

        ${e.target==="shortcut"&&r.length?u`<div class="sched-rooms-grid">
              ${r.map(h=>u`<button type="button" class="chip" aria-pressed=${e.shortcut===h.id?"true":"false"}
                @click=${()=>t.updateScheduleDraft({shortcut:h.id})}>
                <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${h.name}</span>
              </button>`)}
            </div>`:m}
      </div>
    </div>

    <!-- 3. How -->
    <div class="group">
      <div class="group-title">${t.t("schedule.section_how")}</div>
      <div class="sched-block">
        <div class="segmented" role="radiogroup">
          <button type="button" class="option" role="radio" aria-checked=${e.preset==="current"?"true":"false"}
            @click=${()=>t.updateScheduleDraft({preset:"current"})}>
            <span>${t.t("schedule.preset_current")}</span>
          </button>
          <button type="button" class="option" role="radio" aria-checked=${e.preset==="cleangenius"?"true":"false"}
            @click=${()=>t.updateScheduleDraft({preset:"cleangenius"})}>
            <span>CleanGenius</span>
          </button>
          <button type="button" class="option" role="radio" aria-checked=${e.preset==="custom"?"true":"false"}
            @click=${()=>t.updateScheduleDraft({preset:"custom"})}>
            <span>${t.t("schedule.preset_custom")}</span>
          </button>
        </div>

        ${e.preset==="cleangenius"?u`<div class="sched-subrow">
                <div class="sched-presets">
                  <button type="button" class="chip" aria-pressed=${e.cleangenius==="routine_cleaning"?"true":"false"}
                    @click=${()=>t.updateScheduleDraft({cleangenius:"routine_cleaning"})}>${t.t("schedule.cg_routine")}</button>
                  <button type="button" class="chip" aria-pressed=${e.cleangenius==="deep_cleaning"?"true":"false"}
                    @click=${()=>t.updateScheduleDraft({cleangenius:"deep_cleaning"})}>${t.t("schedule.cg_deep")}</button>
                </div>
              </div>
              <div class="sched-subrow">
                <div class="sched-presets">
                  <button type="button" class="chip" aria-pressed=${e.cleangenius_mode==="vacuum_and_mop"?"true":"false"}
                    @click=${()=>t.updateScheduleDraft({cleangenius_mode:"vacuum_and_mop"})}>${t.t("schedule.cm_both")}</button>
                  <button type="button" class="chip" aria-pressed=${e.cleangenius_mode==="mop_after_vacuum"?"true":"false"}
                    @click=${()=>t.updateScheduleDraft({cleangenius_mode:"mop_after_vacuum"})}>${t.t("schedule.cm_after")}</button>
                </div>
              </div>`:m}

        ${e.preset==="custom"?u`<div class="sched-subrow">
                <span class="muted">${t.t("schedule.cleaning_mode")}</span>
                <div class="sched-presets">
                  ${[["sweeping","schedule.cm_sweeping"],["mopping","schedule.cm_mopping"],["sweeping_and_mopping","schedule.cm_both"],["mopping_after_sweeping","schedule.cm_after"]].map(([h,f])=>u`<button type="button" class="chip"
                    aria-pressed=${e.cleaning_mode===h?"true":"false"}
                    @click=${()=>t.updateScheduleDraft({cleaning_mode:h})}>${t.t(f)}</button>`)}
                </div>
              </div>
              ${e.cleaning_mode!=="mopping"?u`<div class="sched-subrow">
                    <span class="muted">${t.t("schedule.suction")}</span>
                    <div class="sched-presets">
                      ${[["quiet","schedule.suc_quiet"],["standard","schedule.suc_standard"],["strong","schedule.suc_strong"],["turbo","schedule.suc_turbo"]].map(([h,f])=>u`<button type="button" class="chip"
                        aria-pressed=${e.suction===h?"true":"false"}
                        @click=${()=>t.updateScheduleDraft({suction:h})}>${t.t(f)}</button>`)}
                    </div>
                  </div>`:m}
              ${c?u`<div class="sched-subrow">
                    <span class="muted">${t.t("schedule.wetness")}</span>
                    <div class="slider-control">
                      <input type="range" min="1" max="32" step="1" .value=${String(e.wetness)}
                        @input=${h=>t.updateScheduleDraft({wetness:Number(h.target.value)})} />
                      <span class="slider-value wide">${is(e.wetness,t.t)}</span>
                    </div>
                  </div>`:m}`:m}
      </div>
    </div>

    <!-- 4. Safety & Alarm -->
    <div class="group">
      <div class="group-title">${t.t("schedule.section_safety")}</div>
      <div class="list">
        <div class="row">
          <ha-icon icon="mdi:home-import-outline"></ha-icon>
          <span class="row-label">${t.t("schedule.require_dock")}</span>
          <button type="button" class="switch" role="switch" aria-checked=${e.require_dock?"true":"false"}
            @click=${()=>t.updateScheduleDraft({require_dock:!e.require_dock})}></button>
        </div>
        ${i.length>1?u`<div class="row">
              <ha-icon icon="mdi:layers-outline"></ha-icon>
              <span class="row-label">${t.t("schedule.require_floor",{floor:n})}</span>
              <button type="button" class="switch" role="switch" aria-checked=${e.require_floor?"true":"false"}
                @click=${()=>t.updateScheduleDraft({require_floor:!e.require_floor})}></button>
            </div>`:m}
        ${t.alarmEntity?u`<div class="row sched-alarm-cond">
                <ha-icon icon="mdi:shield-home-outline"></ha-icon>
                <div class="row-text">
                  <span class="row-label">${t.t("schedule.alarm_condition")}</span>
                  <div class="sched-presets">
                    ${[["any","schedule.alarm_any"],["armed","schedule.alarm_armed"],["disarmed","schedule.alarm_disarmed"]].map(([h,f])=>u`<button type="button" class="chip"
                      aria-pressed=${e.alarm_mode===h?"true":"false"}
                      @click=${()=>t.updateScheduleDraft({alarm_mode:h})}>${t.t(f)}</button>`)}
                  </div>
                </div>
              </div>
              <div class="row">
                <ha-icon icon="mdi:motion-sensor-off"></ha-icon>
                <div class="row-text">
                  <span class="row-label">${t.t("schedule.bypass_motion")}</span>
                  <span class="row-sub">${t.t("schedule.bypass_motion_sub")}</span>
                </div>
                <button type="button" class="switch" role="switch" aria-checked=${e.bypass_motion?"true":"false"}
                  @click=${()=>t.updateScheduleDraft({bypass_motion:!e.bypass_motion})}></button>
              </div>`:m}
      </div>
    </div>

    <!-- Actions -->
    <div class="sched-footer">
      <button type="button" class="button primary" ?disabled=${!a} @click=${()=>t.saveScheduleDraft()}>
        <ha-icon icon="mdi:content-save-outline"></ha-icon><span>${t.t("schedule.save")}</span>
      </button>
      ${t.scheduleScript?u`<button type="button" class="button" ?disabled=${!a} @click=${()=>t.testSchedule(e)}>
            <ha-icon icon="mdi:play-outline"></ha-icon><span>${t.t("schedule.test")}</span>
          </button>`:m}
      ${o.uid?u`<button type="button" class="button danger ${l?"confirming":""}"
            @click=${()=>t.confirmAction(d,()=>t.deleteSchedule({uid:o.uid,summary:"",enabled:o.enabled,config:e}))}>
            <ha-icon icon="mdi:delete-outline"></ha-icon><span>${t.t(l?"common.confirm":"schedule.delete")}</span>
          </button>`:m}
    </div>
  `}var V=["all","rooms","zone","spot","goto"];var lt="0.1.14-frhome.1",dt="frhome-dreame-card",Qt="frhome-dreame-card-editor",ss="https://github.com/FRHOME/dreame-vacuum-card/issues/new?template=bug_report.yml",rs=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),as=t=>rs.has(t)?`var(--${t}-color)`:t,cs={all:"mdi:home-outline",rooms:"mdi:floor-plan",zone:"mdi:selection-drag",spot:"mdi:target",goto:"mdi:map-marker-outline"},Ro=new Set(["no_error","none","0",""]),ls=new Set(["idle","completed","complete","off","standby","no_task","not_performed","drying_complete"]),To=new Set(["installed","enabled","normal","ok","sufficient","available","idle"]),Co=["sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status"],No=5e3,Jt=[],Ho=48,ds=700;function us(t,o){if(!Number.isFinite(t))return"mdi:battery-unknown";let e=Math.round(t/10)*10;return o?e>=100?"mdi:battery-charging-100":e<=0?"mdi:battery-charging-outline":`mdi:battery-charging-${e}`:e>=100?"mdi:battery":e<=0?"mdi:battery-outline":`mdi:battery-${e}`}var we=class extends N{constructor(){super(...arguments);this.res={deviceName:"",global:new Map,rooms:new Map,all:[]};this.expanded=new Set;this._mode="all";this._selected=[];this._zones=[];this._repeats=1;this._stainCleaning=!1;this._pending=new Map;this._drafts=new Map;this._loader=new Je(()=>this.requestUpdate());this._options=new ie(this,"select-menu");this.remoteFast=!1;this._remote=new tt(e=>this._sendRemoteMove(e),400,e=>this._handleRemoteError(e));this._obstaclePop=new ie(this,"obstacle-pop",240);this.schedules=[];this.schedulesLoading=!1;this._scheduleReq=0;this._onVisibility=()=>{document.visibilityState==="visible"&&this._syncMap()};this._measureScreen=()=>{if(this.layout!=="panel")return;let e=Math.round(window.innerHeight-this.getBoundingClientRect().top-window.scrollY);this.style.setProperty("--screen-height",`${e}px`)}}static getConfigElement(){return document.createElement(Qt)}static getStubConfig(e){let i=zi(e);return i?{device_id:i}:{}}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.modes&&(!Array.isArray(e.modes)||e.modes.some(n=>!V.includes(n))))throw new Error(`modes must be a list of: ${V.join(", ")}`);let i=!!this._config&&(this._config.device_id!==e.device_id||this._config.entity!==e.entity);this._config={...e},this._mode=e.default_mode&&V.includes(e.default_mode)?e.default_mode:e.modes?.[0]??"all",i&&this._resetRobotState(),e.color?this.style.setProperty("--card-accent",as(e.color)):this.style.removeProperty("--card-accent"),this._hass&&(this.res=de(this._hass,this._config),this._syncMap()),this.requestUpdate()}_resetRobotState(){this.isConnected&&(this._options.close(),this._obstaclePop.close()),this._remoteHalt(!1),this._sheet=void 0,this._shownSheet=void 0,this._stripRoom=void 0,this.confirming=void 0,this.expanded.clear(),this._selected=[],this._zones=[],this._point=void 0,this._beforeTap=void 0,this._floor=void 0,this._repeats=1,this._stainCleaning=!1,this._pendingSequence=void 0,this._pending.clear(),this._pendingExpiryTimer!==void 0&&(clearTimeout(this._pendingExpiryTimer),this._pendingExpiryTimer=void 0);for(let e of this._drafts.values())window.clearTimeout(e.timer);this._drafts.clear(),this._image=void 0,this._imageLoading=void 0,this._imageModel=void 0,this._extrasCache=void 0,this._loader.reset()}set hass(e){let i=this._hass;this._hass=e,this._config&&((!i||i.entities!==e.entities||i.devices!==e.devices)&&(this.res=de(e,this._config)),this._followFloor(),this._dropSettledPending(),this._syncMap(),this._syncSchedules(),(!i||this._changed(i,e))&&this.requestUpdate())}_followFloor(){let e=We(this.vacuum);e!==void 0&&(this._floor!==void 0&&e!==this._floor&&this._clearSelection(),this._floor=e)}_syncMap(){let e=this._hass;if(!e||!this._config||!this.isConnected)return;let i=this.st(this.eid("camera.map_data")),n=y(i)?i.attributes.entity_picture:void 0,s=this.mapCamera?.attributes.frame_id,r=n?`${n}#${s??i?.last_updated??""}`:void 0,c=this.vacuum,a=Number(this.st(this.eid("sensor.cleaned_area"))?.state),d=!!c&&F.has(c.state)&&Number.isFinite(a)&&a>0;this._loader.update(e,n,r,d),this._usesImage()&&this._loadImage()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibility),window.addEventListener("resize",this._measureScreen),this._syncMap(),this._syncSchedules()}get hass(){return this._hass}_changed(e,i){return Ze(e,i)||e.themes!==i.themes||[this.scheduleEntity,this.alarmMotionBypassEntity,this.alarmEntity,"input_boolean.dreame_alarme_mouvement_suspendu"].some(s=>!!s&&e.states[s]!==i.states[s])?!0:this.res.all.some(s=>e.states[s]!==i.states[s])||!!this.res.vacuum&&e.states[this.res.vacuum]!==i.states[this.res.vacuum]}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisibility),window.removeEventListener("resize",this._measureScreen),this._sheet&&this._closeSheet(),Ut(this),this._remoteHalt(!0),this._loader.dispose(),this._imageLoading=void 0;for(let e of this._drafts.values())window.clearTimeout(e.timer);this._drafts.clear(),this._pending.clear(),this._pendingExpiryTimer!==void 0&&(clearTimeout(this._pendingExpiryTimer),this._pendingExpiryTimer=void 0)}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6}}t(e,i){return T(this._hass,e,i)}st(e){return e?this._hass?.states[e]:void 0}eid(e){return this.res.global.get(e)}roomEntity(e,i){return this.res.rooms.get(e)?.get(i)}get vacuum(){return this.st(this.res.vacuum)}get mapCamera(){return this.st(this.eid("camera.map"))}value(e){let i=this._drafts.get(e);if(i)return String(i.value);let n=this._pending.get(e);return n&&n.until>Date.now()?n.value:this.st(e)?.state}label(e,i){return ue(this.st(e),this.res.deviceName,i)}fmt(e,i){try{return this._hass?.formatEntityState?.(e,i)??i??e.state}catch{return i??e.state}}setOption(e,i){this._optimistic(e,i),this._call("select","select_option",{entity_id:e,option:i})}setSwitch(e,i){this._optimistic(e,i?"on":"off"),this._call("switch",i?"turn_on":"turn_off",{entity_id:e})}stepNumber(e,i){let n=this._drafts.get(e);n&&window.clearTimeout(n.timer);let s=window.setTimeout(()=>{this._drafts.delete(e),this._optimistic(e,String(i)),this._call("number","set_value",{entity_id:e,value:i})},ds);this._drafts.set(e,{value:i,timer:s}),this.requestUpdate()}press(e){this._call("button","press",{entity_id:e})}setTime(e,i){this._optimistic(e,i),this._call("time","set_value",{entity_id:e,time:i})}moreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}confirm(e){this.confirming=e,this.requestUpdate()}toggleExpanded(e){this.expanded.has(e)?this.expanded.delete(e):this.expanded.add(e),this.requestUpdate()}openMenu(e,i,n){this._options.open(e,i,n)}get menuFor(){return this._options.key}remoteStart(e){this.remoteDir!==e&&(this.remoteDir=e,this._remote.start(()=>Ji[e](this.remoteFast)),this.requestUpdate())}remoteStop(){this._remoteHalt(!0)}setRemoteFast(e){this.remoteFast=e,this.requestUpdate()}dock(){this._call("vacuum","return_to_base",{entity_id:this.res.vacuum})}_remoteHalt(e){let i=!!this.remoteDir;this.remoteDir=void 0,this._remote.stop(e&&i),i&&this.requestUpdate()}_sendRemoteMove(e){let i=this._hass;return i?i.callService(E,"vacuum_remote_control_move_step",{entity_id:this.res.vacuum,...e}):Promise.reject(new Error("Home Assistant is unavailable"))}_handleRemoteError(e){this._remote.stop(!1);let i=e instanceof Error?e.message:String(e);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:i})},bubbles:!0,composed:!0})),this.remoteDir&&(this.remoteDir=void 0,this.requestUpdate())}get version(){return lt}get issueUrl(){return ss}get canCopy(){return!!navigator.clipboard?.writeText}_debugInfo(){return Qi(this._hass,this._config,this.res,lt,{mapData:this.eid("camera.map_data"),mapCamera:this.eid("camera.map"),loaded:!!this._loader.map,loading:this._loader.loading,error:this._loader.error,model:this._model(),usesImage:this._usesImage()},this.getBoundingClientRect().width)}downloadDebug(){let e=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");eo(this._debugInfo(),`dreame-vacuum-card-debug-${e}.json`)}async copyDebug(){try{await navigator.clipboard.writeText(JSON.stringify(this._debugInfo(),null,2)),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("about.copied")},bubbles:!0,composed:!0}))}catch(e){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:e?.message??String(e)})},bubbles:!0,composed:!0}))}}startShortcut(e){this._call(E,"vacuum_start_shortcut",{entity_id:this.res.vacuum,shortcut_id:e})}get canReorderRooms(){return!!this._hass?.services?.[E]?.vacuum_set_cleaning_sequence&&!!this.res.vacuum}get cleaningOrder(){if(this._pendingSequence&&this._pendingSequence.until>Date.now())return this._pendingSequence.order;let e=this.vacuum?.attributes.cleaning_sequence;return Array.isArray(e)?e.map(Number).filter(Number.isFinite):[]}setCleaningSequence(e){!this.res.vacuum||!e.length||(this._pendingSequence={order:[...e],until:Date.now()+No},this._schedulePendingExpiry(),this.requestUpdate(),this._call(E,"vacuum_set_cleaning_sequence",{entity_id:this.res.vacuum,cleaning_sequence:e}))}get canIgnoreObstacle(){return!!this._hass?.services?.[E]?.vacuum_set_obstacle_ignore&&!!this.res.vacuum}setObstacleIgnore(e,i,n){this.res.vacuum&&this._call(E,"vacuum_set_obstacle_ignore",{entity_id:this.res.vacuum,x:e,y:i,obstacle_ignored:n})}get canRestoreMap(){return!!this._hass?.services?.[E]?.vacuum_restore_map&&!!this.res.vacuum}restoreMap(e,i){this.res.vacuum&&this._call(E,"vacuum_restore_map",{entity_id:this.res.vacuum,map_id:e,recovery_map_index:i})}selectFloor(e,i){let n=this.eid("select.selected_map"),s=this.st(n),r=s?.attributes.options??[];n&&U(s)&&r.includes(e)?this.setOption(n,e):this.res.vacuum&&i!==void 0&&this._call(E,"vacuum_select_map",{entity_id:this.res.vacuum,map_id:i})}get scheduleEntity(){return this._hass?So(this._hass,this._config?.schedule_entity):void 0}get scheduleScript(){return this._hass?zo(this._hass,this._config?.schedule_script):void 0}get alarmEntity(){return this._hass?Mo(this._hass,this._config?.alarm_entity):void 0}get alarmMotionBypassEntity(){return this._hass?Eo(this._hass,this._config?.alarm_motion_bypass_entity):void 0}_syncSchedules(e=!1){let i=this._hass,n=this.scheduleEntity;if(!i||!n||!this.isConnected)return;let s=i.states[n],r=`${n}#${s?.state??""}#${s?.last_updated??""}`;!e&&r===this._scheduleKey||(this._scheduleKey=r,this._loadSchedules(n))}async _loadSchedules(e){let i=this._hass;if(!i)return;let n=++this._scheduleReq;this.schedulesLoading=!0,this.requestUpdate();try{let s=await i.callWS({type:"todo/item/list",entity_id:e});if(n!==this._scheduleReq)return;let r=String(this.vacuum?.attributes.selected_map??""),c=(s?.items??[]).map(a=>wo(a,r)).filter(a=>!!a);this.schedules=Yt(c)}catch{}finally{n===this._scheduleReq&&(this.schedulesLoading=!1,this.requestUpdate())}}startNewSchedule(){let e=String(this.vacuum?.attributes.selected_map??"");this.scheduleDraft={enabled:!0,config:Zt(e)},this.confirming=void 0,this.requestUpdate()}editSchedule(e){this.scheduleDraft={uid:e.uid,enabled:e.enabled,config:{...e.config,days:[...e.config.days],rooms:[...e.config.rooms]}},this.confirming=void 0,this.requestUpdate()}cancelScheduleEdit(){this.scheduleDraft=void 0,this.confirming=void 0,this.requestUpdate()}updateScheduleDraft(e){this.scheduleDraft&&(this.scheduleDraft={...this.scheduleDraft,config:{...this.scheduleDraft.config,...e}},this.requestUpdate())}async saveScheduleDraft(){let e=this.scheduleEntity,i=this.scheduleDraft,n=this._hass;if(!e||!i||!n)return;let s=i.config,r=$o(s,ct(s,this.vacuum,(a,d)=>this.t(a,d)),(a,d)=>this.t(a,d)),c=JSON.stringify(s);try{i.uid?await n.callService("todo","update_item",{entity_id:e,item:i.uid,rename:r,status:i.enabled?"needs_action":"completed",description:c}):await n.callService("todo","add_item",{entity_id:e,item:r,description:c}),this.scheduleDraft=void 0,this.confirming=void 0,await this._loadSchedules(e)}catch(a){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:a?.message??String(a)})},bubbles:!0,composed:!0}))}}async toggleSchedule(e){let i=this.scheduleEntity,n=this._hass;if(!i||!n)return;let s=!e.enabled;this.schedules=Yt(this.schedules.map(r=>r.uid===e.uid?{...r,enabled:s}:r)),this.requestUpdate();try{await n.callService("todo","update_item",{entity_id:i,item:e.uid,status:s?"needs_action":"completed"}),await this._loadSchedules(i)}catch(r){await this._loadSchedules(i),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}async deleteSchedule(e){let i=this.scheduleEntity,n=this._hass;if(!(!i||!n))try{await n.callService("todo","remove_item",{entity_id:i,item:e.uid}),this.scheduleDraft=void 0,this.confirming=void 0,await this._loadSchedules(i)}catch(s){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:s?.message??String(s)})},bubbles:!0,composed:!0}))}}toggleSwitch(e){let n=!(this.value(e)==="on"),s=e.split(".")[0]||"switch";this._optimistic(e,n?"on":"off"),this._call(s,n?"turn_on":"turn_off",{entity_id:e})}confirmAction(e,i){this.confirming===e?(this.confirming=void 0,i()):this.confirming=e,this.requestUpdate()}async testSchedule(e){let i=this.scheduleScript,n=this._hass;if(!i||!n)return;let s=i.replace(/^script\./,"");try{await n.callService("script",s,{schedule:e,force_test:!0}),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("schedule.test_sent")},bubbles:!0,composed:!0}))}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}get canManageTempMap(){let e=this._hass?.services?.[E];return!!this.res.vacuum&&!!(e?.vacuum_save_temporary_map&&e?.vacuum_discard_temporary_map)}saveTemporaryMap(){this.res.vacuum&&this._call(E,"vacuum_save_temporary_map",{entity_id:this.res.vacuum})}discardTemporaryMap(){this.res.vacuum&&this._call(E,"vacuum_discard_temporary_map",{entity_id:this.res.vacuum})}formatDate(e){let i=this._hass;if(!i||!Number.isFinite(e))return"";let n=i.locale??{language:i.language},s=n.time_format==="12"?!0:n.time_format==="24"?!1:void 0,r=n.time_zone==="server"?i.config?.time_zone:void 0;try{return new Intl.DateTimeFormat(n.language||i.language,{day:"numeric",month:"short",hour:"numeric",minute:"2-digit",hour12:s,timeZone:r}).format(new Date(e*1e3))}catch{return new Date(e*1e3).toLocaleString()}}async _call(e,i,n){try{await this._hass?.callService(e,i,n)}catch(s){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:s?.message??String(s)})},bubbles:!0,composed:!0}))}}_optimistic(e,i){this._pending.set(e,{value:i,until:Date.now()+No}),this._schedulePendingExpiry(),this.requestUpdate()}_schedulePendingExpiry(){this._pendingExpiryTimer!==void 0&&clearTimeout(this._pendingExpiryTimer);let e=[...this._pending.values()].map(n=>n.until);if(this._pendingSequence&&e.push(this._pendingSequence.until),!e.length){this._pendingExpiryTimer=void 0;return}let i=Math.min(...e);this._pendingExpiryTimer=setTimeout(()=>{this._pendingExpiryTimer=void 0,this._dropSettledPending(),this.requestUpdate()},Math.max(0,i-Date.now()+1))}_dropSettledPending(){let e=Date.now();for(let[i,n]of this._pending)(n.until<=e||this.st(i)?.state===n.value)&&this._pending.delete(i);if(this._pendingSequence){let i=this.vacuum?.attributes.cleaning_sequence,n=Array.isArray(i)&&i.length===this._pendingSequence.order.length&&i.every((s,r)=>Number(s)===this._pendingSequence.order[r]);(this._pendingSequence.until<=e||n)&&(this._pendingSequence=void 0)}this._schedulePendingExpiry()}_modes(){let e=this._config?.modes?.length?this._config.modes:V,i=!!this._model();return e.filter(n=>i||n==="all"||n==="rooms")}get mode(){let e=this._modes();return e.includes(this._mode)?this._mode:e[0]??"all"}_setMode(e){this._mode=e,e!=="spot"&&e!=="goto"&&(this._point=void 0),this.requestUpdate()}_toggleRoom(e){if(this.mode!=="rooms"){if(!this._modes().includes("rooms"))return;this._mode="rooms",this._selected=[]}this._selected=this._selected.includes(e)?this._selected.filter(i=>i!==e):[...this._selected,e],this.requestUpdate()}_onMapTap(e){this._beforeTap={mode:this._mode,selected:this._selected,point:this._point},e(),this.requestUpdate()}_undoMapTap(){if(!this._beforeTap)return;let{mode:e,selected:i,point:n}=this._beforeTap;this._beforeTap=void 0,this._mode=e,this._selected=i,this._point=n,this.requestUpdate()}_clearSelection(){this._selected=[],this._zones=[],this._point=void 0,this._beforeTap=void 0,this._stainCleaning=!1,this.requestUpdate()}get rooms(){let e=this._loader.map?.segments.map(i=>({id:i.id,name:i.name??`#${i.id}`}));return pe(this._hass,this.res,e)}_usesImage(){if(this._loader.map)return!1;let e=this.st(this.eid("camera.map_data"));return!y(e)||!!this._loader.error&&!this._loader.loading}_loadImage(){let e=this.mapCamera,i=y(e)?e.attributes.entity_picture:void 0;if(!i||i===this._image?.url||i===this._imageLoading||!Array.isArray(e?.attributes.calibration_points))return;this._imageLoading=i;let n=new Image;n.onload=()=>{this._imageLoading===i&&(this._image={url:i,width:n.naturalWidth,height:n.naturalHeight},this._imageLoading=void 0,this.requestUpdate())},n.onerror=()=>{this._imageLoading===i&&(this._imageLoading=void 0),this.requestUpdate()},n.src=this._hass?.hassUrl?this._hass.hassUrl(i):i}_model(){if(this._loader.map)return this._loader.map;if(!this._usesImage()||!this._image)return;let e=this.mapCamera;if(e)return(this._imageModel?.key!==e||this._imageModel.image!==this._image)&&(this._imageModel={key:e,image:this._image,model:Ii(e.attributes,this._image.url,this._image.width,this._image.height)}),this._imageModel.model}_canStainClean(){let e=this.vacuum;if(!e)return!1;let i=e.attributes.capabilities;if(!(Array.isArray(i)&&(i.includes("mopping_settings")||i.includes("self_wash_base"))))return!1;let s=this.eid("select.cleaning_mode");return(s?this.value(s)??this.st(s)?.state:void 0)!=="sweeping"}_primary(){let e=this.vacuum,i=this.res.vacuum;if(!e||!y(e))return{label:this.t("action.start"),icon:"mdi:play"};let n=e.attributes;if(e.state==="cleaning"||e.state==="returning"&&!n.returning_paused)return{label:this.t("action.pause"),icon:"mdi:pause",run:()=>this._call("vacuum","pause",{entity_id:i})};if(e.state==="paused"||n.returning_paused)return{label:this.t("action.resume"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:i})};let s=this._repeats,r=this._stainCleaning&&this._canStainClean()?{water_stain_cleaning:!0}:{};switch(this.mode){case"rooms":{let c=this._selected.length;return{label:c===1?this.t("action.clean_room"):c?this.t("action.clean_rooms",{n:c}):this.t("action.start"),icon:"mdi:play",run:c?()=>this._call(E,"vacuum_clean_segment",{entity_id:i,segments:this._selected,repeats:s,...r}):void 0}}case"zone":{let c=this._zones.length;return{label:c===1?this.t("action.clean_zone"):c?this.t("action.clean_zones",{n:c}):this.t("action.start"),icon:"mdi:play",run:c?()=>this._call(E,"vacuum_clean_zone",{entity_id:i,zone:this._zones,repeats:s,...r}):void 0}}case"spot":return{label:this.t("action.clean_spot"),icon:"mdi:play",run:this._point?()=>this._call(E,"vacuum_clean_spot",{entity_id:i,points:[this._point],repeats:s,...r}):void 0};case"goto":return{label:this.t("action.go_here"),icon:"mdi:map-marker-right-outline",run:this._point?()=>this._call(E,"vacuum_goto",{entity_id:i,x:this._point[0],y:this._point[1]}):void 0};default:return{label:this.t("action.start"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:i})}}}_hidden(e){return!!this._config?.hide?.includes(e)}render(){return!this._config||!this._hass?m:!this.res.deviceId&&!this.res.vacuum?u`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum"></ha-icon><div class="alert-text">${this.t("error.no_device")}</div></div></div></ha-card>`:this.vacuum?u`<ha-card>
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
    </ha-card>`:u`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum-alert"></ha-icon><div class="alert-text">${this.t("error.not_found")}</div></div></div></ha-card>`}_header(){let e=this.vacuum,i=this.st(this.eid("sensor.error")),n=e.state==="error"||y(i)&&!Ro.has(i.state),s=String(e.attributes.vacuum_state??""),r=F.has(e.state)||!!e.attributes.washing||!!e.attributes.drying||s==="washing"||s==="washing_paused"||s==="drying",c=n?"var(--error-color, #db4437)":r?"var(--card-accent)":"var(--state-inactive-color, #9e9e9e)",a=this.st(this.eid("sensor.state")),d=this.st(this.eid("sensor.status")),l=[y(a)?this.fmt(a):y(d)?this.fmt(d):this.fmt(e)],p=this.st(this.eid("sensor.cleaning_progress"));F.has(e.state)&&y(p)&&Number(p.state)>0&&l.push(this.fmt(p));let g=this.st(this.eid("sensor.current_room"));e.state==="cleaning"&&y(g)&&l.push(g.state);let h=this._config.name||this.res.deviceName||String(e.attributes.friendly_name??""),f=this.st(this.eid("sensor.battery_level")),b=y(f)?Number(f.state):Number(e.attributes.battery_level??e.attributes.battery),_=this.st(this.eid("binary_sensor.charging_state"))?.state==="on"||!!e.attributes.charging,x=b<=15?"var(--error-color, #db4437)":b<=30?"var(--warning-color, #ffa600)":_?"var(--success-color, #43a047)":"var(--secondary-text-color)",M=this._config.icon||(n?"mdi:robot-vacuum-alert":"mdi:robot-vacuum"),A=()=>this.moreInfo(e.entity_id);return u`<div class="tile" style="--tile-color:${c}">
      <div class="tile-main" role="button" tabindex="0" @click=${A} @keydown=${oe(A)}>
        <div class="tile-icon"><ha-icon icon=${M}></ha-icon>${n?u`<span class="badge"><ha-icon icon="mdi:exclamation-thick"></ha-icon></span>`:m}</div>
        <div class="tile-info">
          <span class="primary">${h}</span>
          <span class="secondary">${l.filter(Boolean).join(" \xB7 ")}</span>
        </div>
      </div>
      ${Number.isFinite(b)?u`<button class="battery" style="--battery-color:${x}" title=${this.t("status.battery")}
            @click=${()=>this.moreInfo(f?.entity_id??e.entity_id)}>
            <ha-icon icon=${us(b,_)}></ha-icon>${Math.round(b)}%
          </button>`:m}
    </div>`}_alerts(){let e=[],i=this.vacuum;y(i)||e.push({type:"warning",icon:"mdi:wifi-off",title:this.t("status.offline")});let n=this.st(this.eid("sensor.error")),s=this.eid("button.clear_warning");if(y(n)&&!Ro.has(n.state)){let l=String(n.attributes.description??"");e.push({type:"error",icon:"mdi:alert-circle-outline",title:this.fmt(n),text:l&&l!==this.fmt(n)?l:void 0,entity:n.entity_id,action:s&&this.st(s)?.state!=="unavailable"?{label:this.label(s),run:()=>this.press(s)}:void 0})}else{let l=this.st(this.eid("binary_sensor.problem"));l?.state==="on"&&e.push({type:"warning",icon:"mdi:alert-outline",title:this.label(l.entity_id),text:[l.attributes.type,l.attributes.code].filter(Boolean).join(" "),entity:l.entity_id})}let r=this.st(this.eid("sensor.low_water_warning"));y(r)&&r.state!=="no_warning"&&e.push({type:"warning",icon:"mdi:water-alert-outline",title:this.fmt(r),entity:r.entity_id});for(let l of Co){let p=this.st(this.eid(l));y(p)&&!To.has(p.state)&&e.push({type:"warning",icon:"mdi:alert-outline",title:`${this.label(p.entity_id)}: ${this.fmt(p)}`,entity:p.entity_id})}let c=this.st(this.eid("binary_sensor.maintenance")),a=c?.state==="on"?c.attributes.items??[]:[],d=st([...se.map(l=>Kt(this,l)).filter(({left:l})=>y(l)&&Number(l.state)<=5),...a.map(l=>nt(this,l))]);return d.length&&e.push({type:"info",icon:"mdi:wrench-clock",title:this.t("sheet.maintenance"),text:d.map(l=>rt(this,l)).join(" \xB7 "),action:{label:this.t("common.more_info"),run:()=>this._openSheet("maintenance")}}),e.length?u`<div class="alerts">
      ${e.map(l=>u`<div class="alert ${l.type}" role=${l.type==="error"?"alert":"status"}>
        <ha-icon icon=${l.icon}></ha-icon>
        <div class="alert-text" role=${l.entity?"button":m} tabindex=${l.entity?"0":m}
          @click=${()=>l.entity&&this.moreInfo(l.entity)} @keydown=${oe(()=>l.entity&&this.moreInfo(l.entity))}>
          <div class="alert-title">${l.title}</div>
          ${l.text?u`<div>${l.text}</div>`:m}
        </div>
        ${l.action?u`<button class="text-button" @click=${l.action.run}>${l.action.label}</button>`:m}
      </div>`)}
    </div>`:m}_status(){let e=this.vacuum;if(!y(e))return m;let i=[],n=(a,d,l,p)=>{let g=this.st(this.eid(a));y(g)&&i.push(u`<button class="chip" @click=${()=>this.moreInfo(g.entity_id)}>
        <ha-icon icon=${d}></ha-icon>${p?u`<span class="label">${p}</span>`:m}<span>${l??this.fmt(g)}</span>
      </button>`)},s=F.has(e.state);if(s){let a=this.st(this.eid("sensor.cleaning_progress"));y(a)&&Number(a.state)>0&&n("sensor.cleaning_progress","mdi:progress-check"),n("sensor.cleaned_area","mdi:texture-box"),n("sensor.cleaning_time","mdi:timer-outline"),e.state==="cleaning"&&n("sensor.current_room","mdi:map-marker-outline")}let r=!1;for(let[a,d]of[["sensor.self_wash_base_status","mdi:water-sync"],["sensor.auto_empty_status","mdi:delete-empty-outline"],["sensor.drainage_status","mdi:water-pump"],["sensor.station_drainage_status","mdi:water-pump"],["sensor.dust_bag_drying_status","mdi:sack"]]){if(a==="sensor.station_drainage_status"&&r)continue;let l=this.st(this.eid(a));y(l)&&!ls.has(l.state)&&(n(a,d),a==="sensor.drainage_status"&&(r=!0))}let c=this.st(this.eid("sensor.drying_progress"));if(y(c)&&Number(c.state)>0){let a=this.st(this.eid("sensor.drying_left"));n("sensor.drying_progress","mdi:fan",`${this.fmt(c)}${y(a)?` \xB7 ${this.fmt(a)}`:""}`,this.t("status.drying"))}if(!s){let a=this.st(this.eid("sensor.cleaned_area")),d=this.st(this.eid("sensor.cleaning_time"));y(a)&&Number(a.state)>0&&n("sensor.cleaned_area","mdi:history",[this.fmt(a),y(d)?this.fmt(d):""].filter(Boolean).join(" \xB7 "),this.t("status.last_run"))}return i.length?u`<div class="chips status">${i}</div>`:m}_map(){let e=this._model(),i=this.mode;if(e){let c=this._config,a=(((e.rotation??0)+(c.rotate??0))%360+360)%360,d=Qe(e.bounds,a),l=Math.min(1.8,Math.max(.8,(d.maxX-d.minX)/Math.max(1,d.maxY-d.minY))),p=c.map_height?`height:${Number(c.map_height)}px`:`height:calc(100cqw / ${l.toFixed(3)} + ${Ho}px)`,g="";i==="zone"?g=this._zones.length>=et?this.t("map.max_zones",{n:et}):this.t(this._zones.length?"hint.zone_edit":"hint.zone"):i==="spot"&&!this._point?g=this.t("hint.spot"):i==="goto"&&!this._point&&(g=this.t("hint.goto"));let h=i==="rooms"?this._roomChips("map-rooms"):i==="all"?this._orderStrip():m,f=this._mapExtras(),b=this.vacuum,_=b&&b.state==="cleaning"?Number(b.attributes.current_segment):NaN;return u`<div class="map-wrap">
          <frhome-dreame-card-map
            style=${p}
            .model=${e}
            .mode=${i}
            .rooms=${this.rooms}
            .selected=${this._selected}
            .zones=${this._zones}
            .point=${this._point}
            .extraRotation=${c.rotate??0}
            .insetBottom=${Ho}
            .simplifyMap=${c.simplify_map!==!1}
            .currentRoom=${Number.isFinite(_)?_:void 0}
            .showPath=${c.show_path!==!1}
            .showRestrictions=${c.show_restrictions!==!1}
            .showLabels=${c.show_room_labels!==!1}
            .furniture=${c.show_furniture===!1?Jt:f.furniture}
            .carpets=${c.show_furniture===!1?Jt:f.carpets}
            .obstacles=${c.show_obstacles===!1?Jt:f.obstacles}
            .features=${c.show_restrictions===!1?Pe:f.features}
            @obstacle-tap=${x=>this._obstaclePop.open(x.detail.id,x.detail.anchor,x.detail.keyboard)}
            .labels=${{zoomIn:this.t("map.zoom_in"),zoomOut:this.t("map.zoom_out"),fit:this.t("map.fit"),deleteZone:this.t("map.delete_zone"),editZone:this.t("map.edit_zone")}}
            @room-tap=${x=>this._onMapTap(()=>this._toggleRoom(x.detail.id))}
            @zones-change=${x=>{this._zones=x.detail.zones,this.requestUpdate()}}
            @point-change=${x=>this._onMapTap(()=>this._point=x.detail.point)}
            @tap-undo=${()=>this._undoMapTap()}
          ></frhome-dreame-card-map>
          ${this._targetTools("map-tools")}
          ${h!==m?h:g?u`<div class="map-hint">${g}</div>`:m}
        </div>
        ${e.kind==="image"?u`<div class="map-note">${this.t("map.static_hint")}</div>`:m}`}let n=!!this.eid("camera.map_data")||!!this.eid("camera.map"),s=this._loader.loading||!!this._imageLoading,r=n?u`<div class="map-wrap"><div class="map-placeholder">
          <ha-icon icon=${s?"mdi:map-clock-outline":"mdi:map-marker-off-outline"}></ha-icon>
          <span>${this.t(s?"map.loading":"map.unavailable")}</span>
          ${!s&&!this.eid("camera.map_data")?u`<span>${this.t("map.static_hint")}</span>`:m}
        </div></div>`:m;return u`${r}${this._roomChips("chips rooms")}`}_cleaningOrder(){let e=this.rooms.filter(s=>!s.hidden),i=this.cleaningOrder;if(i.length){let s=new Map(i.map((r,c)=>[r,c]));return[...e].sort((r,c)=>(s.get(r.id)??99)-(s.get(c.id)??99))}let n=s=>Number(this.value(this.roomEntity(s.id,"select.order")??""));return e.every(s=>Number.isFinite(n(s)))?[...e].sort((s,r)=>n(s)-n(r)):e}_orderStrip(){let e=this._cleaningOrder();if(e.length<2)return m;let i=this.vacuum,n=!!i&&F.has(i.state),s=n?Number(i.attributes.current_segment):NaN,r=new Set(n&&Array.isArray(i.attributes.completed_segments)?i.attributes.completed_segments.map(Number):[]),c=this.t("group.order");return u`<div class="map-rooms" role="group" aria-label=${c} @wheel=${be} @scroll=${_e}
      @pointerdown=${ve} @pointermove=${ye} @pointerup=${q} @pointercancel=${q}>
      <span class="strip-label" title=${c}><ha-icon icon="mdi:sort-numeric-ascending"></ha-icon><span>${c}</span></span>
      ${e.map((a,d)=>{let l=r.has(a.id);return u`<button
          class="chip ${l?"done":""}"
          aria-current=${a.id===s?"true":m}
          title=${`${d+1}. ${a.name}`}
          @click=${()=>this._openRoom(a.id)}
        >
          <span class="order ${l?"check":""}">${l?u`<ha-icon icon="mdi:check"></ha-icon>`:d+1}</span><span>${a.name}</span>
        </button>`})}
    </div>`}_onSheetSwitched(){if(this._sheet===this._shownSheet||(this._shownSheet=this._sheet,!this._sheet))return;let e=this.renderRoot.querySelector(".dialog-content");e&&(e.scrollTop=0);let i=this.renderRoot.querySelector(".dialog-tabs"),n=i?.querySelector('[aria-selected="true"]');if(i&&n){let s=n.offsetLeft-(i.clientWidth-n.offsetWidth)/2;i.scrollTo({left:Math.max(0,s),behavior:"auto"})}}_scrollStripToCurrent(){let e=this.renderRoot.querySelector('.map-rooms .chip[aria-current="true"]'),i=e?.title;if(!e||i===this._stripRoom){e||(this._stripRoom=void 0);return}this._stripRoom=i;let n=e.parentElement,s=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;n.scrollTo({left:e.offsetLeft-(n.clientWidth-e.offsetWidth)/2,behavior:s?"auto":"smooth"})}_openRoom(e){this.expanded.add(`room-${e}`),this._openSheet("rooms")}_mapExtras(){let e=this.mapCamera;if(!this._extrasCache||this._extrasCache.key!==e){let i=e?.attributes;this._extrasCache={key:e,furniture:Fi(i),carpets:qi(i),obstacles:ji(i),features:Vi(i)}}return this._extrasCache}_obstaclePanel(){let e=this._mapExtras().obstacles.find(n=>n.id===this._obstaclePop.key),i=e?u`${e.picture?u`<img class="obstacle-photo" src=${e.picture} alt=${e.type??""} />`:u`<div class="obstacle-photo none"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
          <div class="obstacle-info">
            <strong>${e.type??this.t("obstacle.unknown")}</strong>
            <span class="muted">${[e.room,e.possibility!==void 0?this.t("obstacle.confidence",{n:e.possibility}):""].filter(Boolean).join(" \xB7 ")}</span>
            ${e.ignored?u`<span class="muted">${this.t("obstacle.ignored")}</span>`:m}
            ${this.canIgnoreObstacle?u`<button class="text-button obstacle-action" @click=${()=>{this.setObstacleIgnore(e.x,e.y,!e.ignored),this._obstaclePop.close()}}>
                  <ha-icon icon=${e.ignored?"mdi:eye-outline":"mdi:eye-off-outline"}></ha-icon>
                  <span>${this.t(e.ignored?"obstacle.unignore":"obstacle.ignore")}</span>
                </button>`:m}
          </div>`:m;return this._obstaclePop.render(i,"dialog",e?.type??this.t("obstacle.unknown"))}_roomChips(e){let i=this.rooms.filter(n=>!n.hidden);return this.mode!=="rooms"||!i.length?m:u`<div class=${e} role="group" aria-label=${this.t("mode.rooms")} @wheel=${be} @scroll=${_e}
      @pointerdown=${ve} @pointermove=${ye} @pointerup=${q} @pointercancel=${q}>
      ${i.map(n=>{let s=this._selected.indexOf(n.id);return u`<button class="chip" aria-pressed=${s>=0?"true":"false"} style="--chip-color:${K(n.id)}" @click=${()=>this._toggleRoom(n.id)}>
          ${s>=0?u`<span class="order">${s+1}</span>`:u`<ha-icon icon=${n.icon||"mdi:home-outline"}></ha-icon>`}<span>${n.name}</span>
        </button>`})}
    </div>`}_floorChip(){let e=this.eid("select.selected_map"),i=this.st(e),n=i?.attributes.options??[];if(!e||!U(i)||n.length<2)return m;let s=this.label(e),r=this.value(e)??i.state,c=`${s}: ${this.fmt(i,r)}`,a=u`<ha-icon icon="mdi:layers-outline"></ha-icon><span class="chip-value">${this.fmt(i,r)}</span>`,d=this.vacuum;if(d&&F.has(d.state))return u`<span class="chip floor" title=${c}>${a}</span>`;if(!D)return u`<label class="chip floor" title=${c}>${a}<ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>
        <select aria-label=${s} .value=${r} @change=${p=>this.setOption(e,p.target.value)}>
          ${n.map(p=>u`<option value=${p} ?selected=${p===r}>${this.fmt(i,p)}</option>`)}
        </select>
      </label>`;let l=this.menuFor===e;return u`<button class="chip floor" aria-haspopup="listbox" aria-expanded=${l?"true":"false"} aria-label=${c} title=${c}
      @click=${p=>this.openMenu(e,p.currentTarget,p.detail===0)}>
      ${a}<ha-icon class="chevron" icon=${l?"mdi:menu-up":"mdi:menu-down"}></ha-icon>
    </button>`}_scheduleChip(){if(!this.scheduleEntity)return m;let e=Gt(this.schedules),i=["schedule.day_1","schedule.day_2","schedule.day_3","schedule.day_4","schedule.day_5","schedule.day_6","schedule.day_7"],n=e?`${e.isToday?this.t("schedule.today_short"):e.isTomorrow?this.t("schedule.tomorrow_short"):this.t(i[e.day-1])} ${e.time}`:this.t("sheet.schedule");return u`<button class="chip ${e?"active":""}" aria-label=${this.t("sheet.schedule")} title=${this.t("sheet.schedule")}
      @click=${()=>this._openSheet("schedule")}>
      <ha-icon icon=${e?"mdi:calendar-clock":"mdi:calendar-clock-outline"}></ha-icon><span>${n}</span>
    </button>`}_targetTools(e){let i=this.mode,n=i==="rooms"||i==="zone"||i==="spot",s=this._selected.length||this._zones.length||this._point,r=this._floorChip(),c=this._scheduleChip();if(!n&&!s&&r===m&&c===m)return m;let a=`${this.t("action.passes")} \xD7${this._repeats}`,d=n&&this._canStainClean();return u`<div class=${e}>
      ${r}
      ${c}
      ${n?u`<button class="chip" aria-label=${a} title=${a} @click=${()=>{this._repeats=this._repeats%3+1,this.requestUpdate()}}>
            <ha-icon icon="mdi:repeat"></ha-icon><span>×${this._repeats}</span>
          </button>`:m}
      ${d?u`<button class="chip" aria-pressed=${this._stainCleaning?"true":"false"} aria-label=${this.t("action.stain_cleaning")} title=${this.t("action.stain_cleaning")}
            @click=${()=>{this._stainCleaning=!this._stainCleaning,this.requestUpdate()}}>
            <ha-icon icon="mdi:water-check-outline"></ha-icon><span>${this.t("action.stain_cleaning")}</span>
          </button>`:m}
      ${s?u`<button class="chip" aria-label=${this.t("action.clear")} title=${this.t("action.clear")} @click=${()=>this._clearSelection()}>
            <ha-icon icon="mdi:close-circle-outline"></ha-icon><span>${this.t("action.clear")}</span>
          </button>`:m}
    </div>`}_shortcutsBar(){let e=Object.values(this.vacuum?.attributes.shortcuts??{});return e.length?u`<div class="shortcuts-strip" role="group" aria-label=${this.t("group.shortcuts")} @wheel=${be} @scroll=${_e}
      @pointerdown=${ve} @pointermove=${ye} @pointerup=${q} @pointercancel=${q}>
      ${e.map(i=>u`<button class="chip ${i.running?"active":""}" @click=${()=>this.startShortcut(i.id)}>
        <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${i.name}</span>
      </button>`)}
    </div>`:m}_modesBar(){let e=this._modes();if(e.length<2)return m;let i=this.mode;return u`<div class="segmented" role="radiogroup">
        ${e.map(n=>u`<button class="option" role="radio" aria-checked=${i===n?"true":"false"} aria-label=${this.t(`mode.${n}`)} title=${this.t(`mode.${n}`)} @click=${()=>this._setMode(n)}>
          <ha-icon icon=${cs[n]}></ha-icon><span>${this.t(`mode.${n}`)}</span>
        </button>`)}
      </div>
      ${this._model()?m:this._targetTools("chips tools")}`}_quick(){let n=(y(this.st(this.eid("number.wetness_level")))?at.filter(r=>r!=="select.mop_pad_humidity"):at).map(r=>this.eid(r)).filter(r=>!!r&&U(this.st(r))),s=this.value(this.eid("switch.customized_cleaning")??"")==="on";return!n.length&&!s?m:u`<div class="quick">
      ${n.map(r=>{let c=this.st(r),a=this.label(r),d=r.startsWith("number.")?jt(this,c,a):Vt(this,c,a);return u`<div class="quick-item"><span class="quick-label">${a}</span>${d}</div>`})}
      ${s?u`<button class="chip quick-note" @click=${()=>this._openSheet("rooms")}>
            <ha-icon icon="mdi:tune-vertical"></ha-icon><span>${this.t("rooms.customize")}</span>
          </button>`:m}
    </div>`}_actions(){let e=this.vacuum,i=this._primary(),n=this.res.vacuum,s=y(e),r=s&&F.has(e.state),c=s&&e.state!=="docked"&&e.state!=="returning";return u`<div class="actions">
      <button class="button primary" ?disabled=${!i.run} @click=${()=>i.run?.()}>
        <ha-icon icon=${i.icon}></ha-icon><span>${i.label}</span>
      </button>
      ${r?u`<button class="button icon" aria-label=${this.t("action.stop")} title=${this.t("action.stop")} @click=${()=>this._call("vacuum","stop",{entity_id:n})}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`:m}
      <button class="button icon" ?disabled=${!c} aria-label=${this.t("action.dock")} title=${this.t("action.dock")} @click=${()=>this._call("vacuum","return_to_base",{entity_id:n})}>
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      <button class="button icon" ?disabled=${!s} aria-label=${this.t("action.locate")} title=${this.t("action.locate")} @click=${()=>this._call("vacuum","locate",{entity_id:n})}>
        <ha-icon icon="mdi:bell-ring-outline"></ha-icon>
      </button>
      ${this._hass?.services?.[E]?.vacuum_remote_control_move_step?u`<button class="button icon" ?disabled=${!s} aria-label=${this.t("sheet.remote")} title=${this.t("sheet.remote")} @click=${()=>this._openSheet("remote")}>
            <ha-icon icon="mdi:gamepad-round-outline"></ha-icon>
          </button>`:m}
    </div>`}_menu(){let e=se.some(s=>{let r=this.st(this.eid(`sensor.${s.key}_left`));return y(r)&&Number(r.state)<=10}),i=Co.some(s=>{let r=this.st(this.eid(s));return y(r)&&!To.has(r.state)}),n={maintenance:e||this.st(this.eid("binary_sensor.maintenance"))?.state==="on",station:i};return u`<div class="menu">
      ${Fe.map(s=>u`<button class="menu-item" @click=${()=>this._openSheet(s.name)}>
        ${n[s.name]?u`<span class="dot"></span>`:m}
        <ha-icon icon=${s.icon}></ha-icon><span>${this.t(`sheet.${s.name}`)}</span>
      </button>`)}
    </div>`}_openSheet(e){this._options.close(),this._obstaclePop.close(),e!=="remote"&&this._remoteHalt(!0),this._sheet=e,this.confirming=void 0,e==="schedule"&&(this.scheduleDraft=void 0,this._syncSchedules(!0)),this.requestUpdate()}_closeSheet(){this._options.close(),this._remoteHalt(!0),this._sheet=void 0,this.scheduleDraft=void 0,this.confirming=void 0,this.requestUpdate()}updated(){this._measureScreen(),this._scrollStripToCurrent(),this._onSheetSwitched(),this.renderRoot.querySelectorAll(".map-rooms, .shortcuts-strip").forEach(Ie);let e=this.renderRoot.querySelector("dialog");e&&(this._sheet&&!e.open?e.showModal():!this._sheet&&e.open&&e.close()),e?.open?io(this):Ut(this)}_selectMenu(){let e=this.menuFor,i=this.st(e),n=e?this.value(e):void 0,s=i?.attributes.options??[],r=i&&e?s.map(c=>u`<button
          class="menu-option"
          role="option"
          aria-selected=${c===n?"true":"false"}
          @click=${()=>{c!==n&&this.setOption(e,c),this._options.close()}}
        >
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(i,c)}</span>
        </button>`):m;return this._options.render(r,"listbox",e?this.label(e):"")}_dialog(){let e=this._sheet,i=(()=>{switch(e){case"cleaning":return ho(this);case"rooms":return go(this);case"station":return fo(this);case"maintenance":return bo(this);case"settings":return _o(this);case"history":return vo(this);case"schedule":return Ao(this);case"remote":return yo(this);default:return m}})(),n=this.scheduleEntity?[...Fe.slice(0,2),{name:"schedule",icon:"mdi:calendar-clock-outline"},...Fe.slice(2)]:Fe;return u`<dialog
      class=${e&&e!=="remote"?"tabbed":""}
      aria-labelledby="sheet-title"
      @close=${()=>this._sheet&&this._closeSheet()}
      @click=${s=>s.target===s.currentTarget&&Date.now()-this._options.closedAt>300&&this._closeSheet()}
    >
      ${e?u`<div class="dialog-header">
              <h2 class="dialog-title" id="sheet-title">${this.t(`sheet.${e}`)}</h2>
              <button class="icon-button" aria-label=${this.t("sheet.close")} @click=${()=>this._closeSheet()}><ha-icon icon="mdi:close"></ha-icon></button>
            </div>
            ${e==="remote"?m:u`<div class="dialog-tabs" role="tablist">
                  ${n.map(s=>u`<button class="chip" role="tab" aria-selected=${s.name===e?"true":"false"} aria-pressed=${s.name===e?"true":"false"} @click=${()=>this._openSheet(s.name)}>
                    <ha-icon icon=${s.icon}></ha-icon><span>${this.t(`sheet.${s.name}`)}</span>
                  </button>`)}
                </div>`}
            <div class="dialog-content">${i}</div>
            ${this._selectMenu()}`:m}
    </dialog>`}};we.styles=[$i,Be],we.properties={layout:{reflect:!0}};var ps=["header","alerts","status","map","modes","shortcuts","quick","actions","menu"],Po={simplify_map:!0,show_path:!0,show_restrictions:!0,show_room_labels:!0,show_furniture:!0,show_obstacles:!0,rotate:0,map_height:0};async function ms(){if(customElements.get("ha-form"))return;await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}function hs(t){let o=V.map(e=>({value:e,label:T(t,`mode.${e}`)}));return[{name:"device_id",required:!0,selector:{device:{filter:{integration:E}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"color",selector:{ui_color:{include_none:!1,include_state:!1}}},{name:"modes",selector:{select:{multiple:!0,mode:"list",options:o}}},{name:"default_mode",selector:{select:{mode:"dropdown",options:o}}},{type:"expandable",name:"",flatten:!0,title:T(t,"editor.map_options"),icon:"mdi:map-outline",schema:[{name:"simplify_map",selector:{boolean:{}}},{name:"show_room_labels",selector:{boolean:{}}},{name:"show_path",selector:{boolean:{}}},{name:"show_restrictions",selector:{boolean:{}}},{name:"show_furniture",selector:{boolean:{}}},{name:"show_obstacles",selector:{boolean:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:["0","90","180","270"].map(e=>({value:e,label:`${e}\xB0`}))}}},{name:"map_height",selector:{number:{min:0,max:1200,step:10,mode:"box",unit_of_measurement:"px"}}}]},{type:"expandable",name:"",flatten:!0,title:T(t,"sheet.schedule"),icon:"mdi:calendar-clock-outline",schema:[{name:"schedule_entity",selector:{entity:{domain:"todo"}}},{name:"alarm_entity",selector:{entity:{domain:"alarm_control_panel"}}},{name:"alarm_motion_bypass_entity",selector:{entity:{domain:"input_boolean"}}}]},{name:"hide",selector:{select:{multiple:!0,mode:"list",options:ps.map(e=>({value:e,label:T(t,`editor.section.${e}`)}))}}}]}var ut=class extends HTMLElement{setConfig(o){this._config=o,this._render()}set hass(o){this._hass=o,this._render()}connectedCallback(){ms().then(()=>customElements.whenDefined("ha-form")).then(()=>this._render())}_render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",e=>this._changed(e.detail.value)),this.appendChild(this._form));let o=this._hass;this._form.hass=o,this._form.data={...Po,modes:V,...this._config,rotate:String(this._config.rotate??0)},this._form.schema=hs(o),this._form.computeLabel=e=>T(o,`editor.${e.name}`)}_changed(o){let e={...o};e.rotate!==void 0&&(e.rotate=Number(e.rotate)||0),e.map_height!==void 0&&(e.map_height=Number(e.map_height)||0),Array.isArray(e.modes)&&V.every(i=>e.modes.includes(i))&&e.modes.length===V.length&&delete e.modes;for(let[i,n]of Object.entries(Po))e[i]===n&&delete e[i];for(let i of Object.keys(e)){let n=e[i];(n===""||n===void 0||n===null||Array.isArray(n)&&!n.length)&&delete e[i]}this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};var ht="frhome-dreame-card-rooms-feature",gt="frhome-dreame-card-setting-feature",ft="frhome-dreame-card-station-feature",ei="frhome-dreame-card-setting-feature-editor",ti="frhome-dreame-card-station-feature-editor",gs=["cleaning_mode","suction_level","cleangenius","cleangenius_mode","cleaning_route","wetness_level","water_volume","mop_pad_humidity","mop_pressure","mop_extend_frequency","water_temperature","washing_mode","drying_time","auto_empty_mode","self_clean_frequency","auto_recleaning","auto_rewashing","carpet_cleaning","selected_map"],ii=P`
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
`,B=class extends N{constructor(){super(...arguments);this._resKey=[]}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config=e}get entityId(){return this.context?.entity_id??this.stateObj?.entity_id}get res(){let e=this.hass,i=[e.entities,e.devices,this.entityId];return(!this._res||i.some((n,s)=>n!==this._resKey[s]))&&(this._res=de(e,{type:"custom:frhome-dreame-card",entity:this.entityId}),this._resKey=i),this._res}st(e){return e?this.hass?.states[e]:void 0}eid(e){return this.res.global.get(e)}fmt(e,i){try{return this.hass?.formatEntityState?.(e,i)??i??e.state}catch{return i??e.state}}async call(e,i,n){try{await this.hass?.callService(e,i,n)}catch(s){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:T(this.hass,"error.service",{msg:s?.message??String(s)})},bubbles:!0,composed:!0}))}}shouldUpdate(e){if(!this.hass||!this.entityId)return!1;if(e.size!==1||!e.has("hass"))return!0;let i=e.get("hass");if(!i||Ze(i,this.hass))return!0;let n=this.res;return[n.vacuum,...n.all].some(s=>!!s&&i.states[s]!==this.hass.states[s])}};B.properties={hass:{attribute:!1},context:{attribute:!1},stateObj:{attribute:!1},_config:{state:!0}};var $e=class extends B{constructor(){super(),this._selected=[]}static getStubConfig(){return{type:`custom:${ht}`}}willUpdate(){let o=this.hass&&this.entityId?We(this.st(this.res.vacuum)):void 0;o!==void 0&&(this._floor!==void 0&&o!==this._floor&&(this._selected=[]),this._floor=o)}updated(){Ie(this.renderRoot.querySelector(".rooms"))}toggle(o){this._selected=this._selected.includes(o)?this._selected.filter(e=>e!==o):[...this._selected,o]}clean(){!this._selected.length||!this.res.vacuum||(this.call(E,"vacuum_clean_segment",{entity_id:this.res.vacuum,segments:this._selected}),this._selected=[])}render(){let o=pe(this.hass,this.res).filter(n=>!n.hidden);if(!o.length)return m;let e=this._selected.length,i=e===1?T(this.hass,"action.clean_room"):e?T(this.hass,"action.clean_rooms",{n:e}):T(this.hass,"hint.rooms");return u`
      <div class="rooms" role="group" aria-label=${T(this.hass,"mode.rooms")} @wheel=${be} @scroll=${_e}
        @pointerdown=${ve} @pointermove=${ye} @pointerup=${q} @pointercancel=${q}>
        ${o.map(n=>{let s=this._selected.indexOf(n.id);return u`<button class="room tinted ${s>=0?"on":""}" aria-pressed=${s>=0?"true":"false"} @click=${()=>this.toggle(n.id)}>
            ${s>=0?u`<span class="order">${s+1}</span>`:u`<ha-icon icon=${n.icon||"mdi:home-outline"}></ha-icon>`}<span>${n.name}</span>
          </button>`})}
      </div>
      <button class="play" ?disabled=${!e} aria-label=${i} title=${i} @click=${()=>this.clean()}><ha-icon icon="mdi:play"></ha-icon></button>
    `}};$e.properties={...B.properties,_selected:{state:!0}},$e.styles=[ii,P`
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
    `];var ke=class extends B{constructor(){super(...arguments);this._menu=new ie(this,"select-menu")}static getStubConfig(){return{type:`custom:${gt}`,setting:"cleaning_mode"}}static getConfigElement(){return document.createElement(ei)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._draftTimer)}get entity(){let e=this._config?.setting||"cleaning_mode";return this.st(this.eid(`select.${e}`))??this.st(this.eid(`number.${e}`))}setNumber(e,i){this._draft=i,window.clearTimeout(this._draftTimer),this._draftTimer=window.setTimeout(()=>{this._draft=void 0,this.call("number","set_value",{entity_id:e.entity_id,value:i})},500)}render(){let e=this.entity;if(!U(e))return m;let i=ue(e,this.res.deviceName);if(e.entity_id.startsWith("number.")){let a=Number.isFinite(Number(e.attributes.min))?Number(e.attributes.min):0,d=Number.isFinite(Number(e.attributes.max))?Number(e.attributes.max):100,l=Number.isFinite(Number(e.attributes.step))&&Number(e.attributes.step)>0?Number(e.attributes.step):1,p=this._draft??Number(e.state),g=Number.isFinite(p)?Math.min(d,Math.max(a,p)):a,h=e.attributes.unit_of_measurement?` ${e.attributes.unit_of_measurement}`:"";return u`<div class="select tinted number-row">
        <ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon>
        <span class="name">${i}</span>
        <input class="tile-slider" type="range" min=${a} max=${d} step=${l} .value=${String(g)} aria-label=${i}
          @input=${f=>this.setNumber(e,Number(f.target.value))} />
        <span class="value">${g}${h}</span>
      </div>`}let n=e.attributes.options??[],s=this._config?.setting==="selected_map"&&F.has(this.st(this.res.vacuum)?.state??""),r=a=>{a!==e.state&&this.call("select","select_option",{entity_id:e.entity_id,option:a}),this._menu.close()},c=u`<ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon><span class="name">${i}</span><span class="value">${this.fmt(e)}</span><ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>`;return D?u`
      <button class="select tinted" ?disabled=${s} aria-haspopup="listbox" aria-expanded=${this._menu.key?"true":"false"} aria-label=${`${i}: ${this.fmt(e)}`}
        @click=${a=>this._menu.open(e.entity_id,a.currentTarget,a.detail===0)}>${c}</button>
      ${this._menu.render(n.map(a=>u`<button class="menu-option" role="option" aria-selected=${a===e.state?"true":"false"} @click=${()=>r(a)}>
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(e,a)}</span>
        </button>`),"listbox",i)}
    `:u`<label class="select tinted">${c}<select aria-label=${i} ?disabled=${s} .value=${e.state} @change=${a=>r(a.target.value)}>
        ${n.map(a=>u`<option value=${a} ?selected=${a===e.state}>${this.fmt(e,a)}</option>`)}
      </select></label>`}};ke.properties={...B.properties,_draft:{state:!0}},ke.styles=[ii,Be,P`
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
    `];var Se=class extends B{static getStubConfig(){return{type:`custom:${ft}`}}static getConfigElement(){return document.createElement(ti)}get buttons(){let e=(this._config?.actions?.length?this._config.actions.map(i=>`button.${i}`):xe).map(i=>this.st(this.eid(i))).filter(i=>!!i&&i.state!=="unavailable");return this._config?.actions?.length?e:e.slice(0,4)}press(o){this.call("button","press",{entity_id:o.entity_id}),this._pressed=o.entity_id,window.clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._pressed=void 0,1500)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer)}render(){let o=this.buttons;return!o.length||!y(this.st(this.res.vacuum))?m:u`${o.map(e=>{let i=ue(e,this.res.deviceName);return u`<button class="action tinted ${this._pressed===e.entity_id?"pressed":""}" aria-label=${i} title=${i} @click=${()=>this.press(e)}>
        <ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon>
      </button>`})}`}};Se.properties={...B.properties,_pressed:{state:!0}},Se.styles=[ii,P`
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
    `];var pt=class extends HTMLElement{setConfig(o){this._config=o,this.render()}set hass(o){this._hass=o,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}render(){!this._hass||!this._config||!customElements.get("ha-form")||(this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",o=>{let e={...this._config,...o.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}),this.appendChild(this._form)),this._form.hass=this._hass,this._form.data={setting:"cleaning_mode",...this._config},this._form.schema=[{name:"setting",required:!0,selector:{select:{mode:"dropdown",options:gs.map(o=>({value:o,label:le(o)}))}}}],this._form.computeLabel=()=>T(this._hass,"editor.setting"))}},mt=class extends HTMLElement{constructor(){super(...arguments);this._optionsKey=[]}setConfig(e){this._config=e,this.render()}set hass(e){this._hass=e,this.render()}set context(e){this._context=e,this.render()}set stateObj(e){this._stateObj=e,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}get entityId(){return this._context?.entity_id??this._stateObj?.entity_id}get stationOptions(){let e=this._hass,i=[e.entities,e.devices,e.language,this.entityId];if(!this._options||i.some((n,s)=>n!==this._optionsKey[s])){let n=de(e,{type:"custom:frhome-dreame-card",entity:this.entityId}),s=[];for(let r of xe){let c=e.states[n.global.get(r)??""];c&&s.push({value:r.slice(7),label:ue(c,n.deviceName)})}this._options=s.length?s:xe.map(r=>({value:r.slice(7),label:le(r.slice(7))})),this._optionsKey=i}return this._options}render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",n=>this.changed(n.detail.value?.actions)),this.appendChild(this._form));let e=this._config.actions??[],i=[...this.stationOptions];for(let n of e)i.some(s=>s.value===n)||i.push({value:n,label:le(n)});this._form.hass=this._hass,this._form.data={actions:e},this._form.schema=[{name:"actions",selector:{select:{multiple:!0,mode:"list",options:i}}}],this._form.computeLabel=()=>T(this._hass,"editor.station_actions"),this._form.computeHelper=()=>T(this._hass,"editor.station_actions_helper")}changed(e){let i={...this._config},n=Array.isArray(e)?e.map(String):[];if(n.length){let s=[...this.stationOptions.map(r=>r.value),...this._config?.actions??[]];i.actions=n.sort((r,c)=>s.indexOf(r)-s.indexOf(c))}else delete i.actions;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}};function Oo(t,o){let e=typeof t?.entity_id=="string"?t.entity_id:o?.entity_id;if(typeof e!="string"||!e.startsWith("vacuum."))return!1;let i=t?.entities?.[e]?.platform;return i===void 0||i===E}var fs="frhome-dreame-card-map";function Do(){let t=window.customElements,o=[[fs,ge],[Qt,ut],[ht,$e],[gt,ke],[ei,pt],[ft,Se],[ti,mt],[dt,we]];for(let[e,i]of o)t.get(e)||t.define(e,i)}window.customElements.get("home-assistant")||window.customElements.get("hc-main")?Do():Promise.race([window.customElements.whenDefined("home-assistant"),window.customElements.whenDefined("hc-main"),new Promise(t=>setTimeout(t,3e4))]).then(Do);var Y=window;Y.customCards=Y.customCards||[];Y.customCards.some(t=>t.type===dt)||Y.customCards.push({type:dt,name:"FRHOME Dreame Card",description:"FRHOME fork (L40 Ultra AE / Gen5): interactive vector map, cleaning, station, obstacles and maintenance.",preview:!0,documentationURL:"https://github.com/FRHOME/dreame-vacuum-card"});Y.customCardFeatures=Y.customCardFeatures||[];for(let t of[{type:ht,name:"FRHOME Dreame Card rooms",configurable:!1},{type:gt,name:"FRHOME Dreame Card setting",configurable:!0},{type:ft,name:"FRHOME Dreame Card station",configurable:!0}])Y.customCardFeatures.some(o=>o.type===t.type)||Y.customCardFeatures.push({...t,supported:Oo});console.info(`%c FRHOME-DREAME-CARD %c ${lt} `,"color: #fff; background: #009688; font-weight: 500","");
