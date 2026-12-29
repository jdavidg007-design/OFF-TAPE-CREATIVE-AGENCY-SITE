/* React 18 (vendor, minified) */
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const l of r)if(l.type==="childList")for(const a of l.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const l={};return r.integrity&&(l.integrity=r.integrity),r.referrerPolicy&&(l.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?l.credentials="include":r.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(r){if(r.ep)return;r.ep=!0;const l=n(r);fetch(r.href,l)}})();function _u(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var tc={exports:{}},Gi={},nc={exports:{}},$={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rs=Symbol.for("react.element"),Au=Symbol.for("react.portal"),Ru=Symbol.for("react.fragment"),Ou=Symbol.for("react.strict_mode"),zu=Symbol.for("react.profiler"),Lu=Symbol.for("react.provider"),$u=Symbol.for("react.context"),Iu=Symbol.for("react.forward_ref"),Bu=Symbol.for("react.suspense"),Fu=Symbol.for("react.memo"),Wu=Symbol.for("react.lazy"),La=Symbol.iterator;function Uu(e){return e===null||typeof e!="object"?null:(e=La&&e[La]||e["@@iterator"],typeof e=="function"?e:null)}var sc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ic=Object.assign,rc={};function Fn(e,t,n){this.props=e,this.context=t,this.refs=rc,this.updater=n||sc}Fn.prototype.isReactComponent={};Fn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Fn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function lc(){}lc.prototype=Fn.prototype;function Ll(e,t,n){this.props=e,this.context=t,this.refs=rc,this.updater=n||sc}var $l=Ll.prototype=new lc;$l.constructor=Ll;ic($l,Fn.prototype);$l.isPureReactComponent=!0;var $a=Array.isArray,ac=Object.prototype.hasOwnProperty,Il={current:null},oc={key:!0,ref:!0,__self:!0,__source:!0};function cc(e,t,n){var s,r={},l=null,a=null;if(t!=null)for(s in t.ref!==void 0&&(a=t.ref),t.key!==void 0&&(l=""+t.key),t)ac.call(t,s)&&!oc.hasOwnProperty(s)&&(r[s]=t[s]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var c=Array(o),d=0;d<o;d++)c[d]=arguments[d+2];r.children=c}if(e&&e.defaultProps)for(s in o=e.defaultProps,o)r[s]===void 0&&(r[s]=o[s]);return{$$typeof:Rs,type:e,key:l,ref:a,props:r,_owner:Il.current}}function Vu(e,t){return{$$typeof:Rs,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Bl(e){return typeof e=="object"&&e!==null&&e.$$typeof===Rs}function qu(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Ia=/\/+/g;function fr(e,t){return typeof e=="object"&&e!==null&&e.key!=null?qu(""+e.key):t.toString(36)}function ui(e,t,n,s,r){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var a=!1;if(e===null)a=!0;else switch(l){case"string":case"number":a=!0;break;case"object":switch(e.$$typeof){case Rs:case Au:a=!0}}if(a)return a=e,r=r(a),e=s===""?"."+fr(a,0):s,$a(r)?(n="",e!=null&&(n=e.replace(Ia,"$&/")+"/"),ui(r,t,n,"",function(d){return d})):r!=null&&(Bl(r)&&(r=Vu(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Ia,"$&/")+"/")+e)),t.push(r)),1;if(a=0,s=s===""?".":s+":",$a(e))for(var o=0;o<e.length;o++){l=e[o];var c=s+fr(l,o);a+=ui(l,t,n,c,r)}else if(c=Uu(e),typeof c=="function")for(e=c.call(e),o=0;!(l=e.next()).done;)l=l.value,c=s+fr(l,o++),a+=ui(l,t,n,c,r);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return a}function qs(e,t,n){if(e==null)return e;var s=[],r=0;return ui(e,s,"","",function(l){return t.call(n,l,r++)}),s}function Hu(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ee={current:null},pi={transition:null},Yu={ReactCurrentDispatcher:Ee,ReactCurrentBatchConfig:pi,ReactCurrentOwner:Il};function dc(){throw Error("act(...) is not supported in production builds of React.")}$.Children={map:qs,forEach:function(e,t,n){qs(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return qs(e,function(){t++}),t},toArray:function(e){return qs(e,function(t){return t})||[]},only:function(e){if(!Bl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};$.Component=Fn;$.Fragment=Ru;$.Profiler=zu;$.PureComponent=Ll;$.StrictMode=Ou;$.Suspense=Bu;$.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Yu;$.act=dc;$.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var s=ic({},e.props),r=e.key,l=e.ref,a=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,a=Il.current),t.key!==void 0&&(r=""+t.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(c in t)ac.call(t,c)&&!oc.hasOwnProperty(c)&&(s[c]=t[c]===void 0&&o!==void 0?o[c]:t[c])}var c=arguments.length-2;if(c===1)s.children=n;else if(1<c){o=Array(c);for(var d=0;d<c;d++)o[d]=arguments[d+2];s.children=o}return{$$typeof:Rs,type:e.type,key:r,ref:l,props:s,_owner:a}};$.createContext=function(e){return e={$$typeof:$u,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Lu,_context:e},e.Consumer=e};$.createElement=cc;$.createFactory=function(e){var t=cc.bind(null,e);return t.type=e,t};$.createRef=function(){return{current:null}};$.forwardRef=function(e){return{$$typeof:Iu,render:e}};$.isValidElement=Bl;$.lazy=function(e){return{$$typeof:Wu,_payload:{_status:-1,_result:e},_init:Hu}};$.memo=function(e,t){return{$$typeof:Fu,type:e,compare:t===void 0?null:t}};$.startTransition=function(e){var t=pi.transition;pi.transition={};try{e()}finally{pi.transition=t}};$.unstable_act=dc;$.useCallback=function(e,t){return Ee.current.useCallback(e,t)};$.useContext=function(e){return Ee.current.useContext(e)};$.useDebugValue=function(){};$.useDeferredValue=function(e){return Ee.current.useDeferredValue(e)};$.useEffect=function(e,t){return Ee.current.useEffect(e,t)};$.useId=function(){return Ee.current.useId()};$.useImperativeHandle=function(e,t,n){return Ee.current.useImperativeHandle(e,t,n)};$.useInsertionEffect=function(e,t){return Ee.current.useInsertionEffect(e,t)};$.useLayoutEffect=function(e,t){return Ee.current.useLayoutEffect(e,t)};$.useMemo=function(e,t){return Ee.current.useMemo(e,t)};$.useReducer=function(e,t,n){return Ee.current.useReducer(e,t,n)};$.useRef=function(e){return Ee.current.useRef(e)};$.useState=function(e){return Ee.current.useState(e)};$.useSyncExternalStore=function(e,t,n){return Ee.current.useSyncExternalStore(e,t,n)};$.useTransition=function(){return Ee.current.useTransition()};$.version="18.3.1";nc.exports=$;var C=nc.exports;const Ku=_u(C);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qu=C,Gu=Symbol.for("react.element"),Xu=Symbol.for("react.fragment"),Ju=Object.prototype.hasOwnProperty,Zu=Qu.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,ep={key:!0,ref:!0,__self:!0,__source:!0};function uc(e,t,n){var s,r={},l=null,a=null;n!==void 0&&(l=""+n),t.key!==void 0&&(l=""+t.key),t.ref!==void 0&&(a=t.ref);for(s in t)Ju.call(t,s)&&!ep.hasOwnProperty(s)&&(r[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps,t)r[s]===void 0&&(r[s]=t[s]);return{$$typeof:Gu,type:e,key:l,ref:a,props:r,_owner:Zu.current}}Gi.Fragment=Xu;Gi.jsx=uc;Gi.jsxs=uc;tc.exports=Gi;var i=tc.exports,pc={exports:{}},Be={},hc={exports:{}},mc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(P,O){var L=P.length;P.push(O);e:for(;0<L;){var ie=L-1>>>1,ue=P[ie];if(0<r(ue,O))P[ie]=O,P[L]=ue,L=ie;else break e}}function n(P){return P.length===0?null:P[0]}function s(P){if(P.length===0)return null;var O=P[0],L=P.pop();if(L!==O){P[0]=L;e:for(var ie=0,ue=P.length,Us=ue>>>1;ie<Us;){var qt=2*(ie+1)-1,mr=P[qt],Ht=qt+1,Vs=P[Ht];if(0>r(mr,L))Ht<ue&&0>r(Vs,mr)?(P[ie]=Vs,P[Ht]=L,ie=Ht):(P[ie]=mr,P[qt]=L,ie=qt);else if(Ht<ue&&0>r(Vs,L))P[ie]=Vs,P[Ht]=L,ie=Ht;else break e}}return O}function r(P,O){var L=P.sortIndex-O.sortIndex;return L!==0?L:P.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var a=Date,o=a.now();e.unstable_now=function(){return a.now()-o}}var c=[],d=[],f=1,u=null,h=3,x=!1,y=!1,b=!1,N=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function v(P){for(var O=n(d);O!==null;){if(O.callback===null)s(d);else if(O.startTime<=P)s(d),O.sortIndex=O.expirationTime,t(c,O);else break;O=n(d)}}function w(P){if(b=!1,v(P),!y)if(n(c)!==null)y=!0,F(k);else{var O=n(d);O!==null&&Te(w,O.startTime-P)}}function k(P,O){y=!1,b&&(b=!1,m(g),g=-1),x=!0;var L=h;try{for(v(O),u=n(c);u!==null&&(!(u.expirationTime>O)||P&&!Y());){var ie=u.callback;if(typeof ie=="function"){u.callback=null,h=u.priorityLevel;var ue=ie(u.expirationTime<=O);O=e.unstable_now(),typeof ue=="function"?u.callback=ue:u===n(c)&&s(c),v(O)}else s(c);u=n(c)}if(u!==null)var Us=!0;else{var qt=n(d);qt!==null&&Te(w,qt.startTime-O),Us=!1}return Us}finally{u=null,h=L,x=!1}}var S=!1,T=null,g=-1,E=5,R=-1;function Y(){return!(e.unstable_now()-R<E)}function Vt(){if(T!==null){var P=e.unstable_now();R=P;var O=!0;try{O=T(!0,P)}finally{O?M():(S=!1,T=null)}}else S=!1}var M;if(typeof p=="function")M=function(){p(Vt)};else if(typeof MessageChannel<"u"){var B=new MessageChannel,z=B.port2;B.port1.onmessage=Vt,M=function(){z.postMessage(null)}}else M=function(){N(Vt,0)};function F(P){T=P,S||(S=!0,M())}function Te(P,O){g=N(function(){P(e.unstable_now())},O)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(P){P.callback=null},e.unstable_continueExecution=function(){y||x||(y=!0,F(k))},e.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<P?Math.floor(1e3/P):5},e.unstable_getCurrentPriorityLevel=function(){return h},e.unstable_getFirstCallbackNode=function(){return n(c)},e.unstable_next=function(P){switch(h){case 1:case 2:case 3:var O=3;break;default:O=h}var L=h;h=O;try{return P()}finally{h=L}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(P,O){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var L=h;h=P;try{return O()}finally{h=L}},e.unstable_scheduleCallback=function(P,O,L){var ie=e.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?ie+L:ie):L=ie,P){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=L+ue,P={id:f++,callback:O,priorityLevel:P,startTime:L,expirationTime:ue,sortIndex:-1},L>ie?(P.sortIndex=L,t(d,P),n(c)===null&&P===n(d)&&(b?(m(g),g=-1):b=!0,Te(w,L-ie))):(P.sortIndex=ue,t(c,P),y||x||(y=!0,F(k))),P},e.unstable_shouldYield=Y,e.unstable_wrapCallback=function(P){var O=h;return function(){var L=h;h=O;try{return P.apply(this,arguments)}finally{h=L}}}})(mc);hc.exports=mc;var tp=hc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var np=C,Ie=tp;function j(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var fc=new Set,fs={};function cn(e,t){An(e,t),An(e+"Capture",t)}function An(e,t){for(fs[e]=t,e=0;e<t.length;e++)fc.add(t[e])}var gt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wr=Object.prototype.hasOwnProperty,sp=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ba={},Fa={};function ip(e){return Wr.call(Fa,e)?!0:Wr.call(Ba,e)?!1:sp.test(e)?Fa[e]=!0:(Ba[e]=!0,!1)}function rp(e,t,n,s){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return s?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function lp(e,t,n,s){if(t===null||typeof t>"u"||rp(e,t,n,s))return!0;if(s)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Pe(e,t,n,s,r,l,a){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=s,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=a}var ve={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ve[e]=new Pe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];ve[t]=new Pe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ve[e]=new Pe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ve[e]=new Pe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ve[e]=new Pe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ve[e]=new Pe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ve[e]=new Pe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ve[e]=new Pe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ve[e]=new Pe(e,5,!1,e.toLowerCase(),null,!1,!1)});var Fl=/[\-:]([a-z])/g;function Wl(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Fl,Wl);ve[t]=new Pe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Fl,Wl);ve[t]=new Pe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Fl,Wl);ve[t]=new Pe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ve[e]=new Pe(e,1,!1,e.toLowerCase(),null,!1,!1)});ve.xlinkHref=new Pe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ve[e]=new Pe(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ul(e,t,n,s){var r=ve.hasOwnProperty(t)?ve[t]:null;(r!==null?r.type!==0:s||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(lp(t,n,r,s)&&(n=null),s||r===null?ip(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):r.mustUseProperty?e[r.propertyName]=n===null?r.type===3?!1:"":n:(t=r.attributeName,s=r.attributeNamespace,n===null?e.removeAttribute(t):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,s?e.setAttributeNS(s,t,n):e.setAttribute(t,n))))}var bt=np.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Hs=Symbol.for("react.element"),mn=Symbol.for("react.portal"),fn=Symbol.for("react.fragment"),Vl=Symbol.for("react.strict_mode"),Ur=Symbol.for("react.profiler"),gc=Symbol.for("react.provider"),vc=Symbol.for("react.context"),ql=Symbol.for("react.forward_ref"),Vr=Symbol.for("react.suspense"),qr=Symbol.for("react.suspense_list"),Hl=Symbol.for("react.memo"),jt=Symbol.for("react.lazy"),xc=Symbol.for("react.offscreen"),Wa=Symbol.iterator;function qn(e){return e===null||typeof e!="object"?null:(e=Wa&&e[Wa]||e["@@iterator"],typeof e=="function"?e:null)}var ne=Object.assign,gr;function ts(e){if(gr===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);gr=t&&t[1]||""}return`
`+gr+e}var vr=!1;function xr(e,t){if(!e||vr)return"";vr=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var s=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){s=d}e.call(t.prototype)}else{try{throw Error()}catch(d){s=d}e()}}catch(d){if(d&&s&&typeof d.stack=="string"){for(var r=d.stack.split(`
`),l=s.stack.split(`
`),a=r.length-1,o=l.length-1;1<=a&&0<=o&&r[a]!==l[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==l[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==l[o]){var c=`
`+r[a].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=a&&0<=o);break}}}finally{vr=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?ts(e):""}function ap(e){switch(e.tag){case 5:return ts(e.type);case 16:return ts("Lazy");case 13:return ts("Suspense");case 19:return ts("SuspenseList");case 0:case 2:case 15:return e=xr(e.type,!1),e;case 11:return e=xr(e.type.render,!1),e;case 1:return e=xr(e.type,!0),e;default:return""}}function Hr(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case fn:return"Fragment";case mn:return"Portal";case Ur:return"Profiler";case Vl:return"StrictMode";case Vr:return"Suspense";case qr:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case vc:return(e.displayName||"Context")+".Consumer";case gc:return(e._context.displayName||"Context")+".Provider";case ql:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Hl:return t=e.displayName||null,t!==null?t:Hr(e.type)||"Memo";case jt:t=e._payload,e=e._init;try{return Hr(e(t))}catch{}}return null}function op(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Hr(t);case 8:return t===Vl?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Lt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function yc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function cp(e){var t=yc(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),s=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(a){s=""+a,l.call(this,a)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return s},setValue:function(a){s=""+a},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ys(e){e._valueTracker||(e._valueTracker=cp(e))}function wc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),s="";return e&&(s=yc(e)?e.checked?"true":"false":e.value),e=s,e!==n?(t.setValue(e),!0):!1}function Si(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Yr(e,t){var n=t.checked;return ne({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Ua(e,t){var n=t.defaultValue==null?"":t.defaultValue,s=t.checked!=null?t.checked:t.defaultChecked;n=Lt(t.value!=null?t.value:n),e._wrapperState={initialChecked:s,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function bc(e,t){t=t.checked,t!=null&&Ul(e,"checked",t,!1)}function Kr(e,t){bc(e,t);var n=Lt(t.value),s=t.type;if(n!=null)s==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(s==="submit"||s==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Qr(e,t.type,n):t.hasOwnProperty("defaultValue")&&Qr(e,t.type,Lt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Va(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var s=t.type;if(!(s!=="submit"&&s!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Qr(e,t,n){(t!=="number"||Si(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var ns=Array.isArray;function Cn(e,t,n,s){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&s&&(e[n].defaultSelected=!0)}else{for(n=""+Lt(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,s&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function Gr(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(j(91));return ne({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function qa(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(j(92));if(ns(n)){if(1<n.length)throw Error(j(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Lt(n)}}function kc(e,t){var n=Lt(t.value),s=Lt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),s!=null&&(e.defaultValue=""+s)}function Ha(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function jc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Xr(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?jc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ks,Nc=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,s,r){MSApp.execUnsafeLocalFunction(function(){return e(t,n,s,r)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ks=Ks||document.createElement("div"),Ks.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ks.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function gs(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var rs={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},dp=["Webkit","ms","Moz","O"];Object.keys(rs).forEach(function(e){dp.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),rs[t]=rs[e]})});function Sc(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||rs.hasOwnProperty(e)&&rs[e]?(""+t).trim():t+"px"}function Cc(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var s=n.indexOf("--")===0,r=Sc(n,t[n],s);n==="float"&&(n="cssFloat"),s?e.setProperty(n,r):e[n]=r}}var up=ne({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Jr(e,t){if(t){if(up[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(j(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(j(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(j(61))}if(t.style!=null&&typeof t.style!="object")throw Error(j(62))}}function Zr(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var el=null;function Yl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var tl=null,En=null,Pn=null;function Ya(e){if(e=Ls(e)){if(typeof tl!="function")throw Error(j(280));var t=e.stateNode;t&&(t=tr(t),tl(e.stateNode,e.type,t))}}function Ec(e){En?Pn?Pn.push(e):Pn=[e]:En=e}function Pc(){if(En){var e=En,t=Pn;if(Pn=En=null,Ya(e),t)for(e=0;e<t.length;e++)Ya(t[e])}}function Tc(e,t){return e(t)}function Dc(){}var yr=!1;function Mc(e,t,n){if(yr)return e(t,n);yr=!0;try{return Tc(e,t,n)}finally{yr=!1,(En!==null||Pn!==null)&&(Dc(),Pc())}}function vs(e,t){var n=e.stateNode;if(n===null)return null;var s=tr(n);if(s===null)return null;n=s[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(j(231,t,typeof n));return n}var nl=!1;if(gt)try{var Hn={};Object.defineProperty(Hn,"passive",{get:function(){nl=!0}}),window.addEventListener("test",Hn,Hn),window.removeEventListener("test",Hn,Hn)}catch{nl=!1}function pp(e,t,n,s,r,l,a,o,c){var d=Array.prototype.slice.call(arguments,3);try{t.apply(n,d)}catch(f){this.onError(f)}}var ls=!1,Ci=null,Ei=!1,sl=null,hp={onError:function(e){ls=!0,Ci=e}};function mp(e,t,n,s,r,l,a,o,c){ls=!1,Ci=null,pp.apply(hp,arguments)}function fp(e,t,n,s,r,l,a,o,c){if(mp.apply(this,arguments),ls){if(ls){var d=Ci;ls=!1,Ci=null}else throw Error(j(198));Ei||(Ei=!0,sl=d)}}function dn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function _c(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ka(e){if(dn(e)!==e)throw Error(j(188))}function gp(e){var t=e.alternate;if(!t){if(t=dn(e),t===null)throw Error(j(188));return t!==e?null:e}for(var n=e,s=t;;){var r=n.return;if(r===null)break;var l=r.alternate;if(l===null){if(s=r.return,s!==null){n=s;continue}break}if(r.child===l.child){for(l=r.child;l;){if(l===n)return Ka(r),e;if(l===s)return Ka(r),t;l=l.sibling}throw Error(j(188))}if(n.return!==s.return)n=r,s=l;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,s=l;break}if(o===s){a=!0,s=r,n=l;break}o=o.sibling}if(!a){for(o=l.child;o;){if(o===n){a=!0,n=l,s=r;break}if(o===s){a=!0,s=l,n=r;break}o=o.sibling}if(!a)throw Error(j(189))}}if(n.alternate!==s)throw Error(j(190))}if(n.tag!==3)throw Error(j(188));return n.stateNode.current===n?e:t}function Ac(e){return e=gp(e),e!==null?Rc(e):null}function Rc(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Rc(e);if(t!==null)return t;e=e.sibling}return null}var Oc=Ie.unstable_scheduleCallback,Qa=Ie.unstable_cancelCallback,vp=Ie.unstable_shouldYield,xp=Ie.unstable_requestPaint,re=Ie.unstable_now,yp=Ie.unstable_getCurrentPriorityLevel,Kl=Ie.unstable_ImmediatePriority,zc=Ie.unstable_UserBlockingPriority,Pi=Ie.unstable_NormalPriority,wp=Ie.unstable_LowPriority,Lc=Ie.unstable_IdlePriority,Xi=null,ct=null;function bp(e){if(ct&&typeof ct.onCommitFiberRoot=="function")try{ct.onCommitFiberRoot(Xi,e,void 0,(e.current.flags&128)===128)}catch{}}var st=Math.clz32?Math.clz32:Np,kp=Math.log,jp=Math.LN2;function Np(e){return e>>>=0,e===0?32:31-(kp(e)/jp|0)|0}var Qs=64,Gs=4194304;function ss(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ti(e,t){var n=e.pendingLanes;if(n===0)return 0;var s=0,r=e.suspendedLanes,l=e.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?s=ss(o):(l&=a,l!==0&&(s=ss(l)))}else a=n&~r,a!==0?s=ss(a):l!==0&&(s=ss(l));if(s===0)return 0;if(t!==0&&t!==s&&!(t&r)&&(r=s&-s,l=t&-t,r>=l||r===16&&(l&4194240)!==0))return t;if(s&4&&(s|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=s;0<t;)n=31-st(t),r=1<<n,s|=e[n],t&=~r;return s}function Sp(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cp(e,t){for(var n=e.suspendedLanes,s=e.pingedLanes,r=e.expirationTimes,l=e.pendingLanes;0<l;){var a=31-st(l),o=1<<a,c=r[a];c===-1?(!(o&n)||o&s)&&(r[a]=Sp(o,t)):c<=t&&(e.expiredLanes|=o),l&=~o}}function il(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function $c(){var e=Qs;return Qs<<=1,!(Qs&4194240)&&(Qs=64),e}function wr(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Os(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-st(t),e[t]=n}function Ep(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var s=e.eventTimes;for(e=e.expirationTimes;0<n;){var r=31-st(n),l=1<<r;t[r]=0,s[r]=-1,e[r]=-1,n&=~l}}function Ql(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var s=31-st(n),r=1<<s;r&t|e[s]&t&&(e[s]|=t),n&=~r}}var H=0;function Ic(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Bc,Gl,Fc,Wc,Uc,rl=!1,Xs=[],Tt=null,Dt=null,Mt=null,xs=new Map,ys=new Map,St=[],Pp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ga(e,t){switch(e){case"focusin":case"focusout":Tt=null;break;case"dragenter":case"dragleave":Dt=null;break;case"mouseover":case"mouseout":Mt=null;break;case"pointerover":case"pointerout":xs.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ys.delete(t.pointerId)}}function Yn(e,t,n,s,r,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:s,nativeEvent:l,targetContainers:[r]},t!==null&&(t=Ls(t),t!==null&&Gl(t)),e):(e.eventSystemFlags|=s,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function Tp(e,t,n,s,r){switch(t){case"focusin":return Tt=Yn(Tt,e,t,n,s,r),!0;case"dragenter":return Dt=Yn(Dt,e,t,n,s,r),!0;case"mouseover":return Mt=Yn(Mt,e,t,n,s,r),!0;case"pointerover":var l=r.pointerId;return xs.set(l,Yn(xs.get(l)||null,e,t,n,s,r)),!0;case"gotpointercapture":return l=r.pointerId,ys.set(l,Yn(ys.get(l)||null,e,t,n,s,r)),!0}return!1}function Vc(e){var t=Xt(e.target);if(t!==null){var n=dn(t);if(n!==null){if(t=n.tag,t===13){if(t=_c(n),t!==null){e.blockedOn=t,Uc(e.priority,function(){Fc(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function hi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ll(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var s=new n.constructor(n.type,n);el=s,n.target.dispatchEvent(s),el=null}else return t=Ls(n),t!==null&&Gl(t),e.blockedOn=n,!1;t.shift()}return!0}function Xa(e,t,n){hi(e)&&n.delete(t)}function Dp(){rl=!1,Tt!==null&&hi(Tt)&&(Tt=null),Dt!==null&&hi(Dt)&&(Dt=null),Mt!==null&&hi(Mt)&&(Mt=null),xs.forEach(Xa),ys.forEach(Xa)}function Kn(e,t){e.blockedOn===t&&(e.blockedOn=null,rl||(rl=!0,Ie.unstable_scheduleCallback(Ie.unstable_NormalPriority,Dp)))}function ws(e){function t(r){return Kn(r,e)}if(0<Xs.length){Kn(Xs[0],e);for(var n=1;n<Xs.length;n++){var s=Xs[n];s.blockedOn===e&&(s.blockedOn=null)}}for(Tt!==null&&Kn(Tt,e),Dt!==null&&Kn(Dt,e),Mt!==null&&Kn(Mt,e),xs.forEach(t),ys.forEach(t),n=0;n<St.length;n++)s=St[n],s.blockedOn===e&&(s.blockedOn=null);for(;0<St.length&&(n=St[0],n.blockedOn===null);)Vc(n),n.blockedOn===null&&St.shift()}var Tn=bt.ReactCurrentBatchConfig,Di=!0;function Mp(e,t,n,s){var r=H,l=Tn.transition;Tn.transition=null;try{H=1,Xl(e,t,n,s)}finally{H=r,Tn.transition=l}}function _p(e,t,n,s){var r=H,l=Tn.transition;Tn.transition=null;try{H=4,Xl(e,t,n,s)}finally{H=r,Tn.transition=l}}function Xl(e,t,n,s){if(Di){var r=ll(e,t,n,s);if(r===null)Dr(e,t,s,Mi,n),Ga(e,s);else if(Tp(r,e,t,n,s))s.stopPropagation();else if(Ga(e,s),t&4&&-1<Pp.indexOf(e)){for(;r!==null;){var l=Ls(r);if(l!==null&&Bc(l),l=ll(e,t,n,s),l===null&&Dr(e,t,s,Mi,n),l===r)break;r=l}r!==null&&s.stopPropagation()}else Dr(e,t,s,null,n)}}var Mi=null;function ll(e,t,n,s){if(Mi=null,e=Yl(s),e=Xt(e),e!==null)if(t=dn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=_c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Mi=e,null}function qc(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(yp()){case Kl:return 1;case zc:return 4;case Pi:case wp:return 16;case Lc:return 536870912;default:return 16}default:return 16}}var Et=null,Jl=null,mi=null;function Hc(){if(mi)return mi;var e,t=Jl,n=t.length,s,r="value"in Et?Et.value:Et.textContent,l=r.length;for(e=0;e<n&&t[e]===r[e];e++);var a=n-e;for(s=1;s<=a&&t[n-s]===r[l-s];s++);return mi=r.slice(e,1<s?1-s:void 0)}function fi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Js(){return!0}function Ja(){return!1}function Fe(e){function t(n,s,r,l,a){this._reactName=n,this._targetInst=r,this.type=s,this.nativeEvent=l,this.target=a,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(l):l[o]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Js:Ja,this.isPropagationStopped=Ja,this}return ne(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Js)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Js)},persist:function(){},isPersistent:Js}),t}var Wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zl=Fe(Wn),zs=ne({},Wn,{view:0,detail:0}),Ap=Fe(zs),br,kr,Qn,Ji=ne({},zs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ea,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Qn&&(Qn&&e.type==="mousemove"?(br=e.screenX-Qn.screenX,kr=e.screenY-Qn.screenY):kr=br=0,Qn=e),br)},movementY:function(e){return"movementY"in e?e.movementY:kr}}),Za=Fe(Ji),Rp=ne({},Ji,{dataTransfer:0}),Op=Fe(Rp),zp=ne({},zs,{relatedTarget:0}),jr=Fe(zp),Lp=ne({},Wn,{animationName:0,elapsedTime:0,pseudoElement:0}),$p=Fe(Lp),Ip=ne({},Wn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Bp=Fe(Ip),Fp=ne({},Wn,{data:0}),eo=Fe(Fp),Wp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Up={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Vp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Vp[e])?!!t[e]:!1}function ea(){return qp}var Hp=ne({},zs,{key:function(e){if(e.key){var t=Wp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=fi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Up[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ea,charCode:function(e){return e.type==="keypress"?fi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?fi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Yp=Fe(Hp),Kp=ne({},Ji,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),to=Fe(Kp),Qp=ne({},zs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ea}),Gp=Fe(Qp),Xp=ne({},Wn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jp=Fe(Xp),Zp=ne({},Ji,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),eh=Fe(Zp),th=[9,13,27,32],ta=gt&&"CompositionEvent"in window,as=null;gt&&"documentMode"in document&&(as=document.documentMode);var nh=gt&&"TextEvent"in window&&!as,Yc=gt&&(!ta||as&&8<as&&11>=as),no=" ",so=!1;function Kc(e,t){switch(e){case"keyup":return th.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Qc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gn=!1;function sh(e,t){switch(e){case"compositionend":return Qc(t);case"keypress":return t.which!==32?null:(so=!0,no);case"textInput":return e=t.data,e===no&&so?null:e;default:return null}}function ih(e,t){if(gn)return e==="compositionend"||!ta&&Kc(e,t)?(e=Hc(),mi=Jl=Et=null,gn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Yc&&t.locale!=="ko"?null:t.data;default:return null}}var rh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function io(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!rh[e.type]:t==="textarea"}function Gc(e,t,n,s){Ec(s),t=_i(t,"onChange"),0<t.length&&(n=new Zl("onChange","change",null,n,s),e.push({event:n,listeners:t}))}var os=null,bs=null;function lh(e){ad(e,0)}function Zi(e){var t=yn(e);if(wc(t))return e}function ah(e,t){if(e==="change")return t}var Xc=!1;if(gt){var Nr;if(gt){var Sr="oninput"in document;if(!Sr){var ro=document.createElement("div");ro.setAttribute("oninput","return;"),Sr=typeof ro.oninput=="function"}Nr=Sr}else Nr=!1;Xc=Nr&&(!document.documentMode||9<document.documentMode)}function lo(){os&&(os.detachEvent("onpropertychange",Jc),bs=os=null)}function Jc(e){if(e.propertyName==="value"&&Zi(bs)){var t=[];Gc(t,bs,e,Yl(e)),Mc(lh,t)}}function oh(e,t,n){e==="focusin"?(lo(),os=t,bs=n,os.attachEvent("onpropertychange",Jc)):e==="focusout"&&lo()}function ch(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Zi(bs)}function dh(e,t){if(e==="click")return Zi(t)}function uh(e,t){if(e==="input"||e==="change")return Zi(t)}function ph(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var rt=typeof Object.is=="function"?Object.is:ph;function ks(e,t){if(rt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),s=Object.keys(t);if(n.length!==s.length)return!1;for(s=0;s<n.length;s++){var r=n[s];if(!Wr.call(t,r)||!rt(e[r],t[r]))return!1}return!0}function ao(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function oo(e,t){var n=ao(e);e=0;for(var s;n;){if(n.nodeType===3){if(s=e+n.textContent.length,e<=t&&s>=t)return{node:n,offset:t-e};e=s}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ao(n)}}function Zc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Zc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ed(){for(var e=window,t=Si();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Si(e.document)}return t}function na(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function hh(e){var t=ed(),n=e.focusedElem,s=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Zc(n.ownerDocument.documentElement,n)){if(s!==null&&na(n)){if(t=s.start,e=s.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var r=n.textContent.length,l=Math.min(s.start,r);s=s.end===void 0?l:Math.min(s.end,r),!e.extend&&l>s&&(r=s,s=l,l=r),r=oo(n,l);var a=oo(n,s);r&&a&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(t=t.createRange(),t.setStart(r.node,r.offset),e.removeAllRanges(),l>s?(e.addRange(t),e.extend(a.node,a.offset)):(t.setEnd(a.node,a.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var mh=gt&&"documentMode"in document&&11>=document.documentMode,vn=null,al=null,cs=null,ol=!1;function co(e,t,n){var s=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ol||vn==null||vn!==Si(s)||(s=vn,"selectionStart"in s&&na(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),cs&&ks(cs,s)||(cs=s,s=_i(al,"onSelect"),0<s.length&&(t=new Zl("onSelect","select",null,t,n),e.push({event:t,listeners:s}),t.target=vn)))}function Zs(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var xn={animationend:Zs("Animation","AnimationEnd"),animationiteration:Zs("Animation","AnimationIteration"),animationstart:Zs("Animation","AnimationStart"),transitionend:Zs("Transition","TransitionEnd")},Cr={},td={};gt&&(td=document.createElement("div").style,"AnimationEvent"in window||(delete xn.animationend.animation,delete xn.animationiteration.animation,delete xn.animationstart.animation),"TransitionEvent"in window||delete xn.transitionend.transition);function er(e){if(Cr[e])return Cr[e];if(!xn[e])return e;var t=xn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in td)return Cr[e]=t[n];return e}var nd=er("animationend"),sd=er("animationiteration"),id=er("animationstart"),rd=er("transitionend"),ld=new Map,uo="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ft(e,t){ld.set(e,t),cn(t,[e])}for(var Er=0;Er<uo.length;Er++){var Pr=uo[Er],fh=Pr.toLowerCase(),gh=Pr[0].toUpperCase()+Pr.slice(1);Ft(fh,"on"+gh)}Ft(nd,"onAnimationEnd");Ft(sd,"onAnimationIteration");Ft(id,"onAnimationStart");Ft("dblclick","onDoubleClick");Ft("focusin","onFocus");Ft("focusout","onBlur");Ft(rd,"onTransitionEnd");An("onMouseEnter",["mouseout","mouseover"]);An("onMouseLeave",["mouseout","mouseover"]);An("onPointerEnter",["pointerout","pointerover"]);An("onPointerLeave",["pointerout","pointerover"]);cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));cn("onBeforeInput",["compositionend","keypress","textInput","paste"]);cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var is="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),vh=new Set("cancel close invalid load scroll toggle".split(" ").concat(is));function po(e,t,n){var s=e.type||"unknown-event";e.currentTarget=n,fp(s,t,void 0,e),e.currentTarget=null}function ad(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var s=e[n],r=s.event;s=s.listeners;e:{var l=void 0;if(t)for(var a=s.length-1;0<=a;a--){var o=s[a],c=o.instance,d=o.currentTarget;if(o=o.listener,c!==l&&r.isPropagationStopped())break e;po(r,o,d),l=c}else for(a=0;a<s.length;a++){if(o=s[a],c=o.instance,d=o.currentTarget,o=o.listener,c!==l&&r.isPropagationStopped())break e;po(r,o,d),l=c}}}if(Ei)throw e=sl,Ei=!1,sl=null,e}function Q(e,t){var n=t[hl];n===void 0&&(n=t[hl]=new Set);var s=e+"__bubble";n.has(s)||(od(t,e,2,!1),n.add(s))}function Tr(e,t,n){var s=0;t&&(s|=4),od(n,e,s,t)}var ei="_reactListening"+Math.random().toString(36).slice(2);function js(e){if(!e[ei]){e[ei]=!0,fc.forEach(function(n){n!=="selectionchange"&&(vh.has(n)||Tr(n,!1,e),Tr(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ei]||(t[ei]=!0,Tr("selectionchange",!1,t))}}function od(e,t,n,s){switch(qc(t)){case 1:var r=Mp;break;case 4:r=_p;break;default:r=Xl}n=r.bind(null,t,n,e),r=void 0,!nl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),s?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function Dr(e,t,n,s,r){var l=s;if(!(t&1)&&!(t&2)&&s!==null)e:for(;;){if(s===null)return;var a=s.tag;if(a===3||a===4){var o=s.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=s.return;a!==null;){var c=a.tag;if((c===3||c===4)&&(c=a.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Xt(o),a===null)return;if(c=a.tag,c===5||c===6){s=l=a;continue e}o=o.parentNode}}s=s.return}Mc(function(){var d=l,f=Yl(n),u=[];e:{var h=ld.get(e);if(h!==void 0){var x=Zl,y=e;switch(e){case"keypress":if(fi(n)===0)break e;case"keydown":case"keyup":x=Yp;break;case"focusin":y="focus",x=jr;break;case"focusout":y="blur",x=jr;break;case"beforeblur":case"afterblur":x=jr;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=Za;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=Op;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=Gp;break;case nd:case sd:case id:x=$p;break;case rd:x=Jp;break;case"scroll":x=Ap;break;case"wheel":x=eh;break;case"copy":case"cut":case"paste":x=Bp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=to}var b=(t&4)!==0,N=!b&&e==="scroll",m=b?h!==null?h+"Capture":null:h;b=[];for(var p=d,v;p!==null;){v=p;var w=v.stateNode;if(v.tag===5&&w!==null&&(v=w,m!==null&&(w=vs(p,m),w!=null&&b.push(Ns(p,w,v)))),N)break;p=p.return}0<b.length&&(h=new x(h,y,null,n,f),u.push({event:h,listeners:b}))}}if(!(t&7)){e:{if(h=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",h&&n!==el&&(y=n.relatedTarget||n.fromElement)&&(Xt(y)||y[vt]))break e;if((x||h)&&(h=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,x?(y=n.relatedTarget||n.toElement,x=d,y=y?Xt(y):null,y!==null&&(N=dn(y),y!==N||y.tag!==5&&y.tag!==6)&&(y=null)):(x=null,y=d),x!==y)){if(b=Za,w="onMouseLeave",m="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(b=to,w="onPointerLeave",m="onPointerEnter",p="pointer"),N=x==null?h:yn(x),v=y==null?h:yn(y),h=new b(w,p+"leave",x,n,f),h.target=N,h.relatedTarget=v,w=null,Xt(f)===d&&(b=new b(m,p+"enter",y,n,f),b.target=v,b.relatedTarget=N,w=b),N=w,x&&y)t:{for(b=x,m=y,p=0,v=b;v;v=un(v))p++;for(v=0,w=m;w;w=un(w))v++;for(;0<p-v;)b=un(b),p--;for(;0<v-p;)m=un(m),v--;for(;p--;){if(b===m||m!==null&&b===m.alternate)break t;b=un(b),m=un(m)}b=null}else b=null;x!==null&&ho(u,h,x,b,!1),y!==null&&N!==null&&ho(u,N,y,b,!0)}}e:{if(h=d?yn(d):window,x=h.nodeName&&h.nodeName.toLowerCase(),x==="select"||x==="input"&&h.type==="file")var k=ah;else if(io(h))if(Xc)k=uh;else{k=ch;var S=oh}else(x=h.nodeName)&&x.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(k=dh);if(k&&(k=k(e,d))){Gc(u,k,n,f);break e}S&&S(e,h,d),e==="focusout"&&(S=h._wrapperState)&&S.controlled&&h.type==="number"&&Qr(h,"number",h.value)}switch(S=d?yn(d):window,e){case"focusin":(io(S)||S.contentEditable==="true")&&(vn=S,al=d,cs=null);break;case"focusout":cs=al=vn=null;break;case"mousedown":ol=!0;break;case"contextmenu":case"mouseup":case"dragend":ol=!1,co(u,n,f);break;case"selectionchange":if(mh)break;case"keydown":case"keyup":co(u,n,f)}var T;if(ta)e:{switch(e){case"compositionstart":var g="onCompositionStart";break e;case"compositionend":g="onCompositionEnd";break e;case"compositionupdate":g="onCompositionUpdate";break e}g=void 0}else gn?Kc(e,n)&&(g="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(g="onCompositionStart");g&&(Yc&&n.locale!=="ko"&&(gn||g!=="onCompositionStart"?g==="onCompositionEnd"&&gn&&(T=Hc()):(Et=f,Jl="value"in Et?Et.value:Et.textContent,gn=!0)),S=_i(d,g),0<S.length&&(g=new eo(g,e,null,n,f),u.push({event:g,listeners:S}),T?g.data=T:(T=Qc(n),T!==null&&(g.data=T)))),(T=nh?sh(e,n):ih(e,n))&&(d=_i(d,"onBeforeInput"),0<d.length&&(f=new eo("onBeforeInput","beforeinput",null,n,f),u.push({event:f,listeners:d}),f.data=T))}ad(u,t)})}function Ns(e,t,n){return{instance:e,listener:t,currentTarget:n}}function _i(e,t){for(var n=t+"Capture",s=[];e!==null;){var r=e,l=r.stateNode;r.tag===5&&l!==null&&(r=l,l=vs(e,n),l!=null&&s.unshift(Ns(e,l,r)),l=vs(e,t),l!=null&&s.push(Ns(e,l,r))),e=e.return}return s}function un(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ho(e,t,n,s,r){for(var l=t._reactName,a=[];n!==null&&n!==s;){var o=n,c=o.alternate,d=o.stateNode;if(c!==null&&c===s)break;o.tag===5&&d!==null&&(o=d,r?(c=vs(n,l),c!=null&&a.unshift(Ns(n,c,o))):r||(c=vs(n,l),c!=null&&a.push(Ns(n,c,o)))),n=n.return}a.length!==0&&e.push({event:t,listeners:a})}var xh=/\r\n?/g,yh=/\u0000|\uFFFD/g;function mo(e){return(typeof e=="string"?e:""+e).replace(xh,`
`).replace(yh,"")}function ti(e,t,n){if(t=mo(t),mo(e)!==t&&n)throw Error(j(425))}function Ai(){}var cl=null,dl=null;function ul(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var pl=typeof setTimeout=="function"?setTimeout:void 0,wh=typeof clearTimeout=="function"?clearTimeout:void 0,fo=typeof Promise=="function"?Promise:void 0,bh=typeof queueMicrotask=="function"?queueMicrotask:typeof fo<"u"?function(e){return fo.resolve(null).then(e).catch(kh)}:pl;function kh(e){setTimeout(function(){throw e})}function Mr(e,t){var n=t,s=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(s===0){e.removeChild(r),ws(t);return}s--}else n!=="$"&&n!=="$?"&&n!=="$!"||s++;n=r}while(n);ws(t)}function _t(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function go(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Un=Math.random().toString(36).slice(2),ot="__reactFiber$"+Un,Ss="__reactProps$"+Un,vt="__reactContainer$"+Un,hl="__reactEvents$"+Un,jh="__reactListeners$"+Un,Nh="__reactHandles$"+Un;function Xt(e){var t=e[ot];if(t)return t;for(var n=e.parentNode;n;){if(t=n[vt]||n[ot]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=go(e);e!==null;){if(n=e[ot])return n;e=go(e)}return t}e=n,n=e.parentNode}return null}function Ls(e){return e=e[ot]||e[vt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function yn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(j(33))}function tr(e){return e[Ss]||null}var ml=[],wn=-1;function Wt(e){return{current:e}}function G(e){0>wn||(e.current=ml[wn],ml[wn]=null,wn--)}function K(e,t){wn++,ml[wn]=e.current,e.current=t}var $t={},ke=Wt($t),_e=Wt(!1),sn=$t;function Rn(e,t){var n=e.type.contextTypes;if(!n)return $t;var s=e.stateNode;if(s&&s.__reactInternalMemoizedUnmaskedChildContext===t)return s.__reactInternalMemoizedMaskedChildContext;var r={},l;for(l in n)r[l]=t[l];return s&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=r),r}function Ae(e){return e=e.childContextTypes,e!=null}function Ri(){G(_e),G(ke)}function vo(e,t,n){if(ke.current!==$t)throw Error(j(168));K(ke,t),K(_e,n)}function cd(e,t,n){var s=e.stateNode;if(t=t.childContextTypes,typeof s.getChildContext!="function")return n;s=s.getChildContext();for(var r in s)if(!(r in t))throw Error(j(108,op(e)||"Unknown",r));return ne({},n,s)}function Oi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||$t,sn=ke.current,K(ke,e),K(_e,_e.current),!0}function xo(e,t,n){var s=e.stateNode;if(!s)throw Error(j(169));n?(e=cd(e,t,sn),s.__reactInternalMemoizedMergedChildContext=e,G(_e),G(ke),K(ke,e)):G(_e),K(_e,n)}var pt=null,nr=!1,_r=!1;function dd(e){pt===null?pt=[e]:pt.push(e)}function Sh(e){nr=!0,dd(e)}function Ut(){if(!_r&&pt!==null){_r=!0;var e=0,t=H;try{var n=pt;for(H=1;e<n.length;e++){var s=n[e];do s=s(!0);while(s!==null)}pt=null,nr=!1}catch(r){throw pt!==null&&(pt=pt.slice(e+1)),Oc(Kl,Ut),r}finally{H=t,_r=!1}}return null}var bn=[],kn=0,zi=null,Li=0,Ue=[],Ve=0,rn=null,ht=1,mt="";function Qt(e,t){bn[kn++]=Li,bn[kn++]=zi,zi=e,Li=t}function ud(e,t,n){Ue[Ve++]=ht,Ue[Ve++]=mt,Ue[Ve++]=rn,rn=e;var s=ht;e=mt;var r=32-st(s)-1;s&=~(1<<r),n+=1;var l=32-st(t)+r;if(30<l){var a=r-r%5;l=(s&(1<<a)-1).toString(32),s>>=a,r-=a,ht=1<<32-st(t)+r|n<<r|s,mt=l+e}else ht=1<<l|n<<r|s,mt=e}function sa(e){e.return!==null&&(Qt(e,1),ud(e,1,0))}function ia(e){for(;e===zi;)zi=bn[--kn],bn[kn]=null,Li=bn[--kn],bn[kn]=null;for(;e===rn;)rn=Ue[--Ve],Ue[Ve]=null,mt=Ue[--Ve],Ue[Ve]=null,ht=Ue[--Ve],Ue[Ve]=null}var Le=null,ze=null,X=!1,nt=null;function pd(e,t){var n=qe(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function yo(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Le=e,ze=_t(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Le=e,ze=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=rn!==null?{id:ht,overflow:mt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=qe(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Le=e,ze=null,!0):!1;default:return!1}}function fl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function gl(e){if(X){var t=ze;if(t){var n=t;if(!yo(e,t)){if(fl(e))throw Error(j(418));t=_t(n.nextSibling);var s=Le;t&&yo(e,t)?pd(s,n):(e.flags=e.flags&-4097|2,X=!1,Le=e)}}else{if(fl(e))throw Error(j(418));e.flags=e.flags&-4097|2,X=!1,Le=e}}}function wo(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Le=e}function ni(e){if(e!==Le)return!1;if(!X)return wo(e),X=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ul(e.type,e.memoizedProps)),t&&(t=ze)){if(fl(e))throw hd(),Error(j(418));for(;t;)pd(e,t),t=_t(t.nextSibling)}if(wo(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ze=_t(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ze=null}}else ze=Le?_t(e.stateNode.nextSibling):null;return!0}function hd(){for(var e=ze;e;)e=_t(e.nextSibling)}function On(){ze=Le=null,X=!1}function ra(e){nt===null?nt=[e]:nt.push(e)}var Ch=bt.ReactCurrentBatchConfig;function Gn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(j(309));var s=n.stateNode}if(!s)throw Error(j(147,e));var r=s,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(a){var o=r.refs;a===null?delete o[l]:o[l]=a},t._stringRef=l,t)}if(typeof e!="string")throw Error(j(284));if(!n._owner)throw Error(j(290,e))}return e}function si(e,t){throw e=Object.prototype.toString.call(t),Error(j(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function bo(e){var t=e._init;return t(e._payload)}function md(e){function t(m,p){if(e){var v=m.deletions;v===null?(m.deletions=[p],m.flags|=16):v.push(p)}}function n(m,p){if(!e)return null;for(;p!==null;)t(m,p),p=p.sibling;return null}function s(m,p){for(m=new Map;p!==null;)p.key!==null?m.set(p.key,p):m.set(p.index,p),p=p.sibling;return m}function r(m,p){return m=zt(m,p),m.index=0,m.sibling=null,m}function l(m,p,v){return m.index=v,e?(v=m.alternate,v!==null?(v=v.index,v<p?(m.flags|=2,p):v):(m.flags|=2,p)):(m.flags|=1048576,p)}function a(m){return e&&m.alternate===null&&(m.flags|=2),m}function o(m,p,v,w){return p===null||p.tag!==6?(p=Ir(v,m.mode,w),p.return=m,p):(p=r(p,v),p.return=m,p)}function c(m,p,v,w){var k=v.type;return k===fn?f(m,p,v.props.children,w,v.key):p!==null&&(p.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===jt&&bo(k)===p.type)?(w=r(p,v.props),w.ref=Gn(m,p,v),w.return=m,w):(w=ki(v.type,v.key,v.props,null,m.mode,w),w.ref=Gn(m,p,v),w.return=m,w)}function d(m,p,v,w){return p===null||p.tag!==4||p.stateNode.containerInfo!==v.containerInfo||p.stateNode.implementation!==v.implementation?(p=Br(v,m.mode,w),p.return=m,p):(p=r(p,v.children||[]),p.return=m,p)}function f(m,p,v,w,k){return p===null||p.tag!==7?(p=tn(v,m.mode,w,k),p.return=m,p):(p=r(p,v),p.return=m,p)}function u(m,p,v){if(typeof p=="string"&&p!==""||typeof p=="number")return p=Ir(""+p,m.mode,v),p.return=m,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Hs:return v=ki(p.type,p.key,p.props,null,m.mode,v),v.ref=Gn(m,null,p),v.return=m,v;case mn:return p=Br(p,m.mode,v),p.return=m,p;case jt:var w=p._init;return u(m,w(p._payload),v)}if(ns(p)||qn(p))return p=tn(p,m.mode,v,null),p.return=m,p;si(m,p)}return null}function h(m,p,v,w){var k=p!==null?p.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return k!==null?null:o(m,p,""+v,w);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Hs:return v.key===k?c(m,p,v,w):null;case mn:return v.key===k?d(m,p,v,w):null;case jt:return k=v._init,h(m,p,k(v._payload),w)}if(ns(v)||qn(v))return k!==null?null:f(m,p,v,w,null);si(m,v)}return null}function x(m,p,v,w,k){if(typeof w=="string"&&w!==""||typeof w=="number")return m=m.get(v)||null,o(p,m,""+w,k);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case Hs:return m=m.get(w.key===null?v:w.key)||null,c(p,m,w,k);case mn:return m=m.get(w.key===null?v:w.key)||null,d(p,m,w,k);case jt:var S=w._init;return x(m,p,v,S(w._payload),k)}if(ns(w)||qn(w))return m=m.get(v)||null,f(p,m,w,k,null);si(p,w)}return null}function y(m,p,v,w){for(var k=null,S=null,T=p,g=p=0,E=null;T!==null&&g<v.length;g++){T.index>g?(E=T,T=null):E=T.sibling;var R=h(m,T,v[g],w);if(R===null){T===null&&(T=E);break}e&&T&&R.alternate===null&&t(m,T),p=l(R,p,g),S===null?k=R:S.sibling=R,S=R,T=E}if(g===v.length)return n(m,T),X&&Qt(m,g),k;if(T===null){for(;g<v.length;g++)T=u(m,v[g],w),T!==null&&(p=l(T,p,g),S===null?k=T:S.sibling=T,S=T);return X&&Qt(m,g),k}for(T=s(m,T);g<v.length;g++)E=x(T,m,g,v[g],w),E!==null&&(e&&E.alternate!==null&&T.delete(E.key===null?g:E.key),p=l(E,p,g),S===null?k=E:S.sibling=E,S=E);return e&&T.forEach(function(Y){return t(m,Y)}),X&&Qt(m,g),k}function b(m,p,v,w){var k=qn(v);if(typeof k!="function")throw Error(j(150));if(v=k.call(v),v==null)throw Error(j(151));for(var S=k=null,T=p,g=p=0,E=null,R=v.next();T!==null&&!R.done;g++,R=v.next()){T.index>g?(E=T,T=null):E=T.sibling;var Y=h(m,T,R.value,w);if(Y===null){T===null&&(T=E);break}e&&T&&Y.alternate===null&&t(m,T),p=l(Y,p,g),S===null?k=Y:S.sibling=Y,S=Y,T=E}if(R.done)return n(m,T),X&&Qt(m,g),k;if(T===null){for(;!R.done;g++,R=v.next())R=u(m,R.value,w),R!==null&&(p=l(R,p,g),S===null?k=R:S.sibling=R,S=R);return X&&Qt(m,g),k}for(T=s(m,T);!R.done;g++,R=v.next())R=x(T,m,g,R.value,w),R!==null&&(e&&R.alternate!==null&&T.delete(R.key===null?g:R.key),p=l(R,p,g),S===null?k=R:S.sibling=R,S=R);return e&&T.forEach(function(Vt){return t(m,Vt)}),X&&Qt(m,g),k}function N(m,p,v,w){if(typeof v=="object"&&v!==null&&v.type===fn&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Hs:e:{for(var k=v.key,S=p;S!==null;){if(S.key===k){if(k=v.type,k===fn){if(S.tag===7){n(m,S.sibling),p=r(S,v.props.children),p.return=m,m=p;break e}}else if(S.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===jt&&bo(k)===S.type){n(m,S.sibling),p=r(S,v.props),p.ref=Gn(m,S,v),p.return=m,m=p;break e}n(m,S);break}else t(m,S);S=S.sibling}v.type===fn?(p=tn(v.props.children,m.mode,w,v.key),p.return=m,m=p):(w=ki(v.type,v.key,v.props,null,m.mode,w),w.ref=Gn(m,p,v),w.return=m,m=w)}return a(m);case mn:e:{for(S=v.key;p!==null;){if(p.key===S)if(p.tag===4&&p.stateNode.containerInfo===v.containerInfo&&p.stateNode.implementation===v.implementation){n(m,p.sibling),p=r(p,v.children||[]),p.return=m,m=p;break e}else{n(m,p);break}else t(m,p);p=p.sibling}p=Br(v,m.mode,w),p.return=m,m=p}return a(m);case jt:return S=v._init,N(m,p,S(v._payload),w)}if(ns(v))return y(m,p,v,w);if(qn(v))return b(m,p,v,w);si(m,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,p!==null&&p.tag===6?(n(m,p.sibling),p=r(p,v),p.return=m,m=p):(n(m,p),p=Ir(v,m.mode,w),p.return=m,m=p),a(m)):n(m,p)}return N}var zn=md(!0),fd=md(!1),$i=Wt(null),Ii=null,jn=null,la=null;function aa(){la=jn=Ii=null}function oa(e){var t=$i.current;G($i),e._currentValue=t}function vl(e,t,n){for(;e!==null;){var s=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,s!==null&&(s.childLanes|=t)):s!==null&&(s.childLanes&t)!==t&&(s.childLanes|=t),e===n)break;e=e.return}}function Dn(e,t){Ii=e,la=jn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Me=!0),e.firstContext=null)}function Ke(e){var t=e._currentValue;if(la!==e)if(e={context:e,memoizedValue:t,next:null},jn===null){if(Ii===null)throw Error(j(308));jn=e,Ii.dependencies={lanes:0,firstContext:e}}else jn=jn.next=e;return t}var Jt=null;function ca(e){Jt===null?Jt=[e]:Jt.push(e)}function gd(e,t,n,s){var r=t.interleaved;return r===null?(n.next=n,ca(t)):(n.next=r.next,r.next=n),t.interleaved=n,xt(e,s)}function xt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Nt=!1;function da(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function vd(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function ft(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function At(e,t,n){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,W&2){var r=s.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),s.pending=t,xt(e,n)}return r=s.interleaved,r===null?(t.next=t,ca(s)):(t.next=r.next,r.next=t),s.interleaved=t,xt(e,n)}function gi(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,Ql(e,n)}}function ko(e,t){var n=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,n===s)){var r=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?r=l=a:l=l.next=a,n=n.next}while(n!==null);l===null?r=l=t:l=l.next=t}else r=l=t;n={baseState:s.baseState,firstBaseUpdate:r,lastBaseUpdate:l,shared:s.shared,effects:s.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Bi(e,t,n,s){var r=e.updateQueue;Nt=!1;var l=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var c=o,d=c.next;c.next=null,a===null?l=d:a.next=d,a=c;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==a&&(o===null?f.firstBaseUpdate=d:o.next=d,f.lastBaseUpdate=c))}if(l!==null){var u=r.baseState;a=0,f=d=c=null,o=l;do{var h=o.lane,x=o.eventTime;if((s&h)===h){f!==null&&(f=f.next={eventTime:x,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var y=e,b=o;switch(h=t,x=n,b.tag){case 1:if(y=b.payload,typeof y=="function"){u=y.call(x,u,h);break e}u=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=b.payload,h=typeof y=="function"?y.call(x,u,h):y,h==null)break e;u=ne({},u,h);break e;case 2:Nt=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,h=r.effects,h===null?r.effects=[o]:h.push(o))}else x={eventTime:x,lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(d=f=x,c=u):f=f.next=x,a|=h;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;h=o,o=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(f===null&&(c=u),r.baseState=c,r.firstBaseUpdate=d,r.lastBaseUpdate=f,t=r.shared.interleaved,t!==null){r=t;do a|=r.lane,r=r.next;while(r!==t)}else l===null&&(r.shared.lanes=0);an|=a,e.lanes=a,e.memoizedState=u}}function jo(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var s=e[t],r=s.callback;if(r!==null){if(s.callback=null,s=n,typeof r!="function")throw Error(j(191,r));r.call(s)}}}var $s={},dt=Wt($s),Cs=Wt($s),Es=Wt($s);function Zt(e){if(e===$s)throw Error(j(174));return e}function ua(e,t){switch(K(Es,t),K(Cs,e),K(dt,$s),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Xr(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Xr(t,e)}G(dt),K(dt,t)}function Ln(){G(dt),G(Cs),G(Es)}function xd(e){Zt(Es.current);var t=Zt(dt.current),n=Xr(t,e.type);t!==n&&(K(Cs,e),K(dt,n))}function pa(e){Cs.current===e&&(G(dt),G(Cs))}var ee=Wt(0);function Fi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ar=[];function ha(){for(var e=0;e<Ar.length;e++)Ar[e]._workInProgressVersionPrimary=null;Ar.length=0}var vi=bt.ReactCurrentDispatcher,Rr=bt.ReactCurrentBatchConfig,ln=0,te=null,ae=null,pe=null,Wi=!1,ds=!1,Ps=0,Eh=0;function xe(){throw Error(j(321))}function ma(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!rt(e[n],t[n]))return!1;return!0}function fa(e,t,n,s,r,l){if(ln=l,te=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,vi.current=e===null||e.memoizedState===null?Mh:_h,e=n(s,r),ds){l=0;do{if(ds=!1,Ps=0,25<=l)throw Error(j(301));l+=1,pe=ae=null,t.updateQueue=null,vi.current=Ah,e=n(s,r)}while(ds)}if(vi.current=Ui,t=ae!==null&&ae.next!==null,ln=0,pe=ae=te=null,Wi=!1,t)throw Error(j(300));return e}function ga(){var e=Ps!==0;return Ps=0,e}function at(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pe===null?te.memoizedState=pe=e:pe=pe.next=e,pe}function Qe(){if(ae===null){var e=te.alternate;e=e!==null?e.memoizedState:null}else e=ae.next;var t=pe===null?te.memoizedState:pe.next;if(t!==null)pe=t,ae=e;else{if(e===null)throw Error(j(310));ae=e,e={memoizedState:ae.memoizedState,baseState:ae.baseState,baseQueue:ae.baseQueue,queue:ae.queue,next:null},pe===null?te.memoizedState=pe=e:pe=pe.next=e}return pe}function Ts(e,t){return typeof t=="function"?t(e):t}function Or(e){var t=Qe(),n=t.queue;if(n===null)throw Error(j(311));n.lastRenderedReducer=e;var s=ae,r=s.baseQueue,l=n.pending;if(l!==null){if(r!==null){var a=r.next;r.next=l.next,l.next=a}s.baseQueue=r=l,n.pending=null}if(r!==null){l=r.next,s=s.baseState;var o=a=null,c=null,d=l;do{var f=d.lane;if((ln&f)===f)c!==null&&(c=c.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),s=d.hasEagerState?d.eagerState:e(s,d.action);else{var u={lane:f,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};c===null?(o=c=u,a=s):c=c.next=u,te.lanes|=f,an|=f}d=d.next}while(d!==null&&d!==l);c===null?a=s:c.next=o,rt(s,t.memoizedState)||(Me=!0),t.memoizedState=s,t.baseState=a,t.baseQueue=c,n.lastRenderedState=s}if(e=n.interleaved,e!==null){r=e;do l=r.lane,te.lanes|=l,an|=l,r=r.next;while(r!==e)}else r===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function zr(e){var t=Qe(),n=t.queue;if(n===null)throw Error(j(311));n.lastRenderedReducer=e;var s=n.dispatch,r=n.pending,l=t.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do l=e(l,a.action),a=a.next;while(a!==r);rt(l,t.memoizedState)||(Me=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,s]}function yd(){}function wd(e,t){var n=te,s=Qe(),r=t(),l=!rt(s.memoizedState,r);if(l&&(s.memoizedState=r,Me=!0),s=s.queue,va(jd.bind(null,n,s,e),[e]),s.getSnapshot!==t||l||pe!==null&&pe.memoizedState.tag&1){if(n.flags|=2048,Ds(9,kd.bind(null,n,s,r,t),void 0,null),me===null)throw Error(j(349));ln&30||bd(n,t,r)}return r}function bd(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=te.updateQueue,t===null?(t={lastEffect:null,stores:null},te.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function kd(e,t,n,s){t.value=n,t.getSnapshot=s,Nd(t)&&Sd(e)}function jd(e,t,n){return n(function(){Nd(t)&&Sd(e)})}function Nd(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!rt(e,n)}catch{return!0}}function Sd(e){var t=xt(e,1);t!==null&&it(t,e,1,-1)}function No(e){var t=at();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ts,lastRenderedState:e},t.queue=e,e=e.dispatch=Dh.bind(null,te,e),[t.memoizedState,e]}function Ds(e,t,n,s){return e={tag:e,create:t,destroy:n,deps:s,next:null},t=te.updateQueue,t===null?(t={lastEffect:null,stores:null},te.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(s=n.next,n.next=e,e.next=s,t.lastEffect=e)),e}function Cd(){return Qe().memoizedState}function xi(e,t,n,s){var r=at();te.flags|=e,r.memoizedState=Ds(1|t,n,void 0,s===void 0?null:s)}function sr(e,t,n,s){var r=Qe();s=s===void 0?null:s;var l=void 0;if(ae!==null){var a=ae.memoizedState;if(l=a.destroy,s!==null&&ma(s,a.deps)){r.memoizedState=Ds(t,n,l,s);return}}te.flags|=e,r.memoizedState=Ds(1|t,n,l,s)}function So(e,t){return xi(8390656,8,e,t)}function va(e,t){return sr(2048,8,e,t)}function Ed(e,t){return sr(4,2,e,t)}function Pd(e,t){return sr(4,4,e,t)}function Td(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Dd(e,t,n){return n=n!=null?n.concat([e]):null,sr(4,4,Td.bind(null,t,e),n)}function xa(){}function Md(e,t){var n=Qe();t=t===void 0?null:t;var s=n.memoizedState;return s!==null&&t!==null&&ma(t,s[1])?s[0]:(n.memoizedState=[e,t],e)}function _d(e,t){var n=Qe();t=t===void 0?null:t;var s=n.memoizedState;return s!==null&&t!==null&&ma(t,s[1])?s[0]:(e=e(),n.memoizedState=[e,t],e)}function Ad(e,t,n){return ln&21?(rt(n,t)||(n=$c(),te.lanes|=n,an|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Me=!0),e.memoizedState=n)}function Ph(e,t){var n=H;H=n!==0&&4>n?n:4,e(!0);var s=Rr.transition;Rr.transition={};try{e(!1),t()}finally{H=n,Rr.transition=s}}function Rd(){return Qe().memoizedState}function Th(e,t,n){var s=Ot(e);if(n={lane:s,action:n,hasEagerState:!1,eagerState:null,next:null},Od(e))zd(t,n);else if(n=gd(e,t,n,s),n!==null){var r=Se();it(n,e,s,r),Ld(n,t,s)}}function Dh(e,t,n){var s=Ot(e),r={lane:s,action:n,hasEagerState:!1,eagerState:null,next:null};if(Od(e))zd(t,r);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var a=t.lastRenderedState,o=l(a,n);if(r.hasEagerState=!0,r.eagerState=o,rt(o,a)){var c=t.interleaved;c===null?(r.next=r,ca(t)):(r.next=c.next,c.next=r),t.interleaved=r;return}}catch{}finally{}n=gd(e,t,r,s),n!==null&&(r=Se(),it(n,e,s,r),Ld(n,t,s))}}function Od(e){var t=e.alternate;return e===te||t!==null&&t===te}function zd(e,t){ds=Wi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ld(e,t,n){if(n&4194240){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,Ql(e,n)}}var Ui={readContext:Ke,useCallback:xe,useContext:xe,useEffect:xe,useImperativeHandle:xe,useInsertionEffect:xe,useLayoutEffect:xe,useMemo:xe,useReducer:xe,useRef:xe,useState:xe,useDebugValue:xe,useDeferredValue:xe,useTransition:xe,useMutableSource:xe,useSyncExternalStore:xe,useId:xe,unstable_isNewReconciler:!1},Mh={readContext:Ke,useCallback:function(e,t){return at().memoizedState=[e,t===void 0?null:t],e},useContext:Ke,useEffect:So,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,xi(4194308,4,Td.bind(null,t,e),n)},useLayoutEffect:function(e,t){return xi(4194308,4,e,t)},useInsertionEffect:function(e,t){return xi(4,2,e,t)},useMemo:function(e,t){var n=at();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var s=at();return t=n!==void 0?n(t):t,s.memoizedState=s.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},s.queue=e,e=e.dispatch=Th.bind(null,te,e),[s.memoizedState,e]},useRef:function(e){var t=at();return e={current:e},t.memoizedState=e},useState:No,useDebugValue:xa,useDeferredValue:function(e){return at().memoizedState=e},useTransition:function(){var e=No(!1),t=e[0];return e=Ph.bind(null,e[1]),at().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var s=te,r=at();if(X){if(n===void 0)throw Error(j(407));n=n()}else{if(n=t(),me===null)throw Error(j(349));ln&30||bd(s,t,n)}r.memoizedState=n;var l={value:n,getSnapshot:t};return r.queue=l,So(jd.bind(null,s,l,e),[e]),s.flags|=2048,Ds(9,kd.bind(null,s,l,n,t),void 0,null),n},useId:function(){var e=at(),t=me.identifierPrefix;if(X){var n=mt,s=ht;n=(s&~(1<<32-st(s)-1)).toString(32)+n,t=":"+t+"R"+n,n=Ps++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Eh++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},_h={readContext:Ke,useCallback:Md,useContext:Ke,useEffect:va,useImperativeHandle:Dd,useInsertionEffect:Ed,useLayoutEffect:Pd,useMemo:_d,useReducer:Or,useRef:Cd,useState:function(){return Or(Ts)},useDebugValue:xa,useDeferredValue:function(e){var t=Qe();return Ad(t,ae.memoizedState,e)},useTransition:function(){var e=Or(Ts)[0],t=Qe().memoizedState;return[e,t]},useMutableSource:yd,useSyncExternalStore:wd,useId:Rd,unstable_isNewReconciler:!1},Ah={readContext:Ke,useCallback:Md,useContext:Ke,useEffect:va,useImperativeHandle:Dd,useInsertionEffect:Ed,useLayoutEffect:Pd,useMemo:_d,useReducer:zr,useRef:Cd,useState:function(){return zr(Ts)},useDebugValue:xa,useDeferredValue:function(e){var t=Qe();return ae===null?t.memoizedState=e:Ad(t,ae.memoizedState,e)},useTransition:function(){var e=zr(Ts)[0],t=Qe().memoizedState;return[e,t]},useMutableSource:yd,useSyncExternalStore:wd,useId:Rd,unstable_isNewReconciler:!1};function Ze(e,t){if(e&&e.defaultProps){t=ne({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function xl(e,t,n,s){t=e.memoizedState,n=n(s,t),n=n==null?t:ne({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ir={isMounted:function(e){return(e=e._reactInternals)?dn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var s=Se(),r=Ot(e),l=ft(s,r);l.payload=t,n!=null&&(l.callback=n),t=At(e,l,r),t!==null&&(it(t,e,r,s),gi(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var s=Se(),r=Ot(e),l=ft(s,r);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=At(e,l,r),t!==null&&(it(t,e,r,s),gi(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Se(),s=Ot(e),r=ft(n,s);r.tag=2,t!=null&&(r.callback=t),t=At(e,r,s),t!==null&&(it(t,e,s,n),gi(t,e,s))}};function Co(e,t,n,s,r,l,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,l,a):t.prototype&&t.prototype.isPureReactComponent?!ks(n,s)||!ks(r,l):!0}function $d(e,t,n){var s=!1,r=$t,l=t.contextType;return typeof l=="object"&&l!==null?l=Ke(l):(r=Ae(t)?sn:ke.current,s=t.contextTypes,l=(s=s!=null)?Rn(e,r):$t),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ir,e.stateNode=t,t._reactInternals=e,s&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=l),t}function Eo(e,t,n,s){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,s),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,s),t.state!==e&&ir.enqueueReplaceState(t,t.state,null)}function yl(e,t,n,s){var r=e.stateNode;r.props=n,r.state=e.memoizedState,r.refs={},da(e);var l=t.contextType;typeof l=="object"&&l!==null?r.context=Ke(l):(l=Ae(t)?sn:ke.current,r.context=Rn(e,l)),r.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(xl(e,t,l,n),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(t=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),t!==r.state&&ir.enqueueReplaceState(r,r.state,null),Bi(e,n,r,s),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function $n(e,t){try{var n="",s=t;do n+=ap(s),s=s.return;while(s);var r=n}catch(l){r=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:r,digest:null}}function Lr(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function wl(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Rh=typeof WeakMap=="function"?WeakMap:Map;function Id(e,t,n){n=ft(-1,n),n.tag=3,n.payload={element:null};var s=t.value;return n.callback=function(){qi||(qi=!0,Dl=s),wl(e,t)},n}function Bd(e,t,n){n=ft(-1,n),n.tag=3;var s=e.type.getDerivedStateFromError;if(typeof s=="function"){var r=t.value;n.payload=function(){return s(r)},n.callback=function(){wl(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){wl(e,t),typeof s!="function"&&(Rt===null?Rt=new Set([this]):Rt.add(this));var a=t.stack;this.componentDidCatch(t.value,{componentStack:a!==null?a:""})}),n}function Po(e,t,n){var s=e.pingCache;if(s===null){s=e.pingCache=new Rh;var r=new Set;s.set(t,r)}else r=s.get(t),r===void 0&&(r=new Set,s.set(t,r));r.has(n)||(r.add(n),e=Kh.bind(null,e,t,n),t.then(e,e))}function To(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Do(e,t,n,s,r){return e.mode&1?(e.flags|=65536,e.lanes=r,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=ft(-1,1),t.tag=2,At(n,t,1))),n.lanes|=1),e)}var Oh=bt.ReactCurrentOwner,Me=!1;function Ne(e,t,n,s){t.child=e===null?fd(t,null,n,s):zn(t,e.child,n,s)}function Mo(e,t,n,s,r){n=n.render;var l=t.ref;return Dn(t,r),s=fa(e,t,n,s,l,r),n=ga(),e!==null&&!Me?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,yt(e,t,r)):(X&&n&&sa(t),t.flags|=1,Ne(e,t,s,r),t.child)}function _o(e,t,n,s,r){if(e===null){var l=n.type;return typeof l=="function"&&!Ca(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,Fd(e,t,l,s,r)):(e=ki(n.type,null,s,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!(e.lanes&r)){var a=l.memoizedProps;if(n=n.compare,n=n!==null?n:ks,n(a,s)&&e.ref===t.ref)return yt(e,t,r)}return t.flags|=1,e=zt(l,s),e.ref=t.ref,e.return=t,t.child=e}function Fd(e,t,n,s,r){if(e!==null){var l=e.memoizedProps;if(ks(l,s)&&e.ref===t.ref)if(Me=!1,t.pendingProps=s=l,(e.lanes&r)!==0)e.flags&131072&&(Me=!0);else return t.lanes=e.lanes,yt(e,t,r)}return bl(e,t,n,s,r)}function Wd(e,t,n){var s=t.pendingProps,r=s.children,l=e!==null?e.memoizedState:null;if(s.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},K(Sn,Oe),Oe|=n;else{if(!(n&1073741824))return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,K(Sn,Oe),Oe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},s=l!==null?l.baseLanes:n,K(Sn,Oe),Oe|=s}else l!==null?(s=l.baseLanes|n,t.memoizedState=null):s=n,K(Sn,Oe),Oe|=s;return Ne(e,t,r,n),t.child}function Ud(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function bl(e,t,n,s,r){var l=Ae(n)?sn:ke.current;return l=Rn(t,l),Dn(t,r),n=fa(e,t,n,s,l,r),s=ga(),e!==null&&!Me?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,yt(e,t,r)):(X&&s&&sa(t),t.flags|=1,Ne(e,t,n,r),t.child)}function Ao(e,t,n,s,r){if(Ae(n)){var l=!0;Oi(t)}else l=!1;if(Dn(t,r),t.stateNode===null)yi(e,t),$d(t,n,s),yl(t,n,s,r),s=!0;else if(e===null){var a=t.stateNode,o=t.memoizedProps;a.props=o;var c=a.context,d=n.contextType;typeof d=="object"&&d!==null?d=Ke(d):(d=Ae(n)?sn:ke.current,d=Rn(t,d));var f=n.getDerivedStateFromProps,u=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function";u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==s||c!==d)&&Eo(t,a,s,d),Nt=!1;var h=t.memoizedState;a.state=h,Bi(t,s,a,r),c=t.memoizedState,o!==s||h!==c||_e.current||Nt?(typeof f=="function"&&(xl(t,n,f,s),c=t.memoizedState),(o=Nt||Co(t,n,o,s,h,c,d))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=s,t.memoizedState=c),a.props=s,a.state=c,a.context=d,s=o):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),s=!1)}else{a=t.stateNode,vd(e,t),o=t.memoizedProps,d=t.type===t.elementType?o:Ze(t.type,o),a.props=d,u=t.pendingProps,h=a.context,c=n.contextType,typeof c=="object"&&c!==null?c=Ke(c):(c=Ae(n)?sn:ke.current,c=Rn(t,c));var x=n.getDerivedStateFromProps;(f=typeof x=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==u||h!==c)&&Eo(t,a,s,c),Nt=!1,h=t.memoizedState,a.state=h,Bi(t,s,a,r);var y=t.memoizedState;o!==u||h!==y||_e.current||Nt?(typeof x=="function"&&(xl(t,n,x,s),y=t.memoizedState),(d=Nt||Co(t,n,d,s,h,y,c)||!1)?(f||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(s,y,c),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(s,y,c)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=s,t.memoizedState=y),a.props=s,a.state=y,a.context=c,s=d):(typeof a.componentDidUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),s=!1)}return kl(e,t,n,s,l,r)}function kl(e,t,n,s,r,l){Ud(e,t);var a=(t.flags&128)!==0;if(!s&&!a)return r&&xo(t,n,!1),yt(e,t,l);s=t.stateNode,Oh.current=t;var o=a&&typeof n.getDerivedStateFromError!="function"?null:s.render();return t.flags|=1,e!==null&&a?(t.child=zn(t,e.child,null,l),t.child=zn(t,null,o,l)):Ne(e,t,o,l),t.memoizedState=s.state,r&&xo(t,n,!0),t.child}function Vd(e){var t=e.stateNode;t.pendingContext?vo(e,t.pendingContext,t.pendingContext!==t.context):t.context&&vo(e,t.context,!1),ua(e,t.containerInfo)}function Ro(e,t,n,s,r){return On(),ra(r),t.flags|=256,Ne(e,t,n,s),t.child}var jl={dehydrated:null,treeContext:null,retryLane:0};function Nl(e){return{baseLanes:e,cachePool:null,transitions:null}}function qd(e,t,n){var s=t.pendingProps,r=ee.current,l=!1,a=(t.flags&128)!==0,o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:(r&2)!==0),o?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),K(ee,r&1),e===null)return gl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(a=s.children,e=s.fallback,l?(s=t.mode,l=t.child,a={mode:"hidden",children:a},!(s&1)&&l!==null?(l.childLanes=0,l.pendingProps=a):l=ar(a,s,0,null),e=tn(e,s,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=Nl(n),t.memoizedState=jl,e):ya(t,a));if(r=e.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return zh(e,t,a,s,o,r,n);if(l){l=s.fallback,a=t.mode,r=e.child,o=r.sibling;var c={mode:"hidden",children:s.children};return!(a&1)&&t.child!==r?(s=t.child,s.childLanes=0,s.pendingProps=c,t.deletions=null):(s=zt(r,c),s.subtreeFlags=r.subtreeFlags&14680064),o!==null?l=zt(o,l):(l=tn(l,a,n,null),l.flags|=2),l.return=t,s.return=t,s.sibling=l,t.child=s,s=l,l=t.child,a=e.child.memoizedState,a=a===null?Nl(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},l.memoizedState=a,l.childLanes=e.childLanes&~n,t.memoizedState=jl,s}return l=e.child,e=l.sibling,s=zt(l,{mode:"visible",children:s.children}),!(t.mode&1)&&(s.lanes=n),s.return=t,s.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=s,t.memoizedState=null,s}function ya(e,t){return t=ar({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function ii(e,t,n,s){return s!==null&&ra(s),zn(t,e.child,null,n),e=ya(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function zh(e,t,n,s,r,l,a){if(n)return t.flags&256?(t.flags&=-257,s=Lr(Error(j(422))),ii(e,t,a,s)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=s.fallback,r=t.mode,s=ar({mode:"visible",children:s.children},r,0,null),l=tn(l,r,a,null),l.flags|=2,s.return=t,l.return=t,s.sibling=l,t.child=s,t.mode&1&&zn(t,e.child,null,a),t.child.memoizedState=Nl(a),t.memoizedState=jl,l);if(!(t.mode&1))return ii(e,t,a,null);if(r.data==="$!"){if(s=r.nextSibling&&r.nextSibling.dataset,s)var o=s.dgst;return s=o,l=Error(j(419)),s=Lr(l,s,void 0),ii(e,t,a,s)}if(o=(a&e.childLanes)!==0,Me||o){if(s=me,s!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(s.suspendedLanes|a)?0:r,r!==0&&r!==l.retryLane&&(l.retryLane=r,xt(e,r),it(s,e,r,-1))}return Sa(),s=Lr(Error(j(421))),ii(e,t,a,s)}return r.data==="$?"?(t.flags|=128,t.child=e.child,t=Qh.bind(null,e),r._reactRetry=t,null):(e=l.treeContext,ze=_t(r.nextSibling),Le=t,X=!0,nt=null,e!==null&&(Ue[Ve++]=ht,Ue[Ve++]=mt,Ue[Ve++]=rn,ht=e.id,mt=e.overflow,rn=t),t=ya(t,s.children),t.flags|=4096,t)}function Oo(e,t,n){e.lanes|=t;var s=e.alternate;s!==null&&(s.lanes|=t),vl(e.return,t,n)}function $r(e,t,n,s,r){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:s,tail:n,tailMode:r}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=s,l.tail=n,l.tailMode=r)}function Hd(e,t,n){var s=t.pendingProps,r=s.revealOrder,l=s.tail;if(Ne(e,t,s.children,n),s=ee.current,s&2)s=s&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Oo(e,n,t);else if(e.tag===19)Oo(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}s&=1}if(K(ee,s),!(t.mode&1))t.memoizedState=null;else switch(r){case"forwards":for(n=t.child,r=null;n!==null;)e=n.alternate,e!==null&&Fi(e)===null&&(r=n),n=n.sibling;n=r,n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),$r(t,!1,r,n,l);break;case"backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Fi(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}$r(t,!0,n,null,l);break;case"together":$r(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function yi(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function yt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),an|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(j(153));if(t.child!==null){for(e=t.child,n=zt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=zt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Lh(e,t,n){switch(t.tag){case 3:Vd(t),On();break;case 5:xd(t);break;case 1:Ae(t.type)&&Oi(t);break;case 4:ua(t,t.stateNode.containerInfo);break;case 10:var s=t.type._context,r=t.memoizedProps.value;K($i,s._currentValue),s._currentValue=r;break;case 13:if(s=t.memoizedState,s!==null)return s.dehydrated!==null?(K(ee,ee.current&1),t.flags|=128,null):n&t.child.childLanes?qd(e,t,n):(K(ee,ee.current&1),e=yt(e,t,n),e!==null?e.sibling:null);K(ee,ee.current&1);break;case 19:if(s=(n&t.childLanes)!==0,e.flags&128){if(s)return Hd(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),K(ee,ee.current),s)break;return null;case 22:case 23:return t.lanes=0,Wd(e,t,n)}return yt(e,t,n)}var Yd,Sl,Kd,Qd;Yd=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Sl=function(){};Kd=function(e,t,n,s){var r=e.memoizedProps;if(r!==s){e=t.stateNode,Zt(dt.current);var l=null;switch(n){case"input":r=Yr(e,r),s=Yr(e,s),l=[];break;case"select":r=ne({},r,{value:void 0}),s=ne({},s,{value:void 0}),l=[];break;case"textarea":r=Gr(e,r),s=Gr(e,s),l=[];break;default:typeof r.onClick!="function"&&typeof s.onClick=="function"&&(e.onclick=Ai)}Jr(n,s);var a;n=null;for(d in r)if(!s.hasOwnProperty(d)&&r.hasOwnProperty(d)&&r[d]!=null)if(d==="style"){var o=r[d];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(fs.hasOwnProperty(d)?l||(l=[]):(l=l||[]).push(d,null));for(d in s){var c=s[d];if(o=r!=null?r[d]:void 0,s.hasOwnProperty(d)&&c!==o&&(c!=null||o!=null))if(d==="style")if(o){for(a in o)!o.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in c)c.hasOwnProperty(a)&&o[a]!==c[a]&&(n||(n={}),n[a]=c[a])}else n||(l||(l=[]),l.push(d,n)),n=c;else d==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,o=o?o.__html:void 0,c!=null&&o!==c&&(l=l||[]).push(d,c)):d==="children"?typeof c!="string"&&typeof c!="number"||(l=l||[]).push(d,""+c):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(fs.hasOwnProperty(d)?(c!=null&&d==="onScroll"&&Q("scroll",e),l||o===c||(l=[])):(l=l||[]).push(d,c))}n&&(l=l||[]).push("style",n);var d=l;(t.updateQueue=d)&&(t.flags|=4)}};Qd=function(e,t,n,s){n!==s&&(t.flags|=4)};function Xn(e,t){if(!X)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function ye(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,s=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,s|=r.subtreeFlags&14680064,s|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,s|=r.subtreeFlags,s|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=s,e.childLanes=n,t}function $h(e,t,n){var s=t.pendingProps;switch(ia(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ye(t),null;case 1:return Ae(t.type)&&Ri(),ye(t),null;case 3:return s=t.stateNode,Ln(),G(_e),G(ke),ha(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&(ni(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,nt!==null&&(Al(nt),nt=null))),Sl(e,t),ye(t),null;case 5:pa(t);var r=Zt(Es.current);if(n=t.type,e!==null&&t.stateNode!=null)Kd(e,t,n,s,r),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!s){if(t.stateNode===null)throw Error(j(166));return ye(t),null}if(e=Zt(dt.current),ni(t)){s=t.stateNode,n=t.type;var l=t.memoizedProps;switch(s[ot]=t,s[Ss]=l,e=(t.mode&1)!==0,n){case"dialog":Q("cancel",s),Q("close",s);break;case"iframe":case"object":case"embed":Q("load",s);break;case"video":case"audio":for(r=0;r<is.length;r++)Q(is[r],s);break;case"source":Q("error",s);break;case"img":case"image":case"link":Q("error",s),Q("load",s);break;case"details":Q("toggle",s);break;case"input":Ua(s,l),Q("invalid",s);break;case"select":s._wrapperState={wasMultiple:!!l.multiple},Q("invalid",s);break;case"textarea":qa(s,l),Q("invalid",s)}Jr(n,l),r=null;for(var a in l)if(l.hasOwnProperty(a)){var o=l[a];a==="children"?typeof o=="string"?s.textContent!==o&&(l.suppressHydrationWarning!==!0&&ti(s.textContent,o,e),r=["children",o]):typeof o=="number"&&s.textContent!==""+o&&(l.suppressHydrationWarning!==!0&&ti(s.textContent,o,e),r=["children",""+o]):fs.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Q("scroll",s)}switch(n){case"input":Ys(s),Va(s,l,!0);break;case"textarea":Ys(s),Ha(s);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(s.onclick=Ai)}s=r,t.updateQueue=s,s!==null&&(t.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=jc(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=a.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof s.is=="string"?e=a.createElement(n,{is:s.is}):(e=a.createElement(n),n==="select"&&(a=e,s.multiple?a.multiple=!0:s.size&&(a.size=s.size))):e=a.createElementNS(e,n),e[ot]=t,e[Ss]=s,Yd(e,t,!1,!1),t.stateNode=e;e:{switch(a=Zr(n,s),n){case"dialog":Q("cancel",e),Q("close",e),r=s;break;case"iframe":case"object":case"embed":Q("load",e),r=s;break;case"video":case"audio":for(r=0;r<is.length;r++)Q(is[r],e);r=s;break;case"source":Q("error",e),r=s;break;case"img":case"image":case"link":Q("error",e),Q("load",e),r=s;break;case"details":Q("toggle",e),r=s;break;case"input":Ua(e,s),r=Yr(e,s),Q("invalid",e);break;case"option":r=s;break;case"select":e._wrapperState={wasMultiple:!!s.multiple},r=ne({},s,{value:void 0}),Q("invalid",e);break;case"textarea":qa(e,s),r=Gr(e,s),Q("invalid",e);break;default:r=s}Jr(n,r),o=r;for(l in o)if(o.hasOwnProperty(l)){var c=o[l];l==="style"?Cc(e,c):l==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&Nc(e,c)):l==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&gs(e,c):typeof c=="number"&&gs(e,""+c):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(fs.hasOwnProperty(l)?c!=null&&l==="onScroll"&&Q("scroll",e):c!=null&&Ul(e,l,c,a))}switch(n){case"input":Ys(e),Va(e,s,!1);break;case"textarea":Ys(e),Ha(e);break;case"option":s.value!=null&&e.setAttribute("value",""+Lt(s.value));break;case"select":e.multiple=!!s.multiple,l=s.value,l!=null?Cn(e,!!s.multiple,l,!1):s.defaultValue!=null&&Cn(e,!!s.multiple,s.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=Ai)}switch(n){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}}s&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ye(t),null;case 6:if(e&&t.stateNode!=null)Qd(e,t,e.memoizedProps,s);else{if(typeof s!="string"&&t.stateNode===null)throw Error(j(166));if(n=Zt(Es.current),Zt(dt.current),ni(t)){if(s=t.stateNode,n=t.memoizedProps,s[ot]=t,(l=s.nodeValue!==n)&&(e=Le,e!==null))switch(e.tag){case 3:ti(s.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ti(s.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else s=(n.nodeType===9?n:n.ownerDocument).createTextNode(s),s[ot]=t,t.stateNode=s}return ye(t),null;case 13:if(G(ee),s=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(X&&ze!==null&&t.mode&1&&!(t.flags&128))hd(),On(),t.flags|=98560,l=!1;else if(l=ni(t),s!==null&&s.dehydrated!==null){if(e===null){if(!l)throw Error(j(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(j(317));l[ot]=t}else On(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ye(t),l=!1}else nt!==null&&(Al(nt),nt=null),l=!0;if(!l)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(s=s!==null,s!==(e!==null&&e.memoizedState!==null)&&s&&(t.child.flags|=8192,t.mode&1&&(e===null||ee.current&1?ce===0&&(ce=3):Sa())),t.updateQueue!==null&&(t.flags|=4),ye(t),null);case 4:return Ln(),Sl(e,t),e===null&&js(t.stateNode.containerInfo),ye(t),null;case 10:return oa(t.type._context),ye(t),null;case 17:return Ae(t.type)&&Ri(),ye(t),null;case 19:if(G(ee),l=t.memoizedState,l===null)return ye(t),null;if(s=(t.flags&128)!==0,a=l.rendering,a===null)if(s)Xn(l,!1);else{if(ce!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Fi(e),a!==null){for(t.flags|=128,Xn(l,!1),s=a.updateQueue,s!==null&&(t.updateQueue=s,t.flags|=4),t.subtreeFlags=0,s=n,n=t.child;n!==null;)l=n,e=s,l.flags&=14680066,a=l.alternate,a===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=a.childLanes,l.lanes=a.lanes,l.child=a.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=a.memoizedProps,l.memoizedState=a.memoizedState,l.updateQueue=a.updateQueue,l.type=a.type,e=a.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return K(ee,ee.current&1|2),t.child}e=e.sibling}l.tail!==null&&re()>In&&(t.flags|=128,s=!0,Xn(l,!1),t.lanes=4194304)}else{if(!s)if(e=Fi(a),e!==null){if(t.flags|=128,s=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Xn(l,!0),l.tail===null&&l.tailMode==="hidden"&&!a.alternate&&!X)return ye(t),null}else 2*re()-l.renderingStartTime>In&&n!==1073741824&&(t.flags|=128,s=!0,Xn(l,!1),t.lanes=4194304);l.isBackwards?(a.sibling=t.child,t.child=a):(n=l.last,n!==null?n.sibling=a:t.child=a,l.last=a)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=re(),t.sibling=null,n=ee.current,K(ee,s?n&1|2:n&1),t):(ye(t),null);case 22:case 23:return Na(),s=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==s&&(t.flags|=8192),s&&t.mode&1?Oe&1073741824&&(ye(t),t.subtreeFlags&6&&(t.flags|=8192)):ye(t),null;case 24:return null;case 25:return null}throw Error(j(156,t.tag))}function Ih(e,t){switch(ia(t),t.tag){case 1:return Ae(t.type)&&Ri(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ln(),G(_e),G(ke),ha(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return pa(t),null;case 13:if(G(ee),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(j(340));On()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return G(ee),null;case 4:return Ln(),null;case 10:return oa(t.type._context),null;case 22:case 23:return Na(),null;case 24:return null;default:return null}}var ri=!1,be=!1,Bh=typeof WeakSet=="function"?WeakSet:Set,D=null;function Nn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(s){se(e,t,s)}else n.current=null}function Cl(e,t,n){try{n()}catch(s){se(e,t,s)}}var zo=!1;function Fh(e,t){if(cl=Di,e=ed(),na(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var s=n.getSelection&&n.getSelection();if(s&&s.rangeCount!==0){n=s.anchorNode;var r=s.anchorOffset,l=s.focusNode;s=s.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var a=0,o=-1,c=-1,d=0,f=0,u=e,h=null;t:for(;;){for(var x;u!==n||r!==0&&u.nodeType!==3||(o=a+r),u!==l||s!==0&&u.nodeType!==3||(c=a+s),u.nodeType===3&&(a+=u.nodeValue.length),(x=u.firstChild)!==null;)h=u,u=x;for(;;){if(u===e)break t;if(h===n&&++d===r&&(o=a),h===l&&++f===s&&(c=a),(x=u.nextSibling)!==null)break;u=h,h=u.parentNode}u=x}n=o===-1||c===-1?null:{start:o,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(dl={focusedElem:e,selectionRange:n},Di=!1,D=t;D!==null;)if(t=D,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,D=e;else for(;D!==null;){t=D;try{var y=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var b=y.memoizedProps,N=y.memoizedState,m=t.stateNode,p=m.getSnapshotBeforeUpdate(t.elementType===t.type?b:Ze(t.type,b),N);m.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var v=t.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(j(163))}}catch(w){se(t,t.return,w)}if(e=t.sibling,e!==null){e.return=t.return,D=e;break}D=t.return}return y=zo,zo=!1,y}function us(e,t,n){var s=t.updateQueue;if(s=s!==null?s.lastEffect:null,s!==null){var r=s=s.next;do{if((r.tag&e)===e){var l=r.destroy;r.destroy=void 0,l!==void 0&&Cl(t,n,l)}r=r.next}while(r!==s)}}function rr(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var s=n.create;n.destroy=s()}n=n.next}while(n!==t)}}function El(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Gd(e){var t=e.alternate;t!==null&&(e.alternate=null,Gd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[ot],delete t[Ss],delete t[hl],delete t[jh],delete t[Nh])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Xd(e){return e.tag===5||e.tag===3||e.tag===4}function Lo(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Xd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Pl(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ai));else if(s!==4&&(e=e.child,e!==null))for(Pl(e,t,n),e=e.sibling;e!==null;)Pl(e,t,n),e=e.sibling}function Tl(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(s!==4&&(e=e.child,e!==null))for(Tl(e,t,n),e=e.sibling;e!==null;)Tl(e,t,n),e=e.sibling}var fe=null,et=!1;function kt(e,t,n){for(n=n.child;n!==null;)Jd(e,t,n),n=n.sibling}function Jd(e,t,n){if(ct&&typeof ct.onCommitFiberUnmount=="function")try{ct.onCommitFiberUnmount(Xi,n)}catch{}switch(n.tag){case 5:be||Nn(n,t);case 6:var s=fe,r=et;fe=null,kt(e,t,n),fe=s,et=r,fe!==null&&(et?(e=fe,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):fe.removeChild(n.stateNode));break;case 18:fe!==null&&(et?(e=fe,n=n.stateNode,e.nodeType===8?Mr(e.parentNode,n):e.nodeType===1&&Mr(e,n),ws(e)):Mr(fe,n.stateNode));break;case 4:s=fe,r=et,fe=n.stateNode.containerInfo,et=!0,kt(e,t,n),fe=s,et=r;break;case 0:case 11:case 14:case 15:if(!be&&(s=n.updateQueue,s!==null&&(s=s.lastEffect,s!==null))){r=s=s.next;do{var l=r,a=l.destroy;l=l.tag,a!==void 0&&(l&2||l&4)&&Cl(n,t,a),r=r.next}while(r!==s)}kt(e,t,n);break;case 1:if(!be&&(Nn(n,t),s=n.stateNode,typeof s.componentWillUnmount=="function"))try{s.props=n.memoizedProps,s.state=n.memoizedState,s.componentWillUnmount()}catch(o){se(n,t,o)}kt(e,t,n);break;case 21:kt(e,t,n);break;case 22:n.mode&1?(be=(s=be)||n.memoizedState!==null,kt(e,t,n),be=s):kt(e,t,n);break;default:kt(e,t,n)}}function $o(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Bh),t.forEach(function(s){var r=Gh.bind(null,e,s);n.has(s)||(n.add(s),s.then(r,r))})}}function Xe(e,t){var n=t.deletions;if(n!==null)for(var s=0;s<n.length;s++){var r=n[s];try{var l=e,a=t,o=a;e:for(;o!==null;){switch(o.tag){case 5:fe=o.stateNode,et=!1;break e;case 3:fe=o.stateNode.containerInfo,et=!0;break e;case 4:fe=o.stateNode.containerInfo,et=!0;break e}o=o.return}if(fe===null)throw Error(j(160));Jd(l,a,r),fe=null,et=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(d){se(r,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Zd(t,e),t=t.sibling}function Zd(e,t){var n=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Xe(t,e),lt(e),s&4){try{us(3,e,e.return),rr(3,e)}catch(b){se(e,e.return,b)}try{us(5,e,e.return)}catch(b){se(e,e.return,b)}}break;case 1:Xe(t,e),lt(e),s&512&&n!==null&&Nn(n,n.return);break;case 5:if(Xe(t,e),lt(e),s&512&&n!==null&&Nn(n,n.return),e.flags&32){var r=e.stateNode;try{gs(r,"")}catch(b){se(e,e.return,b)}}if(s&4&&(r=e.stateNode,r!=null)){var l=e.memoizedProps,a=n!==null?n.memoizedProps:l,o=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{o==="input"&&l.type==="radio"&&l.name!=null&&bc(r,l),Zr(o,a);var d=Zr(o,l);for(a=0;a<c.length;a+=2){var f=c[a],u=c[a+1];f==="style"?Cc(r,u):f==="dangerouslySetInnerHTML"?Nc(r,u):f==="children"?gs(r,u):Ul(r,f,u,d)}switch(o){case"input":Kr(r,l);break;case"textarea":kc(r,l);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!l.multiple;var x=l.value;x!=null?Cn(r,!!l.multiple,x,!1):h!==!!l.multiple&&(l.defaultValue!=null?Cn(r,!!l.multiple,l.defaultValue,!0):Cn(r,!!l.multiple,l.multiple?[]:"",!1))}r[Ss]=l}catch(b){se(e,e.return,b)}}break;case 6:if(Xe(t,e),lt(e),s&4){if(e.stateNode===null)throw Error(j(162));r=e.stateNode,l=e.memoizedProps;try{r.nodeValue=l}catch(b){se(e,e.return,b)}}break;case 3:if(Xe(t,e),lt(e),s&4&&n!==null&&n.memoizedState.isDehydrated)try{ws(t.containerInfo)}catch(b){se(e,e.return,b)}break;case 4:Xe(t,e),lt(e);break;case 13:Xe(t,e),lt(e),r=e.child,r.flags&8192&&(l=r.memoizedState!==null,r.stateNode.isHidden=l,!l||r.alternate!==null&&r.alternate.memoizedState!==null||(ka=re())),s&4&&$o(e);break;case 22:if(f=n!==null&&n.memoizedState!==null,e.mode&1?(be=(d=be)||f,Xe(t,e),be=d):Xe(t,e),lt(e),s&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!f&&e.mode&1)for(D=e,f=e.child;f!==null;){for(u=D=f;D!==null;){switch(h=D,x=h.child,h.tag){case 0:case 11:case 14:case 15:us(4,h,h.return);break;case 1:Nn(h,h.return);var y=h.stateNode;if(typeof y.componentWillUnmount=="function"){s=h,n=h.return;try{t=s,y.props=t.memoizedProps,y.state=t.memoizedState,y.componentWillUnmount()}catch(b){se(s,n,b)}}break;case 5:Nn(h,h.return);break;case 22:if(h.memoizedState!==null){Bo(u);continue}}x!==null?(x.return=h,D=x):Bo(u)}f=f.sibling}e:for(f=null,u=e;;){if(u.tag===5){if(f===null){f=u;try{r=u.stateNode,d?(l=r.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(o=u.stateNode,c=u.memoizedProps.style,a=c!=null&&c.hasOwnProperty("display")?c.display:null,o.style.display=Sc("display",a))}catch(b){se(e,e.return,b)}}}else if(u.tag===6){if(f===null)try{u.stateNode.nodeValue=d?"":u.memoizedProps}catch(b){se(e,e.return,b)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===e)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break e;for(;u.sibling===null;){if(u.return===null||u.return===e)break e;f===u&&(f=null),u=u.return}f===u&&(f=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:Xe(t,e),lt(e),s&4&&$o(e);break;case 21:break;default:Xe(t,e),lt(e)}}function lt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Xd(n)){var s=n;break e}n=n.return}throw Error(j(160))}switch(s.tag){case 5:var r=s.stateNode;s.flags&32&&(gs(r,""),s.flags&=-33);var l=Lo(e);Tl(e,l,r);break;case 3:case 4:var a=s.stateNode.containerInfo,o=Lo(e);Pl(e,o,a);break;default:throw Error(j(161))}}catch(c){se(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Wh(e,t,n){D=e,eu(e)}function eu(e,t,n){for(var s=(e.mode&1)!==0;D!==null;){var r=D,l=r.child;if(r.tag===22&&s){var a=r.memoizedState!==null||ri;if(!a){var o=r.alternate,c=o!==null&&o.memoizedState!==null||be;o=ri;var d=be;if(ri=a,(be=c)&&!d)for(D=r;D!==null;)a=D,c=a.child,a.tag===22&&a.memoizedState!==null?Fo(r):c!==null?(c.return=a,D=c):Fo(r);for(;l!==null;)D=l,eu(l),l=l.sibling;D=r,ri=o,be=d}Io(e)}else r.subtreeFlags&8772&&l!==null?(l.return=r,D=l):Io(e)}}function Io(e){for(;D!==null;){var t=D;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:be||rr(5,t);break;case 1:var s=t.stateNode;if(t.flags&4&&!be)if(n===null)s.componentDidMount();else{var r=t.elementType===t.type?n.memoizedProps:Ze(t.type,n.memoizedProps);s.componentDidUpdate(r,n.memoizedState,s.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&jo(t,l,s);break;case 3:var a=t.updateQueue;if(a!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}jo(t,a,n)}break;case 5:var o=t.stateNode;if(n===null&&t.flags&4){n=o;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var f=d.memoizedState;if(f!==null){var u=f.dehydrated;u!==null&&ws(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(j(163))}be||t.flags&512&&El(t)}catch(h){se(t,t.return,h)}}if(t===e){D=null;break}if(n=t.sibling,n!==null){n.return=t.return,D=n;break}D=t.return}}function Bo(e){for(;D!==null;){var t=D;if(t===e){D=null;break}var n=t.sibling;if(n!==null){n.return=t.return,D=n;break}D=t.return}}function Fo(e){for(;D!==null;){var t=D;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{rr(4,t)}catch(c){se(t,n,c)}break;case 1:var s=t.stateNode;if(typeof s.componentDidMount=="function"){var r=t.return;try{s.componentDidMount()}catch(c){se(t,r,c)}}var l=t.return;try{El(t)}catch(c){se(t,l,c)}break;case 5:var a=t.return;try{El(t)}catch(c){se(t,a,c)}}}catch(c){se(t,t.return,c)}if(t===e){D=null;break}var o=t.sibling;if(o!==null){o.return=t.return,D=o;break}D=t.return}}var Uh=Math.ceil,Vi=bt.ReactCurrentDispatcher,wa=bt.ReactCurrentOwner,Ye=bt.ReactCurrentBatchConfig,W=0,me=null,le=null,ge=0,Oe=0,Sn=Wt(0),ce=0,Ms=null,an=0,lr=0,ba=0,ps=null,De=null,ka=0,In=1/0,ut=null,qi=!1,Dl=null,Rt=null,li=!1,Pt=null,Hi=0,hs=0,Ml=null,wi=-1,bi=0;function Se(){return W&6?re():wi!==-1?wi:wi=re()}function Ot(e){return e.mode&1?W&2&&ge!==0?ge&-ge:Ch.transition!==null?(bi===0&&(bi=$c()),bi):(e=H,e!==0||(e=window.event,e=e===void 0?16:qc(e.type)),e):1}function it(e,t,n,s){if(50<hs)throw hs=0,Ml=null,Error(j(185));Os(e,n,s),(!(W&2)||e!==me)&&(e===me&&(!(W&2)&&(lr|=n),ce===4&&Ct(e,ge)),Re(e,s),n===1&&W===0&&!(t.mode&1)&&(In=re()+500,nr&&Ut()))}function Re(e,t){var n=e.callbackNode;Cp(e,t);var s=Ti(e,e===me?ge:0);if(s===0)n!==null&&Qa(n),e.callbackNode=null,e.callbackPriority=0;else if(t=s&-s,e.callbackPriority!==t){if(n!=null&&Qa(n),t===1)e.tag===0?Sh(Wo.bind(null,e)):dd(Wo.bind(null,e)),bh(function(){!(W&6)&&Ut()}),n=null;else{switch(Ic(s)){case 1:n=Kl;break;case 4:n=zc;break;case 16:n=Pi;break;case 536870912:n=Lc;break;default:n=Pi}n=ou(n,tu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function tu(e,t){if(wi=-1,bi=0,W&6)throw Error(j(327));var n=e.callbackNode;if(Mn()&&e.callbackNode!==n)return null;var s=Ti(e,e===me?ge:0);if(s===0)return null;if(s&30||s&e.expiredLanes||t)t=Yi(e,s);else{t=s;var r=W;W|=2;var l=su();(me!==e||ge!==t)&&(ut=null,In=re()+500,en(e,t));do try{Hh();break}catch(o){nu(e,o)}while(!0);aa(),Vi.current=l,W=r,le!==null?t=0:(me=null,ge=0,t=ce)}if(t!==0){if(t===2&&(r=il(e),r!==0&&(s=r,t=_l(e,r))),t===1)throw n=Ms,en(e,0),Ct(e,s),Re(e,re()),n;if(t===6)Ct(e,s);else{if(r=e.current.alternate,!(s&30)&&!Vh(r)&&(t=Yi(e,s),t===2&&(l=il(e),l!==0&&(s=l,t=_l(e,l))),t===1))throw n=Ms,en(e,0),Ct(e,s),Re(e,re()),n;switch(e.finishedWork=r,e.finishedLanes=s,t){case 0:case 1:throw Error(j(345));case 2:Gt(e,De,ut);break;case 3:if(Ct(e,s),(s&130023424)===s&&(t=ka+500-re(),10<t)){if(Ti(e,0)!==0)break;if(r=e.suspendedLanes,(r&s)!==s){Se(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=pl(Gt.bind(null,e,De,ut),t);break}Gt(e,De,ut);break;case 4:if(Ct(e,s),(s&4194240)===s)break;for(t=e.eventTimes,r=-1;0<s;){var a=31-st(s);l=1<<a,a=t[a],a>r&&(r=a),s&=~l}if(s=r,s=re()-s,s=(120>s?120:480>s?480:1080>s?1080:1920>s?1920:3e3>s?3e3:4320>s?4320:1960*Uh(s/1960))-s,10<s){e.timeoutHandle=pl(Gt.bind(null,e,De,ut),s);break}Gt(e,De,ut);break;case 5:Gt(e,De,ut);break;default:throw Error(j(329))}}}return Re(e,re()),e.callbackNode===n?tu.bind(null,e):null}function _l(e,t){var n=ps;return e.current.memoizedState.isDehydrated&&(en(e,t).flags|=256),e=Yi(e,t),e!==2&&(t=De,De=n,t!==null&&Al(t)),e}function Al(e){De===null?De=e:De.push.apply(De,e)}function Vh(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var s=0;s<n.length;s++){var r=n[s],l=r.getSnapshot;r=r.value;try{if(!rt(l(),r))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ct(e,t){for(t&=~ba,t&=~lr,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-st(t),s=1<<n;e[n]=-1,t&=~s}}function Wo(e){if(W&6)throw Error(j(327));Mn();var t=Ti(e,0);if(!(t&1))return Re(e,re()),null;var n=Yi(e,t);if(e.tag!==0&&n===2){var s=il(e);s!==0&&(t=s,n=_l(e,s))}if(n===1)throw n=Ms,en(e,0),Ct(e,t),Re(e,re()),n;if(n===6)throw Error(j(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Gt(e,De,ut),Re(e,re()),null}function ja(e,t){var n=W;W|=1;try{return e(t)}finally{W=n,W===0&&(In=re()+500,nr&&Ut())}}function on(e){Pt!==null&&Pt.tag===0&&!(W&6)&&Mn();var t=W;W|=1;var n=Ye.transition,s=H;try{if(Ye.transition=null,H=1,e)return e()}finally{H=s,Ye.transition=n,W=t,!(W&6)&&Ut()}}function Na(){Oe=Sn.current,G(Sn)}function en(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,wh(n)),le!==null)for(n=le.return;n!==null;){var s=n;switch(ia(s),s.tag){case 1:s=s.type.childContextTypes,s!=null&&Ri();break;case 3:Ln(),G(_e),G(ke),ha();break;case 5:pa(s);break;case 4:Ln();break;case 13:G(ee);break;case 19:G(ee);break;case 10:oa(s.type._context);break;case 22:case 23:Na()}n=n.return}if(me=e,le=e=zt(e.current,null),ge=Oe=t,ce=0,Ms=null,ba=lr=an=0,De=ps=null,Jt!==null){for(t=0;t<Jt.length;t++)if(n=Jt[t],s=n.interleaved,s!==null){n.interleaved=null;var r=s.next,l=n.pending;if(l!==null){var a=l.next;l.next=r,s.next=a}n.pending=s}Jt=null}return e}function nu(e,t){do{var n=le;try{if(aa(),vi.current=Ui,Wi){for(var s=te.memoizedState;s!==null;){var r=s.queue;r!==null&&(r.pending=null),s=s.next}Wi=!1}if(ln=0,pe=ae=te=null,ds=!1,Ps=0,wa.current=null,n===null||n.return===null){ce=1,Ms=t,le=null;break}e:{var l=e,a=n.return,o=n,c=t;if(t=ge,o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var d=c,f=o,u=f.tag;if(!(f.mode&1)&&(u===0||u===11||u===15)){var h=f.alternate;h?(f.updateQueue=h.updateQueue,f.memoizedState=h.memoizedState,f.lanes=h.lanes):(f.updateQueue=null,f.memoizedState=null)}var x=To(a);if(x!==null){x.flags&=-257,Do(x,a,o,l,t),x.mode&1&&Po(l,d,t),t=x,c=d;var y=t.updateQueue;if(y===null){var b=new Set;b.add(c),t.updateQueue=b}else y.add(c);break e}else{if(!(t&1)){Po(l,d,t),Sa();break e}c=Error(j(426))}}else if(X&&o.mode&1){var N=To(a);if(N!==null){!(N.flags&65536)&&(N.flags|=256),Do(N,a,o,l,t),ra($n(c,o));break e}}l=c=$n(c,o),ce!==4&&(ce=2),ps===null?ps=[l]:ps.push(l),l=a;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var m=Id(l,c,t);ko(l,m);break e;case 1:o=c;var p=l.type,v=l.stateNode;if(!(l.flags&128)&&(typeof p.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Rt===null||!Rt.has(v)))){l.flags|=65536,t&=-t,l.lanes|=t;var w=Bd(l,o,t);ko(l,w);break e}}l=l.return}while(l!==null)}ru(n)}catch(k){t=k,le===n&&n!==null&&(le=n=n.return);continue}break}while(!0)}function su(){var e=Vi.current;return Vi.current=Ui,e===null?Ui:e}function Sa(){(ce===0||ce===3||ce===2)&&(ce=4),me===null||!(an&268435455)&&!(lr&268435455)||Ct(me,ge)}function Yi(e,t){var n=W;W|=2;var s=su();(me!==e||ge!==t)&&(ut=null,en(e,t));do try{qh();break}catch(r){nu(e,r)}while(!0);if(aa(),W=n,Vi.current=s,le!==null)throw Error(j(261));return me=null,ge=0,ce}function qh(){for(;le!==null;)iu(le)}function Hh(){for(;le!==null&&!vp();)iu(le)}function iu(e){var t=au(e.alternate,e,Oe);e.memoizedProps=e.pendingProps,t===null?ru(e):le=t,wa.current=null}function ru(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Ih(n,t),n!==null){n.flags&=32767,le=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ce=6,le=null;return}}else if(n=$h(n,t,Oe),n!==null){le=n;return}if(t=t.sibling,t!==null){le=t;return}le=t=e}while(t!==null);ce===0&&(ce=5)}function Gt(e,t,n){var s=H,r=Ye.transition;try{Ye.transition=null,H=1,Yh(e,t,n,s)}finally{Ye.transition=r,H=s}return null}function Yh(e,t,n,s){do Mn();while(Pt!==null);if(W&6)throw Error(j(327));n=e.finishedWork;var r=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(j(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(Ep(e,l),e===me&&(le=me=null,ge=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||li||(li=!0,ou(Pi,function(){return Mn(),null})),l=(n.flags&15990)!==0,n.subtreeFlags&15990||l){l=Ye.transition,Ye.transition=null;var a=H;H=1;var o=W;W|=4,wa.current=null,Fh(e,n),Zd(n,e),hh(dl),Di=!!cl,dl=cl=null,e.current=n,Wh(n),xp(),W=o,H=a,Ye.transition=l}else e.current=n;if(li&&(li=!1,Pt=e,Hi=r),l=e.pendingLanes,l===0&&(Rt=null),bp(n.stateNode),Re(e,re()),t!==null)for(s=e.onRecoverableError,n=0;n<t.length;n++)r=t[n],s(r.value,{componentStack:r.stack,digest:r.digest});if(qi)throw qi=!1,e=Dl,Dl=null,e;return Hi&1&&e.tag!==0&&Mn(),l=e.pendingLanes,l&1?e===Ml?hs++:(hs=0,Ml=e):hs=0,Ut(),null}function Mn(){if(Pt!==null){var e=Ic(Hi),t=Ye.transition,n=H;try{if(Ye.transition=null,H=16>e?16:e,Pt===null)var s=!1;else{if(e=Pt,Pt=null,Hi=0,W&6)throw Error(j(331));var r=W;for(W|=4,D=e.current;D!==null;){var l=D,a=l.child;if(D.flags&16){var o=l.deletions;if(o!==null){for(var c=0;c<o.length;c++){var d=o[c];for(D=d;D!==null;){var f=D;switch(f.tag){case 0:case 11:case 15:us(8,f,l)}var u=f.child;if(u!==null)u.return=f,D=u;else for(;D!==null;){f=D;var h=f.sibling,x=f.return;if(Gd(f),f===d){D=null;break}if(h!==null){h.return=x,D=h;break}D=x}}}var y=l.alternate;if(y!==null){var b=y.child;if(b!==null){y.child=null;do{var N=b.sibling;b.sibling=null,b=N}while(b!==null)}}D=l}}if(l.subtreeFlags&2064&&a!==null)a.return=l,D=a;else e:for(;D!==null;){if(l=D,l.flags&2048)switch(l.tag){case 0:case 11:case 15:us(9,l,l.return)}var m=l.sibling;if(m!==null){m.return=l.return,D=m;break e}D=l.return}}var p=e.current;for(D=p;D!==null;){a=D;var v=a.child;if(a.subtreeFlags&2064&&v!==null)v.return=a,D=v;else e:for(a=p;D!==null;){if(o=D,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:rr(9,o)}}catch(k){se(o,o.return,k)}if(o===a){D=null;break e}var w=o.sibling;if(w!==null){w.return=o.return,D=w;break e}D=o.return}}if(W=r,Ut(),ct&&typeof ct.onPostCommitFiberRoot=="function")try{ct.onPostCommitFiberRoot(Xi,e)}catch{}s=!0}return s}finally{H=n,Ye.transition=t}}return!1}function Uo(e,t,n){t=$n(n,t),t=Id(e,t,1),e=At(e,t,1),t=Se(),e!==null&&(Os(e,1,t),Re(e,t))}function se(e,t,n){if(e.tag===3)Uo(e,e,n);else for(;t!==null;){if(t.tag===3){Uo(t,e,n);break}else if(t.tag===1){var s=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Rt===null||!Rt.has(s))){e=$n(n,e),e=Bd(t,e,1),t=At(t,e,1),e=Se(),t!==null&&(Os(t,1,e),Re(t,e));break}}t=t.return}}function Kh(e,t,n){var s=e.pingCache;s!==null&&s.delete(t),t=Se(),e.pingedLanes|=e.suspendedLanes&n,me===e&&(ge&n)===n&&(ce===4||ce===3&&(ge&130023424)===ge&&500>re()-ka?en(e,0):ba|=n),Re(e,t)}function lu(e,t){t===0&&(e.mode&1?(t=Gs,Gs<<=1,!(Gs&130023424)&&(Gs=4194304)):t=1);var n=Se();e=xt(e,t),e!==null&&(Os(e,t,n),Re(e,n))}function Qh(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),lu(e,n)}function Gh(e,t){var n=0;switch(e.tag){case 13:var s=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:s=e.stateNode;break;default:throw Error(j(314))}s!==null&&s.delete(t),lu(e,n)}var au;au=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||_e.current)Me=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return Me=!1,Lh(e,t,n);Me=!!(e.flags&131072)}else Me=!1,X&&t.flags&1048576&&ud(t,Li,t.index);switch(t.lanes=0,t.tag){case 2:var s=t.type;yi(e,t),e=t.pendingProps;var r=Rn(t,ke.current);Dn(t,n),r=fa(null,t,s,e,r,n);var l=ga();return t.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ae(s)?(l=!0,Oi(t)):l=!1,t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,da(t),r.updater=ir,t.stateNode=r,r._reactInternals=t,yl(t,s,e,n),t=kl(null,t,s,!0,l,n)):(t.tag=0,X&&l&&sa(t),Ne(null,t,r,n),t=t.child),t;case 16:s=t.elementType;e:{switch(yi(e,t),e=t.pendingProps,r=s._init,s=r(s._payload),t.type=s,r=t.tag=Jh(s),e=Ze(s,e),r){case 0:t=bl(null,t,s,e,n);break e;case 1:t=Ao(null,t,s,e,n);break e;case 11:t=Mo(null,t,s,e,n);break e;case 14:t=_o(null,t,s,Ze(s.type,e),n);break e}throw Error(j(306,s,""))}return t;case 0:return s=t.type,r=t.pendingProps,r=t.elementType===s?r:Ze(s,r),bl(e,t,s,r,n);case 1:return s=t.type,r=t.pendingProps,r=t.elementType===s?r:Ze(s,r),Ao(e,t,s,r,n);case 3:e:{if(Vd(t),e===null)throw Error(j(387));s=t.pendingProps,l=t.memoizedState,r=l.element,vd(e,t),Bi(t,s,null,n);var a=t.memoizedState;if(s=a.element,l.isDehydrated)if(l={element:s,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){r=$n(Error(j(423)),t),t=Ro(e,t,s,n,r);break e}else if(s!==r){r=$n(Error(j(424)),t),t=Ro(e,t,s,n,r);break e}else for(ze=_t(t.stateNode.containerInfo.firstChild),Le=t,X=!0,nt=null,n=fd(t,null,s,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(On(),s===r){t=yt(e,t,n);break e}Ne(e,t,s,n)}t=t.child}return t;case 5:return xd(t),e===null&&gl(t),s=t.type,r=t.pendingProps,l=e!==null?e.memoizedProps:null,a=r.children,ul(s,r)?a=null:l!==null&&ul(s,l)&&(t.flags|=32),Ud(e,t),Ne(e,t,a,n),t.child;case 6:return e===null&&gl(t),null;case 13:return qd(e,t,n);case 4:return ua(t,t.stateNode.containerInfo),s=t.pendingProps,e===null?t.child=zn(t,null,s,n):Ne(e,t,s,n),t.child;case 11:return s=t.type,r=t.pendingProps,r=t.elementType===s?r:Ze(s,r),Mo(e,t,s,r,n);case 7:return Ne(e,t,t.pendingProps,n),t.child;case 8:return Ne(e,t,t.pendingProps.children,n),t.child;case 12:return Ne(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(s=t.type._context,r=t.pendingProps,l=t.memoizedProps,a=r.value,K($i,s._currentValue),s._currentValue=a,l!==null)if(rt(l.value,a)){if(l.children===r.children&&!_e.current){t=yt(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var o=l.dependencies;if(o!==null){a=l.child;for(var c=o.firstContext;c!==null;){if(c.context===s){if(l.tag===1){c=ft(-1,n&-n),c.tag=2;var d=l.updateQueue;if(d!==null){d=d.shared;var f=d.pending;f===null?c.next=c:(c.next=f.next,f.next=c),d.pending=c}}l.lanes|=n,c=l.alternate,c!==null&&(c.lanes|=n),vl(l.return,n,t),o.lanes|=n;break}c=c.next}}else if(l.tag===10)a=l.type===t.type?null:l.child;else if(l.tag===18){if(a=l.return,a===null)throw Error(j(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),vl(a,n,t),a=l.sibling}else a=l.child;if(a!==null)a.return=l;else for(a=l;a!==null;){if(a===t){a=null;break}if(l=a.sibling,l!==null){l.return=a.return,a=l;break}a=a.return}l=a}Ne(e,t,r.children,n),t=t.child}return t;case 9:return r=t.type,s=t.pendingProps.children,Dn(t,n),r=Ke(r),s=s(r),t.flags|=1,Ne(e,t,s,n),t.child;case 14:return s=t.type,r=Ze(s,t.pendingProps),r=Ze(s.type,r),_o(e,t,s,r,n);case 15:return Fd(e,t,t.type,t.pendingProps,n);case 17:return s=t.type,r=t.pendingProps,r=t.elementType===s?r:Ze(s,r),yi(e,t),t.tag=1,Ae(s)?(e=!0,Oi(t)):e=!1,Dn(t,n),$d(t,s,r),yl(t,s,r,n),kl(null,t,s,!0,e,n);case 19:return Hd(e,t,n);case 22:return Wd(e,t,n)}throw Error(j(156,t.tag))};function ou(e,t){return Oc(e,t)}function Xh(e,t,n,s){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qe(e,t,n,s){return new Xh(e,t,n,s)}function Ca(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Jh(e){if(typeof e=="function")return Ca(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ql)return 11;if(e===Hl)return 14}return 2}function zt(e,t){var n=e.alternate;return n===null?(n=qe(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function ki(e,t,n,s,r,l){var a=2;if(s=e,typeof e=="function")Ca(e)&&(a=1);else if(typeof e=="string")a=5;else e:switch(e){case fn:return tn(n.children,r,l,t);case Vl:a=8,r|=8;break;case Ur:return e=qe(12,n,t,r|2),e.elementType=Ur,e.lanes=l,e;case Vr:return e=qe(13,n,t,r),e.elementType=Vr,e.lanes=l,e;case qr:return e=qe(19,n,t,r),e.elementType=qr,e.lanes=l,e;case xc:return ar(n,r,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case gc:a=10;break e;case vc:a=9;break e;case ql:a=11;break e;case Hl:a=14;break e;case jt:a=16,s=null;break e}throw Error(j(130,e==null?e:typeof e,""))}return t=qe(a,n,t,r),t.elementType=e,t.type=s,t.lanes=l,t}function tn(e,t,n,s){return e=qe(7,e,s,t),e.lanes=n,e}function ar(e,t,n,s){return e=qe(22,e,s,t),e.elementType=xc,e.lanes=n,e.stateNode={isHidden:!1},e}function Ir(e,t,n){return e=qe(6,e,null,t),e.lanes=n,e}function Br(e,t,n){return t=qe(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Zh(e,t,n,s,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=wr(0),this.expirationTimes=wr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wr(0),this.identifierPrefix=s,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Ea(e,t,n,s,r,l,a,o,c){return e=new Zh(e,t,n,o,c),t===1?(t=1,l===!0&&(t|=8)):t=0,l=qe(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:s,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},da(l),e}function em(e,t,n){var s=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:mn,key:s==null?null:""+s,children:e,containerInfo:t,implementation:n}}function cu(e){if(!e)return $t;e=e._reactInternals;e:{if(dn(e)!==e||e.tag!==1)throw Error(j(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ae(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(j(171))}if(e.tag===1){var n=e.type;if(Ae(n))return cd(e,n,t)}return t}function du(e,t,n,s,r,l,a,o,c){return e=Ea(n,s,!0,e,r,l,a,o,c),e.context=cu(null),n=e.current,s=Se(),r=Ot(n),l=ft(s,r),l.callback=t??null,At(n,l,r),e.current.lanes=r,Os(e,r,s),Re(e,s),e}function or(e,t,n,s){var r=t.current,l=Se(),a=Ot(r);return n=cu(n),t.context===null?t.context=n:t.pendingContext=n,t=ft(l,a),t.payload={element:e},s=s===void 0?null:s,s!==null&&(t.callback=s),e=At(r,t,a),e!==null&&(it(e,r,a,l),gi(e,r,a)),a}function Ki(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Vo(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Pa(e,t){Vo(e,t),(e=e.alternate)&&Vo(e,t)}function tm(){return null}var uu=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ta(e){this._internalRoot=e}cr.prototype.render=Ta.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(j(409));or(e,t,null,null)};cr.prototype.unmount=Ta.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;on(function(){or(null,e,null,null)}),t[vt]=null}};function cr(e){this._internalRoot=e}cr.prototype.unstable_scheduleHydration=function(e){if(e){var t=Wc();e={blockedOn:null,target:e,priority:t};for(var n=0;n<St.length&&t!==0&&t<St[n].priority;n++);St.splice(n,0,e),n===0&&Vc(e)}};function Da(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function dr(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function qo(){}function nm(e,t,n,s,r){if(r){if(typeof s=="function"){var l=s;s=function(){var d=Ki(a);l.call(d)}}var a=du(t,s,e,0,null,!1,!1,"",qo);return e._reactRootContainer=a,e[vt]=a.current,js(e.nodeType===8?e.parentNode:e),on(),a}for(;r=e.lastChild;)e.removeChild(r);if(typeof s=="function"){var o=s;s=function(){var d=Ki(c);o.call(d)}}var c=Ea(e,0,!1,null,null,!1,!1,"",qo);return e._reactRootContainer=c,e[vt]=c.current,js(e.nodeType===8?e.parentNode:e),on(function(){or(t,c,n,s)}),c}function ur(e,t,n,s,r){var l=n._reactRootContainer;if(l){var a=l;if(typeof r=="function"){var o=r;r=function(){var c=Ki(a);o.call(c)}}or(t,a,e,r)}else a=nm(n,t,e,r,s);return Ki(a)}Bc=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=ss(t.pendingLanes);n!==0&&(Ql(t,n|1),Re(t,re()),!(W&6)&&(In=re()+500,Ut()))}break;case 13:on(function(){var s=xt(e,1);if(s!==null){var r=Se();it(s,e,1,r)}}),Pa(e,1)}};Gl=function(e){if(e.tag===13){var t=xt(e,134217728);if(t!==null){var n=Se();it(t,e,134217728,n)}Pa(e,134217728)}};Fc=function(e){if(e.tag===13){var t=Ot(e),n=xt(e,t);if(n!==null){var s=Se();it(n,e,t,s)}Pa(e,t)}};Wc=function(){return H};Uc=function(e,t){var n=H;try{return H=e,t()}finally{H=n}};tl=function(e,t,n){switch(t){case"input":if(Kr(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var s=n[t];if(s!==e&&s.form===e.form){var r=tr(s);if(!r)throw Error(j(90));wc(s),Kr(s,r)}}}break;case"textarea":kc(e,n);break;case"select":t=n.value,t!=null&&Cn(e,!!n.multiple,t,!1)}};Tc=ja;Dc=on;var sm={usingClientEntryPoint:!1,Events:[Ls,yn,tr,Ec,Pc,ja]},Jn={findFiberByHostInstance:Xt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},im={bundleType:Jn.bundleType,version:Jn.version,rendererPackageName:Jn.rendererPackageName,rendererConfig:Jn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:bt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ac(e),e===null?null:e.stateNode},findFiberByHostInstance:Jn.findFiberByHostInstance||tm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ai=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ai.isDisabled&&ai.supportsFiber)try{Xi=ai.inject(im),ct=ai}catch{}}Be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sm;Be.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Da(t))throw Error(j(200));return em(e,t,null,n)};Be.createRoot=function(e,t){if(!Da(e))throw Error(j(299));var n=!1,s="",r=uu;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=Ea(e,1,!1,null,null,n,!1,s,r),e[vt]=t.current,js(e.nodeType===8?e.parentNode:e),new Ta(t)};Be.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(j(188)):(e=Object.keys(e).join(","),Error(j(268,e)));return e=Ac(t),e=e===null?null:e.stateNode,e};Be.flushSync=function(e){return on(e)};Be.hydrate=function(e,t,n){if(!dr(t))throw Error(j(200));return ur(null,e,t,!0,n)};Be.hydrateRoot=function(e,t,n){if(!Da(e))throw Error(j(405));var s=n!=null&&n.hydratedSources||null,r=!1,l="",a=uu;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),t=du(t,null,e,1,n??null,r,!1,l,a),e[vt]=t.current,js(e),s)for(e=0;e<s.length;e++)n=s[e],r=n._getVersion,r=r(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,r]:t.mutableSourceEagerHydrationData.push(n,r);return new cr(t)};Be.render=function(e,t,n){if(!dr(t))throw Error(j(200));return ur(null,e,t,!1,n)};Be.unmountComponentAtNode=function(e){if(!dr(e))throw Error(j(40));return e._reactRootContainer?(on(function(){ur(null,null,e,!1,function(){e._reactRootContainer=null,e[vt]=null})}),!0):!1};Be.unstable_batchedUpdates=ja;Be.unstable_renderSubtreeIntoContainer=function(e,t,n,s){if(!dr(n))throw Error(j(200));if(e==null||e._reactInternals===void 0)throw Error(j(38));return ur(e,t,n,!1,s)};Be.version="18.3.1-next-f1338f8080-20240426";function pu(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(pu)}catch(e){console.error(e)}}pu(),pc.exports=Be;var rm=pc.exports,hu,Ho=rm;hu=Ho.createRoot,Ho.hydrateRoot;

/* ---- Student portal ---- */
window.P2P_MOUNT = function (P) {
  const T = P.template,
    I = P.info,
    am = T.priorities,
    It = T.program,
    Ma = T.extras,
    Bn = T.accelerator,
    cm = T.implementation,
    dm = T.vaultHighlights,
    oi = T.journey,
    gu = T.vaultCategories,
    Is = T.months,
    $e = T.sessions,
    um = T.callStructure,
    ji = T.brandStages,
    Ni = T.brand,
    Fr = T.contentPillars,
    hn = T.weekly,
    Yo = T.weeklyReport,
    Ko = T.weeklyReflection,
    vu = T.noteFields,
    pr = T.milestones,
    fm = T.ecosystem,
    ci = T.transformation,
    gm = T.message,
    mu = T.links,
    fu = I.mission,
    lm = {};
  let om = 0;
  It.forEach((e) => {
    e.ids = e.lessons.map(() => `lesson-${++om}`);
  });
  const Zn = It.flatMap((e) => e.ids),
    hm = ["Idea", "Planning", "Editing", "Ready to publish", "Published"],
    mm = ["Inquiry", "Discovery call", "Proposal sent", "Negotiating", "Closed", "In production", "Completed", "Lost"],
    _a = ["Closed", "In production", "Completed"],
    pm = [
      { key: "prep", label: "Preparation Phase", title: "Business Accelerator", to: "accelerator" },
      ...Is.map((e) => ({
        key: `m${e.n}`,
        label: `Month ${String(e.n).padStart(2, "0")}`,
        title: e.title,
        to: `roadmap-m${e.n}`,
        month: e.n,
      })),
    ],
    vm = [
      {
        group: "Getting Started",
        items: [
          ["overview", "Overview"],
          ["onboarding", "Onboarding Notes"],
          ["watch", "Watch the Program"],
          ["accelerator", "Business Accelerator"],
          ["program", "Program Completion"],
        ],
      },
      {
        group: "Your Roadmap",
        items: [
          ["roadmap", "Mentorship Roadmap"],
          ["brand", "Personal Brand Strategy"],
          ["financial", "Financial Milestones"],
        ],
      },
      {
        group: "Execution",
        items: [
          ["assignments", "Assignments"],
          ["weekly", "Weekly Accountability"],
          ["vault", "The Vault"],
        ],
      },
      {
        group: "Mentorship",
        items: [
          ["schedule", "Session Schedule"],
          ["notes", "Session Notes"],
        ],
      },
    ],
    _ = (e, t) => ({ to: e, label: t }),
    je = { ext: "vault", label: "Open The Vault" },
    xm = { ext: "program", label: "Open the course site" },
    ym = {
      "acc-mod13": _("watch", "Watch the lessons"),
      "acc-mod46": _("watch", "Watch the lessons"),
      "acc-all19": _("watch", "Watch the lessons"),
      "prog-homework": xm,
      "prog-notes": _("program-notes", "Write them in your notes"),
      "prog-questions": _("program-notes", "Write them in your notes"),
      "acc-3-1": je,
      "acc-3-2": je,
      "acc-3-4": je,
      "acc-3-5": je,
      "acc-3-6": je,
      "acc-3-7": je,
      "acc-3-8": je,
      "acc-3-9": je,
      "acc-4-1": je,
      "acc-4-2": je,
      "acc-4-3": _("accelerator-journey", "See the client journey"),
      "acc-4-4": _("financial-deals", "Add them to your deal tracker"),
      "acc-4-5": _("financial-deals", "Use your deal tracker"),
      "acc-4-6": _("accelerator-journey", "See the client journey"),
      "acc-5-1": _("financial-deals", "Open your deal tracker"),
      "acc-5-2": je,
      "acc-5-5": _("brand-content", "Open your content tracker"),
      "acc-5-7": _("program-notes", "Write them in your notes"),
      "s1-a1": _("accelerator", "Open the Business Accelerator"),
      "s1-a2": je,
      "s1-a3": _("financial-deals", "Open your deal tracker"),
      "s1-a4": _("financial-deals", "Open your deal tracker"),
      "s1-a5": je,
      "brand-first": _("brand-content", "Open your content tracker"),
      "s2-a2": je,
      "s2-a3": _("financial-deals", "Open your deal tracker"),
      "s2-a4": _("financial-deals", "Open your deal tracker"),
      "s2-a5": _("brand-weekly", "Weekly content check-in"),
      "s3-a2": _("brand-content", "Add ideas to your content tracker"),
      "s3-a3": _("brand-content", "Add them to your content tracker"),
      "s3-a4": _("brand-content", "Open your content tracker"),
      "s3-a5": _("brand-weekly", "Weekly content check-in"),
      "s4-a1": _("financial-deals", "Add them to your deal tracker"),
      "s4-a2": _("financial-deals", "Open your deal tracker"),
      "s4-a3": _("financial-deals", "Open your deal tracker"),
      "s4-a4": _("financial-deals", "Open your deal tracker"),
      "s4-a5": _("brand-weekly", "Weekly content check-in"),
      "s5-a1": _("financial-deals", "Open your deal tracker"),
      "s5-a4": _("financial-deals", "Open your deal tracker"),
      "s6-a1": je,
      "s6-a4": _("financial", "See your financial milestones"),
    },
    wm = [
      _("brand-content", "Open your content tracker"),
      _("assignments", "See your assignments"),
      _("financial-deals", "Open your deal tracker"),
      _("financial-deals", "Open your deal tracker"),
      _("financial-deals", "Open your deal tracker"),
      _("notes", "Add them to your session notes"),
      null,
      _("weekly-report", "Fill in the report"),
    ],
    Qo = {
      p1: _("watch", "Watch"),
      p2: _("accelerator", "Accelerator"),
      p3: je,
      p4: _("accelerator", "Accelerator"),
      p5: _("financial-deals", "Deal tracker"),
      p6: _("financial", "Milestones"),
      p7: _("brand-content", "Content tracker"),
    },
    Bs = I.slug,
    xu = `p2p-roadmap:${Bs}:v1`,
    bm = 1,
    km = '<script type="application/json" id="p2p-state">',
    jm = "<\/script>",
    Fs = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  function yu() {
    return {
      schema: bm,
      student: Bs,
      updatedAt: 0,
      portalSavedAt: 0,
      links: { ...mu },
      mission: fu,
      checks: {},
      priorities: am.map((e, t) => ({ id: `p${t + 1}`, text: e, done: !1 })),
      sessions: {},
      notes: {},
      programNotes: "",
      content: [
        {
          id: "content-first",
          idea: `${I.firstVideo} — BTS vs. Results`,
          pillar: Fr[0],
          ref: "",
          date: "",
          status: "Idea",
          link: "",
          views: "",
          inquiries: "",
          notes: "First planned content assignment.",
        },
      ],
      weeks: {},
      followers: { current: "", history: [] },
      deals: [],
      fin: { m3500: { achieved: !1, dealId: "" }, m5000: { achieved: !1, dealId: "" } },
      ms: {},
      custom: [],
      meta: {},
    };
  }
  function Yt(e) {
    const t = yu();
    if (!e || typeof e != "object") return t;
    const n = { ...t, ...e };
    for (const s of ["links", "followers", "fin"]) n[s] = { ...t[s], ...(e[s] || {}) };
    for (const s of ["program", "vault"]) (!n.links[s] || (lm[s] || []).includes(n.links[s])) && (n.links[s] = mu[s]);
    ((n.fin.m3500 = { ...t.fin.m3500, ...(n.fin.m3500 || {}) }), (n.fin.m5000 = { ...t.fin.m5000, ...(n.fin.m5000 || {}) }));
    for (const s of ["priorities", "content", "deals", "custom"]) Array.isArray(n[s]) || (n[s] = t[s]);
    for (const s of ["checks", "sessions", "notes", "weeks", "ms", "meta"]) (!n[s] || typeof n[s] != "object") && (n[s] = {});
    return (typeof n.mission != "string" && (n.mission = fu), Array.isArray(n.followers.history) || (n.followers.history = []), n);
  }
  function Nm() {
    try {
      const e = localStorage.getItem(xu);
      return e ? JSON.parse(e) : null;
    } catch {
      return null;
    }
  }
  function Go(e) {
    try {
      return (localStorage.setItem(xu, JSON.stringify(e)), !0);
    } catch {
      return !1;
    }
  }
  function Sm() {
    try {
      const e = document.getElementById("p2p-state"),
        t = e ? JSON.parse(e.textContent || "null") : null;
      return t && t.student === Bs ? t : null;
    } catch {
      return null;
    }
  }
  const Cm = (() => {
    const e = document.getElementById("root");
    return e ? e.outerHTML : '<div id="root" data-keep></div>';
  })();
  function Em(e) {
    const t = (l) => [...l.children].filter((a) => a.hasAttribute("data-keep")),
      n = t(document.head).map((l) => l.outerHTML).join(`
`),
      s = t(document.body)
        .filter((l) => l.id !== "root" && l.id !== "p2p-state")
        .map((l) => l.outerHTML).join(`
`),
      r = JSON.stringify(e).replace(/</g, "\\u003c");
    return (
      `<!DOCTYPE html>
<html lang="en">
<head>
` +
      n +
      `
</head>
<body>
` +
      Cm +
      `
` +
      km.replace("<script", "<script data-keep") +
      r +
      jm +
      `
` +
      s +
      `
</body>
</html>
`
    );
  }
  const Qi = (e) => String(e).padStart(2, "0"),
    hr = (e) => `${e.getFullYear()}-${Qi(e.getMonth() + 1)}-${Qi(e.getDate())}`;
  function wu(e) {
    const [t, n, s] = e.split("-").map(Number);
    return new Date(t, n - 1, s);
  }
  function Pm(e = new Date()) {
    const t = new Date(e.getFullYear(), e.getMonth(), e.getDate());
    return (t.setDate(t.getDate() + ((7 - t.getDay()) % 7)), hr(t));
  }
  const Ws = () => Pm(new Date());
  function _n(e) {
    const t = wu(e),
      n = new Date(t);
    n.setDate(t.getDate() - 6);
    const s = (r) => r.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    return `${s(n)} – ${s(t)}`;
  }
  function Rl(e, t) {
    const n = wu(e);
    return (n.setDate(n.getDate() + 7 * t), hr(n));
  }
  function ms() {
    return { published: !1, link: "", checks: {}, report: {}, reflection: {}, savedAt: 0 };
  }
  const tt = (e) => (Number.isFinite(e) ? e : 0).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }),
    we = (e) => {
      const t = parseFloat(String(e ?? "").replace(/[^0-9.-]/g, ""));
      return Number.isFinite(t) ? t : 0;
    },
    Vn = (e) => (typeof e == "string" && /^https:\/\/[^\s]+$/i.test(e.trim()) ? e.trim() : ""),
    Tm = It.slice(0, 3).flatMap((e) => e.ids),
    Dm = It.slice(3).flatMap((e) => e.ids);
  function Mm(e) {
    const t = e.checks,
      n = Zn.filter((g) => t[g]).length,
      s = $e.filter((g) => {
        var E;
        return (E = e.sessions[g.n]) == null ? void 0 : E.done;
      }).length,
      r =
        $e.find((g) => {
          var E;
          return !((E = e.sessions[g.n]) != null && E.done);
        }) || null,
      l = e.content.find((g) => g.id === "content-first"),
      a = (l == null ? void 0 : l.status) === "Published",
      o = Ws(),
      c = (g) => {
        var R;
        if (g === "acc-mod13") return Tm.every((Y) => t[Y]);
        if (g === "acc-mod46") return Dm.every((Y) => t[Y]);
        if (g === "acc-all19") return n === Zn.length;
        if (g === "brand-first") return a;
        const E = /^wk-(\d{4}-\d{2}-\d{2})-(\d+)$/.exec(g);
        if (E) {
          const Y = e.weeks[E[1]];
          return E[2] === "0" ? !!(Y != null && Y.published) : !!((R = Y == null ? void 0 : Y.checks) != null && R[E[2]]);
        }
        return !!t[g];
      },
      d = [...new Set(Bn.flatMap((g) => g.tasks.map((E) => E.id)))],
      f = d.filter(c).length,
      u = Ma.filter((g) => c(g.id)).length,
      h = e.deals.filter((g) => _a.includes(g.status)),
      x = h.reduce((g, E) => g + we(E.value), 0),
      y = e.deals.reduce((g, E) => g + we(E.collected), 0),
      b = h.reduce((g, E) => g + Math.max(0, we(E.value) - we(E.collected)), 0),
      N = h.reduce((g, E) => g + we(E.value) - (String(E.actExp ?? "").trim() !== "" ? we(E.actExp) : we(E.estExp)), 0),
      m = h.length ? x / h.length : 0,
      p = we(e.followers.current) || 0,
      v = {
        lessons: n === Zn.length,
        homework: !!t["prog-homework"],
        sessions: s === $e.length,
        m3500: !!e.fin.m3500.achieved,
        m5000: !!e.fin.m5000.achieved,
        first: a,
        followers: p >= I.followersTarget,
      },
      w = (g) => (g.auto ? v[g.auto] : !!e.ms[g.id]),
      k = pr.flatMap((g) => g.items),
      S = k.filter(w).length,
      T = n === Zn.length && !!t["prog-homework"];
    return {
      isDone: c,
      lessonsDone: n,
      lessonsTotal: Zn.length,
      sessionsDone: s,
      nextSession: r,
      firstDone: a,
      wk: o,
      accDone: f,
      accTotal: d.length,
      extrasDone: u,
      educationReady: T,
      closed: h,
      contracted: x,
      collected: y,
      outstanding: b,
      grossProfit: N,
      avgDeal: m,
      followers: p,
      msDone: w,
      milestonesDone: S,
      milestonesTotal: k.length,
    };
  }
  const bu = ["Business Accelerator", "Program Completion", "Mentorship Session", "Personal Brand", "Weekly", "Mentor Assignment"];
  function Aa(e, t) {
    const n = [],
      s = new Set(),
      r = (a) => {
        if (s.has(a.id)) return;
        s.add(a.id);
        const o = e.meta[a.id] || {};
        n.push({ ...a, priority: o.priority || a.priority, deadline: o.deadline || "", notes: o.notes || "", done: t.isDone(a.id) });
      };
    (Bn.forEach((a) =>
      a.tasks.forEach((o) => {
        const c = o.id.startsWith("prog-");
        r({
          id: o.id,
          title: c ? Ma.find((d) => d.id === o.id).title + "." : o.t,
          desc: c ? "Required before Session 01." : `Business Accelerator · Day ${Qi(a.n)} — ${a.title}`,
          session: 0,
          month: 0,
          category: c || o.derive ? "Program Completion" : "Business Accelerator",
          priority: "High",
          derived: !!o.derive,
          view: o.derive ? "program" : "accelerator",
        });
      }),
    ),
      $e.forEach((a) =>
        a.assignments.forEach((o) =>
          r({
            id: o.id,
            title: o.t,
            desc: `Session ${Qi(a.n)} — ${a.title}`,
            session: a.n,
            month: a.month,
            category: o.id === "brand-first" ? "Personal Brand" : "Mentorship Session",
            priority: o.id === "brand-first" ? "High" : "Medium",
            view: "roadmap",
          }),
        ),
      ));
    const l = t.wk;
    return (
      hn.forEach((a, o) =>
        r({
          id: `wk-${l}-${o}`,
          title: a,
          desc: `Weekly · ${_n(l)}`,
          session: t.sessionsDone,
          month: null,
          category: "Weekly",
          priority: o === 0 ? "High" : "Medium",
          weekly: !0,
          view: "weekly",
        }),
      ),
      e.custom.forEach((a) => {
        var o;
        return r({
          id: a.id,
          title: a.title,
          desc: a.desc || "Added by David",
          session: Number(a.session) || 0,
          month: ((o = $e.find((c) => c.n === Number(a.session))) == null ? void 0 : o.month) ?? 0,
          category: a.category || "Mentor Assignment",
          priority: a.priority || "Medium",
          custom: !0,
        });
      }),
      n
    );
  }
  const ku = C.createContext(null),
    Ra = "ot-rm",
    _s = "ot-rm-token",
    Bt = { get: () => P.api.token(), set() {}, del() {} },
    We = !0;
  const Ol = (e, t) => P.api.request(e, t);
  async function ju() {
    P.api.expired();
    throw new Error("signed out");
  }
  async function Xo(e, t) {
    let n = await Ol(e, t);
    return (n.status === 401 && (await ju(), (n = await Ol(e, t))), n);
  }
  let Nu = async () => !0;
  async function Su() {
    var t;
    (!(await Nu()) &&
      !(
        (t = P.api.confirm) != null &&
        t.call(
          window,
          "Some changes have not reached the portal yet. They are kept on this device and will save next time you sign in here. Sign out anyway?",
        )
      )) ||
      P.api.signOut();
  }
  const pn = (e) => `p2p-roadmap:${Bs}:unsynced:${e}`,
    _m = (e) => {
      try {
        return JSON.parse(localStorage.getItem(e) || "null");
      } catch {
        return null;
      }
    },
    es = (e, t) => {
      try {
        t == null ? localStorage.removeItem(e) : localStorage.setItem(e, JSON.stringify(t));
      } catch {}
    };
  function Am({ children: e }) {
    const [t, n] = C.useState(() => {
        const M = Nm(),
          B = Sm(),
          z = M && B ? ((M.updatedAt || 0) >= (B.updatedAt || 0) ? M : B) : M || B;
        return Yt(z);
      }),
      [s, r] = C.useState(We ? null : "admin"),
      [l, a] = C.useState({ status: We ? "loading" : "local", message: "" }),
      [o, c] = C.useState({ status: "checking", api: null, message: "" }),
      [d, f] = C.useState(!0),
      u = C.useRef(!0),
      h = C.useRef(null),
      x = C.useRef(0),
      y = C.useRef(0),
      b = C.useRef(null),
      N = C.useRef(t);
    N.current = t;
    const m = C.useRef(s);
    m.current = s;
    const p = C.useRef(0);
    (C.useEffect(() => {
      !We || !m.current || (x.current !== y.current && es(pn(m.current), { state: t, base: p.current }));
    }, [t]),
      C.useEffect(() => {
        if (u.current) {
          u.current = !1;
          return;
        }
        f(Go(t));
      }, [t]),
      C.useEffect(() => {
        if (We) return;
        let M = !0;
        const B = window.claude && typeof window.claude.use == "function" ? window.claude.use("artifact") : Promise.resolve(null);
        return (
          Promise.resolve(B)
            .then((z) => {
              M && c({ status: z ? "ready" : "unavailable", api: z, message: "" });
            })
            .catch(() => {
              M && c({ status: "unavailable", api: null, message: "" });
            }),
          () => {
            M = !1;
          }
        );
      }, []));
    const v = C.useRef(null),
      w = C.useCallback((...M) => v.current(...M), []),
      k = C.useCallback(async (M) => {
        var B;
        try {
          M && !Bt.get(_s) && r(await ju());
          const z = await Xo("/api/students/state?student=" + Bs);
          if (z.status !== 200) throw new Error("state");
          if ((r(z.body.role), x.current !== y.current && !M)) return;
          ((h.current = z.body.etag), (p.current = ((B = z.body.state) == null ? void 0 : B.updatedAt) || 0));
          const F = M ? _m(pn(z.body.role)) : null;
          if (F != null && F.state && (z.body.role === "student" || (F.base || 0) === p.current)) {
            (n(Yt(F.state)),
              (x.current = y.current + 1),
              a({ status: "saving", message: "Saving changes from your last visit…" }),
              setTimeout(() => w(), 50));
            return;
          }
          (F && es(pn(z.body.role), null), z.body.state ? n(Yt(z.body.state)) : M && n(Yt(null)), a({ status: "saved", message: "" }));
        } catch {
          (M && r((z) => z || "student"),
            a({ status: "offline", message: "Can't reach the portal right now. Changes are kept on this device until it reconnects." }));
        }
      }, []);
    ((v.current = async () => {
      var B, z;
      clearTimeout(b.current);
      const M = x.current;
      if (M !== y.current) {
        a({ status: "saving", message: "" });
        try {
          const F = await Xo("/api/students/state?student=" + Bs, {
            method: "PUT",
            body: JSON.stringify({ state: N.current, etag: h.current }),
          });
          if (F.status === 200)
            ((h.current = F.body.etag),
              (p.current = ((B = F.body.state) == null ? void 0 : B.updatedAt) || p.current),
              (y.current = M),
              x.current === M && es(pn(m.current), null),
              x.current === M && n(Yt(F.body.state)),
              a({ status: x.current === M ? "saved" : "saving", message: "" }),
              x.current !== M && (b.current = setTimeout(() => w(), 400)));
          else if (F.status === 409) {
            if (m.current === "student") {
              ((h.current = F.body.etag),
                (p.current = ((z = F.body.state) == null ? void 0 : z.updatedAt) || p.current),
                (b.current = setTimeout(() => w(), 50)));
              return;
            }
            (es(pn(m.current), null),
              (h.current = F.body.etag),
              (y.current = x.current),
              n(Yt(F.body.state)),
              a({
                status: "saved",
                message:
                  "The portal was updated from another device, so this page refreshed to the latest version. Check your last change is still there.",
              }));
          } else throw new Error(String(F.status));
        } catch {
          (a({ status: "offline", message: "Couldn't save to the portal. Your changes are kept on this device and will retry." }),
            (b.current = setTimeout(() => w(), 8e3)));
        }
      }
    }),
      C.useEffect(() => {
        if (!We) return;
        k(!0);
        const M = () => {
          x.current === y.current && k(!1);
        };
        window.addEventListener("focus", M);
        const B = () => {
            if (x.current !== y.current) {
              clearTimeout(b.current);
              try {
                const F = Bt.get(_s);
                P.api
                  .fetch("/api/students/state?student=" + Bs, {
                    method: "PUT",
                    keepalive: !0,
                    headers: { "content-type": "application/json", ...(F ? { authorization: "Bearer " + F } : {}) },
                    body: JSON.stringify({ state: N.current, etag: h.current }),
                  })
                  .then((Te) => (Te.ok ? Te.json() : null))
                  .then((Te) => {
                    Te != null && Te.ok && ((h.current = Te.etag), (y.current = x.current), es(pn(m.current), null));
                  })
                  .catch(() => {});
              } catch {}
            }
          },
          z = () => {
            document.visibilityState === "hidden" && B();
          };
        return (
          document.addEventListener("visibilitychange", z),
          window.addEventListener("pagehide", B),
          (Nu = async () => {
            for (let F = 0; F < 3 && x.current !== y.current; F++) await v.current();
            return x.current === y.current;
          }),
          () => {
            (window.removeEventListener("focus", M),
              document.removeEventListener("visibilitychange", z),
              window.removeEventListener("pagehide", B));
          }
        );
      }, [k, w]));
    const S = C.useCallback(
        (M) => {
          (n((B) => {
            const z = structuredClone(B);
            return (M(z), (z.updatedAt = Date.now()), z);
          }),
            We && ((x.current += 1), clearTimeout(b.current), (b.current = setTimeout(() => w(), 700))));
        },
        [w],
      ),
      T = C.useCallback(
        (M) =>
          S((B) => {
            var F, Te;
            const z = /^wk-(\d{4}-\d{2}-\d{2})-(\d+)$/.exec(M);
            if (z) {
              const P = (F = B.weeks)[(Te = z[1])] || (F[Te] = ms());
              z[2] === "0" ? (P.published = !P.published) : (P.checks[z[2]] = !P.checks[z[2]]);
              return;
            }
            if (M === "brand-first") {
              const P = B.content.find((O) => O.id === "content-first");
              P && (P.status = P.status === "Published" ? "Ready to publish" : "Published");
              return;
            }
            M === "acc-mod13" || M === "acc-mod46" || M === "acc-all19" || (B.checks[M] = !B.checks[M]);
          }),
        [S],
      ),
      g = C.useCallback(async () => {
        if (o.api) {
          c((M) => ({ ...M, status: "saving", message: "" }));
          try {
            const M = { ...t, portalSavedAt: Date.now() };
            (Go(M), await o.api.publish(Em(M)), c((B) => ({ ...B, status: "ready", message: "Saved to the portal." })));
          } catch (M) {
            const B = (M == null ? void 0 : M.code) || (M == null ? void 0 : M.name) || "",
              z = /not_writer|not_granted/.test(String(B) + String(M == null ? void 0 : M.message))
                ? "This view is read-only. Progress is saved on this device."
                : /conflict/.test(String(B) + String(M == null ? void 0 : M.message))
                  ? "Someone else saved first. The page reloaded to their version."
                  : "Could not save to the portal. Progress is still saved on this device.";
            c((F) => ({ ...F, status: "ready", message: z }));
          }
        }
      }, [o.api, t]),
      E = C.useCallback(
        (M) =>
          S((B) => {
            const z = Yt(M);
            for (const F of Object.keys(B)) delete B[F];
            Object.assign(B, z);
          }),
        [S],
      ),
      R = C.useMemo(() => Mm(t), [t]),
      Y = s === "admin",
      Vt = C.useMemo(
        () => ({
          state: t,
          d: R,
          update: S,
          toggle: T,
          portal: o,
          saveToPortal: g,
          replaceAll: E,
          localOk: d,
          role: s,
          isAdmin: Y,
          sync: l,
        }),
        [t, R, S, T, o, g, E, d, s, Y, l],
      );
    return We && s === null
      ? i.jsx("div", {
          style: {
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            color: "#8d93a1",
            font: "500 12px/1.4 'JetBrains Mono',monospace",
            letterSpacing: ".08em",
            textTransform: "uppercase",
          },
          children: "Signing you in…",
        })
      : i.jsx(ku.Provider, { value: Vt, children: e });
  }
  const U = () => C.useContext(ku),
    oe = (e, t) => (t ? Math.round((e / t) * 100) : 0),
    A = (e) => String(e).padStart(2, "0");
  function J(e) {
    if (window.location.hash === "#" + e) {
      const [, ...t] = e.split("-"),
        n = t.length && document.getElementById(t.join("-"));
      n
        ? (n.tagName === "DETAILS" && (n.open = !0), n.scrollIntoView({ behavior: "smooth", block: "start" }))
        : window.scrollTo({ top: 0 });
      return;
    }
    ((window.location.hash = e), e.includes("-") || window.scrollTo({ top: 0 }));
  }
  function Cu(e) {
    const t = /^wk-\d{4}-\d{2}-\d{2}-(\d+)$/.exec(e);
    return t ? wm[Number(t[1])] : ym[e];
  }
  function zl({ link: e, className: t = "" }) {
    const { state: n } = U();
    if (!e) return null;
    const s = `inline-flex items-center gap-1 label-sm text-volt-hi hover:text-fg ${t}`;
    if (e.ext) {
      const l = Vn(n.links[e.ext]);
      return l ? i.jsxs("a", { href: l, target: "_blank", rel: "noopener noreferrer", className: s, children: [e.label, " ↗"] }) : null;
    }
    return window.location.hash.slice(1).split("-")[0] === e.to.split("-")[0] && !e.to.includes("-")
      ? null
      : i.jsxs("button", { type: "button", onClick: () => J(e.to), className: s, children: [e.label, " →"] });
  }
  const Z = {
    check: (e) =>
      i.jsx("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 16 16",
        fill: "none",
        "aria-hidden": "true",
        ...e,
        children: i.jsx("path", {
          d: "M3.5 8.5l3 3 6-7",
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          strokeLinejoin: "round",
        }),
      }),
    plus: (e) =>
      i.jsx("svg", {
        width: "12",
        height: "12",
        viewBox: "0 0 12 12",
        "aria-hidden": "true",
        ...e,
        children: i.jsx("path", { d: "M6 1v10M1 6h10", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" }),
      }),
    arrow: (e) =>
      i.jsx("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 18 18",
        fill: "none",
        "aria-hidden": "true",
        ...e,
        children: i.jsx("path", {
          d: "M3 9h11m-4-4.5L14.5 9 10 13.5",
          stroke: "currentColor",
          strokeWidth: "2",
          strokeLinecap: "round",
          strokeLinejoin: "round",
        }),
      }),
    ext: (e) =>
      i.jsx("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 16 16",
        fill: "none",
        "aria-hidden": "true",
        ...e,
        children: i.jsx("path", {
          d: "M9 3h4v4M13 3L7 9M11 9.5V13H3V5h3.5",
          stroke: "currentColor",
          strokeWidth: "1.6",
          strokeLinecap: "round",
          strokeLinejoin: "round",
        }),
      }),
    menu: (e) =>
      i.jsx("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 16 16",
        fill: "none",
        "aria-hidden": "true",
        ...e,
        children: i.jsx("path", { d: "M2 4h12M2 8h12M2 12h12", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" }),
      }),
    lock: (e) =>
      i.jsxs("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 16 16",
        fill: "none",
        "aria-hidden": "true",
        ...e,
        children: [
          i.jsx("rect", { x: "3", y: "7", width: "10", height: "7", rx: "2", stroke: "currentColor", strokeWidth: "1.6" }),
          i.jsx("path", { d: "M5.5 7V5a2.5 2.5 0 015 0v2", stroke: "currentColor", strokeWidth: "1.6" }),
        ],
      }),
    x: (e) =>
      i.jsx("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 14 14",
        fill: "none",
        "aria-hidden": "true",
        ...e,
        children: i.jsx("path", { d: "M3 3l8 8M11 3l-8 8", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" }),
      }),
    up: (e) =>
      i.jsx("svg", {
        width: "12",
        height: "12",
        viewBox: "0 0 12 12",
        fill: "none",
        "aria-hidden": "true",
        ...e,
        children: i.jsx("path", { d: "M3 7.5l3-3 3 3", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }),
      }),
    down: (e) =>
      i.jsx("svg", {
        width: "12",
        height: "12",
        viewBox: "0 0 12 12",
        fill: "none",
        "aria-hidden": "true",
        ...e,
        children: i.jsx("path", { d: "M3 4.5l3 3 3-3", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }),
      }),
    info: (e) =>
      i.jsxs("svg", {
        width: "18",
        height: "18",
        viewBox: "0 0 18 18",
        fill: "none",
        "aria-hidden": "true",
        ...e,
        children: [
          i.jsx("circle", { cx: "9", cy: "9", r: "7.5", stroke: "currentColor", strokeWidth: "1.6" }),
          i.jsx("path", { d: "M9 8v5M9 5.2v.1", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" }),
        ],
      }),
  };
  function Ce({ on: e }) {
    return i.jsx("span", {
      className: `flex-none w-6 h-6 rounded-[7px] grid place-items-center border transition-colors ${e ? "bg-volt border-volt text-white" : "border-dim text-transparent group-hover:border-mute"}`,
      children: i.jsx(Z.check, {}),
    });
  }
  function wt({ id: e, children: t, sub: n, derived: s, noLink: r }) {
    const { d: l, toggle: a } = U(),
      o = l.isDone(e),
      c = r ? null : Cu(e);
    return s
      ? i.jsxs("div", {
          className: "flex gap-3 items-start py-2.5",
          children: [
            i.jsx(Ce, { on: o }),
            i.jsxs("div", {
              className: "flex-1",
              children: [
                i.jsx("span", { className: o ? "text-mute line-through decoration-dim" : "", children: t }),
                i.jsx("span", {
                  className: "block mt-0.5 text-[13px] text-mute",
                  children: "Checks itself off as you mark lessons watched.",
                }),
                !o && i.jsx(zl, { link: c || { to: "watch", label: "Watch the lessons" }, className: "mt-1" }),
              ],
            }),
          ],
        })
      : i.jsxs("div", {
          className: "py-2.5",
          children: [
            i.jsxs("button", {
              type: "button",
              role: "checkbox",
              "aria-checked": o,
              onClick: () => a(e),
              className: "group w-full flex gap-3 items-start text-left",
              children: [
                i.jsx(Ce, { on: o }),
                i.jsxs("span", {
                  className: "flex-1",
                  children: [
                    i.jsx("span", { className: `transition-colors ${o ? "text-mute line-through decoration-dim" : ""}`, children: t }),
                    n && i.jsx("span", { className: "block mt-0.5 text-[13px] text-mute", children: n }),
                  ],
                }),
              ],
            }),
            c && !o && i.jsx("div", { className: "pl-9 mt-1", children: i.jsx(zl, { link: c }) }),
          ],
        });
  }
  function He({ value: e, className: t = "" }) {
    return i.jsx("div", {
      className: `bar ${t}`,
      role: "progressbar",
      "aria-valuenow": e,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      children: i.jsx("i", { style: { width: `${Math.max(0, Math.min(100, e))}%` } }),
    });
  }
  function Oa({ value: e, size: t = 64, label: n }) {
    const s = (t - 8) / 2,
      r = 2 * Math.PI * s;
    return i.jsxs("div", {
      className: "relative flex-none",
      style: { width: t, height: t },
      "aria-label": n,
      children: [
        i.jsxs("svg", {
          width: t,
          height: t,
          className: "-rotate-90",
          children: [
            i.jsx("circle", { cx: t / 2, cy: t / 2, r: s, stroke: "var(--raise)", strokeWidth: "6", fill: "none" }),
            i.jsx("circle", {
              cx: t / 2,
              cy: t / 2,
              r: s,
              stroke: "var(--volt)",
              strokeWidth: "6",
              fill: "none",
              strokeLinecap: "round",
              strokeDasharray: r,
              strokeDashoffset: r * (1 - e / 100),
              style: { transition: "stroke-dashoffset .5s" },
            }),
          ],
        }),
        i.jsxs("span", { className: "absolute inset-0 grid place-items-center font-mono text-[12px] font-bold", children: [e, "%"] }),
      ],
    });
  }
  function Ge({ eyebrow: e, title: t, em: n, lede: s, children: r }) {
    return i.jsx("header", {
      className: "hero-glow border-b border-line",
      children: i.jsxs("div", {
        className: "max-w-[1040px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-8 sm:pb-10",
        children: [
          i.jsxs("span", {
            className:
              "inline-flex items-center gap-2.5 font-mono text-[12px] font-medium uppercase tracking-[.08em] bg-char/70 border border-line rounded-full py-2 pl-3 pr-3.5",
            children: [i.jsx("span", { className: "rec", "aria-hidden": "true" }), e],
          }),
          i.jsxs("h1", {
            className: "h1 mt-5",
            children: [t, n && i.jsxs(i.Fragment, { children: [i.jsx("br", {}), i.jsx("em", { children: n })] })],
          }),
          s && i.jsx("p", { className: "mt-5 text-[18px] font-semibold leading-snug max-w-[42rem]", children: s }),
          r,
        ],
      }),
    });
  }
  const de = ({ children: e, className: t = "" }) => i.jsx("div", { className: `max-w-[1040px] mx-auto px-5 sm:px-8 ${t}`, children: e });
  function q({ label: e, title: t, children: n, right: s, className: r = "", id: l }) {
    return i.jsx("section", {
      id: l,
      className: `py-8 sm:py-10 border-b border-line scroll-mt-16 ${r}`,
      children: i.jsxs(de, {
        children: [
          i.jsxs("div", {
            className: "flex flex-wrap items-end justify-between gap-3 mb-5",
            children: [
              i.jsxs("div", {
                children: [
                  e && i.jsx("span", { className: "label", children: e }),
                  t && i.jsx("h2", { className: "h2 mt-2", children: t }),
                ],
              }),
              s,
            ],
          }),
          n,
        ],
      }),
    });
  }
  function he({ value: e, label: t, blue: n, sub: s, children: r, onClick: l }) {
    const a = l ? "button" : "div";
    return i.jsxs(a, {
      type: l ? "button" : void 0,
      onClick: l,
      className: `text-left p-[18px] flex flex-col ${n ? "card-blue" : "card"} ${l ? "hover:border-dim transition-colors" : ""}`,
      children: [
        i.jsx("b", {
          className: `block font-display font-bold text-[clamp(28px,4vw,38px)] leading-none whitespace-nowrap ${n ? "text-volt-hi" : ""}`,
          children: e,
        }),
        i.jsx("span", { className: "label-sm mt-2", children: t }),
        r,
        s && i.jsx("span", { className: "mt-auto pt-3 text-[13px] text-mute", children: s }),
      ],
    });
  }
  function Eu({ n: e, title: t, gist: n, right: s, open: r, children: l, id: a, onToggle: o }) {
    return i.jsxs("details", {
      id: a,
      open: r,
      onToggle: o,
      className: "card overflow-hidden scroll-mt-24",
      children: [
        i.jsxs("summary", {
          className: "p-4 sm:p-5 grid grid-cols-[auto_1fr_auto] gap-4 items-center",
          children: [
            e != null ? i.jsx("span", { className: "num-n", children: e }) : i.jsx("span", {}),
            i.jsxs("span", {
              className: "min-w-0",
              children: [
                i.jsx("span", { className: "h3 block", children: t }),
                n && i.jsx("span", { className: "block mt-1.5 text-[14px] text-mute leading-snug", children: n }),
              ],
            }),
            i.jsxs("span", {
              className: "flex items-center gap-3",
              children: [
                s,
                i.jsx("span", {
                  className: "pm w-9 h-9 rounded-full border border-line grid place-items-center flex-none",
                  children: i.jsx(Z.plus, {}),
                }),
              ],
            }),
          ],
        }),
        i.jsx("div", { className: "px-4 sm:px-5 pb-5 border-t border-line pt-4", children: l }),
      ],
    });
  }
  function Pu({ tabs: e, value: t, onChange: n }) {
    return i.jsx("div", {
      className: "scroll-x -mx-1 px-1",
      role: "tablist",
      children: i.jsx("div", {
        className: "flex gap-2 w-max",
        children: e.map(([s, r]) =>
          i.jsx(
            "button",
            {
              role: "tab",
              "aria-selected": t === s,
              type: "button",
              onClick: () => n(s),
              className: `chip whitespace-nowrap ${t === s ? "chip-on" : ""}`,
              children: r,
            },
            s,
          ),
        ),
      }),
    });
  }
  function V({ label: e, children: t, hint: n }) {
    return i.jsxs("label", {
      className: "block",
      children: [
        i.jsx("span", { className: "label-sm block mb-1.5", children: e }),
        t,
        n && i.jsx("span", { className: "block mt-1 text-[12px] text-mute", children: n }),
      ],
    });
  }
  function As({ children: e, blue: t = !0 }) {
    return i.jsxs("div", {
      className: `flex gap-3.5 items-start p-4 sm:px-5 text-[15px] leading-normal rounded-card ${t ? "bg-volt-soft border border-volt" : "card"}`,
      children: [i.jsx(Z.info, { className: "flex-none mt-0.5 text-volt-hi" }), i.jsx("div", { children: e })],
    });
  }
  function nn({ which: e, label: t, className: n = "btn", compact: s }) {
    const { state: r } = U(),
      [l, a] = C.useState(!1),
      o = Vn(r.links[e]),
      c = e === "vault" ? "The Vault" : "the Passion to Profit platform";
    return o
      ? i.jsxs("a", { href: o, target: "_blank", rel: "noopener noreferrer", className: n, children: [t, i.jsx(Z.ext, {})] })
      : i.jsxs("span", {
          className: s ? "inline-flex flex-col" : "inline-flex flex-col gap-2",
          children: [
            i.jsxs("button", {
              type: "button",
              className: n,
              onClick: () => a((d) => !d),
              "aria-expanded": l,
              children: [t, i.jsx(Z.lock, {})],
            }),
            l &&
              i.jsxs("span", {
                className: "text-[13px] text-mute max-w-[22rem] mt-2",
                children: [
                  "Access to ",
                  c,
                  " is pending. David will add the link here once it's ready. Use ",
                  i.jsx("b", { className: "text-fg font-medium", children: "Portal settings" }),
                  " in the sidebar to add it.",
                ],
              }),
          ],
        });
  }
  function za({ which: e }) {
    const { state: t } = U(),
      n = Vn(t.links[e]);
    return i.jsxs("span", {
      className: `label-sm inline-flex items-center gap-1.5 whitespace-nowrap flex-none ${n ? "text-volt-hi" : ""}`,
      children: [
        i.jsx("span", { className: `w-1.5 h-1.5 rounded-full ${n ? "bg-volt" : "bg-dim"}` }),
        n ? "Link connected" : "Link pending",
      ],
    });
  }
  function zm() {
    const { d: e, state: t } = U(),
      n = e.followers,
      s = [
        ["Student", I.name],
        ["Mentor", I.mentor],
        ["Creative agency", P.profile.agency || "To be added"],
        ["Program", I.program],
        ["Duration", I.duration],
        ["Private sessions", "12 calls"],
        ["Session length", I.sessionLength],
        ["Total mentorship", I.totalHours],
        ["Frequency", I.frequency],
        ["Onboarding", I.onboarding],
      ];
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(Ge, {
          eyebrow: "Private mentorship · Roadmap to Success",
          title: "Welcome,",
          em: `${I.first}.`,
          lede: I.tagline,
          children: i.jsx(Im, {}),
        }),
        i.jsx($m, {}),
        i.jsx(q, {
          label: "Where you stand",
          title: "Progress",
          children: i.jsxs("div", {
            className: "grid grid-cols-2 lg:grid-cols-3 gap-3",
            children: [
              i.jsx(he, {
                value: `${e.sessionsDone}/12`,
                label: "Mentorship sessions completed",
                onClick: () => J("schedule"),
                children: i.jsx(He, { className: "mt-4", value: oe(e.sessionsDone, 12) }),
              }),
              i.jsx(he, {
                value: `${e.lessonsDone}/19`,
                label: "Video lessons completed",
                onClick: () => J("program"),
                children: i.jsx(He, { className: "mt-4", value: oe(e.lessonsDone, 19) }),
              }),
              i.jsx(he, { value: tt(I.previousDeal), label: "Previous highest independent deal" }),
              i.jsx(he, {
                value: tt(I.deal1),
                label: "First deal milestone",
                blue: t.fin.m3500.achieved,
                sub: t.fin.m3500.achieved ? "Achieved" : "Target · Month 01",
                onClick: () => J("financial"),
              }),
              i.jsx(he, {
                value: tt(I.deal2),
                label: "Second deal milestone",
                blue: t.fin.m5000.achieved,
                sub: t.fin.m5000.achieved ? "Achieved" : "Target · Month 02",
                onClick: () => J("financial"),
              }),
              i.jsx(he, {
                value: P.short(n || I.followersStart),
                label: n
                  ? `${I.platform} followers · target ${P.short(I.followersTarget)}`
                  : `${I.platform} · ${P.short(I.followersStart)} to ${P.short(I.followersTarget)} target`,
                onClick: () => J("brand"),
                children: i.jsx(He, {
                  className: "mt-4",
                  value: oe(Math.max(0, (n || I.followersStart) - I.followersStart), I.followersTarget - I.followersStart),
                }),
              }),
            ],
          }),
        }),
        i.jsx("section", {
          className: "py-8 sm:py-10 border-b border-line",
          children: i.jsxs(de, {
            className: "grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-4",
            children: [
              i.jsx(Wm, {}),
              i.jsxs("div", {
                className: "flex flex-col gap-4",
                children: [
                  i.jsx(Fm, {}),
                  i.jsxs("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4",
                    children: [
                      i.jsx(Jo, {
                        which: "program",
                        title: "Passion to Profit Program",
                        body: "Access the existing educational platform and complete the 19 required video lessons.",
                        cta: "Open the course site",
                      }),
                      i.jsx(Jo, {
                        which: "vault",
                        title: "The Vault",
                        body: "Access all creative agency essentials, business templates and resources.",
                        cta: "Access The Vault",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
        i.jsxs(q, {
          label: "Roadmap overview",
          title: "Your roadmap",
          children: [
            i.jsx("p", {
              className: "-mt-2 mb-5 text-[15px] text-mute max-w-[46rem]",
              children:
                "Planned at about one call every two weeks, which covers the roadmap in roughly six months. You have a full year to use all 12 calls, so the pace can follow your progress and client work.",
            }),
            i.jsx(Um, {}),
          ],
        }),
        i.jsx(q, {
          label: "Roadmap to Success",
          title: "Success milestones",
          right: i.jsx("a", { href: "#milestones", className: "chip", children: "View all 20" }),
          children: i.jsxs("div", {
            className: "card p-5 grid md:grid-cols-[auto_minmax(0,1fr)] gap-6 items-center",
            children: [
              i.jsxs("div", {
                className: "flex items-center gap-4",
                children: [
                  i.jsx(Oa, { value: oe(e.milestonesDone, e.milestonesTotal), size: 84, label: "Milestones complete" }),
                  i.jsxs("div", {
                    children: [
                      i.jsxs("b", {
                        className: "font-display text-[34px] leading-none",
                        children: [e.milestonesDone, "/", e.milestonesTotal],
                      }),
                      i.jsx("span", { className: "label-sm block mt-1.5", children: "Milestones completed" }),
                    ],
                  }),
                ],
              }),
              i.jsx("div", {
                className: "grid sm:grid-cols-2 lg:grid-cols-5 gap-4",
                children: pr.map((r) => {
                  const l = r.items.filter(e.msDone).length;
                  return i.jsxs(
                    "div",
                    {
                      children: [
                        i.jsxs("div", {
                          className: "flex justify-between gap-2",
                          children: [
                            i.jsx("span", { className: "text-[14px] font-semibold", children: r.title }),
                            i.jsxs("span", { className: "font-mono text-[11px] text-mute", children: [l, "/", r.items.length] }),
                          ],
                        }),
                        i.jsx(He, { className: "mt-2", value: oe(l, r.items.length) }),
                      ],
                    },
                    r.title,
                  );
                }),
              }),
            ],
          }),
        }),
        i.jsx(q, {
          label: "About your mentorship",
          title: "Program details",
          children: i.jsx("dl", {
            className: "grid grid-cols-2 md:grid-cols-5 gap-px bg-line border border-line rounded-card overflow-hidden",
            children: s.map(([r, l]) =>
              i.jsxs(
                "div",
                {
                  className: "bg-char px-4 py-3.5",
                  children: [
                    i.jsx("dt", { className: "label-sm", children: r }),
                    i.jsx("dd", { className: "mt-1.5 font-semibold text-[15px] leading-snug", children: l }),
                  ],
                },
                r,
              ),
            ),
          }),
        }),
        i.jsx(q, {
          label: "Your vision",
          title: i.jsxs(i.Fragment, { children: ["Where you're ", i.jsx("em", { children: "going" })] }),
          children: i.jsxs("div", {
            className: "grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-4",
            children: [
              i.jsxs("div", {
                className: "card p-5 sm:p-6 flex flex-col gap-3",
                children: [
                  i.jsx("p", { className: "text-[18px] font-semibold leading-snug", children: I.vision[0] }),
                  i.jsx("p", { className: "text-[#d4d7de]", children: I.vision[1] }),
                  i.jsx("p", { className: "text-mute", children: I.vision[2] }),
                ],
              }),
              i.jsx(Bm, {}),
            ],
          }),
        }),
        i.jsxs(q, {
          label: "How it fits together",
          title: "The Passion to Profit ecosystem",
          children: [
            i.jsx("div", {
              className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-3 relative",
              children: fm.map((r, l) =>
                i.jsxs(
                  "div",
                  {
                    className: `relative p-5 flex flex-col gap-2 ${l === 2 ? "card-blue" : "card"}`,
                    children: [
                      i.jsxs("span", {
                        className: "font-mono text-[11px] font-bold tracking-[.08em] uppercase text-volt-hi",
                        children: [A(l + 1), " · ", r.verb],
                      }),
                      i.jsx("h3", { className: "h3", children: r.name }),
                      i.jsx("p", { className: "text-[15px] text-[#d4d7de]", children: r.body }),
                      i.jsx("p", { className: "text-[14px] text-mute mt-auto pt-2", children: r.role }),
                      l < 3 &&
                        i.jsx("span", {
                          className:
                            "hidden lg:grid absolute -right-[13px] top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-ink border border-line place-items-center text-volt-hi",
                          children: i.jsx(Z.arrow, { width: "12", height: "12" }),
                        }),
                    ],
                  },
                  r.name,
                ),
              ),
            }),
            i.jsx("p", {
              className: "mt-4 text-[14px] text-mute max-w-[48rem]",
              children:
                "The existing program handles education. The Vault handles resources. This roadmap handles strategy, accountability and progress. The private sessions handle personalized guidance and implementation.",
            }),
          ],
        }),
        i.jsx("section", {
          className: "py-12 sm:py-16",
          children: i.jsxs(de, {
            children: [
              i.jsx("span", { className: "label", children: "A message from David" }),
              i.jsxs("h2", { className: "h2 mt-2", children: ["Your next ", i.jsx("em", { children: "chapter" })] }),
              i.jsx("div", {
                className: "mt-6 max-w-[44rem] flex flex-col gap-4 text-[17px] leading-relaxed",
                children: gm.map((r, l) =>
                  i.jsx("p", { className: l >= 3 && l <= 5 ? "font-semibold" : "text-[#d4d7de]", children: r }, l),
                ),
              }),
              i.jsxs("div", {
                className: "mt-8",
                children: [
                  i.jsxs("b", { className: "block text-[18px] font-semibold", children: ["— ", I.mentor] }),
                  i.jsx("span", { className: "label block mt-1.5", children: "OFF-TAPE | Passion to Profit" }),
                ],
              }),
            ],
          }),
        }),
      ],
    });
  }
  function Lm(e, t) {
    for (const r of Bn) {
      const l = r.tasks.find((c) => !t.isDone(c.id));
      if (!l) continue;
      const a = `Business Accelerator · Day ${A(r.n)} — ${r.title}`;
      if (l.derive) {
        const c = It.flatMap((d) => d.lessons.map((f, u) => ({ l: f, id: d.ids[u], m: d }))).find((d) => !e.checks[d.id]);
        return {
          where: a,
          title: "Watch the Passion to Profit lessons",
          detail: c ? `Next lesson: ${c.l} (Module ${A(c.m.n)}) · ${t.lessonsDone}/19 watched` : "",
          cta: "Go to Watch the Program",
          to: "watch",
        };
      }
      const o = Cu(l.id);
      return {
        where: a,
        title: l.t.replace(/\.$/, ""),
        detail: `${t.accDone} of ${t.accTotal} accelerator tasks done. Check it off on the Business Accelerator page when it's done.`,
        cta: o && !o.ext ? o.label : "Open the Business Accelerator",
        to: o && !o.ext ? o.to : "accelerator",
        ext: o != null && o.ext ? o : null,
        also: o && !o.ext ? "accelerator" : null,
      };
    }
    const n = t.nextSession;
    if (!n)
      return {
        where: "Mentorship",
        title: "All 12 sessions complete",
        detail: "Review your milestones and your next growth plan.",
        cta: "See your milestones",
        to: "milestones",
      };
    const s = Aa(e, t).filter((r) => !r.done && !r.weekly && r.session <= t.sessionsDone && r.session > 0);
    return s.length
      ? {
          where: `From Session ${A(t.sessionsDone)}`,
          title: s[0].title.replace(/\.$/, ""),
          detail: `${s.length} assignment${s.length > 1 ? "s" : ""} still open before Session ${A(n.n)}.`,
          cta: "Go to your assignments",
          to: "assignments",
          also: null,
        }
      : {
          where: `Up next · Session ${A(n.n)}`,
          title: `Get ready for Session ${A(n.n)} — ${n.title}`,
          detail: "Go through the preparation checklist before the call.",
          cta: "See session preparation",
          to: `roadmap-s${n.n}`,
        };
  }
  function $m() {
    var a, o, c, d;
    const { state: e, d: t, isAdmin: n } = U(),
      s = Lm(e, t),
      r = new Date().getDay() === 0 && !((a = e.weeks[Ws()]) != null && a.savedAt),
      l = [
        { k: "Watch the program", s: `${t.lessonsDone}/19 lessons`, done: t.lessonsDone === 19, to: "watch" },
        { k: "Business Accelerator", s: `${t.accDone}/${t.accTotal} tasks`, done: t.accDone === t.accTotal, to: "accelerator" },
        {
          k: "Session 01",
          s: (o = e.sessions[1]) != null && o.done ? "Completed" : "With David",
          done: !!((c = e.sessions[1]) != null && c.done),
          to: "roadmap-s1",
        },
      ];
    return i.jsx("section", {
      className: "border-b border-line py-8 sm:py-10",
      children: i.jsxs(de, {
        children: [
          i.jsxs("div", {
            className: "card-blue p-5 sm:p-7 shadow-[0_20px_60px_-20px_rgba(47,123,255,.45)]",
            children: [
              i.jsx("span", { className: "label text-volt-hi", children: n ? `${I.first}'s next step` : "Your next step" }),
              i.jsx("p", { className: "label-sm mt-3", children: s.where }),
              i.jsx("h2", { className: "display text-[clamp(28px,4vw,42px)] mt-2", children: s.title }),
              s.detail && i.jsx("p", { className: "mt-3 text-[16px] text-[#d4d7de] max-w-[44rem]", children: s.detail }),
              i.jsxs("div", {
                className: "mt-5 flex flex-wrap gap-2 items-center",
                children: [
                  s.ext
                    ? i.jsx(nn, { which: s.ext.ext, label: s.ext.label, className: "btn" })
                    : i.jsxs("button", { type: "button", className: "btn", onClick: () => J(s.to), children: [s.cta, i.jsx(Z.arrow, {})] }),
                  (s.also || s.ext) &&
                    i.jsx("button", {
                      type: "button",
                      className: "btn-ghost",
                      onClick: () => J("accelerator"),
                      children: "See the full checklist",
                    }),
                ],
              }),
              r &&
                i.jsx("button", {
                  type: "button",
                  onClick: () => J("weekly-report"),
                  className: "mt-4 block text-left text-[15px] text-volt-hi hover:text-fg",
                  children: "It's Sunday: fill in and send your weekly report →",
                }),
            ],
          }),
          !((d = e.sessions[1]) != null && d.done) &&
            i.jsxs("div", {
              className: "mt-4",
              children: [
                i.jsx("span", { className: "label", children: "Getting started · in this order" }),
                i.jsx("ol", {
                  className: "mt-3 grid sm:grid-cols-3 gap-2",
                  children: l.map((f, u) =>
                    i.jsx(
                      "li",
                      {
                        children: i.jsxs("button", {
                          type: "button",
                          onClick: () => J(f.to),
                          className: "w-full h-full text-left card p-4 flex gap-3 items-center hover:border-dim transition-colors",
                          children: [
                            i.jsx("span", {
                              className: `w-8 h-8 rounded-full grid place-items-center flex-none font-mono text-[11px] font-bold ${f.done ? "bg-volt text-white" : "border border-volt text-volt-hi"}`,
                              children: f.done ? i.jsx(Z.check, {}) : A(u + 1),
                            }),
                            i.jsxs("span", {
                              className: "flex-1",
                              children: [
                                i.jsx("span", { className: "block font-semibold leading-snug", children: f.k }),
                                i.jsx("span", { className: "label-sm", children: f.s }),
                              ],
                            }),
                            i.jsx(Z.arrow, { className: "text-mute" }),
                          ],
                        }),
                      },
                      f.k,
                    ),
                  ),
                }),
              ],
            }),
        ],
      }),
    });
  }
  function Im() {
    const { state: e, update: t, isAdmin: n } = U(),
      [s, r] = C.useState(!1),
      [l, a] = C.useState(""),
      o = (e.mission || "").trim(),
      c = () => {
        (a(e.mission || ""), r(!0));
      },
      d = () => {
        (t((f) => {
          f.mission = l.trim();
        }),
          r(!1));
      };
    return i.jsxs("div", {
      className: "mt-7 relative rounded-card border border-volt-line bg-char/80 p-5 sm:p-7 overflow-hidden",
      children: [
        i.jsx("span", { "aria-hidden": "true", className: "absolute left-0 top-0 bottom-0 w-[3px] bg-volt" }),
        i.jsxs("div", {
          className: "flex justify-between items-start gap-3",
          children: [
            i.jsx("span", { className: "label text-volt-hi", children: n ? `${I.first}'s mission` : "My mission" }),
            !s && i.jsx("button", { type: "button", className: "chip", onClick: c, children: o ? "Edit" : "Write it" }),
          ],
        }),
        s
          ? i.jsxs("div", {
              className: "mt-3",
              children: [
                i.jsx("textarea", {
                  className: "input min-h-[190px] text-[17px] leading-relaxed",
                  value: l,
                  autoFocus: !0,
                  onChange: (f) => a(f.target.value),
                  "aria-label": "Mission statement",
                  placeholder: "Write your mission in your own words.",
                }),
                i.jsxs("div", {
                  className: "mt-3 flex flex-wrap gap-2",
                  children: [
                    i.jsx("button", { type: "button", className: "chip-blue", onClick: d, children: "Save mission" }),
                    i.jsx("button", { type: "button", className: "chip", onClick: () => r(!1), children: "Cancel" }),
                  ],
                }),
              ],
            })
          : o
            ? i.jsx("div", {
                className: "mt-3 flex flex-col gap-3 max-w-[50rem]",
                children: o
                  .split(/\n\s*\n/)
                  .map((f, u) =>
                    i.jsx(
                      "p",
                      {
                        className:
                          u === 0
                            ? "text-[clamp(18px,2.2vw,22px)] font-semibold leading-snug"
                            : "text-[16px] sm:text-[17px] text-[#d4d7de] leading-relaxed",
                        children: f,
                      },
                      u,
                    ),
                  ),
              })
            : i.jsx("p", { className: "mt-3 text-mute", children: 'No mission written yet. Click "Write it" to add yours.' }),
      ],
    });
  }
  function Bm() {
    return i.jsxs("div", {
      className: "card p-5 sm:p-6",
      children: [
        i.jsx("span", { className: "label", children: "The ultimate transformation" }),
        i.jsx("ol", {
          className: "mt-4 flex flex-col",
          children: ci.map(([e, t], n) =>
            i.jsxs(
              "li",
              {
                className: "grid grid-cols-[18px_1fr] gap-3",
                children: [
                  i.jsxs("span", {
                    className: "flex flex-col items-center",
                    children: [
                      i.jsx("span", {
                        className: `w-3.5 h-3.5 rounded-full border-2 mt-1 ${n === ci.length - 1 ? "bg-volt border-volt shadow-[0_0_10px_rgba(47,123,255,.8)]" : "border-volt bg-ink"}`,
                      }),
                      n < ci.length - 1 && i.jsx("span", { className: "w-0.5 flex-1 bg-gradient-to-b from-volt/60 to-line my-1" }),
                    ],
                  }),
                  i.jsxs("span", {
                    className: "pb-3",
                    children: [
                      i.jsx("span", { className: "label-sm block", children: e }),
                      i.jsx("span", {
                        className: `font-display font-bold uppercase leading-none text-[21px] ${n === ci.length - 1 ? "text-volt-hi" : ""}`,
                        children: t,
                      }),
                    ],
                  }),
                ],
              },
              e,
            ),
          ),
        }),
        i.jsx("p", {
          className: "font-mono text-[11px] uppercase tracking-[.08em] text-fg mt-1",
          children: "Authority. Sales. Profitability. Leadership. Freedom.",
        }),
      ],
    });
  }
  function Jo({ which: e, title: t, body: n, cta: s }) {
    return i.jsxs("div", {
      className: "card p-5 flex flex-col gap-2",
      children: [
        i.jsxs("div", {
          className: "flex justify-between gap-3 items-start",
          children: [i.jsx("h3", { className: "h3", children: t }), i.jsx(za, { which: e })],
        }),
        i.jsx("p", { className: "text-[15px] text-mute", children: n }),
        i.jsx("div", { className: "mt-2", children: i.jsx(nn, { which: e, label: s, className: "btn-ghost" }) }),
      ],
    });
  }
  function Fm() {
    const { d: e, state: t } = U(),
      n = e.nextSession;
    if (!n)
      return i.jsxs("div", {
        className: "card-blue p-5",
        children: [
          i.jsx("span", { className: "label text-volt-hi", children: "Mentorship" }),
          i.jsx("h3", { className: "h3 mt-2", children: "All 12 sessions completed" }),
        ],
      });
    const s = t.sessions[n.n] || {};
    return i.jsxs("div", {
      className: "card-blue p-5 shadow-[0_20px_60px_-20px_rgba(47,123,255,.45)]",
      children: [
        i.jsx("span", { className: "label text-volt-hi", children: "Upcoming mentorship session" }),
        i.jsxs("h3", {
          className: "font-display font-bold uppercase text-[26px] leading-none mt-3",
          children: ["Session ", A(n.n), " — ", n.title],
        }),
        i.jsx("p", { className: "mt-3 text-[15px] text-[#d4d7de]", children: n.objective }),
        i.jsxs("div", {
          className: "mt-3 flex flex-wrap gap-x-5 gap-y-1 label-sm",
          children: [
            i.jsx("span", { children: "60 minutes" }),
            i.jsxs("span", { children: ["Month ", A(n.month)] }),
            i.jsx("span", { children: s.date ? `${s.date}${s.time ? " · " + s.time : ""}` : "Date not yet scheduled" }),
          ],
        }),
        i.jsxs("button", {
          type: "button",
          className: "btn mt-4",
          onClick: () => J(`roadmap-s${n.n}`),
          children: ["View session details & preparation", i.jsx(Z.arrow, {})],
        }),
      ],
    });
  }
  function Wm() {
    const { state: e, update: t, isAdmin: n } = U(),
      [s, r] = C.useState(!1),
      [l, a] = C.useState(""),
      o = e.priorities,
      c = (d, f) =>
        t((u) => {
          const h = u.priorities,
            x = d + f;
          x < 0 || x >= h.length || ([h[d], h[x]] = [h[x], h[d]]);
        });
    return i.jsxs("div", {
      className: "card p-5 sm:p-6",
      children: [
        i.jsxs("div", {
          className: "flex justify-between items-start gap-3",
          children: [
            i.jsxs("div", {
              children: [
                i.jsx("span", { className: "label", children: "Focus now" }),
                i.jsx("h2", { className: "h2 mt-2", children: "Current priorities" }),
              ],
            }),
            n
              ? i.jsx("button", {
                  type: "button",
                  className: s ? "chip-blue" : "chip",
                  onClick: () => r((d) => !d),
                  children: s ? "Done editing" : "Edit",
                })
              : i.jsx("span", { className: "label-sm", children: "Set by David" }),
          ],
        }),
        i.jsx("ol", {
          className: "mt-3 divide-y divide-line",
          children: o.map((d, f) =>
            i.jsxs(
              "li",
              {
                className: "flex gap-3 items-start py-2.5",
                children: [
                  i.jsx("span", { className: "font-mono text-[11px] text-volt-hi w-6 pt-1.5 flex-none", children: A(f + 1) }),
                  s
                    ? i.jsxs(i.Fragment, {
                        children: [
                          i.jsx("input", {
                            className: "input py-2",
                            value: d.text,
                            "aria-label": `Priority ${f + 1}`,
                            onChange: (u) =>
                              t((h) => {
                                h.priorities[f].text = u.target.value;
                              }),
                          }),
                          i.jsxs("div", {
                            className: "flex gap-1 flex-none",
                            children: [
                              i.jsx("button", {
                                type: "button",
                                className: "chip px-2.5",
                                "aria-label": "Move up",
                                onClick: () => c(f, -1),
                                children: i.jsx(Z.up, {}),
                              }),
                              i.jsx("button", {
                                type: "button",
                                className: "chip px-2.5",
                                "aria-label": "Move down",
                                onClick: () => c(f, 1),
                                children: i.jsx(Z.down, {}),
                              }),
                              i.jsx("button", {
                                type: "button",
                                className: "chip px-2.5",
                                "aria-label": "Remove",
                                onClick: () =>
                                  t((u) => {
                                    u.priorities.splice(f, 1);
                                  }),
                                children: i.jsx(Z.x, {}),
                              }),
                            ],
                          }),
                        ],
                      })
                    : n
                      ? i.jsxs("button", {
                          type: "button",
                          role: "checkbox",
                          "aria-checked": d.done,
                          className: "group flex-1 flex gap-3 items-start text-left",
                          onClick: () =>
                            t((u) => {
                              u.priorities[f].done = !u.priorities[f].done;
                            }),
                          children: [
                            i.jsx(Ce, { on: d.done }),
                            i.jsx("span", { className: d.done ? "text-mute line-through decoration-dim" : "", children: d.text }),
                          ],
                        })
                      : i.jsxs("div", {
                          className: "flex-1 flex gap-3 items-start",
                          children: [
                            i.jsx(Ce, { on: d.done }),
                            i.jsx("span", { className: d.done ? "text-mute line-through decoration-dim" : "", children: d.text }),
                          ],
                        }),
                  !s && !d.done && Qo[d.id] && i.jsx(zl, { link: Qo[d.id], className: "flex-none pt-1.5" }),
                ],
              },
              d.id,
            ),
          ),
        }),
        s &&
          i.jsxs("form", {
            className: "mt-3 flex gap-2",
            onSubmit: (d) => {
              d.preventDefault();
              const f = l.trim();
              f &&
                (t((u) => {
                  u.priorities.push({ id: Fs(), text: f, done: !1 });
                }),
                a(""));
            },
            children: [
              i.jsx("input", { className: "input", placeholder: "Add a priority", value: l, onChange: (d) => a(d.target.value) }),
              i.jsx("button", { className: "chip-blue flex-none min-h-[46px]", type: "submit", children: "Add" }),
            ],
          }),
      ],
    });
  }
  function Um() {
    const { state: e, d: t } = U(),
      n = (s) => {
        const r = t.sessionsDone === 0 && t.accDone < t.accTotal ? "prep" : t.nextSession ? `m${t.nextSession.month}` : null;
        return s.key === r
          ? "current"
          : s.key === "prep"
            ? t.accDone === t.accTotal
              ? "done"
              : "next"
            : $e
                  .filter((a) => a.month === s.month)
                  .every((a) => {
                    var o;
                    return (o = e.sessions[a.n]) == null ? void 0 : o.done;
                  })
              ? "done"
              : "next";
      };
    return i.jsx("ol", {
      className: "rail grid lg:grid-cols-7 gap-3 lg:gap-2 pl-10 lg:pl-0",
      children: pm.map((s) => {
        const r = n(s);
        return i.jsxs(
          "li",
          {
            className: "relative flex flex-col",
            children: [
              i.jsx("span", {
                className: `absolute -left-10 lg:left-0 top-0 lg:-top-0 w-8 h-8 rounded-full grid place-items-center border-2 bg-ink z-[1] ${r === "done" ? "bg-volt border-volt text-white" : r === "current" ? "border-volt text-volt-hi shadow-[0_0_14px_rgba(47,123,255,.6)]" : "border-line text-dim"}`,
                children:
                  r === "done"
                    ? i.jsx(Z.check, {})
                    : i.jsx("span", { className: "font-mono text-[10px] font-bold", children: s.key === "prep" ? "P" : s.month }),
              }),
              i.jsxs("button", {
                type: "button",
                onClick: () => J(s.to),
                className: `lg:mt-12 flex-1 w-full text-left p-3.5 rounded-[14px] border transition-colors ${r === "current" ? "bg-volt-soft border-volt" : "bg-char border-line hover:border-dim"}`,
                children: [
                  i.jsx("span", { className: `label-sm block ${r === "current" ? "text-volt-hi" : ""}`, children: s.label }),
                  i.jsx("span", { className: "block mt-1.5 text-[14px] font-semibold leading-snug", children: s.title }),
                ],
              }),
            ],
          },
          s.key,
        );
      }),
    });
  }
  function Vm() {
    const { d: e, update: t, isAdmin: n } = U(),
      s = {
        lessons: "Updates from Program Completion",
        homework: "Updates from Program Completion",
        sessions: "Updates from Session Schedule",
        m3500: "Confirmed in Financial Milestones",
        m5000: "Confirmed in Financial Milestones",
        first: "Updates when the content tracker says Published",
        followers: "Updates from your follower count",
      },
      r = {
        lessons: "program",
        homework: "program",
        sessions: "schedule",
        m3500: "financial",
        m5000: "financial",
        first: "brand",
        followers: "brand",
      };
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(Ge, {
          eyebrow: "Overall tracker",
          title: "Roadmap to",
          em: "success",
          lede: "Twenty milestones across five areas. Tracked milestones update from your trackers; the rest need your confirmation.",
          children: i.jsxs("div", {
            className: "mt-6 card p-5 flex items-center gap-5 max-w-[30rem]",
            children: [
              i.jsx(Oa, { value: oe(e.milestonesDone, e.milestonesTotal), size: 84 }),
              i.jsxs("div", {
                children: [
                  i.jsxs("b", { className: "font-display text-[38px] leading-none", children: [e.milestonesDone, "/", e.milestonesTotal] }),
                  i.jsx("span", { className: "label-sm block mt-1.5", children: "Milestones completed" }),
                ],
              }),
            ],
          }),
        }),
        i.jsx(de, {
          className: "py-8 grid md:grid-cols-2 gap-4",
          children: pr.map((l) => {
            const a = l.items.filter(e.msDone).length;
            return i.jsxs(
              "div",
              {
                className: "card p-5",
                children: [
                  i.jsxs("div", {
                    className: "flex justify-between items-center gap-3",
                    children: [
                      i.jsx("h2", { className: "h3", children: l.title }),
                      i.jsxs("span", { className: "font-mono text-[12px] text-mute", children: [a, "/", l.items.length] }),
                    ],
                  }),
                  i.jsx(He, { className: "mt-3", value: oe(a, l.items.length) }),
                  i.jsx("ul", {
                    className: "mt-3 divide-y divide-line",
                    children: l.items.map((o) => {
                      const c = e.msDone(o);
                      return i.jsx(
                        "li",
                        {
                          children: o.auto
                            ? i.jsxs("div", {
                                className: "flex gap-3 items-start py-3",
                                children: [
                                  i.jsx(Ce, { on: c }),
                                  i.jsxs("div", {
                                    children: [
                                      i.jsx("span", { className: c ? "text-mute line-through decoration-dim" : "", children: o.t }),
                                      i.jsxs("button", {
                                        type: "button",
                                        className: "block label-sm mt-1 text-volt-hi hover:text-fg",
                                        onClick: () => J(r[o.auto]),
                                        children: [s[o.auto], " →"],
                                      }),
                                    ],
                                  }),
                                ],
                              })
                            : n
                              ? i.jsxs("button", {
                                  type: "button",
                                  role: "checkbox",
                                  "aria-checked": c,
                                  className: "group w-full flex gap-3 items-start py-3 text-left",
                                  onClick: () =>
                                    t((d) => {
                                      d.ms[o.id] = !d.ms[o.id];
                                    }),
                                  children: [
                                    i.jsx(Ce, { on: c }),
                                    i.jsxs("span", {
                                      children: [
                                        i.jsx("span", { className: c ? "text-mute line-through decoration-dim" : "", children: o.t }),
                                        i.jsx("span", {
                                          className: "block label-sm mt-1",
                                          children: c ? "Confirmed" : "Confirm when achieved",
                                        }),
                                      ],
                                    }),
                                  ],
                                })
                              : i.jsxs("div", {
                                  className: "flex gap-3 items-start py-3",
                                  children: [
                                    i.jsx(Ce, { on: c }),
                                    i.jsxs("span", {
                                      children: [
                                        i.jsx("span", { className: c ? "text-mute line-through decoration-dim" : "", children: o.t }),
                                        i.jsx("span", {
                                          className: "block label-sm mt-1",
                                          children: c ? "Confirmed by David" : "David confirms this with you",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                        },
                        o.id,
                      );
                    }),
                  }),
                ],
              },
              l.title,
            );
          }),
        }),
      ],
    });
  }
  function qm() {
    const { isAdmin: n } = U(),
      t = (P.profile.onboarding || "").trim(),
      s = [];
    for (const r of t.split("\n")) {
      const l = /^#+\s*(.+)/.exec(r);
      l ? s.push({ t: l[1].trim(), b: [] }) : (s.length || s.push({ t: "Notes", b: [] }), s[s.length - 1].b.push(r));
    }
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(Ge, {
          eyebrow: "Private mentorship · Onboarding session",
          title: I.name,
          em: "Onboarding call notes",
          lede: `A reference record of the onboarding conversation: where ${I.first} is today, where the business is going, and what was covered.`,
        }),
        i.jsx(de, {
          className: "py-8 flex flex-col gap-3",
          children: s.length
            ? s.map((r, l) =>
                i.jsx(
                  Eu,
                  {
                    n: A(l + 1),
                    title: r.t,
                    open: l === 0,
                    children: i.jsx("div", {
                      className: "flex flex-col gap-3 text-[16px] text-[#d4d7de] max-w-[46rem]",
                      children: r.b
                        .join("\n")
                        .trim()
                        .split(/\n\s*\n/)
                        .map((a, o) => i.jsx("p", { style: { whiteSpace: "pre-line" }, children: a }, o)),
                    }),
                  },
                  l,
                ),
              )
            : i.jsx("div", {
                className: "card p-6 text-mute",
                children: n
                  ? "No onboarding notes yet. Go to All students, choose Edit for this student and add them under Onboarding notes."
                  : "David adds the notes from your onboarding call here.",
              }),
        }),
      ],
    });
  }
  function Hm() {
    const { d: e } = U(),
      [t, n] = C.useState(0),
      s = oe(e.accDone, e.accTotal);
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(Ge, {
          eyebrow: "Preparation phase · Before Session 01",
          title: "Business accelerator",
          em: "Get your business operational",
          lede: `The objective of this phase is to get ${I.agency} operational as quickly as possible, so ${I.first} is ready to capitalize on every client opportunity.`,
          children: i.jsxs("div", {
            className: "mt-7 grid sm:grid-cols-[auto_minmax(0,1fr)] gap-5 items-center card p-5",
            children: [
              i.jsxs("div", {
                className: "flex items-center gap-4",
                children: [
                  i.jsx(Oa, { value: s, size: 78, label: "Accelerator complete" }),
                  i.jsxs("div", {
                    children: [
                      i.jsxs("b", { className: "font-display text-[34px] leading-none", children: [e.accDone, "/", e.accTotal] }),
                      i.jsx("span", { className: "label-sm block mt-1.5", children: "Tasks completed" }),
                    ],
                  }),
                ],
              }),
              i.jsxs("div", {
                className: "grid grid-cols-2 sm:grid-cols-3 gap-3 text-[14px]",
                children: [
                  i.jsxs("div", {
                    children: [i.jsx("span", { className: "label-sm block", children: "Timeline" }), "Recommended five days"],
                  }),
                  i.jsxs("div", {
                    children: [i.jsx("span", { className: "label-sm block", children: "Private calls" }), "None. Independent phase."],
                  }),
                  i.jsxs("div", {
                    className: "col-span-2 sm:col-span-1",
                    children: [i.jsx("span", { className: "label-sm block", children: "Counts toward 12 sessions" }), "No"],
                  }),
                ],
              }),
            ],
          }),
        }),
        i.jsxs(de, {
          className: "pt-8 flex flex-col gap-3",
          children: [
            i.jsxs(As, {
              children: [
                i.jsx("b", { className: "font-semibold", children: "Don't wait on active opportunities." }),
                " Urgent client inquiries should be addressed immediately throughout this phase. Tasks that need David's guidance get flagged for Session 01 instead of blocking progress. The five days are a recommended structure, not a fixed calendar deadline.",
              ],
            }),
            i.jsx("p", {
              className: "text-[15px] text-mute max-w-[46rem]",
              children: `${I.first} will independently complete the existing Passion to Profit program and begin implementing the business resources available through The Vault. Any questions, challenges or incomplete setup requirements will be addressed during Session 01.`,
            }),
          ],
        }),
        i.jsx(q, {
          label: "Five-day checklist",
          title: "Day by day",
          children: i.jsx("div", {
            className: "flex flex-col gap-3",
            children: Bn.map((r, l) => {
              var d;
              const a = [...new Set(r.tasks.map((f) => f.id))],
                o = ((d = Bn.find((f) => f.tasks.some((u) => !e.isDone(u.id)))) == null ? void 0 : d.n) ?? 1,
                c = a.filter(e.isDone).length;
              return i.jsxs(
                Eu,
                {
                  n: `DAY ${A(r.n)}`,
                  title: r.title,
                  gist: `${c} of ${a.length} complete${r.n === o && c < a.length ? " · you are here" : ""}`,
                  open: r.n === o,
                  right: i.jsx("span", { className: "hidden sm:block w-24", children: i.jsx(He, { value: oe(c, a.length) }) }),
                  children: [
                    i.jsx("div", {
                      className: "divide-y divide-line",
                      children: r.tasks.map((f, u) =>
                        i.jsx(wt, { id: f.id, derived: !!f.derive, derivedTo: "program", children: f.t }, f.id + u),
                      ),
                    }),
                    r.n === 3 &&
                      i.jsx("div", {
                        className: "mt-4",
                        children: i.jsx(nn, { which: "vault", label: "Access The Vault", className: "btn-ghost" }),
                      }),
                    (r.n === 1 || r.n === 2) &&
                      i.jsx("div", {
                        className: "mt-4",
                        children: i.jsx(nn, { which: "program", label: "Open the program platform", className: "btn-ghost" }),
                      }),
                  ],
                },
                r.n,
              );
            }),
          }),
        }),
        i.jsx(q, {
          id: "journey",
          label: "The complete client journey",
          title: "Thirteen steps",
          children: i.jsxs("div", {
            className: "grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-4",
            children: [
              i.jsx("ol", {
                className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2",
                children: oi.map(([r], l) =>
                  i.jsx(
                    "li",
                    {
                      children: i.jsxs("button", {
                        type: "button",
                        onClick: () => n(l),
                        className: `w-full h-full text-left p-3 rounded-[14px] border transition-colors ${t === l ? "bg-volt-soft border-volt" : "bg-char border-line hover:border-dim"}`,
                        children: [
                          i.jsxs("span", { className: "font-mono text-[11px] font-bold text-volt-hi", children: ["STEP ", A(l + 1)] }),
                          i.jsx("span", { className: "block text-[14px] font-semibold mt-1 leading-snug", children: r }),
                        ],
                      }),
                    },
                    r,
                  ),
                ),
              }),
              i.jsxs("div", {
                className: "card-blue p-6 flex flex-col lg:sticky lg:top-6 self-start w-full",
                children: [
                  i.jsxs("span", { className: "label text-volt-hi", children: ["Step ", A(t + 1), " of 13"] }),
                  i.jsx("h3", { className: "display text-[clamp(34px,5vw,52px)] mt-3", children: oi[t][0] }),
                  i.jsx("p", { className: "text-[18px] mt-4 leading-snug", children: oi[t][1] }),
                  i.jsx("div", {
                    className: "mt-6 flex gap-1",
                    children: oi.map((r, l) =>
                      i.jsx("span", { className: `h-1.5 flex-1 rounded-full ${l <= t ? "bg-volt" : "bg-raise"}` }, l),
                    ),
                  }),
                  i.jsxs("div", {
                    className: "mt-5 flex gap-2",
                    children: [
                      i.jsx("button", {
                        type: "button",
                        className: "chip",
                        disabled: t === 0,
                        onClick: () => n((r) => r - 1),
                        children: "Previous",
                      }),
                      i.jsx("button", {
                        type: "button",
                        className: "chip-blue",
                        disabled: t === 12,
                        onClick: () => n((r) => r + 1),
                        children: "Next step",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
        i.jsxs(q, {
          label: "Inside The Vault",
          title: "Essential business resources",
          right: i.jsxs("div", {
            className: "flex items-center gap-3",
            children: [
              i.jsx(za, { which: "vault" }),
              i.jsx(nn, { which: "vault", label: "Access The Vault", className: "chip-blue", compact: !0 }),
            ],
          }),
          children: [
            i.jsx("div", {
              className: "grid md:grid-cols-3 gap-3",
              children: dm.map((r) =>
                i.jsxs(
                  "div",
                  {
                    className: "card p-5",
                    children: [
                      i.jsx("h3", { className: "h3", children: r.title }),
                      i.jsx("ul", {
                        className: "dot-list mt-3 flex flex-col gap-2 text-[15px]",
                        children: r.items.map((l) => i.jsx("li", { children: l }, l)),
                      }),
                    ],
                  },
                  r.title,
                ),
              ),
            }),
            i.jsx("p", {
              className: "mt-3 text-[13px] text-mute",
              children: "The types of resources to review. The Vault itself is the centralized library; nothing is duplicated here.",
            }),
          ],
        }),
        i.jsx(q, {
          label: "During the mentorship",
          title: "Business system implementation",
          children: i.jsxs("div", {
            className: "grid lg:grid-cols-2 gap-4",
            children: [
              i.jsxs("div", {
                className: "card p-5",
                children: [
                  i.jsx("p", {
                    className: "text-[15px] text-[#d4d7de]",
                    children: `During the one-on-one sessions, David will guide ${I.first} through implementing the OFF-TAPE business systems within ${I.agency}. Session 01 prioritizes reviewing the business setup, explaining the templates, answering questions and addressing immediate client opportunities.`,
                  }),
                  i.jsx("span", { className: "label block mt-5", children: "Areas of implementation" }),
                  i.jsx("ul", {
                    className: "dot-list mt-3 grid sm:grid-cols-2 gap-x-5 gap-y-2 text-[15px]",
                    children: cm.map((r) => i.jsx("li", { children: r }, r)),
                  }),
                ],
              }),
              i.jsxs("div", {
                className: "flex flex-col gap-4",
                children: [
                  i.jsxs("div", {
                    className: "card p-5",
                    children: [
                      i.jsx("span", { className: "label", children: "Mentorship structure" }),
                      i.jsx("ul", {
                        className: "dot-list mt-3 flex flex-col gap-2 text-[15px]",
                        children: [
                          "12 private one-on-one sessions.",
                          "60 minutes per session.",
                          "All 12 calls to use within one year, recommended about every two weeks.",
                          "12 total hours of personalized mentorship.",
                          "Practical assignments between sessions.",
                          "Personalized guidance based on active business opportunities.",
                        ].map((r) => i.jsx("li", { children: r }, r)),
                      }),
                    ],
                  }),
                  i.jsxs("div", {
                    className: "card-blue p-5",
                    children: [
                      i.jsx("span", { className: "label text-volt-hi", children: "Expected outcome" }),
                      i.jsx("p", {
                        className: "mt-2 text-[17px] font-semibold leading-snug",
                        children: `By Session 01, ${I.first} should understand the business fundamentals, have access to The Vault and have made progress setting up ${I.agency}.`,
                      }),
                      i.jsx("p", {
                        className: "mt-2 text-[15px] text-[#d4d7de]",
                        children: `During Session 01, David will review the setup, address any missing requirements and help ${I.first} prepare to close and manage active client opportunities professionally.`,
                      }),
                      i.jsx("button", {
                        type: "button",
                        className: "btn mt-4",
                        onClick: () => J("roadmap-s1"),
                        children: "See Session 01",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    });
  }
  function Ym() {
    const { d: e, state: t, update: n } = U(),
      s = oe(e.lessonsDone, e.lessonsTotal),
      r = e.lessonsDone === e.lessonsTotal;
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(Ge, {
          eyebrow: "Required education · Before Session 01",
          title: "Program",
          em: "completion",
          lede: "Your checklist for the program: all 19 lessons, the homework and your questions for Session 01. To watch the lessons, use Watch the Program.",
          children: i.jsx("div", {
            className: "mt-6 flex flex-wrap gap-3 items-center",
            children: i.jsxs("button", {
              type: "button",
              className: "btn",
              onClick: () => J("watch"),
              children: ["Go to Watch the Program", i.jsx(Z.arrow, {})],
            }),
          }),
        }),
        i.jsxs(de, {
          className: "py-8",
          children: [
            i.jsxs("div", {
              className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
              children: [
                i.jsx(he, {
                  value: `${e.lessonsDone}/19`,
                  label: "Lessons completed",
                  children: i.jsx(He, { className: "mt-4", value: s }),
                }),
                i.jsx(he, { value: e.lessonsTotal - e.lessonsDone, label: "Lessons remaining" }),
                i.jsx(he, { value: `${s}%`, label: "Overall program completion", blue: r }),
                i.jsx(he, {
                  value: t.checks["prog-homework"] ? "Done" : "Open",
                  label: "Program homework",
                  blue: !!t.checks["prog-homework"],
                }),
              ],
            }),
            i.jsx("div", {
              className: "mt-3",
              children: e.educationReady
                ? i.jsxs("div", {
                    className: "card-blue p-5 flex gap-4 items-center",
                    children: [
                      i.jsx("span", { className: "rec" }),
                      i.jsxs("div", {
                        children: [
                          i.jsx("b", {
                            className: "font-display uppercase text-[22px] leading-none",
                            children: "Education ready for Session 01",
                          }),
                          i.jsx("p", {
                            className: "text-[15px] text-[#d4d7de] mt-1",
                            children: "All 19 lessons and the program homework are complete.",
                          }),
                        ],
                      }),
                    ],
                  })
                : r
                  ? i.jsx(As, {
                      children: "All 19 lessons are complete. Finish the program homework to be education-ready for Session 01.",
                    })
                  : i.jsx(As, {
                      blue: !1,
                      children: "All 19 video lessons and the existing program homework must be completed before Session 01.",
                    }),
            }),
          ],
        }),
        i.jsxs(q, {
          label: "Six modules · 19 lessons",
          title: "Lesson tracker",
          children: [
            i.jsx("div", {
              className: "flex flex-col gap-3",
              children: It.map((l) => {
                const a = l.ids.filter((c) => t.checks[c]).length,
                  o = oe(a, l.ids.length);
                return i.jsxs(
                  Eu,
                  {
                    n: `M${A(l.n)}`,
                    title: l.title,
                    gist: `${a} of ${l.ids.length} lessons · ${o}%`,
                    open: l.n === 1,
                    right: i.jsxs("span", {
                      className: "hidden sm:block font-mono text-[12px] text-mute w-10 text-right",
                      children: [o, "%"],
                    }),
                    children: [
                      i.jsx(He, { value: o, className: "mb-2" }),
                      i.jsx("div", {
                        className: "divide-y divide-line",
                        children: l.lessons.map((c, d) =>
                          i.jsx(wt, { id: l.ids[d], sub: `Lesson ${A(Number(l.ids[d].split("-")[1]))}`, children: c }, l.ids[d]),
                        ),
                      }),
                    ],
                  },
                  l.n,
                );
              }),
            }),
            i.jsx("div", {
              className: "mt-6 text-[13px] text-mute",
              children:
                "Program information: 6 modules · 19 lessons · about 10 minutes each · about 3 hours 10 minutes of video · about 5–6 hours including notes and homework.",
            }),
          ],
        }),
        i.jsxs(q, {
          label: "Also required",
          title: "Additional requirements",
          children: [
            i.jsxs("div", {
              className: "grid lg:grid-cols-2 gap-4",
              children: [
                i.jsx("div", {
                  className: "card p-5 divide-y divide-line",
                  children: Ma.map((l) => i.jsx(wt, { id: l.id, children: l.title }, l.id)),
                }),
                i.jsxs("label", {
                  id: "notes",
                  className: "card p-5 block scroll-mt-20",
                  children: [
                    i.jsx("span", { className: "label block mb-2", children: "Your notes & questions for Session 01" }),
                    i.jsx("textarea", {
                      className: "input min-h-[150px]",
                      value: t.programNotes,
                      onChange: (l) =>
                        n((a) => {
                          a.programNotes = l.target.value;
                        }),
                      placeholder: "Important business concepts, questions for Session 01…",
                    }),
                  ],
                }),
              ],
            }),
            i.jsx("p", {
              className: "mt-4 text-[14px] text-mute max-w-[46rem]",
              children:
                "The recorded program teaches business fundamentals. The 12 private mentorship sessions focus on personalized implementation, strategy and real business opportunities.",
            }),
          ],
        }),
      ],
    });
  }
  function Tu({ rows: e }) {
    return i.jsxs("div", {
      children: [
        i.jsx("div", {
          className: "flex h-11 rounded-xl overflow-hidden border border-line",
          children: e.map(([t], n) =>
            i.jsxs(
              "div",
              {
                style: { width: `${(t / 60) * 100}%` },
                className: `grid place-items-center font-mono text-[11px] font-bold ${n === 2 ? "bg-volt text-white" : n % 2 ? "bg-raise" : "bg-volt-soft text-volt-hi"} ${n ? "border-l border-ink" : ""}`,
                children: [t, "′"],
              },
              n,
            ),
          ),
        }),
        i.jsx("ol", {
          className: "mt-3 grid sm:grid-cols-2 gap-x-5 gap-y-2 text-[14px]",
          children: e.map(([t, n], s) =>
            i.jsxs(
              "li",
              {
                className: "flex gap-3",
                children: [
                  i.jsxs("span", { className: "font-mono text-[11px] text-volt-hi w-12 flex-none pt-0.5", children: [t, " MIN"] }),
                  i.jsx("span", { children: n }),
                ],
              },
              s,
            ),
          ),
        }),
      ],
    });
  }
  function Km({ s: e }) {
    var l, a;
    const { state: t, d: n } = U(),
      s = e.n > 1 ? Aa(t, n).filter((o) => o.session === e.n - 1 && !o.done).length : 0,
      r =
        e.n === 1
          ? [
              {
                t: "Watch all 19 Passion to Profit lessons",
                done: n.lessonsDone === 19,
                s: `${n.lessonsDone}/19 watched`,
                to: "watch",
                l: "Watch the lessons",
              },
              {
                t: "Complete the program homework",
                done: !!t.checks["prog-homework"],
                s: t.checks["prog-homework"] ? "Done" : "On the course site",
                to: "program",
                l: "Program Completion",
              },
              {
                t: "Work through the Business Accelerator",
                done: n.accDone === n.accTotal,
                s: `${n.accDone}/${n.accTotal} tasks`,
                to: "accelerator",
                l: "Open the accelerator",
              },
              {
                t: "Write down your questions for David",
                done: !!t.checks["prog-questions"],
                s: "Keep them in your program notes",
                to: "program-notes",
                l: "Open your notes",
              },
              {
                t: "List your active client opportunities",
                done: t.deals.length > 0,
                s: `${t.deals.length} in your deal tracker`,
                to: "financial-deals",
                l: "Open your deal tracker",
              },
            ]
          : [
              {
                t: `Finish your Session ${A(e.n - 1)} assignments`,
                done: s === 0,
                s: s ? `${s} still open` : "All done",
                to: "assignments",
                l: "Go to assignments",
              },
              {
                t: "Send your weekly report",
                done: !!((l = t.weeks[Ws()]) != null && l.savedAt),
                s: "Every Sunday",
                to: "weekly-report",
                l: "Weekly accountability",
              },
              {
                t: "Update your deals and pipeline",
                done: !1,
                s: "So David sees your latest opportunities",
                to: "financial-deals",
                l: "Open your deal tracker",
              },
              {
                t: "Add your questions for this call",
                done: !!(((a = t.notes[e.n]) == null ? void 0 : a.questions) || "").trim(),
                s: "In this session's notes",
                to: `notes-${e.n}`,
                l: "Open session notes",
              },
            ];
    return i.jsxs("div", {
      className: "card p-4 sm:p-5 mb-5",
      style: { background: "var(--ink)" },
      children: [
        i.jsx("span", { className: "label", children: "Before this session" }),
        i.jsx("ul", {
          className: "mt-2 divide-y divide-line",
          children: r.map((o) =>
            i.jsxs(
              "li",
              {
                className: "py-2.5 flex flex-wrap gap-x-4 gap-y-1 items-start justify-between",
                children: [
                  i.jsxs("span", {
                    className: "flex gap-3 items-start",
                    children: [
                      i.jsx(Ce, { on: o.done }),
                      i.jsxs("span", {
                        children: [
                          i.jsx("span", { className: o.done ? "text-mute" : "", children: o.t }),
                          i.jsx("span", { className: "block label-sm mt-0.5", children: o.s }),
                        ],
                      }),
                    ],
                  }),
                  !o.done &&
                    i.jsxs("button", {
                      type: "button",
                      className: "label-sm text-volt-hi hover:text-fg pl-9 sm:pl-0 pt-1",
                      onClick: () => J(o.to),
                      children: [o.l, " →"],
                    }),
                ],
              },
              o.t,
            ),
          ),
        }),
      ],
    });
  }
  function Qm({ s: e, print: t }) {
    var a;
    const { state: n } = U(),
      s = n.notes[e.n] || {},
      r = vu.some(([o]) => (s[o] || "").trim()),
      l = gu.filter((o) => e.vault.includes(o.key));
    return i.jsxs(i.Fragment, {
      children: [
        !t && !((a = n.sessions[e.n]) != null && a.done) && i.jsx(Km, { s: e }),
        i.jsxs("div", {
          className: "grid lg:grid-cols-2 gap-5",
          children: [
            i.jsxs("div", {
              className: "flex flex-col gap-5",
              children: [
                i.jsxs("div", {
                  children: [
                    i.jsx("span", { className: "label", children: "Teaching topics" }),
                    i.jsx("ul", {
                      className: "dot-list mt-3 flex flex-col gap-1.5 text-[15px]",
                      children: e.topics.map((o) => i.jsx("li", { children: o }, o)),
                    }),
                  ],
                }),
                e.extra &&
                  i.jsxs("div", {
                    className: "card p-4",
                    style: { background: "var(--ink)" },
                    children: [
                      i.jsx("span", { className: "label", children: e.extra.title }),
                      e.extra.lead && i.jsx("p", { className: "text-[15px] mt-2", children: e.extra.lead }),
                      i.jsx("ol", {
                        className: "mt-2 flex flex-col gap-1.5 text-[15px]",
                        children: e.extra.items.map((o, c) =>
                          i.jsxs(
                            "li",
                            {
                              className: "flex gap-3",
                              children: [i.jsx("span", { className: "font-mono text-[11px] text-volt-hi pt-1", children: A(c + 1) }), o],
                            },
                            o,
                          ),
                        ),
                      }),
                      e.extra.note && i.jsx("p", { className: "text-[14px] text-mute mt-3", children: e.extra.note }),
                    ],
                  }),
                e.structure &&
                  i.jsxs("div", {
                    children: [
                      i.jsx("span", { className: "label block mb-3", children: "Session structure" }),
                      i.jsx(Tu, { rows: e.structure }),
                    ],
                  }),
              ],
            }),
            i.jsxs("div", {
              className: "flex flex-col gap-5",
              children: [
                e.live.length > 0 &&
                  i.jsxs("div", {
                    className: "card-blue p-4",
                    children: [
                      i.jsx("span", { className: "label text-volt-hi", children: "Live implementation" }),
                      e.live.map((o) => i.jsx("p", { className: "mt-2 text-[15px]", children: o }, o)),
                    ],
                  }),
                e.assignments.length > 0 &&
                  i.jsxs("div", {
                    children: [
                      i.jsx("span", { className: "label", children: "Assignments for the next two weeks" }),
                      t
                        ? i.jsx("ul", {
                            className: "dot-list mt-3 flex flex-col gap-1.5 text-[15px]",
                            children: e.assignments.map((o) => i.jsx("li", { children: o.t }, o.id)),
                          })
                        : i.jsx("div", {
                            className: "mt-1 divide-y divide-line",
                            children: e.assignments.map((o) => i.jsx(wt, { id: o.id, children: o.t }, o.id)),
                          }),
                    ],
                  }),
                i.jsxs("div", {
                  children: [
                    i.jsx("span", { className: "label", children: "Expected outcome" }),
                    i.jsx("p", { className: "mt-2 text-[16px] font-semibold leading-snug", children: e.outcome }),
                  ],
                }),
                !t &&
                  i.jsxs("div", {
                    className: "card p-4",
                    style: { background: "var(--ink)" },
                    children: [
                      i.jsx("span", { className: "label", children: "Relevant in The Vault" }),
                      i.jsx("p", { className: "text-[14px] text-mute mt-2", children: l.map((o) => o.title).join(" · ") }),
                      i.jsxs("div", {
                        className: "mt-3 flex flex-wrap gap-2",
                        children: [
                          i.jsx(nn, { which: "vault", label: "Access The Vault", className: "chip", compact: !0 }),
                          i.jsx("button", {
                            type: "button",
                            className: "chip",
                            onClick: () => J(`notes-${e.n}`),
                            children: r ? "Open session notes" : "Add session notes",
                          }),
                        ],
                      }),
                    ],
                  }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function Gm({ param: e }) {
    const { state: t, update: n, d: s, isAdmin: r } = U(),
      [l, a] = C.useState(() => (/^s\d+$/.test(e) ? Number(e.slice(1)) : null));
    C.useEffect(() => {
      const c = /^s\d+$/.test(e) ? `session-${e.slice(1)}` : /^m\d$/.test(e) ? `month-${e.slice(1)}` : null;
      (/^s\d+$/.test(e) && a(Number(e.slice(1))),
        c &&
          requestAnimationFrame(() => {
            var d;
            return (d = document.getElementById(c)) == null ? void 0 : d.scrollIntoView({ block: "start" });
          }));
    }, [e]);
    const o = (c) =>
      n((d) => {
        var f;
        d.sessions[c] = { ...(d.sessions[c] || {}), done: !((f = d.sessions[c]) != null && f.done) };
      });
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(Ge, {
          eyebrow: "12 private sessions · 60 minutes each",
          title: "Mentorship",
          em: "roadmap",
          lede: "12 calls to use within one year. The plan below follows a pace of about one call every two weeks (roughly six months), and you have the full year to complete it. Topics stay flexible around your progress and active business opportunities.",
          children: i.jsxs("div", {
            className: "mt-6 card p-5 max-w-[34rem]",
            children: [
              i.jsxs("div", {
                className: "flex justify-between",
                children: [
                  i.jsx("span", { className: "label-sm", children: "Mentorship progress" }),
                  i.jsxs("span", { className: "font-mono text-[12px]", children: [s.sessionsDone, "/12"] }),
                ],
              }),
              i.jsx(He, { className: "mt-2.5", value: oe(s.sessionsDone, 12) }),
            ],
          }),
        }),
        i.jsx(de, {
          className: "pt-8",
          children: i.jsxs("div", {
            className: "card p-4 sm:p-5 flex flex-wrap gap-x-6 gap-y-2 items-center justify-between",
            children: [
              i.jsxs("span", {
                className: "text-[15px]",
                children: [
                  i.jsx("span", { className: "label-sm mr-2", children: "Before Session 01" }),
                  "Business Accelerator · ",
                  oe(s.accDone, s.accTotal),
                  "% complete",
                ],
              }),
              i.jsx("button", { type: "button", className: "chip", onClick: () => J("accelerator"), children: "Open accelerator" }),
            ],
          }),
        }),
        Is.map((c) => {
          const d = $e.filter((u) => u.month === c.n),
            f = d.filter((u) => {
              var h;
              return (h = t.sessions[u.n]) == null ? void 0 : h.done;
            }).length;
          return i.jsx(
            "section",
            {
              id: `month-${c.n}`,
              className: "py-8 sm:py-10 border-b border-line scroll-mt-16",
              children: i.jsxs(de, {
                children: [
                  i.jsxs("div", {
                    className: "grid md:grid-cols-[minmax(0,1fr)_200px] gap-4 items-end",
                    children: [
                      i.jsxs("div", {
                        children: [
                          i.jsxs("span", { className: "label", children: ["Month ", A(c.n)] }),
                          i.jsx("h2", { className: "h2 mt-2", children: c.title }),
                          i.jsxs("p", {
                            className: "mt-3 text-[16px] text-[#d4d7de] max-w-[44rem]",
                            children: [i.jsx("span", { className: "label-sm mr-2", children: "Objective" }), c.objective],
                          }),
                          c.target &&
                            i.jsxs("p", {
                              className: "mt-2 text-[15px]",
                              children: [
                                i.jsx("span", { className: "label-sm text-volt-hi mr-2", children: "Financial target" }),
                                c.target,
                              ],
                            }),
                        ],
                      }),
                      i.jsxs("div", {
                        children: [
                          i.jsxs("div", {
                            className: "flex justify-between",
                            children: [
                              i.jsx("span", { className: "label-sm", children: "Month progress" }),
                              i.jsxs("span", { className: "font-mono text-[12px]", children: [f, "/", d.length] }),
                            ],
                          }),
                          i.jsx(He, { className: "mt-2", value: oe(f, d.length) }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx("div", {
                    className: "mt-5 flex flex-col gap-3",
                    children: d.map((u) => {
                      var y, b;
                      const h = !!((y = t.sessions[u.n]) != null && y.done),
                        x = ((b = s.nextSession) == null ? void 0 : b.n) === u.n;
                      return i.jsxs(
                        "details",
                        {
                          id: `session-${u.n}`,
                          open: l === u.n,
                          onToggle: (N) => {
                            N.currentTarget.open ? a(u.n) : l === u.n && a(null);
                          },
                          className: `overflow-hidden scroll-mt-16 ${x ? "card-blue" : "card"}`,
                          children: [
                            i.jsxs("summary", {
                              className:
                                "p-4 sm:p-5 grid grid-cols-[auto_minmax(0,1fr)] sm:grid-cols-[auto_minmax(0,1fr)_auto] gap-x-4 gap-y-3 items-start",
                              children: [
                                i.jsxs("span", { className: "num-n mt-1", children: ["S", A(u.n)] }),
                                i.jsxs("span", {
                                  children: [
                                    i.jsxs("span", {
                                      className: "flex flex-wrap gap-x-3 gap-y-1 label-sm",
                                      children: [
                                        x && i.jsx("span", { className: "text-volt-hi", children: "Up next" }),
                                        i.jsx("span", { children: "60 minutes" }),
                                        i.jsx("span", { className: h ? "text-volt-hi" : "", children: h ? "Completed" : "Not completed" }),
                                      ],
                                    }),
                                    i.jsx("span", { className: "h3 block mt-1.5", children: u.title }),
                                    i.jsx("span", { className: "block mt-1.5 text-[14px] text-mute leading-snug", children: u.objective }),
                                  ],
                                }),
                                i.jsxs("span", {
                                  className: "col-span-2 sm:col-span-1 flex gap-2 items-center sm:justify-end",
                                  children: [
                                    r
                                      ? i.jsxs("button", {
                                          type: "button",
                                          role: "checkbox",
                                          "aria-checked": h,
                                          onClick: (N) => {
                                            (N.preventDefault(), N.stopPropagation(), o(u.n));
                                          },
                                          className: "group chip gap-2.5 whitespace-nowrap flex-1 sm:flex-none",
                                          children: [i.jsx(Ce, { on: h }), h ? "Completed" : "Mark complete"],
                                        })
                                      : i.jsxs("span", {
                                          className: "chip pointer-events-none gap-2.5 whitespace-nowrap flex-1 sm:flex-none",
                                          children: [i.jsx(Ce, { on: h }), h ? "Completed" : "Upcoming"],
                                        }),
                                    i.jsx("span", {
                                      className: "chip pointer-events-none whitespace-nowrap flex-1 sm:flex-none",
                                      children:
                                        l === u.n
                                          ? "Hide details"
                                          : i.jsxs(i.Fragment, {
                                              children: [
                                                i.jsx("span", { className: "sm:hidden", children: "View details" }),
                                                i.jsx("span", { className: "hidden sm:inline", children: "View session details" }),
                                              ],
                                            }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            i.jsx("div", {
                              className: "px-4 sm:px-5 pb-5 pt-4 border-t border-line",
                              children: l === u.n && i.jsx(Qm, { s: u }),
                            }),
                          ],
                        },
                        u.n,
                      );
                    }),
                  }),
                ],
              }),
            },
            c.n,
          );
        }),
      ],
    });
  }
  function Xm() {
    const { state: e, update: t, d: n, isAdmin: s } = U(),
      r = (l, a, o) =>
        t((c) => {
          c.sessions[l] = { ...(c.sessions[l] || {}), [a]: o };
        });
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(Ge, {
          eyebrow: "Mentorship timeline",
          title: "Session",
          em: "schedule",
          lede: "Organized by relative months. Add dates and call times whenever a session is booked.",
          children: i.jsx("dl", {
            className: "mt-7 grid grid-cols-2 md:grid-cols-4 gap-px bg-line border border-line rounded-card overflow-hidden",
            children: [
              ["Access", "One full year"],
              ["Recommended pace", "Every two weeks"],
              ["Total calls", "12 × 60 min"],
              ["Completed", `${n.sessionsDone} of 12`],
            ].map(([l, a]) =>
              i.jsxs(
                "div",
                {
                  className: "bg-char px-4 py-3.5",
                  children: [
                    i.jsx("dt", { className: "label-sm", children: l }),
                    i.jsx("dd", { className: "mt-1.5 font-semibold text-[15px]", children: a }),
                  ],
                },
                l,
              ),
            ),
          }),
        }),
        i.jsxs(de, {
          className: "py-8 flex flex-col gap-4",
          children: [
            i.jsxs("div", {
              className: "grid sm:grid-cols-2 gap-3",
              children: [
                i.jsxs("div", {
                  className: "card p-4 flex items-center gap-3",
                  children: [
                    i.jsx(Ce, { on: !0 }),
                    i.jsxs("span", {
                      children: [
                        i.jsx("span", { className: "label-sm block", children: "Onboarding call" }),
                        "Completed · not one of the 12 sessions",
                      ],
                    }),
                  ],
                }),
                i.jsxs("button", {
                  type: "button",
                  onClick: () => J("accelerator"),
                  className: "card p-4 flex items-center gap-3 text-left hover:border-dim",
                  children: [
                    i.jsx(Ce, { on: n.accDone === n.accTotal }),
                    i.jsxs("span", {
                      children: [
                        i.jsx("span", { className: "label-sm block", children: "Business Accelerator" }),
                        "Before Session 01 · ",
                        oe(n.accDone, n.accTotal),
                        "% complete",
                      ],
                    }),
                  ],
                }),
              ],
            }),
            Is.map((l) =>
              i.jsxs(
                "div",
                {
                  className: "card overflow-hidden",
                  children: [
                    i.jsxs("div", {
                      className: "px-5 py-3 border-b border-line bg-raise flex justify-between gap-3",
                      children: [
                        i.jsxs("span", {
                          className: "font-display font-bold uppercase text-[18px] leading-tight",
                          children: ["Month ", A(l.n)],
                        }),
                        i.jsx("span", { className: "label-sm text-right hidden sm:block", children: l.title }),
                      ],
                    }),
                    $e
                      .filter((a) => a.month === l.n)
                      .map((a) => {
                        const o = e.sessions[a.n] || {};
                        return i.jsxs(
                          "div",
                          {
                            className:
                              "px-5 py-4 border-b border-line last:border-0 grid md:grid-cols-[minmax(0,1fr)_auto] gap-3 items-center",
                            children: [
                              i.jsxs("button", {
                                type: "button",
                                role: "checkbox",
                                "aria-checked": !!o.done,
                                disabled: !s,
                                className: "group flex gap-3 items-start text-left disabled:cursor-default",
                                onClick: () => r(a.n, "done", !o.done),
                                children: [
                                  i.jsx(Ce, { on: !!o.done }),
                                  i.jsxs("span", {
                                    children: [
                                      i.jsxs("span", { className: "label-sm block", children: ["Session ", A(a.n), " · 60 min"] }),
                                      i.jsx("span", { className: `font-semibold ${o.done ? "text-mute" : ""}`, children: a.title }),
                                    ],
                                  }),
                                ],
                              }),
                              i.jsxs("div", {
                                className: "grid grid-cols-[minmax(0,1fr)_minmax(0,110px)_auto] gap-2 items-center",
                                children: [
                                  i.jsx("input", {
                                    className: "input py-2",
                                    "aria-label": `Session ${a.n} date`,
                                    placeholder: s ? "Date (optional)" : "Date to be set",
                                    readOnly: !s,
                                    value: o.date || "",
                                    onChange: (c) => r(a.n, "date", c.target.value),
                                  }),
                                  i.jsx("input", {
                                    className: "input py-2",
                                    "aria-label": `Session ${a.n} time`,
                                    placeholder: s ? "Time" : "—",
                                    readOnly: !s,
                                    value: o.time || "",
                                    onChange: (c) => r(a.n, "time", c.target.value),
                                  }),
                                  i.jsx("button", {
                                    type: "button",
                                    className: "chip",
                                    onClick: () => J(`roadmap-s${a.n}`),
                                    "aria-label": `Session ${a.n} details`,
                                    children: i.jsx(Z.arrow, {}),
                                  }),
                                ],
                              }),
                            ],
                          },
                          a.n,
                        );
                      }),
                  ],
                },
                l.n,
              ),
            ),
          ],
        }),
        i.jsxs(q, {
          label: "Every call",
          title: "Structure of each mentorship call",
          children: [
            i.jsx("div", { className: "card p-5", children: i.jsx(Tu, { rows: um }) }),
            i.jsxs("ul", {
              className: "dot-list mt-5 flex flex-col gap-2 text-[15px] max-w-[46rem]",
              children: [
                i.jsx("li", { children: "Session 01 follows its specialized business setup agenda." }),
                i.jsx("li", { children: "Every session ends with clear action items and objectives for the following two weeks." }),
                i.jsx("li", { children: "If an important client opportunity comes in, the session can be adjusted to prioritize it." }),
                i.jsx("li", {
                  children: "The detailed teaching topics are a guide, not a requirement to cover every topic within a single hour.",
                }),
                i.jsx("li", {
                  children: "The existing Passion to Profit lessons, The Vault and independent assignments support each session.",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function Jm({ param: e }) {
    var y, b;
    const { state: t, update: n, isAdmin: s } = U(),
      [r, l] = C.useState(() => (Number(e) >= 1 && Number(e) <= 12 ? Number(e) : 1));
    C.useEffect(() => {
      Number(e) >= 1 && Number(e) <= 12 && l(Number(e));
    }, [e]);
    const a = $e.find((N) => N.n === r),
      o = t.notes[r] || {},
      c = (N, m) =>
        n((p) => {
          p.notes[r] = { ...(p.notes[r] || {}), [N]: m };
        }),
      d = !!((y = t.sessions[r]) != null && y.done),
      f = t.custom.filter((N) => Number(N.session) === r),
      [u, h] = C.useState({ title: "", priority: "Medium", deadline: "" }),
      x = (N) => {
        (N.preventDefault(),
          u.title.trim() &&
            (n((m) => {
              (m.custom.push({
                id: "c-" + Fs(),
                title: u.title.trim(),
                session: r,
                category: "Mentor Assignment",
                priority: u.priority,
                desc: `Assigned in Session ${A(r)}`,
              }),
                u.deadline && (m.meta[m.custom[m.custom.length - 1].id] = { deadline: u.deadline }));
            }),
            h({ title: "", priority: "Medium", deadline: "" })));
      };
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(Ge, {
          eyebrow: "After each call",
          title: "Session",
          em: "notes",
          lede: "One page per session. Filled in after the call takes place.",
        }),
        i.jsx(de, { className: "pt-6", children: i.jsx(Pu, { tabs: $e.map((N) => [N.n, `S${A(N.n)}`]), value: r, onChange: l }) }),
        i.jsxs(de, {
          className: "py-6 flex flex-col gap-4",
          children: [
            i.jsxs("div", {
              className: "card p-5 grid sm:grid-cols-[minmax(0,1fr)_200px] gap-4 items-end",
              children: [
                i.jsxs("div", {
                  children: [
                    i.jsxs("span", { className: "label-sm", children: ["Session ", A(r), " · Month ", A(a.month)] }),
                    i.jsx("h2", { className: "h2 mt-2", children: o.topic || a.title }),
                    i.jsx("input", {
                      className: "input mt-3",
                      readOnly: !s,
                      "aria-label": "Session topic",
                      placeholder: `Session topic · ${a.title}`,
                      value: o.topic || "",
                      onChange: (N) => c("topic", N.target.value),
                    }),
                  ],
                }),
                i.jsx(V, {
                  label: "Session date (optional)",
                  children: i.jsx("input", {
                    className: "input",
                    readOnly: !s,
                    value: o.date ?? ((b = t.sessions[r]) == null ? void 0 : b.date) ?? "",
                    onChange: (N) => c("date", N.target.value),
                    placeholder: s ? "Add date" : "Not set yet",
                  }),
                }),
              ],
            }),
            !d && i.jsx(As, { blue: !1, children: "This session hasn't taken place yet. Notes stay empty until after the call." }),
            i.jsx("div", {
              className: "grid md:grid-cols-2 gap-3",
              children: vu.map(([N, m]) =>
                i.jsxs(
                  "label",
                  {
                    className: "card p-4 block",
                    children: [
                      i.jsxs("span", {
                        className: "label-sm block mb-2",
                        children: [
                          m,
                          !s && N === "questions" && i.jsx("span", { className: "text-volt-hi", children: " · you can edit this" }),
                        ],
                      }),
                      i.jsx("textarea", {
                        className: "input",
                        readOnly: !s && N !== "questions",
                        placeholder: !s && N !== "questions" ? "David fills this in after the call." : "",
                        value: o[N] || "",
                        onChange: (p) => c(N, p.target.value),
                      }),
                    ],
                  },
                  N,
                ),
              ),
            }),
            s &&
              i.jsxs("div", {
                className: "card p-5",
                children: [
                  i.jsx("span", { className: "label", children: "Add an assignment from this call" }),
                  i.jsxs("form", {
                    onSubmit: x,
                    className: "mt-3 grid sm:grid-cols-[minmax(0,1fr)_140px_170px_auto] gap-2",
                    children: [
                      i.jsx("input", {
                        className: "input",
                        placeholder: "Assignment",
                        value: u.title,
                        onChange: (N) => h({ ...u, title: N.target.value }),
                        "aria-label": "Assignment title",
                      }),
                      i.jsx("select", {
                        className: "input",
                        value: u.priority,
                        onChange: (N) => h({ ...u, priority: N.target.value }),
                        "aria-label": "Priority",
                        children: ["High", "Medium", "Low"].map((N) => i.jsx("option", { children: N }, N)),
                      }),
                      i.jsx("input", {
                        className: "input",
                        type: "date",
                        value: u.deadline,
                        onChange: (N) => h({ ...u, deadline: N.target.value }),
                        "aria-label": "Deadline (optional)",
                      }),
                      i.jsx("button", { type: "submit", className: "chip-blue min-h-[46px]", children: "Add to tracker" }),
                    ],
                  }),
                  f.length > 0 &&
                    i.jsx("div", {
                      className: "mt-3 divide-y divide-line",
                      children: f.map((N) => i.jsx(wt, { id: N.id, sub: N.priority + " priority", children: N.title }, N.id)),
                    }),
                ],
              }),
            !s &&
              f.length > 0 &&
              i.jsxs("div", {
                className: "card p-5",
                children: [
                  i.jsx("span", { className: "label", children: "Assignments from this call" }),
                  i.jsx("div", {
                    className: "mt-1 divide-y divide-line",
                    children: f.map((N) => i.jsx(wt, { id: N.id, sub: N.priority + " priority", children: N.title }, N.id)),
                  }),
                ],
              }),
          ],
        }),
      ],
    });
  }
  function Zm() {
    const [e, t] = C.useState(1),
      n = ji[e - 1];
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(Ge, {
          eyebrow: "Three progressive stages",
          title: "Personal brand",
          em: "strategy",
          lede: `Position ${I.first} as one of the top ${I.role}s in ${I.city} by showcasing standout creative work, developing a recognizable identity and gradually building a deeper connection with the audience.`,
          children: i.jsxs("div", {
            className: "mt-6 grid sm:grid-cols-3 gap-3 max-w-[48rem]",
            children: [
              i.jsx(he, { value: P.short(I.followersStart), label: `Starting ${I.platform} audience` }),
              i.jsx(he, { value: P.short(I.followersTarget), label: "Growth target", blue: !0 }),
              i.jsx(he, { value: "1 / wk", label: "Required: high-effort BTS vs. Results" }),
            ],
          }),
        }),
        i.jsx(ef, {}),
        i.jsx(de, {
          className: "pt-8",
          children: i.jsx(As, {
            children: `The strategy prioritizes quality over quantity. Creative authority, audience quality and qualified client inquiries come before follower count alone. ${I.first} should not be overwhelmed with content while establishing the business.`,
          }),
        }),
        i.jsxs(q, {
          label: "Personal brand progression",
          title: "From work to voice to authority",
          children: [
            i.jsx("ol", {
              className: "grid md:grid-cols-3 gap-3",
              children: ji.map((s) =>
                i.jsx(
                  "li",
                  {
                    children: i.jsxs("button", {
                      type: "button",
                      onClick: () => t(s.n),
                      className: `w-full h-full text-left p-5 rounded-card border transition-colors ${e === s.n ? "bg-volt-soft border-volt" : "bg-char border-line hover:border-dim"}`,
                      children: [
                        i.jsxs("span", {
                          className: `label-sm ${e === s.n ? "text-volt-hi" : ""}`,
                          children: ["Stage ", A(s.n), " · ", s.when],
                        }),
                        i.jsx("span", {
                          className: "flex gap-1.5 mt-4",
                          "aria-label": `${s.perWeek} video${s.perWeek > 1 ? "s" : ""} per week`,
                          children: [1, 2, 3].map((r) =>
                            i.jsx(
                              "span",
                              {
                                className: `h-9 flex-1 rounded-lg ${r <= s.perWeek ? (r === 1 ? "bg-volt" : "bg-volt/45") : "border border-dashed border-line"}`,
                              },
                              r,
                            ),
                          ),
                        }),
                        i.jsx("span", {
                          className: "block mt-4 font-display font-bold uppercase text-[22px] leading-none",
                          children: s.name,
                        }),
                        i.jsxs("span", {
                          className: "block mt-2 text-[14px] text-mute",
                          children: [s.perWeek, " video", s.perWeek > 1 ? "s" : "", " per week — ", s.short],
                        }),
                      ],
                    }),
                  },
                  s.n,
                ),
              ),
            }),
            i.jsx("p", {
              className: "mt-4 text-[14px] text-mute max-w-[46rem]",
              children: `The one high-effort BTS vs. Results video remains the foundation throughout. Additional content is only introduced once ${I.first} has shown consistency and has capacity; posting requirements never increase just because another month has passed.`,
            }),
          ],
        }),
        i.jsxs(q, {
          label: `Stage ${A(n.n)} · ${n.when}`,
          title: n.name,
          children: [
            i.jsxs("div", {
              className: "grid lg:grid-cols-2 gap-4",
              children: [
                i.jsxs("div", {
                  className: "flex flex-col gap-4",
                  children: [
                    i.jsxs("div", {
                      className: "card-blue p-5",
                      children: [
                        i.jsx("span", {
                          className: "label text-volt-hi",
                          children: n.required ? "Required posting frequency" : "Posting frequency",
                        }),
                        i.jsx("p", { className: "mt-2 text-[18px] font-semibold", children: n.freq }),
                        n.mix &&
                          i.jsx("ul", {
                            className: "dot-list mt-3 flex flex-col gap-1.5 text-[15px]",
                            children: n.mix.map((s) => i.jsx("li", { children: s }, s)),
                          }),
                      ],
                    }),
                    i.jsx("p", { className: "text-[16px] text-[#d4d7de]", children: n.intro }),
                    n.first &&
                      i.jsxs("div", {
                        className: "card p-5",
                        children: [
                          i.jsx("span", { className: "label", children: "First video" }),
                          i.jsx("p", { className: "mt-2 font-display font-bold uppercase text-[24px] leading-none", children: n.first }),
                        ],
                      }),
                    n.structure &&
                      i.jsxs("div", {
                        className: "card p-5",
                        children: [
                          i.jsx("span", { className: "label", children: "Recommended video structure" }),
                          i.jsx("ol", {
                            className: "mt-3 grid grid-cols-3 gap-2",
                            children: n.structure.map(([s, r], l) =>
                              i.jsxs(
                                "li",
                                {
                                  className: "bg-ink border border-line rounded-[14px] p-3",
                                  children: [
                                    i.jsx("span", { className: "font-mono text-[11px] font-bold text-volt-hi", children: A(l + 1) }),
                                    i.jsx("span", { className: "block font-semibold mt-1", children: s }),
                                    i.jsx("span", { className: "block text-[13px] text-mute mt-1 leading-snug", children: r }),
                                  ],
                                },
                                s,
                              ),
                            ),
                          }),
                        ],
                      }),
                  ],
                }),
                i.jsxs("div", {
                  className: "flex flex-col gap-4",
                  children: [
                    i.jsxs("div", {
                      className: "card p-5",
                      children: [
                        i.jsx("span", { className: "label", children: n.ideasTitle }),
                        i.jsx("ul", {
                          className: "dot-list mt-3 flex flex-col gap-1.5 text-[15px]",
                          children: n.ideas.map((s) => i.jsx("li", { children: s }, s)),
                        }),
                      ],
                    }),
                    i.jsxs("div", {
                      className: "card p-5",
                      children: [
                        i.jsx("span", { className: "label", children: "Objectives" }),
                        i.jsx("ul", {
                          className: "dot-list mt-3 flex flex-col gap-1.5 text-[15px]",
                          children: n.objectives.map((s) => i.jsx("li", { children: s }, s)),
                        }),
                        n.note && i.jsx("p", { className: "mt-4 text-[15px] font-semibold", children: n.note }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            i.jsx("div", {
              className: "mt-4",
              children: i.jsx(Pu, { tabs: ji.map((s) => [s.n, `Stage ${A(s.n)}`]), value: e, onChange: t }),
            }),
          ],
        }),
        i.jsx(tf, {}),
        i.jsx(nf, {}),
        i.jsx(sf, {}),
      ],
    });
  }
  function ef() {
    const e = Ni,
      t = ["bg-volt", "bg-volt/60", "bg-volt/30"];
    return i.jsxs(q, {
      id: "strategy",
      label: `${I.first} — Personal Brand Strategy`,
      title: "Your content strategy",
      children: [
        i.jsxs("div", {
          className: "card-blue p-5 sm:p-6",
          children: [
            i.jsx("span", { className: "label text-volt-hi", children: "Goal" }),
            i.jsx("p", { className: "mt-2 text-[clamp(19px,2.4vw,24px)] font-semibold leading-snug max-w-[46rem]", children: e.goal }),
          ],
        }),
        i.jsxs("div", {
          className: "mt-5",
          children: [
            i.jsxs("div", {
              className: "flex justify-between items-end gap-3",
              children: [
                i.jsx("span", { className: "label", children: "Content mix · 3 pillars" }),
                i.jsx("span", { className: "label-sm", children: "Share of your content" }),
              ],
            }),
            i.jsx("div", {
              className: "mt-3 flex h-11 rounded-xl overflow-hidden border border-line",
              role: "img",
              "aria-label": "Content mix: " + e.pillars.map((n) => `${n.name} ${n.share}%`).join(", "),
              children: e.pillars.map((n, s) =>
                i.jsxs(
                  "div",
                  {
                    style: { width: `${n.share}%` },
                    className: `${t[s]} grid place-items-center font-mono text-[12px] font-bold text-white ${s ? "border-l border-ink" : ""}`,
                    children: [n.share, "%"],
                  },
                  n.name,
                ),
              ),
            }),
          ],
        }),
        i.jsx("ol", {
          className: "mt-4 grid md:grid-cols-3 gap-3",
          children: e.pillars.map((n, s) =>
            i.jsxs(
              "li",
              {
                className: "card p-5 flex flex-col",
                children: [
                  i.jsxs("div", {
                    className: "flex justify-between items-start gap-3",
                    children: [
                      i.jsx("span", { className: "num-n", children: A(s + 1) }),
                      i.jsxs("b", {
                        className: `font-display text-[40px] leading-none ${s === 0 ? "text-volt-hi" : ""}`,
                        children: [n.share, "%"],
                      }),
                    ],
                  }),
                  i.jsx("h3", { className: "h3 mt-4", children: n.name }),
                  i.jsx("p", { className: "mt-2 text-[15px] text-[#d4d7de]", children: n.body }),
                  i.jsxs("p", {
                    className: "mt-auto pt-4 text-[14px] font-semibold",
                    children: [i.jsx("span", { className: "label-sm text-volt-hi mr-2", children: "Why" }), n.aim],
                  }),
                ],
              },
              n.name,
            ),
          ),
        }),
        i.jsxs("div", {
          className: "mt-4 card p-5 grid md:grid-cols-[minmax(0,1fr)_auto] gap-4 items-center",
          children: [
            i.jsxs("div", {
              children: [
                i.jsx("span", { className: "label", children: "Posting strategy" }),
                i.jsx("p", { className: "mt-2 text-[17px] font-semibold leading-snug", children: e.posting }),
              ],
            }),
            i.jsxs("div", {
              className: "flex flex-wrap gap-2",
              children: [
                i.jsx("button", { type: "button", className: "chip-blue", onClick: () => J("brand-content"), children: "Plan a video" }),
                i.jsx("button", { type: "button", className: "chip", onClick: () => J("brand-weekly"), children: "This week's check-in" }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function tf() {
    const { state: e, update: t } = U(),
      [n, s] = C.useState(null),
      r = (a, o, c) =>
        t((d) => {
          d.content[a][o] = c;
        }),
      l = () => {
        const a = "ct-" + Fs();
        (t((o) => {
          o.content.push({
            id: a,
            idea: "",
            pillar: Fr[0],
            ref: "",
            date: "",
            status: "Idea",
            link: "",
            views: "",
            inquiries: "",
            notes: "",
          });
        }),
          s(a));
      };
    return i.jsxs(q, {
      id: "content",
      label: "Manual entries only",
      title: "Content planning tracker",
      right: i.jsx("button", { type: "button", className: "chip-blue", onClick: l, children: "Add content idea" }),
      children: [
        i.jsx("div", {
          className: "flex flex-col gap-2",
          children: e.content.map((a, o) => {
            const c = Vn(a.link);
            return i.jsxs(
              "div",
              {
                className: "card overflow-hidden",
                children: [
                  i.jsxs("div", {
                    className: "p-4 grid md:grid-cols-[minmax(0,1fr)_200px_auto] gap-3 items-center",
                    children: [
                      i.jsxs("div", {
                        children: [
                          i.jsx("input", {
                            className: "input py-2 font-semibold",
                            value: a.idea,
                            placeholder: "Content idea",
                            "aria-label": "Content idea",
                            onChange: (d) => r(o, "idea", d.target.value),
                          }),
                          i.jsxs("div", {
                            className: "mt-1.5 flex flex-wrap gap-x-4 gap-y-1 label-sm",
                            children: [
                              i.jsx("span", { children: a.pillar }),
                              a.views && i.jsxs("span", { children: [a.views, " views"] }),
                              a.inquiries && i.jsxs("span", { children: [a.inquiries, " inquiries"] }),
                              c &&
                                i.jsx("a", {
                                  className: "text-volt-hi",
                                  href: c,
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                  children: "Published video ↗",
                                }),
                            ],
                          }),
                        ],
                      }),
                      i.jsx("select", {
                        className: `input py-2 ${a.status === "Published" ? "border-volt text-volt-hi" : ""}`,
                        value: a.status,
                        "aria-label": "Production status",
                        onChange: (d) => r(o, "status", d.target.value),
                        children: hm.map((d) => i.jsx("option", { children: d }, d)),
                      }),
                      i.jsx("button", {
                        type: "button",
                        className: "chip",
                        onClick: () => s(n === a.id ? null : a.id),
                        "aria-expanded": n === a.id,
                        children: n === a.id ? "Close" : "Details",
                      }),
                    ],
                  }),
                  n === a.id &&
                    i.jsxs("div", {
                      className: "px-4 pb-4 pt-3 border-t border-line grid sm:grid-cols-2 lg:grid-cols-3 gap-3",
                      children: [
                        i.jsx(V, {
                          label: "Content pillar",
                          children: i.jsx("select", {
                            className: "input",
                            value: a.pillar,
                            onChange: (d) => r(o, "pillar", d.target.value),
                            children: [...Fr, ...(Fr.includes(a.pillar) ? [] : [a.pillar])].map((d) => i.jsx("option", { children: d }, d)),
                          }),
                        }),
                        i.jsx(V, {
                          label: "Reference link",
                          children: i.jsx("input", {
                            className: "input",
                            value: a.ref,
                            placeholder: "https://",
                            onChange: (d) => r(o, "ref", d.target.value),
                          }),
                        }),
                        i.jsx(V, {
                          label: "Planned publishing date (optional)",
                          children: i.jsx("input", {
                            className: "input",
                            type: "date",
                            value: a.date,
                            onChange: (d) => r(o, "date", d.target.value),
                          }),
                        }),
                        i.jsx(V, {
                          label: "Published video link",
                          children: i.jsx("input", {
                            className: "input",
                            value: a.link,
                            placeholder: "https://",
                            onChange: (d) => r(o, "link", d.target.value),
                          }),
                        }),
                        i.jsx(V, {
                          label: "Views",
                          children: i.jsx("input", {
                            className: "input",
                            inputMode: "numeric",
                            value: a.views,
                            onChange: (d) => r(o, "views", d.target.value),
                          }),
                        }),
                        i.jsx(V, {
                          label: "Client inquiries generated",
                          children: i.jsx("input", {
                            className: "input",
                            inputMode: "numeric",
                            value: a.inquiries,
                            onChange: (d) => r(o, "inquiries", d.target.value),
                          }),
                        }),
                        i.jsx("div", {
                          className: "sm:col-span-2 lg:col-span-3",
                          children: i.jsx(V, {
                            label: "Notes",
                            children: i.jsx("textarea", {
                              className: "input",
                              value: a.notes,
                              onChange: (d) => r(o, "notes", d.target.value),
                            }),
                          }),
                        }),
                        a.id !== "content-first" &&
                          i.jsx("div", {
                            children: i.jsx("button", {
                              type: "button",
                              className: "chip",
                              onClick: () =>
                                t((d) => {
                                  d.content.splice(o, 1);
                                }),
                              children: "Remove idea",
                            }),
                          }),
                      ],
                    }),
                ],
              },
              a.id,
            );
          }),
        }),
        i.jsx("p", {
          className: "mt-3 text-[13px] text-mute",
          children: "Statuses and performance numbers are entered by hand. Nothing connects to your social accounts.",
        }),
      ],
    });
  }
  function nf() {
    const { state: e, update: t } = U(),
      [n, s] = C.useState(6),
      r = Ws(),
      l = Array.from({ length: n }, (c, d) => Rl(r, -d)),
      a = Object.values(e.weeks).filter((c) => c.published).length,
      o = (c, d, f) =>
        t((u) => {
          u.weeks[c] = { ...ms(), ...(u.weeks[c] || {}), [d]: f };
        });
    return i.jsxs(q, {
      id: "weekly",
      label: "One high-effort video per week",
      title: "Weekly content accountability",
      right: i.jsxs("span", { className: "font-mono text-[12px] text-mute", children: [a, " week", a === 1 ? "" : "s", " completed"] }),
      children: [
        i.jsx("div", {
          className: "card divide-y divide-line",
          children: l.map((c) => {
            const d = e.weeks[c] || {};
            return i.jsxs(
              "div",
              {
                className: "p-4 grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-3 items-center",
                children: [
                  i.jsxs("button", {
                    type: "button",
                    role: "checkbox",
                    "aria-checked": !!d.published,
                    className: "group flex gap-3 items-start text-left",
                    onClick: () => o(c, "published", !d.published),
                    children: [
                      i.jsx(Ce, { on: !!d.published }),
                      i.jsxs("span", {
                        children: [
                          i.jsxs("span", { className: "label-sm block", children: [c === r ? "This week" : "Week", " · ", _n(c)] }),
                          d.published ? "BTS vs. Results video published" : "Confirm when published",
                        ],
                      }),
                    ],
                  }),
                  i.jsx("input", {
                    className: "input py-2",
                    placeholder: "Video link (optional)",
                    "aria-label": `Video link for ${_n(c)}`,
                    value: d.link || "",
                    onChange: (f) => o(c, "link", f.target.value),
                  }),
                ],
              },
              c,
            );
          }),
        }),
        i.jsx("button", { type: "button", className: "chip mt-3", onClick: () => s((c) => c + 6), children: "Show earlier weeks" }),
      ],
    });
  }
  function sf() {
    const { state: e, update: t, d: n } = U(),
      [s, r] = C.useState(""),
      l = n.followers || I.followersStart,
      a = oe(Math.max(0, l - I.followersStart), I.followersTarget - I.followersStart),
      o = (c) => {
        c.preventDefault();
        const d = Math.round(we(s));
        d &&
          (t((f) => {
            ((f.followers.current = String(d)), f.followers.history.unshift({ date: hr(new Date()), count: d }));
          }),
          r(""));
      };
    return i.jsx(q, {
      label: "Manual update",
      title: "Audience growth",
      children: i.jsxs("div", {
        className: "grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-4",
        children: [
          i.jsxs("div", {
            className: "card p-5",
            children: [
              i.jsxs("div", {
                className: "flex justify-between items-end gap-3",
                children: [
                  i.jsxs("div", {
                    children: [
                      i.jsx("span", { className: "label-sm", children: "Current followers" }),
                      i.jsx("b", {
                        className: "block font-display text-[clamp(40px,6vw,56px)] leading-none mt-2",
                        children: n.followers ? n.followers.toLocaleString("en-US") : "Not logged",
                      }),
                    ],
                  }),
                  i.jsxs("div", {
                    className: "text-right",
                    children: [
                      i.jsx("span", { className: "label-sm", children: "Target" }),
                      i.jsx("b", {
                        className: "block font-display text-[28px] leading-none mt-2 text-volt-hi",
                        children: I.followersTarget.toLocaleString("en-US"),
                      }),
                    ],
                  }),
                ],
              }),
              i.jsx(He, { className: "mt-5", value: a }),
              i.jsxs("div", {
                className: "mt-2 flex justify-between label-sm",
                children: [
                  i.jsx("span", { children: "Start " + I.followersStart.toLocaleString("en-US") }),
                  i.jsxs("span", { children: [a, "% of the way"] }),
                ],
              }),
              i.jsxs("form", {
                onSubmit: o,
                className: "mt-5 flex gap-2",
                children: [
                  i.jsx("input", {
                    className: "input",
                    inputMode: "numeric",
                    placeholder: "Today's follower count",
                    value: s,
                    onChange: (c) => r(c.target.value),
                    "aria-label": "Follower count",
                  }),
                  i.jsx("button", { className: "chip-blue min-h-[46px] flex-none", type: "submit", children: "Update" }),
                ],
              }),
            ],
          }),
          i.jsxs("div", {
            className: "card p-5",
            children: [
              i.jsx("span", { className: "label", children: "History" }),
              e.followers.history.length
                ? i.jsx("ul", {
                    className: "mt-3 divide-y divide-line text-[15px]",
                    children: e.followers.history
                      .slice(0, 8)
                      .map((c, d) =>
                        i.jsxs(
                          "li",
                          {
                            className: "py-2 flex justify-between",
                            children: [
                              i.jsx("span", { className: "text-mute", children: c.date }),
                              i.jsx("b", { className: "font-semibold tabular-nums", children: c.count.toLocaleString("en-US") }),
                            ],
                          },
                          d,
                        ),
                      ),
                  })
                : i.jsx("p", {
                    className: "mt-3 text-[15px] text-mute",
                    children: `No updates yet. Log your count whenever you check ${I.platform}.`,
                  }),
            ],
          }),
        ],
      }),
    });
  }
  function rf() {
    const { state: e, update: t, d: n } = U(),
      [s, r] = C.useState(null),
      l = () => {
        const c = "deal-" + Fs();
        (t((d) => {
          d.deals.unshift({
            id: c,
            client: "",
            desc: "",
            value: "",
            estExp: "",
            actExp: "",
            collected: "",
            status: "Inquiry",
            closeDate: "",
            notes: "",
          });
        }),
          r(c));
      },
      a = (c, d, f) =>
        t((u) => {
          const h = u.deals.find((x) => x.id === c);
          h && (h[d] = f);
        }),
      o = (c) => n.closed.filter((d) => we(d.value) >= c);
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(Ge, {
          eyebrow: "Financial growth",
          title: "Financial",
          em: "milestones",
          lede: "Two distinct qualifying projects, pursued immediately. David guides active proposals, pricing and negotiations throughout the mentorship.",
        }),
        i.jsxs(q, {
          label: "Initial deal goals",
          title: `From ${tt(I.previousDeal)} to ${tt(I.deal1 + I.deal2)}`,
          children: [
            i.jsxs("div", {
              className: "grid md:grid-cols-4 gap-3 relative",
              children: [
                i.jsxs("div", {
                  className: "card p-5",
                  children: [
                    i.jsx("span", { className: "label-sm", children: "Starting point" }),
                    i.jsx("b", {
                      className: "block font-display text-[clamp(34px,4vw,44px)] leading-none mt-3 text-mute",
                      children: tt(I.previousDeal),
                    }),
                    i.jsx("p", { className: "text-[14px] text-mute mt-3", children: "Previous highest independent project." }),
                  ],
                }),
                i.jsx(Zo, {
                  k: "m3500",
                  min: I.deal1,
                  title: "Milestone 01",
                  target: "Month 01",
                  body: `Close the first independent project valued at ${tt(I.deal1)} or more.`,
                  options: o(I.deal1),
                  other: e.fin.m5000.dealId,
                }),
                i.jsx(Zo, {
                  k: "m5000",
                  min: I.deal2,
                  title: "Milestone 02",
                  target: "Month 02",
                  body: `Close a separate independent project valued at ${tt(I.deal2)} or more.`,
                  options: o(I.deal2),
                  other: e.fin.m3500.dealId,
                }),
                i.jsxs("div", {
                  className: "card-blue p-5",
                  children: [
                    i.jsx("span", { className: "label-sm text-volt-hi", children: "Combined target" }),
                    i.jsx("b", {
                      className: "block font-display text-[clamp(34px,4vw,44px)] leading-none mt-3 text-volt-hi",
                      children: tt(I.deal1 + I.deal2),
                    }),
                    i.jsx("p", { className: "text-[14px] mt-3", children: "New contracted revenue across both milestones." }),
                  ],
                }),
              ],
            }),
            i.jsxs("ul", {
              className: "dot-list mt-5 flex flex-col gap-2 text-[15px] max-w-[48rem]",
              children: [
                i.jsx("li", {
                  children:
                    "Both milestones are pursued immediately. There's no need to wait for the advanced sales or negotiation sessions.",
                }),
                i.jsx("li", {
                  children: `The milestones require two distinct qualifying projects. One ${tt(I.deal2)} deal does not count as both.`,
                }),
                i.jsx("li", { children: "Once both are achieved, new financial objectives get set from actual progress." }),
                i.jsx("li", { children: "Financial goals are targets, not guaranteed results." }),
              ],
            }),
          ],
        }),
        i.jsxs(q, {
          label: "Calculated from closed deals",
          title: "Revenue summary",
          children: [
            i.jsxs("div", {
              className: "grid grid-cols-2 lg:grid-cols-5 gap-3",
              children: [
                i.jsx(he, {
                  value: tt(n.contracted),
                  label: "Contracted revenue",
                  sub: "Closed, in production and completed deals",
                  blue: !0,
                }),
                i.jsx(he, { value: tt(n.collected), label: "Revenue collected", sub: "Payments actually received" }),
                i.jsx(he, { value: tt(n.outstanding), label: "Outstanding payments", sub: "Contracted but not yet collected" }),
                i.jsx(he, { value: tt(n.grossProfit), label: "Est. gross profit", sub: "Contract value minus production expenses" }),
                i.jsx(he, {
                  value: tt(n.avgDeal),
                  label: "Average closed deal",
                  sub: `${n.closed.length} closed deal${n.closed.length === 1 ? "" : "s"}`,
                }),
              ],
            }),
            i.jsx("p", {
              className: "mt-3 text-[13px] text-mute",
              children:
                "Opportunities that haven't closed are excluded from contracted revenue. Gross profit uses actual expenses when entered, otherwise the estimate.",
            }),
          ],
        }),
        i.jsxs(q, {
          id: "deals",
          label: "Manual entries",
          title: "Deal tracker",
          right: i.jsx("button", { type: "button", className: "chip-blue", onClick: l, children: "Add a deal" }),
          children: [
            e.deals.length === 0 &&
              i.jsx("div", {
                className: "card p-6 text-center text-mute",
                children: "No deals yet. Add every real opportunity, from first inquiry to completed project.",
              }),
            i.jsx("div", {
              className: "flex flex-col gap-2",
              children: e.deals.map((c) => {
                const d = _a.includes(c.status),
                  f = d ? Math.max(0, we(c.value) - we(c.collected)) : 0;
                return i.jsxs(
                  "div",
                  {
                    className: `overflow-hidden ${d ? "card-blue" : "card"}`,
                    children: [
                      i.jsxs("button", {
                        type: "button",
                        onClick: () => r(s === c.id ? null : c.id),
                        "aria-expanded": s === c.id,
                        className:
                          "w-full p-4 grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_140px_130px_auto] gap-3 items-center text-left",
                        children: [
                          i.jsxs("span", {
                            children: [
                              i.jsx("span", { className: "font-semibold block", children: c.client || "New deal" }),
                              i.jsx("span", { className: "text-[13px] text-mute", children: c.desc || "Add a project description" }),
                            ],
                          }),
                          i.jsx("span", { className: "hidden sm:block label-sm", children: c.status }),
                          i.jsx("b", {
                            className: "font-display text-[22px] leading-none text-right whitespace-nowrap",
                            children: c.value ? tt(we(c.value)) : "—",
                          }),
                          i.jsx("span", {
                            className: "pm w-8 h-8 rounded-full border border-line grid place-items-center",
                            style:
                              s === c.id ? { transform: "rotate(45deg)", background: "var(--volt)", borderColor: "var(--volt)" } : null,
                            children: i.jsx(Z.plus, {}),
                          }),
                        ],
                      }),
                      s === c.id &&
                        i.jsxs("div", {
                          className: "px-4 pb-4 pt-3 border-t border-line grid sm:grid-cols-2 lg:grid-cols-4 gap-3",
                          children: [
                            i.jsx(V, {
                              label: "Client name",
                              children: i.jsx("input", {
                                className: "input",
                                value: c.client,
                                onChange: (u) => a(c.id, "client", u.target.value),
                              }),
                            }),
                            i.jsx("div", {
                              className: "sm:col-span-1 lg:col-span-2",
                              children: i.jsx(V, {
                                label: "Project description",
                                children: i.jsx("input", {
                                  className: "input",
                                  value: c.desc,
                                  onChange: (u) => a(c.id, "desc", u.target.value),
                                }),
                              }),
                            }),
                            i.jsx(V, {
                              label: "Project status",
                              children: i.jsx("select", {
                                className: "input",
                                value: c.status,
                                onChange: (u) => a(c.id, "status", u.target.value),
                                children: mm.map((u) => i.jsx("option", { children: u }, u)),
                              }),
                            }),
                            i.jsx(V, {
                              label: "Contracted value ($)",
                              children: i.jsx("input", {
                                className: "input",
                                inputMode: "decimal",
                                value: c.value,
                                onChange: (u) => a(c.id, "value", u.target.value),
                              }),
                            }),
                            i.jsx(V, {
                              label: "Estimated production expenses ($)",
                              children: i.jsx("input", {
                                className: "input",
                                inputMode: "decimal",
                                value: c.estExp,
                                onChange: (u) => a(c.id, "estExp", u.target.value),
                              }),
                            }),
                            i.jsx(V, {
                              label: "Actual production expenses ($)",
                              children: i.jsx("input", {
                                className: "input",
                                inputMode: "decimal",
                                value: c.actExp,
                                placeholder: "When available",
                                onChange: (u) => a(c.id, "actExp", u.target.value),
                              }),
                            }),
                            i.jsx(V, {
                              label: "Revenue collected ($)",
                              children: i.jsx("input", {
                                className: "input",
                                inputMode: "decimal",
                                value: c.collected,
                                onChange: (u) => a(c.id, "collected", u.target.value),
                              }),
                            }),
                            i.jsx(V, {
                              label: "Outstanding payment",
                              hint: d ? "Contract value minus collected" : "Applies once the deal closes",
                              children: i.jsx("div", { className: "input bg-raise tabular-nums", children: tt(f) }),
                            }),
                            i.jsx(V, {
                              label: "Closing date (optional)",
                              children: i.jsx("input", {
                                className: "input",
                                type: "date",
                                value: c.closeDate,
                                onChange: (u) => a(c.id, "closeDate", u.target.value),
                              }),
                            }),
                            i.jsx("div", {
                              className: "sm:col-span-2",
                              children: i.jsx(V, {
                                label: "Additional notes",
                                children: i.jsx("textarea", {
                                  className: "input",
                                  value: c.notes,
                                  onChange: (u) => a(c.id, "notes", u.target.value),
                                }),
                              }),
                            }),
                            i.jsx("div", {
                              className: "sm:col-span-2 lg:col-span-4",
                              children: i.jsx("button", {
                                type: "button",
                                className: "chip",
                                onClick: () =>
                                  t((u) => {
                                    u.deals = u.deals.filter((h) => h.id !== c.id);
                                    for (const h of ["m3500", "m5000"])
                                      u.fin[h].dealId === c.id && (u.fin[h] = { achieved: !1, dealId: "" });
                                  }),
                                children: "Delete deal",
                              }),
                            }),
                          ],
                        }),
                    ],
                  },
                  c.id,
                );
              }),
            }),
          ],
        }),
      ],
    });
  }
  function Zo({ k: e, title: t, target: n, body: s, options: r, other: l, min: a }) {
    const { state: o, update: c, isAdmin: d } = U(),
      f = o.fin[e],
      u = r.filter((y) => y.id !== l),
      h = o.deals.find((y) => y.id === f.dealId),
      x = h && _a.includes(h.status) && we(h.value) >= a && h.id !== l;
    return i.jsxs("div", {
      className: `p-5 flex flex-col ${f.achieved ? "card-blue" : "card"}`,
      children: [
        i.jsxs("span", { className: `label-sm ${f.achieved ? "text-volt-hi" : ""}`, children: [t, " · Target ", n] }),
        i.jsx("b", {
          className: `block font-display text-[clamp(34px,4vw,44px)] leading-none mt-3 ${f.achieved ? "text-volt-hi" : ""}`,
          children: tt(a),
        }),
        i.jsx("p", { className: "text-[14px] text-mute mt-3", children: s }),
        d
          ? i.jsxs("div", {
              className: "mt-auto pt-4 flex flex-col gap-2",
              children: [
                i.jsxs("select", {
                  className: "input py-2 text-[14px]",
                  "aria-label": `Qualifying deal for ${t}`,
                  value: f.dealId,
                  disabled: f.achieved,
                  onChange: (y) =>
                    c((b) => {
                      b.fin[e].dealId = y.target.value;
                    }),
                  children: [
                    i.jsx("option", { value: "", children: u.length ? "Choose the qualifying deal" : "No qualifying closed deal yet" }),
                    u.map((y) => i.jsx("option", { value: y.id, children: (y.client || "Untitled") + " · " + tt(we(y.value)) }, y.id)),
                    h &&
                      !u.find((y) => y.id === h.id) &&
                      i.jsx("option", { value: h.id, children: (h.client || "Untitled") + " · " + tt(we(h.value)) }),
                  ],
                }),
                i.jsx("button", {
                  type: "button",
                  className: f.achieved ? "chip" : "chip-blue",
                  disabled: !f.achieved && !x,
                  onClick: () =>
                    c((y) => {
                      y.fin[e].achieved = !y.fin[e].achieved;
                    }),
                  children: f.achieved ? "Achieved · undo" : "Mark achieved",
                }),
              ],
            })
          : i.jsx("p", {
              className: "mt-auto pt-4 label-sm",
              children: f.achieved
                ? `Confirmed${h ? " · " + (h.client || "deal") : ""}`
                : "David confirms this once a qualifying deal closes",
            }),
      ],
    });
  }
  const di = { High: 0, Medium: 1, Low: 2 },
    lf = (e) => (e === 0 ? "Before Session 01" : `Session ${A(e)}`);
  function af() {
    const { state: e, d: t, update: n, isAdmin: s } = U(),
      r = C.useMemo(() => Aa(e, t), [e, t]),
      [l, a] = C.useState("focus"),
      [o, c] = C.useState("all"),
      [d, f] = C.useState("all"),
      [u, h] = C.useState("all"),
      [x, y] = C.useState(null),
      [b, N] = C.useState(!1),
      m = t.sessionsDone,
      p = (g) =>
        l === "focus" ? !g.done && g.session <= m : l === "upcoming" ? !g.done && g.session > m : l === "completed" ? g.done : !0,
      v = r
        .filter(
          (g) =>
            p(g) &&
            (o === "all" || (o === "0" ? g.session === 0 : g.month === Number(o))) &&
            (d === "all" || g.session === Number(d)) &&
            (u === "all" || g.category === u),
        )
        .sort((g, E) => g.done - E.done || di[g.priority] - di[E.priority] || g.session - E.session),
      w = r.filter((g) => !g.done && g.session <= m).sort((g, E) => di[g.priority] - di[E.priority] || g.session - E.session),
      k = w[0],
      S = {
        focus: w.length,
        upcoming: r.filter((g) => !g.done && g.session > m).length,
        completed: r.filter((g) => g.done).length,
        all: r.length,
      },
      T = (g, E, R) =>
        n((Y) => {
          Y.meta[g] = { ...(Y.meta[g] || {}), [E]: R };
        });
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(Ge, {
          eyebrow: "Centralized tracker",
          title: "Your",
          em: "assignments",
          lede: "Everything from the accelerator, the program, every session, your personal brand and each week, in one place. Checking a task here checks it everywhere.",
          children:
            k &&
            i.jsxs("div", {
              className: "mt-6 card-blue p-5 max-w-[40rem]",
              children: [
                i.jsx("span", { className: "label text-volt-hi", children: "Focus on next" }),
                i.jsx("p", { className: "mt-2 text-[18px] font-semibold leading-snug", children: k.title }),
                i.jsxs("p", { className: "mt-1 text-[14px] text-[#d4d7de]", children: [k.desc, " · ", k.priority, " priority"] }),
              ],
            }),
        }),
        i.jsxs(de, {
          className: "py-6 flex flex-col gap-3",
          children: [
            i.jsx("div", {
              className: "flex flex-wrap gap-2",
              children: [
                ["focus", "Current priorities"],
                ["upcoming", "Upcoming"],
                ["completed", "Completed"],
                ["all", "All"],
              ].map(([g, E]) =>
                i.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => a(g),
                    className: `chip ${l === g ? "chip-on" : ""}`,
                    children: [E, i.jsx("span", { className: "text-mute", children: S[g] })],
                  },
                  g,
                ),
              ),
            }),
            i.jsxs("div", {
              className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
              children: [
                i.jsxs("select", {
                  className: "input",
                  "aria-label": "Filter by month",
                  value: o,
                  onChange: (g) => c(g.target.value),
                  children: [
                    i.jsx("option", { value: "all", children: "All months" }),
                    i.jsx("option", { value: "0", children: "Preparation phase" }),
                    Is.map((g) => i.jsxs("option", { value: g.n, children: ["Month ", A(g.n)] }, g.n)),
                  ],
                }),
                i.jsxs("select", {
                  className: "input",
                  "aria-label": "Filter by session",
                  value: d,
                  onChange: (g) => f(g.target.value),
                  children: [
                    i.jsx("option", { value: "all", children: "All sessions" }),
                    i.jsx("option", { value: "0", children: "Before Session 01" }),
                    $e.map((g) => i.jsxs("option", { value: g.n, children: ["Session ", A(g.n)] }, g.n)),
                  ],
                }),
                i.jsxs("select", {
                  className: "input",
                  "aria-label": "Filter by category",
                  value: u,
                  onChange: (g) => h(g.target.value),
                  children: [
                    i.jsx("option", { value: "all", children: "All categories" }),
                    bu.map((g) => i.jsx("option", { children: g }, g)),
                  ],
                }),
              ],
            }),
            i.jsxs("p", {
              className: "text-[13px] text-mute",
              children: [
                "Current priorities show open work up to your latest completed session (",
                m ? `Session ${A(m)}` : "the preparation phase",
                "), plus this week's responsibilities.",
              ],
            }),
          ],
        }),
        i.jsxs(de, {
          className: "pb-8 flex flex-col gap-2",
          children: [
            v.length === 0 &&
              i.jsx("div", {
                className: "card p-6 text-center text-mute",
                children:
                  l === "focus" ? "Nothing open right now. Check Upcoming for what comes next." : "No assignments match these filters.",
              }),
            v.map((g) =>
              i.jsxs(
                "div",
                {
                  className: "card overflow-hidden",
                  children: [
                    i.jsxs("div", {
                      className: "p-3 sm:p-4 grid grid-cols-[minmax(0,1fr)_auto] gap-3 items-start",
                      children: [
                        g.derived
                          ? i.jsx(wt, { id: g.id, derived: !0, derivedTo: g.view, children: g.title })
                          : i.jsx(wt, { id: g.id, sub: g.desc, children: g.title }),
                        i.jsx("button", {
                          type: "button",
                          className: "chip mt-1.5",
                          "aria-expanded": x === g.id,
                          onClick: () => y(x === g.id ? null : g.id),
                          children: x === g.id ? "Close" : "Details",
                        }),
                      ],
                    }),
                    i.jsxs("div", {
                      className: "px-4 pb-3 -mt-1 flex flex-wrap gap-x-4 gap-y-1 label-sm pl-[52px]",
                      children: [
                        i.jsxs("span", { className: g.priority === "High" ? "text-volt-hi" : "", children: [g.priority, " priority"] }),
                        i.jsx("span", { children: lf(g.session) }),
                        i.jsx("span", { children: g.category }),
                        g.deadline && i.jsxs("span", { children: ["Due ", g.deadline] }),
                        g.notes && i.jsx("span", { children: "Has notes" }),
                      ],
                    }),
                    x === g.id &&
                      i.jsxs("div", {
                        className: "px-4 pb-4 pt-3 border-t border-line grid sm:grid-cols-[160px_180px_minmax(0,1fr)] gap-3",
                        children: [
                          i.jsx(V, {
                            label: "Priority",
                            children: i.jsx("select", {
                              className: "input",
                              disabled: !s,
                              value: g.priority,
                              onChange: (E) => T(g.id, "priority", E.target.value),
                              children: ["High", "Medium", "Low"].map((E) => i.jsx("option", { children: E }, E)),
                            }),
                          }),
                          i.jsx(V, {
                            label: "Deadline (optional)",
                            children: i.jsx("input", {
                              className: "input",
                              type: "date",
                              readOnly: !s,
                              value: g.deadline,
                              onChange: (E) => T(g.id, "deadline", E.target.value),
                            }),
                          }),
                          i.jsx(V, {
                            label: "Student notes",
                            children: i.jsx("textarea", {
                              className: "input min-h-[46px]",
                              value: g.notes,
                              onChange: (E) => T(g.id, "notes", E.target.value),
                            }),
                          }),
                          i.jsxs("div", {
                            className: "sm:col-span-3 flex flex-wrap gap-2",
                            children: [
                              g.view &&
                                i.jsx("button", {
                                  type: "button",
                                  className: "chip",
                                  onClick: () => J(g.view === "roadmap" ? `roadmap-s${g.session}` : g.view),
                                  children: "Open where it lives",
                                }),
                              g.custom &&
                                s &&
                                i.jsx("button", {
                                  type: "button",
                                  className: "chip",
                                  onClick: () =>
                                    n((E) => {
                                      ((E.custom = E.custom.filter((R) => R.id !== g.id)), delete E.meta[g.id], delete E.checks[g.id]);
                                    }),
                                  children: "Delete assignment",
                                }),
                            ],
                          }),
                        ],
                      }),
                  ],
                },
                g.id,
              ),
            ),
            s &&
              i.jsx("div", {
                className: "mt-3",
                children: b
                  ? i.jsx(of, { onDone: () => N(!1) })
                  : i.jsx("button", { type: "button", className: "chip-blue", onClick: () => N(!0), children: "Add an assignment" }),
              }),
          ],
        }),
      ],
    });
  }
  function of({ onDone: e }) {
    const { update: t } = U(),
      [n, s] = C.useState({ title: "", desc: "", session: "0", category: "Mentor Assignment", priority: "Medium", deadline: "" }),
      r = (l) => {
        if ((l.preventDefault(), !n.title.trim())) return;
        const a = "c-" + Fs();
        (t((o) => {
          (o.custom.push({
            id: a,
            title: n.title.trim(),
            desc: n.desc.trim(),
            session: Number(n.session),
            category: n.category,
            priority: n.priority,
          }),
            n.deadline && (o.meta[a] = { deadline: n.deadline }));
        }),
          e());
      };
    return i.jsxs("form", {
      onSubmit: r,
      className: "card p-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3",
      children: [
        i.jsx("div", {
          className: "sm:col-span-2 lg:col-span-3",
          children: i.jsx(V, {
            label: "Assignment title",
            children: i.jsx("input", {
              className: "input",
              value: n.title,
              autoFocus: !0,
              onChange: (l) => s({ ...n, title: l.target.value }),
            }),
          }),
        }),
        i.jsx("div", {
          className: "sm:col-span-2 lg:col-span-3",
          children: i.jsx(V, {
            label: "Description",
            children: i.jsx("input", { className: "input", value: n.desc, onChange: (l) => s({ ...n, desc: l.target.value }) }),
          }),
        }),
        i.jsx(V, {
          label: "Associated session",
          children: i.jsxs("select", {
            className: "input",
            value: n.session,
            onChange: (l) => s({ ...n, session: l.target.value }),
            children: [
              i.jsx("option", { value: "0", children: "Before Session 01" }),
              $e.map((l) => i.jsxs("option", { value: l.n, children: ["Session ", A(l.n)] }, l.n)),
            ],
          }),
        }),
        i.jsx(V, {
          label: "Category",
          children: i.jsx("select", {
            className: "input",
            value: n.category,
            onChange: (l) => s({ ...n, category: l.target.value }),
            children: bu.filter((l) => l !== "Weekly").map((l) => i.jsx("option", { children: l }, l)),
          }),
        }),
        i.jsx(V, {
          label: "Priority",
          children: i.jsx("select", {
            className: "input",
            value: n.priority,
            onChange: (l) => s({ ...n, priority: l.target.value }),
            children: ["High", "Medium", "Low"].map((l) => i.jsx("option", { children: l }, l)),
          }),
        }),
        i.jsx(V, {
          label: "Deadline (optional)",
          children: i.jsx("input", {
            className: "input",
            type: "date",
            value: n.deadline,
            onChange: (l) => s({ ...n, deadline: l.target.value }),
          }),
        }),
        i.jsxs("div", {
          className: "sm:col-span-2 flex gap-2 items-end",
          children: [
            i.jsx("button", { className: "chip-blue min-h-[46px]", type: "submit", children: "Add assignment" }),
            i.jsx("button", { className: "chip min-h-[46px]", type: "button", onClick: e, children: "Cancel" }),
          ],
        }),
      ],
    });
  }
  function cf() {
    const { state: e, update: t } = U(),
      n = Ws(),
      [s, r] = C.useState(n),
      [l, a] = C.useState(""),
      o = { ...ms(), ...(e.weeks[s] || {}) },
      c = (x, y, b) =>
        t((N) => {
          const m = (N.weeks[s] = { ...ms(), ...(N.weeks[s] || {}) });
          m[x] = { ...m[x], [y]: b };
        }),
      d = hn.filter((x, y) => (y === 0 ? o.published : o.checks[y])).length,
      f = Object.keys(e.weeks)
        .filter((x) => {
          const y = e.weeks[x];
          return y.savedAt || Object.values(y.report || {}).some(Boolean) || Object.values(y.reflection || {}).some(Boolean);
        })
        .sort()
        .reverse(),
      u = () => {
        const x = ["*OFF-TAPE | Passion to Profit*", `*Weekly report — ${I.name}*`, `Week of ${_n(s)}`, "", "*Performance*"];
        return (
          Yo.forEach(([y, b]) => x.push(`• ${b}: ${(o.report[y] || "").toString().trim() || "—"}`)),
          x.push("", "*Reflection*"),
          Ko.forEach(([y, b]) => {
            (x.push(`_${b}_`), x.push((o.reflection[y] || "").trim() || "—"), x.push(""));
          }),
          x.push(`*Weekly checklist:* ${d}/${hn.length} complete`),
          x.join(`
`)
        );
      },
      h = async () => {
        const x = u();
        try {
          (await navigator.clipboard.writeText(x), a("Copied. Paste it into your WhatsApp chat with David."));
        } catch {
          a("manual");
        }
      };
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(Ge, {
          eyebrow: "Submitted every Sunday",
          title: "Weekly",
          em: "accountability",
          lede: "A short report each Sunday keeps David up to date on your content, pipeline and revenue, plus what you need help with.",
        }),
        i.jsx(de, {
          className: "py-6",
          children: i.jsxs("div", {
            className: "card p-3 flex items-center justify-between gap-2",
            children: [
              i.jsx("button", {
                type: "button",
                className: "chip",
                onClick: () => r(Rl(s, -1)),
                "aria-label": "Previous week",
                children: i.jsx(Z.arrow, { style: { transform: "scaleX(-1)" } }),
              }),
              i.jsxs("div", {
                className: "text-center",
                children: [
                  i.jsxs("span", { className: "label-sm block", children: [s === n ? "This week" : "Week", " · report due Sunday"] }),
                  i.jsx("b", { className: "font-display uppercase text-[22px] leading-none", children: _n(s) }),
                ],
              }),
              i.jsx("button", {
                type: "button",
                className: "chip",
                onClick: () => r(Rl(s, 1)),
                disabled: s >= n,
                "aria-label": "Next week",
                children: i.jsx(Z.arrow, {}),
              }),
            ],
          }),
        }),
        i.jsxs(q, {
          label: "Recurring every week",
          title: "Ongoing weekly responsibilities",
          right: i.jsxs("span", { className: "font-mono text-[12px] text-mute", children: [d, "/", hn.length] }),
          children: [
            i.jsx("div", {
              className: "card p-4 sm:px-5 grid md:grid-cols-2 gap-x-6 divide-y divide-line md:divide-y-0",
              children: hn.map((x, y) =>
                i.jsx("div", { className: "md:border-b md:border-line", children: i.jsx(wt, { id: `wk-${s}-${y}`, children: x }) }, y),
              ),
            }),
            i.jsx("p", {
              className: "mt-3 text-[13px] text-mute",
              children:
                "Each week is tracked on its own, so finishing this week never checks off future weeks. Extra brand content is added gradually, never as a daily quota.",
            }),
          ],
        }),
        i.jsx(q, {
          id: "report",
          label: "Weekly performance report",
          title: "The numbers",
          children: i.jsx("div", {
            className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
            children: Yo.map(([x, y]) =>
              i.jsxs(
                "label",
                {
                  className: "card p-4 block",
                  children: [
                    i.jsx("span", { className: "label-sm block mb-2", children: y }),
                    i.jsx("input", {
                      className: "input text-[20px] font-semibold",
                      inputMode: "decimal",
                      value: o.report[x] || "",
                      onChange: (b) => c("report", x, b.target.value),
                    }),
                  ],
                },
                x,
              ),
            ),
          }),
        }),
        i.jsxs(q, {
          label: "Weekly reflection",
          title: "Wins, challenges and questions",
          children: [
            i.jsx("div", {
              className: "grid md:grid-cols-2 gap-3",
              children: Ko.map(([x, y]) =>
                i.jsxs(
                  "label",
                  {
                    className: "card p-4 block",
                    children: [
                      i.jsx("span", { className: "label-sm block mb-2", children: y }),
                      i.jsx("textarea", {
                        className: "input",
                        value: o.reflection[x] || "",
                        onChange: (b) => c("reflection", x, b.target.value),
                      }),
                    ],
                  },
                  x,
                ),
              ),
            }),
            i.jsxs("div", {
              className: "mt-4 flex flex-wrap gap-2 items-center",
              children: [
                i.jsx("button", {
                  type: "button",
                  className: "btn",
                  onClick: () =>
                    t((x) => {
                      const y = { ...ms(), ...(x.weeks[s] || {}), savedAt: Date.now() };
                      ((y.checks = { ...y.checks, 7: !0 }), (x.weeks[s] = y));
                    }),
                  children: o.savedAt ? "Report saved · save again" : "Save this report",
                }),
                i.jsx("button", { type: "button", className: "btn-ghost", onClick: h, children: "Copy report for WhatsApp" }),
              ],
            }),
            l && l !== "manual" && i.jsx("p", { className: "mt-3 text-[14px] text-volt-hi", children: l }),
            l === "manual" &&
              i.jsxs("div", {
                className: "mt-3",
                children: [
                  i.jsx("p", {
                    className: "text-[14px] text-mute mb-2",
                    children: "Copying is blocked here. Select the text below and copy it:",
                  }),
                  i.jsx("textarea", {
                    readOnly: !0,
                    className: "input min-h-[220px] font-mono text-[13px]",
                    value: u(),
                    onFocus: (x) => x.target.select(),
                  }),
                ],
              }),
            i.jsx("p", {
              className: "mt-3 text-[13px] text-mute",
              children: "Nothing is sent automatically. You paste the report into WhatsApp yourself.",
            }),
          ],
        }),
        i.jsx(q, {
          label: "History",
          title: "Previous reports",
          children:
            f.length === 0
              ? i.jsx("p", { className: "text-mute", children: "No saved reports yet." })
              : i.jsx("div", {
                  className: "card divide-y divide-line",
                  children: f.map((x) => {
                    var N;
                    const y = e.weeks[x],
                      b = hn.filter((m, p) => {
                        var v;
                        return p === 0 ? y.published : (v = y.checks) == null ? void 0 : v[p];
                      }).length;
                    return i.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          (r(x), window.scrollTo({ top: 0 }));
                        },
                        className: `w-full p-4 flex justify-between gap-3 text-left hover:bg-raise ${x === s ? "bg-volt-soft" : ""}`,
                        children: [
                          i.jsxs("span", {
                            children: [
                              i.jsx("span", { className: "font-semibold", children: _n(x) }),
                              i.jsxs("span", {
                                className: "block label-sm mt-1",
                                children: [
                                  y.savedAt ? "Saved" : "Draft",
                                  " · checklist ",
                                  b,
                                  "/8 · ",
                                  ((N = y.report) == null ? void 0 : N.dealsClosed) || 0,
                                  " deals closed",
                                ],
                              }),
                            ],
                          }),
                          i.jsx(Z.arrow, { className: "text-mute mt-1" }),
                        ],
                      },
                      x,
                    );
                  }),
                }),
        }),
      ],
    });
  }
  function df() {
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx("header", {
          className: "hero-glow border-b border-line",
          children: i.jsxs(de, {
            className: "pt-12 sm:pt-16 pb-10 text-center flex flex-col items-center",
            children: [
              i.jsxs("span", {
                className:
                  "inline-flex items-center gap-2.5 font-mono text-[12px] font-medium uppercase tracking-[.08em] bg-char/70 border border-line rounded-full py-2 pl-3 pr-3.5",
                children: [i.jsx("span", { className: "rec" }), "Creative agency essentials"],
              }),
              i.jsxs("h1", {
                className: "display text-[clamp(56px,11vw,112px)] mt-6",
                children: ["The ", i.jsx("em", { children: "Vault" })],
              }),
              i.jsx("p", {
                className: "mt-5 text-[20px] font-semibold max-w-[34rem] leading-snug",
                children: "Everything you need to build, operate and grow your creative agency.",
              }),
              i.jsx("p", {
                className: "mt-4 text-[16px] text-[#d4d7de] max-w-[38rem]",
                children: `Access the essential business resources, professional templates and systems designed to help you operate ${I.agency} with confidence. These are the resources you will use throughout your Passion to Profit mentorship to implement what you learn and establish your creative agency.`,
              }),
              i.jsxs("div", {
                className: "mt-7 flex flex-col items-center gap-3",
                children: [
                  i.jsx(nn, { which: "vault", label: "Access The Vault", className: "btn text-[16px] min-h-[52px] px-8" }),
                  i.jsx(za, { which: "vault" }),
                ],
              }),
            ],
          }),
        }),
        i.jsxs(q, {
          label: "What's inside",
          title: "Resource categories",
          children: [
            i.jsx("div", {
              className: "grid sm:grid-cols-2 gap-3",
              children: gu.map((e, t) =>
                i.jsxs(
                  "div",
                  {
                    className: "card p-5",
                    children: [
                      i.jsx("span", { className: "num-n", children: A(t + 1) }),
                      i.jsx("h3", { className: "h3 mt-4", children: e.title }),
                      i.jsx("ul", {
                        className: "dot-list mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[15px]",
                        children: e.items.map((n) => i.jsx("li", { children: n }, n)),
                      }),
                    ],
                  },
                  e.key,
                ),
              ),
            }),
            i.jsx("p", {
              className: "mt-4 text-[13px] text-mute max-w-[46rem]",
              children:
                "These categories describe the intended types of resources. The Vault itself is the one place to find the actual documents; this roadmap only links to it.",
            }),
          ],
        }),
      ],
    });
  }
  const Kt = ({ on: e }) =>
    i.jsx("span", {
      className: `inline-grid place-items-center w-4 h-4 rounded border mr-2 align-[-2px] text-[10px] ${e ? "bg-[#2f7bff] border-[#2f7bff] text-white" : "border-[#9aa0ab]"}`,
      children: e ? "✓" : "",
    });
  function Du() {
    var n;
    const { state: e, d: t } = U();
    return i.jsxs("div", {
      className: "printdoc min-h-screen",
      children: [
        i.jsxs("div", {
          className:
            "no-print sticky top-0 z-10 bg-[#111] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] uppercase tracking-[.06em]",
          children: [
            i.jsx("span", { children: "Print view · press Ctrl / Cmd + P to print or save as PDF" }),
            i.jsx("a", {
              href: "#overview",
              className: "inline-flex items-center min-h-[40px] px-4 rounded-full border border-[#444]",
              children: "Back to portal",
            }),
          ],
        }),
        i.jsxs("article", {
          className: "max-w-[820px] mx-auto px-6 py-10 text-[14px] leading-relaxed",
          children: [
            i.jsx("p", {
              className: "font-mono text-[11px] uppercase tracking-[.08em] text-[#5a606c]",
              children: "OFF-TAPE | Passion to Profit · Roadmap to Success",
            }),
            i.jsx("h1", { className: "font-display font-bold uppercase text-[44px] leading-[.95] mt-3", children: I.name }),
            i.jsx("p", { className: "mt-3 text-[16px] font-semibold", children: I.tagline }),
            i.jsxs("p", {
              className: "mt-2 text-[#5a606c]",
              children: [
                "Mentor: ",
                I.mentor,
                P.profile.agency ? " · Agency: " + I.agency : "",
                " · 12 private calls × 60 minutes within one year · recommended about every two weeks · onboarding completed",
              ],
            }),
            ((n = e.mission) == null ? void 0 : n.trim()) &&
              i.jsxs("div", {
                className: "mt-5 card p-4",
                children: [
                  i.jsx("span", { className: "text-[11px] uppercase tracking-[.06em] text-[#5a606c]", children: "Mission" }),
                  e.mission
                    .trim()
                    .split(/\n\s*\n/)
                    .map((s, r) => i.jsx("p", { className: r === 0 ? "mt-1 font-semibold" : "mt-2", children: s }, r)),
                ],
              }),
            i.jsx("div", {
              className: "mt-5 grid grid-cols-4 gap-2 text-center",
              children: [
                [`${t.sessionsDone}/12`, "Sessions"],
                [`${t.lessonsDone}/19`, "Lessons"],
                [`${t.accDone}/${t.accTotal}`, "Accelerator tasks"],
                [`${t.milestonesDone}/20`, "Milestones"],
              ].map(([s, r]) =>
                i.jsxs(
                  "div",
                  {
                    className: "card p-3",
                    children: [
                      i.jsx("b", { className: "font-display text-[24px] block leading-none", children: s }),
                      i.jsx("span", { className: "text-[11px] uppercase tracking-[.06em] text-[#5a606c]", children: r }),
                    ],
                  },
                  r,
                ),
              ),
            }),
            i.jsx("h2", {
              className: "font-display font-bold uppercase text-[26px] mt-10 border-b border-[#d9dce3] pb-2",
              children: "Current priorities",
            }),
            i.jsx("ol", {
              className: "mt-3 flex flex-col gap-1",
              children: e.priorities.map((s, r) => i.jsxs("li", { children: [i.jsx(Kt, { on: s.done }), A(r + 1), ". ", s.text] }, s.id)),
            }),
            i.jsx("h2", {
              className: "font-display font-bold uppercase text-[26px] mt-10 border-b border-[#d9dce3] pb-2",
              children: "Preparation phase · Business Accelerator",
            }),
            i.jsx("div", {
              className: "grid grid-cols-2 gap-3 mt-3",
              children: Bn.map((s) =>
                i.jsxs(
                  "div",
                  {
                    className: "card p-3",
                    children: [
                      i.jsxs("b", { className: "block", children: ["Day ", A(s.n), " — ", s.title] }),
                      i.jsx("ul", {
                        className: "mt-1.5 flex flex-col gap-1",
                        children: s.tasks.map((r, l) => i.jsxs("li", { children: [i.jsx(Kt, { on: t.isDone(r.id) }), r.t] }, l)),
                      }),
                    ],
                  },
                  s.n,
                ),
              ),
            }),
            Is.map((s) =>
              i.jsxs(
                "section",
                {
                  children: [
                    i.jsxs("h2", {
                      className: "font-display font-bold uppercase text-[26px] mt-10 border-b border-[#d9dce3] pb-2",
                      children: ["Month ", A(s.n), " · ", s.title],
                    }),
                    i.jsxs("p", {
                      className: "mt-2",
                      children: [
                        i.jsx("b", { children: "Objective:" }),
                        " ",
                        s.objective,
                        s.target
                          ? i.jsxs(i.Fragment, { children: [" ", i.jsx("b", { children: "Financial target:" }), " ", s.target] })
                          : null,
                      ],
                    }),
                    $e
                      .filter((r) => r.month === s.n)
                      .map((r) => {
                        var l, a;
                        return i.jsxs(
                          "div",
                          {
                            className: "card p-4 mt-3",
                            children: [
                              i.jsxs("b", {
                                className: "font-display uppercase text-[18px]",
                                children: [
                                  i.jsx(Kt, { on: !!((l = e.sessions[r.n]) != null && l.done) }),
                                  "Session ",
                                  A(r.n),
                                  " — ",
                                  r.title,
                                ],
                              }),
                              i.jsxs("p", {
                                className: "text-[#5a606c] mt-1",
                                children: [
                                  "60 minutes · ",
                                  r.objective,
                                  (a = e.sessions[r.n]) != null && a.date ? ` · ${e.sessions[r.n].date}` : "",
                                ],
                              }),
                              i.jsxs("div", {
                                className: "grid grid-cols-2 gap-4 mt-2",
                                children: [
                                  i.jsxs("div", {
                                    children: [
                                      i.jsx("span", {
                                        className: "text-[11px] uppercase tracking-[.06em] text-[#5a606c]",
                                        children: "Topics",
                                      }),
                                      i.jsx("ul", {
                                        className: "list-disc pl-4",
                                        children: r.topics.map((o) => i.jsx("li", { children: o }, o)),
                                      }),
                                    ],
                                  }),
                                  i.jsxs("div", {
                                    children: [
                                      r.assignments.length > 0 &&
                                        i.jsxs(i.Fragment, {
                                          children: [
                                            i.jsx("span", {
                                              className: "text-[11px] uppercase tracking-[.06em] text-[#5a606c]",
                                              children: "Assignments",
                                            }),
                                            i.jsx("ul", {
                                              children: r.assignments.map((o) =>
                                                i.jsxs("li", { children: [i.jsx(Kt, { on: t.isDone(o.id) }), o.t] }, o.id),
                                              ),
                                            }),
                                          ],
                                        }),
                                      i.jsx("span", {
                                        className: "block mt-2 text-[11px] uppercase tracking-[.06em] text-[#5a606c]",
                                        children: "Expected outcome",
                                      }),
                                      i.jsx("p", { children: r.outcome }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          },
                          r.n,
                        );
                      }),
                  ],
                },
                s.n,
              ),
            ),
            i.jsx("h2", {
              className: "font-display font-bold uppercase text-[26px] mt-10 border-b border-[#d9dce3] pb-2",
              children: "Personal brand",
            }),
            i.jsxs("p", { className: "mt-3", children: [i.jsx("b", { children: "Goal:" }), " ", Ni.goal] }),
            i.jsx("ul", {
              className: "mt-2 flex flex-col gap-1",
              children: Ni.pillars.map((s) =>
                i.jsxs("li", { children: [i.jsxs("b", { children: [s.name, " — ", s.share, "%."] }), " ", s.body, " ", s.aim] }, s.name),
              ),
            }),
            i.jsxs("p", { className: "mt-2", children: [i.jsx("b", { children: "Posting strategy:" }), " ", Ni.posting] }),
            i.jsx("ul", {
              className: "mt-3 flex flex-col gap-1",
              children: ji.map((s) =>
                i.jsxs(
                  "li",
                  { children: [i.jsxs("b", { children: ["Stage ", A(s.n), " · ", s.name] }), " (", s.when, ") — ", s.freq] },
                  s.n,
                ),
              ),
            }),
            i.jsx("h2", {
              className: "font-display font-bold uppercase text-[26px] mt-10 border-b border-[#d9dce3] pb-2",
              children: "Financial milestones",
            }),
            i.jsxs("p", {
              className: "mt-3",
              children: [
                `Starting point ${tt(I.previousDeal)} → Milestone 01 ${tt(I.deal1)} (Month 01) `,
                i.jsx(Kt, { on: e.fin.m3500.achieved }),
                ` → Milestone 02 ${tt(I.deal2)} (Month 02) `,
                i.jsx(Kt, { on: e.fin.m5000.achieved }),
                ` · Combined new contracted revenue target ${tt(I.deal1 + I.deal2)}. Targets, not guaranteed results.`,
              ],
            }),
            i.jsxs("h2", {
              className: "font-display font-bold uppercase text-[26px] mt-10 border-b border-[#d9dce3] pb-2",
              children: ["Success milestones · ", t.milestonesDone, "/20"],
            }),
            i.jsx("div", {
              className: "grid grid-cols-2 gap-3 mt-3",
              children: pr.map((s) =>
                i.jsxs(
                  "div",
                  {
                    className: "card p-3",
                    children: [
                      i.jsx("b", { children: s.title }),
                      i.jsx("ul", {
                        className: "mt-1",
                        children: s.items.map((r) => i.jsxs("li", { children: [i.jsx(Kt, { on: t.msDone(r) }), r.t] }, r.id)),
                      }),
                    ],
                  },
                  s.title,
                ),
              ),
            }),
            i.jsxs("p", {
              className: "mt-10 font-mono text-[11px] uppercase tracking-[.08em] text-[#5a606c]",
              children: ["Prepared for ", I.name, " by ", I.mentor, " · OFF-TAPE | Passion to Profit"],
            }),
          ],
        }),
      ],
    });
  }
  function uf() {
    const { state: e, d: t, toggle: n } = U(),
      s = Vn(e.links.program),
      l = It.flatMap((o) => o.lessons.map((c, d) => ({ id: o.ids[d], t: c, m: o }))).find((o) => !e.checks[o.id]),
      a = ({ className: o = "btn", children: c }) =>
        s
          ? i.jsxs("a", { href: s, target: "_blank", rel: "noopener noreferrer", className: o, children: [c, i.jsx(Z.ext, {})] })
          : i.jsxs("span", { className: `${o} opacity-50 pointer-events-none`, children: [c, i.jsx(Z.lock, {})] });
    return i.jsxs(i.Fragment, {
      children: [
        i.jsxs(Ge, {
          eyebrow: "Passion to Profit · 19 video lessons",
          title: "Watch the",
          em: "program",
          lede: "The lessons live on the Passion to Profit course site. Log in there to watch, then come back here and check off each lesson.",
          children: [
            i.jsxs("div", {
              className:
                "mt-7 card-blue p-5 sm:p-6 grid md:grid-cols-[minmax(0,1fr)_auto] gap-5 items-center shadow-[0_20px_60px_-20px_rgba(47,123,255,.45)]",
              children: [
                i.jsxs("div", {
                  children: [
                    i.jsx("span", {
                      className: "label text-volt-hi",
                      children: l ? (t.lessonsDone ? "Up next" : "Start here") : "Program complete",
                    }),
                    i.jsx("p", {
                      className: "mt-2 font-display font-bold uppercase text-[clamp(24px,3.4vw,32px)] leading-none",
                      children: l ? l.t : "All 19 lessons watched",
                    }),
                    l && i.jsxs("p", { className: "mt-2 text-[14px] text-[#d4d7de]", children: ["Module ", A(l.m.n), " · ", l.m.title] }),
                    i.jsxs("div", {
                      className: "mt-4 flex items-center gap-3",
                      children: [
                        i.jsx(He, { className: "flex-1 max-w-[260px]", value: oe(t.lessonsDone, 19) }),
                        i.jsxs("span", { className: "font-mono text-[12px]", children: [t.lessonsDone, "/19 watched"] }),
                      ],
                    }),
                  ],
                }),
                i.jsx("div", {
                  className: "flex flex-col sm:flex-row md:flex-col gap-2",
                  children: i.jsx(a, { className: "btn min-h-[52px] px-7 text-[16px]", children: "Log in & watch the lessons" }),
                }),
              ],
            }),
            !s &&
              i.jsx("p", { className: "mt-3 text-[14px] text-mute", children: "The course link isn't set yet. David will add it soon." }),
          ],
        }),
        i.jsxs(q, {
          label: "How it works",
          title: "Four steps",
          children: [
            i.jsx("ol", {
              className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-3",
              children: [
                ["Open the course", 'Click "Log in & watch the lessons". The course site opens in a new tab.'],
                ["Log in", "Sign in with your Passion to Profit course account, the one you received when you joined."],
                ["Watch", "Follow the lessons in order, module by module, and complete the homework."],
                ["Check it off", "Come back to this tab and check off each lesson you finish. Your progress saves automatically."],
              ].map(([o, c], d) =>
                i.jsxs(
                  "li",
                  {
                    className: "card p-5",
                    children: [
                      i.jsx("span", { className: "num-n", children: A(d + 1) }),
                      i.jsx("h3", { className: "h3 mt-4", children: o }),
                      i.jsx("p", { className: "mt-2 text-[15px] text-mute", children: c }),
                    ],
                  },
                  o,
                ),
              ),
            }),
            i.jsx("p", {
              className: "mt-4 text-[13px] text-mute",
              children: "Trouble logging in to the course site? Message David on WhatsApp.",
            }),
          ],
        }),
        i.jsxs(q, {
          label: "Six modules",
          title: "Lesson list",
          right: i.jsx("button", { type: "button", className: "chip", onClick: () => J("program"), children: "Homework & full tracker" }),
          children: [
            i.jsx("div", {
              className: "grid md:grid-cols-2 gap-3",
              children: It.map((o) => {
                const c = o.ids.filter((d) => e.checks[d]).length;
                return i.jsxs(
                  "div",
                  {
                    className: "card p-5",
                    children: [
                      i.jsxs("div", {
                        className: "flex justify-between gap-3 items-start",
                        children: [
                          i.jsxs("div", {
                            children: [
                              i.jsxs("span", { className: "label-sm", children: ["Module ", A(o.n)] }),
                              i.jsx("h3", { className: "h3 mt-1.5", children: o.title }),
                            ],
                          }),
                          i.jsxs("span", { className: "font-mono text-[12px] text-mute flex-none", children: [c, "/", o.ids.length] }),
                        ],
                      }),
                      i.jsx("ul", {
                        className: "mt-3 divide-y divide-line",
                        children: o.lessons.map((d, f) => {
                          const u = o.ids[f],
                            h = !!e.checks[u];
                          return i.jsx(
                            "li",
                            {
                              children: i.jsxs("button", {
                                type: "button",
                                role: "checkbox",
                                "aria-checked": h,
                                onClick: () => n(u),
                                className: "group w-full flex gap-3 items-start py-2.5 text-left",
                                children: [
                                  i.jsx(Ce, { on: h }),
                                  i.jsxs("span", {
                                    className: "flex-1",
                                    children: [
                                      i.jsx("span", { className: h ? "text-mute line-through decoration-dim" : "", children: d }),
                                      i.jsxs("span", {
                                        className: "block label-sm mt-0.5",
                                        children: ["Lesson ", A(Number(u.split("-")[1]))],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            },
                            u,
                          );
                        }),
                      }),
                    ],
                  },
                  o.n,
                );
              }),
            }),
            i.jsx("div", { className: "mt-5", children: i.jsx(a, { className: "btn-ghost", children: "Log in & watch the lessons" }) }),
          ],
        }),
      ],
    });
  }
  function pf({ onClose: e }) {
    const { state: t, update: n, replaceAll: s, isAdmin: r } = U(),
      [l, a] = C.useState({ ...t.links }),
      [o, c] = C.useState(""),
      [d, f] = C.useState(""),
      [u, h] = C.useState(!1),
      [x, y] = C.useState(null);
    C.useEffect(() => {
      var S;
      let w = !0;
      const k = (S = window.claude) != null && S.use ? window.claude.use("downloads") : Promise.resolve(null);
      return (
        Promise.resolve(k)
          .then((T) => {
            w && y(T);
          })
          .catch(() => {}),
        () => {
          w = !1;
        }
      );
    }, []);
    const b = (w) => w.trim() !== "" && !Vn(w),
      N = (w) => {
        (w.preventDefault(),
          !(b(l.program) || b(l.vault)) &&
            (n((k) => {
              k.links = { program: l.program.trim(), vault: l.vault.trim() };
            }),
            c("Links saved.")));
      },
      m = () => JSON.stringify({ ...t, exportedAt: new Date().toISOString() }, null, 2),
      p = async () => {
        const w = `${Bs}-roadmap-${hr(new Date())}.json`;
        if (x)
          try {
            (await x.save({ filename: w, data: m() }), c("Backup saved."));
            return;
          } catch {}
        try {
          const k = document.createElement("a");
          if (
            ((k.href = URL.createObjectURL(new Blob([m()], { type: "application/json" }))),
            (k.download = w),
            document.body.appendChild(k),
            k.click(),
            k.remove(),
            setTimeout(() => URL.revokeObjectURL(k.href), 4e3),
            !window.claude)
          ) {
            c("Backup downloaded. Send the file to David or keep it safe.");
            return;
          }
        } catch {}
        try {
          (await navigator.clipboard.writeText(m()), c("Backup copied to the clipboard. Paste it into a .json file to keep it."));
        } catch {
          f(m());
        }
      },
      v = (w) => {
        if (!w) return;
        const k = new FileReader();
        ((k.onload = () => {
          try {
            const S = JSON.parse(String(k.result).replace(/"(brand|content|ms)-bugatti"/g, '"$1-first"'));
            if (!S || S.student !== t.student) throw new Error("wrong");
            (s(S), c("Backup imported."));
          } catch {
            c("That file isn't a backup of this roadmap.");
          }
        }),
          k.readAsText(w));
      };
    return i.jsxs("div", {
      className: "fixed inset-0 z-[80] flex justify-end",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Portal settings",
      children: [
        i.jsx("div", { className: "absolute inset-0 bg-black/60", onClick: e }),
        i.jsxs("div", {
          className: "relative w-full max-w-[460px] h-full overflow-y-auto bg-char border-l border-line p-6 flex flex-col gap-6",
          style: { paddingTop: "calc(24px + env(safe-area-inset-top,0px))" },
          children: [
            i.jsxs("div", {
              className: "flex justify-between items-start",
              children: [
                i.jsxs("div", {
                  children: [
                    i.jsx("span", { className: "label", children: r ? "Admin" : "Student" }),
                    i.jsx("h2", { className: "h2 mt-1.5", children: "Settings" }),
                  ],
                }),
                i.jsx("button", { type: "button", className: "chip", onClick: e, "aria-label": "Close", children: i.jsx(Z.x, {}) }),
              ],
            }),
            o && i.jsx("p", { className: "text-[14px] text-volt-hi", role: "status", children: o }),
            r &&
              i.jsxs("form", {
                onSubmit: N,
                className: "flex flex-col gap-3",
                children: [
                  i.jsx("span", { className: "label", children: "External links" }),
                  i.jsx(V, {
                    label: "Passion to Profit program URL",
                    hint: b(l.program) ? "Use a full https:// link." : "Leave empty until the link is ready.",
                    children: i.jsx("input", {
                      className: "input",
                      value: l.program,
                      placeholder: "https://",
                      onChange: (w) => a({ ...l, program: w.target.value }),
                    }),
                  }),
                  i.jsx(V, {
                    label: "The Vault URL",
                    hint: b(l.vault) ? "Use a full https:// link." : "Leave empty until the link is ready.",
                    children: i.jsx("input", {
                      className: "input",
                      value: l.vault,
                      placeholder: "https://",
                      onChange: (w) => a({ ...l, vault: w.target.value }),
                    }),
                  }),
                  i.jsx("button", { type: "submit", className: "chip-blue self-start", children: "Save links" }),
                ],
              }),
            i.jsxs("div", {
              className: "flex flex-col gap-3 border-t border-line pt-5",
              children: [
                i.jsx("span", { className: "label", children: "Backup" }),
                i.jsx("p", {
                  className: "text-[14px] text-mute",
                  children: r
                    ? "Export everything in the portal as a JSON file, or import a backup to restore it."
                    : "Download a copy of your progress as a JSON file.",
                }),
                i.jsxs("div", {
                  className: "flex flex-wrap gap-2",
                  children: [
                    i.jsx("button", { type: "button", className: "chip", onClick: p, children: "Export JSON" }),
                    r &&
                      i.jsxs("label", {
                        className: "chip cursor-pointer",
                        children: [
                          "Import JSON",
                          i.jsx("input", {
                            type: "file",
                            accept: "application/json,.json",
                            className: "sr-only",
                            onChange: (w) => {
                              var k;
                              return v((k = w.target.files) == null ? void 0 : k[0]);
                            },
                          }),
                        ],
                      }),
                  ],
                }),
                d &&
                  i.jsx("textarea", {
                    readOnly: !0,
                    className: "input min-h-[160px] font-mono text-[12px]",
                    value: d,
                    onFocus: (w) => w.target.select(),
                    "aria-label": "Backup data",
                  }),
              ],
            }),
            i.jsxs("div", {
              className: "flex flex-col gap-3 border-t border-line pt-5",
              children: [
                i.jsx("span", { className: "label", children: "Privacy & storage" }),
                We
                  ? i.jsx("p", {
                      className: "text-[14px] text-mute",
                      children: r
                        ? `You are signed in as admin. Everything you change is saved to the portal and ${I.first} sees it on the next visit.`
                        : "You are signed in as the student. Your checklists, deals, content and weekly reports save to the portal automatically, and David sees them. Your roadmap, sessions, priorities and milestone confirmations are set by David.",
                    })
                  : i.jsxs("p", {
                      className: "text-[14px] text-mute",
                      children: [
                        "Progress saves automatically in this browser. When the portal can be saved for everyone, a ",
                        i.jsx("b", { className: "text-fg font-medium", children: "Save progress to portal" }),
                        " button appears in the sidebar.",
                      ],
                    }),
                We && i.jsx("button", { type: "button", className: "chip self-start", onClick: Su, children: "Sign out" }),
              ],
            }),
            r &&
              i.jsxs("div", {
                className: "flex flex-col gap-3 border-t border-line pt-5",
                children: [
                  i.jsx("span", { className: "label", children: "Reset" }),
                  u
                    ? i.jsxs("div", {
                        className: "flex flex-wrap gap-2 items-center",
                        children: [
                          i.jsx("span", { className: "text-[14px]", children: `Erase all of ${I.first}'s progress in the portal?` }),
                          i.jsx("button", {
                            type: "button",
                            className: "chip-blue",
                            onClick: () => {
                              (s({ ...yu(), links: t.links }), h(!1), c("Progress reset. Links were kept."));
                            },
                            children: "Yes, reset",
                          }),
                          i.jsx("button", { type: "button", className: "chip", onClick: () => h(!1), children: "Cancel" }),
                        ],
                      })
                    : i.jsx("button", {
                        type: "button",
                        className: "chip self-start",
                        onClick: () => h(!0),
                        children: "Reset all progress",
                      }),
                ],
              }),
          ],
        }),
      ],
    });
  }
  const Mu = {
    overview: zm,
    onboarding: qm,
    accelerator: Hm,
    program: Ym,
    roadmap: Gm,
    brand: Zm,
    financial: rf,
    assignments: af,
    weekly: cf,
    vault: df,
    schedule: Xm,
    notes: Jm,
    milestones: Vm,
    print: Du,
    watch: uf,
  };
  function ec() {
    const e = decodeURIComponent(window.location.hash.slice(1)),
      [t, ...n] = e.split("-");
    return Mu[t] ? { view: t, param: n.join("-") } : { view: "overview", param: "" };
  }
  function hf() {
    const [e, t] = C.useState(ec),
      [n, s] = C.useState(!1),
      [r, l] = C.useState(!1),
      { d: a, portal: o } = U(),
      c = C.useRef(null);
    (C.useEffect(() => {
      const u = () => {
        const h = ec();
        (t(h), s(!1), h.param || window.scrollTo(0, 0));
      };
      return (window.addEventListener("hashchange", u), () => window.removeEventListener("hashchange", u));
    }, []),
      C.useEffect(() => {
        if (!e.param || e.view === "roadmap" || e.view === "notes") return;
        const u = setTimeout(() => {
          const h = document.getElementById(e.param);
          h && (h.tagName === "DETAILS" && (h.open = !0), h.scrollIntoView({ behavior: "smooth", block: "start" }));
        }, 120);
        return () => clearTimeout(u);
      }, [e]),
      C.useEffect(() => {
        const u = (h) => {
          h.key === "Escape" && (s(!1), l(!1));
        };
        return (document.addEventListener("keydown", u), () => document.removeEventListener("keydown", u));
      }, []));
    const d = Mu[e.view],
      f = {
        watch: `${a.lessonsDone}/19`,
        program: `${a.lessonsDone}/19`,
        roadmap: `${a.sessionsDone}/12`,
        accelerator: `${oe(a.accDone, a.accTotal)}%`,
        schedule: `${a.sessionsDone}/12`,
      };
    return e.view === "print"
      ? i.jsx(Du, {})
      : i.jsxs("div", {
          className: "min-h-screen",
          children: [
            i.jsxs("header", {
              className:
                "no-print lg:hidden sticky top-0 z-40 flex items-center justify-between gap-3 bg-ink/90 backdrop-blur border-b border-line px-4 pb-2.5",
              style: { paddingTop: "calc(10px + env(safe-area-inset-top,0px))" },
              children: [
                i.jsxs("span", {
                  className: "font-mono text-[11px] font-medium uppercase tracking-[.08em]",
                  children: ["OFF-TAPE ", i.jsx("span", { className: "text-volt-hi", children: "|" }), " Passion to Profit"],
                }),
                i.jsxs("button", {
                  type: "button",
                  className: "chip min-h-[44px]",
                  "aria-controls": "side",
                  "aria-expanded": n,
                  onClick: () => s((u) => !u),
                  children: [i.jsx(Z.menu, {}), "Menu"],
                }),
              ],
            }),
            n && i.jsx("div", { className: "lg:hidden fixed inset-0 bg-black/55 z-50", onClick: () => s(!1) }),
            i.jsxs("aside", {
              id: "side",
              "aria-label": "Portal navigation",
              className: `no-print fixed inset-y-0 left-0 z-[60] w-[min(300px,86vw)] lg:w-[280px] bg-char border-r border-line flex flex-col transition-transform duration-300 ${n ? "translate-x-0 shadow-[20px_0_60px_rgba(0,0,0,.6)]" : "-translate-x-[102%] lg:translate-x-0"}`,
              style: { paddingTop: "env(safe-area-inset-top,0px)" },
              children: [
                i.jsxs("div", {
                  className: "px-5 pt-5 pb-4 border-b border-line",
                  children: [
                    i.jsxs("div", {
                      className: "font-mono text-[11px] font-medium uppercase tracking-[.08em]",
                      children: [
                        i.jsx("b", { className: "font-bold", children: "OFF-TAPE" }),
                        " ",
                        i.jsx("span", { className: "text-volt-hi", children: "|" }),
                        " Passion to Profit",
                      ],
                    }),
                    i.jsx("div", { className: "font-display font-bold uppercase text-[24px] leading-none mt-3.5", children: I.name }),
                    i.jsxs("div", { className: "label-sm mt-1.5", children: ["Roadmap to Success · ", I.agency] }),
                    We && i.jsx(mf, {}),
                    P.role === "admin" &&
                      i.jsx("button", { type: "button", className: "chip mt-3 w-full", onClick: P.api.toList, children: "← All students" }),
                    i.jsxs("div", {
                      className: "mt-4 flex items-center gap-3",
                      children: [
                        i.jsx("div", {
                          className: "bar flex-1",
                          children: i.jsx("i", { style: { width: `${oe(a.milestonesDone, a.milestonesTotal)}%` } }),
                        }),
                        i.jsxs("span", {
                          className: "font-mono text-[11px] text-mute",
                          children: [a.milestonesDone, "/", a.milestonesTotal],
                        }),
                      ],
                    }),
                    i.jsx("a", {
                      href: "#milestones",
                      className: "label-sm mt-1.5 inline-block hover:text-fg",
                      children: "Success milestones →",
                    }),
                  ],
                }),
                i.jsx("nav", {
                  className: "flex-1 overflow-y-auto overscroll-contain px-2.5 py-3",
                  children: vm.map((u) =>
                    i.jsxs(
                      "div",
                      {
                        className: "mb-3",
                        children: [
                          i.jsx("div", { className: "label-sm px-3 py-1.5 text-dim", children: u.group }),
                          u.items.map(([h, x]) =>
                            i.jsxs(
                              "a",
                              {
                                href: `#${h}`,
                                onClick: () => s(!1),
                                "aria-current": e.view === h ? "page" : void 0,
                                className: `flex items-center justify-between gap-3 px-3 py-2 rounded-[10px] text-[14px] leading-snug transition-colors ${e.view === h ? "bg-volt-soft text-fg" : "text-mute hover:text-fg hover:bg-raise"}`,
                                children: [
                                  i.jsx("span", { children: x }),
                                  f[h] &&
                                    i.jsx("span", {
                                      className: `font-mono text-[10px] ${e.view === h ? "text-volt-hi" : "text-dim"}`,
                                      children: f[h],
                                    }),
                                ],
                              },
                              h,
                            ),
                          ),
                        ],
                      },
                      u.group,
                    ),
                  ),
                }),
                i.jsxs("div", {
                  className: "px-4 pt-3 border-t border-line flex flex-col gap-2",
                  style: { paddingBottom: "calc(14px + env(safe-area-inset-bottom,0px))" },
                  children: [
                    i.jsxs("div", {
                      className: "flex gap-2",
                      children: [
                        i.jsx("button", {
                          type: "button",
                          className: "chip flex-1",
                          onClick: () => {
                            (l(!0), s(!1));
                          },
                          children: We ? "Settings" : "Portal settings",
                        }),
                        i.jsx("a", { href: "#print", className: "chip flex-1", children: "Print view" }),
                      ],
                    }),
                    We ? i.jsx(ff, {}) : i.jsx(gf, { portal: o }),
                  ],
                }),
              ],
            }),
            i.jsxs("main", {
              ref: c,
              className: "lg:ml-[280px] print-main",
              children: [
                i.jsx("div", { className: "view-in", children: i.jsx(d, { param: e.param }) }, e.view),
                i.jsx("footer", {
                  className: "border-t border-line py-8",
                  children: i.jsxs("div", {
                    className:
                      "max-w-[1040px] mx-auto px-5 sm:px-8 flex flex-col gap-1.5 font-mono text-[11px] uppercase tracking-[.08em] text-mute",
                    children: [
                      i.jsx("span", { className: "text-fg", children: "OFF-TAPE | Passion to Profit" }),
                      i.jsxs("span", { children: ["Private mentorship roadmap · Prepared for ", I.name, " by ", I.mentor] }),
                      i.jsx("span", { children: "Financial and follower figures are targets, not guaranteed results." }),
                    ],
                  }),
                }),
              ],
            }),
            r && i.jsx(pf, { onClose: () => l(!1) }),
          ],
        });
  }
  function mf() {
    const { isAdmin: e } = U();
    return i.jsx("div", {
      className: `mt-3 inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[.08em] ${e ? "border-volt text-volt-hi bg-volt-soft" : "border-line text-mute"}`,
      children: e ? "Admin · David" : `Student · ${I.first}`,
    });
  }
  function ff() {
    const { sync: e } = U(),
      t = { loading: "Loading…", saving: "Saving…", saved: "All changes saved", offline: "Not saved yet" }[e.status] || "";
    return i.jsxs("div", {
      className: "flex flex-col gap-1.5",
      children: [
        i.jsxs("div", {
          className: "flex items-center justify-between gap-2",
          children: [
            i.jsxs("span", {
              className: "flex items-center gap-2 text-[12px]",
              children: [
                i.jsx("span", {
                  className: `w-2 h-2 rounded-full ${e.status === "offline" ? "bg-[#ff8a8a]" : e.status === "saved" ? "bg-volt" : "bg-dim"}`,
                }),
                t,
              ],
            }),
            i.jsx("button", { type: "button", className: "label-sm hover:text-fg", onClick: Su, children: "Sign out" }),
          ],
        }),
        e.message && i.jsx("p", { className: "text-[12px] text-mute leading-snug", children: e.message }),
      ],
    });
  }
  function gf({ portal: e }) {
    const { saveToPortal: t, state: n, localOk: s } = U(),
      r = n.updatedAt > (n.portalSavedAt || 0);
    return e.status === "ready" || e.status === "saving"
      ? i.jsxs("div", {
          children: [
            i.jsx("button", {
              type: "button",
              className: r ? "chip-blue w-full" : "chip w-full",
              disabled: e.status === "saving" || !r,
              onClick: t,
              children: e.status === "saving" ? "Saving…" : r ? "Save progress to portal" : "Portal up to date",
            }),
            i.jsx("p", {
              className: "text-[12px] text-mute mt-1.5 leading-snug",
              children:
                e.message ||
                (r
                  ? "Changes are saved on this device. Save to the portal so David sees them too."
                  : "Everyone who opens the portal sees this progress."),
            }),
          ],
        })
      : i.jsx("p", {
          className: "text-[12px] text-mute leading-snug",
          children: s
            ? "Progress saves automatically on this device. Use Portal settings to export a backup."
            : "This browser blocks saving. Export a backup from Portal settings before closing.",
        });
  }
  const root = hu(P.el);
  root.render(i.jsx(Ku.StrictMode, { children: i.jsx(Am, { children: i.jsx(hf, {}) }) }));
  return () => root.unmount();
};
