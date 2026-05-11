(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:f,getOwnPropertySymbols:p,getPrototypeOf:m}=Object,h=globalThis,g=h.trustedTypes,_=g?g.emptyScript:``,v=h.reactiveElementPolyfillSupport,y=(e,t)=>e,b={toAttribute(e,t){switch(t){case Boolean:e=e?_:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},x=(e,t)=>!l(e,t),S={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:x};Symbol.metadata??=Symbol(`metadata`),h.litPropertyMetadata??=new WeakMap;var C=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=S){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??S}static _$Ei(){if(this.hasOwnProperty(y(`elementProperties`)))return;let e=m(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(y(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y(`properties`))){let e=this.properties,t=[...f(e),...p(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?b:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?b:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??x)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};C.elementStyles=[],C.shadowRootOptions={mode:`open`},C[y(`elementProperties`)]=new Map,C[y(`finalized`)]=new Map,v?.({ReactiveElement:C}),(h.reactiveElementVersions??=[]).push(`2.1.2`);var w=globalThis,ee=e=>e,T=w.trustedTypes,te=T?T.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ne=`$lit$`,E=`lit$${Math.random().toFixed(9).slice(2)}$`,re=`?`+E,ie=`<${re}>`,D=document,O=()=>D.createComment(``),k=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ae=Array.isArray,oe=e=>ae(e)||typeof e?.[Symbol.iterator]==`function`,se=`[ 	
\f\r]`,A=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ce=/-->/g,le=/>/g,j=RegExp(`>|${se}(?:([^\\s"'>=/]+)(${se}*=${se}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),ue=/'/g,de=/"/g,fe=/^(?:script|style|textarea|title)$/i,M=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),N=Symbol.for(`lit-noChange`),P=Symbol.for(`lit-nothing`),pe=new WeakMap,F=D.createTreeWalker(D,129);function me(e,t){if(!ae(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return te===void 0?t:te.createHTML(t)}var he=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=A;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===A?c[1]===`!--`?o=ce:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=j):(fe.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=j):o=le:o===j?c[0]===`>`?(o=i??A,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?j:c[3]===`"`?de:ue):o===de||o===ue?o=j:o===ce||o===le?o=A:(o=j,i=void 0);let d=o===j&&e[t+1].startsWith(`/>`)?` `:``;a+=o===A?n+ie:l>=0?(r.push(s),n.slice(0,l)+ne+n.slice(l)+E+d):n+E+(l===-2?t:d)}return[me(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},ge=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=he(t,n);if(this.el=e.createElement(l,r),F.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=F.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ne)){let t=u[o++],n=i.getAttribute(e).split(E),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?ye:r[1]===`?`?be:r[1]===`@`?xe:L}),i.removeAttribute(e)}else e.startsWith(E)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(fe.test(i.tagName)){let e=i.textContent.split(E),t=e.length-1;if(t>0){i.textContent=T?T.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],O()),F.nextNode(),c.push({type:2,index:++a});i.append(e[t],O())}}}else if(i.nodeType===8)if(i.data===re)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(E,e+1))!==-1;)c.push({type:7,index:a}),e+=E.length-1}a++}}static createElement(e,t){let n=D.createElement(`template`);return n.innerHTML=e,n}};function I(e,t,n=e,r){if(t===N)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=k(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=I(e,i._$AS(e,t.values),i,r)),t}var _e=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??D).importNode(t,!0);F.currentNode=r;let i=F.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new ve(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new Se(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=F.nextNode(),a++)}return F.currentNode=D,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},ve=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=P,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=I(this,e,t),k(e)?e===P||e==null||e===``?(this._$AH!==P&&this._$AR(),this._$AH=P):e!==this._$AH&&e!==N&&this._(e):e._$litType$===void 0?e.nodeType===void 0?oe(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==P&&k(this._$AH)?this._$AA.nextSibling.data=e:this.T(D.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=ge.createElement(me(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new _e(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=pe.get(e.strings);return t===void 0&&pe.set(e.strings,t=new ge(e)),t}k(t){ae(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(O()),this.O(O()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ee(e).nextSibling;ee(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},L=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=P,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=P}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=I(this,e,t,0),a=!k(e)||e!==this._$AH&&e!==N,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=I(this,r[n+o],t,o),s===N&&(s=this._$AH[o]),a||=!k(s)||s!==this._$AH[o],s===P?e=P:e!==P&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===P?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},ye=class extends L{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===P?void 0:e}},be=class extends L{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==P)}},xe=class extends L{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=I(this,e,t,0)??P)===N)return;let n=this._$AH,r=e===P&&n!==P||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==P&&(n===P||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Se=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){I(this,e)}},Ce=w.litHtmlPolyfillSupport;Ce?.(ge,ve),(w.litHtmlVersions??=[]).push(`3.3.2`);var we=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new ve(t.insertBefore(O(),e),e,void 0,n??{})}return i._$AI(e),i},Te=globalThis,R=class extends C{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=we(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return N}};R._$litElement$=!0,R.finalized=!0,Te.litElementHydrateSupport?.({LitElement:R});var Ee=Te.litElementPolyfillSupport;Ee?.({LitElement:R}),(Te.litElementVersions??=[]).push(`4.2.2`);var De=class extends R{static properties={titulo:{type:String},open:{type:Boolean,reflect:!0}};constructor(){super(),this.titulo=``,this.open=!1}static styles=o`
    .accordion {
      border-bottom: 1px solid #e5e7eb;
      margin-bottom: 10px;
    }

    .accordion-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 0;
      cursor: pointer;
      background: transparent;
      border: none;
      width: 100%;
      text-align: left;
      font-size: 16px;
      font-weight: 500;
      color: #111827;
      font-family: inherit;
    }

    .accordion-header:hover {
      color: #4b5563;
    }

    .icon {
      font-size: 20px;
      color: #9ca3af;
      transition: transform 0.3s ease;
    }

    .accordion-content {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.3s ease, padding 0.3s ease;
      color: #4b5563;
      font-size: 15px;
      line-height: 1.6;
    }

    .accordion.open .accordion-content {
      max-height: 500px;
      padding-bottom: 16px;
    }

    .accordion.open .icon {
      transform: rotate(45deg);
    }
  `;toggle(){this.open=!this.open}render(){return M`
      <div class="accordion ${this.open?`open`:``}">
        <button class="accordion-header" @click=${this.toggle}>
          ${this.titulo}
          <span class="icon">+</span>
        </button>
        <div class="accordion-content">
          <slot></slot>
        </div>
      </div>
    `}};customElements.define(`mi-accordion`,De);var Oe=class extends R{static styles=o`
    header { 
      background: #ffffff;
      border-bottom: 1px solid #e5e7eb;
      color: #111827; 
      padding: 15px 30px; 
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 1000;
    }
    h1 {
      margin: 0;
      font-size: 22px;
      color: #111827;
      font-weight: 600;
    }
    nav {
      display: flex;
      gap: 24px;
    }
    nav a { 
      color: #4b5563; 
      text-decoration: none; 
      font-weight: 400; 
      font-size: 16px;
      transition: color 0.2s ease;
    }
    nav a:hover { 
      color: #111827; 
    }
  `;render(){return M`
      <header>
        <h1>Mi Galeria de Videojuegos</h1>
        <nav>
          <a href="./">Inicio</a>
          <a href="./galeria-imagenes">Galería</a>
          <a href="./noticias-page">Noticias</a>
          <a href="./sobre-mi-page">Sobre Mí</a>
          <a href="./top-juegos-page">Top 5</a>
          <a href="./contacto-page">Contacto</a>
        </nav>
      </header>
    `}};customElements.define(`mi-header`,Oe);var ke=class extends R{static styles=o`
    footer { 
      background: #f9fafb;
      border-top: 1px solid #e5e7eb;
      color: #6b7280; 
      text-align: center; 
      padding: 24px; 
      margin-top: 40px; 
      font-size: 14px;
    }
  `;render(){return M`
      <footer><p>© 2026 - Mi Sitio Web - Sahid Bosquez</p></footer>
    `}};customElements.define(`mi-footer`,ke);var Ae=class extends R{static properties={src:{type:String},titulo:{type:String},descripcion:{type:String},badge:{type:String}};constructor(){super(),this.src=``,this.titulo=`Sin título`,this.descripcion=`Sin descripción`,this.badge=``}static styles=o`
    .card {
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 12px; 
      overflow: hidden;
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
      transition: all 0.2s ease; 
      cursor: pointer;
      color: #111827;
      position: relative;
      display: flex;
      flex-direction: column;
    }
    
    .card:hover { 
      transform: translateY(-4px); 
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    }

    .img-container {
      position: relative;
      width: 100%;
      height: 180px;
    }

    .card img { 
      width: 100%; 
      height: 100%; 
      object-fit: cover;
      border-bottom: 1px solid #e5e7eb;
    }
    
    .badge-container {
      position: absolute;
      top: 10px;
      right: 10px;
    }

    .contenido {
      padding: 20px; 
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }

    h3 {
      margin: 0 0 8px; 
      font-size: 18px;
      font-weight: 600;
      color: #111827;
    }

    p {
      margin: 0;
      font-size: 14px;
      color: #4b5563; 
      line-height: 1.5;
    }
  `;render(){return M`
      <div class='card'>
        <div class='img-container'>
          <img src='${this.src}' alt='${this.titulo}'>
          ${this.badge?M`<div class="badge-container"><mi-badge text="${this.badge}"></mi-badge></div>`:``}
        </div>
        <div class='contenido'>
          <h3>${this.titulo}</h3>
          <p>${this.descripcion}</p>
        </div>
      </div>
    `}};customElements.define(`mi-card`,Ae);var je=class extends R{static properties={text:{type:String}};constructor(){super(),this.text=`Etiqueta`}static styles=o`
    .badge {
      display: inline-flex;
      align-items: center;
      padding: 4px 10px;
      background-color: #f3f4f6;
      border: 1px solid #e5e7eb;
      border-radius: 9999px; /* Pill shape */
      font-size: 12px;
      font-weight: 500;
      color: #4b5563;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }
  `;render(){return M`
      <span class="badge">${this.text}</span>
    `}};customElements.define(`mi-badge`,je);var Me=class extends R{static properties={titulo:{type:String},subtitulo:{type:String},bg:{type:String}};constructor(){super(),this.titulo=`Welcome`,this.subtitulo=`Discover amazing things`,this.bg=``}static styles=o`
    .banner {
      position: relative;
      width: 100%;
      height: 350px;
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      margin-bottom: 40px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    .banner-bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-size: cover;
      background-position: center;
      filter: brightness(0.85);
      transition: transform 0.5s ease;
      z-index: 1;
    }
    
    .banner:hover .banner-bg {
      transform: scale(1.02);
    }

    .content {
      position: relative;
      z-index: 2;
      padding: 30px;
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.4);
      max-width: 80%;
    }

    h2 {
      margin: 0;
      font-size: 36px;
      font-weight: 700;
      color: #111827;
      letter-spacing: 1px;
    }

    p {
      margin: 15px 0 0;
      font-size: 18px;
      color: #4b5563;
    }
  `;render(){return M`
      <div class="banner">
        <div class="banner-bg" style="background-image: url('${this.bg}')"></div>
        <div class="content">
          <h2>${this.titulo}</h2>
          <p>${this.subtitulo}</p>
        </div>
      </div>
    `}};customElements.define(`mi-banner`,Me);var Ne=class extends R{static properties={text:{type:String},link:{type:String}};constructor(){super(),this.text=`Click Me`,this.link=`#`}static styles=o`
    .btn {
      display: inline-block;
      padding: 10px 24px;
      font-size: 15px;
      font-weight: 500;
      color: #374151;
      background: #ffffff;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s ease;
    }

    .btn:hover {
      background: #f3f4f6;
      border-color: #9ca3af;
    }
  `;render(){return M`
      <a href="${this.link}" class="btn">${this.text}</a>
    `}};customElements.define(`mi-button`,Ne);var Pe=class extends R{static styles=o`
    .contacto-wrapper {
      padding: 40px 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 60vh;
    }

    form {
      width: 100%;
      max-width: 600px;
      background: #ffffff;
      border: 1px solid #e5e7eb;
      padding: 40px;
      border-radius: 12px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      color: #111827;
    }

    h2 { 
      margin-top: 0; 
      font-size: 28px;
      text-align: center;
      margin-bottom: 30px;
      color: #111827;
      font-weight: 600;
    }

    .form-row {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
    }
    
    .form-grupo {
      flex: 1;
    }

    .form-grupo-full {
      margin-bottom: 20px;
      width: 100%;
    }

    label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
      color: #374151;
      font-size: 14px;
    }

    input, textarea, select {
      width: 100%;
      box-sizing: border-box;
      padding: 12px 16px;
      background: #ffffff;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      color: #111827;
      font-family: inherit;
      font-size: 15px;
      transition: all 0.2s ease;
    }

    input::placeholder, textarea::placeholder {
      color: #9ca3af;
    }

    input:focus, textarea:focus, select:focus {
      outline: none;
      border-color: #6b7280;
      box-shadow: 0 0 0 3px rgba(107, 114, 128, 0.1);
    }

    button {
      background: #374151;
      color: white;
      padding: 12px 20px;
      border: none;
      border-radius: 6px;
      width: 100%;
      cursor: pointer;
      font-size: 15px;
      font-weight: 500;
      transition: background 0.2s ease;
      margin-top: 10px;
    }

    button:hover {
      background: #1f2937;
    }

    @media (max-width: 600px) {
      .form-row {
        flex-direction: column;
        gap: 0;
      }
      .form-row .form-grupo {
        margin-bottom: 20px;
      }
    }
  `;render(){return M`
      <div class="contacto-wrapper">
        <form>
          <h2>Contáctanos</h2>
          
          <div class="form-row">
            <div class="form-grupo">
              <label for="nombre">Nombre Completo</label>
              <input type="text" id="nombre" placeholder="Ej. Juan Pérez" required>
            </div>
            <div class="form-grupo">
              <label for="email">Correo Electrónico</label>
              <input type="email" id="email" placeholder="tu@email.com" required>
            </div>
          </div>

          <div class="form-row">
            <div class="form-grupo">
              <label for="telefono">Teléfono (Opcional)</label>
              <input type="tel" id="telefono" placeholder="+34 123 456 789">
            </div>
            <div class="form-grupo">
              <label for="plataforma">Plataforma Principal</label>
              <select id="plataforma" required>
                <option value="">Selecciona una opción</option>
                <option value="pc">PC</option>
                <option value="ps">PlayStation</option>
                <option value="xbox">Xbox</option>
                <option value="switch">Nintendo Switch</option>
                <option value="movil">Móvil</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-grupo">
              <label for="juego">Juego Favorito</label>
              <input type="text" id="juego" placeholder="Ej. The Legend of Zelda">
            </div>
            <div class="form-grupo">
              <label for="asunto">Asunto</label>
              <select id="asunto" required>
                <option value="">Selecciona el asunto</option>
                <option value="soporte">Soporte Técnico</option>
                <option value="sugerencia">Sugerencia de Contenido</option>
                <option value="colaboracion">Colaboración</option>
                <option value="otro">Otro</option>
              </select>
            </div>
          </div>

          <div class="form-grupo-full">
            <label for="mensaje">Mensaje</label>
            <textarea id="mensaje" rows="5" placeholder="¿En qué podemos ayudarte?" required></textarea>
          </div>
          
          <button type="submit">Enviar Mensaje</button>
        </form>
      </div>
    `}};customElements.define(`contacto-page`,Pe);var Fe=class extends R{static styles=o`
    :host { display:block; padding:20px; }
    .galeria { display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:25px; }
  `;constructor(){super(),this.imagenes=[{src:`https://tse3.mm.bing.net/th/id/OIP.f_Mb8CFbewLPu1WMKiKEwwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3`,titulo:`God of War`,descripcion:`Juego de Consola`,badge:`Acción`},{src:`https://tse4.mm.bing.net/th/id/OIP.QFuk9bNNWybJd30mpPycJAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3`,titulo:`GTA 6`,descripcion:`Juego de Consola`,badge:`Mundo Abierto`},{src:`https://tse4.mm.bing.net/th/id/OIP.CGhXokxVr0JoYZqLvaTpdQHaKX?rs=1&pid=ImgDetMain&o=7&rm=3`,titulo:`Spiderman 2`,descripcion:`Juego de Consola`,badge:`Aventura`},{src:`https://tse2.mm.bing.net/th/id/OIP.PW4IhZV4tq3H3KN1X26BrgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3`,titulo:`Black Myth: Wukong`,descripcion:`Juego de Consola`,badge:`RPG`},{src:`https://tse4.mm.bing.net/th/id/OIP.SxCHmyQM3qG9Xl45MDeXxwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3`,titulo:`Days Gone`,descripcion:`Juego de Consola`,badge:`Supervivencia`},{src:`https://tse1.mm.bing.net/th/id/OIP.qsmGc-HLOQUSF7IclAlLFgHaDt?rs=1&pid=ImgDetMain&o=7&rm=3`,titulo:`Ghost of Tsushima`,descripcion:`Juego de Consola`,badge:`Acción`}]}render(){return M`
      <div class='galeria'>
        ${this.imagenes.map(e=>M`<mi-card src='${e.src}' titulo='${e.titulo}' descripcion='${e.descripcion}' badge='${e.badge}'></mi-card>`)}
      </div>
    `}};customElements.define(`galeria-imagenes`,Fe);var Ie=class extends R{static styles=o`
    .inicio-container {
      text-align: center;
      padding: 20px;
      color: #111827;
      animation: fadeIn 1s ease-in-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .features {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 30px;
      margin-top: 50px;
      text-align: left;
    }

    .feature-card {
      background: #ffffff;
      padding: 30px;
      border-radius: 12px;
      border: 1px solid #e5e7eb;
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .feature-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    .feature-card h3 {
      color: #111827;
      margin-top: 0;
      font-weight: 600;
    }

    .feature-card p {
      color: #4b5563;
      font-size: 15px;
      line-height: 1.5;
      margin-bottom: 0;
    }
    
    .actions {
      margin-top: 40px;
      display: flex;
      justify-content: center;
      gap: 20px;
    }

    .faq-section {
      margin-top: 60px;
      max-width: 800px;
      margin-left: auto;
      margin-right: auto;
      text-align: left;
      background: #ffffff;
      padding: 30px;
      border-radius: 12px;
      border: 1px solid #e5e7eb;
    }

    .faq-section h3 {
      font-size: 24px;
      margin-top: 0;
      margin-bottom: 20px;
      color: #111827;
      font-weight: 600;
    }
  `;render(){return M`
      <div class="inicio-container">
        <mi-banner 
          titulo="Explora el Universo Gamer" 
          subtitulo="Tu portal definitivo para descubrir los mejores títulos, noticias y galerías"
          bg="https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80">
        </mi-banner>

        <p style="font-size: 18px; color: #4b5563; max-width: 800px; margin: 0 auto; line-height: 1.6;">
          Bienvenido a la experiencia definitiva en videojuegos. Sumérgete en nuestra extensa galería, 
          descubre los títulos más aclamados y mantente al día con las últimas noticias de la industria.
        </p>

        <div class="actions">
          <mi-button text="Ver Galería" link="#/galeria"></mi-button>
          <mi-button text="Top 5 Juegos" link="#/top-juegos"></mi-button>
        </div>

        <div class="features">
          <div class="feature-card">
            <h3>Diseño Minimalista</h3>
            <p>Disfruta de una interfaz limpia y clara diseñada para brindarte la mejor lectura y experiencia.</p>
          </div>
          <div class="feature-card">
            <h3>Rendimiento</h3>
            <p>Construido con Web Components nativos para garantizar una carga ultrarrápida y eficiente.</p>
          </div>
          <div class="feature-card">
            <h3>Contenido Curado</h3>
            <p>Las mejores selecciones de juegos y galerías en alta resolución para verdaderos entusiastas.</p>
          </div>
        </div>

        <div class="faq-section">
          <h3>Preguntas Frecuentes</h3>
          <mi-accordion titulo="¿Cada cuánto se actualiza la galería?">
            Actualizamos nuestra galería de imágenes cada semana con las mejores capturas y lanzamientos recientes de la industria de los videojuegos.
          </mi-accordion>
          <mi-accordion titulo="¿Cómo puedo colaborar?">
            Puedes ir a la página de contacto y enviarnos tus sugerencias, imágenes o artículos. ¡Siempre estamos buscando contenido de la comunidad!
          </mi-accordion>
          <mi-accordion titulo="¿Qué tecnología usa esta página?">
            Este proyecto está construido de manera minimalista utilizando Vanilla JavaScript y Web Components nativos (HTML/CSS/JS puros), sin necesidad de frameworks pesados.
          </mi-accordion>
        </div>
      </div>
    `}};customElements.define(`home-page`,Ie);var Le=class extends R{static styles=o`
    .noticias-wrapper {
      padding: 40px;
      max-width: 1000px;
      margin: 0 auto;
    }
    .noticias-wrapper h2 {
      text-align: center;
      margin-bottom: 30px;
      color: #333;
    }
    .noticias-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
    }
    .noticia-card {
      background: #fff;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    .noticia-card h3 {
      margin-top: 0;
      color: #222;
    }
    .noticia-card p {
      color: #555;
      font-size: 15px;
      line-height: 1.5;
    }
  `;render(){return M`
      <div class="noticias-wrapper">
        <h2>Últimas Noticias</h2>
        <div class="noticias-grid">
          <div class="noticia-card">
            <h3>Rumores de GTA 6</h3>
            <p>Se espera que el próximo mapa sea el más grande jamás creado por Rockstar, combinando múltiples ciudades.</p>
          </div>
          <div class="noticia-card">
            <h3>El Éxito de Wukong</h3>
            <p>Black Myth: Wukong rompe récords de jugadores simultáneos, destacando por sus increíbles gráficos y combate.</p>
          </div>
          <div class="noticia-card">
            <h3>Lanzamientos de PlayStation</h3>
            <p>Nuevos rumores apuntan a secuelas de grandes exclusivas y posibles remasterizaciones para finales de año.</p>
          </div>
          <div class="noticia-card">
            <h3>Actualización de Cyberpunk 2077</h3>
            <p>CD Projekt Red anuncia la última gran actualización que mejora la estabilidad y añade nuevos vehículos al juego.</p>
          </div>
          <div class="noticia-card">
            <h3>Nuevo Nintendo Switch 2</h3>
            <p>Se filtran las posibles especificaciones de la nueva consola de Nintendo, apuntando a un lanzamiento a principios del próximo año.</p>
          </div>
          <div class="noticia-card">
            <h3>Nuevo lanzamiento de la play station 6</h3>
            <p>Dentro de un año aproximadamente se espera el lanzamiento de la play station 6, que prometen innovaciones graficas y jugables increibles.</p>
          </div>
        </div>
      </div>
    `}};customElements.define(`noticias-page`,Le);var Re=class extends R{static styles=o`
    .sobre-mi-container {
      text-align: center;
      padding: 60px 20px;
      color: #333;
      max-width: 800px;
      margin: 0 auto;
    }
    .sobre-mi-container h2 {
      font-size: 36px;
      margin-bottom: 20px;
    }
    .sobre-mi-container p {
      font-size: 20px;
      color: #666;
      line-height: 1.6;
      margin-bottom: 15px;
    }
    .sobre-mi-card {
      background: #fff;
      border-radius: 10px;
      padding: 30px;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
      margin-top: 30px;
    }
    .profile-img {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      object-fit: cover;
      margin: 0 auto 20px auto;
      display: block;
      border: 4px solid #333;
    }
  `;render(){return M`
      <div class="sobre-mi-container">
        <h2>Sobre Mí</h2>
        <div class="sobre-mi-card">
          <img src="./img/yo.png" class="profile-img" alt="Mi foto de perfil">
          <p>¡Hola! Soy un estudiante de la <strong>ESPE</strong> (Universidad de las Fuerzas Armadas).</p>
          <p>Soy originario de <strong>Santo Domingo</strong> y actualmente me encuentro estudiando la carrera de <strong>Tecnologías de la Información (TI)</strong>.</p>
          <p>Soy un gran apasionado de la tecnología y el desarrollo de software. Además, en mi tiempo libre me encanta disfrutar de los <strong>videojuegos</strong>. </p>
        </div>
      </div>
    `}};customElements.define(`sobre-mi-page`,Re);var ze=class extends R{static styles=o`
    .top-container {
      max-width: 900px;
      margin: 40px auto;
      padding: 20px;
    }
    .top-container h2 {
      text-align: center;
      color: #333;
      font-size: 32px;
      margin-bottom: 40px;
    }
    .juego-card {
      display: flex;
      margin-bottom: 20px;
      align-items: center;
      border-bottom: 1px solid #ccc;
      padding-bottom: 20px;
    }
    .juego-rank {
      font-size: 32px;
      color: #333;
      padding: 0 20px;
      min-width: 40px;
      text-align: center;
    }
    .juego-img {
      width: 120px;
      height: 160px;
      object-fit: cover;
      background: #ddd;
    }
    .juego-info {
      padding: 20px;
      flex: 1;
    }
    .juego-info h3 {
      margin: 0 0 10px 0;
      font-size: 24px;
      color: #222;
    }
    .juego-info p {
      margin: 0;
      color: #555;
      line-height: 1.5;
    }
    @media (max-width: 600px) {
      .juego-card {
        flex-direction: column;
        text-align: center;
      }
      .juego-rank {
        padding: 10px;
        font-size: 36px;
      }
      .juego-img {
        width: 100%;
        height: 200px;
      }
    }
  `;render(){return M`
      <div class="top-container">
        <h2>Mi Top 5 Videojuegos Favoritos</h2>
        
        <div class="juego-card">
          <div class="juego-rank">1</div>
          <img src="https://tse1.mm.bing.net/th/id/OIP.fiwOCvdnt2wQVM0G8It5dgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Red Dead Redemption 2" class="juego-img">
          <div class="juego-info">
            <h3>Red Dead Redemption 2</h3>
            <p>Una obra maestra con una historia increíble, un mundo abierto detallado y personajes inolvidables. La aventura de Arthur Morgan es insuperable y sus gráficos son de lo mejor.</p>
          </div>
        </div>

        <div class="juego-card">
          <div class="juego-rank">2</div>
          <img src="https://static.tweaktown.com/news/1/0/109334_2_resident-evil-9-requiems-interactive-gameplay-is-almost-equally-split-between-grace-and-leon_full.png" alt="Resident Evil 9" class="juego-img">
          <div class="juego-info">
            <h3>Resident Evil 9</h3>
            <p>La tensión y el terror de esta franquicia siempre me han cautivado. Sus mecánicas de supervivencia, la acción y los sustos que ofrece lo hacen mi segundo favorito indiscutible.</p>
          </div>
        </div>

        <div class="juego-card">
          <div class="juego-rank">3</div>
          <img src="https://th.bing.com/th/id/OIP.chZQ1BTq2dFvf9nEXCJCKQHaEK?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Roblox" class="juego-img">
          <div class="juego-info">
            <h3>Roblox</h3>
            <p>La libertad creativa que ofrece es simplemente increíble. Me encanta tener la posibilidad de probar cientos de minijuegos diferentes y disfrutar con amigos en su inmensa comunidad.</p>
          </div>
        </div>

        <div class="juego-card">
          <div class="juego-rank">4</div>
          <img src="https://tse4.mm.bing.net/th/id/OIP.CGhXokxVr0JoYZqLvaTpdQHaKX?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Spider-Man 2" class="juego-img">
          <div class="juego-info">
            <h3>Marvel's Spider-Man 2</h3>
            <p>La sensación de balancearse por Nueva York es inigualable. Tiene un combate muy fluido, gráficos espectaculares y una historia de superhéroes que te atrapa desde el primer minuto.</p>
          </div>
        </div>

        <div class="juego-card">
          <div class="juego-rank">5</div>
          <img src="https://th.bing.com/th/id/R.b549d8e276c99e49da632eda4e948332?rik=QDgjaOR%2fxb574g&pid=ImgRaw&r=0" alt="GTA V" class="juego-img">
          <div class="juego-info">
            <h3>Grand Theft Auto V</h3>
            <p>Un clásico moderno que nunca muere. Su inmenso mundo abierto, las misiones llenas de acción sin freno y la diversión caótica del modo online lo mantienen en mi top definitivo.</p>
          </div>
        </div>

      </div>
    `}};customElements.define(`top-juegos-page`,ze);function Be(e){for(var t=[],n=0;n<e.length;){var r=e[n];if(r===`*`||r===`+`||r===`?`){t.push({type:`MODIFIER`,index:n,value:e[n++]});continue}if(r===`\\`){t.push({type:`ESCAPED_CHAR`,index:n++,value:e[n++]});continue}if(r===`{`){t.push({type:`OPEN`,index:n,value:e[n++]});continue}if(r===`}`){t.push({type:`CLOSE`,index:n,value:e[n++]});continue}if(r===`:`){for(var i=``,a=n+1;a<e.length;){var o=e.charCodeAt(a);if(o>=48&&o<=57||o>=65&&o<=90||o>=97&&o<=122||o===95){i+=e[a++];continue}break}if(!i)throw TypeError(`Missing parameter name at ${n}`);t.push({type:`NAME`,index:n,value:i}),n=a;continue}if(r===`(`){var s=1,c=``,a=n+1;if(e[a]===`?`)throw TypeError(`Pattern cannot start with "?" at ${a}`);for(;a<e.length;){if(e[a]===`\\`){c+=e[a++]+e[a++];continue}if(e[a]===`)`){if(s--,s===0){a++;break}}else if(e[a]===`(`&&(s++,e[a+1]!==`?`))throw TypeError(`Capturing groups are not allowed at ${a}`);c+=e[a++]}if(s)throw TypeError(`Unbalanced pattern at ${n}`);if(!c)throw TypeError(`Missing pattern at ${n}`);t.push({type:`PATTERN`,index:n,value:c}),n=a;continue}t.push({type:`CHAR`,index:n,value:e[n++]})}return t.push({type:`END`,index:n,value:``}),t}function Ve(e,t){t===void 0&&(t={});for(var n=Be(e),r=t.prefixes,i=r===void 0?`./`:r,a=t.delimiter,o=a===void 0?`/#?`:a,s=[],c=0,l=0,u=``,d=function(e){if(l<n.length&&n[l].type===e)return n[l++].value},f=function(e){var t=d(e);if(t!==void 0)return t;var r=n[l],i=r.type,a=r.index;throw TypeError(`Unexpected ${i} at ${a}, expected ${e}`)},p=function(){for(var e=``,t;t=d(`CHAR`)||d(`ESCAPED_CHAR`);)e+=t;return e},m=function(e){for(var t=0,n=o;t<n.length;t++){var r=n[t];if(e.indexOf(r)>-1)return!0}return!1},h=function(e){var t=s[s.length-1],n=e||(t&&typeof t==`string`?t:``);if(t&&!n)throw TypeError(`Must have text between two parameters, missing text after "${t.name}"`);return!n||m(n)?`[^${z(o)}]+?`:`(?:(?!${z(n)})[^${z(o)}])+?`};l<n.length;){var g=d(`CHAR`),_=d(`NAME`),v=d(`PATTERN`);if(_||v){var y=g||``;i.indexOf(y)===-1&&(u+=y,y=``),u&&=(s.push(u),``),s.push({name:_||c++,prefix:y,suffix:``,pattern:v||h(y),modifier:d(`MODIFIER`)||``});continue}var b=g||d(`ESCAPED_CHAR`);if(b){u+=b;continue}if(u&&=(s.push(u),``),d(`OPEN`)){var y=p(),x=d(`NAME`)||``,S=d(`PATTERN`)||``,C=p();f(`CLOSE`),s.push({name:x||(S?c++:``),pattern:x&&!S?h(y):S,prefix:y,suffix:C,modifier:d(`MODIFIER`)||``});continue}f(`END`)}return s}function He(e,t){return Ue(Ve(e,t),t)}function Ue(e,t){t===void 0&&(t={});var n=B(t),r=t.encode,i=r===void 0?function(e){return e}:r,a=t.validate,o=a===void 0?!0:a,s=e.map(function(e){if(typeof e==`object`)return RegExp(`^(?:${e.pattern})\$`,n)});return function(t){for(var n=``,r=0;r<e.length;r++){var a=e[r];if(typeof a==`string`){n+=a;continue}var c=t?t[a.name]:void 0,l=a.modifier===`?`||a.modifier===`*`,u=a.modifier===`*`||a.modifier===`+`;if(Array.isArray(c)){if(!u)throw TypeError(`Expected "${a.name}" to not repeat, but got an array`);if(c.length===0){if(l)continue;throw TypeError(`Expected "${a.name}" to not be empty`)}for(var d=0;d<c.length;d++){var f=i(c[d],a);if(o&&!s[r].test(f))throw TypeError(`Expected all "${a.name}" to match "${a.pattern}", but got "${f}"`);n+=a.prefix+f+a.suffix}continue}if(typeof c==`string`||typeof c==`number`){var f=i(String(c),a);if(o&&!s[r].test(f))throw TypeError(`Expected "${a.name}" to match "${a.pattern}", but got "${f}"`);n+=a.prefix+f+a.suffix;continue}if(!l){var p=u?`an array`:`a string`;throw TypeError(`Expected "${a.name}" to be ${p}`)}}return n}}function z(e){return e.replace(/([.+*?=^!:${}()[\]|/\\])/g,`\\$1`)}function B(e){return e&&e.sensitive?``:`i`}function We(e,t){if(!t)return e;for(var n=/\((?:\?<(.*?)>)?(?!\?)/g,r=0,i=n.exec(e.source);i;)t.push({name:i[1]||r++,prefix:``,suffix:``,modifier:``,pattern:``}),i=n.exec(e.source);return e}function Ge(e,t,n){var r=e.map(function(e){return Je(e,t,n).source});return RegExp(`(?:${r.join(`|`)})`,B(n))}function Ke(e,t,n){return qe(Ve(e,n),t,n)}function qe(e,t,n){n===void 0&&(n={});for(var r=n.strict,i=r===void 0?!1:r,a=n.start,o=a===void 0?!0:a,s=n.end,c=s===void 0?!0:s,l=n.encode,u=l===void 0?function(e){return e}:l,d=n.delimiter,f=d===void 0?`/#?`:d,p=n.endsWith,m=`[${z(p===void 0?``:p)}]|\$`,h=`[${z(f)}]`,g=o?`^`:``,_=0,v=e;_<v.length;_++){var y=v[_];if(typeof y==`string`)g+=z(u(y));else{var b=z(u(y.prefix)),x=z(u(y.suffix));if(y.pattern)if(t&&t.push(y),b||x)if(y.modifier===`+`||y.modifier===`*`){var S=y.modifier===`*`?`?`:``;g+=`(?:${b}((?:${y.pattern})(?:${x}${b}(?:${y.pattern}))*)${x})${S}`}else g+=`(?:${b}(${y.pattern})${x})${y.modifier}`;else{if(y.modifier===`+`||y.modifier===`*`)throw TypeError(`Can not repeat "${y.name}" without a prefix and suffix`);g+=`(${y.pattern})${y.modifier}`}else g+=`(?:${b}${x})${y.modifier}`}}if(c)i||(g+=`${h}?`),g+=n.endsWith?`(?=${m})`:`$`;else{var C=e[e.length-1],w=typeof C==`string`?h.indexOf(C[C.length-1])>-1:C===void 0;i||(g+=`(?:${h}(?=${m}))?`),w||(g+=`(?=${h}|${m})`)}return new RegExp(g,B(n))}function Je(e,t,n){return e instanceof RegExp?We(e,t):Array.isArray(e)?Ge(e,t,n):Ke(e,t,n)}var V=Symbol(`NotFoundResult`),Ye=class extends Error{code;context;constructor(e){super(K(`Page not found (${e.pathname})`)),this.context=e,this.code=404}};function H(e){return typeof e==`object`&&!!e}function U(e){return typeof e==`function`}function W(e){return typeof e==`string`}function G(e=[]){return Array.isArray(e)?e:[e]}function K(e){return`[Vaadin.Router] ${e}`}function Xe(e){return new Ye(e)}function Ze(e){return(Array.isArray(e)?e[0]:e)??``}function q(e){return Ze(e?.path)}function Qe(e){return Array.isArray(e)&&e.length>0?e:void 0}var $e=new Map;$e.set(`|false`,{keys:[],pattern:/(?:)/u});function et(e){try{return decodeURIComponent(e)}catch{return e}}function tt(e,t,n=!1,r=[],i){let a=`${e}|${String(n)}`,o=Ze(t),s=$e.get(a);if(!s){let t=[];s={keys:t,pattern:Je(e,t,{end:n,strict:e===``})},$e.set(a,s)}let c=s.pattern.exec(o);if(!c)return null;let l={...i};for(let e=1;e<c.length;e++){let t=s.keys[e-1],n=t.name,r=c[e];(r!==void 0||!Object.prototype.hasOwnProperty.call(l,n))&&(t.modifier===`+`||t.modifier===`*`?l[n]=r?r.split(/[/?#]/u).map(et):[]:l[n]=r&&et(r))}return{keys:[...r,...s.keys],params:l,path:c[0]}}var nt=tt;function rt(e,t,n,r,i){let a,o,s=0,c=q(e);return c.startsWith(`/`)&&(n&&(c=c.substring(1)),n=!0),{next(l){if(e===l)return{done:!0,value:void 0};e.__children??=Qe(e.children);let u=e.__children??[],d=!e.__children&&!e.children;if(!a&&(a=nt(c,t,d,r,i),a))return{value:{keys:a.keys,params:a.params,path:a.path,route:e}};if(a&&u.length>0)for(;s<u.length;){if(!o){let r=u[s];r.parent=e;let i=a.path.length;i>0&&t.charAt(i)===`/`&&(i+=1),o=rt(r,t.substring(i),n,a.keys,a.params)}let r=o.next(l);if(!r.done)return{done:!1,value:r.value};o=null,s+=1}return{done:!0,value:void 0}}}}var it=rt;function at(e){if(U(e.route.action))return e.route.action(e)}function ot(e,t){let n=e;for(;n;)if(n=n.parent,n===t)return!0;return!1}function st(e){return!!e&&typeof e==`object`&&`next`in e&&`params`in e&&`result`in e&&`route`in e}var ct=class extends Error{cause;code;context;constructor(e,t){let n=`Path '${e.pathname}' is not properly resolved due to an error.`,r=q(e.route);r&&(n+=` Resolution had failed on route: '${r}'`),super(n),this.cause=t?.cause,this.code=t?.code,this.context=e}warn(){console.warn(this.message)}};function lt(e,t){let{path:n,route:r}=t;if(r&&!r.__synthetic){let t={path:n,route:r};if(r.parent&&e.chain)for(let t=e.chain.length-1;t>=0&&e.chain[t].route!==r.parent;t--)e.chain.pop();e.chain?.push(t)}}var ut=class{baseUrl;#e;errorHandler;resolveRoute;#t;constructor(e,{baseUrl:t=``,context:n,errorHandler:r,resolveRoute:i=at}={}){if(Object(e)!==e)throw TypeError(`Invalid routes`);this.baseUrl=t,this.errorHandler=r,this.resolveRoute=i,Array.isArray(e)?this.#t={__children:e,__synthetic:!0,action:()=>void 0,path:``}:this.#t={...e,parent:void 0},this.#e={...n,hash:``,async next(){return V},params:{},pathname:``,resolver:this,route:this.#t,search:``,chain:[]}}get root(){return this.#t}get context(){return this.#e}get __effectiveBaseUrl(){return this.baseUrl?new URL(this.baseUrl,document.baseURI||document.URL).href.replace(/[^/]*$/u,``):``}getRoutes(){return[...this.#t.__children??[]]}removeRoutes(){this.#t.__children=[]}async resolve(e){let t=this,n={...this.#e,...W(e)?{pathname:e}:e,next:c},r=it(this.#t,this.__normalizePathname(n.pathname)??n.pathname,!!this.baseUrl),i=this.resolveRoute,a=null,o=null,s=n;async function c(e=!1,l=a?.value?.route,u){let d=u===null?a?.value?.route:void 0;if(a=o??r.next(d),o=null,!e&&(a.done||!ot(a.value.route,l)))return o=a,V;if(a.done)throw Xe(n);s={...n,params:a.value.params,route:a.value.route,chain:s.chain?.slice()},lt(s,a.value);let f=await i(s);return f!=null&&f!==V?(s.result=st(f)?f.result:f,t.#e=s,s):await c(e,l,f)}try{return await c(!0,this.#t)}catch(e){let t=e instanceof Ye?e:new ct(s,{code:500,cause:e});if(this.errorHandler)return s.result=this.errorHandler(t),s;throw e}}setRoutes(e){return this.#t.__children=[...G(e)],{}}__normalizePathname(e){if(!this.baseUrl)return e;let t=this.__effectiveBaseUrl,n=e.startsWith(`/`)?new URL(t).origin+e:`./${e}`,r=new URL(n,t).href;if(r.startsWith(t))return r.slice(t.length)}addRoutes(e){return this.#t.__children=[...this.#t.__children??[],...G(e)],this.getRoutes()}};function dt(e,t,n,r){let i=t.name??r?.(t);if(i&&(e.has(i)?e.get(i)?.push(t):e.set(i,[t])),Array.isArray(n))for(let i of n)i.parent=t,dt(e,i,i.__children??i.children,r)}function ft(e,t){let n=e.get(t);if(n){if(n.length>1)throw Error(`Duplicate route with name "${t}". Try seting unique 'name' route properties.`);return n[0]}}function pt(e,t={}){if(!(e instanceof ut))throw TypeError(`An instance of Resolver is expected`);let n=new Map,r=new Map;return(i,a)=>{let o=ft(r,i);if(!o&&(r.clear(),dt(r,e.root,e.root.__children,t.cacheKeyProvider),o=ft(r,i),!o))throw Error(`Route "${i}" not found`);let s=o.fullPath?n.get(o.fullPath):void 0;if(!s){let e=q(o),t=o.parent;for(;t;){let n=q(t);n&&(e=`${n.replace(/\/$/u,``)}/${e.replace(/^\//u,``)}`),t=t.parent}let r=Ve(e),i=Object.create(null);for(let e of r)W(e)||(i[e.name]=!0);s={keys:i,tokens:r},n.set(e,s),o.fullPath=e}let c=Ue(s.tokens,{encode:encodeURIComponent,...t})(a)||`/`;if(t.stringifyQueryParams&&a){let e={};for(let[t,n]of Object.entries(a))!(t in s.keys)&&n&&(e[t]=n);let n=t.stringifyQueryParams(e);n&&(c+=n.startsWith(`?`)?n:`?${n}`)}return c}}var mt=pt,ht=/\/\*[\*!]\s+vaadin-dev-mode:start([\s\S]*)vaadin-dev-mode:end\s+\*\*\//i,J=window.Vaadin&&window.Vaadin.Flow&&window.Vaadin.Flow.clients;function gt(){function e(){return!0}return xt(e)}function _t(){try{return vt()?!0:yt()?J?!bt():!gt():!1}catch{return!1}}function vt(){return localStorage.getItem(`vaadin.developmentmode.force`)}function yt(){return[`localhost`,`127.0.0.1`].indexOf(window.location.hostname)>=0}function bt(){return!!(J&&Object.keys(J).map(e=>J[e]).filter(e=>e.productionMode).length>0)}function xt(e,t){if(typeof e!=`function`)return;let n=ht.exec(e.toString());if(n)try{e=Function(n[1])}catch(e){console.log(`vaadin-development-mode-detector: uncommentAndRun() failed`,e)}return e(t)}window.Vaadin=window.Vaadin||{};var St=function(e,t){if(window.Vaadin.developmentMode)return xt(e,t)};window.Vaadin.developmentMode===void 0&&(window.Vaadin.developmentMode=_t());function Ct(){}var wt=function(){if(typeof St==`function`)return St(Ct)};function Tt(e,t=window.Vaadin??={}){t.registrations??=[],t.registrations.push({is:e?`@vaadin/router/${e}`:`@vaadin/router`,version:`2.0.1`})}Tt(),wt();var Et=e=>{let t=getComputedStyle(e).getPropertyValue(`animation-name`);return t&&t!==`none`},Dt=(e,t)=>{let n=()=>{e.removeEventListener(`animationend`,n),t()};e.addEventListener(`animationend`,n)};async function Ot(e,t){return e.classList.add(t),await new Promise(n=>{if(Et(e)){let r=e.getBoundingClientRect(),i=`height: ${r.bottom-r.top}px; width: ${r.right-r.left}px`;e.setAttribute(`style`,`position: absolute; ${i}`),Dt(e,()=>{e.classList.remove(t),e.removeAttribute(`style`),n()})}else e.classList.remove(t),n()})}var kt=Ot;function At(e){if(!e||!W(e.path))throw Error(K(`Expected route config to be an object with a "path" string property, or an array of such objects`));if(!U(e.action)&&!Array.isArray(e.children)&&!U(e.children)&&!W(e.component)&&!W(e.redirect))throw Error(K(`Expected route config "${e.path}" to include either "component, redirect" or "action" function but none found.`));e.redirect&&[`bundle`,`component`].forEach(t=>{t in e&&console.warn(K(`Route config "${String(e.path)}" has both "redirect" and "${t}" properties, and "redirect" will always override the latter. Did you mean to only use "${t}"?`))})}function jt(e){G(e).forEach(e=>At(e))}function Mt({next:e,...t}){return t}function Y(e,t){let n=t.__effectiveBaseUrl;return n?new URL(e.replace(/^\//u,``),n).pathname:e}function Nt(e){return e.map(e=>e.path).reduce((e,t)=>t.length?`${e.replace(/\/$/u,``)}/${t.replace(/^\//u,``)}`:e,``)}function Pt(e){return Nt(e.map(e=>e.route))}function X({chain:e=[],hash:t=``,params:n={},pathname:r=``,redirectFrom:i,resolver:a,search:o=``},s){let c=e.map(e=>e.route);return{baseUrl:a?.baseUrl??``,getUrl:(t={})=>a?Y(He(Pt(e))({...n,...t}),a):``,hash:t,params:n,pathname:r,redirectFrom:i,route:s??(Array.isArray(c)?c.at(-1):void 0)??null,routes:c,search:o,searchParams:new URLSearchParams(o)}}function Ft(e,t){let n={...e.params};return{redirect:{from:e.pathname,params:n,pathname:t}}}function It(e,t){if(t.location=X(e),e.chain){let n=e.chain.map(e=>e.route).indexOf(e.route);e.chain[n].element=t}return t}function Z(e,t,...n){if(typeof e==`function`)return e.apply(t,n)}function Lt(e,t,...n){return r=>r&&H(r)&&(`cancel`in r||`redirect`in r)?r:Z(t?.[e],t,...n)}function Rt(e,t){if(!Array.isArray(e)&&!H(e))throw Error(K(`Incorrect "children" value for the route ${String(t.path)}: expected array or object, but got ${String(e)}`));let n=G(e);n.forEach(e=>At(e)),t.__children=n}function Q(e,t){return!window.dispatchEvent(new CustomEvent(`vaadin-router-${e}`,{cancelable:e===`go`,detail:t}))}function zt(e){if(typeof e!=`object`)return String(e);let[t=`Unknown`]=/ (.*)\]$/u.exec(String(e))??[];return t===`Object`||t===`Array`?`${t} ${JSON.stringify(e)}`:t}function Bt(e){let{port:t,protocol:n}=e;return`${n}//${n===`http:`&&t===`80`||n===`https:`&&t===`443`?e.hostname:e.host}`}function Vt(e){if(e instanceof Element)return e.nodeName.toLowerCase()}function Ht(e){if(e.defaultPrevented||e.button!==0||e.shiftKey||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.target,n=e instanceof MouseEvent?e.composedPath():e.path??[];for(let e=0;e<n.length;e++){let r=n[e];if(`nodeName`in r&&r.nodeName.toLowerCase()===`a`){t=r;break}}for(;t&&t instanceof Node&&Vt(t)!==`a`;)t=t.parentNode;if(!t||Vt(t)!==`a`)return;let r=t;if(r.target&&r.target.toLowerCase()!==`_self`||r.hasAttribute(`download`)||r.hasAttribute(`router-ignore`)||r.pathname===window.location.pathname&&r.hash!==``||(r.origin||Bt(r))!==window.location.origin)return;let{hash:i,pathname:a,search:o}=r;Q(`go`,{hash:i,pathname:a,search:o})&&e instanceof MouseEvent&&(e.preventDefault(),e.type===`click`&&window.scrollTo(0,0))}var Ut={activate(){window.document.addEventListener(`click`,Ht)},inactivate(){window.document.removeEventListener(`click`,Ht)}};function Wt(e){if(e.state===`vaadin-router-ignore`)return;let{hash:t,pathname:n,search:r}=window.location;Q(`go`,{hash:t,pathname:n,search:r})}var Gt={activate(){window.addEventListener(`popstate`,Wt)},inactivate(){window.removeEventListener(`popstate`,Wt)}},Kt=[],qt={CLICK:Ut,POPSTATE:Gt};function Jt(e=[]){Kt.forEach(e=>e.inactivate()),e.forEach(e=>e.activate()),Kt=e}var Yt=256;function $(){return{cancel:!0}}var Xt={__renderId:-1,params:{},route:{__synthetic:!0,children:[],path:``,action(){}},pathname:``,async next(){return V}};new class extends ut{location=X({resolver:this});ready=Promise.resolve(this.location);#e=new WeakSet;#t=new WeakSet;#n=this.#O.bind(this);#r=0;#i;__previousContext;#a;#o=null;#s=null;constructor(e,t){let n=document.head.querySelector(`base`)?.getAttribute(`href`);super([],{baseUrl:n?new URL(n,document.URL).href.replace(/[^/]*$/u,``):void 0,...t,resolveRoute:async e=>await this.#c(e)}),Jt(Object.values(qt)),this.setOutlet(e),this.subscribe()}async#c(e){let{route:t}=e;if(U(t.children)){let n=await t.children(Mt(e));U(t.children)||({children:n}=t),Rt(n,t)}let n={component:e=>{let t=document.createElement(e);return this.#t.add(t),t},prevent:$,redirect:t=>Ft(e,t)};return await Promise.resolve().then(async()=>{if(this.#_(e))return await Z(t.action,t,e,n)}).then(e=>{if(e!=null&&(typeof e==`object`||typeof e==`symbol`)&&(e instanceof HTMLElement||e===V||H(e)&&`redirect`in e))return e;if(W(t.redirect))return n.redirect(t.redirect)}).then(e=>{if(e!=null)return e;if(W(t.component))return n.component(t.component)})}setOutlet(e){e&&this.#y(e),this.#i=e}getOutlet(){return this.#i}async setRoutes(e,t=!1){return this.__previousContext=void 0,this.#a=void 0,jt(e),super.setRoutes(e),t||this.#O(),await this.ready}addRoutes(e){return jt(e),super.addRoutes(e)}async render(e,t=!1){this.#r+=1;let n=this.#r,r={...Xt,...W(e)?{hash:``,search:``,pathname:e}:e,__renderId:n};return this.ready=this.#l(r,t),await this.ready}async#l(e,t){let{__renderId:n}=e;try{let r=await this.resolve(e),i=await this.#u(r);if(!this.#_(i))return this.location;let a=this.__previousContext;if(i===a)return this.#b(a,!0),this.location;if(this.location=X(i),t&&this.#b(i,n===1),Q(`location-changed`,{router:this,location:this.location}),i.__skipAttach)return this.#x(i,a),this.__previousContext=i,this.location;this.#S(i,a);let o=this.#D(i);if(this.#E(i),this.#T(i,a),await o,this.#_(i))return this.#C(),this.__previousContext=i,this.location}catch(r){if(n===this.#r){t&&this.#b(this.context);for(let e of this.#i?.children??[])e.remove();throw this.location=X(Object.assign(e,{resolver:this})),Q(`error`,{router:this,error:r,...e}),r}}return this.location}async#u(e,t=e){let n=await this.#d(t),r=n===t?e:n,i=Y(Nt(n.chain??[]),this)===n.pathname,a=async(e,t=e.route,n)=>{let r=await e.next(!1,t,n);return r===null||r===V?i?e:t.parent==null?r:await a(e,t.parent,r):r},o=await a(n);if(o==null||o===V)throw Xe(r);return o===n?await this.#f(n):await this.#u(r,o)}async#d(e){let{result:t}=e;if(t instanceof HTMLElement)return It(e,t),e;if(t&&`redirect`in t){let n=await this.#v(t.redirect,e.__redirectCount,e.__renderId);return await this.#d(n)}throw t instanceof Error?t:Error(K(`Invalid route resolution result for path "${e.pathname}". Expected redirect object or HTML element, but got: "${zt(t)}". Double check the action return value for the route.`))}async#f(e){return await this.#p(e).then(async t=>t===this.__previousContext||t===e?t:await this.#u(t))}async#p(e){let t=this.__previousContext??{},n=t.chain??[],r=e.chain??[],i=Promise.resolve(void 0),a=t=>Ft(e,t);if(e.__divergedChainIndex=0,e.__skipAttach=!1,n.length){for(let t=0;t<Math.min(n.length,r.length)&&!(n[t].route!==r[t].route||n[t].path!==r[t].path&&n[t].element!==r[t].element||!this.#g(n[t].element,r[t].element));e.__divergedChainIndex++,t++);if(e.__skipAttach=r.length===n.length&&e.__divergedChainIndex===r.length&&this.#g(e.result,t.result),e.__skipAttach){for(let t=r.length-1;t>=0;t--)i=this.#m(i,e,{prevent:$},n[t]);for(let t=0;t<r.length;t++)i=this.#h(i,e,{prevent:$,redirect:a},r[t]),n[t].element.location=X(e,n[t].route)}else for(let t=n.length-1;t>=e.__divergedChainIndex;t--)i=this.#m(i,e,{prevent:$},n[t])}if(!e.__skipAttach)for(let t=0;t<r.length;t++)t<e.__divergedChainIndex?t<n.length&&n[t].element&&(n[t].element.location=X(e,n[t].route)):(i=this.#h(i,e,{prevent:$,redirect:a},r[t]),r[t].element&&(r[t].element.location=X(e,r[t].route)));return await i.then(async t=>{if(t&&H(t)){if(`cancel`in t&&this.__previousContext)return this.__previousContext.__renderId=e.__renderId,this.__previousContext;if(`redirect`in t)return await this.#v(t.redirect,e.__redirectCount,e.__renderId)}return e})}async#m(e,t,n,r){let i=X(t),a=await e;if(this.#_(t)&&(a=Lt(`onBeforeLeave`,r.element,i,n,this)(a)),!(H(a)&&`redirect`in a))return a}async#h(e,t,n,r){let i=X(t,r.route),a=await e;if(this.#_(t))return Lt(`onBeforeEnter`,r.element,i,n,this)(a)}#g(e,t){return e instanceof Element&&t instanceof Element?this.#t.has(e)&&this.#t.has(t)?e.localName===t.localName:e===t:!1}#_(e){return e.__renderId===this.#r}async#v(e,t=0,n=0){if(t>Yt)throw Error(K(`Too many redirects when rendering ${e.from}`));return await this.resolve({...Xt,pathname:this.urlForPath(e.pathname,e.params),redirectFrom:e.from,__redirectCount:t+1,__renderId:n})}#y(e=this.#i){if(!(e instanceof Element||e instanceof DocumentFragment))throw TypeError(K(`Expected router outlet to be a valid DOM Element | DocumentFragment (but got ${e})`))}#b({pathname:e,search:t=``,hash:n=``},r){if(window.location.pathname!==e||window.location.search!==t||window.location.hash!==n){let i=r?`replaceState`:`pushState`;window.history[i](null,document.title,e+t+n),window.dispatchEvent(new PopStateEvent(`popstate`,{state:`vaadin-router-ignore`}))}}#x(e,t){let n=this.#i;for(let r=0;r<(e.__divergedChainIndex??0);r++){let i=t?.chain?.[r].element;if(i)if(i.parentNode===n)e.chain[r].element=i,n=i;else break}return n}#S(e,t){this.#y(),this.#w();let n=this.#x(e,t);this.#o=[],this.#s=Array.from(n?.children??[]).filter(t=>this.#e.has(t)&&t!==e.result);let r=n;for(let t=e.__divergedChainIndex??0;t<(e.chain?.length??0);t++){let i=e.chain[t].element;i&&(r?.appendChild(i),this.#e.add(i),r===n&&this.#o.push(i),r=i)}}#C(){if(this.#s)for(let e of this.#s)e.remove();this.#s=null,this.#o=null}#w(){if(this.#s&&this.#o){for(let e of this.#o)e.remove();this.#s=null,this.#o=null}}#T(e,t){if(!(!t?.chain||e.__divergedChainIndex==null))for(let n=t.chain.length-1;n>=e.__divergedChainIndex&&this.#_(e);n--){let r=t.chain[n].element;if(r)try{let t=X(e);Z(r.onAfterLeave,r,t,{},this)}finally{if(this.#s?.includes(r))for(let e of r.children)e.remove()}}}#E(e){if(!(!e.chain||e.__divergedChainIndex==null))for(let t=e.__divergedChainIndex;t<e.chain.length&&this.#_(e);t++){let n=e.chain[t].element;if(n){let r=X(e,e.chain[t].route);Z(n.onAfterEnter,n,r,{},this)}}}async#D(e){let t=this.#s?.[0],n=this.#o?.[0],r=[],{chain:i=[]}=e,a;for(let e=i.length-1;e>=0;e--)if(i[e].route.animate){a=i[e].route.animate;break}if(t&&n&&a){let e=H(a)&&a.leave?a.leave:`leaving`,i=H(a)&&a.enter?a.enter:`entering`;r.push(kt(t,e)),r.push(kt(n,i))}return await Promise.all(r),e}subscribe(){window.addEventListener(`vaadin-router-go`,this.#n)}unsubscribe(){window.removeEventListener(`vaadin-router-go`,this.#n)}#O(e){let{pathname:t,search:n,hash:r}=e instanceof CustomEvent?e.detail:window.location;W(this.__normalizePathname(t))&&(e?.preventDefault&&e.preventDefault(),this.render({pathname:t,search:n,hash:r},!0))}static setTriggers(...e){Jt(e)}urlForName(e,t){return this.#a||=mt(this,{cacheKeyProvider(e){return`component`in e&&typeof e.component==`string`?e.component:void 0}}),Y(this.#a(e,t??void 0),this)}urlForPath(e,t){return Y(He(e)(t??void 0),this)}static go(e){let{pathname:t,search:n,hash:r}=W(e)?new URL(e,`http://a`):e;return Q(`go`,{pathname:t,search:n,hash:r})}}(document.getElementById(`app`)).setRoutes([{path:`/`,component:`home-page`},{path:`/galeria-imagenes`,component:`galeria-imagenes`},{path:`/noticias-page`,component:`noticias-page`},{path:`/sobre-mi-page`,component:`sobre-mi-page`},{path:`/top-juegos-page`,component:`top-juegos-page`},{path:`/contacto-page`,component:`contacto-page`},{path:`(.*)`,redirect:`/`}]);