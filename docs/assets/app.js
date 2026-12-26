var Xy=Object.create;var Om=Object.defineProperty;var Ky=Object.getOwnPropertyDescriptor;var Jy=Object.getOwnPropertyNames;var $y=Object.getPrototypeOf,Wy=Object.prototype.hasOwnProperty;var wn=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var e0=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Jy(n))!Wy.call(e,r)&&r!==t&&Om(e,r,{get:()=>n[r],enumerable:!(a=Ky(n,r))||a.enumerable});return e};var N=(e,n,t)=>(t=e!=null?Xy($y(e)):{},e0(n||!e||!e.__esModule?Om(t,"default",{value:e,enumerable:!0}):t,e));var Zm=wn(H=>{"use strict";var _u=Symbol.for("react.transitional.element"),n0=Symbol.for("react.portal"),t0=Symbol.for("react.fragment"),a0=Symbol.for("react.strict_mode"),r0=Symbol.for("react.profiler"),i0=Symbol.for("react.consumer"),o0=Symbol.for("react.context"),l0=Symbol.for("react.forward_ref"),s0=Symbol.for("react.suspense"),u0=Symbol.for("react.memo"),Im=Symbol.for("react.lazy"),c0=Symbol.for("react.activity"),d0=Symbol.for("react.view_transition"),Lm=Symbol.iterator;function p0(e){return e===null||typeof e!="object"?null:(e=Lm&&e[Lm]||e["@@iterator"],typeof e=="function"?e:null)}var Vm={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Um=Object.assign,qm={};function Lr(e,n,t){this.props=e,this.context=n,this.refs=qm,this.updater=t||Vm}Lr.prototype.isReactComponent={};Lr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Lr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Gm(){}Gm.prototype=Lr.prototype;function Hu(e,n,t){this.props=e,this.context=n,this.refs=qm,this.updater=t||Vm}var Iu=Hu.prototype=new Gm;Iu.constructor=Hu;Um(Iu,Lr.prototype);Iu.isPureReactComponent=!0;var jm=Array.isArray;function ju(){}var de={H:null,A:null,T:null,S:null},Fm=Object.prototype.hasOwnProperty;function Vu(e,n,t){var a=t.ref;return{$$typeof:_u,type:e,key:n,ref:a!==void 0?a:null,props:t}}function m0(e,n){return Vu(e.type,n,e.props)}function Uu(e){return typeof e=="object"&&e!==null&&e.$$typeof===_u}function f0(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var _m=/\/+/g;function Lu(e,n){return typeof e=="object"&&e!==null&&e.key!=null?f0(""+e.key):n.toString(36)}function g0(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(ju,ju):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Or(e,n,t,a,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case _u:case n0:o=!0;break;case Im:return o=e._init,Or(o(e._payload),n,t,a,r)}}if(o)return r=r(e),o=a===""?"."+Lu(e,0):a,jm(r)?(t="",o!=null&&(t=o.replace(_m,"$&/")+"/"),Or(r,n,t,"",function(u){return u})):r!=null&&(Uu(r)&&(r=m0(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(_m,"$&/")+"/")+o)),n.push(r)),1;o=0;var l=a===""?".":a+":";if(jm(e))for(var s=0;s<e.length;s++)a=e[s],i=l+Lu(a,s),o+=Or(a,n,t,i,r);else if(s=p0(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,i=l+Lu(a,s++),o+=Or(a,n,t,i,r);else if(i==="object"){if(typeof e.then=="function")return Or(g0(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return o}function Cl(e,n,t){if(e==null)return e;var a=[],r=0;return Or(e,a,"","",function(i){return n.call(t,i,r++)}),a}function h0(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Hm=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Ym(e){var n=de.T,t={};t.types=n!==null?n.types:null,de.T=t;try{var a=e(),r=de.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(ju,Hm)}catch(i){Hm(i)}finally{n!==null&&t.types!==null&&(n.types=t.types),de.T=n}}function Pm(e){var n=de.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else Ym(Pm.bind(null,e))}var v0={map:Cl,forEach:function(e,n,t){Cl(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Cl(e,function(){n++}),n},toArray:function(e){return Cl(e,function(n){return n})||[]},only:function(e){if(!Uu(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};H.Activity=c0;H.Children=v0;H.Component=Lr;H.Fragment=t0;H.Profiler=r0;H.PureComponent=Hu;H.StrictMode=a0;H.Suspense=s0;H.ViewTransition=d0;H.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=de;H.__COMPILER_RUNTIME={__proto__:null,c:function(e){return de.H.useMemoCache(e)}};H.addTransitionType=Pm;H.cache=function(e){return function(){return e.apply(null,arguments)}};H.cacheSignal=function(){return null};H.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Um({},e.props),r=e.key;if(n!=null)for(i in n.key!==void 0&&(r=""+n.key),n)!Fm.call(n,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&n.ref===void 0||(a[i]=n[i]);var i=arguments.length-2;if(i===1)a.children=t;else if(1<i){for(var o=Array(i),l=0;l<i;l++)o[l]=arguments[l+2];a.children=o}return Vu(e.type,r,a)};H.createContext=function(e){return e={$$typeof:o0,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:i0,_context:e},e};H.createElement=function(e,n,t){var a,r={},i=null;if(n!=null)for(a in n.key!==void 0&&(i=""+n.key),n)Fm.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),s=0;s<o;s++)l[s]=arguments[s+2];r.children=l}if(e&&e.defaultProps)for(a in o=e.defaultProps,o)r[a]===void 0&&(r[a]=o[a]);return Vu(e,i,r)};H.createRef=function(){return{current:null}};H.forwardRef=function(e){return{$$typeof:l0,render:e}};H.isValidElement=Uu;H.lazy=function(e){return{$$typeof:Im,_payload:{_status:-1,_result:e},_init:h0}};H.memo=function(e,n){return{$$typeof:u0,type:e,compare:n===void 0?null:n}};H.startTransition=Ym;H.unstable_useCacheRefresh=function(){return de.H.useCacheRefresh()};H.use=function(e){return de.H.use(e)};H.useActionState=function(e,n,t){return de.H.useActionState(e,n,t)};H.useCallback=function(e,n){return de.H.useCallback(e,n)};H.useContext=function(e){return de.H.useContext(e)};H.useDebugValue=function(){};H.useDeferredValue=function(e,n){return de.H.useDeferredValue(e,n)};H.useEffect=function(e,n){return de.H.useEffect(e,n)};H.useEffectEvent=function(e){return de.H.useEffectEvent(e)};H.useId=function(){return de.H.useId()};H.useImperativeHandle=function(e,n,t){return de.H.useImperativeHandle(e,n,t)};H.useInsertionEffect=function(e,n){return de.H.useInsertionEffect(e,n)};H.useLayoutEffect=function(e,n){return de.H.useLayoutEffect(e,n)};H.useMemo=function(e,n){return de.H.useMemo(e,n)};H.useOptimistic=function(e,n){return de.H.useOptimistic(e,n)};H.useReducer=function(e,n,t){return de.H.useReducer(e,n,t)};H.useRef=function(e){return de.H.useRef(e)};H.useState=function(e){return de.H.useState(e)};H.useSyncExternalStore=function(e,n,t){return de.H.useSyncExternalStore(e,n,t)};H.useTransition=function(){return de.H.useTransition()};H.version="19.3.1"});var jr=wn((CC,Qm)=>{"use strict";Qm.exports=Zm()});var rf=wn(ve=>{"use strict";function Yu(e,n){var t=e.length;e.push(n);e:for(;0<t;){var a=t-1>>>1,r=e[a];if(0<Sl(r,n))e[a]=n,e[t]=r,t=a;else break e}}function vt(e){return e.length===0?null:e[0]}function Rl(e){if(e.length===0)return null;var n=e[0],t=e.pop();if(t!==n){e[0]=t;e:for(var a=0,r=e.length,i=r>>>1;a<i;){var o=2*(a+1)-1,l=e[o],s=o+1,u=e[s];if(0>Sl(l,t))s<r&&0>Sl(u,l)?(e[a]=u,e[s]=t,a=s):(e[a]=l,e[o]=t,a=o);else if(s<r&&0>Sl(u,t))e[a]=u,e[s]=t,a=s;else break e}}return n}function Sl(e,n){var t=e.sortIndex-n.sortIndex;return t!==0?t:e.id-n.id}ve.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Xm=performance,ve.unstable_now=function(){return Xm.now()}):(qu=Date,Km=qu.now(),ve.unstable_now=function(){return qu.now()-Km});var Xm,qu,Km,Lt=[],oa=[],b0=1,Yn=null,an=3,Pu=!1,Ji=!1,$i=!1,Zu=!1,Wm=typeof setTimeout=="function"?setTimeout:null,ef=typeof clearTimeout=="function"?clearTimeout:null,Jm=typeof setImmediate<"u"?setImmediate:null;function kl(e){for(var n=vt(oa);n!==null;){if(n.callback===null)Rl(oa);else if(n.startTime<=e)Rl(oa),n.sortIndex=n.expirationTime,Yu(Lt,n);else break;n=vt(oa)}}function Qu(e){if($i=!1,kl(e),!Ji)if(vt(Lt)!==null)Ji=!0,Hr||(Hr=!0,_r());else{var n=vt(oa);n!==null&&Xu(Qu,n.startTime-e)}}var Hr=!1,Wi=-1,nf=5,tf=-1;function af(){return Zu?!0:!(ve.unstable_now()-tf<nf)}function Gu(){if(Zu=!1,Hr){var e=ve.unstable_now();tf=e;var n=!0;try{e:{Ji=!1,$i&&($i=!1,ef(Wi),Wi=-1),Pu=!0;var t=an;try{n:{for(kl(e),Yn=vt(Lt);Yn!==null&&!(Yn.expirationTime>e&&af());){var a=Yn.callback;if(typeof a=="function"){Yn.callback=null,an=Yn.priorityLevel;var r=a(Yn.expirationTime<=e);if(e=ve.unstable_now(),typeof r=="function"){Yn.callback=r,kl(e),n=!0;break n}Yn===vt(Lt)&&Rl(Lt),kl(e)}else Rl(Lt);Yn=vt(Lt)}if(Yn!==null)n=!0;else{var i=vt(oa);i!==null&&Xu(Qu,i.startTime-e),n=!1}}break e}finally{Yn=null,an=t,Pu=!1}n=void 0}}finally{n?_r():Hr=!1}}}var _r;typeof Jm=="function"?_r=function(){Jm(Gu)}:typeof MessageChannel<"u"?(Fu=new MessageChannel,$m=Fu.port2,Fu.port1.onmessage=Gu,_r=function(){$m.postMessage(null)}):_r=function(){Wm(Gu,0)};var Fu,$m;function Xu(e,n){Wi=Wm(function(){e(ve.unstable_now())},n)}ve.unstable_IdlePriority=5;ve.unstable_ImmediatePriority=1;ve.unstable_LowPriority=4;ve.unstable_NormalPriority=3;ve.unstable_Profiling=null;ve.unstable_UserBlockingPriority=2;ve.unstable_cancelCallback=function(e){e.callback=null};ve.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):nf=0<e?Math.floor(1e3/e):5};ve.unstable_getCurrentPriorityLevel=function(){return an};ve.unstable_next=function(e){switch(an){case 1:case 2:case 3:var n=3;break;default:n=an}var t=an;an=n;try{return e()}finally{an=t}};ve.unstable_requestPaint=function(){Zu=!0};ve.unstable_runWithPriority=function(e,n){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=an;an=e;try{return n()}finally{an=t}};ve.unstable_scheduleCallback=function(e,n,t){var a=ve.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?a+t:a):t=a,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=t+r,e={id:b0++,callback:n,priorityLevel:e,startTime:t,expirationTime:r,sortIndex:-1},t>a?(e.sortIndex=t,Yu(oa,e),vt(Lt)===null&&e===vt(oa)&&($i?(ef(Wi),Wi=-1):$i=!0,Xu(Qu,t-a))):(e.sortIndex=r,Yu(Lt,e),Ji||Pu||(Ji=!0,Hr||(Hr=!0,_r()))),e};ve.unstable_shouldYield=af;ve.unstable_wrapCallback=function(e){var n=an;return function(){var t=an;an=n;try{return e.apply(this,arguments)}finally{an=t}}}});var lf=wn((kC,of)=>{"use strict";of.exports=rf()});var cf=wn(rn=>{"use strict";var x0=jr();function uf(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function la(){}var pn={d:{f:la,r:function(){throw Error(uf(522))},D:la,C:la,L:la,m:la,X:la,S:la,M:la},p:0,findDOMNode:null},y0=Symbol.for("react.portal"),w0=Symbol.for("react.recoverable"),sf=Symbol.for("react.optimistic_key");function N0(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:y0,key:a==null?null:a===sf?sf:""+a,children:e,containerInfo:n,implementation:t}}var eo=x0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Al(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=pn;rn.browser=function(e){return{$$typeof:w0,_reason:e}};rn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(uf(299));return N0(e,n,null,t)};rn.flushSync=function(e){var n=eo.T,t=pn.p;try{if(eo.T=null,pn.p=2,e)return e()}finally{eo.T=n,pn.p=t,pn.d.f()}};rn.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,pn.d.C(e,n))};rn.prefetchDNS=function(e){typeof e=="string"&&pn.d.D(e)};rn.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=Al(t,n.crossOrigin),r=typeof n.integrity=="string"?n.integrity:void 0,i=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?pn.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:i}):t==="script"&&pn.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:i,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};rn.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=Al(n.as,n.crossOrigin);pn.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&pn.d.M(e)};rn.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=Al(t,n.crossOrigin);pn.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};rn.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=Al(n.as,n.crossOrigin);pn.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else pn.d.m(e)};rn.requestFormReset=function(e){pn.d.r(e)};rn.unstable_batchedUpdates=function(e,n){return e(n)};rn.useFormState=function(e,n,t){return eo.H.useFormState(e,n,t)};rn.useFormStatus=function(){return eo.H.useHostTransitionStatus()};rn.version="19.3.1"});var mf=wn((AC,pf)=>{"use strict";function df(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(df)}catch(e){console.error(e)}}df(),pf.exports=cf()});var Wb=wn(uu=>{"use strict";var _e=lf(),$g=jr(),T0=mf();function T(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Wg(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function qo(e){for(var n=e,t=n;t&&!t.alternate;)n=t,(n.flags&4098)!==0&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function eh(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function nh(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function ff(e){if(qo(e)!==e)throw Error(T(188))}function C0(e){var n=e.alternate;if(!n){if(n=qo(e),n===null)throw Error(T(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var i=r.alternate;if(i===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===t)return ff(r),e;if(i===a)return ff(r),n;i=i.sibling}throw Error(T(188))}if(t.return!==a.return)t=r,a=i;else{for(var o=!1,l=r.child;l;){if(l===t){o=!0,t=r,a=i;break}if(l===a){o=!0,a=r,t=i;break}l=l.sibling}if(!o){for(l=i.child;l;){if(l===t){o=!0,t=i,a=r;break}if(l===a){o=!0,a=i,t=r;break}l=l.sibling}if(!o)throw Error(T(189))}}if(t.alternate!==a)throw Error(T(190))}if(t.tag!==3)throw Error(T(188));return t.stateNode.current===t?e:n}function th(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=th(e),n!==null)return n;e=e.sibling}return null}function Rn(e,n,t,a,r,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,r,i)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&Rn(e.child,n,t,a,r,i))return!0;e=e.sibling}return!1}function mr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function gf(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function ah(e){var n=[null,null],t=mr(e);return t===null||rh(n,e,t.child,{foundSelf:!1}),n}function rh(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&rh(e,n,t.child,a))return!0;t=t.sibling}return!1}function je(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(T(559))}}var Yr=null,Rc=null;function S0(e,n,t){return e===t?!0:e===n?(Yr=e,!0):!1}function k0(e,n,t){return e===t?(Rc=e,!1):e===n?(Rc!==null&&(Yr=e),!0):!1}function hf(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Ac(e,n,t){for(var a=0,r=e;r;r=t(r))a++;r=0;for(var i=n;i;i=t(i))r++;for(;0<a-r;)e=t(e),a--;for(;0<r-a;)n=t(n),r--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var ce=Object.assign,R0=Symbol.for("react.element"),El=Symbol.for("react.transitional.element"),lo=Symbol.for("react.portal"),Pr=Symbol.for("react.fragment"),ih=Symbol.for("react.strict_mode"),Ec=Symbol.for("react.profiler"),oh=Symbol.for("react.consumer"),Tt=Symbol.for("react.context"),Hd=Symbol.for("react.forward_ref"),zc=Symbol.for("react.suspense"),Mc=Symbol.for("react.suspense_list"),Id=Symbol.for("react.memo"),da=Symbol.for("react.lazy"),Dc=Symbol.for("react.activity"),A0=Symbol.for("react.legacy_hidden"),E0=Symbol.for("react.memo_cache_sentinel"),Bc=Symbol.for("react.view_transition"),z0=Symbol.for("react.recoverable"),vf=Symbol.iterator;function no(e){return e===null||typeof e!="object"?null:(e=vf&&e[vf]||e["@@iterator"],typeof e=="function"?e:null)}var M0=Symbol.for("react.client.reference");function Oc(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===M0?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Pr:return"Fragment";case Ec:return"Profiler";case ih:return"StrictMode";case zc:return"Suspense";case Mc:return"SuspenseList";case Dc:return"Activity";case Bc:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case lo:return"Portal";case Tt:return e.displayName||"Context";case oh:return(e._context.displayName||"Context")+".Consumer";case Hd:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Id:return n=e.displayName||null,n!==null?n:Oc(e.type)||"Memo";case da:n=e._payload,e=e._init;try{return Oc(e(n))}catch{}}return null}var so=Array.isArray,_=$g.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J=T0.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,er={pending:!1,data:null,method:null,action:null},Lc=[],Zr=-1;function zt(e){return{current:e}}function Je(e){0>Zr||(e.current=Lc[Zr],Lc[Zr]=null,Zr--)}function fe(e,n){Zr++,Lc[Zr]=e.current,e.current=n}var Rt=zt(null),ko=zt(null),ya=zt(null),gs=zt(null);function hs(e,n){switch(fe(ya,n),fe(ko,e),fe(Rt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Mg(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Mg(n),e=Ab(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Je(Rt),fe(Rt,e)}function mi(){Je(Rt),Je(ko),Je(ya)}function jc(e){var n=e.memoizedState;n!==null&&(Ti._currentValue=n.memoizedState,fe(gs,e)),n=Rt.current;var t=Ab(n,e.type);n!==t&&(fe(ko,e),fe(Rt,t))}function vs(e){ko.current===e&&(Je(Rt),Je(ko)),gs.current===e&&(Je(gs),Ti._currentValue=er)}var Ku,bf;function ua(e){if(Ku===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Ku=n&&n[1]||"",bf=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ku+e+bf}var Ju=!1;function $u(e,n){if(!e||Ju)return"";Ju=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var v=function(){throw Error()};if(Object.defineProperty(v.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(v,[])}catch(x){var p=x}Reflect.construct(e,[],v)}else{try{v.call()}catch(x){p=x}v=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),v=!0,new e}finally{v&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(x){p=x}(v=e())&&typeof v.catch=="function"&&v.catch(function(){})}}catch(x){if(x&&p&&typeof x.stack=="string")return[x.stack,p.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),o=i[0],l=i[1];if(o&&l){var s=o.split(`
`),u=l.split(`
`);for(r=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;r<u.length&&!u[r].includes("DetermineComponentFrameRoot");)r++;if(a===s.length||r===u.length)for(a=s.length-1,r=u.length-1;1<=a&&0<=r&&s[a]!==u[r];)r--;for(;1<=a&&0<=r;a--,r--)if(s[a]!==u[r]){if(a!==1||r!==1)do if(a--,r--,0>r||s[a]!==u[r]){var d=`
`+s[a].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=a&&0<=r);break}}}finally{Ju=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?ua(t):""}function D0(e,n){switch(e.tag){case 26:case 27:case 5:return ua(e.type);case 16:return ua("Lazy");case 13:return e.child!==n&&n!==null?ua("Suspense Fallback"):ua("Suspense");case 19:return ua("SuspenseList");case 0:case 15:return $u(e.type,!1);case 11:return $u(e.type.render,!1);case 1:return $u(e.type,!0);case 31:return ua("Activity");case 30:return ua("ViewTransition");default:return""}}function xf(e){try{var n="",t=null;do n+=D0(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var _c=Object.prototype.hasOwnProperty,Vd=_e.unstable_scheduleCallback,Wu=_e.unstable_cancelCallback,B0=_e.unstable_shouldYield,O0=_e.unstable_requestPaint,_n=_e.unstable_now,L0=_e.unstable_getCurrentPriorityLevel,lh=_e.unstable_ImmediatePriority,sh=_e.unstable_UserBlockingPriority,bs=_e.unstable_NormalPriority,j0=_e.unstable_LowPriority,uh=_e.unstable_IdlePriority,_0=_e.log,H0=_e.unstable_setDisableYieldValue,Go=null,Hn=null;function fa(e){if(typeof _0=="function"&&H0(e),Hn&&typeof Hn.setStrictMode=="function")try{Hn.setStrictMode(Go,e)}catch{}}var In=Math.clz32?Math.clz32:U0,I0=Math.log,V0=Math.LN2;function U0(e){return e>>>=0,e===0?32:31-(I0(e)/V0|0)|0}var zl=256,Ml=262144,Dl=4194304;function Xa(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Fs(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var l=a&134217727;return l!==0?(a=l&~i,a!==0?r=Xa(a):(o&=l,o!==0?r=Xa(o):t||(t=l&~e,t!==0&&(r=Xa(t))))):(l=a&~i,l!==0?r=Xa(l):o!==0?r=Xa(o):t||(t=a&~e,t!==0&&(r=Xa(t)))),r===0?0:n!==0&&n!==r&&(n&i)===0&&(i=r&-r,t=n&-n,i>=t||i===32&&(t&4194048)!==0)?n:r}function Fo(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function ch(e,n){(n&8)!==0&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-In(t),r=1<<a;n|=e[a],t&=~r}return n}function q0(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function dh(){var e=Dl;return Dl<<=1,(Dl&62914560)===0&&(Dl=4194304),e}function ec(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Yo(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function G0(e,n,t,a,r,i){var o=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(t=o&~t;0<t;){var d=31-In(t),v=1<<d;l[d]=0,s[d]=-1;var p=u[d];if(p!==null)for(u[d]=null,d=0;d<p.length;d++){var f=p[d];f!==null&&(f.lane&=-536870913)}t&=~v}a!==0&&ph(e,a,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(o&~n))}function ph(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-In(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function mh(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-In(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}function fh(e,n){var t=n&-n;return t=(t&42)!==0?1:Ud(t),(t&(e.suspendedLanes|n))!==0?0:t}function Ud(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function qd(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function gh(){var e=J.p;return e!==0?e:(e=window.event,e===void 0?32:Kb(e.type))}function yf(e,n){var t=J.p;try{return J.p=e,n()}finally{J.p=t}}var Qt=Math.random().toString(36).slice(2),Xe="__reactFiber$"+Qt,An="__reactProps$"+Qt,ki="__reactContainer$"+Qt,wf="__reactEvents$"+Qt,F0="__reactListeners$"+Qt,Y0="__reactHandles$"+Qt,Nf="__reactResources$"+Qt,Po="__reactMarker$"+Qt,xs="__reactLoad$"+Qt;function Ys(e){delete e[Xe],delete e[An],delete e[F0],delete e[Y0]}function $a(e){var n;if(n=e[Xe])return n;for(var t=e.parentNode;t;){if(n=t[ki]||t[Xe]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Ig(e);e!==null;){if(t=e[Xe])return t;e=Ig(e)}return n}e=t,t=e.parentNode}return null}function Ri(e){if(e=e[Xe]||e[ki]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function uo(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(T(33))}function ai(e){var n=e[Nf];return n||(n=e[Nf]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ge(e){e[Po]=!0}function hh(e){e[xs]=void 0}var vh=new Set,bh={};function fr(e,n){fi(e,n),fi(e+"Capture",n)}function fi(e,n){for(bh[e]=n,e=0;e<n.length;e++)vh.add(n[e])}var P0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Tf={},Cf={};function Z0(e){return _c.call(Cf,e)?!0:_c.call(Tf,e)?!1:P0.test(e)?Cf[e]=!0:(Tf[e]=!0,!1)}var X=!1;function Sf(){var e=X;return X=!1,e}function Kl(e,n,t){if(Z0(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function Bl(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function jt(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function Bn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function xh(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Q0(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,i=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(o){t=""+o,i.call(this,o)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(o){t=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Hc(e){if(!e._valueTracker){var n=xh(e)?"checked":"value";e._valueTracker=Q0(e,n,""+e[n])}}function yh(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=xh(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var X0=/[\n"\\]/g;function Kn(e){return e.replace(X0,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ic(e,n,t,a,r,i,o,l){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),n!=null?o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Bn(n)):e.value!==""+Bn(n)&&(e.value=""+Bn(n)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),n!=null?o==="number"&&e.value==n?nc(e,Bn(e.value)):nc(e,Bn(n)):t!=null?nc(e,Bn(t)):a!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+Bn(l):e.removeAttribute("name")}function wh(e,n,t,a,r,i,o,l){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),n!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){Hc(e);return}t=t!=null?""+Bn(t):"",n=n!=null?""+Bn(n):t,l||n===e.value||(e.value=n),e.defaultValue=n}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=l?e.checked:!!a,e.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),Hc(e)}function nc(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function ri(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+Bn(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function Nh(e,n,t){if(n!=null&&(n=""+Bn(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+Bn(t):""}function Th(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(T(92));if(so(a)){if(1<a.length)throw Error(T(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=Bn(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),Hc(e)}function gi(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var K0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function kf(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||K0.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function Ch(e,n,t){if(n!=null&&typeof n!="object")throw Error(T(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",X=!0);for(var r in n)a=n[r],n.hasOwnProperty(r)&&t[r]!==a&&(kf(e,r,a),X=!0)}else for(var i in n)n.hasOwnProperty(i)&&kf(e,i,n[i])}function Gd(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var J0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),$0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Jl(e){return $0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ct(){}var Vc=null;function Fd(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Qr=null,ii=null;function Rf(e){var n=Ri(e);if(n&&(e=n.stateNode)){var t=e[An]||null;e:switch(e=n.stateNode,n.type){case"input":if(Ic(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Kn(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=a[An]||null;if(!r)throw Error(T(90));Ic(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&yh(a)}break e;case"textarea":Nh(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&ri(e,!!t.multiple,n,!1)}}}var tc=!1;function Sh(e,n,t){if(tc)return e(n,t);tc=!0;try{var a=e(n);return a}finally{if(tc=!1,(Qr!==null||ii!==null)&&(iu(),Qr&&(n=Qr,e=ii,ii=Qr=null,Rf(n),e)))for(n=0;n<e.length;n++)Rf(e[n])}}function Ro(e,n){var t=e.stateNode;if(t===null)return null;var a=t[An]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(T(231,n,typeof t));return t}var qt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Uc=!1;if(qt)try{Ir={},Object.defineProperty(Ir,"passive",{get:function(){Uc=!0}}),window.addEventListener("test",Ir,Ir),window.removeEventListener("test",Ir,Ir)}catch{Uc=!1}var Ir,ga=null,Yd=null,$l=null;function kh(){if($l)return $l;var e,n=Yd,t=n.length,a,r="value"in ga?ga.value:ga.textContent,i=r.length;for(e=0;e<t&&n[e]===r[e];e++);var o=t-e;for(a=1;a<=o&&n[t-a]===r[i-a];a++);return $l=r.slice(e,1<a?1-a:void 0)}function Wl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Ol(){return!0}function Af(){return!1}function hn(e){function n(t,a,r,i,o){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(t=e[l],this[l]=t?t(i):i[l]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ol:Af,this.isPropagationStopped=Af,this}return ce(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ol)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ol)},persist:function(){},isPersistent:Ol}),n}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ps=hn(La),Zo=ce({},La,{view:0,detail:0}),W0=hn(Zo),ac,rc,to,Zs=ce({},Zo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==to&&(to&&e.type==="mousemove"?(ac=e.screenX-to.screenX,rc=e.screenY-to.screenY):rc=ac=0,to=e),ac)},movementY:function(e){return"movementY"in e?e.movementY:rc}}),Ef=hn(Zs),e1=ce({},Zs,{dataTransfer:0}),n1=hn(e1),t1=ce({},Zo,{relatedTarget:0}),ic=hn(t1),a1=ce({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),r1=hn(a1),i1=ce({},La,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),o1=hn(i1),l1=ce({},La,{data:0}),zf=hn(l1),s1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},u1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},c1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function d1(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=c1[e])?!!n[e]:!1}function Pd(){return d1}var p1=ce({},Zo,{key:function(e){if(e.key){var n=s1[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Wl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?u1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pd,charCode:function(e){return e.type==="keypress"?Wl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Wl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),m1=hn(p1),f1=ce({},Zs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mf=hn(f1),g1=ce({},La,{submitter:0}),h1=hn(g1),v1=ce({},Zo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pd}),b1=hn(v1),x1=ce({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),y1=hn(x1),w1=ce({},Zs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),N1=hn(w1),T1=ce({},La,{newState:0,oldState:0,source:0}),C1=hn(T1),S1=[9,13,27,32],Zd=qt&&"CompositionEvent"in window,mo=null;qt&&"documentMode"in document&&(mo=document.documentMode);var k1=qt&&"TextEvent"in window&&!mo,Rh=qt&&(!Zd||mo&&8<mo&&11>=mo),Df=" ",Bf=!1;function Ah(e,n){switch(e){case"keyup":return S1.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Eh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Xr=!1;function R1(e,n){switch(e){case"compositionend":return Eh(n);case"keypress":return n.which!==32?null:(Bf=!0,Df);case"textInput":return e=n.data,e===Df&&Bf?null:e;default:return null}}function A1(e,n){if(Xr)return e==="compositionend"||!Zd&&Ah(e,n)?(e=kh(),$l=Yd=ga=null,Xr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Rh&&n.locale!=="ko"?null:n.data;default:return null}}var E1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Of(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!E1[e.type]:n==="textarea"}function zh(e,n,t,a){Qr?ii?ii.push(a):ii=[a]:Qr=a,n=Us(n,"onChange"),0<n.length&&(t=new Ps("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var fo=null,Ao=null;function z1(e){Sb(e,0)}function Qs(e){var n=uo(e);if(yh(n))return e}function Lf(e,n){if(e==="change")return n}var Mh=!1;qt&&(qt?(jl="oninput"in document,jl||(oc=document.createElement("div"),oc.setAttribute("oninput","return;"),jl=typeof oc.oninput=="function"),Ll=jl):Ll=!1,Mh=Ll&&(!document.documentMode||9<document.documentMode));var Ll,jl,oc;function jf(){fo&&(fo.detachEvent("onpropertychange",Dh),Ao=fo=null)}function Dh(e){if(e.propertyName==="value"&&Qs(Ao)){var n=[];zh(n,Ao,e,Fd(e)),Sh(z1,n)}}function M1(e,n,t){e==="focusin"?(jf(),fo=n,Ao=t,fo.attachEvent("onpropertychange",Dh)):e==="focusout"&&jf()}function D1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Qs(Ao)}function B1(e,n){if(e==="click")return Qs(n)}function O1(e,n){if(e==="input"||e==="change")return Qs(n)}function L1(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Un=typeof Object.is=="function"?Object.is:L1;function Eo(e,n){if(Un(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!_c.call(n,r)||!Un(e[r],n[r]))return!1}return!0}function qc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function _f(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Hf(e,n){var t=_f(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=_f(t)}}function Bh(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Bh(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Oh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=qc(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=qc(e.document)}return n}function Qd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var j1=qt&&"documentMode"in document&&11>=document.documentMode,Kr=null,Gc=null,go=null,Fc=!1;function If(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Fc||Kr==null||Kr!==qc(a)||(a=Kr,"selectionStart"in a&&Qd(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),go&&Eo(go,a)||(go=a,a=Us(Gc,"onSelect"),0<a.length&&(n=new Ps("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=Kr)))}function Za(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Jr={animationend:Za("Animation","AnimationEnd"),animationiteration:Za("Animation","AnimationIteration"),animationstart:Za("Animation","AnimationStart"),transitionrun:Za("Transition","TransitionRun"),transitionstart:Za("Transition","TransitionStart"),transitioncancel:Za("Transition","TransitionCancel"),transitionend:Za("Transition","TransitionEnd")},lc={},Lh={};qt&&(Lh=document.createElement("div").style,"AnimationEvent"in window||(delete Jr.animationend.animation,delete Jr.animationiteration.animation,delete Jr.animationstart.animation),"TransitionEvent"in window||delete Jr.transitionend.transition);function gr(e){if(lc[e])return lc[e];if(!Jr[e])return e;var n=Jr[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Lh)return lc[e]=n[t];return e}var jh=gr("animationend"),_h=gr("animationiteration"),Hh=gr("animationstart"),_1=gr("transitionrun"),H1=gr("transitionstart"),I1=gr("transitioncancel"),Ih=gr("transitionend"),Vh=new Map,Yc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Yc.push("scrollEnd");function ct(e,n){Vh.set(e,n),fr(n,[e])}var V1=0;function Gt(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=ut.identifierPrefix;var t=V1++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Vf(e){if(e==null||typeof e=="string")return e;var n=null,t=pi;if(t!==null)for(var a=0;a<t.length;a++){var r=e[t[a]];if(r!=null){if(r==="none")return"none";n=n==null?r:n+(" "+r)}}return n??e.default}function Xt(e,n){return e=Vf(e),n=Vf(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var ys=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Zn=[],$r=0,Xd=0;function Xs(){for(var e=$r,n=Xd=$r=0;n<e;){var t=Zn[n];Zn[n++]=null;var a=Zn[n];Zn[n++]=null;var r=Zn[n];Zn[n++]=null;var i=Zn[n];if(Zn[n++]=null,a!==null&&r!==null){var o=a.pending;o===null?r.next=r:(r.next=o.next,o.next=r),a.pending=r}i!==0&&Uh(t,r,i)}}function Ks(e,n,t,a){Zn[$r++]=e,Zn[$r++]=n,Zn[$r++]=t,Zn[$r++]=a,Xd|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Kd(e,n,t,a){return Ks(e,n,t,a),ws(e)}function hr(e,n){return Ks(e,null,null,n),ws(e)}function Uh(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var r=!1,i=e.return;i!==null;)i.childLanes|=t,a=i.alternate,a!==null&&(a.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&n!==null&&(r=31-In(t),e=i.hiddenUpdates,a=e[r],a===null?e[r]=[n]:a.push(n),n.lane=t|536870912),i):null}function ws(e){if(50<So)throw So=0,us=null,Error(T(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Wr={};function U1(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Sn(e,n,t,a){return new U1(e,n,t,a)}function Jd(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Vt(e,n){var t=e.alternate;return t===null?(t=Sn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function qh(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function es(e,n,t,a,r,i){var o=0;if(a=e,typeof a=="function")Jd(a)&&(o=1);else if(typeof a=="string")o=mN(e,t,Rt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Dc:return e=Sn(31,t,n,r),e.elementType=Dc,e.lanes=i,e;case Pr:return nr(t.children,r,i,n);case ih:o=8,r|=24;break;case Ec:return e=Sn(12,t,n,r|2),e.elementType=Ec,e.lanes=i,e;case zc:return e=Sn(13,t,n,r),e.elementType=zc,e.lanes=i,e;case Mc:return e=Sn(19,t,n,r),e.elementType=Mc,e.lanes=i,e;case A0:case Bc:return e=r|32,e=Sn(30,t,n,e),e.elementType=Bc,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Tt:o=10;break e;case oh:o=9;break e;case Hd:o=11;break e;case Id:o=14;break e;case da:o=16,a=null;break e}o=29,t=Error(T(130,e===null?"null":typeof e,"")),a=null}return n=Sn(o,t,n,r),n.elementType=e,n.type=a,n.lanes=i,n}function nr(e,n,t,a){return e=Sn(7,e,a,n),e.lanes=t,e}function sc(e,n,t){return e=Sn(6,e,null,n),e.lanes=t,e}function Gh(e){var n=Sn(18,null,null,0);return n.stateNode=e,n}function uc(e,n,t){return n=Sn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Uf=new WeakMap;function Jn(e,n){if(typeof e=="object"&&e!==null){var t=Uf.get(e);return t!==void 0?t:(n={value:e,source:n,stack:xf(n)},Uf.set(e,n),n)}return{value:e,source:n,stack:xf(n)}}var ei=[],ni=0,Ns=null,zo=0,Qn=[],Xn=0,za=null,St=1,kt="";function Ht(e,n){ei[ni++]=zo,ei[ni++]=Ns,Ns=e,zo=n}function Fh(e,n,t){Qn[Xn++]=St,Qn[Xn++]=kt,Qn[Xn++]=za,za=e;var a=St;e=kt;var r=32-In(a)-1;a&=~(1<<r),t+=1;var i=32-In(n)+r;if(30<i){var o=r-r%5;i=(a&(1<<o)-1).toString(32),a>>=o,r-=o,St=1<<32-In(n)+r|t<<r|a,kt=i+e}else St=1<<i|t<<r|a,kt=e}function Js(e){e.return!==null&&(Ht(e,1),Fh(e,1,0))}function $d(e){for(;e===Ns;)Ns=ei[--ni],ei[ni]=null,zo=ei[--ni],ei[ni]=null;for(;e===za;)za=Qn[--Xn],Qn[Xn]=null,kt=Qn[--Xn],Qn[Xn]=null,St=Qn[--Xn],Qn[Xn]=null}function Yh(e,n){Qn[Xn++]=St,Qn[Xn++]=kt,Qn[Xn++]=za,St=n.id,kt=n.overflow,za=e}var Fe=null,me=null,F=!1,wa=null,$n=!1,Pc=Error(T(519));function Ma(e){var n=Error(T(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Mo(Jn(n,e)),Pc}function qf(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[Xe]=e,n[An]=a,t){case"dialog":Y("cancel",n),Y("close",n);break;case"iframe":case"object":case"embed":Y("load",n);break;case"video":case"audio":for(t=0;t<Lo.length;t++)Y(Lo[t],n);break;case"source":Y("error",n);break;case"img":case"image":case"link":Y("error",n),Y("load",n);break;case"details":Y("toggle",n);break;case"input":Y("invalid",n),wh(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Y("invalid",n);break;case"textarea":Y("invalid",n),Th(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||Rb(n.textContent,t)?(a.popover!=null&&(Y("beforetoggle",n),Y("toggle",n)),a.onScroll!=null&&Y("scroll",n),a.onScrollEnd!=null&&Y("scrollend",n),a.onClick!=null&&(n.onclick=Ct),n=!0):n=!1,n||Ma(e,!0)}function Ts(e){for(Fe=e.return;Fe;)switch(Fe.tag){case 5:case 31:case 13:$n=!1;return;case 27:case 3:$n=!0;return;default:Fe=Fe.return}}function Vr(e){if(e!==Fe)return!1;if(!F)return Ts(e),F=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||zd(e.type,e.memoizedProps)),t=!t),t&&me&&Ma(e),Ts(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(317));me=Hg(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(317));me=Hg(e)}else n===27?(n=me,ja(e.type)?(e=Od,Od=null,me=e):me=n):me=Fe?Wn(e.stateNode.nextSibling):null;return!0}function ir(){me=Fe=null,F=!1}function cc(){var e=wa;return e!==null&&(Tn===null?Tn=e:Tn.push.apply(Tn,e),wa=null),e}function Mo(e){wa===null?wa=[e]:wa.push(e)}var Zc=zt(null),vr=null,It=null;function ha(e,n,t){fe(Zc,n._currentValue),n._currentValue=t}function Ut(e){e._currentValue=Zc.current,Je(Zc)}function ns(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function Qc(e,n,t,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var o=r.child;i=i.firstContext;e:for(;i!==null;){var l=i;i=r;for(var s=0;s<n.length;s++)if(l.context===n[s]){i.lanes|=t,l=i.alternate,l!==null&&(l.lanes|=t),ns(i.return,t,e),a||(o=null);break e}i=l.next}}else if(r.tag===18){if(o=r.return,o===null)throw Error(T(341));o.lanes|=t,i=o.alternate,i!==null&&(i.lanes|=t),ns(o,t,e),o=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,o=r.alternate,o!==null&&(o.lanes|=t),ns(r.return,t,e),o=r.child,o=o!==null?o.sibling:null):o=r.child;if(o!==null)o.return=r;else for(o=r;o!==null;){if(o===e){o=null;break}if(r=o.sibling,r!==null){r.return=o.return,o=r;break}o=o.return}r=o}}function or(e,n,t,a){e=null;for(var r=n,i=!1;r!==null;){if(!i){if((r.flags&524288)!==0)i=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var o=r.alternate;if(o===null)throw Error(T(387));if(o=o.memoizedProps,o!==null){var l=r.type;Un(r.pendingProps.value,o.value)||(e!==null?e.push(l):e=[l])}}else if(r===gs.current){if(o=r.alternate,o===null)throw Error(T(387));o.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Ti):e=[Ti])}r=r.return}return e!==null&&Qc(n,e,t,a),n.flags|=262144,e!==null}function Cs(e){for(e=e.firstContext;e!==null;){if(!Un(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function lr(e){vr=e,It=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ke(e){return Ph(vr,e)}function _l(e,n){return vr===null&&lr(e),Ph(e,n)}function Ph(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},It===null){if(e===null)throw Error(T(308));It=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else It=It.next=n;return t}var q1=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},G1=_e.unstable_scheduleCallback,F1=_e.unstable_NormalPriority,Me={$$typeof:Tt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Wd(){return{controller:new q1,data:new Map,refCount:0}}function Qo(e){e.refCount--,e.refCount===0&&G1(F1,function(){e.controller.abort()})}function Gf(e,n){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var co=null;function Y1(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var ho=null,Xc=0,sr=0,oi=null;function P1(e,n){if(ho===null){var t=ho=[];Xc=0,sr=Rp(),oi={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Xc++,n.then(Ff,Ff),n}function Ff(){if(--Xc===0&&(co=null,ho!==null)){oi!==null&&(oi.status="fulfilled");var e=ho;ho=null,sr=0,oi=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Z1(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var r=0;r<t.length;r++)(0,t[r])(n)},function(r){for(a.status="rejected",a.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),a}var Yf=_.S;_.S=function(e,n){if(cb=_n(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&P1(e,n),co!==null)for(var t=yi;t!==null;)Gf(t,co),t=t.next;if(t=e.types,t!==null){for(var a=yi;a!==null;)Gf(a,t),a=a.next;if(sr!==0){a=co,a===null&&(a=co=[]);for(var r=0;r<t.length;r++){var i=t[r];a.indexOf(i)===-1&&a.push(i)}}}Yf!==null&&Yf(e,n)};var tr=zt(null);function ep(){var e=tr.current;return e!==null?e:ue.pooledCache}function ts(e,n){n===null?fe(tr,tr.current):fe(tr,n.pool)}function Zh(){var e=ep();return e===null?null:{parent:Me._currentValue,pool:e}}var Ai=Error(T(460)),np=Error(T(474)),$s=Error(T(542)),Ss={then:function(){}};function Pf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Qh(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(Ct,Ct),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Qf(e),e===void 0&&!("reason"in n)?Error(T(600)):e;default:if(typeof n.status=="string")n.then(Ct,Ct);else{if(e=ue,e!==null&&100<e.shellSuspendCounter)throw Error(T(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var r=n;r.status="fulfilled",r.value=a}},function(a){if(n.status==="pending"){var r=n;r.status="rejected",r.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Qf(e),e}throw ar=n,Ai}}function Ka(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(ar=t,Ai):t}}var ar=null;function Zf(){if(ar===null)throw Error(T(459));var e=ar;return ar=null,e}function Qf(e){if(e===Ai||e===$s)throw Error(T(483))}var li=null,Do=0;function Hl(e){var n=Do;return Do+=1,li===null&&(li=[]),Qh(li,e,n)}function sa(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Il(e,n){throw n.$$typeof===R0?Error(T(525)):(e=Object.prototype.toString.call(n),Error(T(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Xh(e){function n(h,m){if(e){var b=h.deletions;b===null?(h.deletions=[m],h.flags|=16):b.push(m)}}function t(h,m){if(!e)return null;for(;m!==null;)n(h,m),m=m.sibling;return null}function a(h){for(var m=new Map;h!==null;)h.key===null?m.set(h.index,h):m.set(h.key,h),h=h.sibling;return m}function r(h,m){return h=Vt(h,m),h.index=0,h.sibling=null,h}function i(h,m,b){return h.index=b,e?(b=h.alternate,b!==null?(b=b.index,b<m?(h.flags|=2,m):b):(h.flags|=134217730,m)):(h.flags|=1048576,m)}function o(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function l(h,m,b,w){return m===null||m.tag!==6?(m=sc(b,h.mode,w),m.return=h,m):(m=r(m,b),m.return=h,m)}function s(h,m,b,w){var k=b.type;return k===Pr?(h=d(h,m,b.props.children,w,b.key),sa(h,b),h):m!==null&&(m.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===da&&Ka(k)===m.type)?(m=r(m,b.props),sa(m,b),m.return=h,m):(m=es(b.type,b.key,b.props,null,h.mode,w),sa(m,b),m.return=h,m)}function u(h,m,b,w){return m===null||m.tag!==4||m.stateNode.containerInfo!==b.containerInfo||m.stateNode.implementation!==b.implementation?(m=uc(b,h.mode,w),m.return=h,m):(m=r(m,b.children||[]),m.return=h,m)}function d(h,m,b,w,k){return m===null||m.tag!==7?(m=nr(b,h.mode,w,k),m.return=h,m):(m=r(m,b),m.return=h,m)}function v(h,m,b){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=sc(""+m,h.mode,b),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case El:return b=es(m.type,m.key,m.props,null,h.mode,b),sa(b,m),b.return=h,b;case lo:return m=uc(m,h.mode,b),m.return=h,m;case da:return m=Ka(m),v(h,m,b)}if(so(m)||no(m))return m=nr(m,h.mode,b,null),m.return=h,m;if(typeof m.then=="function")return v(h,Hl(m),b);if(m.$$typeof===Tt)return v(h,_l(h,m),b);Il(h,m)}return null}function p(h,m,b,w){var k=m!==null?m.key:null;if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return k!==null?null:l(h,m,""+b,w);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case El:return b.key===k?s(h,m,b,w):null;case lo:return b.key===k?u(h,m,b,w):null;case da:return b=Ka(b),p(h,m,b,w)}if(so(b)||no(b))return k!==null?null:d(h,m,b,w,null);if(typeof b.then=="function")return p(h,m,Hl(b),w);if(b.$$typeof===Tt)return p(h,m,_l(h,b),w);Il(h,b)}return null}function f(h,m,b,w,k){if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return h=h.get(b)||null,l(m,h,""+w,k);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case El:return h=h.get(w.key===null?b:w.key)||null,s(m,h,w,k);case lo:return h=h.get(w.key===null?b:w.key)||null,u(m,h,w,k);case da:return w=Ka(w),f(h,m,b,w,k)}if(so(w)||no(w))return h=h.get(b)||null,d(m,h,w,k,null);if(typeof w.then=="function")return f(h,m,b,Hl(w),k);if(w.$$typeof===Tt)return f(h,m,b,_l(m,w),k);Il(m,w)}return null}function x(h,m,b,w){for(var k=null,M=null,R=m,C=m=0,E=null;R!==null&&C<b.length;C++){R.index>C?(E=R,R=null):E=R.sibling;var D=p(h,R,b[C],w);if(D===null){R===null&&(R=E);break}e&&R&&D.alternate===null&&n(h,R),m=i(D,m,C),M===null?k=D:M.sibling=D,M=D,R=E}if(C===b.length)return t(h,R),F&&Ht(h,C),k;if(R===null){for(;C<b.length;C++)R=v(h,b[C],w),R!==null&&(m=i(R,m,C),M===null?k=R:M.sibling=R,M=R);return F&&Ht(h,C),k}for(R=a(R);C<b.length;C++)E=f(R,h,C,b[C],w),E!==null&&(e&&(D=E.alternate,D!==null&&R.delete(D.key===null?C:D.key)),m=i(E,m,C),M===null?k=E:M.sibling=E,M=E);return e&&R.forEach(function(V){return n(h,V)}),F&&Ht(h,C),k}function y(h,m,b,w){if(b==null)throw Error(T(151));for(var k=null,M=null,R=m,C=m=0,E=null,D=b.next();R!==null&&!D.done;C++,D=b.next()){R.index>C?(E=R,R=null):E=R.sibling;var V=p(h,R,D.value,w);if(V===null){R===null&&(R=E);break}e&&R&&V.alternate===null&&n(h,R),m=i(V,m,C),M===null?k=V:M.sibling=V,M=V,R=E}if(D.done)return t(h,R),F&&Ht(h,C),k;if(R===null){for(;!D.done;C++,D=b.next())D=v(h,D.value,w),D!==null&&(m=i(D,m,C),M===null?k=D:M.sibling=D,M=D);return F&&Ht(h,C),k}for(R=a(R);!D.done;C++,D=b.next())D=f(R,h,C,D.value,w),D!==null&&(e&&(E=D.alternate,E!==null&&R.delete(E.key===null?C:E.key)),m=i(D,m,C),M===null?k=D:M.sibling=D,M=D);return e&&R.forEach(function(Ze){return n(h,Ze)}),F&&Ht(h,C),k}function A(h,m,b,w){if(typeof b=="object"&&b!==null&&b.type===Pr&&b.key===null&&b.props.ref===void 0&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case El:e:{for(var k=b.key;m!==null;){if(m.key===k){if(k=b.type,k===Pr){if(m.tag===7){t(h,m.sibling),w=r(m,b.props.children),sa(w,b),w.return=h,h=w;break e}}else if(m.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===da&&Ka(k)===m.type){t(h,m.sibling),w=r(m,b.props),sa(w,b),w.return=h,h=w;break e}t(h,m);break}else n(h,m);m=m.sibling}b.type===Pr?(w=nr(b.props.children,h.mode,w,b.key),sa(w,b),w.return=h,h=w):(w=es(b.type,b.key,b.props,null,h.mode,w),sa(w,b),w.return=h,h=w)}return o(h);case lo:e:{for(k=b.key;m!==null;){if(m.key===k)if(m.tag===4&&m.stateNode.containerInfo===b.containerInfo&&m.stateNode.implementation===b.implementation){t(h,m.sibling),w=r(m,b.children||[]),w.return=h,h=w;break e}else{t(h,m);break}else n(h,m);m=m.sibling}w=uc(b,h.mode,w),w.return=h,h=w}return o(h);case da:return b=Ka(b),A(h,m,b,w)}if(so(b))return x(h,m,b,w);if(no(b)){if(k=no(b),typeof k!="function")throw Error(T(150));return b=k.call(b),y(h,m,b,w)}if(typeof b.then=="function")return A(h,m,Hl(b),w);if(b.$$typeof===Tt)return A(h,m,_l(h,b),w);Il(h,b)}return typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint"?(b=""+b,m!==null&&m.tag===6?(t(h,m.sibling),w=r(m,b),w.return=h,h=w):(t(h,m),w=sc(b,h.mode,w),w.return=h,h=w),o(h)):t(h,m)}return function(h,m,b,w){try{Do=0;var k=A(h,m,b,w);return li=null,k}catch(R){if(R===Ai||R===$s)throw R;var M=Sn(29,R,null,h.mode);return M.lanes=w,M.return=h,M}}}var ur=Xh(!0),Kh=Xh(!1),pa=!1;function tp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Kc(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Na(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ta(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(K&2)!==0){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,n=ws(e),Uh(e,null,t),n}return Ks(e,a,n,t),ws(e)}function vo(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,mh(e,t)}}function dc(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var o={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?r=i=o:i=i.next=o,t=t.next}while(t!==null);i===null?r=i=n:i=i.next=n}else r=i=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var Jc=!1;function bo(){if(Jc){var e=oi;if(e!==null)throw e}}function xo(e,n,t,a){Jc=!1;var r=e.updateQueue;pa=!1;var i=r.firstBaseUpdate,o=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var s=l,u=s.next;s.next=null,o===null?i=u:o.next=u,o=s;var d=e.alternate;d!==null&&(d=d.updateQueue,l=d.lastBaseUpdate,l!==o&&(l===null?d.firstBaseUpdate=u:l.next=u,d.lastBaseUpdate=s))}if(i!==null){var v=r.baseState;o=0,d=u=s=null,l=i;do{var p=l.lane&-536870913,f=p!==l.lane;if(f?(Z&p)===p:(a&p)===p){p!==0&&p===sr&&(Jc=!0),d!==null&&(d=d.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var x=e,y=l;p=n;var A=t;switch(y.tag){case 1:if(x=y.payload,typeof x=="function"){v=x.call(A,v,p);break e}v=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=y.payload,p=typeof x=="function"?x.call(A,v,p):x,p==null)break e;v=ce({},v,p);break e;case 2:pa=!0}}p=l.callback,p!==null&&(e.flags|=64,f&&(e.flags|=8192),f=r.callbacks,f===null?r.callbacks=[p]:f.push(p))}else f={lane:p,tag:l.tag,payload:l.payload,callback:l.callback,next:null},d===null?(u=d=f,s=v):d=d.next=f,o|=p;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;f=l,l=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);d===null&&(s=v),r.baseState=s,r.firstBaseUpdate=u,r.lastBaseUpdate=d,i===null&&(r.shared.lanes=0),Oa|=o,e.lanes=o,e.memoizedState=v}}function Jh(e,n){if(typeof e!="function")throw Error(T(191,e));e.call(n)}function $h(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)Jh(t[e],n)}var Da=zt(null),ks=zt(0);function Xf(e,n){e=Zt,fe(ks,e),fe(Da,n),Zt=e|n.baseLanes}function $c(){fe(ks,Zt),fe(Da,Da.current)}function ap(){Zt=ks.current,Je(Da),Je(ks)}var en=zt(null),on=null;function Ca(e){var n=e.alternate;fe($e,$e.current&1),fe(en,e),on===null&&(n===null||Da.current!==null||n.memoizedState!==null)&&(on=e)}function Wc(e){fe($e,$e.current),fe(en,e),on===null&&(on=e)}function Wh(e){e.tag===22?(fe($e,$e.current),fe(en,e),on===null&&(on=e)):Sa()}function Sa(){fe($e,$e.current),fe(en,en.current)}function On(e){Je(en),on===e&&(on=null),Je($e)}var $e=zt(0);function Bo(e,n){fe(en,en.current),fe($e,n)}function rp(e){Je($e),Je(en),on===e&&(on=null)}function Rs(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Bd(t)||Mp(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ft=0,U=null,oe=null,ze=null,As=!1,si=!1,cr=!1,Es=0,Oo=0,ui=null,Q1=0;function Ne(){throw Error(T(321))}function ip(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Un(e[t],n[t]))return!1;return!0}function op(e,n,t,a,r,i){return Ft=i,U=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,_.H=e===null||e.memoizedState===null?zv:Mv,cr=!1,i=t(a,r),cr=!1,si&&(i=nv(n,t,a,r)),ev(e),i}function ev(e){_.H=zs;var n=oe!==null&&oe.next!==null;if(Ft=0,ze=oe=U=null,As=!1,Oo=0,ui=null,n)throw Error(T(300));e===null||De||(e=e.dependencies,e!==null&&Cs(e)&&(De=!0))}function nv(e,n,t,a){U=e;var r=0;do{if(si&&(ui=null),Oo=0,si=!1,25<=r)throw Error(T(301));if(r+=1,ze=oe=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}_.H=tw,i=n(t,a)}while(si);return i}function X1(){var e=_.H,n=e.useState()[0];return n=typeof n.then=="function"?Xo(n):n,e=e.useState()[0],(oe!==null?oe.memoizedState:null)!==e&&(U.flags|=1024),n}function lp(){var e=Es!==0;return Es=0,e}function sp(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function up(e){if(As){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}As=!1}Ft=0,ze=oe=U=null,si=!1,Oo=Es=0,ui=null}function gn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ze===null?U.memoizedState=ze=e:ze=ze.next=e,ze}function Re(){if(oe===null){var e=U.alternate;e=e!==null?e.memoizedState:null}else e=oe.next;var n=ze===null?U.memoizedState:ze.next;if(n!==null)ze=n,oe=e;else{if(e===null)throw U.alternate===null?Error(T(467)):Error(T(310));oe=e,e={memoizedState:oe.memoizedState,baseState:oe.baseState,baseQueue:oe.baseQueue,queue:oe.queue,next:null},ze===null?U.memoizedState=ze=e:ze=ze.next=e}return ze}function Ws(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xo(e){var n=Oo;return Oo+=1,ui===null&&(ui=[]),e=Qh(ui,e,n),n=U,(ze===null?n.memoizedState:ze.next)===null&&(n=n.alternate,_.H=n===null||n.memoizedState===null?zv:Mv),e}function eu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Xo(e);if(e.$$typeof===z0)return;if(e.$$typeof===Tt)return Ke(e)}throw Error(T(438,String(e)))}function cp(e){var n=null,t=U.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=U.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(r){return r.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=Ws(),U.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=E0;return n.index++,t}function Yt(e,n){return typeof n=="function"?n(e):n}function as(e){var n=Re();return dp(n,oe,e)}function dp(e,n,t){var a=e.queue;if(a===null)throw Error(T(311));a.lastRenderedReducer=t;var r=e.baseQueue,i=a.pending;if(i!==null){if(r!==null){var o=r.next;r.next=i.next,i.next=o}n.baseQueue=r=i,a.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{n=r.next;var l=o=null,s=null,u=n,d=!1;do{var v=u.lane&-536870913;if(v!==u.lane?(Z&v)===v:(Ft&v)===v){var p=u.revertLane;if(p===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),v===sr&&(d=!0);else if((Ft&p)===p){u=u.next,p===sr&&(d=!0);continue}else v={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=v,o=i):s=s.next=v,U.lanes|=p,Oa|=p;v=u.action,cr&&t(i,v),i=u.hasEagerState?u.eagerState:t(i,v)}else p={lane:v,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=p,o=i):s=s.next=p,U.lanes|=v,Oa|=v;u=u.next}while(u!==null&&u!==n);if(s===null?o=i:s.next=l,!Un(i,e.memoizedState)&&(De=!0,d&&(t=oi,t!==null)))throw t;e.memoizedState=i,e.baseState=o,e.baseQueue=s,a.lastRenderedState=i}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function pc(e){var n=Re(),t=n.queue;if(t===null)throw Error(T(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,i=n.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do i=e(i,o.action),o=o.next;while(o!==r);Un(i,n.memoizedState)||(De=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,a]}function tv(e,n,t){var a=U,r=Re(),i=F;if(i){if(t===void 0)throw Error(T(407));t=t()}else t=n();var o=!Un((oe||r).memoizedState,t);if(o&&(r.memoizedState=t,De=!0),r=r.queue,pp(iv.bind(null,a,r,e),[e]),e=r.getSnapshot!==n||o||ze!==null&&(ze.memoizedState.tag&1)!==0,hi(e?9:8,{destroy:void 0},rv.bind(null,a,r,t,n),null),e){if(a.flags|=2048,ue===null)throw Error(T(349));i||(Ft&127)!==0||av(a,n,t)}return t}function av(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=U.updateQueue,n===null?(n=Ws(),U.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function rv(e,n,t,a){n.value=t,n.getSnapshot=a,ov(n)&&lv(e)}function iv(e,n,t){return t(function(){ov(n)&&lv(e)})}function ov(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Un(e,t)}catch{return!0}}function lv(e){var n=hr(e,2);n!==null&&kn(n,e,2)}function ed(e){var n=gn();if(typeof e=="function"){var t=e;if(e=t(),cr){fa(!0);try{t()}finally{fa(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yt,lastRenderedState:e},n}function sv(e,n,t,a){return e.baseState=t,dp(e,oe,typeof a=="function"?a:Yt)}function K1(e,n,t,a,r){if(tu(e))throw Error(T(485));if(e=n.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){i.listeners.push(o)}};_.T!==null?t(!0):i.isTransition=!1,a(i),t=n.pending,t===null?(i.next=n.pending=i,uv(n,i)):(i.next=t.next,n.pending=t.next=i)}}function uv(e,n){var t=n.action,a=n.payload,r=e.state;if(n.isTransition){var i=_.T,o={};o.types=i!==null?i.types:null,_.T=o;try{var l=t(r,a),s=_.S;s!==null&&s(o,l),Kf(e,n,l)}catch(u){nd(e,n,u)}finally{i!==null&&o.types!==null&&(i.types=o.types),_.T=i}}else try{i=t(r,a),Kf(e,n,i)}catch(u){nd(e,n,u)}}function Kf(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){Jf(e,n,a)},function(a){return nd(e,n,a)}):Jf(e,n,t)}function Jf(e,n,t){n.status="fulfilled",n.value=t,cv(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,uv(e,t)))}function nd(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,cv(n),n=n.next;while(n!==a)}e.action=null}function cv(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function dv(e,n){return n}function $f(e,n){if(F){var t=ue.formState;if(t!==null){e:{var a=U;if(F){if(me){n:{for(var r=me,i=$n;r.nodeType!==8;){if(!i){r=null;break n}if(r=Wn(r.nextSibling),r===null){r=null;break n}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){me=Wn(r.nextSibling),a=r.data==="F!";break e}}Ma(a)}a=!1}a&&(n=t[0])}}return t=gn(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:dv,lastRenderedState:n},t.queue=a,t=Rv.bind(null,U,a),a.dispatch=t,a=ed(!1),i=hp.bind(null,U,!1,a.queue),a=gn(),r={state:n,dispatch:null,action:e,pending:null},a.queue=r,t=K1.bind(null,U,r,i,t),r.dispatch=t,a.memoizedState=e,[n,t,!1]}function Wf(e){var n=Re();return pv(n,oe,e)}function pv(e,n,t){if(n=dp(e,n,dv)[0],e=as(Yt)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=Xo(n)}catch(o){throw o===Ai?$s:o}else a=n;n=Re();var r=n.queue,i=r.dispatch;return t!==n.memoizedState&&(U.flags|=2048,hi(9,{destroy:void 0},J1.bind(null,r,t),null)),[a,i,e]}function J1(e,n){e.action=n}function eg(e){var n=Re(),t=oe;if(t!==null)return pv(n,t,e);Re(),n=n.memoizedState,t=Re();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function hi(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=U.updateQueue,n===null&&(n=Ws(),U.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function mv(){return Re().memoizedState}function rs(e,n,t,a){var r=gn();U.flags|=e,r.memoizedState=hi(1|n,{destroy:void 0},t,a===void 0?null:a)}function nu(e,n,t,a){var r=Re();a=a===void 0?null:a;var i=r.memoizedState.inst;oe!==null&&a!==null&&ip(a,oe.memoizedState.deps)?r.memoizedState=hi(n,i,t,a):(U.flags|=e,r.memoizedState=hi(1|n,i,t,a))}function ng(e,n){rs(8390656,8,e,n)}function pp(e,n){nu(2048,8,e,n)}function $1(e){U.flags|=4;var n=U.updateQueue;if(n===null)n=Ws(),U.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function fv(e){var n=Re().memoizedState;return $1({ref:n,nextImpl:e}),function(){if((K&2)!==0)throw Error(T(440));return n.impl.apply(void 0,arguments)}}function gv(e,n){return nu(4,2,e,n)}function hv(e,n){return nu(4,4,e,n)}function vv(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function bv(e,n,t){t=t!=null?t.concat([e]):null,nu(4,4,vv.bind(null,n,e),t)}function mp(){}function xv(e,n){var t=Re();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&ip(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function yv(e,n){var t=Re();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&ip(n,a[1]))return a[0];if(a=e(),cr){fa(!0);try{e()}finally{fa(!1)}}return t.memoizedState=[a,n],a}function fp(e,n,t){return t===void 0||(Ft&1073741824)!==0&&(Z&261930)===0?e.memoizedState=n:(e.memoizedState=t,e=pb(),U.lanes|=e,Oa|=e,t)}function wv(e,n,t,a){return Un(t,n)?t:Da.current!==null?(e=fp(e,t,a),Un(e,n)||(De=!0),e):(Ft&106)===0||(Ft&1073741824)!==0&&(Z&261930)===0?(De=!0,e.memoizedState=t):(e=pb(),U.lanes|=e,Oa|=e,n)}function Nv(e,n,t,a,r){var i=J.p;J.p=i!==0&&8>i?i:8;var o=_.T,l={};l.types=o!==null?o.types:null,_.T=l,hp(e,!1,n,t);try{var s=r(),u=_.S;if(u!==null&&u(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=Z1(s,a);yo(e,n,d,Vn(e))}else yo(e,n,a,Vn(e))}catch(v){yo(e,n,{then:function(){},status:"rejected",reason:v},Vn())}finally{J.p=i,o!==null&&l.types!==null&&(o.types=l.types),_.T=o}}function W1(){}function td(e,n,t,a){if(e.tag!==5)throw Error(T(476));var r=Tv(e).queue;Nv(e,r,n,er,t===null?W1:function(){return Cv(e),t(a)})}function Tv(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:er,baseState:er,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yt,lastRenderedState:er},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yt,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Cv(e){var n=Tv(e);n.next===null&&(n=e.alternate.memoizedState),yo(e,n.next.queue,{},Vn())}function gp(){return Ke(Ti)}function Sv(){return Re().memoizedState}function kv(){return Re().memoizedState}function ew(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=Vn();e=Na(t);var a=Ta(n,e,t);a!==null&&(kn(a,n,t),vo(a,n,t)),n={cache:Wd()},e.payload=n;return}n=n.return}}function nw(e,n,t){var a=Vn();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},tu(e)?Av(n,t):(t=Kd(e,n,t,a),t!==null&&(kn(t,e,a),Ev(t,n,a)))}function Rv(e,n,t){var a=Vn();yo(e,n,t,a)}function yo(e,n,t,a){var r={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(tu(e))Av(n,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var o=n.lastRenderedState,l=i(o,t);if(r.hasEagerState=!0,r.eagerState=l,Un(l,o))return Ks(e,n,r,0),ue===null&&Xs(),!1}catch{}if(t=Kd(e,n,r,a),t!==null)return kn(t,e,a),Ev(t,n,a),!0}return!1}function hp(e,n,t,a){if(a={lane:2,revertLane:Rp(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},tu(e)){if(n)throw Error(T(479))}else n=Kd(e,t,a,2),n!==null&&kn(n,e,2)}function tu(e){var n=e.alternate;return e===U||n!==null&&n===U}function Av(e,n){si=As=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Ev(e,n,t){if((t&4194048)!==0){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,mh(e,t)}}var zs={readContext:Ke,use:eu,useCallback:Ne,useContext:Ne,useEffect:Ne,useImperativeHandle:Ne,useLayoutEffect:Ne,useInsertionEffect:Ne,useMemo:Ne,useReducer:Ne,useRef:Ne,useState:Ne,useDebugValue:Ne,useDeferredValue:Ne,useTransition:Ne,useSyncExternalStore:Ne,useId:Ne,useHostTransitionStatus:Ne,useFormState:Ne,useActionState:Ne,useOptimistic:Ne,useMemoCache:Ne,useCacheRefresh:Ne,useEffectEvent:Ne},zv={readContext:Ke,use:eu,useCallback:function(e,n){return gn().memoizedState=[e,n===void 0?null:n],e},useContext:Ke,useEffect:ng,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,rs(4194308,4,vv.bind(null,n,e),t)},useLayoutEffect:function(e,n){return rs(4194308,4,e,n)},useInsertionEffect:function(e,n){rs(4,2,e,n)},useMemo:function(e,n){var t=gn();n=n===void 0?null:n;var a=e();if(cr){fa(!0);try{e()}finally{fa(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=gn();if(t!==void 0){var r=t(n);if(cr){fa(!0);try{t(n)}finally{fa(!1)}}}else r=n;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=nw.bind(null,U,e),[a.memoizedState,e]},useRef:function(e){var n=gn();return e={current:e},n.memoizedState=e},useState:function(e){e=ed(e);var n=e.queue,t=Rv.bind(null,U,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:mp,useDeferredValue:function(e,n){var t=gn();return fp(t,e,n)},useTransition:function(){var e=ed(!1);return e=Nv.bind(null,U,e.queue,!0,!1),gn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=U,r=gn();if(F){if(t===void 0)throw Error(T(407));t=t()}else{if(t=n(),ue===null)throw Error(T(349));(Z&127)!==0||av(a,n,t)}r.memoizedState=t;var i={value:t,getSnapshot:n};return r.queue=i,ng(iv.bind(null,a,i,e),[e]),a.flags|=2048,hi(9,{destroy:void 0},rv.bind(null,a,i,t,n),null),t},useId:function(){var e=gn(),n=ue.identifierPrefix;if(F){var t=kt,a=St;t=(a&~(1<<32-In(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=Es++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=Q1++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:gp,useFormState:$f,useActionState:$f,useOptimistic:function(e){var n=gn();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=hp.bind(null,U,!0,t),t.dispatch=n,[e,n]},useMemoCache:cp,useCacheRefresh:function(){return gn().memoizedState=ew.bind(null,U)},useEffectEvent:function(e){var n=gn(),t={impl:e};return n.memoizedState=t,function(){if((K&2)!==0)throw Error(T(440));return t.impl.apply(void 0,arguments)}}},Mv={readContext:Ke,use:eu,useCallback:xv,useContext:Ke,useEffect:pp,useImperativeHandle:bv,useInsertionEffect:gv,useLayoutEffect:hv,useMemo:yv,useReducer:as,useRef:mv,useState:function(){return as(Yt)},useDebugValue:mp,useDeferredValue:function(e,n){var t=Re();return wv(t,oe.memoizedState,e,n)},useTransition:function(){var e=as(Yt)[0],n=Re().memoizedState;return[typeof e=="boolean"?e:Xo(e),n]},useSyncExternalStore:tv,useId:Sv,useHostTransitionStatus:gp,useFormState:Wf,useActionState:Wf,useOptimistic:function(e,n){var t=Re();return sv(t,oe,e,n)},useMemoCache:cp,useCacheRefresh:kv,useEffectEvent:fv},tw={readContext:Ke,use:eu,useCallback:xv,useContext:Ke,useEffect:pp,useImperativeHandle:bv,useInsertionEffect:gv,useLayoutEffect:hv,useMemo:yv,useReducer:pc,useRef:mv,useState:function(){return pc(Yt)},useDebugValue:mp,useDeferredValue:function(e,n){var t=Re();return oe===null?fp(t,e,n):wv(t,oe.memoizedState,e,n)},useTransition:function(){var e=pc(Yt)[0],n=Re().memoizedState;return[typeof e=="boolean"?e:Xo(e),n]},useSyncExternalStore:tv,useId:Sv,useHostTransitionStatus:gp,useFormState:eg,useActionState:eg,useOptimistic:function(e,n){var t=Re();return oe!==null?sv(t,oe,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:cp,useCacheRefresh:kv,useEffectEvent:fv};function mc(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:ce({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var ad={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=Vn(),r=Na(a);r.payload=n,t!=null&&(r.callback=t),n=Ta(e,r,a),n!==null&&(kn(n,e,a),vo(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=Vn(),r=Na(a);r.tag=1,r.payload=n,t!=null&&(r.callback=t),n=Ta(e,r,a),n!==null&&(kn(n,e,a),vo(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Vn(),a=Na(t);a.tag=2,n!=null&&(a.callback=n),n=Ta(e,a,t),n!==null&&(kn(n,e,t),vo(n,e,t))}};function tg(e,n,t,a,r,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,o):n.prototype&&n.prototype.isPureReactComponent?!Eo(t,a)||!Eo(r,i):!0}function ag(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&ad.enqueueReplaceState(n,n.state,null)}function dr(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=ce({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function Dv(e){ys(e)}function Bv(e){console.error(e)}function Ov(e){ys(e)}function Ms(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function rg(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function rd(e,n,t){return t=Na(t),t.tag=3,t.payload={element:null},t.callback=function(){Ms(e,n)},t}function Lv(e){return e=Na(e),e.tag=3,e}function jv(e,n,t,a){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=a.value;e.payload=function(){return r(i)},e.callback=function(){rg(n,t,a)}}var o=t.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){rg(n,t,a),typeof r!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var l=a.stack;this.componentDidCatch(a.value,{componentStack:l!==null?l:""})})}function aw(e,n,t,a,r){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&or(n,t,r,!0),t=en.current,t!==null){switch(t.tag){case 31:case 13:case 19:return on===null?Is():t.alternate===null&&Te===0&&(Te=3),t.flags&=-257,t.flags|=65536,t.lanes=r,a===Ss?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),yc(e,a,r)),!1;case 22:return t.flags|=65536,a===Ss?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),yc(e,a,r)),!1}throw Error(T(435,t.tag))}return yc(e,a,r),Is(),!1}if(F)return n=en.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=r,a!==Pc&&(e=Error(T(422),{cause:a}),Mo(Jn(e,t)))):(a!==Pc&&(n=Error(T(423),{cause:a}),Mo(Jn(n,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=Jn(a,t),r=rd(e.stateNode,a,r),dc(e,r),Te!==4&&(Te=2)),!1;var i=Error(T(520),{cause:a});if(i=Jn(i,t),Co===null?Co=[i]:Co.push(i),Te!==4&&(Te=2),n===null)return!0;a=Jn(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=rd(t.stateNode,a,e),dc(t,e),!1;case 1:if(n=t.type,i=t.stateNode,(t.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(ka===null||!ka.has(i))))return t.flags|=65536,r&=-r,t.lanes|=r,r=Lv(r),jv(r,e,t,a),dc(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var vp=Error(T(461)),De=!1;function Le(e,n,t,a){n.child=e===null?Kh(n,null,t,a):ur(n,e.child,t,a)}function ig(e,n,t,a,r){t=t.render;var i=n.ref;if("ref"in a){var o={};for(var l in a)l!=="ref"&&(o[l]=a[l])}else o=a;return lr(n),a=op(e,n,t,o,i,r),l=lp(),e!==null&&!De?(sp(e,n,r),Pt(e,n,r)):(F&&l&&Js(n),n.flags|=1,Le(e,n,a,r),n.child)}function og(e,n,t,a,r){if(e===null){var i=t.type;return typeof i=="function"&&!Jd(i)&&i.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=i,_v(e,n,i,a,r)):(e=es(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!xp(e,r)){var o=i.memoizedProps;if(t=t.compare,t=t!==null?t:Eo,t(o,a)&&e.ref===n.ref)return Pt(e,n,r)}return n.flags|=1,e=Vt(i,a),e.ref=n.ref,e.return=n,n.child=e}function _v(e,n,t,a,r){if(e!==null){var i=e.memoizedProps;if(Eo(i,a)&&e.ref===n.ref)if(De=!1,n.pendingProps=a=i,xp(e,r))(e.flags&131072)!==0&&(De=!0);else return n.lanes=e.lanes,Pt(e,n,r)}return id(e,n,t,a,r)}function Hv(e,n,t,a){var r=a.children,i=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((n.flags&128)!==0){if(i=i!==null?i.baseLanes|t:t,e!==null){for(a=n.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~i}else a=0,n.child=null;return lg(e,n,i,t,a)}if((t&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&ts(n,i!==null?i.cachePool:null),i!==null?Xf(n,i):$c(),Wh(n);else return a=n.lanes=536870912,lg(e,n,i!==null?i.baseLanes|t:t,t,a)}else i!==null?(ts(n,i.cachePool),Xf(n,i),Sa(),n.memoizedState=null):(e!==null&&ts(n,null),$c(),Sa());return Le(e,n,r,t),n.child}function wo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function lg(e,n,t,a,r){var i=ep();return i=i===null?null:{parent:Me._currentValue,pool:i},n.memoizedState={baseLanes:t,cachePool:i},e!==null&&ts(n,null),$c(),Wh(n),e!==null&&or(e,n,a,!0),n.childLanes=r,null}function is(e,n){return n=au({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function sg(e,n,t){return ur(n,e.child,null,t),e=is(n,n.pendingProps),e.flags|=2,On(n),n.memoizedState=null,e}function rw(e,n,t){var a=n.pendingProps,r=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(F){if(a.mode==="hidden")return e=is(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},wo(null,e);if(Wc(n),(e=me)?(e=Hb(e,$n),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:za!==null?{id:St,overflow:kt}:null,retryLane:536870912,hydrationErrors:null},t=Gh(e),t.return=n,n.child=t,Fe=n,me=null)):e=null,e===null)throw Ma(n);return n.lanes=536870912,null}return is(n,a)}var i=e.memoizedState;if(i!==null){var o=i.dehydrated;if(Wc(n),r)if(n.flags&256)n.flags&=-257,n=sg(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(T(558));else if(De||or(e,n,t,!1),r=(t&e.childLanes)!==0,De||r){if(Da.current===null){if(a=ue,a!==null&&(o=fh(a,t),o!==0&&o!==i.retryLane))throw i.retryLane=o,hr(e,o),kn(a,e,o),vp;Is()}n=sg(e,n,t)}else e=i.treeContext,me=Wn(o.nextSibling),Fe=n,F=!0,wa=null,$n=!1,e!==null&&Yh(n,e),n=is(n,a),n.flags|=134221824;return n}return e=Vt(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function qr(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(T(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function id(e,n,t,a,r){return lr(n),t=op(e,n,t,a,void 0,r),a=lp(),e!==null&&!De?(sp(e,n,r),Pt(e,n,r)):(F&&a&&Js(n),n.flags|=1,Le(e,n,t,r),n.child)}function ug(e,n,t,a,r,i){return lr(n),n.updateQueue=null,t=nv(n,a,t,r),ev(e),a=lp(),e!==null&&!De?(sp(e,n,i),Pt(e,n,i)):(F&&a&&Js(n),n.flags|=1,Le(e,n,t,i),n.child)}function cg(e,n,t,a,r){if(lr(n),n.stateNode===null){var i=Wr,o=t.contextType;typeof o=="object"&&o!==null&&(i=Ke(o)),i=new t(a,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ad,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=a,i.state=n.memoizedState,i.refs={},tp(n),o=t.contextType,i.context=typeof o=="object"&&o!==null?Ke(o):Wr,i.state=n.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(mc(n,t,o,a),i.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(o=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),o!==i.state&&ad.enqueueReplaceState(i,i.state,null),xo(n,a,i,r),bo(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){i=n.stateNode;var l=n.memoizedProps,s=dr(t,l);i.props=s;var u=i.context,d=t.contextType;o=Wr,typeof d=="object"&&d!==null&&(o=Ke(d));var v=t.getDerivedStateFromProps;d=typeof v=="function"||typeof i.getSnapshotBeforeUpdate=="function",l=n.pendingProps!==l,d||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l||u!==o)&&ag(n,i,a,o),pa=!1;var p=n.memoizedState;i.state=p,xo(n,a,i,r),bo(),u=n.memoizedState,l||p!==u||pa?(typeof v=="function"&&(mc(n,t,v,a),u=n.memoizedState),(s=pa||tg(n,t,s,a,p,u,o))?(d||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=u),i.props=a,i.state=u,i.context=o,a=s):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{i=n.stateNode,Kc(e,n),o=n.memoizedProps,d=dr(t,o),i.props=d,v=n.pendingProps,p=i.context,u=t.contextType,s=Wr,typeof u=="object"&&u!==null&&(s=Ke(u)),l=t.getDerivedStateFromProps,(u=typeof l=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==v||p!==s)&&ag(n,i,a,s),pa=!1,p=n.memoizedState,i.state=p,xo(n,a,i,r),bo();var f=n.memoizedState;o!==v||p!==f||pa||e!==null&&e.dependencies!==null&&Cs(e.dependencies)?(typeof l=="function"&&(mc(n,t,l,a),f=n.memoizedState),(d=pa||tg(n,t,d,a,p,f,s)||e!==null&&e.dependencies!==null&&Cs(e.dependencies))?(u||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,f,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,f,s)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=f),i.props=a,i.state=f,i.context=s,a=d):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),a=!1)}return i=a,qr(e,n),a=(n.flags&128)!==0,i||a?(i=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,e!==null&&a?(n.child=ur(n,e.child,null,r),n.child=ur(n,null,t,r)):Le(e,n,t,r),n.memoizedState=i.state,e=n.child):e=Pt(e,n,r),e}function dg(e,n,t,a){return ir(),n.flags|=256,Le(e,n,t,a),n.child}var od={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ld(e){return{baseLanes:e,cachePool:Zh()}}function sd(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=jn),e}function Iv(e,n,t){var a=n.pendingProps,r=!1,i=(n.flags&128)!==0,o;if((o=i)||(o=e!==null&&e.memoizedState===null?!1:($e.current&2)!==0),o&&(r=!0,n.flags&=-129),o=(n.flags&32)!==0,n.flags&=-33,e===null){if(F){if(r?Ca(n):Sa(),(e=me)?(e=Hb(e,$n),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:za!==null?{id:St,overflow:kt}:null,retryLane:536870912,hydrationErrors:null},t=Gh(e),t.return=n,n.child=t,Fe=n,me=null)):e=null,e===null)throw Ma(n);return Mp(e)?n.lanes=32:n.lanes=536870912,null}return i=a.children,a=a.fallback,r?(Sa(),r=n.mode,i=au({mode:"hidden",children:i},r),a=nr(a,r,t,null),i.return=n,a.return=n,i.sibling=a,n.child=i,a=n.child,a.memoizedState=ld(t),a.childLanes=sd(e,o,t),n.memoizedState=od,wo(null,a)):(Ca(n),bp(n,i))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return iw(e,n,i,o,a,s,l,t)}return r?(Sa(),r=a.fallback,i=n.mode,l=e.child,s=l.sibling,a=Vt(l,{mode:"hidden",children:a.children}),a.subtreeFlags=l.subtreeFlags&1206910976,s!==null?r=Vt(s,r):(r=nr(r,i,t,null),r.flags|=2),r.return=n,a.return=n,a.sibling=r,n.child=a,wo(null,a),a=n.child,r=e.child.memoizedState,r===null?r=ld(t):(i=r.cachePool,i!==null?(l=Me._currentValue,i=i.parent!==l?{parent:l,pool:l}:i):i=Zh(),r={baseLanes:r.baseLanes|t,cachePool:i}),a.memoizedState=r,a.childLanes=sd(e,o,t),n.memoizedState=od,wo(e.child,a)):(Ca(n),t=e.child,e=t.sibling,t=Vt(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(o=n.deletions,o===null?(n.deletions=[e],n.flags|=16):o.push(e)),n.child=t,n.memoizedState=null,t)}function bp(e,n){return n=au({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function au(e,n){return e=Sn(22,e,null,n),e.lanes=0,e}function Vl(e,n,t){return ur(n,e.child,null,t),e=bp(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function iw(e,n,t,a,r,i,o,l){if(t)return n.flags&256?(Ca(n),n.flags&=-257,Vl(e,n,l)):n.memoizedState!==null?(Sa(),n.child=e.child,n.flags|=128,null):(Sa(),i=r.fallback,o=n.mode,r=au({mode:"visible",children:r.children},o),i=nr(i,o,l,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,ur(n,e.child,null,l),r=n.child,r.memoizedState=ld(l),r.childLanes=sd(e,a,l),n.memoizedState=od,wo(null,r));if(Ca(n),Mp(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(r=Error(T(419)),r.stack="",r.digest=a,Mo({value:r,source:null,stack:null})),Vl(e,n,l)}if(De||or(e,n,l,!1),a=(l&e.childLanes)!==0,De||a){if(Da.current!==null)return Vl(e,n,l);if(a=ue,a!==null&&(r=fh(a,l),r!==0&&r!==o.retryLane))throw o.retryLane=r,hr(e,r),kn(a,e,r),vp;return Bd(i)||Is(),Vl(e,n,l)}return Bd(i)?(n.flags|=192,n.child=e.child,null):(e=o.treeContext,me=Wn(i.nextSibling),Fe=n,F=!0,wa=null,$n=!1,e!==null&&Yh(n,e),n=bp(n,r.children),n.flags|=134221824,n)}function pg(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),ns(e.return,n,t)}function mg(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&Rs(t)===null&&(n=e),e=e.sibling}return n}function Ul(e,n,t,a,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r,treeForkCount:i}:(o.isBackwards=n,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=t,o.tailMode=r,o.treeForkCount=i)}function fc(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function ud(e,n,t){var a=n.pendingProps,r=a.revealOrder,i=a.tail;a=a.children;var o=$e.current;if(n.flags&128)return Bo(n,o),null;var l=(o&2)!==0;if(l?(o=o&1|2,n.flags|=128):o&=1,Bo(n,o),r==="backwards"&&e!==null?(fc(e),Le(e,n,a,t),fc(e)):Le(e,n,a,t),a=F?zo:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&pg(e,t,n);else if(e.tag===19)pg(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=mg(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null,fc(n)),Ul(n,!0,r,null,i,a);break;case"unstable_legacy-backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&Rs(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}Ul(n,!0,t,null,i,a);break;case"together":Ul(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=mg(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),Ul(n,!1,r,t,i,a)}return n.child}function fg(e,n,t){var a=n.pendingProps;return ha(n,n.type,a.value),Le(e,n,a.children,t),n.child}function Pt(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Oa|=n.lanes,(t&n.childLanes)===0)if(e!==null){if(or(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(T(153));if(n.child!==null){for(e=n.child,t=Vt(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Vt(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function xp(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Cs(e)))}function ow(e,n,t){switch(n.tag){case 3:hs(n,n.stateNode.containerInfo),ha(n,Me,e.memoizedState.cache),ir();break;case 27:case 5:jc(n);break;case 4:hs(n,n.stateNode.containerInfo);break;case 10:ha(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Wc(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return Ca(n),n.flags|=128,null;a=or(e,n,t,!1);var r=n.child.childLanes;return a||(t&r)!==0?Iv(e,n,t):(Ca(n),e=Pt(e,n,t),e!==null?e.sibling:null)}Ca(n);break;case 19:if(n.flags&128)return ud(e,n,t);if(r=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(or(e,n,t,!1),a=(t&n.childLanes)!==0),r){if(a)return ud(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Bo(n,$e.current),a)break;return null;case 22:return n.lanes=0,Hv(e,n,t,n.pendingProps);case 24:ha(n,Me,e.memoizedState.cache)}return Pt(e,n,t)}function Vv(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)De=!0;else{if(!xp(e,t)&&(n.flags&128)===0)return De=!1,ow(e,n,t);De=(e.flags&131072)!==0}else De=!1,F&&(n.flags&1048576)!==0&&Fh(n,zo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=Ka(n.elementType),n.type=e,typeof e=="function")Jd(e)?(a=dr(e,a),n.tag=1,n=cg(null,n,e,a,t)):(n.tag=0,n=id(null,n,e,a,t));else{if(e!=null){var r=e.$$typeof;if(r===Hd){n.tag=11,n=ig(null,n,e,a,t);break e}else if(r===Id){n.tag=14,n=og(null,n,e,a,t);break e}else if(r===Tt){n.tag=10,n.type=e,n=fg(null,n,t);break e}}throw n=Oc(e)||e,Error(T(306,n,""))}}return n;case 0:return id(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,r=dr(a,n.pendingProps),cg(e,n,a,r,t);case 3:e:{if(hs(n,n.stateNode.containerInfo),e===null)throw Error(T(387));a=n.pendingProps;var i=n.memoizedState;r=i.element,Kc(e,n),xo(n,a,null,t);var o=n.memoizedState;if(a=o.cache,ha(n,Me,a),a!==i.cache&&Qc(n,[Me],t,!0),bo(),a=o.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:o.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=dg(e,n,a,t);break e}else if(a!==r){r=Jn(Error(T(424)),n),Mo(r),n=dg(e,n,a,t);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,me=Wn(e.firstChild),Fe=n,F=!0,wa=null,$n=!0,t=Kh(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling;else{if(ir(),a===r){n=Pt(e,n,t);break e}Le(e,n,a,t)}n=n.child}return n;case 26:return qr(e,n),e===null?(t=Ug(n.type,null,n.pendingProps,null))?n.memoizedState=t:F||(n.stateNode=Eb(n.type,n.pendingProps,ya.current,n)):n.memoizedState=Ug(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return jc(n),e===null&&F&&(a=n.stateNode=Ib(n.type,n.pendingProps,ya.current),Fe=n,$n=!0,r=me,ja(n.type)?(Od=r,me=Wn(a.firstChild)):me=r),Le(e,n,n.pendingProps.children,t),qr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&F&&((r=a=me)&&(a=$w(a,n.type,n.pendingProps,$n),a!==null?(n.stateNode=a,Fe=n,me=Wn(a.firstChild),$n=!1,r=!0):r=!1),r||Ma(n)),jc(n),r=n.type,i=n.pendingProps,o=e!==null?e.memoizedProps:null,a=i.children,zd(r,i)?a=null:o!==null&&zd(r,o)&&(n.flags|=32),n.memoizedState!==null&&(r=op(e,n,X1,null,null,t),Ti._currentValue=r),qr(e,n),Le(e,n,a,t),n.child;case 6:return e===null&&F&&((e=t=me)&&(t=Ww(t,n.pendingProps,$n),t!==null?(n.stateNode=t,Fe=n,me=null,e=!0):e=!1),e||Ma(n)),null;case 13:return Iv(e,n,t);case 4:return hs(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=ur(n,null,a,t):Le(e,n,a,t),n.child;case 11:return ig(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,qr(e,n),Le(e,n,a,t),n.child;case 8:return Le(e,n,n.pendingProps.children,t),n.child;case 12:return Le(e,n,n.pendingProps.children,t),n.child;case 10:return fg(e,n,t);case 9:return r=n.type._context,a=n.pendingProps.children,lr(n),r=Ke(r),a=a(r),n.flags|=1,Le(e,n,a,t),n.child;case 14:return og(e,n,n.type,n.pendingProps,t);case 15:return _v(e,n,n.type,n.pendingProps,t);case 19:return ud(e,n,t);case 31:return rw(e,n,t);case 22:return Hv(e,n,t,n.pendingProps);case 24:return lr(n),a=Ke(Me),e===null?(r=ep(),r===null&&(r=ue,i=Wd(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=t),r=i),n.memoizedState={parent:a,cache:r},tp(n),ha(n,Me,r)):((e.lanes&t)!==0&&(Kc(e,n),xo(n,null,null,t),bo()),r=e.memoizedState,i=n.memoizedState,r.parent!==a?(r={parent:a,cache:a},n.memoizedState=r,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=r),ha(n,Me,a)):(a=i.cache,ha(n,Me,a),a!==r.cache&&Qc(n,[Me],t,!0))),Le(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:F&&Js(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:qr(e,n),Le(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(T(156,n.tag))}function _t(e){e.flags|=4}function gc(e,n,t,a,r){var i;if((i=(e.mode&32)!==0)&&(i=t===null?Fg(n,a):Fg(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),i){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(gb())e.flags|=8192;else throw ar=Ss,np}else e.flags&=-16777217}function gg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Gb(n))if(gb())e.flags|=8192;else throw ar=Ss,np}function ql(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?dh():536870912,e.lanes|=n,vi|=n)}function ao(e,n){if(!F)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function pe(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function lw(e,n,t){var a=n.pendingProps;switch($d(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return pe(n),null;case 1:return pe(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ut(Me),mi(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Vr(n)?_t(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,cc())),pe(n),null;case 26:var r=n.type,i=n.memoizedState;return e===null?(_t(n),i!==null?(pe(n),gg(n,i)):(pe(n),gc(n,r,null,a,t))):i?i!==e.memoizedState?(_t(n),pe(n),gg(n,i)):(pe(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&_t(n),pe(n),gc(n,r,e,a,t)),null;case 27:if(vs(n),t=ya.current,r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&_t(n);else{if(!a){if(n.stateNode===null)throw Error(T(166));return pe(n),n.subtreeFlags&=-33554433,null}e=Rt.current,Vr(n)?qf(n,e):(e=Ib(r,a,t),n.stateNode=e,_t(n))}return pe(n),n.subtreeFlags&=-33554433,null;case 5:if(vs(n),r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&_t(n);else{if(!a){if(n.stateNode===null)throw Error(T(166));return pe(n),n.subtreeFlags&=-33554433,null}if(i=Rt.current,Vr(n))qf(n,i);else{var o=_o(ya.current);switch(i){case 1:i=o.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=o.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=o.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?o.createElement(r,{is:a.is}):o.createElement(r)}}i[Xe]=n,i[An]=a;e:for(o=n.child;o!==null;){if(o.tag===5||o.tag===6)i.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break e;for(;o.sibling===null;){if(o.return===null||o.return===n)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}n.stateNode=i;e:switch(We(i,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&_t(n)}}return pe(n),n.subtreeFlags&=-33554433,gc(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&_t(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(T(166));if(e=ya.current,Vr(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,r=Fe,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Xe]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||Rb(e.nodeValue,t)),e||Ma(n,!0)}else e=_o(e).createTextNode(a),e[Xe]=n,n.stateNode=e}return pe(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=Vr(n),t!==null){if(e===null){if(!a)throw Error(T(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(557));e[Xe]=n}else ir(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;pe(n),e=!1}else t=cc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(On(n),n):(On(n),null);if((n.flags&128)!==0)throw Error(T(558))}return pe(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Vr(n),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(T(318));if(r=n.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(T(317));r[Xe]=n}else ir(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;pe(n),r=!1}else r=cc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return n.flags&256?(On(n),n):(On(n),null)}return On(n),(n.flags&128)!==0?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==r&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),ql(n,n.updateQueue),pe(n),null);case 4:return mi(),e===null&&Ap(n.stateNode.containerInfo),n.flags|=67108864,pe(n),null;case 10:return Ut(n.type),pe(n),null;case 19:if(rp(n),a=n.memoizedState,a===null)return pe(n),null;if(r=(n.flags&128)!==0,i=a.rendering,i===null)if(r)ao(a,!1);else{if(Te!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(i=Rs(e),i!==null){for(n.flags|=128,ao(a,!1),e=i.updateQueue,n.updateQueue=e,ql(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)qh(t,e),t=t.sibling;return Bo(n,$e.current&1|2),F&&Ht(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&_n()>_s&&(n.flags|=128,r=!0,ao(a,!1),n.lanes=4194304)}else{if(!r)if(e=Rs(i),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,ql(n,e),ao(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!F)return pe(n),null}else 2*_n()-a.renderingStartTime>_s&&t!==536870912&&(n.flags|=128,r=!0,ao(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(e=a.last,e!==null?e.sibling=i:n.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=_n(),e.sibling=null,i=$e.current,i=r?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||F?Bo(n,i):(t=i,fe(en,n),fe($e,t),on===null&&(on=n)),F&&Ht(n,a.treeForkCount),e}return pe(n),null;case 22:case 23:return On(n),ap(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?(t&536870912)!==0&&(n.flags&128)===0&&(pe(n),n.subtreeFlags&6&&(n.flags|=8192)):pe(n),t=n.updateQueue,t!==null&&ql(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&Je(tr),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),Ut(Me),pe(n),null;case 25:return null;case 30:return n.flags|=33554432,pe(n),null}throw Error(T(156,n.tag))}function sw(e,n){switch($d(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ut(Me),mi(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return vs(n),null;case 31:if(n.memoizedState!==null){if(On(n),n.alternate===null)throw Error(T(340));ir()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(On(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(T(340));ir()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return rp(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return mi(),null;case 10:return Ut(n.type),null;case 22:case 23:return On(n),ap(),e!==null&&Je(tr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ut(Me),null;case 25:return null;default:return null}}function Uv(e,n){switch($d(n),n.tag){case 3:Ut(Me),mi();break;case 26:case 27:case 5:vs(n);break;case 4:mi();break;case 31:n.memoizedState!==null&&On(n);break;case 13:On(n);break;case 19:rp(n);break;case 10:Ut(n.type);break;case 22:case 23:On(n),ap(),e!==null&&Je(tr);break;case 24:Ut(Me)}}function Ko(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var r=a.next;t=r;do{if((t.tag&e)===e){a=void 0;var i=t.create,o=t.inst;a=i(),o.destroy=a}t=t.next}while(t!==r)}}catch(l){ae(n,n.return,l)}}function Ba(e,n,t){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var i=r.next;a=i;do{if((a.tag&e)===e){var o=a.inst,l=o.destroy;if(l!==void 0){o.destroy=void 0,r=n;var s=t,u=l;try{u()}catch(d){ae(r,s,d)}}}a=a.next}while(a!==i)}}catch(d){ae(n,n.return,d)}}function qv(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{$h(n,t)}catch(a){ae(e,e.return,a)}}}function Gv(e,n,t){t.props=dr(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){ae(e,n,a)}}function wt(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,i=Gt(e.memoizedProps,r);(r.ref===null||r.ref.name!==i)&&(r.ref=Bb(i)),a=r.ref;break;case 7:if(e.stateNode===null){var o=new qn(e);Rn(e.child,!1,Kw,o,void 0,void 0),e.stateNode=o}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(l){ae(e,n,l)}}function Qe(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(r){ae(e,n,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){ae(e,n,r)}else t.current=null}function Ds(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)_b(e.stateNode,n[t])}function hg(e){for(var n=e.return;n!==null&&(wp(n)&&_b(e.stateNode,n.stateNode),!yp(n));)n=n.return}function No(e){for(var n=e.return;n!==null&&(wp(n)&&Jw(e.stateNode,n.stateNode),!yp(n));)n=n.return}function yp(e){return e.tag===5||e.tag===3||e.tag===27}function wp(e){return e&&e.tag===7&&e.stateNode!==null}function cd(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(r){ae(e,e.return,r)}}function hc(e,n,t){try{var a=e.stateNode;Dw(a,e.type,t,n),a[An]=n}catch(r){ae(e,e.return,r)}}function Fv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ja(e.type)||e.tag===4}function vc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Fv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ja(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function dd(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(r),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Ct)),Ds(e,a),X=!0;else if(r!==4&&(r===27&&(Ds(e,a),a=null,ja(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(dd(e,n,t,a),e=e.sibling;e!==null;)dd(e,n,t,a),e=e.sibling}function Bs(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?t.insertBefore(r,n):t.appendChild(r),Ds(e,a),X=!0;else if(r!==4&&(r===27&&(Ds(e,a),a=null,ja(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(Bs(e,n,t,a),e=e.sibling;e!==null;)Bs(e,n,t,a),e=e.sibling}function Yv(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,r=n.attributes;r.length;)n.removeAttributeNode(r[0]);We(n,a,t),n[Xe]=e,n[An]=t}catch(i){ae(e,e.return,i)}}var Os=!1,Ln=null;function vg(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Os=!0)}var Nt=null;function bg(){var e=Nt;return Nt=null,e}var Cn=0;function Ei(e,n,t,a,r){return Cn=0,Pv(e.child,n,t,a,r)}function Pv(e,n,t,a,r){for(var i=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(a!==null){var l=Md(o);a.push(l),l.view&&(i=!0)}else i||Md(o).view&&(i=!0);Os=!0,zb(o,Cn===0?n:n+"_"+Cn,t),Cn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||Pv(e.child,n,t,a,r)&&(i=!0));e=e.sibling}return i}function Et(e,n){for(;e!==null;)e.tag===5?Mb(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Et(e.child,n)),e=e.sibling}function os(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(os(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(T(544));var t=n.name;n=Xt(n.default,n.share),n!=="none"&&(Ei(e,t,n,null,!1)||Et(e.child,!1))}e=e.sibling}}function pd(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,r=Gt(a,t),i=Xt(a.default,t.paired?a.share:a.enter);i!=="none"?Ei(e,r,i,null,!1)?(os(e),t.paired||n||bi(e,a.onEnter)):Et(e.child,!1):os(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)pd(e,n),e=e.sibling;else os(e)}function md(e){if(Ln!==null&&Ln.size!==0){var n=Ln;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var r=n.get(a);if(r!==void 0){var i=Xt(t.default,t.share);if(i!=="none"&&(Ei(e,a,i,null,!1)?(i=e.stateNode,r.paired=i,i.paired=r,bi(e,t.onShare)):Et(e.child,!1)),n.delete(a),n.size===0)break}}}md(e)}e=e.sibling}}}function fd(e){if(e.tag===30){var n=e.memoizedProps,t=Gt(n,e.stateNode),a=Ln!==null?Ln.get(t):void 0,r=Xt(n.default,a!==void 0?n.share:n.exit);r!=="none"&&(Ei(e,t,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,Ln.delete(t),bi(e,n.onShare)):bi(e,n.onExit):Et(e.child,!1)),Ln!==null&&md(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)fd(e),e=e.sibling;else Ln!==null&&md(e)}function Zv(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=Gt(n,e.stateNode);n=Xt(n.default,n.update),e.flags&=-5,n!=="none"&&Ei(e,t,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Zv(e);e=e.sibling}}function gd(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Et(e.child,!1))}gd(e)}e=e.sibling}}function ls(e){if(e.tag===30)e.stateNode.paired=null,Et(e.child,!1),gd(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ls(e),e=e.sibling;else gd(e)}function Qv(e){for(e=e.child;e!==null;)e.tag===30?Et(e.child,!1):(e.subtreeFlags&33554432)!==0&&Qv(e),e=e.sibling}function Np(e,n,t,a,r,i,o){for(var l=!1;n!==null;){if(n.tag===5){var s=n.stateNode;if(i!==null&&Cn<i.length){var u=i[Cn],d=Md(s);(u.view||d.view)&&(l=!0);var v;if(v=(e.flags&4)===0)if(d.clip)v=!0;else{v=u.rect;var p=d.rect;v=v.y!==p.y||v.x!==p.x||v.height!==p.height||v.width!==p.width}v&&(e.flags|=4),d.abs?d=!u.abs:(u=u.rect,d=d.rect,d=u.height!==d.height||u.width!==d.width),d&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&zb(s,Cn===0?t:t+"_"+Cn,r),l&&(e.flags&4)!==0||(Nt===null&&(Nt=[]),Nt.push(s,Cn===0?a:a+"_"+Cn,n.memoizedProps)),Cn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&o?e.flags|=n.flags&32:Np(e,n.child,t,a,r,i,o)&&(l=!0));n=n.sibling}return l}function Xv(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,r=Gt(t,a),i=Xt(t.default,t.update);if(n){a=a.clones;var o=a===null?null:a.map(Hw)}else o=e.memoizedState,e.memoizedState=null;a=e;var l=e.child;Cn=0,r=Np(a,l,r,r,i,o,!1),(e.flags&4)!==0&&r&&(n||bi(e,t.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Xv(e,n);e=e.sibling}}var Ue=!1,$=!1,bt=!1,bc=!1,xg=typeof WeakSet=="function"?WeakSet:Set,qe=null,xt=!1,po=!1,Ls=!1,hd=!1;function uw(e,n,t){if(e=e.containerInfo,Ad=Ci,e=Oh(e),Qd(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{a.nodeType,o.nodeType}catch{a=null;break e}var l=0,s=-1,u=-1,d=0,v=0,p=e,f=null;n:for(;;){for(var x;p!==a||i!==0&&p.nodeType!==3||(s=l+i),p!==o||r!==0&&p.nodeType!==3||(u=l+r),p.nodeType===3&&(l+=p.nodeValue.length),(x=p.firstChild)!==null;)f=p,p=x;for(;;){if(p===e)break n;if(f===a&&++d===i&&(s=l),f===o&&++v===r&&(u=l),(x=p.nextSibling)!==null)break;p=f,f=p.parentNode}p=x}a=s===-1||u===-1?null:{start:s,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(Ed={focusedElem:e,selectionRange:a},Ci=!1,t=(t&335544064)===t,qe=n,n=t?9270:1024;qe!==null;){if(e=qe,t&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)t&&fd(a[i]);if(e.alternate===null&&(e.flags&2)!==0)t&&vg(e),Gl(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&fd(a),Gl(t);continue}else if(a!==null&&a.memoizedState!==null){t&&vg(e),Gl(t);continue}}a=e.child,(e.subtreeFlags&n)!==0&&a!==null?(a.return=e,qe=a):(t&&Zv(e),Gl(t))}}Ln=null}function Gl(e){for(;qe!==null;){var n=qe,t=e,a=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&a!==null){t=void 0,r=a.memoizedProps,a=a.memoizedState;var i=n.stateNode;try{var o=dr(n.type,r);t=i.getSnapshotBeforeUpdate(o,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(l){ae(n,n.return,l)}}break;case 3:if((r&1024)!==0){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)Dd(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Dd(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=Gt(a.memoizedProps,a.stateNode),r=n.memoizedProps,r=Xt(r.default,r.update),r!=="none"&&Ei(a,t,r,a.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(T(163))}if(a=n.sibling,a!==null){a.return=n.return,qe=a;break}qe=n.return}}function Kv(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:yt(e,t),a&4&&Ko(5,t);break;case 1:if(yt(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(o){ae(t,t.return,o)}else{var r=dr(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(r,n,e.__reactInternalSnapshotBeforeUpdate)}catch(o){ae(t,t.return,o)}}a&64&&qv(t),a&512&&wt(t,t.return);break;case 3:if(yt(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{$h(e,n)}catch(o){ae(t,t.return,o)}}break;case 27:n===null&&a&4&&Yv(t);case 26:case 5:yt(e,t),n===null&&a&4&&cd(t),a&512&&wt(t,t.return);break;case 12:yt(e,t);break;case 31:yt(e,t),a&4&&eb(e,t);break;case 13:yt(e,t),a&4&&nb(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=ww.bind(null,t),eN(e,t))));break;case 22:if(a=t.memoizedState!==null||Ue,!a){var i=n!==null&&n.memoizedState!==null||$;n=Ue,r=$,Ue=a,($=i)&&!r?(a=2,(t.subtreeFlags&8772)!==0&&(a|=1),ot(e,t,a)):yt(e,t),Ue=n,$=r}break;case 30:yt(e,t),a&512&&wt(t,t.return);break;case 7:a&512&&wt(t,t.return);default:yt(e,t)}}function vd(e,n){for(e=e.child;e!==null;)Jv(e,n),e=e.sibling}function Jv(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,i=e.memoizedProps.style,o=i!=null&&i.hasOwnProperty("display")?i.display:null;r.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(s){ae(e,e.return,s)}bd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,X=!0}catch(s){ae(e,e.return,s)}break;case 18:try{var l=e.stateNode;n?Lg(l,!0):Lg(e.stateNode,!1)}catch(s){ae(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&vd(e,n);break;default:vd(e,n)}}function bd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:Jv(t,a);break e;case 22:t.memoizedState===null&&bd(t,a);break e;default:bd(t,a)}}e=e.sibling}}function $v(e){var n=e.alternate;n!==null&&(e.alternate=null,$v(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Ys(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var be=null,Nn=!1;function it(e,n,t){for(t=t.child;t!==null;)Wv(e,n,t),t=t.sibling}function Wv(e,n,t){if(Hn&&typeof Hn.onCommitFiberUnmount=="function")try{Hn.onCommitFiberUnmount(Go,t)}catch{}switch(t.tag){case 26:$||Qe(t,n),it(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!$&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:$||Qe(t,n),No(t);var a=be,r=Nn;ja(t.type)&&(be=t.stateNode,Nn=!1),it(e,n,t),Vb(t.stateNode,t.type,t.memoizedProps),be=a,Nn=r;break;case 5:$||Qe(t,n),No(t);case 6:if(t.tag===6&&No(t),a=be,r=Nn,be=null,it(e,n,t),be=a,Nn=r,be!==null)if(Nn)try{(be.nodeType===9?be.body:be.nodeName==="HTML"?be.ownerDocument.body:be).removeChild(t.stateNode),X=!0}catch(i){ae(t,n,i)}else try{be.removeChild(t.stateNode),X=!0}catch(i){ae(t,n,i)}break;case 18:be!==null&&(Nn?(e=be,Og(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Si(e)):Og(be,t.stateNode));break;case 4:a=be,r=Nn,be=t.stateNode.containerInfo,Nn=!0,it(e,n,t),be=a,Nn=r;break;case 0:case 11:case 14:case 15:Ba(2,t,n),$||Ba(4,t,n),it(e,n,t);break;case 1:$||(Qe(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&Gv(t,n,a)),it(e,n,t);break;case 21:it(e,n,t);break;case 22:$=(a=$)||t.memoizedState!==null,it(e,n,t),$=a;break;case 30:Qe(t,n),it(e,n,t);break;case 7:$||Qe(t,n),it(e,n,t);break;default:it(e,n,t)}}function eb(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Si(e)}catch(t){ae(n,n.return,t)}}}function nb(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Si(e)}catch(t){ae(n,n.return,t)}}function cw(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new xg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new xg),n;default:throw Error(T(435,e.tag))}}function Fl(e,n){var t=cw(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var r=Nw.bind(null,e,a);a.then(r,r)}})}function mn(e,n,t){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var i=a[r],o=e,l=n,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(ja(s.type)){be=s.stateNode,Nn=!1;break e}break;case 5:be=s.stateNode,Nn=!1;break e;case 3:case 4:be=s.stateNode.containerInfo,Nn=!0;break e}s=s.return}if(be===null)throw Error(T(160));Wv(o,l,i),be=null,Nn=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)tb(n,e,t),n=n.sibling}var lt=null;function tb(e,n,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var o=a[i];o.ref.impl=o.nextImpl}mn(n,e,t),fn(e),r&4&&(Ba(3,e,e.return),Ko(3,e),Ba(5,e,e.return));break;case 1:mn(n,e,t),fn(e),r&512&&($||a===null||Qe(a,a.return)),r&64&&Ue&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(i=lt,mn(n,e,t),fn(e),r&512&&($||a===null||Qe(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(Ue)e.stateNode=Eb(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,r=i.ownerDocument||i;n:switch(n){case"title":a=r.getElementsByTagName("title")[0],(!a||a[Po]||a[Xe]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(n),r.head.insertBefore(a,r.querySelector("head > title"))),We(a,n,t),a[Xe]=e,Ge(a),n=a;break e;case"link":if(i=Gg("link","href",r).get(n+(t.href||""))){for(o=0;o<i.length;o++)if(a=i[o],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(o,1);break n}}a=r.createElement(n),We(a,n,t),r.head.appendChild(a);break;case"meta":if(i=Gg("meta","content",r).get(n+(t.content||""))){for(o=0;o<i.length;o++)if(a=i[o],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(o,1);break n}}a=r.createElement(n),We(a,n,t),r.head.appendChild(a);break;default:throw Error(T(468,n))}a[Xe]=e,Ge(a),n=a}e.stateNode=n}else Ue||Ld(i,e.type,e.stateNode);else e.stateNode=qg(i,t,e.memoizedProps);else r!==t?(r===null?(n=a.stateNode,n===null||$||n.parentNode.removeChild(n)):r.count--,t===null?Ue||Ld(i,e.type,e.stateNode):qg(i,t,e.memoizedProps)):t===null&&e.stateNode!==null&&hc(e,e.memoizedProps,a.memoizedProps);break;case 27:mn(n,e,t),fn(e),r&512&&($||a===null||Qe(a,a.return)),a!==null&&r&4&&hc(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=bt,bt=!1,mn(n,e,t),bt=i,fn(e),r&512&&($||a===null||Qe(a,a.return)),e.flags&32){n=e.stateNode;try{gi(n,""),X=!0}catch(d){ae(e,e.return,d)}}r&4&&e.stateNode!=null&&(n=e.memoizedProps,hc(e,n,a!==null?a.memoizedProps:n)),r&1024&&(bc=!0);break;case 6:if(mn(n,e,t),fn(e),r&4){if(e.stateNode===null)throw Error(T(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,X=!0}catch(d){ae(e,e.return,d)}}break;case 3:if(X=!1,ds=null,i=lt,lt=Ho(n.containerInfo),mn(n,e,t),lt=i,fn(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{Si(n.containerInfo)}catch(d){ae(e,e.return,d)}bc&&(bc=!1,ab(e)),X=!1;break;case 4:r=bt,bt=Ue,a=Sf(),i=lt,lt=Ho(e.stateNode.containerInfo),mn(n,e,t),fn(e),lt=i,X&&po&&(Ls=!0),X=a,bt=r;break;case 12:mn(n,e,t),fn(e);break;case 31:mn(n,e,t),fn(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Fl(e,n)));break;case 13:mn(n,e,t),fn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ru=_n()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Fl(e,n)));break;case 22:i=e.memoizedState!==null,o=a!==null&&a.memoizedState!==null;var l=Ue,s=$,u=bt;Ue=l||i,bt=u||i,$=s||o,mn(n,e,t),$=s,bt=u,Ue=l,fn(e),r&8192&&(n=e.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||a===null||o||Ue||$||(n=o||$,t=Ue,a=$,Ue=i||Ue,$=n,ca(e,2),Ue=t,$=a),!i&&bt||vd(e,i)),r&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,Fl(e,t))));break;case 19:mn(n,e,t),fn(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Fl(e,n)));break;case 30:r&512&&($||a===null||Qe(a,a.return)),r=Sf(),i=po,o=(t&335544064)===t,l=e.memoizedProps,po=o&&Xt(l.default,l.update)!=="none",mn(n,e,t),fn(e),o&&a!==null&&X&&(e.flags|=4),po=i,X=r;break;case 21:break;case 7:r&512&&($||a===null||Qe(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:mn(n,e,t),fn(e)}}function fn(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(Fv(a)){t=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(wp(r)){var i=r.stateNode;a===null?a=[i]:a.push(i)}if(yp(r))break;r=r.return}var o=a;if(t==null)throw Error(T(160));switch(t.tag){case 27:var l=t.stateNode,s=vc(e);Bs(e,s,l,o);break;case 5:var u=t.stateNode;t.flags&32&&(gi(u,""),t.flags&=-33);var d=vc(e);Bs(e,d,u,o);break;case 3:case 4:var v=t.stateNode.containerInfo,p=vc(e);dd(e,p,v,o);break;default:throw Error(T(161))}}catch(f){ae(e,e.return,f)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function ab(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;ab(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ci=!0,n.reset(),Ci=!1),e=e.sibling}}function Ur(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)rb(n,e),n=n.sibling;else Xv(n,!1)}function rb(e,n){var t=e.alternate;if(t===null)pd(e,!1);else switch(e.tag){case 3:if(hd=xt=!1,bg(),Ur(n,e),!xt&&!Ls){if(e=Nt,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var r=e[a+1];Mb(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),hd=!0}Nt=null;break;case 5:Ur(n,e);break;case 4:a=xt,xt=!1,Ur(n,e),xt&&(Ls=!0),xt=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?pd(e,!1):Ur(n,e));break;case 30:a=xt,r=bg(),xt=!1,Ur(n,e),xt&&(e.flags|=4);var i=e.memoizedProps,o=e.stateNode;n=Gt(i,o),o=Gt(t.memoizedProps,o);var l=Xt(i.default,i.update);l==="none"?n=!1:(i=t.memoizedState,t.memoizedState=null,t=e.child,Cn=0,n=Np(e,t,n,o,l,i,!0),Cn!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(bi(e,e.memoizedProps.onUpdate),Nt=r):r!==null&&(r.push.apply(r,Nt),Nt=r),xt=(e.flags&32)!==0?!0:a;break;default:Ur(n,e)}}function yt(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Kv(e,n.alternate,n),n=n.sibling}function ca(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:Ba(4,t,t.return),ca(t,a);break;case 1:Qe(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&Gv(t,t.return,r),ca(t,a);break;case 27:(a&2)!==0&&Vb(t.stateNode,t.type,t.memoizedProps);case 5:Qe(t,t.return),t.tag!==5&&t.tag!==27||No(t),ca(t,a);break;case 6:No(t);break;case 26:Qe(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||$||r.parentNode.removeChild(r),ca(t,a);break;case 22:t.memoizedState===null&&ca(t,a);break;case 30:Qe(t,t.return),ca(t,a);break;case 7:Qe(t,t.return);default:ca(t,a)}e=e.sibling}}function ot(e,n,t){for(t=(n.subtreeFlags&8772)!==0?t:t&-2,n=n.child;n!==null;){var a=n.alternate,r=e,i=n,o=i.flags,l=(t&1)!==0;switch(i.tag){case 0:case 11:case 15:ot(r,i,t),Ko(4,i);break;case 1:if(ot(r,i,t),a=i,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(d){ae(a,a.return,d)}if(a=i,r=a.updateQueue,r!==null){var s=a.stateNode;try{var u=r.shared.hiddenCallbacks;if(u!==null)for(r.shared.hiddenCallbacks=null,r=0;r<u.length;r++)Jh(u[r],s)}catch(d){ae(a,a.return,d)}}l&&o&64&&qv(i),wt(i,i.return);break;case 27:(t&2)!==0&&Yv(i);case 5:i.tag!==5&&i.tag!==27||hg(i),ot(r,i,t),l&&a===null&&o&4&&cd(i),wt(i,i.return);break;case 6:hg(i);break;case 26:s=i.stateNode,i.memoizedState!==null||s===null||Ue||Ld(Ho(s.ownerDocument),i.type,s),ot(r,i,t),l&&a===null&&o&4&&cd(i),wt(i,i.return);break;case 12:ot(r,i,t);break;case 31:ot(r,i,t),l&&o&4&&eb(r,i);break;case 13:ot(r,i,t),l&&o&4&&nb(r,i);break;case 22:i.memoizedState===null&&ot(r,i,t),wt(i,i.return);break;case 30:ot(r,i,t),wt(i,i.return);break;case 7:wt(i,i.return);default:ot(r,i,t)}n=n.sibling}}function Tp(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&Qo(t))}function Cp(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Qo(e))}function Pn(e,n,t,a){var r=(t&335544064)===t;if(n.subtreeFlags&(r?10262:10256))for(n=n.child;n!==null;)ib(e,n,t,a),n=n.sibling;else r&&Qv(n)}function ib(e,n,t,a){var r=(t&335544064)===t;r&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&ls(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:Pn(e,n,t,a),i&2048&&Ko(9,n);break;case 1:Pn(e,n,t,a);break;case 3:Pn(e,n,t,a),r&&hd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&Qo(i)));break;case 12:if(i&2048){Pn(e,n,t,a),i=n.stateNode;try{var o=n.memoizedProps,l=o.id,s=o.onPostCommit;typeof s=="function"&&s(l,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(u){ae(n,n.return,u)}}else Pn(e,n,t,a);break;case 31:Pn(e,n,t,a);break;case 13:Pn(e,n,t,a);break;case 23:break;case 22:o=n.stateNode,l=n.alternate,n.memoizedState!==null?(r&&l!==null&&l.memoizedState===null&&ls(l),o._visibility&2?Pn(e,n,t,a):To(e,n)):(r&&l!==null&&l.memoizedState!==null&&ls(n),o._visibility&2?Pn(e,n,t,a):(o._visibility|=2,Gr(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),i&2048&&Tp(l,n);break;case 24:Pn(e,n,t,a),i&2048&&Cp(n.alternate,n);break;case 30:r&&(i=n.alternate,i!==null&&(Et(i.child,!0),Et(n.child,!0))),Pn(e,n,t,a);break;default:Pn(e,n,t,a)}}function Gr(e,n,t,a,r){for(r=r&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=e,o=n,l=t,s=a,u=o.flags;switch(o.tag){case 0:case 11:case 15:Gr(i,o,l,s,r),Ko(8,o);break;case 23:break;case 22:var d=o.stateNode;o.memoizedState!==null?d._visibility&2?Gr(i,o,l,s,r):To(i,o):(d._visibility|=2,Gr(i,o,l,s,r)),r&&u&2048&&Tp(o.alternate,o);break;case 24:Gr(i,o,l,s,r),r&&u&2048&&Cp(o.alternate,o);break;default:Gr(i,o,l,s,r)}n=n.sibling}}function To(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,r=a.flags;switch(a.tag){case 22:To(t,a),r&2048&&Tp(a.alternate,a);break;case 24:To(t,a),r&2048&&Cp(a.alternate,a);break;default:To(t,a)}n=n.sibling}}var Ja=8192;function Qa(e,n,t){if(e.subtreeFlags&Ja)for(e=e.child;e!==null;)ob(e,n,t),e=e.sibling}function ob(e,n,t){switch(e.tag){case 26:Qa(e,n,t),e.flags&Ja&&(e.memoizedState!==null?fN(t,lt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Yg(t,e)));break;case 5:Qa(e,n,t),e.flags&Ja&&(e=e.stateNode,(n&335544128)===n&&Yg(t,e));break;case 3:case 4:var a=lt;lt=Ho(e.stateNode.containerInfo),Qa(e,n,t),lt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Ja,Ja=16777216,Qa(e,n,t),Ja=a):Qa(e,n,t));break;case 30:if((e.flags&Ja)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,Ln===null&&(Ln=new Map),Ln.set(a,r)}Qa(e,n,t);break;default:Qa(e,n,t)}}function lb(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function ro(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];qe=a,ub(a,e)}lb(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)sb(e),e=e.sibling}function sb(e){switch(e.tag){case 0:case 11:case 15:ro(e),e.flags&2048&&Ba(9,e,e.return);break;case 3:ro(e);break;case 12:ro(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,ss(e)):ro(e);break;default:ro(e)}}function ss(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];qe=a,ub(a,e)}lb(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ba(8,n,n.return),ss(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,ss(n));break;default:ss(n)}e=e.sibling}}function ub(e,n){for(;qe!==null;){var t=qe;switch(t.tag){case 0:case 11:case 15:Ba(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Qo(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,qe=a;else e:for(t=e;qe!==null;){a=qe;var r=a.sibling,i=a.return;if($v(a),a===t){qe=null;break e}if(r!==null){r.return=i,qe=r;break e}qe=i}}}var dw={getCacheForType:function(e){var n=Ke(Me),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return Ke(Me).controller.signal}},pw=typeof WeakMap=="function"?WeakMap:Map,K=0,ue=null,P=null,Z=0,ne=0,Dn=null,va=!1,zi=!1,Sp=!1,Zt=0,Te=0,Oa=0,rr=0,js=0,jn=0,vi=0,Co=null,Tn=null,xd=!1,ru=0,cb=0,_s=1/0,Hs=null,ka=null,we=0,ut=null,pr=null,At=0,yd=0,wd=null,db=null,ci=null,di=null,pi=null,So=0,us=null;function Vn(){return(K&2)!==0&&Z!==0?Z&-Z:_.T!==null?Rp():gh()}function pb(){if(jn===0)if((Z&536870912)===0||F){var e=Ml;Ml<<=1,(Ml&3932160)===0&&(Ml=262144),jn=e}else jn=536870912;return e=en.current,e!==null&&(e.flags|=32),jn}function bi(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=Bb(Gt(e.memoizedProps,t))),di===null&&(di=[]),di.push(n.bind(null,a))}}function kn(e,n,t){(e===ue&&(ne===2||ne===9)||e.cancelPendingCommit!==null)&&(xi(e,0),ba(e,Z,jn,!1)),Yo(e,t),((K&2)===0||e!==ue)&&(e===ue&&((K&2)===0&&(rr|=t),Te===4&&ba(e,Z,jn,!1)),Mt(e))}function mb(e,n,t){if((K&6)!==0)throw Error(T(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||Fo(e,n),r=a?gw(e,n):xc(e,n,!0),i=a;do{if(r===0){zi&&!a&&ba(e,n,0,!1);break}else{if(t=e.current.alternate,i&&!mw(t)){r=xc(e,n,!1),i=!1;continue}if(r===2){if(i=n,e.errorRecoveryDisabledLanes&i)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){n=o;e:{var l=e;r=Co;var s=l.current.memoizedState.isDehydrated;if(s&&(xi(l,o).flags|=256),o=xc(l,o,!1),o!==2&&o!==6){if(Sp&&!s){l.errorRecoveryDisabledLanes|=i,rr|=i,r=4;break e}i=Tn,Tn=r,i!==null&&(Tn===null?Tn=i:Tn.push.apply(Tn,i))}r=o}if(i=!1,r!==2)continue}}if(r===1){xi(e,0),ba(e,n,0,!0);break}e:{switch(a=e,i=r,i){case 0:case 1:throw Error(T(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ba(a,n,jn,!va);break e;case 2:Tn=null;break;case 3:case 5:break;default:throw Error(T(329))}if((n&62914560)===n&&(r=ru+300-_n(),10<r)){if(ba(a,n,jn,!va),Fs(a,0,!0)!==0)break e;At=n,a.timeoutHandle=Ep(yg.bind(null,a,t,Tn,Hs,xd,n,jn,rr,vi,va,i,"Throttled",-0,0),r);break e}yg(a,t,Tn,Hs,xd,n,jn,rr,vi,va,i,null,-0,0)}}break}while(!0);Mt(e)}function yg(e,n,t,a,r,i,o,l,s,u,d,v,p,f){e.timeoutHandle=-1;var x=n.subtreeFlags,y=(i&335544064)===i;if(v=null,(y||x&8192||(x&16785408)===16785408)&&(v={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ct},Ln=null,ob(n,i,v),y&&(x=v,y=e.containerInfo,y=(y.nodeType===9?y:y.ownerDocument).__reactViewTransition,y!=null&&(x.count++,x.waitingForViewTransition=!0,x=Io.bind(x),y.finished.then(x,x))),x=(i&62914560)===i?ru-_n():(i&4194048)===i?cb-_n():0,x=gN(v,x),x!==null)){At=i,e.cancelPendingCommit=x(Ng.bind(null,e,n,i,t,a,r,o,l,s,u,d,v,null,p,f)),ba(e,i,o,!u);return}Ng(e,n,i,t,a,r,o,l,s,u,d,v)}function mw(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var r=t[a],i=r.getSnapshot;r=r.value;try{if(!Un(i(),r))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ba(e,n,t,a){n=ch(e,n),n&=~js,n&=~rr,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var r=n;0<r;){var i=31-In(r),o=1<<i;a[i]=-1,r&=~o}t!==0&&ph(e,t,n)}function iu(){return(K&6)===0?(Jo(0,!1),!1):!0}function kp(){if(P!==null){if(ne===0)var e=P.return;else e=P,It=vr=null,up(e),li=null,Do=0,e=P;for(;e!==null;)Uv(e.alternate,e),e=e.return;P=null}}function xi(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,Lw(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),At=0,kp(),ue=e,P=t=Vt(e.current,null),Z=n,ne=0,Dn=null,va=!1,zi=Fo(e,n),Sp=!1,vi=jn=js=rr=Oa=Te=0,Tn=Co=null,xd=!1,Zt=ch(e,n),Xs(),t}function fb(e,n){U=null,_.H=zs,n===Ai||n===$s?(n=Zf(),ne=3):n===np?(n=Zf(),ne=4):ne=n===vp?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Dn=n,P===null&&(Te=1,Ms(e,Jn(n,e.current)))}function gb(){var e=en.current;return e===null?!0:(Z&4194048)===Z?on===null:(Z&62914560)===Z||(Z&536870912)!==0?e===on:!1}function hb(){var e=_.H;return _.H=zs,e===null?zs:e}function vb(){var e=_.A;return _.A=dw,e}function Is(){Te=4,va||(Z&4194048)!==Z&&en.current!==null||(zi=!0),(Oa&134217727)===0&&(rr&134217727)===0||ue===null||ba(ue,Z,jn,!1)}function xc(e,n,t){var a=K;K|=2;var r=hb(),i=vb();(ue!==e||Z!==n)&&(Hs=null,xi(e,n)),n=!1;var o=Te;e:do try{if(ne!==0&&P!==null){var l=P,s=Dn;switch(ne){case 8:kp(),o=6;break e;case 3:case 2:case 9:case 6:en.current===null&&(n=!0);var u=ne;if(ne=0,Dn=null,ti(e,l,s,u),t&&zi){o=0;break e}break;default:u=ne,ne=0,Dn=null,ti(e,l,s,u)}}fw(),o=Te;break}catch(d){fb(e,d)}while(!0);return n&&e.shellSuspendCounter++,It=vr=null,K=a,_.H=r,_.A=i,P===null&&(ue=null,Z=0,Xs()),o}function fw(){for(;P!==null;)bb(P)}function gw(e,n){var t=K;K|=2;var a=hb(),r=vb();ue!==e||Z!==n?(Hs=null,_s=_n()+500,xi(e,n)):zi=Fo(e,n);e:do try{if(ne!==0&&P!==null){n=P;var i=Dn;n:switch(ne){case 1:ne=0,Dn=null,ti(e,n,i,1);break;case 2:case 9:if(Pf(i)){ne=0,Dn=null,wg(n);break}n=function(){ne!==2&&ne!==9||ue!==e||(ne=7),Mt(e)},i.then(n,n);break e;case 3:ne=7;break e;case 4:ne=5;break e;case 7:Pf(i)?(ne=0,Dn=null,wg(n)):(ne=0,Dn=null,ti(e,n,i,7));break;case 5:var o=null;switch(P.tag){case 26:o=P.memoizedState;case 5:case 27:var l=P;if(o?Gb(o):l.stateNode.complete){ne=0,Dn=null;var s=l.sibling;if(s!==null)P=s;else{var u=l.return;u!==null?(P=u,ou(u)):P=null}break n}}ne=0,Dn=null,ti(e,n,i,5);break;case 6:ne=0,Dn=null,ti(e,n,i,6);break;case 8:kp(),Te=6;break e;default:throw Error(T(462))}}hw();break}catch(d){fb(e,d)}while(!0);return It=vr=null,_.H=a,_.A=r,K=t,P!==null?0:(ue=null,Z=0,Xs(),Te)}function hw(){for(;P!==null&&!B0();)bb(P)}function bb(e){var n=Vv(e.alternate,e,Zt);e.memoizedProps=e.pendingProps,n===null?ou(e):P=n}function wg(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=ug(t,n,n.pendingProps,n.type,void 0,Z);break;case 11:n=ug(t,n,n.pendingProps,n.type.render,n.ref,Z);break;case 5:up(n);var a=n;a===Fe&&(F?(Ts(a),a.tag===5&&a.stateNode!=null&&(me=a.stateNode)):(Ts(a),F=!0));default:Uv(t,n),n=P=qh(n,Zt),n=Vv(t,n,Zt)}e.memoizedProps=e.pendingProps,n===null?ou(e):P=n}function ti(e,n,t,a){It=vr=null,up(n),li=null,Do=0;var r=n.return;try{if(aw(e,r,n,t,Z)){Te=1,Ms(e,Jn(t,e.current)),P=null;return}}catch(i){if(r!==null)throw P=r,i;Te=1,Ms(e,Jn(t,e.current)),P=null;return}n.flags&32768?(F||a===1?e=!0:zi||(Z&536870912)!==0?e=!1:(va=e=!0,(a===2||a===9||a===3||a===6)&&(a=en.current,a!==null&&a.tag===13&&(a.flags|=16384))),xb(n,e)):ou(n)}function ou(e){var n=e;do{if((n.flags&32768)!==0){xb(n,va);return}e=n.return;var t=lw(n.alternate,n,Zt);if(t!==null){P=t;return}if(n=n.sibling,n!==null){P=n;return}P=n=e}while(n!==null);Te===0&&(Te=5)}function xb(e,n){do{var t=sw(e.alternate,e);if(t!==null){t.flags&=32767,P=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){P=e;return}P=e=t}while(e!==null);Te=6,P=null}function Ng(e,n,t,a,r,i,o,l,s,u,d,v){e.cancelPendingCommit=null;do lu();while(we!==0);if((K&6)!==0)throw Error(T(327));if(n!==null){if(n===e.current)throw Error(T(177));e===ue&&(P=ue=null,Z=0),pr=n,ut=e,At=t,wd=r,db=a,vw(e,n,t,o,l,s,v)}}function vw(e,n,t,a,r,i,o){var l=n.lanes|n.childLanes;if(yd=l,l|=Xd,G0(e,t,l,a,r,i),di=null,(t&335544064)===t?(pi=Y1(e),a=10262):(pi=null,a=10256),(n.subtreeFlags&a)!==0||(n.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,Tw(bs,function(){return Sd(),null})):(e.callbackNode=null,e.callbackPriority=0),Os=!1,a=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||a){a=_.T,_.T=null,r=J.p,J.p=2,i=K,K|=4;try{uw(e,n,t)}finally{K=i,J.p=r,_.T=a}}we=1,Os?ci=Uw(o,e.containerInfo,pi,Nd,Td,xw,Cd,Sd,bw,null,null):(Nd(),Td(),Cd())}function bw(e){if(we!==0){var n=ut.onRecoverableError;n(e,{componentStack:null})}}function xw(){we===3&&(we=0,rb(pr,ut),we=4)}function Nd(){if(we===1){we=0;var e=ut,n=pr,t=At,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=_.T,_.T=null;var r=J.p;J.p=2;var i=K;K|=4;try{po=Ls=!1,tb(n,e,t),t=Ed;var o=Oh(e.containerInfo),l=t.focusedElem,s=t.selectionRange;if(o!==l&&l&&l.ownerDocument&&Bh(l.ownerDocument.documentElement,l)){if(s!==null&&Qd(l)){var u=s.start,d=s.end;if(d===void 0&&(d=u),"selectionStart"in l)l.selectionStart=u,l.selectionEnd=Math.min(d,l.value.length);else{var v=l.ownerDocument||document,p=v&&v.defaultView||window;if(p.getSelection){var f=p.getSelection(),x=l.textContent.length,y=Math.min(s.start,x),A=s.end===void 0?y:Math.min(s.end,x);!f.extend&&y>A&&(o=A,A=y,y=o);var h=Hf(l,y),m=Hf(l,A);if(h&&m&&(f.rangeCount!==1||f.anchorNode!==h.node||f.anchorOffset!==h.offset||f.focusNode!==m.node||f.focusOffset!==m.offset)){var b=v.createRange();b.setStart(h.node,h.offset),f.removeAllRanges(),y>A?(f.addRange(b),f.extend(m.node,m.offset)):(b.setEnd(m.node,m.offset),f.addRange(b))}}}}for(v=[],f=l;f=f.parentNode;)f.nodeType===1&&v.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<v.length;l++){var w=v[l];w.element.scrollLeft=w.left,w.element.scrollTop=w.top}}Ci=!!Ad,Ed=Ad=null}finally{K=i,J.p=r,_.T=a}}e.current=n,we=2}}function Td(){if(we===2){we=0;var e=ut,n=pr,t=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||t){t=_.T,_.T=null;var a=J.p;J.p=2;var r=K;K|=4;try{Kv(e,n.alternate,n)}finally{K=r,J.p=a,_.T=t}}we=3}}function Cd(){if(we===4||we===3){we=0;var e=ci;ci=null,O0();var n=ut,t=pr,a=At,r=db,i=(a&335544064)===a?10262:10256;if((t.subtreeFlags&i)!==0||(t.flags&i)!==0?we=5:(we=0,pr=ut=null,yb(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(ka=null),qd(a),t=t.stateNode,Hn&&typeof Hn.onCommitFiberRoot=="function")try{Hn.onCommitFiberRoot(Go,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=_.T,i=J.p,J.p=2,_.T=null;try{for(var o=n.onRecoverableError,l=0;l<r.length;l++){var s=r[l];o(s.value,{componentStack:s.stack})}}finally{_.T=t,J.p=i}}if(r=di,o=pi,pi=null,r!==null&&(di=null,o===null&&(o=[]),e!==null))for(s=0;s<r.length;s++)t=(0,r[s])(o),t!==void 0&&e.finished.finally(t);(At&3)!==0&&lu(),Mt(n),i=n.pendingLanes,(a&261930)!==0&&(i&42)!==0?n===us?So++:(So=0,us=n):(So=0,us=null),Jo(0,!1)}}function yb(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Qo(n)))}function lu(){return ci!==null&&(ci.skipTransition(),ci=null),Nd(),Td(),Cd(),Sd()}function Sd(){if(we!==5)return!1;var e=ut,n=yd;yd=0;var t=qd(At),a=_.T,r=J.p;try{J.p=32>t?32:t,_.T=null,t=wd,wd=null;var i=ut,o=At;if(we=0,pr=ut=null,At=0,(K&6)!==0)throw Error(T(331));var l=K;if(K|=4,sb(i.current),ib(i,i.current,o,t),K=l,Jo(0,!1),Hn&&typeof Hn.onPostCommitFiberRoot=="function")try{Hn.onPostCommitFiberRoot(Go,i)}catch{}return!0}finally{J.p=r,_.T=a,yb(e,n)}}function Tg(e,n,t){n=Jn(t,n),n=rd(e.stateNode,n,2),e=Ta(e,n,2),e!==null&&(Yo(e,2),Mt(e))}function ae(e,n,t){if(e.tag===3)Tg(e,e,t);else for(;n!==null;){if(n.tag===3){Tg(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ka===null||!ka.has(a))){e=Jn(t,e),t=Lv(2),a=Ta(n,t,2),a!==null&&(jv(t,a,n,e),Yo(a,2),Mt(a));break}}n=n.return}}function yc(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new pw;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(Sp=!0,r.add(t),e=yw.bind(null,e,n,t),n.then(e,e))}function yw(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,ue===e&&(Z&t)===t&&((Te===4||Te===3&&(Z&62914560)===Z&&300>_n()-ru)&&(K&2)===0?xi(e,0):js|=t,vi===Z&&(vi=0)),Mt(e)}function wb(e,n){n===0&&(n=dh()),e=hr(e,n),e!==null&&(Yo(e,n),Mt(e))}function ww(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),wb(e,t)}function Nw(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(T(314))}a!==null&&a.delete(n),wb(e,t)}function Tw(e,n){return Vd(e,n)}var yi=null,Fr=null,kd=!1,Vs=!1,wc=!1,xa=0;function Mt(e){e!==Fr&&e.next===null&&(Fr===null?yi=Fr=e:Fr=Fr.next=e),Vs=!0,kd||(kd=!0,Sw())}function Jo(e,n){if(!wc&&Vs){wc=!0;do for(var t=!1,a=yi;a!==null;){if(!n)if(e!==0){var r=a.pendingLanes;if(r===0)var i=0;else{var o=a.suspendedLanes,l=a.pingedLanes;i=(1<<31-In(42|e)+1)-1,i&=r&~(o&~l),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,Cg(a,i))}else i=Z,i=Fs(a,a===ue?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||Fo(a,i)||(t=!0,Cg(a,i));a=a.next}while(t);wc=!1}}function Cw(){Nb()}function Nb(){Vs=kd=!1;var e=0;xa!==0&&Ow()&&(e=xa);for(var n=_n(),t=null,a=yi;a!==null;){var r=a.next,i=Tb(a,n);i===0?(a.next=null,t===null?yi=r:t.next=r,r===null&&(Fr=t)):(t=a,(e!==0||(i&3)!==0)&&(Vs=!0)),a=r}we!==0&&we!==5||Jo(e,!1),xa!==0&&(xa=0)}function Tb(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var o=31-In(i),l=1<<o,s=r[o];s===-1?((l&t)===0||(l&a)!==0)&&(r[o]=q0(l,n)):s<=n&&(e.expiredLanes|=l),i&=~l}if(n=ue,t=Z,t=Fs(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(ne===2||ne===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Wu(a),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||Fo(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&Wu(a),qd(t)){case 2:case 8:t=sh;break;case 32:t=bs;break;case 268435456:t=uh;break;default:t=bs}return a=Cb.bind(null,e),t=Vd(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&Wu(a),e.callbackPriority=2,e.callbackNode=null,2}function Cb(e,n){if(we!==0&&we!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(lu()&&e.callbackNode!==t)return null;var a=Z;return a=Fs(e,e===ue?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(mb(e,a,n),Tb(e,_n()),e.callbackNode!=null&&e.callbackNode===t?Cb.bind(null,e):null)}function Cg(e,n){if(lu())return null;mb(e,n,!0)}function Sw(){jw(function(){(K&6)!==0?Vd(lh,Cw):Nb()})}function Rp(){if(xa===0){var e=sr;e===0&&(e=zl,zl<<=1,(zl&261888)===0&&(zl=256)),xa=e}return xa}function Sg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Jl(e)}function kw(e,n,t,a,r){if(n==="submit"&&t&&t.stateNode===r){var i=Sg((r[An]||null).action),o=a.submitter;o&&(n=(n=o[An]||null)?Sg(n.formAction):o.getAttribute("formAction"),n!==null&&(i=n,o=null));var l=new Ps("action","action",null,a,r);e.push({event:l,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(xa!==0){var s=new FormData(r,o);td(t,{pending:!0,data:s,method:r.method,action:i},null,s)}}else typeof i=="function"&&(l.preventDefault(),s=new FormData(r,o),td(t,{pending:!0,data:s,method:r.method,action:i},i,s))},currentTarget:r}]})}}for(Yl=0;Yl<Yc.length;Yl++)Pl=Yc[Yl],kg=Pl.toLowerCase(),Rg=Pl[0].toUpperCase()+Pl.slice(1),ct(kg,"on"+Rg);var Pl,kg,Rg,Yl;ct(jh,"onAnimationEnd");ct(_h,"onAnimationIteration");ct(Hh,"onAnimationStart");ct("dblclick","onDoubleClick");ct("focusin","onFocus");ct("focusout","onBlur");ct(_1,"onTransitionRun");ct(H1,"onTransitionStart");ct(I1,"onTransitionCancel");ct(Ih,"onTransitionEnd");fi("onMouseEnter",["mouseout","mouseover"]);fi("onMouseLeave",["mouseout","mouseover"]);fi("onPointerEnter",["pointerout","pointerover"]);fi("onPointerLeave",["pointerout","pointerover"]);fr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));fr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));fr("onBeforeInput",["compositionend","keypress","textInput","paste"]);fr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));fr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));fr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Lo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Rw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Lo));function Sb(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var i=void 0;if(n)for(var o=a.length-1;0<=o;o--){var l=a[o],s=l.instance,u=l.currentTarget;if(l=l.listener,s!==i&&r.isPropagationStopped())break e;i=l,r.currentTarget=u;try{i(r)}catch(d){ys(d)}r.currentTarget=null,i=s}else for(o=0;o<a.length;o++){if(l=a[o],s=l.instance,u=l.currentTarget,l=l.listener,s!==i&&r.isPropagationStopped())break e;i=l,r.currentTarget=u;try{i(r)}catch(d){ys(d)}r.currentTarget=null,i=s}}}}function Y(e,n){var t=n[wf];t===void 0&&(t=n[wf]=new Set);var a=e+"__bubble";t.has(a)||(kb(n,e,2,!1),t.add(a))}function Nc(e,n,t){var a=0;n&&(a|=4),kb(t,e,a,n)}var Zl="_reactListening"+Math.random().toString(36).slice(2);function Ap(e){if(!e[Zl]){e[Zl]=!0,vh.forEach(function(t){t!=="selectionchange"&&(Rw.has(t)||Nc(t,!1,e),Nc(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Zl]||(n[Zl]=!0,Nc("selectionchange",!1,n))}}function kb(e,n,t,a){switch(Kb(n)){case 2:var r=xN;break;case 8:r=yN;break;default:r=Lp}t=r.bind(null,n,t,e),r=void 0,!Uc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function Tc(e,n,t,a,r){var i=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var l=a.stateNode.containerInfo;if(l===r)break;if(o===4)for(o=a.return;o!==null;){var s=o.tag;if((s===3||s===4)&&o.stateNode.containerInfo===r)return;o=o.return}for(;l!==null;){if(o=$a(l),o===null)return;if(s=o.tag,s===5||s===6||s===26||s===27){a=i=o;continue e}l=l.parentNode}}a=a.return}Sh(function(){var u=i,d=Fd(t),v=[];e:{var p=Vh.get(e);if(p!==void 0){var f=Ps,x=e;switch(e){case"keypress":if(Wl(t)===0)break e;case"keydown":case"keyup":f=m1;break;case"focusin":x="focus",f=ic;break;case"focusout":x="blur",f=ic;break;case"beforeblur":case"afterblur":f=ic;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Ef;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=n1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=b1;break;case jh:case _h:case Hh:f=r1;break;case Ih:f=y1;break;case"scroll":case"scrollend":f=W0;break;case"wheel":f=N1;break;case"copy":case"cut":case"paste":f=o1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Mf;break;case"submit":f=h1;break;case"toggle":case"beforetoggle":f=C1}var y=(n&4)!==0,A=!y&&(e==="scroll"||e==="scrollend"),h=y?p!==null?p+"Capture":null:p;y=[];for(var m=u,b;m!==null;){var w=m;if(b=w.stateNode,w=w.tag,w!==5&&w!==26&&w!==27||b===null||h===null||(w=Ro(m,h),w!=null&&y.push(jo(m,w,b))),A)break;m=m.return}0<y.length&&(p=new f(p,x,null,t,d),v.push({event:p,listeners:y}))}}if((n&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",f&&t!==Vc&&(x=t.relatedTarget||t.fromElement)&&($a(x)||x[ki]))break e;(p||f)&&(x=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,p?(f=t.relatedTarget||t.toElement,p=u,f=f?$a(f):null,f!==null&&(A=qo(f),y=f.tag,f!==A||y!==5&&y!==27&&y!==6)&&(f=null)):(p=null,f=u),p!==f&&(y=Ef,w="onMouseLeave",h="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(y=Mf,w="onPointerLeave",h="onPointerEnter",m="pointer"),A=p==null?x:uo(p),b=f==null?x:uo(f),x=new y(w,m+"leave",p,t,d),x.target=A,x.relatedTarget=b,w=null,$a(d)===u&&(y=new y(h,m+"enter",f,t,d),y.target=b,y.relatedTarget=A,w=y),A=w,y=p&&f?Ac(p,f,Aw):null,p!==null&&Ag(v,x,p,y,!1),f!==null&&A!==null&&Ag(v,A,f,y,!0)))}e:{if(p=u?uo(u):window,f=p.nodeName&&p.nodeName.toLowerCase(),f==="select"||f==="input"&&p.type==="file")var k=Lf;else if(Of(p))if(Mh)k=O1;else{k=D1;var M=M1}else f=p.nodeName,!f||f.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?u&&Gd(u.elementType)&&(k=Lf):k=B1;if(k&&(k=k(e,u))){zh(v,k,t,d);break e}M&&M(e,p,u)}switch(M=u?uo(u):window,e){case"focusin":(Of(M)||M.contentEditable==="true")&&(Kr=M,Gc=u,go=null);break;case"focusout":go=Gc=Kr=null;break;case"mousedown":Fc=!0;break;case"contextmenu":case"mouseup":case"dragend":Fc=!1,If(v,t,d);break;case"selectionchange":if(j1)break;case"keydown":case"keyup":If(v,t,d)}var R;if(Zd)e:{switch(e){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else Xr?Ah(e,t)&&(C="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(C="onCompositionStart");C&&(Rh&&t.locale!=="ko"&&(Xr||C!=="onCompositionStart"?C==="onCompositionEnd"&&Xr&&(R=kh()):(ga=d,Yd="value"in ga?ga.value:ga.textContent,Xr=!0)),M=Us(u,C),0<M.length&&(C=new zf(C,e,null,t,d),v.push({event:C,listeners:M}),R?C.data=R:(R=Eh(t),R!==null&&(C.data=R)))),(R=k1?R1(e,t):A1(e,t))&&(C=Us(u,"onBeforeInput"),0<C.length&&(M=new zf("onBeforeInput","beforeinput",null,t,d),v.push({event:M,listeners:C}),M.data=R)),kw(v,e,u,t,d)}Sb(v,n)})}function jo(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Us(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=Ro(e,t),r!=null&&a.unshift(jo(e,r,i)),r=Ro(e,n),r!=null&&a.push(jo(e,r,i))),e.tag===3)return a;e=e.return}return[]}function Aw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ag(e,n,t,a,r){for(var i=n._reactName,o=[];t!==null&&t!==a;){var l=t,s=l.alternate,u=l.stateNode;if(l=l.tag,s!==null&&s===a)break;l!==5&&l!==26&&l!==27||u===null||(s=u,r?(u=Ro(t,i),u!=null&&o.unshift(jo(t,u,s))):r||(u=Ro(t,i),u!=null&&o.push(jo(t,u,s)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var Ew=/\r\n?/g,zw=/\u0000|\uFFFD/g;function Eg(e){return(typeof e=="string"?e:""+e).replace(Ew,`
`).replace(zw,"")}function Rb(e,n){return n=Eg(n),Eg(e)===n}function te(e,n,t,a,r,i){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||gi(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&gi(e,""+a);else return;break;case"className":Bl(e,"class",a);break;case"tabIndex":Bl(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Bl(e,t,a);break;case"style":Ch(e,a,i);return;case"data":if(n!=="object"){Bl(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Jl(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(n!=="input"&&te(e,n,"name",r.name,r,null),te(e,n,"formEncType",r.formEncType,r,null),te(e,n,"formMethod",r.formMethod,r,null),te(e,n,"formTarget",r.formTarget,r,null)):(te(e,n,"encType",r.encType,r,null),te(e,n,"method",r.method,r,null),te(e,n,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Jl(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=Ct);return;case"onScroll":a!=null&&Y("scroll",e);return;case"onScrollEnd":a!=null&&Y("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(T(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(T(60));i?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=Jl(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Y("beforetoggle",e),Y("toggle",e),Kl(e,"popover",a);break;case"xlinkActuate":jt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":jt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":jt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":jt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":jt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":jt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":jt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":jt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":jt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Kl(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=J0.get(t)||t,Kl(e,t,a);else return}X=!0}function Rd(e,n,t,a,r,i){switch(t){case"style":Ch(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(T(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(T(60));i?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")gi(e,a);else if(typeof a=="number"||typeof a=="bigint")gi(e,""+a);else return;break;case"onScroll":a!=null&&Y("scroll",e);return;case"onScrollEnd":a!=null&&Y("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Ct);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!bh.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),i=t.slice(2,r?t.length-7:void 0),n=e[An]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(i,n,r),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(i,a,r);break e}X=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):Kl(e,t,a)}return}X=!0}function We(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Y("error",e),Y("load",e);var a=!1,r=!1,i;for(i in t)if(t.hasOwnProperty(i)){var o=t[i];if(o!=null)switch(i){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(T(137,n));default:te(e,n,i,o,t,null)}}r&&te(e,n,"srcSet",t.srcSet,t,null),a&&te(e,n,"src",t.src,t,null);return;case"input":Y("invalid",e);var l=i=o=r=null,s=null,u=null;for(a in t)if(t.hasOwnProperty(a)){var d=t[a];if(d!=null)switch(a){case"name":r=d;break;case"type":o=d;break;case"checked":s=d;break;case"defaultChecked":u=d;break;case"value":i=d;break;case"defaultValue":l=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(T(137,n));break;default:te(e,n,a,d,t,null)}}wh(e,i,l,s,u,o,r,!1);return;case"select":Y("invalid",e),a=o=i=null;for(r in t)if(t.hasOwnProperty(r)&&(l=t[r],l!=null))switch(r){case"value":i=l;break;case"defaultValue":o=l;break;case"multiple":a=l;default:te(e,n,r,l,t,null)}n=i,t=o,e.multiple=!!a,n!=null?ri(e,!!a,n,!1):t!=null&&ri(e,!!a,t,!0);return;case"textarea":Y("invalid",e),i=r=a=null;for(o in t)if(t.hasOwnProperty(o)&&(l=t[o],l!=null))switch(o){case"value":a=l;break;case"defaultValue":r=l;break;case"children":i=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(T(91));break;default:te(e,n,o,l,t,null)}Th(e,a,r,i);return;case"option":for(s in t)t.hasOwnProperty(s)&&(a=t[s],a!=null)&&(s==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":te(e,n,s,a,t,null));return;case"dialog":Y("beforetoggle",e),Y("toggle",e),Y("cancel",e),Y("close",e);break;case"iframe":case"object":Y("load",e);break;case"video":case"audio":for(a=0;a<Lo.length;a++)Y(Lo[a],e);break;case"image":Y("error",e),Y("load",e);break;case"details":Y("toggle",e);break;case"embed":case"source":case"link":Y("error",e),Y("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in t)if(t.hasOwnProperty(u)&&(a=t[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(T(137,n));default:te(e,n,u,a,t,null)}return;default:if(Gd(n)){for(d in t)t.hasOwnProperty(d)&&(a=t[d],a!==void 0&&Rd(e,n,d,a,t,void 0));return}}for(l in t)t.hasOwnProperty(l)&&(a=t[l],a!=null&&te(e,n,l,a,t,null))}var Mw={};function Dw(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,o=null,l=null,s=null,u=null,d=null;for(f in t){var v=t[f];if(t.hasOwnProperty(f)&&v!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":s=v;default:a.hasOwnProperty(f)||te(e,n,f,null,a,v)}}for(var p in a){var f=a[p];if(v=t[p],a.hasOwnProperty(p)&&(f!=null||v!=null))switch(p){case"type":f!==v&&(X=!0),i=f;break;case"name":f!==v&&(X=!0),r=f;break;case"checked":f!==v&&(X=!0),u=f;break;case"defaultChecked":f!==v&&(X=!0),d=f;break;case"value":f!==v&&(X=!0),o=f;break;case"defaultValue":f!==v&&(X=!0),l=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(T(137,n));break;default:f!==v&&te(e,n,p,f,a,v)}}Ic(e,o,l,s,u,d,i,r);return;case"select":f=o=l=p=null;for(i in t)if(s=t[i],t.hasOwnProperty(i)&&s!=null)switch(i){case"value":break;case"multiple":f=s;default:a.hasOwnProperty(i)||te(e,n,i,null,a,s)}for(r in a)if(i=a[r],s=t[r],a.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":i!==s&&(X=!0),p=i;break;case"defaultValue":i!==s&&(X=!0),l=i;break;case"multiple":i!==s&&(X=!0),o=i;default:i!==s&&te(e,n,r,i,a,s)}n=l,t=o,a=f,p!=null?ri(e,!!t,p,!1):!!a!=!!t&&(n!=null?ri(e,!!t,n,!0):ri(e,!!t,t?[]:"",!1));return;case"textarea":f=p=null;for(l in t)if(r=t[l],t.hasOwnProperty(l)&&r!=null&&!a.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:te(e,n,l,null,a,r)}for(o in a)if(r=a[o],i=t[o],a.hasOwnProperty(o)&&(r!=null||i!=null))switch(o){case"value":r!==i&&(X=!0),p=r;break;case"defaultValue":r!==i&&(X=!0),f=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(T(91));break;default:r!==i&&te(e,n,o,r,a,i)}Nh(e,p,f);return;case"option":for(var x in t)p=t[x],t.hasOwnProperty(x)&&p!=null&&!a.hasOwnProperty(x)&&(x==="selected"?e.selected=!1:te(e,n,x,null,a,p));for(s in a)p=a[s],f=t[s],a.hasOwnProperty(s)&&p!==f&&(p!=null||f!=null)&&(s==="selected"?(p!==f&&(X=!0),e.selected=p&&typeof p!="function"&&typeof p!="symbol"):te(e,n,s,p,a,f));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in t)p=t[y],t.hasOwnProperty(y)&&p!=null&&!a.hasOwnProperty(y)&&te(e,n,y,null,a,p);for(u in a)if(p=a[u],f=t[u],a.hasOwnProperty(u)&&p!==f&&(p!=null||f!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(T(137,n));break;default:te(e,n,u,p,a,f)}return;default:if(Gd(n)){for(var A in t)p=t[A],t.hasOwnProperty(A)&&p!==void 0&&!a.hasOwnProperty(A)&&Rd(e,n,A,void 0,a,p);for(d in a)p=a[d],f=t[d],!a.hasOwnProperty(d)||p===f||p===void 0&&f===void 0||Rd(e,n,d,p,a,f);return}}for(var h in t)p=t[h],t.hasOwnProperty(h)&&p!=null&&!a.hasOwnProperty(h)&&te(e,n,h,null,a,p);for(v in a)p=a[v],f=t[v],!a.hasOwnProperty(v)||p===f||p==null&&f==null||te(e,n,v,p,a,f)}function zg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Bw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var r=t[a],i=r.transferSize,o=r.initiatorType,l=r.duration;if(i&&l&&zg(o)){for(o=0,l=r.responseEnd,a+=1;a<t.length;a++){var s=t[a],u=s.startTime;if(u>l)break;var d=s.transferSize,v=s.initiatorType;d&&zg(v)&&(s=s.responseEnd,o+=d*(s<l?1:(l-u)/(s-u)))}if(--a,n+=8*(i+o)/(r.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Ad=null,Ed=null;function _o(e){return e.nodeType===9?e:e.ownerDocument}function Mg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ab(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Eb(e,n,t,a){return t=_o(t).createElement(e),t[Xe]=a,t[An]=n,We(t,e,n),Ge(t),t}function zd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Cc=null;function Ow(){var e=window.event;return e&&e.type==="popstate"?e===Cc?!1:(Cc=e,!0):(Cc=null,!1)}var Ep=typeof setTimeout=="function"?setTimeout:void 0,Lw=typeof clearTimeout=="function"?clearTimeout:void 0,Dg=typeof Promise=="function"?Promise:void 0,Bg=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ep,jw=typeof queueMicrotask=="function"?queueMicrotask:typeof Dg<"u"?function(e){return Dg.resolve(null).then(e).catch(_w)}:Ep;function _w(e){setTimeout(function(){throw e})}function ja(e){return e==="head"}function Og(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(r),Si(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")kc(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,kc(t);for(var i=t.firstChild;i;){var o=i.nextSibling,l=i.nodeName;i[Po]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=o}}else t==="body"&&kc(e.ownerDocument.body);t=r}while(t);Si(n)}function Lg(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function zb(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var r=a=0;r<n.length;r++){var i=n[r];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function Mb(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Db(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Md(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return Db(n,t,e)}function Hw(e){var n=e.getBoundingClientRect();n=new DOMRect(n.x+2e4,n.y+2e4,n.width,n.height);var t=getComputedStyle(e);return Db(n,t,e)}function Iw(e){return e.documentElement.clientHeight}function Vw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Uw(e,n,t,a,r,i,o,l,s){var u=n.nodeType===9?n:n.ownerDocument;try{var d=u.startViewTransition({update:function(){var p=u.defaultView,f=p.navigation&&p.navigation.transition,x=u.fonts.status;a();var y=[];if(x==="loaded"&&(Iw(u),u.fonts.status==="loading"&&y.push(u.fonts.ready)),x=y.length,e!==null)for(var A=e.suspenseyImages,h=0,m=0;m<A.length;m++){var b=A[m];if(!b.complete){var w=b.getBoundingClientRect();if(0<w.bottom&&0<w.right&&w.top<p.innerHeight&&w.left<p.innerWidth){if(h+=Fb(b),h>ps){y.length=x;break}b=new Promise(Vw.bind(b)),y.push(b)}}}if(0<y.length)return p=Promise.race([Promise.all(y),new Promise(function(k){return setTimeout(k,500)})]).then(r,r),(f?Promise.allSettled([f.finished,p]):p).then(i,i);if(r(),f)return f.finished.then(i,i);i()},types:t});u.__reactViewTransition=d;var v=[];return d.ready.then(function(){for(var p=u.documentElement.getAnimations({subtree:!0}),f=0;f<p.length;f++){var x=p[f],y=x.effect,A=y.pseudoElement;if(A!=null&&A.startsWith("::view-transition")){v.push(x),x=y.getKeyframes();for(var h=A=void 0,m=!0,b=0;b<x.length;b++){var w=x[b],k=w.width;if(A===void 0)A=k;else if(A!==k){m=!1;break}if(k=w.height,h===void 0)h=k;else if(h!==k){m=!1;break}delete w.width,delete w.height,w.transform==="none"&&delete w.transform}m&&A!==void 0&&h!==void 0&&(y.setKeyframes(x),m=getComputedStyle(y.target,y.pseudoElement),m.width!==A||m.height!==h)&&(m=x[0],m.width=A,m.height=h,m=x[x.length-1],m.width=A,m.height=h,y.setKeyframes(x))}}o()},function(p){u.__reactViewTransition===d&&(u.__reactViewTransition=null);try{typeof p=="object"&&p!==null&&p.name==="InvalidStateError"&&(p.message==="View transition was skipped because document visibility state is hidden."||p.message==="Skipping view transition because document visibility state has become hidden."||p.message==="Skipping view transition because viewport size changed."||p.message==="Transition was aborted because of invalid state")&&(p=null),p!==null&&s(p)}finally{a(),r(),o()}}),d.finished.finally(function(){for(var p=0;p<v.length;p++)v[p].cancel();u.__reactViewTransition===d&&(u.__reactViewTransition=null),l()}),d}catch{return a(),r(),o(),null}}function Wa(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Wa.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:ce({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};Wa.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],r=0;r<t.length;r++){var i=t[r].effect;i!==null&&i.target===e&&i.pseudoElement===n&&a.push(t[r])}return a};Wa.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Bb(e){return{name:e,group:new Wa("group",e),imagePair:new Wa("image-pair",e),old:new Wa("old",e),new:new Wa("new",e)}}function qn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}qn.prototype.addEventListener=function(e,n,t){var a=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Ob(i,e,n,t)===-1){var o=this,l=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(l=function(s){o.removeEventListener(e,n,t),typeof n=="function"?n.call(this,s):n.handleEvent(s)}),a!==null&&(r=o.removeEventListener.bind(o,e,n,t),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=wi(t),i.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:l,cleanup:r}),Rn(this._fragmentFiber.child,!1,qw,e,l,a)}this._eventListeners=i}};function qw(e,n,t,a){return je(e).addEventListener(n,t,a),!1}qn.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=Ob(a,e,n,t),n!==-1)){var r=a[n];t=r.attachedListener;var i=r.cleanup;r=wi(r.optionsOrUseCapture),Rn(this._fragmentFiber.child,!1,Gw,e,t,r),a.splice(n,1),i!==null&&i()}};function Gw(e,n,t,a){return je(e).removeEventListener(n,t,a),!1}function wi(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function jg(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Ob(e,n,t,a){if(e.length===0)return-1;a=jg(a);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===n&&i.listener===t&&jg(i.optionsOrUseCapture)===a)return r}return-1}qn.prototype.dispatchEvent=function(e){var n=mr(this._fragmentFiber);if(n===null)return!0;n=je(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var i=t[r];a.addEventListener(i.type,i.attachedListener,wi(i.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(r=0;r<t.length;r++)i=t[r],a.removeEventListener(i.type,i.attachedListener,wi(i.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};qn.prototype.focus=function(e){Rn(this._fragmentFiber.child,!0,Lb,e,void 0,void 0)};function Lb(e,n){return e.tag===6?!1:(e=je(e),nN(e,n))}qn.prototype.focusLast=function(e){var n=[];Rn(this._fragmentFiber.child,!0,zp,n,void 0,void 0);for(var t=n.length-1;0<=t&&!Lb(n[t],e);t--);};function zp(e,n){return n.push(e),!1}qn.prototype.blur=function(){var e=mr(this._fragmentFiber);e!==null&&(e=je(e),e=_o(e).activeElement,e!==null&&Rn(this._fragmentFiber.child,!1,Fw,e,void 0,void 0))};function Fw(e,n){return e.tag===6?!1:(e=je(e),e===n||e.contains(n)?(n.blur(),!0):!1)}qn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Rn(this._fragmentFiber.child,!1,Yw,e,void 0,void 0)};function Yw(e,n){return e.tag===6||(e=je(e),n.observe(e)),!1}qn.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),Rn(this._fragmentFiber.child,!1,Pw,e,void 0,void 0);for(var t=n=0;t<st.length;t++){var a=st[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):st[n++]=a}st.length=n}};function Pw(e,n){return e.tag===6||(e=je(e),n.unobserve(e)),!1}var st=[],Sc=!1;function Zw(e,n,t){st.push({fragmentInstance:e,observer:n,instance:t}),Sc||(Sc=!0,tN(function(){Sc=!1;var a=st;st=[];for(var r=0;r<a.length;r++){var i=a[r];i.observer.unobserve(i.instance)}}))}qn.prototype.getClientRects=function(){var e=[];return Rn(this._fragmentFiber.child,!1,Qw,e,void 0,void 0),e};function Qw(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=je(e),n.push.apply(n,e.getClientRects());return!1}qn.prototype.getRootNode=function(e){var n=mr(this._fragmentFiber);return n===null?this:je(n).getRootNode(e)};qn.prototype.compareDocumentPosition=function(e){var n=mr(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];Rn(this._fragmentFiber.child,!1,zp,t,void 0,void 0);var a=je(n);if(t.length===0){if(t=a,gf(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var r=a=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=ah(n)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=je(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=je(t[0]),r=je(t[t.length-1]);var i=gf(this._fragmentFiber)?n.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=n.compareDocumentPosition(e),l=r.compareDocumentPosition(e),s=o&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=a&&i&&o&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||i&&r===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!i&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xw(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xw(e,n,t,a,r){var i=$a(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){t=!0;break e}i=i.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=r.ownerDocument,r===i||r===i.documentElement||r===i.body;e:{for(i=n,n=mr(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===t)&&(n=Ac(t,i,hf),n===null?n=!1:(Rn(n,!0,S0,i,t),i=Yr,Yr=null,n=i!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===a)&&(n=Ac(a,i,hf),n===null?n=!1:(Rn(n,!0,k0,i,a),i=Yr,Rc=Yr=null,n=i!==null)),n):!1}function _g(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}qn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(T(566));var n=[];Rn(this._fragmentFiber.child,!1,zp,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=ah(this._fragmentFiber);if(a=t?a[1]||a[0]||mr(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=je(a),_g(e,t);return}if(a=je(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var r=n[a];r.tag===6?(r=je(r),_g(r,t)):je(r).scrollIntoView(e),a+=t?-1:1}};function Kw(e,n){return e=je(e),jb(e,n),!1}function jb(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function _b(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.addEventListener(r.type,r.attachedListener,wi(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){for(var o=0,l=0;l<st.length;l++){var s=st[l];(s.fragmentInstance!==n||s.observer!==i||s.instance!==e)&&(st[o++]=s)}st.length=o,i.observe(e)}),jb(e,n))}function Jw(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.removeEventListener(r.type,r.attachedListener,wi(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){typeof i.rootMargin=="string"?Zw(n,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Dd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Dd(t),Ys(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function $w(e,n,t,a){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Po])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Wn(e.nextSibling),e===null)break}return null}function Ww(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Wn(e.nextSibling),e===null))return null;return e}function Hb(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Wn(e.nextSibling),e===null))return null;return e}function Bd(e){return e.data==="$?"||e.data==="$~"}function Mp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function eN(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Wn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Od=null;function Hg(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return Wn(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function Ig(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function nN(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function tN(e){Bg(function(){Bg(function(n){return e(n)})})}function Ib(e,n,t){switch(n=_o(t),e){case"html":if(e=n.documentElement,!e)throw Error(T(452));return e;case"head":if(e=n.head,!e)throw Error(T(453));return e;case"body":if(e=n.body,!e)throw Error(T(454));return e;default:throw Error(T(451))}}function Vb(e,n,t){for(var a in t){var r=t[a];t.hasOwnProperty(a)&&r!=null&&te(e,n,a,null,Mw,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ct&&(e.onclick=null),Ys(e)}function kc(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Ys(e)}var et=new Map,Vg=new Set;function Ho(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Kt=J.d;J.d={f:aN,r:rN,D:iN,C:oN,L:lN,m:sN,X:cN,S:uN,M:dN};function aN(){var e=Kt.f(),n=iu();return e||n}function rN(e){var n=Ri(e);n!==null&&n.tag===5&&n.type==="form"?Cv(n):Kt.r(e)}var Mi=typeof document>"u"?null:document;function Ub(e,n,t){var a=Mi;if(a&&typeof n=="string"&&n){var r=Kn(n);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),Vg.has(r)||(Vg.add(r),e={rel:e,crossOrigin:t,href:n},a.querySelector(r)===null&&(n=a.createElement("link"),We(n,"link",e),Ge(n),a.head.appendChild(n)))}}function iN(e){Kt.D(e),Ub("dns-prefetch",e,null)}function oN(e,n){Kt.C(e,n),Ub("preconnect",e,n)}function lN(e,n,t){Kt.L(e,n,t);var a=Mi;if(a&&e&&n){var r='link[rel="preload"][as="'+Kn(n)+'"]';n==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+Kn(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+Kn(t.imageSizes)+'"]')):r+='[href="'+Kn(e)+'"]';var i=r;switch(n){case"style":i=Ni(e);break;case"script":i=Di(e)}if(!(et.has(i)||(e=ce({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),et.set(i,e),a.querySelector(r)!==null||n==="style"&&a.querySelector($o(i))||n==="script"&&a.querySelector(Wo(i))))){var o=a.createElement("link");We(o,"link",e),n==="style"&&(o[xs]=!0,o.onload=o.onerror=function(){hh(o)}),Ge(o),a.head.appendChild(o)}}}function sN(e,n){Kt.m(e,n);var t=Mi;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",r='link[rel="modulepreload"][as="'+Kn(a)+'"][href="'+Kn(e)+'"]',i=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Di(e)}if(!et.has(i)&&(e=ce({rel:"modulepreload",href:e},n),et.set(i,e),t.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Wo(i)))return}a=t.createElement("link"),We(a,"link",e),Ge(a),t.head.appendChild(a)}}}function uN(e,n,t){Kt.S(e,n,t);var a=Mi;if(a&&e){var r=ai(a).hoistableStyles,i=Ni(e);n=n||"default";var o=r.get(i);if(!o){var l={loading:0,preload:null};if(o=a.querySelector($o(i)))l.loading=5;else{e=ce({rel:"stylesheet",href:e,"data-precedence":n},t),(t=et.get(i))&&Dp(e,t);var s=o=a.createElement("link");Ge(s),We(s,"link",e),s._p=new Promise(function(u,d){s.onload=u,s.onerror=d}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,cs(o,n,a)}o={type:"stylesheet",instance:o,count:1,state:l},r.set(i,o)}}}function cN(e,n){Kt.X(e,n);var t=Mi;if(t&&e){var a=ai(t).hoistableScripts,r=Di(e),i=a.get(r);i||(i=t.querySelector(Wo(r)),i||(e=ce({src:e,async:!0},n),(n=et.get(r))&&Bp(e,n),i=t.createElement("script"),Ge(i),We(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function dN(e,n){Kt.M(e,n);var t=Mi;if(t&&e){var a=ai(t).hoistableScripts,r=Di(e),i=a.get(r);i||(i=t.querySelector(Wo(r)),i||(e=ce({src:e,async:!0,type:"module"},n),(n=et.get(r))&&Bp(e,n),i=t.createElement("script"),Ge(i),We(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function Ug(e,n,t,a){var r=(r=ya.current)?Ho(r):null;if(!r)throw Error(T(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Ni(t.href),n=ai(r).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Ni(t.href);var i=ai(r).hoistableStyles,o=i.get(e);if(o||(r=r.ownerDocument||r,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,o),(i=r.querySelector($o(e)))?i._p||(o.instance=i,o.state.loading=5):(i=et.get(e),i||(i={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},et.set(e,i)),pN(r,e,i,o.state))),n&&a===null)throw Error(T(528,""));return o}if(n&&a!==null)throw Error(T(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=Di(t),n=ai(r).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(T(444,e))}}function Ni(e){return'href="'+Kn(e)+'"'}function $o(e){return'link[rel="stylesheet"]['+e+"]"}function qb(e){return ce({},e,{"data-precedence":e.precedence,precedence:null})}function pN(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[xs]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[xs]=!0,n.onload=n.onerror=hh.bind(null,n),We(n,"link",t),Ge(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function Di(e){return'[src="'+Kn(e)+'"]'}function Wo(e){return"script[async]"+e}function qg(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+Kn(t.href)+'"]');if(a)return n.instance=a,Ge(a),a;var r=ce({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Ge(a),We(a,"style",r),cs(a,t.precedence,e),n.instance=a;case"stylesheet":r=Ni(t.href);var i=e.querySelector($o(r));if(i)return n.state.loading|=4,n.instance=i,Ge(i),i;a=qb(t),(r=et.get(r))&&Dp(a,r),i=(e.ownerDocument||e).createElement("link"),Ge(i);var o=i;return o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),We(i,"link",a),n.state.loading|=4,cs(i,t.precedence,e),n.instance=i;case"script":return i=Di(t.src),(r=e.querySelector(Wo(i)))?(n.instance=r,Ge(r),r):(a=t,(r=et.get(i))&&(a=ce({},t),Bp(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),Ge(r),We(r,"link",a),e.head.appendChild(r),n.instance=r);case"void":return null;default:throw Error(T(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(a=n.instance,n.state.loading|=4,cs(a,t.precedence,e));return n.instance}function cs(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,i=r,o=0;o<a.length;o++){var l=a[o];if(l.dataset.precedence===n)i=l;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function Dp(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Bp(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var ds=null;function Gg(e,n,t){if(ds===null){var a=new Map,r=ds=new Map;r.set(t,a)}else r=ds,a=r.get(t),a||(a=new Map,r.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var i=t[r];if(!(i[Po]||i[Xe]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(n)||"";o=e+o;var l=a.get(o);l?l.push(i):a.set(o,[i])}}return a}function Ld(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function mN(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Fg(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Gb(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Fb(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Yg(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Fb(n),e.suspenseyImages.push(n)),e=hN.bind(e),n.decode().then(e,e))}function fN(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var r=Ni(a.href),i=n.querySelector($o(r));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Io.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=i,Ge(i);return}i=n.ownerDocument||n,a=qb(a),(r=et.get(r))&&Dp(a,r),i=i.createElement("link"),Ge(i);var o=i;o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),We(i,"link",a),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=Io.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var ps=0;function gN(e,n){return e.stylesheets&&e.count===0&&ms(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&ms(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+n);0<e.imgBytes&&ps===0&&(ps=62500*Bw());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ms(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>ps?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function Yb(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ms(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Io(){this.count--,Yb(this)}function hN(){this.imgCount--,Yb(this)}var qs=null;function ms(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,qs=new Map,n.forEach(vN,e),qs=null,Io.call(e))}function vN(e,n){if(!(n.state.loading&4)){var t=qs.get(e);if(t)var a=t.get(null);else{t=new Map,qs.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var o=r[i];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(t.set(o.dataset.precedence,o),a=o)}a&&t.set(null,a)}r=n.instance,o=r.getAttribute("data-precedence"),i=t.get(o)||a,i===a&&t.set(null,r),t.set(o,r),this.count++,a=Io.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),n.state.loading|=4}}var Ti={$$typeof:Tt,Provider:null,Consumer:null,_currentValue:er,_currentValue2:er,_threadCount:0};function bN(e,n,t,a,r,i,o,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ec(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ec(0),this.hiddenUpdates=ec(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Pb(e,n,t,a,r,i,o,l,s,u,d,v){return e=new bN(e,n,t,o,s,u,d,v,l),n=1,i===!0&&(n|=24),i=Sn(3,null,null,n),e.current=i,i.stateNode=e,n=Wd(),n.refCount++,e.pooledCache=n,n.refCount++,i.memoizedState={element:a,isDehydrated:t,cache:n},tp(i),e}function Zb(e){return e?(e=Wr,e):Wr}function Qb(e,n,t,a,r,i){r=Zb(r),a.context===null?a.context=r:a.pendingContext=r,a=Na(n),a.payload={element:t},i=i===void 0?null:i,i!==null&&(a.callback=i),t=Ta(e,a,n),t!==null&&(kn(t,e,n),vo(t,e,n))}function Pg(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Op(e,n){Pg(e,n),(e=e.alternate)&&Pg(e,n)}function Xb(e){if(e.tag===13||e.tag===31){var n=hr(e,67108864);n!==null&&kn(n,e,67108864),Op(e,67108864)}}function Zg(e){if(e.tag===13||e.tag===31){var n=Vn();n=Ud(n);var t=hr(e,n);t!==null&&kn(t,e,n),Op(e,n)}}var Ci=!0;function xN(e,n,t,a){var r=_.T;_.T=null;var i=J.p;try{J.p=2,Lp(e,n,t,a)}finally{J.p=i,_.T=r}}function yN(e,n,t,a){var r=_.T;_.T=null;var i=J.p;try{J.p=8,Lp(e,n,t,a)}finally{J.p=i,_.T=r}}function Lp(e,n,t,a){if(Ci){var r=jd(a);if(r===null)Tc(e,n,a,Gs,t),Qg(e,a);else if(NN(r,e,n,t,a))a.stopPropagation();else if(Qg(e,a),n&4&&-1<wN.indexOf(e)){for(;r!==null;){var i=Ri(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var o=Xa(i.pendingLanes);if(o!==0){var l=i;for(l.pendingLanes|=2,l.entangledLanes|=2;o;){var s=1<<31-In(o);l.entanglements[1]|=s,o&=~s}Mt(i),(K&6)===0&&(_s=_n()+500,Jo(0,!1))}}break;case 31:case 13:l=hr(i,2),l!==null&&kn(l,i,2),iu(),Op(i,2)}if(i=jd(a),i===null&&Tc(e,n,a,Gs,t),i===r)break;r=i}r!==null&&a.stopPropagation()}else Tc(e,n,a,null,t)}}function jd(e){return e=Fd(e),jp(e)}var Gs=null;function jp(e){if(Gs=null,e=$a(e),e!==null){var n=qo(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=eh(n),e!==null)return e;e=null}else if(t===31){if(e=nh(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Gs=e,null}function Kb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(L0()){case lh:return 2;case sh:return 8;case bs:case j0:return 32;case uh:return 268435456;default:return 32}default:return 32}}var _d=!1,Ra=null,Aa=null,Ea=null,Vo=new Map,Uo=new Map,ma=[],wN="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Qg(e,n){switch(e){case"focusin":case"focusout":Ra=null;break;case"dragenter":case"dragleave":Aa=null;break;case"mouseover":case"mouseout":Ea=null;break;case"pointerover":case"pointerout":Vo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Uo.delete(n.pointerId)}}function io(e,n,t,a,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:i,targetContainers:[r]},n!==null&&(n=Ri(n),n!==null&&Xb(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function NN(e,n,t,a,r){switch(n){case"focusin":return Ra=io(Ra,e,n,t,a,r),!0;case"dragenter":return Aa=io(Aa,e,n,t,a,r),!0;case"mouseover":return Ea=io(Ea,e,n,t,a,r),!0;case"pointerover":var i=r.pointerId;return Vo.set(i,io(Vo.get(i)||null,e,n,t,a,r)),!0;case"gotpointercapture":return i=r.pointerId,Uo.set(i,io(Uo.get(i)||null,e,n,t,a,r)),!0}return!1}function Jb(e){var n=$a(e.target);if(n!==null){var t=qo(n);if(t!==null){if(n=t.tag,n===13){if(n=eh(t),n!==null){e.blockedOn=n,yf(e.priority,function(){Zg(t)});return}}else if(n===31){if(n=nh(t),n!==null){e.blockedOn=n,yf(e.priority,function(){Zg(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function fs(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=jd(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);Vc=a,t.target.dispatchEvent(a),Vc=null}else return n=Ri(t),n!==null&&Xb(n),e.blockedOn=t,!1;n.shift()}return!0}function Xg(e,n,t){fs(e)&&t.delete(n)}function TN(){_d=!1,Ra!==null&&fs(Ra)&&(Ra=null),Aa!==null&&fs(Aa)&&(Aa=null),Ea!==null&&fs(Ea)&&(Ea=null),Vo.forEach(Xg),Uo.forEach(Xg)}function Ql(e,n){e.blockedOn===n&&(e.blockedOn=null,_d||(_d=!0,_e.unstable_scheduleCallback(_e.unstable_NormalPriority,TN)))}var Xl=null;function Kg(e){Xl!==e&&(Xl=e,_e.unstable_scheduleCallback(_e.unstable_NormalPriority,function(){Xl===e&&(Xl=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],r=e[n+2];if(typeof a!="function"){if(jp(a||t)===null)continue;break}var i=Ri(t);i!==null&&(e.splice(n,3),n-=3,td(i,{pending:!0,data:r,method:t.method,action:a},a,r))}}))}function Si(e){function n(s){return Ql(s,e)}Ra!==null&&Ql(Ra,e),Aa!==null&&Ql(Aa,e),Ea!==null&&Ql(Ea,e),Vo.forEach(n),Uo.forEach(n);for(var t=0;t<ma.length;t++){var a=ma[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<ma.length&&(t=ma[0],t.blockedOn===null);)Jb(t),t.blockedOn===null&&ma.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var r=t[a],i=t[a+1],o=r[An]||null;if(typeof i=="function")o||Kg(t);else if(o){var l=null;if(i&&i.hasAttribute("formAction")){if(r=i,o=i[An]||null)l=o.formAction;else if(jp(r)!==null)continue}else l=o.action;typeof l=="function"?t[a+1]=l:(t.splice(a,3),a-=3),Kg(t)}}}function $b(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(o){return r=o})},focusReset:"manual",scroll:"manual"})}function n(){r!==null&&(r(),r=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),r!==null&&(r(),r=null)}}}function _p(e){this._internalRoot=e}su.prototype.render=_p.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(T(409));var t=n.current,a=Vn();Qb(t,a,e,n,null,null)};su.prototype.unmount=_p.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Qb(e.current,2,null,e,null,null),iu(),n[ki]=null}};function su(e){this._internalRoot=e}su.prototype.unstable_scheduleHydration=function(e){if(e){var n=gh();e={blockedOn:null,target:e,priority:n};for(var t=0;t<ma.length&&n!==0&&n<ma[t].priority;t++);ma.splice(t,0,e),t===0&&Jb(e)}};var Jg=$g.version;if(Jg!=="19.3.1")throw Error(T(527,Jg,"19.3.1"));J.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(T(188)):(e=Object.keys(e).join(","),Error(T(268,e)));return e=C0(n),e=e!==null?th(e):null,e=e===null?null:e.stateNode,e};var CN={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:_,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(oo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!oo.isDisabled&&oo.supportsFiber))try{Go=oo.inject(CN),Hn=oo}catch{}var oo;uu.createRoot=function(e,n){if(!Wg(e))throw Error(T(299));var t=!1,a="",r=Dv,i=Bv,o=Ov;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),n=Pb(e,1,!1,null,null,t,a,null,r,i,o,$b),e[ki]=n.current,Ap(e),new _p(n)};uu.hydrateRoot=function(e,n,t){if(!Wg(e))throw Error(T(299));var a=!1,r="",i=Dv,o=Bv,l=Ov,s=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(l=t.onRecoverableError),t.formState!==void 0&&(s=t.formState)),n=Pb(e,1,!0,n,t??null,a,r,s,i,o,l,$b),n.context=Zb(null),t=n.current,a=Vn(),a=Ud(a),r=Na(a),r.callback=null,Ta(t,r,a),t=a,n.current.lanes=t,Yo(n,t),Mt(n),e[ki]=n.current,Ap(e),new su(n)};uu.version="19.3.1"});var tx=wn((zC,nx)=>{"use strict";function ex(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ex)}catch(e){console.error(e)}}ex(),nx.exports=Wb()});var gx=wn(I=>{"use strict";var Vp=Symbol.for("react.transitional.element"),SN=Symbol.for("react.portal"),kN=Symbol.for("react.fragment"),RN=Symbol.for("react.strict_mode"),AN=Symbol.for("react.profiler"),EN=Symbol.for("react.consumer"),zN=Symbol.for("react.context"),MN=Symbol.for("react.forward_ref"),DN=Symbol.for("react.suspense"),BN=Symbol.for("react.memo"),lx=Symbol.for("react.lazy"),ON=Symbol.for("react.activity"),LN=Symbol.for("react.view_transition"),ax=Symbol.iterator;function jN(e){return e===null||typeof e!="object"?null:(e=ax&&e[ax]||e["@@iterator"],typeof e=="function"?e:null)}var sx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ux=Object.assign,cx={};function Oi(e,n,t){this.props=e,this.context=n,this.refs=cx,this.updater=t||sx}Oi.prototype.isReactComponent={};Oi.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Oi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function dx(){}dx.prototype=Oi.prototype;function Up(e,n,t){this.props=e,this.context=n,this.refs=cx,this.updater=t||sx}var qp=Up.prototype=new dx;qp.constructor=Up;ux(qp,Oi.prototype);qp.isPureReactComponent=!0;var rx=Array.isArray;function Ip(){}var ge={H:null,A:null,T:null,S:null},px=Object.prototype.hasOwnProperty;function Gp(e,n,t){var a=t.ref;return{$$typeof:Vp,type:e,key:n,ref:a!==void 0?a:null,props:t}}function _N(e,n){return Gp(e.type,n,e.props)}function Fp(e){return typeof e=="object"&&e!==null&&e.$$typeof===Vp}function HN(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var ix=/\/+/g;function Hp(e,n){return typeof e=="object"&&e!==null&&e.key!=null?HN(""+e.key):n.toString(36)}function IN(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Ip,Ip):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Bi(e,n,t,a,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Vp:case SN:o=!0;break;case lx:return o=e._init,Bi(o(e._payload),n,t,a,r)}}if(o)return r=r(e),o=a===""?"."+Hp(e,0):a,rx(r)?(t="",o!=null&&(t=o.replace(ix,"$&/")+"/"),Bi(r,n,t,"",function(u){return u})):r!=null&&(Fp(r)&&(r=_N(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(ix,"$&/")+"/")+o)),n.push(r)),1;o=0;var l=a===""?".":a+":";if(rx(e))for(var s=0;s<e.length;s++)a=e[s],i=l+Hp(a,s),o+=Bi(a,n,t,i,r);else if(s=jN(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,i=l+Hp(a,s++),o+=Bi(a,n,t,i,r);else if(i==="object"){if(typeof e.then=="function")return Bi(IN(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return o}function cu(e,n,t){if(e==null)return e;var a=[],r=0;return Bi(e,a,"","",function(i){return n.call(t,i,r++)}),a}function VN(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ox=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function mx(e){var n=ge.T,t={};t.types=n!==null?n.types:null,ge.T=t;try{var a=e(),r=ge.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Ip,ox)}catch(i){ox(i)}finally{n!==null&&t.types!==null&&(n.types=t.types),ge.T=n}}function fx(e){var n=ge.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else mx(fx.bind(null,e))}var UN={map:cu,forEach:function(e,n,t){cu(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return cu(e,function(){n++}),n},toArray:function(e){return cu(e,function(n){return n})||[]},only:function(e){if(!Fp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};I.Activity=ON;I.Children=UN;I.Component=Oi;I.Fragment=kN;I.Profiler=AN;I.PureComponent=Up;I.StrictMode=RN;I.Suspense=DN;I.ViewTransition=LN;I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ge;I.__COMPILER_RUNTIME={__proto__:null,c:function(e){return ge.H.useMemoCache(e)}};I.addTransitionType=fx;I.cache=function(e){return function(){return e.apply(null,arguments)}};I.cacheSignal=function(){return null};I.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=ux({},e.props),r=e.key;if(n!=null)for(i in n.key!==void 0&&(r=""+n.key),n)!px.call(n,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&n.ref===void 0||(a[i]=n[i]);var i=arguments.length-2;if(i===1)a.children=t;else if(1<i){for(var o=Array(i),l=0;l<i;l++)o[l]=arguments[l+2];a.children=o}return Gp(e.type,r,a)};I.createContext=function(e){return e={$$typeof:zN,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:EN,_context:e},e};I.createElement=function(e,n,t){var a,r={},i=null;if(n!=null)for(a in n.key!==void 0&&(i=""+n.key),n)px.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),s=0;s<o;s++)l[s]=arguments[s+2];r.children=l}if(e&&e.defaultProps)for(a in o=e.defaultProps,o)r[a]===void 0&&(r[a]=o[a]);return Gp(e,i,r)};I.createRef=function(){return{current:null}};I.forwardRef=function(e){return{$$typeof:MN,render:e}};I.isValidElement=Fp;I.lazy=function(e){return{$$typeof:lx,_payload:{_status:-1,_result:e},_init:VN}};I.memo=function(e,n){return{$$typeof:BN,type:e,compare:n===void 0?null:n}};I.startTransition=mx;I.unstable_useCacheRefresh=function(){return ge.H.useCacheRefresh()};I.use=function(e){return ge.H.use(e)};I.useActionState=function(e,n,t){return ge.H.useActionState(e,n,t)};I.useCallback=function(e,n){return ge.H.useCallback(e,n)};I.useContext=function(e){return ge.H.useContext(e)};I.useDebugValue=function(){};I.useDeferredValue=function(e,n){return ge.H.useDeferredValue(e,n)};I.useEffect=function(e,n){return ge.H.useEffect(e,n)};I.useEffectEvent=function(e){return ge.H.useEffectEvent(e)};I.useId=function(){return ge.H.useId()};I.useImperativeHandle=function(e,n,t){return ge.H.useImperativeHandle(e,n,t)};I.useInsertionEffect=function(e,n){return ge.H.useInsertionEffect(e,n)};I.useLayoutEffect=function(e,n){return ge.H.useLayoutEffect(e,n)};I.useMemo=function(e,n){return ge.H.useMemo(e,n)};I.useOptimistic=function(e,n){return ge.H.useOptimistic(e,n)};I.useReducer=function(e,n,t){return ge.H.useReducer(e,n,t)};I.useRef=function(e){return ge.H.useRef(e)};I.useState=function(e){return ge.H.useState(e)};I.useSyncExternalStore=function(e,n,t){return ge.H.useSyncExternalStore(e,n,t)};I.useTransition=function(){return ge.H.useTransition()};I.version="19.3.1"});var nn=wn((OC,hx)=>{"use strict";hx.exports=gx()});var bx=wn(du=>{"use strict";var qN=Symbol.for("react.transitional.element"),GN=Symbol.for("react.fragment");function vx(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:qN,type:e,key:a,ref:n!==void 0?n:null,props:t}}du.Fragment=GN;du.jsx=vx;du.jsxs=vx});var S=wn((jC,xx)=>{"use strict";xx.exports=bx()});var Ly=wn(Du=>{"use strict";var cC=Symbol.for("react.transitional.element"),dC=Symbol.for("react.fragment");function Oy(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:cC,type:e,key:a,ref:n!==void 0?n:null,props:t}}Du.Fragment=dC;Du.jsx=Oy;Du.jsxs=Oy});var Mr=wn((SR,jy)=>{"use strict";jy.exports=Ly()});var Br=N(jr(),1),Qy=N(tx(),1);var ln=[{slug:"button",name:"Button",category:"Foundation",status:"existing",summary:"Six variants, three sizes, a loading state and a link-safe class helper.",overview:"The primary action element. Every variant is built from the design tokens, so it follows the theme without extra work. Use `buttonStyles()` when the action is a link and you want the same look on an <a> or Next.js <Link>.",whenToUse:["One primary action per view; everything else is outline or ghost.","Form submits, dialog confirmations and navigation that must look like a button."],angularFile:"button.component.ts",exports:["Button","buttonStyles"],props:[{name:"variant",type:"'primary' | 'secondary' | 'outline' | 'ghost' | 'accent' | 'danger'",defaultValue:"'primary'",description:"Visual style."},{name:"size",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Padding and text size."},{name:"loading",type:"boolean",defaultValue:"false",description:"Shows a spinner and blocks clicks."},{name:"disabled",type:"boolean",defaultValue:"false",description:"Native disabled state, dimmed to 50%."},{name:"...props",type:"ButtonHTMLAttributes",description:"Everything else goes to the underlying <button> \u2014 onClick, type, aria-*."}],accessibility:["Renders a real <button>, so Enter and Space work by default.","focus-visible ring is 2px with an offset, visible on both themes.","aria-busy is set while loading; the spinner is aria-hidden so it is not announced."],childrenLabel:"Save changes",presets:{primary:{variant:"primary",size:"md",radius:"full"},danger:{variant:"danger",size:"md",radius:"full",tone:"danger"},"ghost-sm":{variant:"ghost",size:"sm",radius:"md"}}},{slug:"badge",name:"Badge",category:"Foundation",status:"existing",summary:"Small status label with seven tones and an optional dot.",overview:"Use a badge for state that belongs to an item \u2014 plan, status, category, count. It is not a button and should never be the only way to see important information.",whenToUse:['Status next to a heading: "Active", "Draft", "Paid".',"Category or plan labels on cards and table rows."],angularFile:"badge.component.ts",exports:["Badge"],props:[{name:"variant",type:"'default' | 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'outline'",defaultValue:"'default'",description:"Tone of the badge."},{name:"dot",type:"boolean",defaultValue:"false",description:"Adds a leading status dot in the current colour."}],accessibility:["Text carries the meaning; colour is decorative reinforcement only.","Do not rely on the dot alone \u2014 pair it with a word."],childrenLabel:"Active",presets:{success:{variant:"success",dot:!0},outline:{variant:"outline",dot:!1}}},{slug:"card",name:"Card",category:"Foundation",status:"existing",summary:"Surface with header, title, description, content and footer parts.",overview:"The container used across the site for features, pricing and project tiles. `interactive` adds the hover lift for cards that link somewhere; leave it off for static content so the page does not suggest a click that does nothing.",whenToUse:["Grouping related content that can be scanned as one unit.","Grids of features, plans, products or projects."],angularFile:"card.component.ts",exports:["Card","CardHeader","CardTitle","CardDescription","CardContent","CardFooter"],props:[{name:"interactive",type:"boolean",defaultValue:"false",description:"Hover lift and border highlight."},{name:"...props",type:"HTMLAttributes<HTMLDivElement>",description:"Passed to the outer div."}],accessibility:["Card is a plain div \u2014 keep the heading inside it a real heading (h2/h3) to preserve the outline.","If the whole card is a link, wrap the title in the anchor rather than making the div clickable."],presets:{featured:{radius:"lg",padding:"lg",elevation:"md",tone:"surface"},compact:{radius:"md",padding:"sm",elevation:"none",tone:"surface-muted"}}},{slug:"avatar",name:"Avatar",category:"Foundation",status:"existing",summary:"Image with an initials fallback and an optional status dot.",overview:"Falls back to initials when no image is set or the image fails to load, so a broken URL never leaves a hole in the layout. Sizes are fixed so rows of avatars stay aligned.",whenToUse:["Account menus, comments, assignee columns, team lists.","Anything where a person is identified repeatedly."],client:!0,angularFile:"avatar.component.ts",exports:["Avatar"],props:[{name:"src",type:"string",description:"Image URL. Falls back to initials when empty or on error."},{name:"name",type:"string",description:"Full name; the first two words become the initials."},{name:"alt",type:"string",description:"Alt text. Defaults to the name."},{name:"size",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"32px, 40px or 56px."},{name:"tone",type:"'primary' | 'accent' | 'muted'",defaultValue:"'primary'",description:"Background tone of the initials fallback."},{name:"status",type:"'online' | 'away' | 'offline'",description:"Adds a status dot with a surface ring."}],accessibility:["The image gets an alt attribute from `alt` or `name`.","The initials are hidden from screen readers when a name is provided, so the name is not read twice.","The status dot carries an aria-label \u2014 do not use it as the only status indicator."]},{slug:"separator",name:"Separator",category:"Foundation",status:"existing",summary:"Horizontal or vertical rule, optionally with a centred label.",overview:'A hairline in the border colour. The labelled form is for splitting two groups of actions or two sign-in options ("or").',whenToUse:["Between groups of fields in a long form.",'Between "continue with email" and OAuth buttons.'],angularFile:"separator.component.ts",exports:["Separator"],props:[{name:"orientation",type:"'horizontal' | 'vertical'",defaultValue:"'horizontal'",description:"Direction of the rule."},{name:"label",type:"string",description:"Centred label; only used for horizontal separators."}],accessibility:['Renders role="separator" with the matching aria-orientation.']},{slug:"container",name:"Container",category:"Layout",status:"new",since:"0.2.0",summary:"Width-constrained page column with gutter, max-width and vertical rhythm props.",overview:"Every page needs one column that stops growing. `Container` is that column: a max width from a named scale, a responsive gutter, optional vertical padding and an optional centred or left-aligned position. It is fifteen lines of code and it removes a hundred hand-typed `max-w-6xl mx-auto px-4` strings.",whenToUse:["Every page shell, at the top of the content column.","Wrapping a section that must not exceed the reading width.","As 'main' or 'article' through the `as` prop, once per page."],client:!1,angularFile:"container.component.ts",exports:["Container"],props:[{name:"size",type:"'prose' | 'content' | 'page' | 'wide' | 'full'",defaultValue:"'page'",description:"Max width from the scale: max-w-2xl, 4xl, 6xl, screen-2xl, none."},{name:"maxWidth",type:"number | string",description:"Escape hatch: an exact max width. A number is pixels. Wins over size."},{name:"gutter",type:"'none' | 'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Horizontal padding: 0, 16, 24, 40 px."},{name:"paddingY",type:"'none' | 'sm' | 'md' | 'lg' | 'xl'",defaultValue:"'none'",description:"Vertical padding: 0, 16, 32, 48, 80 px."},{name:"center",type:"boolean",defaultValue:"true",description:"Centres the column with mx-auto."},{name:"as",type:"React.ElementType",defaultValue:"'div'",description:"Render as main, section, article, \u2026"},{name:"className",type:"string",defaultValue:"''",description:"Appended last."},{name:"...props",type:"HTMLAttributes<HTMLDivElement>",description:"Everything else goes to the rendered element \u2014 id, aria-*, tabIndex."}],accessibility:["No ARIA needed. The only decision is the element: use as='main' once per page.","If the container is main, give it tabIndex={-1} so a skip link can move focus into it."],notes:["A max-w- class and an inline maxWidth can disagree; the escape prop wins, by design.","Gutters on a full-bleed hero must be applied inside the hero, not on the container that wraps it.","Never nest two containers \u2014 the inner one wins and the outer does nothing."],presets:{page:{size:"page",gutter:"md",paddingY:"none",center:!0},prose:{size:"prose",gutter:"sm",paddingY:"lg",center:!0},dashboard:{size:"wide",gutter:"lg",paddingY:"md",center:!0}}},{slug:"breadcrumbs",name:"Breadcrumbs",category:"Layout",status:"new",since:"0.2.0",summary:"Hierarchy trail with a collapse for long paths and a proper nav landmark.",overview:"A small component with one subtle job: show where you are, and let the user go back up. The last item is the current page and is not a link. When the trail is longer than `maxItems`, the middle collapses to an ellipsis button that reveals the hidden steps on click.",whenToUse:["Any page three or more levels deep.","Detail pages reached from a list.","Inside a PageHeader, which passes its breadcrumbs straight through."],client:!0,angularFile:"breadcrumbs.component.ts",exports:["Breadcrumbs","BreadcrumbItem"],props:[{name:"items",type:"BreadcrumbItem[]",defaultValue:"[]",description:"Trail, root first: label plus an optional href. Omit href on the last item."},{name:"maxItems",type:"number",defaultValue:"4",description:"Beyond this the middle collapses to an ellipsis button."},{name:"separator",type:"'chevron' | 'slash' | 'dot'",defaultValue:"'chevron'",description:"Glyph between items; decorative and aria-hidden."},{name:"size",type:"'sm' | 'md'",defaultValue:"'sm'",description:"Text size: 12 or 14 px."},{name:"className",type:"string",defaultValue:"''",description:"Appended last."},{name:"...props",type:"HTMLAttributes<HTMLElement>",description:"Everything else goes to the root <nav>."}],accessibility:['Root is a <nav aria-label="Breadcrumb"> with an ordered list, so the hierarchy and the step count are announced.',"The last item is plain text with aria-current='page' and is not a link.","Separators are aria-hidden; the ellipsis is a real button with a label such as 'Show 3 hidden breadcrumbs'.","Every link has a 2px focus-visible ring in --ring."],notes:["The spec header calls this a server component, but collapsing a long trail needs state, so the file is 'use client' (as the spec's own code listing shows).","With no items the component renders nothing \u2014 a trail of one item is noise.","Labels are truncated at 16rem so a long path never forces a horizontal scroll at 360 px."],dataShape:"export type BreadcrumbItem = { label: string; href?: string };",presets:{default:{maxItems:4,separator:"chevron",size:"sm"},slash:{maxItems:4,separator:"slash",size:"md"},long:{maxItems:2,separator:"chevron",size:"sm"}}},{slug:"input",name:"Input",category:"Forms",status:"existing",summary:"Text field with focus ring, error state and optional inline icons.",overview:"A styled native input \u2014 no wrapper state, no custom keyboard handling. Pair it with Label and a helper line, and use `invalid` to paint the error state and set aria-invalid together.",whenToUse:["Single-line text, email, password, search and tel fields.","Anywhere a native input is enough \u2014 which is most of the time."],angularFile:"input.component.ts",exports:["Input"],props:[{name:"invalid",type:"boolean",defaultValue:"false",description:"Error border and ring; sets aria-invalid."},{name:"startIcon",type:"ReactNode",description:"Rendered inside the field, left of the text."},{name:"endIcon",type:"ReactNode",description:"Rendered inside the field, right of the text."},{name:"...props",type:"InputHTMLAttributes",description:"type, placeholder, value, onChange and so on."}],accessibility:["Always connect a <Label htmlFor> and, for errors, a line with aria-describedby.","aria-invalid is set automatically when `invalid` is true.","The focus ring is 2px and never removed."],presets:{default:{size:"md",radius:"md"},compact:{size:"sm",radius:"sm"},invalid:{size:"md",radius:"md",invalid:!0}}},{slug:"textarea",name:"Textarea",category:"Forms",status:"existing",summary:"Multi-line field that resizes vertically but not horizontally.",overview:"Same visual language as Input, with `resize-y` so a long message cannot break the layout by dragging sideways.",whenToUse:["Messages, notes, descriptions, anything longer than one line."],angularFile:"textarea.component.ts",exports:["Textarea"],props:[{name:"rows",type:"number",defaultValue:"4",description:"Initial visible height."},{name:"invalid",type:"boolean",defaultValue:"false",description:"Error border and ring."},{name:"...props",type:"TextareaHTMLAttributes",description:"Passed to the textarea."}],accessibility:["Pair with a Label and describe limits in visible text, not only in maxlength.","aria-invalid is set when `invalid` is true."]},{slug:"select",name:"Select",category:"Forms",status:"existing",summary:"Styled native select \u2014 mobile pickers and keyboard support included.",overview:"Deliberately a native <select>. It submits with forms, opens the OS picker on mobile and needs no focus trap. For filtering with search, use a command palette pattern instead.",whenToUse:["Five or more mutually exclusive options.","Country, plan, category, sort order."],angularFile:"select.component.ts",exports:["Select"],props:[{name:"options",type:"SelectOption[]",description:"label / value / disabled objects."},{name:"placeholder",type:"string",description:"Rendered as an empty first option."},{name:"invalid",type:"boolean",defaultValue:"false",description:"Error border and ring."},{name:"...props",type:"SelectHTMLAttributes",description:"value, onChange, name, required."}],accessibility:["Native select: arrow keys, type-ahead and screen reader support come from the browser.","The chevron is aria-hidden and pointer-events-none so it never blocks the click."]},{slug:"switch",name:"Switch",category:"Forms",status:"existing",summary:"On/off toggle that applies immediately, with label and description.",overview:"Use a switch for settings that take effect as soon as they are flipped. If the change needs a Save button, use a checkbox instead \u2014 the control should match the behaviour.",whenToUse:["Preferences: notifications, dark mode, auto-renew.","Admin toggles where the change is applied instantly."],client:!0,angularFile:"switch.component.ts",exports:["Switch"],props:[{name:"checked",type:"boolean",description:"Controlled value."},{name:"defaultChecked",type:"boolean",defaultValue:"false",description:"Uncontrolled initial value."},{name:"onCheckedChange",type:"(checked: boolean) => void",description:"Fires with the next value."},{name:"label",type:"string",description:"Visible label next to the control."},{name:"description",type:"string",description:"Muted second line."},{name:"size",type:"'sm' | 'md'",defaultValue:"'md'",description:"Track and knob size."}],accessibility:['role="switch" with aria-checked, so screen readers announce on/off rather than pressed.',"Reachable and operable with Space and Enter; the focus ring is visible.","The label is rendered outside the button \u2014 pass aria-label if you use the control without a visible label."]},{slug:"checkbox",name:"Checkbox",category:"Forms",status:"existing",summary:"Custom-painted checkbox with label, description and indeterminate state.",overview:'A real <input type="checkbox"> with `appearance-none` and a painted tick, so forms, labels and keyboard behaviour keep working while the look matches the theme. `indeterminate` is for "select all" headers.',whenToUse:["Multi-select lists and filters.",'Consent and "remember me" rows where nothing happens until submit.'],client:!0,angularFile:"checkbox.component.ts",exports:["Checkbox"],props:[{name:"label",type:"string",description:"Clickable label text."},{name:"description",type:"string",description:"Muted second line."},{name:"indeterminate",type:"boolean",defaultValue:"false",description:"Shows a dash instead of a tick."},{name:"...props",type:"InputHTMLAttributes",description:"checked, defaultChecked, onChange, name, value."}],accessibility:["Native checkbox semantics are preserved \u2014 no ARIA to get wrong.","The label is tied to the input with htmlFor/id generated by useId.","The tick SVG is aria-hidden; state is exposed by the input itself."]},{slug:"label",name:"Label",category:"Forms",status:"existing",summary:"Form label with a required marker and an optional right-side hint.",overview:"A small component that keeps every field label consistent: same size, same weight, required asterisk in the danger colour, and a muted hint aligned to the right.",whenToUse:["Every form field.","Section labels inside long forms."],angularFile:"label.component.ts",exports:["Label"],props:[{name:"required",type:"boolean",defaultValue:"false",description:"Appends a red asterisk."},{name:"hint",type:"string",description:"Muted text aligned to the right."},{name:"htmlFor",type:"string",description:"Id of the field it labels."}],accessibility:["Always point htmlFor at the field id.","The asterisk is aria-hidden \u2014 also set `required` on the input so assistive tech knows."],childrenLabel:"Work email",presets:{required:{required:!0}}},{slug:"text-input",name:"Text Input",category:"Forms",status:"existing",summary:"Text field with character filtering, casing transforms, a counter and a clear button.",overview:'The field you reach for most often. `allowed` drops characters that should never reach your state (letters only for a name, digits only for a PIN), and `transform` fixes casing as the user types \u2014 so "vivek chaudhary" becomes "Vivek Chaudhary" without a separate cleanup pass. Everything else is the same visual language as Input, with label, hint and error built in.',whenToUse:['Names and places: allowed="alpha" with transform="capitalize-words".','Codes, PINs and OTPs: allowed="digits" with maxLength and showCount.',"Any text field that also needs a label, a helper line and an error message in one component."],client:!0,angularFile:"text-input.component.ts",exports:["TextInput"],props:[{name:"label / hint / error",type:"string",description:"Built-in field chrome. Error also switches the control to its invalid style."},{name:"allowed",type:"'any' | 'alpha' | 'alphanumeric' | 'digits'",defaultValue:"'any'",description:"Characters kept while typing."},{name:"transform",type:"'none' | 'upper' | 'lower' | 'capitalize-words' | 'trim'",defaultValue:"'none'",description:"Casing applied on every keystroke."},{name:"value / defaultValue / onValueChange",type:"string / string / (value: string) => void",description:"Controlled or uncontrolled. The callback always receives the cleaned value."},{name:"maxLength / showCount",type:"number / boolean",description:'Hard limit, and an optional "12 / 60" counter.'},{name:"clearable",type:"boolean",defaultValue:"false",description:"Adds a clear button once there is a value."},{name:"size",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Control height and text size."}],accessibility:['The label is tied to the input with a generated id; the error line is announced with role="alert".',"aria-invalid is set from `error` or `invalid` \u2014 no need to remember it separately.","Filtering happens on input, so the value never briefly contains characters you would have to reject later."]},{slug:"number-input",name:"Number Input",category:"Forms",status:"existing",summary:"Integer or float field with min/max clamping, decimals, steppers and grouped thousands.",overview:'Keeps the raw string while you type \u2014 so "12.", "-" and "0.5" are all typeable \u2014 then normalises on blur: clamps to min/max, rounds to the number of decimals you asked for, and re-groups thousands. `decimals={0}` is an integer field, `decimals={2}` a float field. Arrow keys and the optional stepper buttons move by `step`.',whenToUse:["Quantities and counts: decimals={0}, min={0}, stepper.","Rates, weights and measurements: decimals={2} or {3}.","Large figures where grouping helps: thousandSeparator with Indian grouping."],client:!0,angularFile:"number-input.component.ts",exports:["NumberInput"],props:[{name:"decimals",type:"number",defaultValue:"0",description:"Digits after the point. 0 makes it an integer field."},{name:"min / max",type:"number",description:"Bounds applied on blur and to the stepper."},{name:"step",type:"number",defaultValue:"1",description:"Amount added by the stepper buttons and arrow keys."},{name:"allowNegative",type:"boolean",defaultValue:"false",description:"Allows a leading minus."},{name:"thousandSeparator / indianGrouping",type:"boolean / boolean",defaultValue:"false / true",description:"Groups digits while the field is not focused."},{name:"stepper",type:"boolean",defaultValue:"false",description:"Shows \u2212 and + buttons."},{name:"prefix / suffix",type:"string",description:'Unit shown inside the field, e.g. "kg" or "%".'},{name:"onValueChange",type:"(value: number | null) => void",description:"Receives a number, or null when the field is empty."}],accessibility:['inputMode="numeric" or "decimal" opens the right keypad on mobile.',"Arrow Up and Arrow Down step the value, matching native number inputs.",'Stepper buttons are tabindex="-1" so they do not add two stops to the tab order.'],notes:['The value is only clamped on blur, so typing "150" into a max-100 field is not fought keystroke by keystroke.']},{slug:"currency-input",name:"Currency Input",category:"Forms",status:"existing",summary:"Money field \u2014 two decimals, grouped thousands and a currency symbol.",overview:"A NumberInput with the settings that are almost always right for money: two decimals, Indian grouping, no negatives, and the symbol rendered inside the field. Pass `symbol` for a different currency and `allowNegative` for refunds or adjustments.",whenToUse:["Invoice amounts, salaries, budgets and expense lines.","Anywhere a plain number field would let someone type three decimals or a stray letter."],client:!0,angularFile:"currency-input.component.ts",exports:["CurrencyInput"],props:[{name:"symbol",type:"string",defaultValue:"'\u20B9'",description:"Currency symbol shown inside the field."},{name:"decimals",type:"number",defaultValue:"2",description:"Digits after the decimal point."},{name:"allowNegative",type:"boolean",defaultValue:"false",description:"Allows a minus for refunds and adjustments."},{name:"label / hint / error",type:"string",description:"Inherited from NumberInput."},{name:"onValueChange",type:"(value: number | null) => void",description:"Receives the parsed amount."}],accessibility:["The symbol is decorative; the accessible name comes from the label.","Grouped thousands are only shown while the field is blurred, so the caret never jumps mid-typing."]},{slug:"phone-input",name:"Phone Input",category:"Forms",status:"existing",summary:"Ten-digit mobile field with a country code and live grouping.",overview:"Digits only, capped at ten, shown as 98765 43210 while typing, with the country code as a fixed prefix. The value handed back is the raw ten digits \u2014 what a backend usually stores \u2014 while the display stays readable.",whenToUse:["Sign-up, OTP and enquiry forms for Indian numbers.","Anywhere a phone number is captured and later used for SMS."],client:!0,angularFile:"phone-input.component.ts",exports:["PhoneInput"],props:[{name:"countryCode",type:"string",defaultValue:"'+91'",description:"Prefix shown on the left."},{name:"length",type:"number",defaultValue:"10",description:"Digits accepted after the prefix."},{name:"value / defaultValue / onValueChange",type:"string / string / (digits: string) => void",description:"The callback receives ten raw digits."},{name:"label / hint / error",type:"string",description:"Built-in field chrome."}],accessibility:['type="tel" and inputMode="numeric" give the phone keypad and the right autofill.',"The country code is plain text next to the field, so screen readers read it once."]},{slug:"password-input",name:"Password Input",category:"Forms",status:"existing",summary:"Password field with a show/hide toggle and an optional strength meter.",overview:"A password field that lets people check what they typed, which is the single biggest cause of failed sign-ups. The strength meter is a hint computed from length and character variety \u2014 it is not a policy, and the real rules belong on the server.",whenToUse:["Sign-in and sign-up forms.","Password reset, where a visible toggle matters most."],client:!0,angularFile:"password-input.component.ts",exports:["PasswordInput"],props:[{name:"showStrength",type:"boolean",defaultValue:"false",description:"Shows a five-step strength meter under the field."},{name:"autoComplete",type:"string",defaultValue:"'current-password'",description:'Use "new-password" on sign-up so managers offer a generated password.'},{name:"value / defaultValue / onValueChange",type:"string / string / (value: string) => void",description:"Controlled or uncontrolled."},{name:"label / hint / error",type:"string",description:"Built-in field chrome."}],accessibility:["The toggle is a button with aria-pressed and a label that changes between Show and Hide.","The strength meter is decorative; the text label carries the meaning."],notes:["The meter is a heuristic. Enforce length, breach checks and reuse rules on the server."]},{slug:"alert",name:"Alert",category:"Feedback",status:"existing",summary:"Inline message with info, success, warning and danger tones.",overview:"For messages that belong in the flow of the page: form-level errors, billing warnings, empty-state explanations. For anything that interrupts, use Dialog instead.",whenToUse:["Validation summary at the top of a form.","A short, persistent note next to the thing it is about."],angularFile:"alert.component.ts",exports:["Alert","AlertTitle","AlertDescription"],props:[{name:"variant",type:"'info' | 'success' | 'warning' | 'danger'",defaultValue:"'info'",description:"Tone and icon."},{name:"icon",type:"boolean",defaultValue:"true",description:"Set to false to hide the leading icon."}],accessibility:['Danger alerts get role="alert" and are announced immediately; the other tones use role="status" (polite).',"The icon is aria-hidden \u2014 the title text must say what happened."]},{slug:"dialog",name:"Dialog",category:"Feedback",status:"existing",summary:"Modal with backdrop, Escape to close and scroll lock.",overview:"A focused interruption: confirmations, short forms, destructive actions. It locks body scroll while open, closes on Escape or backdrop click, and moves focus into the panel. For side panels use a Sheet pattern instead.",whenToUse:["Destructive confirmations.","Short forms that should not lose the page context."],client:!0,angularFile:"dialog.component.ts",exports:["Dialog","DialogTrigger","DialogContent","DialogHeader","DialogTitle","DialogDescription","DialogFooter","DialogClose"],props:[{name:"open / defaultOpen / onOpenChange",type:"boolean / boolean / (open: boolean) => void",description:"Controlled or uncontrolled visibility."},{name:"dismissOnBackdrop",type:"boolean",defaultValue:"true",description:"DialogContent: close when the backdrop is clicked."},{name:"className",type:"string",description:"Width and padding of the panel."}],notes:["This implementation focuses the panel but does not trap Tab inside it. If your dialog has many focusable elements, add a focus trap (or use <dialog> with showModal) before shipping."],accessibility:['role="dialog" and aria-modal="true", labelled by DialogTitle through a generated id.',"Escape closes it; the close button has an aria-label.","Body scroll is restored on unmount."]},{slug:"tooltip",name:"Tooltip",category:"Feedback",status:"existing",summary:"CSS-only hint on hover and keyboard focus \u2014 no JavaScript state.",overview:"A span with a group-hover and group-focus-within reveal. Because it is CSS only, it costs nothing at runtime and works inside server components. It is a hint, never the only place information exists.",whenToUse:["Naming an icon-only button.","Explaining a truncated value or a disabled action."],angularFile:"tooltip.directive.ts",exports:["Tooltip"],props:[{name:"label",type:"string",description:"Tooltip text. Keep it to one line."},{name:"side",type:"'top' | 'bottom' | 'left' | 'right'",defaultValue:"'top'",description:"Placement relative to the child."},{name:"children",type:"ReactElement",description:"A single focusable element."}],accessibility:["Shows on :focus-within, so keyboard users get it too.",'role="tooltip" on the bubble.',"Never put essential information only in a tooltip \u2014 touch devices cannot hover."]},{slug:"progress",name:"Progress",category:"Feedback",status:"existing",summary:"Determinate bar with five tones and an optional value label.",overview:"Shows how far along a known-length task is: uploads, onboarding, quota usage. For unknown duration, use Skeleton or a spinner instead.",whenToUse:["File uploads and multi-step wizards.","Quota and usage meters."],angularFile:"progress.component.ts",exports:["Progress"],props:[{name:"value",type:"number",description:"Current value, clamped to 0\u2026max."},{name:"max",type:"number",defaultValue:"100",description:"Upper bound."},{name:"tone",type:"'primary' | 'accent' | 'success' | 'warning' | 'danger'",defaultValue:"'primary'",description:"Bar colour."},{name:"showValue",type:"boolean",defaultValue:"false",description:"Shows the percentage on the right."},{name:"label",type:"string",description:"Visible label and accessible name."},{name:"size",type:"'sm' | 'md'",defaultValue:"'md'",description:"Bar height."}],accessibility:['role="progressbar" with aria-valuenow / valuemin / valuemax.',"Give it a label \u2014 a bare bar tells a screen reader user nothing."]},{slug:"skeleton",name:"Skeleton",category:"Feedback",status:"existing",summary:"Loading placeholder with block, text, circle and card shapes.",overview:"Match the skeleton to the shape of the content that is coming, so the layout does not jump when data arrives. Prefer a skeleton over a spinner when the final layout is known.",whenToUse:["First load of a card, table or profile block.","Anywhere layout shift would be visible."],angularFile:"skeleton.component.ts",exports:["Skeleton","SkeletonText"],props:[{name:"variant",type:"'block' | 'text' | 'circle' | 'card'",defaultValue:"'block'",description:"Preset shape."},{name:"lines",type:"number",description:"SkeletonText: number of text lines."},{name:"className",type:"string",description:"Override width and height."}],accessibility:["aria-hidden on every placeholder, so screen readers skip the noise.",'Announce loading state in text once per region, e.g. aria-live="polite" "Loading invoices\u2026".']},{slug:"accordion",name:"Accordion",category:"Navigation",status:"existing",summary:"Collapsible panels, single or multiple open, with proper ARIA wiring.",overview:"Each trigger is a real button with aria-expanded and aria-controls pointing at the panel. Panels use the `hidden` attribute rather than max-height animation, so collapsed content is genuinely removed from the accessibility tree and from find-in-page.",whenToUse:["FAQ sections and long policy pages.","Progressive disclosure of secondary detail inside a form."],client:!0,angularFile:"accordion.component.ts",exports:["Accordion","AccordionItem"],props:[{name:"type",type:"'single' | 'multiple'",defaultValue:"'single'",description:"Whether several panels can stay open."},{name:"defaultValue",type:"string | string[]",description:"Panel value(s) open on first render."},{name:"value / onValueChange",type:"string | string[] / (value: string[]) => void",description:"Controlled mode."},{name:"title",type:"ReactNode",description:"AccordionItem: trigger text."},{name:"subtitle",type:"string",description:"AccordionItem: muted second line in the trigger."},{name:"disabled",type:"boolean",defaultValue:"false",description:"AccordionItem: blocks the trigger."}],accessibility:['Trigger is a <button> with aria-expanded; panel has role="region" and a generated id.',"Collapsed panels are hidden, so they are skipped by screen readers and page search.","The chevron rotates but is decorative \u2014 state is conveyed by aria-expanded."]},{slug:"tabs",name:"Tabs",category:"Navigation",status:"existing",summary:"Segmented control that swaps one panel of content for another.",overview:"Built on the tablist / tab / tabpanel pattern with roving tabindex: only the active tab is in the tab order, and inactive panels are not rendered at all.",whenToUse:["Two to five views of the same object (Overview, Billing, Team).","Switching code samples by language."],client:!0,angularFile:"tabs.component.ts",exports:["Tabs","TabsList","TabsTrigger","TabsContent"],props:[{name:"defaultValue",type:"string",description:"Active tab on first render."},{name:"value / onValueChange",type:"string / (value: string) => void",description:"Controlled mode."},{name:"value",type:"string",description:"TabsTrigger / TabsContent: the tab this element belongs to."}],accessibility:['role="tablist" / "tab" / "tabpanel" with aria-selected and aria-controls.',"Roving tabindex keeps Tab moving between groups, not between tabs.","Add arrow-key handling if your tabs are the main navigation of a page."]},{slug:"dropdown-menu",name:"Dropdown Menu",category:"Navigation",status:"existing",summary:"Action menu with sections, shortcuts, destructive items and keyboard support.",overview:'A small menu anchored to a trigger: row actions in a table, an account menu, a "more" button. Items can be plain actions, links or destructive actions, and can be grouped under headings with dividers. Escape closes it, arrow keys move between items, and a click outside dismisses it.',whenToUse:["Row actions in a table when there are more than two.","Account and settings menus in a header.",'Any "More" button that would otherwise become a row of links.'],client:!0,angularFile:"dropdown-menu.component.ts",exports:["DropdownMenu"],props:[{name:"trigger",type:"ReactElement",description:"The element that opens the menu. Receives the click handler and ARIA attributes."},{name:"items",type:"DropdownItem[]",description:"Flat list: label, onClick, href, icon, danger, disabled, separatorBefore, shortcut."},{name:"sections",type:"DropdownSection[]",description:"Grouped items with an optional heading."},{name:"align",type:"'start' | 'end'",defaultValue:"'end'",description:"Which edge of the trigger the menu lines up with."},{name:"width",type:"string",defaultValue:"'w-52'",description:"Tailwind width class for the panel."}],accessibility:['role="menu" / role="menuitem" with aria-haspopup and aria-expanded on the trigger.',"Escape closes the menu; Arrow Up and Arrow Down cycle through the enabled items.","Disabled items stay in the DOM with aria-disabled so the menu does not reflow."]},{slug:"table",name:"Table",category:"Data",status:"existing",summary:"Semantic table with sticky-looking header, row hover and horizontal scroll.",overview:"Thin wrappers over the real table elements so headers, captions and row semantics survive. The outer div scrolls horizontally on small screens instead of squashing the columns.",whenToUse:["Comparable records: invoices, users, plans, runs.","Anything with more than three columns of the same type."],angularFile:"table.component.ts",exports:["Table","TableHeader","TableBody","TableRow","TableHead","TableCell","TableCaption"],props:[{name:"className",type:"string",description:"Merged onto the element for column widths and alignment."},{name:"...props",type:"HTMLAttributes",description:"Standard table attributes."}],accessibility:["Real <table>/<thead>/<th> structure \u2014 use TableHead for header cells, never styled divs.","Add TableCaption or an aria-label so the table has a name.","Horizontal scrolling keeps the DOM order intact for screen readers."]},{slug:"data-table",name:"Data Table",category:"Data",status:"existing",summary:"Table driven by columns and rows, with sorting, paging, loading rows and a row-action menu.",overview:"Pass `columns` and `data` and you get a table: headers, alignment, currency and date formatting, badges, click-to-sort, client-side paging, skeleton rows while loading and an empty state. Add `actions` and the last column is built for you \u2014 inline buttons for one or two actions, a dropdown menu for more. When you need markup the props cannot express, `render` per column or the plain Table primitives are still there.",whenToUse:["Any list of records with more than three comparable fields.","Admin screens where rows need edit, view and delete actions.","Screens that load data, where skeleton rows avoid a layout jump."],client:!0,angularFile:"data-table.component.ts",exports:["DataTable"],props:[{name:"columns",type:"DataTableColumn[]",description:"key, header, align, width, sortable, type (text | number | currency | date | badge), render, badgeTones, hideBelow."},{name:"data",type:"T[]",description:"Row objects. Keys in `columns` are read from these."},{name:"rowKey",type:"string | (row: T) => string | number",description:"Stable key per row; falls back to the index."},{name:"actions",type:"DataTableAction[]",description:"label, onClick(row), icon, danger, disabled(row), hidden(row)."},{name:"actionsVariant",type:"'auto' | 'inline' | 'menu'",defaultValue:"'auto'",description:"Buttons for 1\u20132 actions, a menu beyond that."},{name:"renderActions",type:"(row: T) => ReactNode",description:"Replaces the whole actions cell."},{name:"sortable / defaultSort",type:"boolean / { key, direction }",description:"Enables click-to-sort on columns marked sortable."},{name:"pageSize",type:"number",description:'Client-side paging with a "showing x\u2013y of n" footer.'},{name:"loading / loadingRows / empty",type:"boolean / number / ReactNode",description:"Skeleton rows, and what to show when there are no records."},{name:"striped / dense / hoverable / stickyHeader",type:"boolean",description:"Density and emphasis options."},{name:"onRowClick",type:"(row: T) => void",description:"Makes the whole row clickable."},{name:"caption / footer",type:"string / ReactNode",description:"Table caption and a line under the table."}],accessibility:['Real table semantics: <th scope="col">, aria-sort on the sorted column, and a caption.',"Sorting is a real button inside the header cell, so it is keyboard operable.","Loading rows are skeletons marked aria-hidden, so a screen reader is not read a table of empty cells."],notes:["Paging and sorting are client-side \u2014 correct for a few thousand rows. For larger datasets, sort and page on the server and pass the page of rows in."]},{slug:"hero",name:"Hero",category:"Marketing",status:"new",since:"0.2.0",summary:"Above-the-fold block: eyebrow, headline, subline, two actions, media and social proof.",overview:'The top of a landing page in one component with slots: an eyebrow, an h1, a subline, a primary and a secondary action, a media slot and a row of logos or avatars as proof. Alignment, media position, background treatment and size are props, so the same block covers a split launch page and a centred announcement. `mediaPosition="none"` hides the media slot even when `media` is passed.',whenToUse:["The top of a marketing page, a product launch or a feature landing page.","One hero per page \u2014 it owns the page's only h1.","Not inside an app; that is a Page Header."],client:!1,angularFile:"hero.component.ts",exports:["Hero"],props:[{name:"eyebrow",type:"string",description:"Small label above the headline. Rendered as a paragraph, not a heading."},{name:"title",type:"string",description:"The headline. Rendered as the page's only h1. Required."},{name:"description",type:"string",description:"Subline under the headline, two lines maximum."},{name:"primaryAction",type:"React.ReactNode",description:"Main call to action, usually a Button."},{name:"secondaryAction",type:"React.ReactNode",description:"Quiet second action."},{name:"media",type:"React.ReactNode",description:"Screenshot, video or illustration."},{name:"proof",type:"React.ReactNode",description:"Logos, avatars or a rating line."},{name:"align",type:"'left' | 'center'",defaultValue:"'left'",description:"Text alignment."},{name:"mediaPosition",type:"'right' | 'bottom' | 'none'",defaultValue:"'right'",description:"Where the media sits. 'none' hides the slot."},{name:"tone",type:"'background' | 'surface' | 'gradient'",defaultValue:"'background'",description:"Background treatment."},{name:"size",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Vertical padding and headline scale, bridged through --hero-pad and --hero-title."},{name:"className",type:"string",defaultValue:"''",description:"Appended last so it wins."},{name:"...props",type:"HTMLAttributes<HTMLElement>",description:"Everything else goes to the root <section> \u2014 id, aria-*, data-*."}],accessibility:["One h1 per page and this is it; the eyebrow is a paragraph, not a heading.","Text stays left-aligned by default \u2014 centred paragraphs over three lines are hard to read.","The media slot needs real alt text, or aria-hidden when it is decorative.","Buttons in the action row are in reading order: primary first."],notes:["A gradient built from a token with an alpha modifier needs the token to be a plain colour; the gradient uses color-mix over var(--primary), so do not override --primary with an rgba string.","Do not stack two heroes on one page; the second one has no h1 to give.","Large display type must not overflow: text-balance plus a max width keeps headlines to three lines."],presets:{split:{align:"left",mediaPosition:"right",tone:"background",size:"md"},centered:{align:"center",mediaPosition:"bottom",tone:"gradient",size:"lg"},stacked:{align:"left",mediaPosition:"none",tone:"surface",size:"sm"}}},{slug:"pricing-card",name:"Pricing Card",category:"Marketing",status:"new",since:"0.2.0",summary:"Plan card with price, period, a feature list that marks included and missing rows, and a CTA.",overview:"One plan: name, price, period, a short pitch, a feature list that distinguishes included from missing, and a call to action. The featured plan gets a ring and a badge from one prop, so three cards on a page stay in sync. `current` marks the plan the user is already on, in words as well as colour.",whenToUse:["Pricing pages with two to four plans.","Upgrade screens inside an app.","More than four plans \u2014 group them or use a comparison table instead."],client:!1,angularFile:"pricing-card.component.ts",exports:["PricingCard","PricingFeature"],props:[{name:"name",type:"string",description:"Plan name. Rendered as an h3. Required."},{name:"price",type:"string | number",description:"Amount, pre-formatted or numeric. Required."},{name:"period",type:"string",defaultValue:"'/month'",description:"Billing period suffix. Pass an empty string to hide it."},{name:"originalPrice",type:"string",description:"Strike-through price for a discount."},{name:"description",type:"string",description:"One line under the name."},{name:"features",type:"PricingFeature[]",defaultValue:"[]",description:"Feature rows. A row with included: false renders a muted cross."},{name:"cta",type:"React.ReactNode",description:"The action, usually a Button."},{name:"footnote",type:"string",description:"Small line under the CTA."},{name:"featured",type:"boolean",defaultValue:"false",description:"Ring, badge and a raised shadow."},{name:"badge",type:"string",defaultValue:"'Popular'",description:"Text of the featured badge."},{name:"current",type:"boolean",defaultValue:"false",description:"Marks the plan the user is on."},{name:"radius",type:"'none' | 'md' | 'lg' | 'xl' | number",defaultValue:"'xl'",description:"Corner rounding, bridged through --pc-radius."},{name:"className",type:"string",defaultValue:"''",description:"Appended last so it wins."},{name:"...props",type:"HTMLAttributes<HTMLDivElement>",description:"Everything else goes to the root div."}],accessibility:["The feature list marks inclusion with a glyph and a muted colour, never colour alone.","The badge is positioned outside the flow, so the card's reading order is unchanged.","'Current plan' is stated in words; its CTA should read 'Manage' or be disabled.","The price sits in its own element, so a screen reader reads it as one value."],notes:["A strike-through price without the discounted one in the same row reads as a mistake.","Keep the feature order identical across cards so they can be compared.","The featured ring is a ring, not a wider border, so the card does not shift by a pixel."],dataShape:`export type PricingFeature = {
  label: string;
  included?: boolean; // false renders a muted cross
  note?: string;      // e.g. 'up to 5 seats'
}`,presets:{standard:{featured:!1,current:!1,radius:"xl"},highlight:{featured:!0,current:!1,radius:"xl"},"current-plan":{featured:!1,current:!0,radius:"xl"}}},{slug:"feature-grid",name:"Feature Grid",category:"Marketing",status:"new",since:"0.2.0",summary:"Two to four column grid of icon, title and description blocks with an optional heading.",overview:"The 'why us' section: a heading, an optional subline and a grid of small blocks, each with an icon tile, a title and two lines. Column count, gap, alignment and block layout are props; the blocks are an array, so the same component powers a three-up and a six-up layout. With an empty array it renders a designed empty state instead of a hole.",whenToUse:["Marketing pages that explain three to nine benefits.","A settings or onboarding page listing capabilities.","More than nine blocks \u2014 group them into themes; when each item needs a screenshot, use a card grid."],client:!1,angularFile:"feature-grid.component.ts",exports:["FeatureGrid"],props:[{name:"heading",type:"string",description:"Section title. Rendered as an h2."},{name:"subheading",type:"string",description:"Line under the heading."},{name:"features",type:"FeatureBlock[]",defaultValue:"[]",description:"The blocks. An empty array renders an empty state."},{name:"columns",type:"2 | 3 | 4",defaultValue:"3",description:"Columns on desktop; always one column on mobile."},{name:"variant",type:"'default' | 'inline' | 'bordered'",defaultValue:"'default'",description:"Block layout: icon above the text, icon left, or each block in a card."},{name:"gap",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Space between blocks, bridged through --fg-gap."},{name:"align",type:"'left' | 'center'",defaultValue:"'left'",description:"Text alignment inside a block."},{name:"className",type:"string",defaultValue:"''",description:"Appended last so it wins."},{name:"...props",type:"HTMLAttributes<HTMLElement>",description:"Everything else goes to the root <section>."}],accessibility:["The section heading is h2 and each block title is h3, so the outline is navigable.","Icons are aria-hidden; the title carries the meaning.","A linked block is a single anchor, so it is one tab stop, not one per child.","Centred text is meant for short descriptions; longer copy stays left-aligned."],notes:["Descriptions are clamped to two lines so a three-column grid stays even.","Column classes are written out, never built from a template string \u2014 Tailwind cannot see those.","An icon tile without a token background disappears in light mode; the tile always uses the primary tint."],dataShape:`export type FeatureBlock = {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  href?: string;
}`,presets:{"three-up":{columns:3,variant:"default",gap:"md",align:"left"},"bordered-four":{columns:4,variant:"bordered",gap:"lg",align:"center"},"inline-two":{columns:2,variant:"inline",gap:"sm",align:"left"}}},{slug:"testimonial",name:"Testimonial",category:"Marketing",status:"new",since:"0.2.0",summary:"Quote card with author, role, company, avatar and an optional rating and logo.",overview:"Social proof in the smallest honest form: a quote, who said it, where they work and a link if there is one. Card, large-quote and compact variants, a rating slot and a company logo slot. No invented testimonials \u2014 the component only renders what you pass.",whenToUse:["Landing pages and pricing pages.","Case study sidebars and logo strips (compact).","Not for quotes longer than about 60 words \u2014 use a case study block. An anonymous quote is worth nothing."],client:!1,angularFile:"testimonial.component.ts",exports:["Testimonial"],props:[{name:"quote",type:"string",description:"The quote text. Required."},{name:"author",type:"string",description:"Person's name. Required."},{name:"role",type:"string",description:"Job title."},{name:"company",type:"string",description:"Company name."},{name:"avatar",type:"string",description:"Avatar image URL. Initials are shown when it is missing."},{name:"rating",type:"number",description:"0 to 5; renders a star row with an accessible name."},{name:"logo",type:"React.ReactNode",description:"Company logo slot, aligned to the end of the author row."},{name:"href",type:"string",description:"Link to the full case study. The quote becomes the link."},{name:"variant",type:"'card' | 'quote' | 'compact'",defaultValue:"'card'",description:"Layout."},{name:"className",type:"string",defaultValue:"''",description:"Appended last so it wins."},{name:"...props",type:"HTMLAttributes<HTMLElement>",description:"Everything else goes to the root <figure>."}],accessibility:["Markup is figure / blockquote / figcaption, so the attribution belongs to the quote.",`The star row is role="img" with an aria-label of 'Rated N out of 5'; the stars themselves are aria-hidden.`,'The avatar is decorative (alt="") because the name is in the figcaption beside it.',"A linked quote is a single anchor with a visible focus ring, so it is one tab stop."],notes:["The quote is rendered verbatim; do not add quotation marks around it.","Use the compact variant only for a one-line quote in a logo strip."],presets:{card:{variant:"card"},quote:{variant:"quote"},compact:{variant:"compact"}}}];var MC={components:ln.length,variants:ln.length*3,frameworks:2,dependencies:0};var Xi=N(jr(),1);var gy=N(nn());var _a=N(nn()),nt=N(S()),yx=_a.createContext(null);function wx({type:e="single",defaultValue:n,value:t,onValueChange:a,className:r="",children:i,...o}){let l=f=>f===void 0?[]:Array.isArray(f)?f:[f],[s,u]=_a.useState(l(n)),d=t!==void 0,v=d?l(t):s;function p(f){let x=v.includes(f),y;x?y=v.filter(A=>A!==f):y=e==="single"?[f]:[...v,f],d||u(y),a?.(y)}return(0,nt.jsx)(yx.Provider,{value:{openItems:v,toggle:p},children:(0,nt.jsx)("div",{className:["divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]",r].filter(Boolean).join(" "),...o,children:i})})}function el({value:e,title:n,subtitle:t,disabled:a=!1,className:r="",children:i,...o}){let l=_a.useContext(yx),s=_a.useId(),u=e??s,d=l?.openItems.includes(u)??!1;return(0,nt.jsxs)("div",{className:r,...o,children:[(0,nt.jsxs)("button",{type:"button",disabled:a,"aria-expanded":d,"aria-controls":`panel-${s}`,onClick:()=>l?.toggle(u),className:"flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary)]/50 disabled:cursor-not-allowed disabled:opacity-50",children:[(0,nt.jsxs)("span",{className:"space-y-1",children:[(0,nt.jsx)("span",{className:"block font-semibold text-[var(--foreground)]",children:n}),t?(0,nt.jsx)("span",{className:"block text-sm text-[var(--muted)]",children:t}):null]}),(0,nt.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:["size-5 shrink-0 text-[var(--muted)] transition-transform duration-200",d?"rotate-180":""].join(" "),children:(0,nt.jsx)("path",{d:"m6 9 6 6 6-6"})})]}),(0,nt.jsx)("div",{id:`panel-${s}`,role:"region",hidden:!d,className:"border-t border-[var(--border)]/60 bg-[var(--surface-muted)]/30 px-6 py-5 text-sm leading-relaxed text-[var(--muted)]",children:i})]})}var dt=N(S()),FN="relative flex gap-3 rounded-xl border p-4 text-sm leading-relaxed",YN={info:"border-[var(--primary)]/25 bg-[var(--primary)]/10 text-[var(--muted-foreground)]",success:"border-[var(--success)]/25 bg-[var(--success)]/10 text-[var(--muted-foreground)]",warning:"border-[var(--warning)]/25 bg-[var(--warning)]/10 text-[var(--muted-foreground)]",danger:"border-[var(--danger)]/25 bg-[var(--danger)]/10 text-[var(--muted-foreground)]"},PN={info:"text-[var(--primary)]",success:"text-[var(--success)]",warning:"text-[var(--warning)]",danger:"text-[var(--danger)]"},ZN={info:(0,dt.jsx)("path",{d:"M12 16v-4M12 8h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"}),success:(0,dt.jsx)("path",{d:"M20 6 9 17l-5-5"}),warning:(0,dt.jsx)("path",{d:"M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"}),danger:(0,dt.jsx)("path",{d:"M12 9v4M12 17h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"})};function br({variant:e="info",icon:n=!0,className:t="",children:a,...r}){return(0,dt.jsxs)("div",{role:e==="danger"?"alert":"status",className:[FN,YN[e],t].filter(Boolean).join(" "),...r,children:[n?(0,dt.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:["mt-0.5 size-5 shrink-0",PN[e]].join(" "),children:ZN[e]}):null,(0,dt.jsx)("div",{className:"space-y-1",children:a})]})}function xr({className:e="",...n}){return(0,dt.jsx)("p",{className:["font-semibold text-[var(--foreground)]",e].filter(Boolean).join(" "),...n})}function yr({className:e="",...n}){return(0,dt.jsx)("p",{className:["text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}var Nx=N(nn()),Li=N(S()),QN={sm:"size-8 text-xs",md:"size-10 text-sm",lg:"size-14 text-base"},XN={primary:"bg-[var(--primary)]/15 text-[var(--primary)]",accent:"bg-[var(--accent)]/15 text-[var(--accent)]",muted:"bg-[var(--surface-muted)] text-[var(--muted-foreground)]"};function KN(e=""){return e.trim().split(/\s+/).slice(0,2).map(n=>n[0]?.toUpperCase()??"").join("")}var JN={online:"bg-[var(--success)]",away:"bg-[var(--warning)]",offline:"bg-[var(--muted)]"};function ji({src:e,alt:n,name:t="",size:a="md",tone:r="primary",status:i,className:o="",...l}){let[s,u]=Nx.useState(!1),d=!!e&&!s;return(0,Li.jsxs)("span",{className:["relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full border border-[var(--border)] font-semibold",QN[a],d?"bg-[var(--surface-muted)]":XN[r],o].filter(Boolean).join(" "),...l,children:[d?(0,Li.jsx)("img",{src:e,alt:n??t,className:"size-full object-cover",onError:()=>u(!0)}):(0,Li.jsx)("span",{"aria-hidden":t?void 0:!0,children:KN(t)}),i?(0,Li.jsx)("span",{"aria-label":`Status: ${i}`,className:["absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-[var(--surface)]",JN[i]].join(" ")}):null]})}var pu=N(S()),$N="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5",WN={default:"border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)]",primary:"border-[var(--primary)]/25 bg-[var(--primary)]/12 text-[var(--primary)]",accent:"border-[var(--accent)]/25 bg-[var(--accent)]/12 text-[var(--accent)]",success:"border-[var(--success)]/25 bg-[var(--success)]/12 text-[var(--success)]",warning:"border-[var(--warning)]/25 bg-[var(--warning)]/12 text-[var(--warning)]",danger:"border-[var(--danger)]/25 bg-[var(--danger)]/12 text-[var(--danger)]",outline:"border-[var(--border)] bg-transparent text-[var(--muted-foreground)]"};function Ce({variant:e="default",dot:n=!1,className:t="",children:a,...r}){return(0,pu.jsxs)("span",{className:[$N,WN[e],t].filter(Boolean).join(" "),...r,children:[n?(0,pu.jsx)("span",{"aria-hidden":"true",className:"size-1.5 rounded-full bg-current"}):null,a]})}var Tx={none:"0px",xs:"var(--radius-xs)",sm:"var(--radius-sm)",md:"var(--radius-md)",lg:"var(--radius-lg)",xl:"var(--radius-xl)",full:"9999px"},Yp={sm:"2rem",md:"2.5rem",lg:"3rem"},Cx={none:"0",sm:"0.75rem",md:"1rem",lg:"1.5rem",xl:"2rem"};var Sx={none:"none",sm:"var(--shadow-sm)",md:"var(--shadow-md)",lg:"var(--shadow-lg)",glow:"var(--shadow-glow)"};var Pp=e=>typeof e=="number"?`${e}px`:e,Gn=(e="md")=>typeof e=="number"?`${e}px`:Tx[e]??e,nl=(e="md")=>typeof e=="number"?`${e}px`:Cx[e]??e;var wr=(e="sm")=>Sx[e]??e;var z=(...e)=>e.filter(Boolean).join(" "),Ye=e=>e;var mu=N(S()),kx={primary:{bg:"var(--primary)",fg:"var(--primary-foreground)"},secondary:{bg:"var(--secondary)",fg:"var(--secondary-foreground)"},accent:{bg:"var(--accent)",fg:"var(--accent-foreground)"},danger:{bg:"var(--danger)",fg:"var(--primary-foreground)"},success:{bg:"var(--success)",fg:"var(--primary-foreground)"},warning:{bg:"var(--warning)",fg:"var(--primary-foreground)"}},e2="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--btn-radius)] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50",n2={primary:"bg-[var(--btn-bg,var(--primary))] text-[var(--btn-fg,var(--primary-foreground))] shadow-md shadow-[var(--primary)]/25 hover:brightness-110",secondary:"bg-[var(--btn-bg,var(--secondary))] text-[var(--btn-fg,var(--secondary-foreground))] shadow-md hover:brightness-110",outline:"border-2 border-[var(--border-strong)] text-[var(--foreground)] hover:bg-[var(--surface-muted)] hover:border-[var(--primary)]/40",ghost:"text-[var(--foreground)] hover:bg-[var(--surface-muted)]",accent:"bg-[var(--btn-bg,var(--accent))] text-[var(--btn-fg,var(--accent-foreground))] shadow-md hover:brightness-110",danger:"bg-[var(--btn-bg,var(--danger))] text-[var(--btn-fg,var(--primary-foreground))] shadow-md hover:brightness-110"},t2={sm:"h-8 px-4 text-sm",md:"h-10 px-6 text-base",lg:"h-12 px-8 text-lg font-bold"};function Jt(e="primary",n="md",t="",a={}){let r=a.tone;return z(e2,n2[e],t2[n],r?"bg-[var(--btn-bg)] text-[var(--btn-fg)]":"",t)}function He({variant:e="primary",size:n="md",radius:t="full",tone:a,loading:r=!1,className:i="",style:o,children:l,disabled:s,...u}){return(0,mu.jsxs)("button",{className:Jt(e,n,i,{tone:a}),style:Ye({"--btn-radius":Gn(t),...a?{"--btn-bg":kx[a].bg,"--btn-fg":kx[a].fg}:{},...o}),disabled:s||r,"aria-busy":r||void 0,...u,children:[r?(0,mu.jsx)("span",{"aria-hidden":"true",className:"size-4 animate-spin rounded-full border-2 border-current border-t-transparent"}):null,l]})}var Nr=N(S()),a2="rounded-[var(--card-radius)] border border-[var(--border)] bg-[var(--card-bg)] p-[var(--card-pad)] shadow-[var(--card-shadow)]";function _i({interactive:e=!1,radius:n="lg",padding:t="lg",elevation:a="sm",tone:r="surface",className:i="",style:o,...l}){return(0,Nr.jsx)("div",{className:z(a2,e?"transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-[var(--shadow-md)]":"",i),style:Ye({"--card-radius":Gn(n),"--card-pad":nl(t),"--card-bg":`var(--${r})`,"--card-shadow":wr(a),...o}),...l})}function tl({className:e="",...n}){return(0,Nr.jsx)("div",{className:["mb-4 space-y-1.5",e].join(" "),...n})}function al({className:e="",...n}){return(0,Nr.jsx)("h3",{className:["text-xl font-bold tracking-tight text-[var(--foreground)]",e].filter(Boolean).join(" "),...n})}function rl({className:e="",...n}){return(0,Nr.jsx)("p",{className:["text-sm leading-relaxed text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}function Zp({className:e="",...n}){return(0,Nr.jsx)("div",{className:e,...n})}function Rx({className:e="",...n}){return(0,Nr.jsx)("div",{className:["mt-6 flex items-center gap-3 border-t border-[var(--border)] pt-4",e].filter(Boolean).join(" "),...n})}var Hi=N(nn()),pt=N(S());function il({label:e,description:n,indeterminate:t=!1,className:a="",id:r,...i}){let o=Hi.useId(),l=r??o,s=Hi.useRef(null);return Hi.useEffect(()=>{s.current&&(s.current.indeterminate=t)},[t]),(0,pt.jsxs)("div",{className:["flex items-start gap-3",a].filter(Boolean).join(" "),children:[(0,pt.jsxs)("span",{className:"relative mt-0.5 inline-flex",children:[(0,pt.jsx)("input",{ref:s,id:l,type:"checkbox",className:"peer size-4.5 cursor-pointer appearance-none rounded-md border border-[var(--border)] bg-[var(--surface)] transition-colors checked:border-[var(--primary)] checked:bg-[var(--primary)] indeterminate:border-[var(--primary)] indeterminate:bg-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50",...i}),(0,pt.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"white",strokeWidth:3,strokeLinecap:"round",strokeLinejoin:"round",className:"pointer-events-none absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-0",children:(0,pt.jsx)("path",{d:"M20 6 9 17l-5-5"})}),(0,pt.jsx)("span",{"aria-hidden":"true",className:"pointer-events-none absolute left-1/2 top-1/2 h-0.5 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 peer-indeterminate:opacity-100"})]}),e||n?(0,pt.jsxs)("label",{htmlFor:l,className:"cursor-pointer space-y-0.5",children:[e?(0,pt.jsx)("span",{className:"block text-sm font-medium text-[var(--foreground)]",children:e}):null,n?(0,pt.jsx)("span",{className:"block text-xs leading-relaxed text-[var(--muted)]",children:n}):null]}):null]})}var Tr=N(nn());var Ii=N(S());function En({required:e=!1,hint:n,className:t="",children:a,...r}){return(0,Ii.jsxs)("label",{className:["flex items-center justify-between gap-3 text-sm font-medium text-[var(--foreground)]",t].filter(Boolean).join(" "),...r,children:[(0,Ii.jsxs)("span",{children:[a,e?(0,Ii.jsx)("span",{"aria-hidden":"true",className:"ml-1 text-[var(--danger)]",children:"*"}):null]}),n?(0,Ii.jsx)("span",{className:"text-xs font-normal text-[var(--muted)]",children:n}):null]})}var ol=N(S()),r2={sm:"px-3 py-1.5 text-[13px]",md:"px-4 py-2.5 text-sm",lg:"px-5 py-3 text-base"};function Ha(e=!1,n="md",t=""){return["w-full rounded-xl border bg-[var(--surface)] text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",r2[n],e?"border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30":"border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30",t].filter(Boolean).join(" ")}function Ia({label:e,hint:n,error:t,required:a=!1,htmlFor:r,messageId:i,className:o="",children:l}){let s=!!e,u=t??(s?void 0:n);return(0,ol.jsxs)("div",{className:["space-y-2",o].filter(Boolean).join(" "),children:[e?(0,ol.jsx)(En,{htmlFor:r,required:a,hint:s?n:void 0,children:e}):null,l,u?(0,ol.jsx)("p",{id:i,className:["text-xs leading-relaxed",t?"text-[var(--danger)]":"text-[var(--muted)]"].join(" "),role:t?"alert":void 0,children:u}):null]})}function Va(e){return e.replace(/\D+/g,"")}function Ax(e,n=!0){let t=n?/[^\p{L}\s]+/gu:/[^\p{L}]+/gu,a=e.replace(t,"");return n?a.replace(/\s{2,}/g," "):a}function Ex(e){return e.replace(/[^\p{L}\p{N}\s]+/gu,"").replace(/\s{2,}/g," ")}function i2(e){return e.toLowerCase().replace(/\s+/g," ").replace(/(^|\s)([a-z])/g,(n,t,a)=>t+a.toUpperCase())}function zx(e,n="none"){switch(n){case"upper":return e.toUpperCase();case"lower":return e.toLowerCase();case"capitalize-words":return i2(e);case"trim":return e.trimStart();default:return e}}function Mx(e,n=0,t=!1){let a=e.replace(n>0?/[^\d.-]/g:/[^\d-]/g,"");if(t){let r=a.startsWith("-");a=a.replace(/-/g,""),a=r?`-${a}`:a}else a=a.replace(/-/g,"");if(n>0){let[r,...i]=a.split(".");return i.length===0?r:`${r}.${i.join("").slice(0,n)}`}return a}function Vi(e,n=0){if(e===""||e==="-"||e===".")return null;let t=Number.parseFloat(e);if(Number.isNaN(t))return null;let a=10**n;return Math.round(t*a)/a}function Qp(e,n,t){let a=e;return typeof n=="number"&&(a=Math.max(n,a)),typeof t=="number"&&(a=Math.min(t,a)),a}function ll(e,n=0){let t=typeof e=="string"?Number.parseFloat(e):e;if(Number.isNaN(t))return"";let a=t<0,r=Math.abs(t).toFixed(n),[i,o]=r.split("."),l=i;if(i.length>3){let u=i.slice(-3);l=`${i.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${u}`}let s=a?"-":"";return o?`${s}${l}.${o}`:`${s}${l}`}function Xp(e,n=0){let t=typeof e=="string"?Number.parseFloat(e):e;return Number.isNaN(t)?"":t.toLocaleString("en-US",{minimumFractionDigits:n,maximumFractionDigits:n})}function Dx(e,n={}){let{symbol:t="\u20B9",decimals:a=2,indian:r=!0,space:i=!1}=n,o=typeof e=="string"?Number.parseFloat(e):e;if(Number.isNaN(o))return"";let l=r?ll(o,a):Xp(o,a);return`${t}${i?" ":""}${l}`}function Bx(e){let n=Va(e).slice(0,10);return n.length<=5?n:`${n.slice(0,5)} ${n.slice(5)}`}var sn=N(S());function Ua({label:e,hint:n,error:t,invalid:a=!1,value:r,defaultValue:i=null,onValueChange:o,min:l,max:s,step:u=1,decimals:d=0,allowNegative:v=!1,thousandSeparator:p=!1,indianGrouping:f=!0,stepper:x=!1,prefix:y,suffix:A,placeholder:h,size:m="md",disabled:b=!1,id:w,className:k="",name:M,required:R,onBlur:C}){let E=Tr.useId(),D=w??E,[V,Ze]=Tr.useState(()=>i==null?"":String(i)),[re,L]=Tr.useState(!1),ie=r!==void 0;Tr.useEffect(()=>{!ie||re||Ze(r==null?"":String(r))},[r,ie,re]);let G=Vi(V,d),Ee=!!t||a;function ht(Mn){Ze(Mn),o?.(Vi(Mn,d))}function j(Mn){ht(Mx(Mn.target.value,d,v))}function ye(){if(L(!1),V===""||V==="-"){Ze(""),o?.(null),C?.();return}let Mn=Vi(V,d)??0,Ou=Qp(Mn,l,s),Ki=d>0?Ou.toFixed(d):String(Math.round(Ou));Ze(Ki),o?.(Vi(Ki,d)),C?.()}function Ve(Mn){if(b)return;let Ki=Qp((G??l??0)+Mn*u,l,s),Bm=d>0?Ki.toFixed(d):String(Math.round(Ki));Ze(Bm),o?.(Vi(Bm,d))}function yn(Mn){Mn.key==="ArrowUp"&&(Mn.preventDefault(),Ve(1)),Mn.key==="ArrowDown"&&(Mn.preventDefault(),Ve(-1))}let O=V===""?"":re||!p?V:f?ll(V,d):Xp(V,d),rt="flex size-7 items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] disabled:pointer-events-none disabled:opacity-40";return(0,sn.jsxs)(Ia,{label:e,hint:n,error:t,htmlFor:D,required:R,messageId:`${D}-message`,children:[M?(0,sn.jsx)("input",{type:"hidden",name:M,value:G===null?"":String(G)}):null,(0,sn.jsxs)("div",{className:"relative flex items-center",children:[y?(0,sn.jsx)("span",{className:"pointer-events-none absolute left-3 text-sm text-[var(--muted)]",children:y}):null,(0,sn.jsx)("input",{id:D,required:R,inputMode:d>0?"decimal":"numeric",autoComplete:"off",value:O,onChange:j,onFocus:()=>L(!0),onBlur:ye,onKeyDown:yn,disabled:b,placeholder:h,"aria-invalid":Ee||void 0,"aria-describedby":t||!e&&n?`${D}-message`:void 0,className:Ha(Ee,m,[y?"pl-8":"",A||x?"pr-20":"","tabular-nums",k].join(" "))}),(0,sn.jsxs)("div",{className:"absolute right-2 flex items-center gap-1",children:[A?(0,sn.jsx)("span",{className:"text-sm text-[var(--muted)]",children:A}):null,x?(0,sn.jsxs)("span",{className:"flex flex-col gap-0.5",children:[(0,sn.jsx)("button",{type:"button",tabIndex:-1,"aria-label":"Increase",className:rt,disabled:b||typeof s=="number"&&(G??0)>=s,onClick:()=>Ve(1),children:(0,sn.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,strokeLinecap:"round",className:"size-3.5","aria-hidden":"true",children:(0,sn.jsx)("path",{d:"m6 15 6-6 6 6"})})}),(0,sn.jsx)("button",{type:"button",tabIndex:-1,"aria-label":"Decrease",className:rt,disabled:b||typeof l=="number"&&(G??0)<=l,onClick:()=>Ve(-1),children:(0,sn.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,strokeLinecap:"round",className:"size-3.5","aria-hidden":"true",children:(0,sn.jsx)("path",{d:"m6 9 6 6 6-6"})})})]}):null]})]})]})}var Ox=N(S());function sl({symbol:e="\u20B9",decimals:n=2,allowNegative:t=!1,...a}){return(0,Ox.jsx)(Ua,{...a,decimals:n,allowNegative:t,thousandSeparator:!0,indianGrouping:!0,prefix:e,step:1})}var cl=N(nn());var tt=N(nn()),un=N(S());function ul({trigger:e,items:n=[],sections:t,align:a="end",width:r="w-52",className:i=""}){let[o,l]=tt.useState(!1),s=tt.useRef(null),u=tt.useRef(null),d=t??[{items:n}];tt.useEffect(()=>{if(!o)return;function f(y){s.current?.contains(y.target)||l(!1)}function x(y){if(y.key==="Escape"){l(!1),s.current?.querySelector('[aria-haspopup="menu"]')?.focus();return}if(y.key!=="ArrowDown"&&y.key!=="ArrowUp")return;y.preventDefault();let A=Array.from(u.current?.querySelectorAll('[role="menuitem"]:not([aria-disabled="true"])')??[]);if(A.length===0)return;let h=A.indexOf(document.activeElement);(y.key==="ArrowDown"?A[h<0?0:(h+1)%A.length]:A[h<0?A.length-1:(h-1+A.length)%A.length]).focus()}return document.addEventListener("mousedown",f),document.addEventListener("keydown",x),()=>{document.removeEventListener("mousedown",f),document.removeEventListener("keydown",x)}},[o]),tt.useEffect(()=>{if(!o)return;u.current?.querySelector('[role="menuitem"]')?.focus()},[o]);let v=tt.cloneElement(e,{onClick:f=>{e.props.onClick?.(f),l(x=>!x)},"aria-haspopup":"menu","aria-expanded":o}),p=f=>["flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors",f.disabled?"cursor-not-allowed text-[var(--muted)]/50":f.danger?"text-[var(--danger)] hover:bg-[var(--danger)]/10":"text-[var(--foreground)] hover:bg-[var(--surface-muted)]"].join(" ");return(0,un.jsxs)("div",{ref:s,className:["relative inline-flex",i].filter(Boolean).join(" "),children:[v,o?(0,un.jsx)("div",{ref:u,role:"menu",className:["absolute top-full z-40 mt-2 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg",r,a==="end"?"right-0":"left-0"].join(" "),children:d.map((f,x)=>(0,un.jsxs)("div",{children:[f.heading?(0,un.jsx)("p",{className:"px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]",children:f.heading}):null,f.items.map((y,A)=>{let h=(0,un.jsxs)(un.Fragment,{children:[y.icon?(0,un.jsx)("span",{className:"flex shrink-0",children:y.icon}):null,(0,un.jsx)("span",{className:"flex-1 truncate",children:y.label}),y.shortcut?(0,un.jsx)("span",{className:"font-mono text-[11px] text-[var(--muted)]",children:y.shortcut}):null]}),m=`${f.heading??x}-${y.label}-${A}`;return(0,un.jsxs)(tt.Fragment,{children:[y.separatorBefore?(0,un.jsx)("div",{className:"my-1 h-px bg-[var(--border)]",role:"separator"}):null,y.href&&!y.disabled?(0,un.jsx)("a",{role:"menuitem",href:y.href,className:p(y),onClick:()=>l(!1),children:h}):(0,un.jsx)("button",{type:"button",role:"menuitem",disabled:y.disabled,"aria-disabled":y.disabled||void 0,className:p(y),onClick:()=>{y.disabled||(y.onClick?.(),l(!1))},children:h})]},m)})]},f.heading??x))}):null]})}var fu=N(S()),o2={block:"h-4 w-full rounded-md",text:"h-3.5 w-3/4 rounded-md",circle:"size-10 rounded-full",card:"h-40 w-full rounded-2xl"};function $t({variant:e="block",className:n="",...t}){return(0,fu.jsx)("div",{"aria-hidden":"true",className:["animate-pulse bg-[var(--surface-muted)]",o2[e],n].filter(Boolean).join(" "),...t})}function Lx({lines:e=3}){return(0,fu.jsx)("div",{className:"space-y-2.5","aria-hidden":"true",children:Array.from({length:e}).map((n,t)=>(0,fu.jsx)($t,{variant:"text",className:t===e-1?"w-1/2":void 0},t))})}var q=N(S()),jx={left:"text-left",center:"text-center",right:"text-right"},Kp={sm:"hidden sm:table-cell",md:"hidden md:table-cell",lg:"hidden lg:table-cell"};function gu(e,n){return e[n]}function l2(e,n){let t=gu(e,n.key);if(t==null||t==="")return"\u2014";switch(n.type){case"number":return ll(t);case"currency":return Dx(t);case"date":return new Date(t).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});case"badge":{let a=String(t),r=n.badgeTones?.[a]??"default";return(0,q.jsx)(Ce,{variant:r,dot:!0,children:a})}default:return String(t)}}function _x({columns:e,data:n,rowKey:t,actions:a=[],actionsHeader:r="Actions",actionsVariant:i="auto",renderActions:o,caption:l,loading:s=!1,loadingRows:u=5,empty:d="No records yet.",striped:v=!1,dense:p=!1,hoverable:f=!0,stickyHeader:x=!1,sortable:y=!1,defaultSort:A,pageSize:h,onRowClick:m,footer:b,className:w=""}){let[k,M]=cl.useState(A??null),[R,C]=cl.useState(0),E=cl.useMemo(()=>{if(!k)return n;let j=[...n];return j.sort((ye,Ve)=>{let yn=gu(ye,k.key),O=gu(Ve,k.key);if(yn===O)return 0;if(yn==null||yn==="")return 1;if(O==null||O==="")return-1;let rt=typeof yn=="number"&&typeof O=="number"?yn-O:String(yn).localeCompare(String(O),"en-IN",{numeric:!0,sensitivity:"base"});return k.direction==="asc"?rt:-rt}),j},[n,k]),D=h?Math.max(1,Math.ceil(E.length/h)):1,V=Math.min(R,D-1),Ze=h?E.slice(V*h,V*h+h):E;function re(j){!y||!j.sortable||(C(0),M(ye=>ye?.key!==j.key?{key:j.key,direction:"asc"}:{key:j.key,direction:ye.direction==="asc"?"desc":"asc"}))}function L(j,ye){return typeof t=="function"?t(j):typeof t=="string"?String(gu(j,t)):ye}let ie=!!o||a.length>0,G=i==="menu"||i==="auto"&&a.length>2,Ee=p?"px-4 py-2":"px-4 py-3.5",ht=p?"px-4 py-2":"px-4 py-3";return(0,q.jsxs)("div",{className:["w-full",w].filter(Boolean).join(" "),children:[(0,q.jsx)("div",{className:"w-full overflow-x-auto rounded-2xl border border-[var(--border)]",children:(0,q.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[l?(0,q.jsx)("caption",{className:"border-b border-[var(--border)] px-4 py-2.5 text-left text-xs text-[var(--muted)]",children:l}):null,(0,q.jsx)("thead",{className:x?"sticky top-0 z-10":void 0,children:(0,q.jsxs)("tr",{className:"bg-[var(--surface-muted)]/60",children:[e.map(j=>{let ye=k?.key===j.key,Ve=y&&j.sortable;return(0,q.jsx)("th",{scope:"col",style:j.width?{width:j.width}:void 0,"aria-sort":ye?k?.direction==="asc"?"ascending":"descending":void 0,className:[ht,"whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",jx[j.align??"left"],j.hideBelow?Kp[j.hideBelow]:""].filter(Boolean).join(" "),children:Ve?(0,q.jsxs)("button",{type:"button",onClick:()=>re(j),className:"inline-flex items-center gap-1.5 transition-colors hover:text-[var(--foreground)]",children:[j.header,(0,q.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.4,strokeLinecap:"round",className:["size-3 transition-transform",ye?"text-[var(--primary)]":"opacity-40",ye&&k?.direction==="desc"?"rotate-180":""].join(" "),"aria-hidden":"true",children:(0,q.jsx)("path",{d:"m6 15 6-6 6 6"})})]}):j.header},j.key)}),ie?(0,q.jsx)("th",{scope:"col",className:[ht,"whitespace-nowrap text-right text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"].join(" "),children:r}):null]})}),(0,q.jsxs)("tbody",{className:"divide-y divide-[var(--border)]",children:[s?Array.from({length:u}).map((j,ye)=>(0,q.jsxs)("tr",{children:[e.map(Ve=>(0,q.jsx)("td",{className:[Ee,Ve.hideBelow?Kp[Ve.hideBelow]:""].filter(Boolean).join(" "),children:(0,q.jsx)($t,{className:"h-3.5 w-3/4"})},Ve.key)),ie?(0,q.jsx)("td",{className:Ee,children:(0,q.jsx)($t,{className:"ml-auto h-3.5 w-10"})}):null]},`skeleton-${ye}`)):null,!s&&Ze.length===0?(0,q.jsx)("tr",{children:(0,q.jsx)("td",{colSpan:e.length+(ie?1:0),className:"px-4 py-12 text-center text-sm text-[var(--muted)]",children:d})}):null,s?null:Ze.map((j,ye)=>{let Ve=a.filter(O=>!O.hidden?.(j)),yn=Ve.map((O,rt)=>({label:O.label,icon:O.icon,danger:O.danger,disabled:O.disabled?.(j),separatorBefore:O.danger&&rt>0,onClick:()=>O.onClick(j)}));return(0,q.jsxs)("tr",{onClick:m?()=>m(j):void 0,onKeyDown:m?O=>{O.target===O.currentTarget&&(O.key!=="Enter"&&O.key!==" "||(O.preventDefault(),m(j)))}:void 0,tabIndex:m?0:void 0,className:[f?"transition-colors hover:bg-[var(--surface-muted)]/50":"",v&&ye%2===1?"bg-[var(--surface-muted)]/25":"",m?"cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary)]/50":""].filter(Boolean).join(" "),children:[e.map(O=>(0,q.jsx)("td",{className:[Ee,"text-[var(--muted-foreground)]",jx[O.align??"left"],O.type==="number"||O.type==="currency"?"tabular-nums":"",O.type==="text"&&O.align!=="right"?"text-[var(--foreground)]":"",O.hideBelow?Kp[O.hideBelow]:"",O.className??""].filter(Boolean).join(" "),children:O.render?O.render(j,ye):l2(j,O)},O.key)),ie?(0,q.jsx)("td",{className:[Ee,"text-right"].join(" "),onClick:O=>O.stopPropagation(),onKeyDown:O=>O.stopPropagation(),children:o?o(j):G?(0,q.jsx)(ul,{align:"end",width:"w-44",items:yn,trigger:(0,q.jsx)("button",{type:"button","aria-label":"Row actions",className:"inline-flex size-8 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",children:(0,q.jsxs)("svg",{viewBox:"0 0 24 24",fill:"currentColor",className:"size-4","aria-hidden":"true",children:[(0,q.jsx)("circle",{cx:"12",cy:"5",r:"1.7"}),(0,q.jsx)("circle",{cx:"12",cy:"12",r:"1.7"}),(0,q.jsx)("circle",{cx:"12",cy:"19",r:"1.7"})]})})}):(0,q.jsx)("span",{className:"inline-flex items-center gap-1",children:Ve.map(O=>(0,q.jsxs)("button",{type:"button",disabled:O.disabled?.(j),onClick:()=>O.onClick(j),className:["inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-40",O.danger?"text-[var(--danger)] hover:bg-[var(--danger)]/10":"text-[var(--primary)] hover:bg-[var(--primary)]/10"].join(" "),children:[O.icon,O.label]},O.label))})}):null]},L(j,ye))})]})]})}),h&&!s&&E.length>h?(0,q.jsxs)("div",{className:"mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--muted)]",children:[(0,q.jsxs)("span",{children:["Showing ",V*h+1,"\u2013",Math.min((V+1)*h,E.length)," of ",E.length]}),(0,q.jsxs)("span",{className:"flex items-center gap-2",children:[(0,q.jsx)("button",{type:"button",onClick:()=>C(j=>Math.max(0,j-1)),disabled:V===0,className:"rounded-lg border border-[var(--border)] px-3 py-1.5 font-medium transition-colors hover:border-[var(--primary)]/40 disabled:opacity-40",children:"Previous"}),(0,q.jsxs)("span",{className:"tabular-nums",children:[V+1," / ",D]}),(0,q.jsx)("button",{type:"button",onClick:()=>C(j=>Math.min(D-1,j+1)),disabled:V>=D-1,className:"rounded-lg border border-[var(--border)] px-3 py-1.5 font-medium transition-colors hover:border-[var(--primary)]/40 disabled:opacity-40",children:"Next"})]})]}):null,b?(0,q.jsx)("div",{className:"mt-3 text-xs text-[var(--muted)]",children:b}):null]})}var dl=N(nn());var vn=N(S()),s2=[{label:"Too short",tone:"bg-[var(--danger)]",width:"w-1/4"},{label:"Weak",tone:"bg-[var(--danger)]",width:"w-1/3"},{label:"Fair",tone:"bg-[var(--warning)]",width:"w-2/4"},{label:"Good",tone:"bg-[var(--primary)]",width:"w-3/4"},{label:"Strong",tone:"bg-[var(--success)]",width:"w-full"}];function u2(e){if(!e)return 0;let n=0;return e.length>=8&&(n+=1),e.length>=12&&(n+=1),/[a-z]/.test(e)&&/[A-Z]/.test(e)&&(n+=1),/\d/.test(e)&&(n+=1),/[^A-Za-z0-9]/.test(e)&&(n+=1),Math.min(n,4)}function Jp({label:e,hint:n,error:t,invalid:a=!1,value:r,defaultValue:i="",onValueChange:o,showStrength:l=!1,placeholder:s="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",size:u="md",disabled:d=!1,id:v,className:p="",name:f,required:x,autoComplete:y="current-password"}){let A=dl.useId(),h=v??A,[m,b]=dl.useState(!1),[w,k]=dl.useState(i),M=r!==void 0,R=M?r:w,C=!!t||a,E=s2[u2(R)];function D(V){M||k(V.target.value),o?.(V.target.value)}return(0,vn.jsxs)(Ia,{label:e,hint:n,error:t,htmlFor:h,required:x,messageId:`${h}-message`,children:[(0,vn.jsxs)("div",{className:"relative flex items-center",children:[(0,vn.jsx)("input",{id:h,name:f,required:x,type:m?"text":"password",autoComplete:y,value:R,onChange:D,disabled:d,placeholder:s,"aria-invalid":C||void 0,"aria-describedby":t||!e&&n?`${h}-message`:void 0,className:Ha(C,u,["pr-11",p].join(" "))}),(0,vn.jsx)("button",{type:"button",onClick:()=>b(V=>!V),"aria-label":m?"Hide password":"Show password","aria-pressed":m,disabled:d,className:"absolute right-3 flex size-6 items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",children:m?(0,vn.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:"size-4","aria-hidden":"true",children:[(0,vn.jsx)("path",{d:"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"}),(0,vn.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}):(0,vn.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:"size-4","aria-hidden":"true",children:(0,vn.jsx)("path",{d:"M3 3l18 18M10.6 10.6a3 3 0 0 0 4.2 4.2M9.4 5.3A9.9 9.9 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-2.4 3.4M6.3 6.9A17 17 0 0 0 2 12s3.6 7 10 7a9.6 9.6 0 0 0 3.7-.7"})})})]}),l&&R?(0,vn.jsxs)("div",{className:"space-y-1.5",children:[(0,vn.jsx)("div",{className:"h-1 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]",children:(0,vn.jsx)("div",{className:`h-full rounded-full transition-all ${E.tone} ${E.width}`})}),(0,vn.jsx)("p",{className:"text-[11px] text-[var(--muted)]",children:E.label})]}):null]})}var Wt=N(nn());var Cr=N(S());function hu({label:e,hint:n,error:t,invalid:a=!1,value:r,defaultValue:i="",onValueChange:o,countryCode:l="+91",length:s=10,placeholder:u="98765 43210",size:d="md",disabled:v=!1,id:p,className:f="",name:x,required:y}){let A=Wt.useId(),h=p??A,m=Wt.useRef(null),b=Wt.useRef(null),[w,k]=Wt.useState(i),M=r!==void 0,R=Va(M?r:w).slice(0,s),C=!!t||a,E=Bx(R);function D(re,L){b.current=Math.min(L,re.length),M||k(re),o?.(re)}function V(re){let{value:L,selectionStart:ie}=re.target,G=ie??L.length,Ee=Va(L).slice(0,s);D(Ee,Va(L.slice(0,G)).length)}function Ze(re){if(re.key!=="Backspace"&&re.key!=="Delete")return;let L=re.currentTarget,ie=L.selectionStart??0,G=L.selectionEnd??0;if(ie!==G)return;let Ee=re.key==="Backspace"?ie-1:ie;if(E[Ee]!==" ")return;let ht=Va(E.slice(0,Ee)).length,j=re.key==="Backspace"?ht-1:ht;j<0||j>=R.length||(re.preventDefault(),D(R.slice(0,j)+R.slice(j+1),j))}return Wt.useLayoutEffect(()=>{let re=m.current,L=b.current;if(!re||L===null||(b.current=null,document.activeElement!==re))return;let ie=0,G=E.length;for(let Ee=0;Ee<E.length;Ee+=1)if(/\d/.test(E[Ee])&&(ie+=1),ie===L){G=Ee+1;break}re.setSelectionRange(G,G)},[E,R]),(0,Cr.jsxs)(Ia,{label:e,hint:n,error:t,htmlFor:h,required:y,messageId:`${h}-message`,children:[x?(0,Cr.jsx)("input",{type:"hidden",name:x,value:R}):null,(0,Cr.jsxs)("div",{className:"flex items-stretch",children:[(0,Cr.jsx)("span",{className:"flex select-none items-center rounded-l-xl border border-r-0 border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm text-[var(--muted)]",children:l}),(0,Cr.jsx)("input",{ref:m,id:h,required:y,type:"tel",inputMode:"numeric",autoComplete:"tel-national",value:E,onChange:V,onKeyDown:Ze,disabled:v,placeholder:u,"aria-invalid":C||void 0,"aria-describedby":t||!e&&n?`${h}-message`:void 0,className:Ha(C,d,["rounded-l-none tabular-nums",f].join(" "))})]})]})}var vu=N(nn());var mt=N(S());function Ui({label:e,hint:n,error:t,invalid:a=!1,value:r,defaultValue:i="",onValueChange:o,allowed:l="any",allowSpaces:s=!0,transform:u="none",maxLength:d,showCount:v=!1,clearable:p=!1,startIcon:f,endIcon:x,size:y="md",className:A="",id:h,disabled:m,required:b,...w}){let k=vu.useId(),M=h??k;function R(ie){let G=ie;switch(l){case"alpha":G=Ax(G,s);break;case"alphanumeric":G=Ex(G);break;case"digits":G=Va(G);break;default:break}return G=zx(G,u),typeof d=="number"&&(G=G.slice(0,d)),G}let[C,E]=vu.useState(()=>R(i)),D=r!==void 0,V=D?r:C;function Ze(ie){let G=R(ie.target.value);D||E(G),o?.(G)}let re=!!t||a,L=!!m;return(0,mt.jsxs)(Ia,{label:e,hint:n,error:t,htmlFor:M,required:b,messageId:`${M}-message`,children:[(0,mt.jsxs)("div",{className:"relative flex items-center",children:[f?(0,mt.jsx)("span",{className:"pointer-events-none absolute left-3 flex text-[var(--muted)]",children:f}):null,(0,mt.jsx)("input",{id:M,value:V,onChange:Ze,disabled:L,"aria-invalid":re||void 0,"aria-describedby":t||!e&&n?`${M}-message`:void 0,required:b,maxLength:d,className:Ha(re,y,[f?"pl-10":"",x||p?"pr-10":"",A].join(" ")),...w}),p&&V&&!L?(0,mt.jsx)("button",{type:"button","aria-label":"Clear",onClick:()=>{D||E(""),o?.("")},className:"absolute right-3 flex size-5 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",children:(0,mt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-3.5","aria-hidden":"true",children:(0,mt.jsx)("path",{d:"M18 6 6 18M6 6l12 12"})})}):x?(0,mt.jsx)("span",{className:"absolute right-3 flex text-[var(--muted)]",children:x}):null]}),v&&typeof d=="number"?(0,mt.jsxs)("p",{className:"text-right text-[11px] tabular-nums text-[var(--muted)]",children:[V.length," / ",d]}):null]})}var Ae=N(nn()),bn=N(S()),pl=Ae.createContext(null);function Hx({open:e,defaultOpen:n=!1,onOpenChange:t,children:a}){let[r,i]=Ae.useState(n),o=Ae.useId(),l=e!==void 0,s=l?e:r,u=Ae.useCallback(v=>{l||i(v),t?.(v)},[l,t]),d=Ae.useMemo(()=>({open:s,setOpen:u,titleId:o}),[s,u,o]);return Ae.useEffect(()=>{if(!s)return;let v=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=v}},[s]),(0,bn.jsx)(pl.Provider,{value:d,children:a})}function Ix({className:e="",children:n,...t}){let a=Ae.useContext(pl);return(0,bn.jsx)("button",{type:"button",onClick:()=>a?.setOpen(!0),className:e,...t,children:n})}function Vx({dismissOnBackdrop:e=!0,className:n="",children:t,...a}){let r=Ae.useContext(pl),i=Ae.useRef(null),o=r?.open??!1,l=r?.setOpen;return Ae.useEffect(()=>{if(!o)return;function s(u){if(u.key==="Escape"){l?.(!1);return}if(u.key!=="Tab")return;let d=i.current;if(!d)return;let v=Array.from(d.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(y=>y.offsetParent!==null||y===d);if(v.length===0){u.preventDefault(),d.focus();return}let p=v[0],f=v[v.length-1],x=document.activeElement;u.shiftKey&&(x===p||x===d)?(u.preventDefault(),f.focus()):!u.shiftKey&&x===f&&(u.preventDefault(),p.focus())}return document.addEventListener("keydown",s),()=>document.removeEventListener("keydown",s)},[o,l]),Ae.useEffect(()=>{if(!o)return;let s=document.activeElement;return i.current?.focus(),()=>{s&&typeof s.focus=="function"&&s.focus()}},[o]),o?(0,bn.jsxs)("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4",children:[(0,bn.jsx)("div",{"aria-hidden":"true",onClick:()=>e&&r?.setOpen(!1),className:"absolute inset-0 bg-black/60 backdrop-blur-sm"}),(0,bn.jsxs)("div",{ref:i,role:"dialog","aria-modal":"true","aria-labelledby":r?.titleId,tabIndex:-1,className:["relative z-10 w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-lg focus:outline-none",n].filter(Boolean).join(" "),...a,children:[(0,bn.jsx)("button",{type:"button",onClick:()=>r?.setOpen(!1),"aria-label":"Close dialog",className:"absolute right-4 top-4 rounded-full p-1.5 text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50",children:(0,bn.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-4",children:(0,bn.jsx)("path",{d:"M18 6 6 18M6 6l12 12"})})}),t]})]}):null}function Ux({className:e="",...n}){return(0,bn.jsx)("div",{className:["mb-4 space-y-1.5 pr-8",e].join(" "),...n})}function qx({className:e="",...n}){let t=Ae.useContext(pl);return(0,bn.jsx)("h2",{id:t?.titleId,className:["text-xl font-bold tracking-tight",e].filter(Boolean).join(" "),...n})}function Gx({className:e="",...n}){return(0,bn.jsx)("p",{className:["text-sm leading-relaxed text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}function Fx({className:e="",...n}){return(0,bn.jsx)("div",{className:["mt-6 flex flex-wrap justify-end gap-3",e].filter(Boolean).join(" "),...n})}function $p({className:e="",children:n,...t}){let a=Ae.useContext(pl);return(0,bn.jsx)("button",{type:"button",onClick:()=>a?.setOpen(!1),className:e,...t,children:n})}var qi=N(S()),c2="w-full rounded-[var(--input-radius)] border bg-[var(--surface)] text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-60",d2={sm:"h-8 px-3 text-xs",md:"h-10 px-4 text-sm",lg:"h-12 px-5 text-base"};function ea({invalid:e=!1,size:n="md",radius:t="md",startIcon:a,endIcon:r,className:i="",style:o,...l}){let s=e?"border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30":"border-[var(--border-strong)] focus:border-[var(--ring)] focus:ring-[var(--ring)]/30",u=(0,qi.jsx)("input",{"aria-invalid":e||void 0,className:z(c2,d2[n],s,a?"pl-10":"",r?"pr-10":"",i),style:Ye({"--input-radius":Gn(t),...o}),...l});return!a&&!r?u:(0,qi.jsxs)("div",{className:"relative flex items-center",children:[a?(0,qi.jsx)("span",{className:"pointer-events-none absolute left-3 flex text-[var(--muted)]",children:a}):null,u,r?(0,qi.jsx)("span",{className:"absolute right-3 flex text-[var(--muted)]",children:r}):null]})}var qa=N(S()),p2={primary:"bg-[var(--primary)]",accent:"bg-[var(--accent)]",success:"bg-[var(--success)]",warning:"bg-[var(--warning)]",danger:"bg-[var(--danger)]"};function Sr({value:e,max:n=100,tone:t="primary",showValue:a=!1,label:r,size:i="md",className:o="",...l}){let s=Math.min(100,Math.max(0,e/n*100));return(0,qa.jsxs)("div",{className:o,...l,children:[a||r?(0,qa.jsxs)("div",{className:"mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--muted)]",children:[(0,qa.jsx)("span",{children:r}),a?(0,qa.jsxs)("span",{children:[Math.round(s),"%"]}):null]}):null,(0,qa.jsx)("div",{role:"progressbar","aria-valuenow":e,"aria-valuemin":0,"aria-valuemax":n,"aria-label":r??"Progress",className:["w-full overflow-hidden rounded-full bg-[var(--surface-muted)]",i==="sm"?"h-1.5":"h-2.5"].join(" "),children:(0,qa.jsx)("div",{className:["h-full rounded-full transition-[width] duration-500 ease-out",p2[t]].join(" "),style:{width:`${s}%`}})})]})}var Ga=N(S());function Wp({options:e=[],invalid:n=!1,placeholder:t,className:a="",children:r,...i}){return(0,Ga.jsxs)("div",{className:"relative",children:[(0,Ga.jsxs)("select",{"aria-invalid":n||void 0,className:["w-full appearance-none rounded-xl border bg-[var(--surface)] px-4 py-2.5 pr-10 text-sm text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",n?"border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30":"border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30",a].filter(Boolean).join(" "),...i,children:[t?(0,Ga.jsx)("option",{value:"",children:t}):null,e.map(l=>(0,Ga.jsx)("option",{value:l.value,disabled:l.disabled,children:l.label},l.value)),r]}),(0,Ga.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:"pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]",children:(0,Ga.jsx)("path",{d:"m6 9 6 6 6-6"})})]})}var kr=N(S());function ml({orientation:e="horizontal",label:n,className:t="",...a}){return e==="vertical"?(0,kr.jsx)("div",{role:"separator","aria-orientation":"vertical",className:["h-full w-px shrink-0 bg-[var(--border)]",t].filter(Boolean).join(" "),...a}):n?(0,kr.jsxs)("div",{role:"separator",className:["flex items-center gap-3 text-xs uppercase tracking-wider text-[var(--muted)]",t].filter(Boolean).join(" "),...a,children:[(0,kr.jsx)("span",{className:"h-px flex-1 bg-[var(--border)]"}),n,(0,kr.jsx)("span",{className:"h-px flex-1 bg-[var(--border)]"})]}):(0,kr.jsx)("div",{role:"separator","aria-orientation":"horizontal",className:["h-px w-full bg-[var(--border)]",t].filter(Boolean).join(" "),...a})}var bu=N(nn()),Fa=N(S());function fl({checked:e,defaultChecked:n=!1,onCheckedChange:t,label:a,description:r,size:i="md",disabled:o=!1,className:l="",...s}){let[u,d]=bu.useState(n),v=e!==void 0,p=v?e:u,f=`${bu.useId()}-label`;function x(){let m=!p;v||d(m),t?.(m)}let y=i==="sm"?"h-5 w-9":"h-6 w-11",A=i==="sm"?"size-3.5":"size-4.5",h=i==="sm"?"translate-x-4":"translate-x-5";return(0,Fa.jsxs)("div",{className:["flex items-start gap-3",l].filter(Boolean).join(" "),children:[(0,Fa.jsx)("button",{type:"button",role:"switch","aria-checked":p,"aria-labelledby":a?f:void 0,"aria-label":a?void 0:s["aria-label"],disabled:o,onClick:x,className:["relative inline-flex shrink-0 items-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50",y,p?"border-[var(--primary)] bg-[var(--primary)]":"border-[var(--border)] bg-[var(--surface-muted)]"].join(" "),...s,children:(0,Fa.jsx)("span",{"aria-hidden":"true",className:["pointer-events-none ml-0.5 block rounded-full bg-white shadow-sm transition-transform duration-200",A,p?h:"translate-x-0"].join(" ")})}),a||r?(0,Fa.jsxs)("div",{className:"space-y-0.5",children:[a?(0,Fa.jsx)("p",{id:f,className:"text-sm font-medium text-[var(--foreground)]",children:a}):null,r?(0,Fa.jsx)("p",{className:"text-xs leading-relaxed text-[var(--muted)]",children:r}):null]}):null]})}var na=N(S());function Yx({className:e="",...n}){return(0,na.jsx)("div",{className:"w-full overflow-x-auto rounded-2xl border border-[var(--border)]",children:(0,na.jsx)("table",{className:["w-full border-collapse text-left text-sm",e].filter(Boolean).join(" "),...n})})}function Px({className:e="",...n}){return(0,na.jsx)("thead",{className:["bg-[var(--surface-muted)]/60",e].filter(Boolean).join(" "),...n})}function Zx({className:e="",...n}){return(0,na.jsx)("tbody",{className:["divide-y divide-[var(--border)]",e].filter(Boolean).join(" "),...n})}function em({className:e="",...n}){return(0,na.jsx)("tr",{className:["transition-colors hover:bg-[var(--surface-muted)]/50",e].filter(Boolean).join(" "),...n})}function gl({className:e="",...n}){return(0,na.jsx)("th",{className:["whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}function hl({className:e="",...n}){return(0,na.jsx)("td",{className:["px-4 py-3.5 text-[var(--muted-foreground)]",e].filter(Boolean).join(" "),...n})}function Qx({className:e="",...n}){return(0,na.jsx)("caption",{className:["px-4 py-3 text-left text-xs text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}var ft=N(nn()),Gi=N(S()),nm=ft.createContext(null);function Xx({defaultValue:e,value:n,onValueChange:t,className:a="",children:r,...i}){let[o,l]=ft.useState(e),s=ft.useId(),u=n!==void 0,d=u?n:o;function v(p){u||l(p),t?.(p)}return(0,Gi.jsx)(nm.Provider,{value:{value:d,setValue:v,baseId:s},children:(0,Gi.jsx)("div",{className:a,...i,children:r})})}function Kx({className:e="",onKeyDown:n,...t}){let a=ft.useRef(null);function r(i){if(n?.(i),i.defaultPrevented||!["ArrowRight","ArrowLeft","Home","End"].includes(i.key))return;let l=Array.from(a.current?.querySelectorAll('[role="tab"]:not([disabled])')??[]);if(l.length===0)return;let s=l.indexOf(document.activeElement),u=s<0?0:s,d=u;i.key==="ArrowRight"&&(d=(u+1)%l.length),i.key==="ArrowLeft"&&(d=(u-1+l.length)%l.length),i.key==="Home"&&(d=0),i.key==="End"&&(d=l.length-1),i.preventDefault(),l[d].focus(),l[d].click()}return(0,Gi.jsx)("div",{ref:a,role:"tablist","aria-orientation":"horizontal",onKeyDown:r,className:["inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1",e].filter(Boolean).join(" "),...t})}function xu({value:e,className:n="",children:t,...a}){let r=ft.useContext(nm),i=r?.value===e;return(0,Gi.jsx)("button",{type:"button",role:"tab",id:`tab-${r?.baseId}-${e}`,"aria-selected":i,"aria-controls":`panel-${r?.baseId}-${e}`,tabIndex:i?0:-1,onClick:()=>r?.setValue(e),className:["rounded-full px-4 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50",i?"bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm":"text-[var(--muted)] hover:text-[var(--foreground)]",n].filter(Boolean).join(" "),...a,children:t})}function yu({value:e,className:n="",children:t,...a}){let r=ft.useContext(nm);return r?.value!==e?null:(0,Gi.jsx)("div",{role:"tabpanel",id:`panel-${r?.baseId}-${e}`,"aria-labelledby":`tab-${r?.baseId}-${e}`,tabIndex:0,className:["focus-visible:outline-none",n].filter(Boolean).join(" "),...a,children:t})}var $x=N(S());function Jx({invalid:e=!1,className:n="",rows:t=4,...a}){return(0,$x.jsx)("textarea",{rows:t,"aria-invalid":e||void 0,className:["w-full resize-y rounded-xl border bg-[var(--surface)] px-4 py-3 text-sm leading-relaxed text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",e?"border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30":"border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30",n].filter(Boolean).join(" "),...a})}var Nu=N(S()),m2={top:"bottom-full left-1/2 mb-2 -translate-x-1/2",bottom:"top-full left-1/2 mt-2 -translate-x-1/2",left:"right-full top-1/2 mr-2 -translate-y-1/2",right:"left-full top-1/2 ml-2 -translate-y-1/2"};function wu({label:e,side:n="top",children:t,className:a=""}){return(0,Nu.jsxs)("span",{className:["group relative inline-flex",a].filter(Boolean).join(" "),children:[t,(0,Nu.jsx)("span",{role:"tooltip",className:["pointer-events-none absolute z-40 w-max max-w-64 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1.5 text-xs font-medium text-[var(--foreground)] opacity-0 shadow-md transition-opacity duration-150","group-hover:opacity-100 group-focus-within:opacity-100",m2[n]].join(" "),children:e})]})}var Tu=N(nn());var at=N(S()),f2="max-w-[16rem] truncate rounded-sm transition-colors duration-150 motion-reduce:transition-none hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]";function Rr({items:e=[],maxItems:n=4,separator:t="chevron",size:a="sm",className:r="",...i}){let[o,l]=Tu.useState(!1);if(Tu.useEffect(()=>{l(!1)},[e.length,n]),e.length===0)return null;let s=!o&&e.length>n,u=Math.max(1,n-2),d=Math.max(1,e.length-u),v=s?[0,...e.slice(d).map((x,y)=>d+y)]:e.map((x,y)=>y),p=e.length-v.length,f=(0,at.jsx)("span",{"aria-hidden":"true",className:"flex shrink-0 items-center text-[var(--border-strong)]",children:t==="slash"?"/":t==="dot"?"\xB7":(0,at.jsx)("svg",{viewBox:"0 0 24 24",className:"size-3","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:(0,at.jsx)("path",{d:"M9 6l6 6-6 6"})})});return(0,at.jsx)("nav",{"aria-label":"Breadcrumb",className:r,...i,children:(0,at.jsx)("ol",{className:z("flex flex-wrap items-center gap-1.5",a==="sm"?"text-xs":"text-sm","text-[var(--muted)]"),children:v.map((x,y)=>{let A=e[x],h=x===e.length-1;return(0,at.jsxs)("li",{className:"flex min-w-0 items-center gap-1.5",children:[y>0?f:null,h||!A.href?(0,at.jsx)("span",{"aria-current":h?"page":void 0,className:"max-w-[16rem] truncate font-medium text-[var(--foreground)]",children:A.label}):(0,at.jsx)("a",{href:A.href,className:f2,children:A.label}),s&&y===0?(0,at.jsx)("button",{type:"button",onClick:()=>l(!0),"aria-label":`Show ${p} hidden breadcrumbs`,className:z("rounded-sm px-1 leading-none text-[var(--muted)]","transition-colors duration-150 motion-reduce:transition-none hover:text-[var(--foreground)]","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"),children:(0,at.jsx)("span",{"aria-hidden":"true",children:"\u2026"})}):null]},`${A.label}-${x}`)})})})}var Ar=N(S()),tm=[{label:"Home",href:"/"},{label:"Inventory",href:"/inventory"},{label:"Purchase orders"}],g2=[{label:"Home",href:"/"},{label:"Inventory",href:"/inventory"},{label:"Warehouses",href:"/inventory/warehouses"},{label:"Ahmedabad",href:"/inventory/warehouses/ahmedabad"},{label:"Goods received",href:"/inventory/warehouses/ahmedabad/grn"},{label:"GRN-2041"}];function am(){return(0,Ar.jsxs)("div",{className:"space-y-6",children:[(0,Ar.jsx)(Rr,{items:tm}),(0,Ar.jsx)(Rr,{items:g2,maxItems:4}),(0,Ar.jsx)(Rr,{items:tm,separator:"slash",size:"md"}),(0,Ar.jsx)(Rr,{items:tm,separator:"dot"})]})}var Wx=N(S()),h2={prose:"max-w-2xl",content:"max-w-4xl",page:"max-w-6xl",wide:"max-w-screen-2xl",full:"max-w-none"},v2={none:"px-0",sm:"px-4",md:"px-6",lg:"px-10"},b2={none:"py-0",sm:"py-4",md:"py-8",lg:"py-12",xl:"py-20"};function rm({size:e="page",maxWidth:n,gutter:t="md",paddingY:a="none",center:r=!0,as:i="div",className:o="",style:l,...s}){return(0,Wx.jsx)(i,{className:z("w-full",h2[e],v2[t],b2[a],r&&"mx-auto",o),style:n===void 0?l:{maxWidth:Pp(n),...l},...s})}var ta=N(S()),x2=[{size:"prose",label:"prose \xB7 max-w-2xl",note:"Long-form text: policies, guides."},{size:"content",label:"content \xB7 max-w-4xl",note:"Docs and articles."},{size:"page",label:"page \xB7 max-w-6xl",note:"The default page column."},{size:"wide",label:"wide \xB7 max-w-screen-2xl",note:"Dashboards and tables."}];function im(){return(0,ta.jsxs)("div",{className:"space-y-4",children:[x2.map(e=>(0,ta.jsxs)(rm,{size:e.size,gutter:"md",paddingY:"sm",className:"rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] bg-[var(--surface-muted)]",children:[(0,ta.jsx)("p",{className:"text-sm font-medium text-[var(--foreground)]",children:e.label}),(0,ta.jsx)("p",{className:"text-xs text-[var(--muted)]",children:e.note})]},e.size)),(0,ta.jsx)(rm,{as:"section",size:"page",maxWidth:520,gutter:"lg",paddingY:"md",className:"rounded-[var(--radius-md)] border border-[var(--border)]",children:(0,ta.jsxs)("p",{className:"text-sm text-[var(--foreground)]",children:["Escape hatch: ",(0,ta.jsxs)("code",{className:"text-[var(--muted)]",children:["maxWidth=","{520}"]})," wins over the named size."]})})]})}var Pe=N(S()),y2={2:"sm:grid-cols-2",3:"sm:grid-cols-2 lg:grid-cols-3",4:"sm:grid-cols-2 lg:grid-cols-4"},w2={sm:"1rem",md:"1.5rem",lg:"2rem"};function om({heading:e,subheading:n,features:t=[],columns:a=3,variant:r="default",gap:i="md",align:o="left",className:l="",style:s,...u}){let d=o==="center";return(0,Pe.jsxs)("section",{className:z("w-full",l),style:Ye({"--fg-gap":w2[i],...s}),...u,children:[e?(0,Pe.jsxs)("div",{className:z("mb-8 max-w-2xl space-y-2",d&&"mx-auto text-center"),children:[(0,Pe.jsx)("h2",{className:"text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl",children:e}),n?(0,Pe.jsx)("p",{className:"text-sm text-[var(--muted)] sm:text-base",children:n}):null]}):null,t.length?(0,Pe.jsx)("ul",{className:z("grid grid-cols-1",y2[a],"gap-[var(--fg-gap)]"),children:t.map((v,p)=>{let f=(0,Pe.jsxs)(Pe.Fragment,{children:[v.icon?(0,Pe.jsx)("span",{"aria-hidden":"true",className:"grid size-10 shrink-0 place-items-center rounded-[var(--radius-md)] bg-[var(--primary)]/10 text-[var(--primary)] [&_svg]:size-5",children:v.icon}):null,(0,Pe.jsxs)("div",{className:"min-w-0 space-y-1",children:[(0,Pe.jsx)("h3",{className:"text-sm font-semibold text-[var(--foreground)]",children:v.title}),v.description?(0,Pe.jsx)("p",{className:"line-clamp-2 text-sm leading-relaxed text-[var(--muted)]",children:v.description}):null]})]}),x=z("flex min-w-0 gap-3",r==="inline"?"flex-row":"flex-col",d?"items-center text-center":r==="inline"?"items-start":"",r==="bordered"&&"rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5",v.href&&"transition-colors hover:border-[var(--primary)]/40");return(0,Pe.jsx)("li",{className:"min-w-0",children:v.href?(0,Pe.jsx)("a",{href:v.href,className:z(x,"block rounded-[var(--radius-md)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"),children:f}):(0,Pe.jsx)("div",{className:x,children:f})},`${v.title}-${p}`)})}):(0,Pe.jsx)("p",{className:"rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] bg-[var(--surface-muted)] px-4 py-10 text-center text-sm text-[var(--muted)]",children:"No features yet \u2014 pass a features array to fill this grid."})]})}var Se=N(S()),Fi={invoice:(0,Se.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Se.jsx)("path",{d:"M6 2h12v20l-3-2-3 2-3-2-3 2V2Z"}),(0,Se.jsx)("path",{d:"M9 8h6M9 12h6"})]}),upi:(0,Se.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Se.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),(0,Se.jsx)("path",{d:"M3 10h18"})]}),reports:(0,Se.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:(0,Se.jsx)("path",{d:"M4 20V10M10 20V4M16 20v-7M22 20H2"})}),staff:(0,Se.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Se.jsx)("circle",{cx:"9",cy:"8",r:"3"}),(0,Se.jsx)("path",{d:"M3 20a6 6 0 0 1 12 0M17 11h4M19 9v4"})]}),sync:(0,Se.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Se.jsx)("path",{d:"M21 12a9 9 0 0 1-15.5 6.2M3 12a9 9 0 0 1 15.5-6.2"}),(0,Se.jsx)("path",{d:"M21 4v5h-5M3 20v-5h5"})]}),shield:(0,Se.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Se.jsx)("path",{d:"M12 3 4 6v6c0 4.4 3.4 8.4 8 9 4.6-.6 8-4.6 8-9V6l-8-3Z"}),(0,Se.jsx)("path",{d:"m9 12 2 2 4-4"})]})},ey=[{icon:Fi.invoice,title:"GST invoices in seconds",description:"Pull a saved item, pick a rate and print. The return-ready summary is already waiting.",href:"#"},{icon:Fi.upi,title:"UPI and card payments",description:"Send a payment link on WhatsApp and watch the invoice settle itself."},{icon:Fi.reports,title:"Reports for your CA",description:"GSTR-1, TDS and stock movement exported as one workbook at month end.",href:"#"},{icon:Fi.staff,title:"Roles for every counter",description:"Cashiers see today\u2019s bills. Owners see margins. Nothing in between."},{icon:Fi.sync,title:"Tally and API sync",description:"Two-way sync with Tally Prime, or push to your own warehouse with the API."},{icon:Fi.shield,title:"Data stays in India",description:"Hosted in Mumbai, encrypted at rest, with a daily export you own."}];function lm(){return(0,Se.jsxs)("div",{className:"space-y-14",children:[(0,Se.jsx)(om,{heading:"Built for how Indian shops actually bill",subheading:"Everything in Orbit Books is there because a retailer asked for it.",features:ey,columns:3}),(0,Se.jsx)(om,{heading:"Why teams switch",subheading:"Three things you notice in the first week.",features:ey.slice(0,3),columns:3,variant:"bordered",align:"center"})]})}var cn=N(S()),N2={sm:"gap-6",md:"gap-10",lg:"gap-16"},T2={2:"sm:grid-cols-2",3:"sm:grid-cols-3",4:"sm:grid-cols-4",5:"sm:grid-cols-5"},ny="rounded-sm text-sm transition-colors duration-150 motion-reduce:transition-none hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]";function ty({brand:e,columns:n=[],bottom:t,legal:a=[],children:r,columnCount:i=4,gap:o="lg",divider:l=!0,tone:s="surface",className:u="",style:d,...v}){let p=!!t||a.length>0;return(0,cn.jsx)("footer",{className:z("w-full border-t border-[var(--border)] px-6 py-12","bg-[var(--ft-bg)] text-[var(--muted)]",u),style:Ye({"--ft-bg":`var(--${s})`,...d}),...v,children:(0,cn.jsxs)("div",{className:"mx-auto flex max-w-6xl flex-col gap-12",children:[e||n.length>0?(0,cn.jsxs)("div",{className:z("grid grid-cols-1",T2[i],N2[o]),children:[e?(0,cn.jsx)("div",{className:"max-w-xs space-y-3",children:e}):null,n.map(f=>(0,cn.jsxs)("div",{className:"min-w-0 space-y-3",children:[(0,cn.jsx)("h3",{className:"text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]",children:f.heading}),(0,cn.jsx)("ul",{className:"space-y-2",children:f.links.map(x=>(0,cn.jsx)("li",{children:(0,cn.jsx)("a",{href:x.href,className:ny,children:x.label})},x.href))})]},f.heading))]}):null,r,p?(0,cn.jsxs)("div",{className:z("flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between",l&&"border-t border-[var(--border)]"),children:[(0,cn.jsx)("p",{className:"text-sm",children:t}),a.length>0?(0,cn.jsx)("ul",{className:"flex flex-wrap gap-4",children:a.map(f=>(0,cn.jsx)("li",{children:(0,cn.jsx)("a",{href:f.href,className:ny,children:f.label})},f.href))}):null]}):null]})})}var tn=N(S()),C2=[{heading:"Product",links:[{label:"Orbit ERP",href:"/products/orbit-erp"},{label:"Orbit Sync",href:"/products/orbit-sync"},{label:"Orbit Payroll",href:"/products/orbit-payroll"},{label:"Pricing",href:"/pricing"}]},{heading:"Company",links:[{label:"About us",href:"/about"},{label:"Careers",href:"/careers"},{label:"Press kit",href:"/press"},{label:"Contact",href:"/contact"}]},{heading:"Resources",links:[{label:"Documentation",href:"/docs"},{label:"Help centre",href:"/help"},{label:"API reference",href:"/docs/api"},{label:"Status",href:"/status"}]},{heading:"Offices",links:[{label:"Ahmedabad",href:"/offices/ahmedabad"},{label:"Bengaluru",href:"/offices/bengaluru"},{label:"Pune",href:"/offices/pune"}]}],S2=[{label:"Privacy policy",href:"/legal/privacy"},{label:"Terms of service",href:"/legal/terms"},{label:"Refund policy",href:"/legal/refunds"}];function k2(){return(0,tn.jsxs)("div",{className:"space-y-3",children:[(0,tn.jsxs)("div",{className:"flex items-center gap-2",children:[(0,tn.jsx)("span",{className:"grid size-8 place-items-center rounded-[var(--radius-md)] bg-[var(--primary)] text-sm font-bold text-[var(--primary-foreground)]",children:"M"}),(0,tn.jsx)("span",{className:"text-sm font-semibold text-[var(--foreground)]",children:"Meridian Retail"})]}),(0,tn.jsx)("p",{className:"text-sm leading-relaxed text-[var(--muted)]",children:"Inventory, billing and payroll for Indian retail chains. Built in Ahmedabad, used across 14 stores."})]})}function R2(){return(0,tn.jsx)("div",{className:"rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-muted)] p-5 sm:p-6",children:(0,tn.jsxs)("form",{className:"flex flex-col gap-3 sm:flex-row sm:items-end",children:[(0,tn.jsxs)("div",{className:"min-w-0 flex-1 space-y-1.5",children:[(0,tn.jsx)("label",{htmlFor:"footer-newsletter-email",className:"block text-sm font-medium text-[var(--foreground)]",children:"Monthly product notes"}),(0,tn.jsx)("input",{id:"footer-newsletter-email",type:"email",placeholder:"you@company.com",className:"h-10 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"})]}),(0,tn.jsx)("button",{type:"button",className:"h-10 shrink-0 rounded-full bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-muted)]",children:"Subscribe"})]})})}function sm(){return(0,tn.jsx)("div",{className:"overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]",children:(0,tn.jsx)(ty,{brand:(0,tn.jsx)(k2,{}),columns:C2,legal:S2,bottom:"\xA9 2026 Meridian Retail Pvt Ltd \xB7 GSTIN 24AABCM1234C1ZP",children:(0,tn.jsx)(R2,{})})})}var gt=N(S()),A2={sm:{pad:"clamp(2.5rem, 6vw, 3.5rem)",title:"clamp(1.75rem, 3.5vw, 2.25rem)",gap:"1.25rem"},md:{pad:"clamp(3.5rem, 8vw, 5rem)",title:"clamp(2.25rem, 5vw, 3rem)",gap:"1.25rem"},lg:{pad:"clamp(5rem, 11vw, 8rem)",title:"clamp(2.75rem, 7vw, 4rem)",gap:"1.5rem"}},E2={background:"bg-[var(--background)]",surface:"bg-[var(--surface)]",gradient:"bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent)]"};function um({eyebrow:e,title:n,description:t,primaryAction:a,secondaryAction:r,media:i,proof:o,align:l="left",mediaPosition:s="right",tone:u="background",size:d="md",className:v="",style:p,...f}){let x=A2[d],y=l==="center",A=!!i&&s!=="none",h=A&&s==="right";return(0,gt.jsx)("section",{className:z("relative w-full overflow-hidden py-[var(--hero-pad)]",E2[u],v),style:Ye({"--hero-pad":x.pad,"--hero-title":x.title,"--hero-gap":x.gap,...p}),...f,children:(0,gt.jsxs)("div",{className:z("mx-auto grid w-full max-w-6xl items-center gap-10 px-6",h?"grid-cols-1 lg:grid-cols-2":"grid-cols-1",y&&"text-center"),children:[(0,gt.jsxs)("div",{className:z("min-w-0 space-y-[var(--hero-gap)]",y&&"mx-auto max-w-2xl"),children:[e?(0,gt.jsx)("p",{className:"inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)]",children:e}):null,(0,gt.jsx)("h1",{className:"text-[length:var(--hero-title)] font-bold leading-[1.05] tracking-tight text-balance text-[var(--foreground)]",children:n}),t?(0,gt.jsx)("p",{className:z("max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg",y&&"mx-auto"),children:t}):null,a||r?(0,gt.jsxs)("div",{className:z("flex flex-wrap items-center gap-3 pt-1",y&&"justify-center"),children:[a,r]}):null,o?(0,gt.jsx)("div",{className:"pt-4",children:o}):null]}),A?(0,gt.jsx)("div",{className:z("relative min-w-0",!h&&"mt-2"),children:i}):null]})})}var le=N(S()),ay="inline-flex h-11 items-center justify-center rounded-full bg-[var(--primary)] px-6 text-sm font-semibold text-[var(--primary-foreground)] shadow-md shadow-[var(--primary)]/25 transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]",ry="inline-flex h-11 items-center justify-center rounded-full border border-[var(--border-strong)] px-6 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]";function z2(){return(0,le.jsxs)("div",{"aria-hidden":"true",className:"rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-lg)]",children:[(0,le.jsxs)("div",{className:"flex items-center gap-1.5",children:[(0,le.jsx)("span",{className:"size-2.5 rounded-full bg-[var(--danger)]/60"}),(0,le.jsx)("span",{className:"size-2.5 rounded-full bg-[var(--warning)]/60"}),(0,le.jsx)("span",{className:"size-2.5 rounded-full bg-[var(--success)]/60"})]}),(0,le.jsx)("div",{className:"mt-4 grid grid-cols-3 gap-3",children:[{label:"Collected",value:"\u20B918.4L"},{label:"Pending",value:"\u20B92.1L"},{label:"Overdue",value:"\u20B946,200"}].map(e=>(0,le.jsxs)("div",{className:"rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-muted)] p-3",children:[(0,le.jsx)("p",{className:"text-[11px] text-[var(--muted)]",children:e.label}),(0,le.jsx)("p",{className:"mt-1 text-base font-semibold tabular-nums text-[var(--foreground)]",children:e.value})]},e.label))}),(0,le.jsx)("div",{className:"mt-3 space-y-2",children:[["INV-2041","Meridian Retail","\u20B91,24,000"],["INV-2042","Kavya Textiles","\u20B986,500"],["INV-2043","Orbit Logistics","\u20B92,10,000"]].map(([e,n,t])=>(0,le.jsxs)("div",{className:"flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--border)] px-3 py-2 text-xs",children:[(0,le.jsx)("span",{className:"font-medium text-[var(--foreground)]",children:e}),(0,le.jsx)("span",{className:"min-w-0 truncate text-[var(--muted)]",children:n}),(0,le.jsx)("span",{className:"tabular-nums text-[var(--foreground)]",children:t})]},e))})]})}function cm(){return(0,le.jsxs)("div",{className:"space-y-16",children:[(0,le.jsx)(um,{eyebrow:"New \xB7 GST-ready invoicing",title:"Bill, collect and reconcile in one place",description:"Orbit Books turns a week of paperwork into an afternoon. Send invoices on WhatsApp, take UPI payments, and close the month before the chai gets cold.",primaryAction:(0,le.jsx)("a",{href:"#",className:ay,children:"Start a free trial"}),secondaryAction:(0,le.jsx)("a",{href:"#",className:ry,children:"See how it works"}),media:(0,le.jsx)(z2,{}),proof:(0,le.jsxs)("div",{className:"flex flex-wrap items-center gap-3 text-sm text-[var(--muted)]",children:[(0,le.jsx)("span",{className:"font-semibold text-[var(--foreground)]",children:"4.8 / 5"}),(0,le.jsx)("span",{"aria-hidden":"true",children:"\xB7"}),(0,le.jsx)("span",{children:"Trusted by 4,200+ Indian retailers"})]})}),(0,le.jsx)(um,{align:"center",mediaPosition:"none",tone:"gradient",size:"lg",eyebrow:"For CA practices",title:"One workspace for every client filing",description:"Deadlines, documents and approvals in a single queue \u2014 so nothing slips past the 20th.",primaryAction:(0,le.jsx)("a",{href:"#",className:ay,children:"Book a walkthrough"}),secondaryAction:(0,le.jsx)("a",{href:"#",className:ry,children:"Compare plans"})})]})}var Dt=N(nn());var ke=N(S()),M2={start:"me-auto",center:"mx-auto",end:"ms-auto"},D2="rounded-[var(--radius-sm)] px-3 py-2 text-sm transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",B2="text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",iy="block rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--muted-foreground)] transition-colors duration-150 motion-reduce:transition-none hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]";function dm({brand:e,links:n=[],actions:t,height:a=64,radius:r="none",tone:i="surface",blur:o=!1,bordered:l=!0,sticky:s=!0,elevation:u="none",align:d="start",activeHref:v,mobileBreakpoint:p=768,onNavigate:f,className:x="",style:y,...A}){let h=Dt.useId(),[m,b]=Dt.useState(!1),[w,k]=Dt.useState(!1);Dt.useEffect(()=>{let C=window.matchMedia(`(max-width: ${Math.max(1,p-1)}px)`),E=()=>k(C.matches);return E(),C.addEventListener("change",E),()=>C.removeEventListener("change",E)},[p]),Dt.useEffect(()=>{if(!m)return;let C=E=>{E.key==="Escape"&&b(!1)};return document.addEventListener("keydown",C),()=>document.removeEventListener("keydown",C)},[m]);let M=i==="transparent"?"transparent":o?`color-mix(in srgb, var(--${i}) 80%, transparent)`:`var(--${i})`,R=C=>C.active===!0||v!==void 0&&C.href===v;return(0,ke.jsxs)("header",{className:z("z-40 flex w-full items-center gap-3 px-4 sm:px-6","h-[var(--nav-h)] rounded-[var(--nav-radius)] bg-[var(--nav-bg)]","shadow-[var(--nav-shadow)] transition-shadow duration-200 motion-reduce:transition-none",l&&"border-b border-[var(--border)]",o&&"backdrop-blur-md",s?"sticky top-0":"relative",x),style:Ye({"--nav-h":`${a}px`,"--nav-radius":Gn(r),"--nav-bg":M,"--nav-shadow":wr(u),...y}),...A,children:[e?(0,ke.jsx)("div",{className:"flex shrink-0 items-center gap-2",children:e}):null,!w&&n.length>0?(0,ke.jsx)("nav",{"aria-label":"Main",className:z("flex items-center gap-1",M2[d]),children:n.map(C=>{let E=R(C),D=z(D2,B2,E&&"font-medium text-[var(--foreground)]");return C.children?.length?(0,ke.jsxs)("div",{className:"group relative",children:[(0,ke.jsxs)("a",{href:C.href,"aria-current":E?"page":void 0,"aria-haspopup":"true",onClick:()=>f?.(C),className:z(D,"inline-flex items-center gap-1"),children:[C.label,(0,ke.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",className:"size-3.5",children:(0,ke.jsx)("path",{d:"M6 9l6 6 6-6"})})]}),(0,ke.jsx)("div",{className:z("invisible absolute start-0 top-full z-50 min-w-48 rounded-[var(--radius-md)] border border-[var(--border)]","bg-[var(--surface)] p-1 opacity-0 shadow-[var(--shadow-md)]","transition-opacity duration-150 motion-reduce:transition-none","group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"),children:C.children.map(V=>(0,ke.jsx)("a",{href:V.href,onClick:()=>f?.({label:V.label,href:V.href}),className:iy,children:V.label},V.href))})]},C.href):(0,ke.jsx)("a",{href:C.href,"aria-current":E?"page":void 0,onClick:()=>f?.(C),className:D,children:C.label},C.href)})}):null,(0,ke.jsxs)("div",{className:z("flex shrink-0 items-center gap-2",(w||n.length===0)&&"ms-auto"),children:[t,w&&n.length>0?(0,ke.jsx)("button",{type:"button","aria-label":m?"Close menu":"Open menu","aria-expanded":m,"aria-controls":h,onClick:()=>b(C=>!C),className:z("grid size-10 place-items-center rounded-[var(--radius-sm)] text-[var(--foreground)]","transition-colors duration-150 motion-reduce:transition-none hover:bg-[var(--surface-muted)]","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"),children:(0,ke.jsx)("svg",{viewBox:"0 0 24 24",className:"size-5","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:(0,ke.jsx)("path",{d:m?"M6 6l12 12M18 6L6 18":"M4 7h16M4 12h16M4 17h16"})})}):null]}),w&&m&&n.length>0?(0,ke.jsx)("div",{id:h,className:z("absolute inset-x-0 top-full z-40 max-h-[70dvh] overflow-y-auto","border-b border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-md)]"),children:(0,ke.jsx)("nav",{"aria-label":"Mobile",className:"flex flex-col gap-1",children:n.map(C=>(0,ke.jsxs)(Dt.Fragment,{children:[(0,ke.jsx)("a",{href:C.href,"aria-current":R(C)?"page":void 0,onClick:()=>{f?.(C),b(!1)},className:z("rounded-[var(--radius-sm)] px-3 py-3 text-base text-[var(--foreground)]","transition-colors duration-150 motion-reduce:transition-none hover:bg-[var(--surface-muted)]","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",R(C)&&"font-medium"),children:C.label}),C.children?.length?(0,ke.jsx)("div",{className:"ms-3 flex flex-col gap-1 border-s border-[var(--border)] ps-3",children:C.children.map(E=>(0,ke.jsx)("a",{href:E.href,onClick:()=>{f?.({label:E.label,href:E.href}),b(!1)},className:z(iy,"py-2"),children:E.label},E.href))}):null]},C.href))})}):null]})}var Be=N(S()),oy=[{label:"Products",href:"/products",children:[{label:"Orbit ERP",href:"/products/orbit-erp"},{label:"Orbit Sync",href:"/products/orbit-sync"},{label:"Orbit Payroll",href:"/products/orbit-payroll"}]},{label:"Pricing",href:"/pricing"},{label:"Docs",href:"/docs"},{label:"Customers",href:"/customers"}];function ly(){return(0,Be.jsxs)("a",{href:"/",className:"flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",children:[(0,Be.jsx)("span",{className:"grid size-8 place-items-center rounded-[var(--radius-md)] bg-[var(--primary)] text-sm font-bold text-[var(--primary-foreground)]",children:"O"}),(0,Be.jsx)("span",{className:"text-sm font-semibold tracking-tight text-[var(--foreground)]",children:"Orbit\xA0Cloud"})]})}function sy(){return(0,Be.jsxs)(Be.Fragment,{children:[(0,Be.jsx)("a",{href:"/login",className:"hidden rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] sm:block",children:"Sign in"}),(0,Be.jsx)("a",{href:"/signup",className:"rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]",children:"Start free trial"})]})}function pm(){return(0,Be.jsxs)("div",{className:"flex flex-col gap-8",children:[(0,Be.jsx)("div",{className:"overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]",children:(0,Be.jsx)(dm,{brand:(0,Be.jsx)(ly,{}),links:oy,actions:(0,Be.jsx)(sy,{}),activeHref:"/pricing",sticky:!1,elevation:"sm"})}),(0,Be.jsxs)("div",{className:"relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-muted)] p-6",children:[(0,Be.jsx)(dm,{brand:(0,Be.jsx)(ly,{}),links:oy,actions:(0,Be.jsx)(sy,{}),tone:"transparent",blur:!0,align:"center",bordered:!1,sticky:!1}),(0,Be.jsx)("p",{className:"mt-8 max-w-md text-sm leading-relaxed text-[var(--muted)]",children:"A translucent header for a hero: the links sit centred and the bar picks up the colour behind it. Below 768 px the same links move into the menu button."})]})]})}var Bt=N(S());function mm({title:e,description:n,breadcrumbs:t,actions:a,align:r="start",divider:i=!1,sticky:o=!1,className:l="",children:s,...u}){return(0,Bt.jsxs)("div",{className:z("flex flex-col gap-4 pb-6",i&&"border-b border-[var(--border)]",o&&"sticky top-[var(--nav-h,64px)] z-30 bg-[var(--background)] backdrop-blur",r==="center"&&"items-center text-center",l),...u,children:[t?.length?(0,Bt.jsx)("div",{className:z(r==="center"&&"flex justify-center"),children:(0,Bt.jsx)(Rr,{items:t})}):null,(0,Bt.jsxs)("div",{className:z("flex w-full flex-wrap items-start gap-4",r==="center"?"justify-center":"justify-between"),children:[(0,Bt.jsxs)("div",{className:"min-w-0 space-y-1.5",children:[(0,Bt.jsx)("h1",{className:"text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl",children:e}),n?(0,Bt.jsx)("p",{className:"max-w-2xl text-sm leading-relaxed text-[var(--muted)]",children:n}):null]}),a?(0,Bt.jsx)("div",{className:"flex shrink-0 flex-wrap items-center gap-2",children:a}):null]}),s]})}var Fn=N(S()),O2=["All orders","Awaiting approval","In transit","Received"];function L2(){return(0,Fn.jsxs)(Fn.Fragment,{children:[(0,Fn.jsx)("button",{type:"button",className:"h-9 rounded-full border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",children:"Export CSV"}),(0,Fn.jsx)("button",{type:"button",className:"h-9 rounded-full bg-[var(--primary)] px-4 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]",children:"New purchase order"})]})}function fm(){return(0,Fn.jsxs)("div",{className:"space-y-12",children:[(0,Fn.jsx)(mm,{title:"Purchase orders",description:"Every order raised with your vendors, from approval to goods received at the Ahmedabad warehouse.",breadcrumbs:[{label:"Home",href:"/"},{label:"Inventory",href:"/inventory"},{label:"Purchase orders"}],actions:(0,Fn.jsx)(L2,{}),divider:!0,children:(0,Fn.jsx)("div",{className:"flex flex-wrap gap-1",children:O2.map((e,n)=>(0,Fn.jsx)("button",{type:"button",className:["rounded-full px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",n===0?"bg-[var(--primary)]/12 font-medium text-[var(--foreground)]":"text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"].filter(Boolean).join(" "),children:e},e))})}),(0,Fn.jsx)(mm,{title:"Settings",description:"Manage your stores, tax profiles and team access.",align:"center",divider:!0})]})}var he=N(S());function j2(){return(0,he.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:3,strokeLinecap:"round",strokeLinejoin:"round",className:"size-2.5",children:(0,he.jsx)("path",{d:"M20 6 9 17l-5-5"})})}function _2(){return(0,he.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:3,strokeLinecap:"round",strokeLinejoin:"round",className:"size-2.5",children:(0,he.jsx)("path",{d:"M18 6 6 18M6 6l12 12"})})}function Cu({name:e,price:n,period:t="/month",originalPrice:a,description:r,features:i=[],cta:o,footnote:l,featured:s=!1,badge:u="Popular",current:d=!1,radius:v="xl",className:p="",style:f,...x}){return(0,he.jsxs)("div",{className:z("relative flex min-w-0 flex-col gap-4 border bg-[var(--surface)] p-6","rounded-[var(--pc-radius)] shadow-[var(--pc-shadow)]",s?"border-[var(--primary)] ring-1 ring-[var(--primary)]":"border-[var(--border)]",p),style:Ye({"--pc-radius":Gn(v),"--pc-shadow":s?"var(--shadow-lg)":"var(--shadow-sm)",...f}),...x,children:[s?(0,he.jsx)("span",{className:"absolute -top-3 start-6 rounded-full bg-[var(--primary)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary-foreground)]",children:u}):null,(0,he.jsxs)("div",{className:"space-y-1",children:[(0,he.jsxs)("div",{className:"flex flex-wrap items-center gap-2",children:[(0,he.jsx)("h3",{className:"text-base font-semibold text-[var(--foreground)]",children:e}),d?(0,he.jsx)("span",{className:"rounded-full bg-[var(--success)]/12 px-2 py-0.5 text-[10px] font-medium text-[var(--success)]",children:"Current plan"}):null]}),r?(0,he.jsx)("p",{className:"text-sm leading-relaxed text-[var(--muted)]",children:r}):null]}),(0,he.jsxs)("div",{className:"flex flex-wrap items-baseline gap-1.5",children:[(0,he.jsx)("span",{className:"text-3xl font-bold tabular-nums text-[var(--foreground)]",children:n}),t?(0,he.jsx)("span",{className:"text-sm text-[var(--muted)]",children:t}):null,a?(0,he.jsx)("span",{className:"text-sm text-[var(--muted)] line-through",children:a}):null]}),i.length?(0,he.jsx)("ul",{className:"space-y-2 border-t border-[var(--border)] pt-4",children:i.map((y,A)=>{let h=y.included===!1;return(0,he.jsxs)("li",{className:z("flex items-start gap-2 text-sm",h?"text-[var(--muted)]":"text-[var(--foreground)]"),children:[(0,he.jsx)("span",{"aria-hidden":"true",className:z("mt-0.5 grid size-4 shrink-0 place-items-center rounded-full",h?"bg-[var(--surface-muted)] text-[var(--muted)]":"bg-[var(--success)]/15 text-[var(--success)]"),children:h?(0,he.jsx)(_2,{}):(0,he.jsx)(j2,{})}),(0,he.jsxs)("span",{className:"min-w-0",children:[y.label,y.note?(0,he.jsx)("span",{className:"block text-xs text-[var(--muted)]",children:y.note}):null]})]},`${y.label}-${A}`)})}):null,(0,he.jsxs)("div",{className:"mt-auto space-y-2 pt-2",children:[o,l?(0,he.jsx)("p",{className:"text-center text-xs text-[var(--muted)]",children:l}):null]})]})}var aa=N(S()),cy="inline-flex h-10 w-full items-center justify-center rounded-full px-6 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]",H2=`${cy} bg-[var(--primary)] text-[var(--primary-foreground)] hover:brightness-110`,uy=`${cy} border border-[var(--border-strong)] text-[var(--foreground)] hover:bg-[var(--surface-muted)]`,I2=[{label:"1 store, 2 users"},{label:"GST invoices",note:"up to 200 a month"},{label:"UPI payment link"},{label:"E-way bills",included:!1}],V2=[{label:"5 stores, 12 users",note:"add more at \u20B9299 each"},{label:"GST invoices",note:"unlimited"},{label:"UPI, cards and net banking"},{label:"E-way bills and TDS reports"}],U2=[{label:"Unlimited stores and users"},{label:"Multi-GSTIN consolidation"},{label:"API and Tally sync"},{label:"Dedicated account manager",note:"named contact, 4-hour SLA"}];function gm(){return(0,aa.jsxs)("div",{className:"grid grid-cols-1 gap-6 md:grid-cols-3",children:[(0,aa.jsx)(Cu,{name:"Starter",price:"\u20B9499",period:"/month",description:"For a single shop getting off paper.",features:I2,cta:(0,aa.jsx)("a",{href:"#",className:uy,children:"Start free trial"}),footnote:"GST extra. Cancel anytime."}),(0,aa.jsx)(Cu,{name:"Growth",price:"\u20B91,499",period:"/month",originalPrice:"\u20B91,999",description:"For retailers billing across a few counters.",features:V2,featured:!0,badge:"Popular",cta:(0,aa.jsx)("a",{href:"#",className:H2,children:"Start free trial"}),footnote:"14 days free, no card needed."}),(0,aa.jsx)(Cu,{name:"Enterprise",price:"Custom",period:"",description:"For chains and CA practices with many entities.",features:U2,current:!0,cta:(0,aa.jsx)("a",{href:"#",className:uy,children:"Manage plan"}),footnote:"Annual billing only."})]})}var vl=N(nn());var se=N(S()),q2={primary:"bg-[var(--primary)]/15 text-[var(--foreground)]",accent:"bg-[var(--accent)]/15 text-[var(--foreground)]",danger:"bg-[var(--danger)]/15 text-[var(--foreground)]"},G2={primary:"bg-[var(--primary)]",accent:"bg-[var(--accent)]",danger:"bg-[var(--danger)]"},F2={sm:"text-xs",md:"text-sm",lg:"text-base"};function hm({items:e=[],groups:n=[],width:t=280,size:a="md",radius:r="lg",tone:i="surface",elevation:o="sm",padding:l="sm",collapsible:s=!1,collapsed:u,defaultCollapsed:d=!1,onCollapsedChange:v,activeHref:p,onNavigate:f,header:x,footer:y,sticky:A=!0,className:h="",style:m,...b}){let w=vl.useId(),[k,M]=vl.useState(d),[R,C]=vl.useState(null),E=u??k,D=n.length?n:e.length?[{items:e}]:[];function V(){let L=!E;u===void 0&&M(L),v?.(L)}function Ze(L,ie){return z("relative flex w-full items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 text-start","h-[var(--sb-item-h)]",F2[a],"text-[var(--muted-foreground)] transition-colors duration-150 motion-reduce:transition-none","hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",L&&"bg-[var(--primary)]/12 font-medium text-[var(--foreground)]",ie&&"pointer-events-none opacity-40")}function re(L){let ie=L.active===!0||p!==void 0&&L.href===p,G=L.disabled===!0,Ee=L.children??[],ht=Ee.length>0,j=`${w}-${L.id}-children`,ye=R===L.id,Ve=L.badge!==void 0&&!E?(0,se.jsx)("span",{className:z("rounded-full px-1.5 py-0.5 text-[11px] leading-none",q2[L.badgeTone??"primary"]),children:L.badge}):null,yn=ht&&!E?(0,se.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",className:z("size-3.5 shrink-0 transition-transform duration-150 motion-reduce:transition-none",ye&&"rotate-90"),children:(0,se.jsx)("path",{d:"M9 6l6 6-6 6"})}):null,O=(0,se.jsxs)(se.Fragment,{children:[(0,se.jsx)("span",{className:"grid size-5 shrink-0 place-items-center [&_svg]:size-4","aria-hidden":"true",children:L.icon}),(0,se.jsx)("span",{className:z("truncate",E&&"sr-only"),children:L.label}),Ve||yn?(0,se.jsxs)("span",{className:"ms-auto flex shrink-0 items-center gap-1.5",children:[Ve,yn]}):null,L.badge!==void 0&&E?(0,se.jsx)("span",{"aria-hidden":"true",className:z("absolute end-1.5 top-1.5 size-1.5 rounded-full",G2[L.badgeTone??"primary"])}):null]});return ht?(0,se.jsxs)("li",{children:[(0,se.jsx)("button",{type:"button","aria-expanded":ye,"aria-controls":j,"aria-disabled":G||void 0,title:E?L.label:void 0,onClick:()=>{G||C(ye?null:L.id)},className:Ze(ie,G),children:O}),ye&&!E?(0,se.jsx)("ul",{id:j,className:"ms-5 mt-0.5 flex flex-col gap-0.5 border-s border-[var(--border)] ps-2",children:Ee.map(rt=>re(rt))}):null]},L.id):(0,se.jsx)("li",{children:(0,se.jsx)("a",{href:L.href??"#",title:E?L.label:void 0,"aria-current":ie?"page":void 0,"aria-disabled":G||void 0,onClick:rt=>{if(G){rt.preventDefault();return}f?.(L)},className:Ze(ie,G),children:O})},L.id)}return(0,se.jsxs)("aside",{"aria-label":"Sidebar","data-collapsed":E||void 0,className:z("flex shrink-0 flex-col gap-1 overflow-y-auto border border-[var(--border)]","rounded-[var(--sb-radius)] bg-[var(--sb-bg)] p-[var(--sb-pad)]","shadow-[var(--sb-shadow)] transition-[width] duration-200 motion-reduce:transition-none",A&&"sticky top-0 max-h-dvh",h),style:Ye({"--sb-width":E?"64px":typeof t=="number"?`${t}px`:t,"--sb-radius":Gn(r),"--sb-pad":nl(l),"--sb-item-h":Yp[a],"--sb-bg":`var(--${i})`,"--sb-shadow":wr(o),width:"var(--sb-width)",...m}),...b,children:[x?(0,se.jsx)("div",{className:"mb-2 shrink-0",children:x}):null,(0,se.jsxs)("nav",{className:"flex min-h-0 flex-1 flex-col gap-2",children:[D.length===0?(0,se.jsx)("p",{className:"px-2.5 py-2 text-xs text-[var(--muted)]",children:"No navigation items"}):null,D.map((L,ie)=>(0,se.jsxs)("div",{className:"flex flex-col gap-0.5",children:[L.label?(0,se.jsx)("p",{className:z("px-2.5 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]",E&&"sr-only"),children:L.label}):null,(0,se.jsx)("ul",{className:"flex flex-col gap-0.5",children:L.items.map(G=>re(G))})]},L.label??`section-${ie}`))]}),s?(0,se.jsx)("button",{type:"button",onClick:V,"aria-expanded":!E,"aria-label":E?"Expand sidebar":"Collapse sidebar",className:z("mt-auto grid h-8 w-full place-items-center rounded-[var(--radius-sm)]","text-[var(--muted)] transition-colors duration-150 motion-reduce:transition-none","hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"),children:(0,se.jsx)("svg",{viewBox:"0 0 24 24",className:"size-4","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:(0,se.jsx)("path",{d:E?"M9 6l6 6-6 6":"M15 6l-6 6 6 6"})})}):null,y?(0,se.jsx)("div",{className:"mt-2 shrink-0",children:y}):null]})}var Oe=N(S());function Yi(e){return(0,Oe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,Oe.jsx)("path",{d:e})})}var dy=[{id:"dashboard",label:"Dashboard",href:"/dashboard",icon:Yi("M3 12l9-9 9 9v9H3z")},{id:"orders",label:"Orders",href:"/orders",icon:Yi("M4 6h16M4 12h16M4 18h10"),badge:12,badgeTone:"primary"},{id:"inventory",label:"Inventory",href:"/inventory",icon:Yi("M3 7l9-4 9 4-9 4-9-4zm0 6l9 4 9-4M3 19l9 4 9-4"),children:[{id:"stock",label:"Stock levels",href:"/inventory/stock"},{id:"purchase",label:"Purchase orders",href:"/inventory/purchase-orders"},{id:"vendors",label:"Vendors",href:"/inventory/vendors"}]},{id:"customers",label:"Customers",href:"/customers",icon:Yi("M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 7a4 4 0 108 0 4 4 0 10-8 0"),badge:3,badgeTone:"accent"},{id:"invoices",label:"Invoices",href:"/invoices",icon:Yi("M6 2h9l5 5v15H6zM9 12h8M9 16h5"),badge:2,badgeTone:"danger"},{id:"reports",label:"Reports",href:"/reports",icon:Yi("M4 20V10M10 20V4M16 20v-8"),disabled:!0}];function py({compact:e=!1}){return(0,Oe.jsxs)("div",{className:"flex items-center gap-2.5 px-1",children:[(0,Oe.jsx)("span",{className:"grid size-8 shrink-0 place-items-center rounded-[var(--radius-md)] bg-[var(--primary)] text-sm font-bold text-[var(--primary-foreground)]",children:"M"}),e?null:(0,Oe.jsxs)("span",{className:"min-w-0",children:[(0,Oe.jsx)("span",{className:"block truncate text-sm font-semibold text-[var(--foreground)]",children:"Meridian Retail"}),(0,Oe.jsx)("span",{className:"block truncate text-xs text-[var(--muted)]",children:"14 stores \xB7 Ahmedabad"})]})]})}function Y2(){return(0,Oe.jsxs)("div",{className:"flex items-center gap-2.5 rounded-[var(--radius-md)] border border-[var(--border)] p-2",children:[(0,Oe.jsx)("span",{className:"grid size-8 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-xs font-semibold text-[var(--accent-foreground)]",children:"PN"}),(0,Oe.jsxs)("span",{className:"min-w-0",children:[(0,Oe.jsx)("span",{className:"block truncate text-sm font-medium text-[var(--foreground)]",children:"Priya Nair"}),(0,Oe.jsx)("span",{className:"block truncate text-xs text-[var(--muted)]",children:"Operations lead"})]})]})}function vm(){return(0,Oe.jsxs)("div",{className:"flex flex-wrap items-start gap-6",children:[(0,Oe.jsx)(hm,{items:dy,header:(0,Oe.jsx)(py,{}),footer:(0,Oe.jsx)(Y2,{}),activeHref:"/orders",collapsible:!0,"aria-label":"Primary navigation"}),(0,Oe.jsx)(hm,{items:dy,collapsed:!0,header:(0,Oe.jsx)(py,{compact:!0}),activeHref:"/orders","aria-label":"Compact navigation",className:"h-[420px]"})]})}var Q=N(S());function P2(e=""){return e.trim().split(/\s+/).slice(0,2).map(n=>n[0]?.toUpperCase()??"").join("")}function my({rating:e}){let n=Math.max(0,Math.min(5,Math.round(e)));return(0,Q.jsx)("span",{role:"img","aria-label":`Rated ${n} out of 5`,className:"inline-flex items-center gap-0.5",children:Array.from({length:5},(t,a)=>(0,Q.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",stroke:"currentColor",strokeWidth:1.5,strokeLinejoin:"round",className:z("size-4",a<n?"fill-[var(--warning)] text-[var(--warning)]":"fill-none text-[var(--border-strong)]"),children:(0,Q.jsx)("path",{d:"m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.8 6.2 20.8l1.1-6.4L2.6 9.8l6.5-.9L12 3Z"})},a))})}function fy({className:e=""}){return(0,Q.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:"currentColor",className:z("size-5 text-[var(--primary)]",e),children:(0,Q.jsx)("path",{d:"M9.5 5C6.5 6.6 5 9.3 5 13v6h6v-6H8c0-2.2.8-3.9 2.4-5L9.5 5Zm9 0C15.5 6.6 14 9.3 14 13v6h6v-6h-3c0-2.2.8-3.9 2.4-5L18.5 5Z"})})}function bm({src:e,name:n,size:t}){let a=t==="sm"?"size-8 text-xs":t==="md"?"size-10 text-sm":"size-12 text-base";return e?(0,Q.jsx)("img",{src:e,alt:"","aria-hidden":"true",loading:"lazy",className:z("shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] object-cover",a)}):(0,Q.jsx)("span",{"aria-hidden":"true",className:z("inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--primary)]/15 font-semibold text-[var(--primary)]",a),children:P2(n)})}function bl({quote:e,author:n,role:t,company:a,avatar:r,rating:i,logo:o,href:l,variant:s="card",className:u="",...d}){let v=[t,a].filter(Boolean).join(", "),p=l?(0,Q.jsx)("a",{href:l,className:"rounded-[var(--radius-sm)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",children:e}):e;return s==="compact"?(0,Q.jsxs)("figure",{className:z("flex min-w-0 items-center gap-3",u),...d,children:[(0,Q.jsx)(bm,{src:r,name:n,size:"sm"}),(0,Q.jsxs)("div",{className:"min-w-0 flex-1",children:[(0,Q.jsx)("blockquote",{className:"line-clamp-1 text-sm leading-snug text-[var(--foreground)]",children:p}),(0,Q.jsxs)("figcaption",{className:"truncate text-xs text-[var(--muted)]",children:[n,v?` \u2014 ${v}`:""]})]}),o?(0,Q.jsx)("span",{className:"shrink-0 [&_svg]:h-5",children:o}):null]}):s==="quote"?(0,Q.jsxs)("figure",{className:z("mx-auto flex max-w-2xl flex-col items-center gap-4 text-center",u),...d,children:[i?(0,Q.jsx)(my,{rating:i}):(0,Q.jsx)(fy,{className:"size-8"}),(0,Q.jsx)("blockquote",{className:"text-xl font-medium leading-snug text-balance text-[var(--foreground)] sm:text-2xl",children:p}),(0,Q.jsxs)("figcaption",{className:"flex flex-wrap items-center justify-center gap-3",children:[(0,Q.jsx)(bm,{src:r,name:n,size:"md"}),(0,Q.jsxs)("span",{className:"min-w-0 text-start",children:[(0,Q.jsx)("span",{className:"block text-sm font-semibold text-[var(--foreground)]",children:n}),v?(0,Q.jsx)("span",{className:"block text-xs text-[var(--muted)]",children:v}):null]}),o?(0,Q.jsx)("span",{className:"ms-2 shrink-0 [&_svg]:h-6",children:o}):null]})]}):(0,Q.jsxs)("figure",{className:z("relative flex min-w-0 flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)]",u),...d,children:[i?(0,Q.jsx)(my,{rating:i}):(0,Q.jsx)(fy,{}),(0,Q.jsx)("blockquote",{className:"text-sm leading-relaxed text-[var(--foreground)] sm:text-base",children:p}),(0,Q.jsxs)("figcaption",{className:"mt-auto flex items-center gap-3",children:[(0,Q.jsx)(bm,{src:r,name:n,size:"md"}),(0,Q.jsxs)("div",{className:"min-w-0",children:[(0,Q.jsx)("p",{className:"truncate text-sm font-semibold text-[var(--foreground)]",children:n}),v?(0,Q.jsx)("p",{className:"truncate text-xs text-[var(--muted)]",children:v}):null]}),o?(0,Q.jsx)("span",{className:"ms-auto shrink-0 [&_svg]:h-6",children:o}):null]})]})}var zn=N(S()),Z2=(0,zn.jsxs)("svg",{viewBox:"0 0 120 24",fill:"none","aria-hidden":"true",className:"h-6 w-auto",children:[(0,zn.jsx)("rect",{x:"1",y:"4",width:"16",height:"16",rx:"4",fill:"var(--primary)",opacity:"0.18"}),(0,zn.jsx)("path",{d:"M5 12h8M9 8v8",stroke:"var(--primary)",strokeWidth:"1.6",strokeLinecap:"round"}),(0,zn.jsx)("text",{x:"24",y:"17",fill:"currentColor",fontSize:"11",fontWeight:"600",children:"Meridian Retail"})]});function xm(){return(0,zn.jsxs)("div",{className:"space-y-10",children:[(0,zn.jsxs)("div",{className:"grid grid-cols-1 gap-6 md:grid-cols-2",children:[(0,zn.jsx)(bl,{quote:"We used to close the month on the 9th. With Orbit Books the reconciliation is done by the 2nd, and I have stopped chasing cashiers for slips.",author:"Priya Nair",role:"Finance Controller",company:"Meridian Retail",rating:5,logo:Z2,href:"#"}),(0,zn.jsx)(bl,{quote:"Our three counters in Pune all bill into one GSTIN now. The e-way bill step alone saves us about four hours a week.",author:"Rohit Sharma",role:"Owner",company:"Kavya Textiles",rating:4})]}),(0,zn.jsx)(bl,{variant:"quote",quote:"It is the first billing tool our staff asked to keep after the trial.",author:"Anjali Deshmukh",role:"Operations Head",company:"Orbit Logistics",rating:5}),(0,zn.jsx)("div",{className:"divide-y divide-[var(--border)] rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]",children:[{quote:"Closed 1,200 invoices in a day without a single mismatch.",author:"Vikram Iyer",role:"Accounts Manager",company:"Sunrise Foods"},{quote:"The UPI link gets paid before the customer leaves the counter.",author:"Sneha Patil",role:"Store Manager",company:"Meridian Retail"}].map(e=>(0,zn.jsx)("div",{className:"p-4",children:(0,zn.jsx)(bl,{variant:"compact",...e})},e.author))})]})}var g=N(S()),Q2=[{label:"Starter",value:"starter"},{label:"Growth",value:"growth"},{label:"Enterprise",value:"enterprise"}];function X2(){return(0,g.jsxs)("div",{className:"space-y-6",children:[(0,g.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,g.jsx)(He,{children:"Start a project"}),(0,g.jsx)(He,{variant:"secondary",children:"Book a demo"}),(0,g.jsx)(He,{variant:"accent",children:"Upgrade"}),(0,g.jsx)(He,{variant:"outline",children:"Compare plans"}),(0,g.jsx)(He,{variant:"ghost",children:"Cancel"}),(0,g.jsx)(He,{variant:"danger",children:"Delete"})]}),(0,g.jsx)(ml,{}),(0,g.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,g.jsx)(He,{size:"sm",children:"Small"}),(0,g.jsx)(He,{size:"md",children:"Medium"}),(0,g.jsx)(He,{size:"lg",children:"Large"}),(0,g.jsx)(He,{loading:!0,children:"Deploying"}),(0,g.jsx)(He,{disabled:!0,children:"Disabled"})]})]})}function K2(){return(0,g.jsxs)("div",{className:"space-y-4",children:[(0,g.jsxs)("div",{className:"flex flex-wrap items-center gap-2",children:[(0,g.jsx)(Ce,{children:"Default"}),(0,g.jsx)(Ce,{variant:"primary",children:"Primary"}),(0,g.jsx)(Ce,{variant:"accent",children:"Accent"}),(0,g.jsx)(Ce,{variant:"success",dot:!0,children:"Active"}),(0,g.jsx)(Ce,{variant:"warning",children:"Pending"}),(0,g.jsx)(Ce,{variant:"danger",children:"Failed"}),(0,g.jsx)(Ce,{variant:"outline",children:"Draft"})]}),(0,g.jsxs)("div",{className:"flex items-center gap-3",children:[(0,g.jsx)("h3",{className:"text-lg font-semibold",children:"Orbit Desk"}),(0,g.jsx)(Ce,{variant:"success",dot:!0,children:"Live"})]})]})}function J2(){return(0,g.jsxs)("div",{className:"grid gap-4 sm:grid-cols-2",children:[(0,g.jsxs)(_i,{interactive:!0,children:[(0,g.jsxs)(tl,{children:[(0,g.jsx)(Ce,{variant:"primary",children:"ERP"}),(0,g.jsx)(al,{children:"Orbit ERP"}),(0,g.jsx)(rl,{children:"Inventory, payroll and reporting in one workspace for growing teams."})]}),(0,g.jsx)(Zp,{children:(0,g.jsxs)("ul",{className:"space-y-2 text-sm text-[var(--muted)]",children:[(0,g.jsx)("li",{children:"Multi-branch stock control"}),(0,g.jsx)("li",{children:"Attendance to payroll in one run"})]})}),(0,g.jsxs)(Rx,{children:[(0,g.jsx)(He,{size:"sm",children:"Open module"}),(0,g.jsx)(He,{size:"sm",variant:"ghost",children:"Docs"})]})]}),(0,g.jsxs)(_i,{children:[(0,g.jsxs)(tl,{children:[(0,g.jsx)(Ce,{variant:"accent",children:"Sync"}),(0,g.jsx)(al,{children:"Orbit Sync"}),(0,g.jsx)(rl,{children:"Two-way sync between your ERP, CRM and accounting stack."})]}),(0,g.jsxs)(Zp,{className:"space-y-3",children:[(0,g.jsx)(Sr,{value:72,label:"Records synced",showValue:!0,size:"sm"}),(0,g.jsx)("p",{className:"text-xs text-[var(--muted)]",children:"Last run 4 minutes ago \xB7 0 conflicts"})]})]})]})}function $2(){return(0,g.jsxs)("div",{className:"space-y-3",children:[(0,g.jsxs)(br,{children:[(0,g.jsx)(xr,{children:"Scheduled maintenance"}),(0,g.jsx)(yr,{children:"The payroll module will be read-only on Sunday from 02:00 to 03:00 IST."})]}),(0,g.jsxs)(br,{variant:"success",children:[(0,g.jsx)(xr,{children:"Payment received"}),(0,g.jsx)(yr,{children:"Invoice #INV-2041 was paid in full."})]}),(0,g.jsxs)(br,{variant:"warning",children:[(0,g.jsx)(xr,{children:"Trial ends in 3 days"}),(0,g.jsx)(yr,{children:"Add a payment method to keep your workspace active."})]}),(0,g.jsxs)(br,{variant:"danger",children:[(0,g.jsx)(xr,{children:"Could not save changes"}),(0,g.jsx)(yr,{children:"Check the highlighted fields and try again."})]})]})}function W2(){return(0,g.jsxs)("div",{className:"space-y-5",children:[(0,g.jsxs)("div",{className:"flex items-end gap-3",children:[(0,g.jsx)(ji,{name:"Vivek Chaudhary",size:"sm"}),(0,g.jsx)(ji,{name:"Priya Nair",tone:"accent",size:"md",status:"online"}),(0,g.jsx)(ji,{name:"Rahul Mehta",tone:"muted",size:"lg",status:"away"}),(0,g.jsx)(ji,{name:"Ananya Rao",size:"md",status:"offline"})]}),(0,g.jsxs)("div",{className:"flex items-center gap-3 rounded-xl border border-[var(--border)] p-3",children:[(0,g.jsx)(ji,{name:"Vivek Chaudhary",status:"online"}),(0,g.jsxs)("div",{className:"min-w-0",children:[(0,g.jsx)("p",{className:"truncate text-sm font-medium",children:"Vivek Chaudhary"}),(0,g.jsx)("p",{className:"truncate text-xs text-[var(--muted)]",children:"Frontend developer \xB7 Ahmedabad"})]}),(0,g.jsx)(Ce,{variant:"primary",className:"ml-auto",children:"Admin"})]})]})}function eT(){return(0,g.jsxs)("div",{className:"space-y-6",children:[(0,g.jsxs)("div",{children:[(0,g.jsx)("p",{className:"text-sm text-[var(--muted-foreground)]",children:"Account details"}),(0,g.jsx)(ml,{className:"my-4"}),(0,g.jsx)("p",{className:"text-sm text-[var(--muted-foreground)]",children:"Billing preferences"})]}),(0,g.jsx)(ml,{label:"or"}),(0,g.jsxs)("div",{className:"flex h-10 items-center gap-4 text-sm text-[var(--muted-foreground)]",children:[(0,g.jsx)("span",{children:"Monthly"}),(0,g.jsx)(ml,{orientation:"vertical"}),(0,g.jsx)("span",{children:"Yearly"})]})]})}function nT(){return(0,g.jsxs)("div",{className:"grid max-w-md gap-4",children:[(0,g.jsxs)("div",{className:"space-y-2",children:[(0,g.jsx)(En,{htmlFor:"demo-email",required:!0,hint:"We reply within a day",children:"Work email"}),(0,g.jsx)(ea,{id:"demo-email",type:"email",placeholder:"you@company.com"})]}),(0,g.jsxs)("div",{className:"space-y-2",children:[(0,g.jsx)(En,{htmlFor:"demo-search",children:"Search"}),(0,g.jsx)(ea,{id:"demo-search",placeholder:"Search invoices",startIcon:(0,g.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-4","aria-hidden":"true",children:[(0,g.jsx)("circle",{cx:"11",cy:"11",r:"7"}),(0,g.jsx)("path",{d:"m20 20-3.5-3.5"})]})})]}),(0,g.jsxs)("div",{className:"space-y-2",children:[(0,g.jsx)(En,{htmlFor:"demo-invalid",children:"GSTIN"}),(0,g.jsx)(ea,{id:"demo-invalid",invalid:!0,defaultValue:"24ABCDE"}),(0,g.jsx)("p",{className:"text-xs text-[var(--danger)]",children:"Enter a valid 15-character GSTIN."})]}),(0,g.jsxs)("div",{className:"space-y-2",children:[(0,g.jsx)(En,{htmlFor:"demo-disabled",children:"Workspace ID"}),(0,g.jsx)(ea,{id:"demo-disabled",disabled:!0,defaultValue:"acme-9f2c"})]})]})}function tT(){return(0,g.jsxs)("div",{className:"max-w-md space-y-2",children:[(0,g.jsx)(En,{htmlFor:"demo-message",hint:"Max 500 characters",children:"Message"}),(0,g.jsx)(Jx,{id:"demo-message",placeholder:"Tell us about the project\u2026"})]})}function aT(){return(0,g.jsxs)("div",{className:"grid max-w-md gap-4",children:[(0,g.jsxs)("div",{className:"space-y-2",children:[(0,g.jsx)(En,{htmlFor:"demo-plan",children:"Plan"}),(0,g.jsx)(Wp,{id:"demo-plan",options:Q2,placeholder:"Choose a plan",defaultValue:"growth"})]}),(0,g.jsxs)("div",{className:"space-y-2",children:[(0,g.jsx)(En,{htmlFor:"demo-team",children:"Team size"}),(0,g.jsx)(Wp,{id:"demo-team",defaultValue:"11-50",options:[{label:"1-10 people",value:"1-10"},{label:"11-50 people",value:"11-50"},{label:"51-200 people",value:"51-200"},{label:"200+ people",value:"200+",disabled:!0}]})]})]})}function rT(){return(0,g.jsxs)("div",{className:"max-w-md space-y-5",children:[(0,g.jsx)(fl,{defaultChecked:!0,label:"Email notifications",description:"Daily digest at 09:00 IST."}),(0,g.jsx)(fl,{label:"Two-factor authentication",description:"Require a code from your phone at sign-in."}),(0,g.jsx)(fl,{size:"sm",defaultChecked:!0,label:"Compact rows"}),(0,g.jsx)(fl,{disabled:!0,label:"Audit log export",description:"Available on the Enterprise plan."})]})}function iT(){return(0,g.jsxs)("div",{className:"grid max-w-md gap-5",children:[(0,g.jsxs)("div",{className:"space-y-2",children:[(0,g.jsx)(En,{htmlFor:"label-plain",children:"Workspace name"}),(0,g.jsx)(ea,{id:"label-plain",placeholder:"Acme Retail"})]}),(0,g.jsxs)("div",{className:"space-y-2",children:[(0,g.jsx)(En,{htmlFor:"label-required",required:!0,children:"Billing email"}),(0,g.jsx)(ea,{id:"label-required",type:"email",placeholder:"billing@acme.com"})]}),(0,g.jsxs)("div",{className:"space-y-2",children:[(0,g.jsx)(En,{htmlFor:"label-hint",hint:"Optional",children:"Internal note"}),(0,g.jsx)(ea,{id:"label-hint",placeholder:"Shown only to your team"})]})]})}function oT(){return(0,g.jsxs)("div",{className:"max-w-md space-y-4",children:[(0,g.jsx)(il,{defaultChecked:!0,label:"Include archived records",description:"Adds rows that were hidden more than 90 days ago."}),(0,g.jsx)(il,{label:"Email me a copy"}),(0,g.jsx)(il,{indeterminate:!0,label:"Select all invoices",description:"12 of 40 selected."}),(0,g.jsx)(il,{disabled:!0,label:"Auto-approve refunds"})]})}function lT(){return(0,g.jsxs)(wx,{defaultValue:"pricing",type:"single",children:[(0,g.jsx)(el,{value:"pricing",title:"How is pricing calculated?",subtitle:"Per workspace, per month",children:"Plans are billed per active user, with volume pricing above 50 seats. Annual billing takes 20% off the monthly rate."}),(0,g.jsx)(el,{value:"migration",title:"Can we migrate from spreadsheets?",children:"Yes \u2014 import Excel or CSV files and map columns once. Historical payroll runs are preserved with their original approval trail."}),(0,g.jsx)(el,{value:"security",title:"Where is data stored?",children:"Data stays in the region you choose at sign-up, encrypted at rest with per-tenant keys."}),(0,g.jsx)(el,{value:"support",title:"Do you offer onboarding?",disabled:!0,children:"Enterprise plans include a dedicated onboarding engineer."})]})}function sT(){return(0,g.jsxs)(Xx,{defaultValue:"overview",children:[(0,g.jsxs)(Kx,{children:[(0,g.jsx)(xu,{value:"overview",children:"Overview"}),(0,g.jsx)(xu,{value:"billing",children:"Billing"}),(0,g.jsx)(xu,{value:"team",children:"Team"})]}),(0,g.jsx)(yu,{value:"overview",className:"pt-4",children:(0,g.jsx)("p",{className:"text-sm leading-relaxed text-[var(--muted)]",children:"4 modules active \xB7 128 employees synced \xB7 last export 2 hours ago."})}),(0,g.jsx)(yu,{value:"billing",className:"pt-4",children:(0,g.jsx)("p",{className:"text-sm leading-relaxed text-[var(--muted)]",children:"Growth plan, billed annually. Next invoice \u20B91,84,000 on 1 Jan 2027."})}),(0,g.jsx)(yu,{value:"team",className:"pt-4",children:(0,g.jsx)("p",{className:"text-sm leading-relaxed text-[var(--muted)]",children:"12 members \xB7 3 admins \xB7 2 pending invites."})})]})}function uT(){return(0,g.jsxs)(Hx,{children:[(0,g.jsx)(Ix,{className:Jt("danger","md"),children:"Delete workspace"}),(0,g.jsxs)(Vx,{children:[(0,g.jsxs)(Ux,{children:[(0,g.jsx)(qx,{children:"Delete this workspace?"}),(0,g.jsx)(Gx,{children:"Every project, invoice and audit record will be removed. This cannot be undone."})]}),(0,g.jsxs)("div",{className:"space-y-2",children:[(0,g.jsxs)(En,{htmlFor:"demo-confirm",children:["Type ",(0,g.jsx)("span",{className:"font-mono text-[var(--foreground)]",children:"acme-9f2c"})," to confirm"]}),(0,g.jsx)(ea,{id:"demo-confirm",placeholder:"acme-9f2c"})]}),(0,g.jsxs)(Fx,{children:[(0,g.jsx)($p,{className:Jt("outline","sm"),children:"Cancel"}),(0,g.jsx)($p,{className:Jt("danger","sm"),children:"Delete workspace"})]})]})]})}function cT(){return(0,g.jsxs)("div",{className:"flex flex-wrap items-center gap-6",children:[(0,g.jsx)(wu,{label:"Delete project",children:(0,g.jsx)(He,{variant:"outline",size:"sm","aria-label":"Delete project",children:"Hover me"})}),(0,g.jsx)(wu,{label:"Shows below",side:"bottom",children:(0,g.jsx)(He,{variant:"ghost",size:"sm",children:"Bottom"})}),(0,g.jsx)(wu,{label:"Focus also reveals this",children:(0,g.jsx)("a",{href:"#top",className:"text-sm text-[var(--primary)] underline underline-offset-4",children:"Keyboard users"})})]})}function dT(){let e=[{id:"INV-2041",client:"Meridian Retail",amount:"\u20B91,24,000",status:"Paid"},{id:"INV-2042",client:"Kavya Textiles",amount:"\u20B986,500",status:"Pending"},{id:"INV-2043",client:"Orbit Logistics",amount:"\u20B92,10,000",status:"Paid"},{id:"INV-2044",client:"Sunrise Foods",amount:"\u20B942,000",status:"Overdue"}],n={Paid:"success",Pending:"warning",Overdue:"danger"};return(0,g.jsxs)(Yx,{children:[(0,g.jsx)(Qx,{children:"Invoices raised in October 2026."}),(0,g.jsx)(Px,{children:(0,g.jsxs)(em,{children:[(0,g.jsx)(gl,{children:"Invoice"}),(0,g.jsx)(gl,{children:"Client"}),(0,g.jsx)(gl,{className:"text-right",children:"Amount"}),(0,g.jsx)(gl,{children:"Status"})]})}),(0,g.jsx)(Zx,{children:e.map(t=>(0,g.jsxs)(em,{children:[(0,g.jsx)(hl,{className:"font-mono text-xs text-[var(--foreground)]",children:t.id}),(0,g.jsx)(hl,{className:"text-[var(--foreground)]",children:t.client}),(0,g.jsx)(hl,{className:"text-right tabular-nums",children:t.amount}),(0,g.jsx)(hl,{children:(0,g.jsx)(Ce,{variant:n[t.status],dot:!0,children:t.status})})]},t.id))})]})}function pT(){return(0,g.jsxs)("div",{className:"max-w-md space-y-5",children:[(0,g.jsx)(Sr,{value:32,label:"Importing records",showValue:!0}),(0,g.jsx)(Sr,{value:68,label:"Storage used",showValue:!0,tone:"accent"}),(0,g.jsx)(Sr,{value:92,label:"Quota",showValue:!0,tone:"warning"}),(0,g.jsx)(Sr,{value:45,size:"sm"}),(0,g.jsx)(Sr,{value:100,label:"Deploy",showValue:!0,tone:"success"})]})}function mT(){return(0,g.jsxs)("div",{className:"grid gap-4 sm:grid-cols-2",children:[(0,g.jsxs)(_i,{children:[(0,g.jsxs)("div",{className:"flex items-center gap-3",children:[(0,g.jsx)($t,{variant:"circle"}),(0,g.jsxs)("div",{className:"flex-1 space-y-2",children:[(0,g.jsx)($t,{className:"h-3.5 w-1/2"}),(0,g.jsx)($t,{className:"h-3 w-1/3"})]})]}),(0,g.jsx)("div",{className:"mt-5",children:(0,g.jsx)(Lx,{lines:3})})]}),(0,g.jsx)($t,{variant:"card"})]})}function fT(){return(0,g.jsxs)("div",{className:"grid max-w-2xl gap-5 sm:grid-cols-2",children:[(0,g.jsx)(Ui,{label:"Full name",allowed:"alpha",transform:"capitalize-words",placeholder:"vivek chaudhary",hint:"Letters only, capitalised as you type",defaultValue:"vivek chaudhary"}),(0,g.jsx)(Ui,{label:"Username",allowed:"alphanumeric",allowSpaces:!1,maxLength:16,showCount:!0,placeholder:"vivek_chaudhary"}),(0,g.jsx)(Ui,{label:"OTP",allowed:"digits",maxLength:6,showCount:!0,placeholder:"123456",startIcon:(0,g.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-4","aria-hidden":"true",children:[(0,g.jsx)("rect",{x:"4",y:"10",width:"16",height:"10",rx:"2"}),(0,g.jsx)("path",{d:"M8 10V7a4 4 0 0 1 8 0v3"})]})}),(0,g.jsx)(Ui,{label:"Search invoices",clearable:!0,placeholder:"INV-2041",defaultValue:"INV-2041"}),(0,g.jsx)(Ui,{label:"GSTIN",error:"Enter a valid 15-character GSTIN",defaultValue:"24ABCDE",className:"sm:col-span-2"})]})}function gT(){return(0,g.jsxs)("div",{className:"grid max-w-2xl gap-5 sm:grid-cols-2",children:[(0,g.jsx)(Ua,{label:"Quantity",min:1,max:99,stepper:!0,defaultValue:4,hint:"Integers only, 1 to 99"}),(0,g.jsx)(Ua,{label:"Weight",decimals:2,suffix:"kg",thousandSeparator:!0,defaultValue:1250.5}),(0,g.jsx)(Ua,{label:"Discount",decimals:1,max:100,suffix:"%",defaultValue:12.5}),(0,g.jsx)(Ua,{label:"Adjustment",allowNegative:!0,defaultValue:-250,hint:"Negatives allowed"}),(0,g.jsx)(Ua,{label:"Units sold",thousandSeparator:!0,defaultValue:1245678,className:"sm:col-span-2",hint:"Grouped while blurred: 12,45,678"})]})}function hT(){return(0,g.jsxs)("div",{className:"grid max-w-2xl gap-5 sm:grid-cols-2",children:[(0,g.jsx)(sl,{label:"Invoice amount",defaultValue:124e3}),(0,g.jsx)(sl,{label:"Advance received",defaultValue:42500.5}),(0,g.jsx)(sl,{label:"Adjustment",allowNegative:!0,defaultValue:-1500,hint:"Refunds can be negative"}),(0,g.jsx)(sl,{label:"Budget",symbol:"$",decimals:2,defaultValue:9800,hint:"Any symbol"})]})}function vT(){return(0,g.jsxs)("div",{className:"grid max-w-2xl gap-5 sm:grid-cols-2",children:[(0,g.jsx)(hu,{label:"Mobile number",defaultValue:"9876543210",hint:"Digits only, grouped as you type"}),(0,g.jsx)(hu,{label:"Alternate number",countryCode:"+971",placeholder:"50 123 4567"}),(0,g.jsx)(hu,{label:"Invalid example",error:"Enter a 10-digit mobile number",defaultValue:"98765",className:"sm:col-span-2"})]})}function bT(){return(0,g.jsxs)("div",{className:"grid max-w-2xl gap-6 sm:grid-cols-2",children:[(0,g.jsx)(Jp,{label:"Password",showStrength:!0,defaultValue:"Vrusha2026!",autoComplete:"new-password"}),(0,g.jsx)(Jp,{label:"Confirm password",error:"Passwords do not match",defaultValue:"vrusha2026"})]})}function xT(){return(0,g.jsxs)("div",{className:"flex flex-wrap items-center gap-4",children:[(0,g.jsx)(ul,{trigger:(0,g.jsxs)(He,{variant:"outline",size:"sm",children:["Row actions",(0,g.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-3.5","aria-hidden":"true",children:(0,g.jsx)("path",{d:"m6 9 6 6 6-6"})})]}),sections:[{heading:"Document",items:[{label:"View",onClick:()=>{}},{label:"Edit",onClick:()=>{},shortcut:"\u2318E"},{label:"Duplicate",onClick:()=>{},disabled:!0}]},{items:[{label:"Archive",onClick:()=>{}},{label:"Delete",onClick:()=>{},danger:!0,separatorBefore:!0}]}]}),(0,g.jsx)(ul,{align:"start",items:[{label:"Export CSV",onClick:()=>{}},{label:"Export PDF",onClick:()=>{}},{label:"Print",onClick:()=>{},separatorBefore:!0}],trigger:(0,g.jsx)(He,{variant:"ghost",size:"sm",children:"Export"})})]})}var yT=[{id:"INV-2041",client:"Meridian Retail",amount:124e3,due:"2026-10-12",status:"Paid"},{id:"INV-2042",client:"Kavya Textiles",amount:86500,due:"2026-10-18",status:"Pending"},{id:"INV-2043",client:"Orbit Logistics",amount:21e4,due:"2026-10-21",status:"Paid"},{id:"INV-2044",client:"Sunrise Foods",amount:42e3,due:"2026-09-30",status:"Overdue"},{id:"INV-2045",client:"Anand Motors",amount:318500,due:"2026-11-02",status:"Pending"},{id:"INV-2046",client:"Prakash Pharma",amount:74500,due:"2026-10-28",status:"Paid"},{id:"INV-2047",client:"Nair Interiors",amount:156e3,due:"2026-10-05",status:"Overdue"}],wT=[{key:"id",header:"Invoice",sortable:!0,className:"font-mono text-xs"},{key:"client",header:"Client",sortable:!0},{key:"amount",header:"Amount",type:"currency",align:"right",sortable:!0},{key:"due",header:"Due",type:"date",hideBelow:"md",sortable:!0},{key:"status",header:"Status",type:"badge",badgeTones:{Paid:"success",Pending:"warning",Overdue:"danger"}}];function NT(){let[e,n]=gy.useState(!1);return(0,g.jsxs)("div",{className:"space-y-4",children:[(0,g.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,g.jsx)(He,{size:"sm",variant:"outline",onClick:()=>n(t=>!t),children:e?"Show rows":"Show loading state"}),(0,g.jsx)("span",{className:"text-xs text-[var(--muted)]",children:"Columns, rows and row actions all come from props."})]}),(0,g.jsx)(_x,{columns:wT,data:yT,rowKey:"id",caption:"Invoices raised in October 2026.",sortable:!0,pageSize:5,loading:e,empty:"No invoices match this filter.",actions:[{label:"View",onClick:()=>{}},{label:"Edit",onClick:()=>{}},{label:"Delete",onClick:()=>{},danger:!0}]})]})}var TT={breadcrumbs:am,container:im,"feature-grid":lm,footer:sm,hero:cm,navbar:pm,"page-header":fm,"pricing-card":gm,sidebar:vm,testimonial:xm,button:X2,badge:K2,card:J2,alert:$2,avatar:W2,separator:eT,input:nT,textarea:tT,select:aT,switch:rT,checkbox:oT,label:iT,accordion:lT,tabs:sT,dialog:uT,tooltip:cT,table:dT,progress:pT,skeleton:mT,"text-input":fT,"number-input":gT,"currency-input":hT,"phone-input":vT,"password-input":bT,"dropdown-menu":xT,"data-table":NT};function Pi({slug:e}){let n=TT[e];return n?(0,g.jsx)(n,{}):(0,g.jsx)("p",{className:"text-sm text-[var(--muted)]",children:"No preview for this component yet \u2014 read the code tab for the full API."})}var xe=N(S());function xl({children:e,className:n="",label:t="Preview"}){return(0,xe.jsxs)("div",{className:"overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]",children:[(0,xe.jsxs)("div",{className:"flex items-center justify-between border-b border-[var(--border)] px-4 py-2",children:[(0,xe.jsx)("span",{className:"text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:t}),(0,xe.jsxs)("span",{className:"flex items-center gap-1.5","aria-hidden":"true",children:[(0,xe.jsx)("span",{className:"size-2 rounded-full bg-[var(--danger)]/50"}),(0,xe.jsx)("span",{className:"size-2 rounded-full bg-[var(--warning)]/50"}),(0,xe.jsx)("span",{className:"size-2 rounded-full bg-[var(--success)]/50"})]})]}),(0,xe.jsx)("div",{className:["bg-dot-pattern relative p-6 sm:p-8",n].filter(Boolean).join(" "),children:e})]})}function hy({rows:e}){return(0,xe.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,xe.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,xe.jsx)("thead",{children:(0,xe.jsxs)("tr",{className:"bg-[var(--surface-muted)]/60",children:[(0,xe.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:"Prop"}),(0,xe.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:"Type"}),(0,xe.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:"Default"}),(0,xe.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:"Description"})]})}),(0,xe.jsx)("tbody",{className:"divide-y divide-[var(--border)]",children:e.map(n=>(0,xe.jsxs)("tr",{children:[(0,xe.jsx)("td",{className:"whitespace-nowrap px-4 py-3 font-mono text-xs text-[var(--foreground)]",children:n.name}),(0,xe.jsx)("td",{className:"px-4 py-3 font-mono text-xs text-[var(--primary)]",children:n.type}),(0,xe.jsx)("td",{className:"whitespace-nowrap px-4 py-3 font-mono text-xs text-[var(--muted)]",children:n.defaultValue??"\u2014"}),(0,xe.jsx)("td",{className:"px-4 py-3 text-[var(--muted-foreground)]",children:n.description})]},n.name))})]})})}var vy={accordion:{tsx:`'use client';

import * as React from 'react';

type AccordionContextValue = {
  openItems: string[];
  toggle: (value: string) => void;
};

const AccordionContext = React.createContext<AccordionContextValue | null>(null);

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  /** "single" closes the open panel when another opens. */
  type?: 'single' | 'multiple';
  /** Values open on first render (uncontrolled). */
  defaultValue?: string | string[];
  /** Controlled open values. */
  value?: string | string[];
  onValueChange?: (value: string[]) => void;
}

export function Accordion({
  type = 'single',
  defaultValue,
  value,
  onValueChange,
  className = '',
  children,
  ...props
}: AccordionProps) {
  const toArray = (input?: string | string[]) =>
    input === undefined ? [] : Array.isArray(input) ? input : [input];

  const [internal, setInternal] = React.useState<string[]>(toArray(defaultValue));
  const isControlled = value !== undefined;
  const openItems = isControlled ? toArray(value) : internal;

  function toggle(itemValue: string) {
    const isOpen = openItems.includes(itemValue);
    let next: string[];

    if (isOpen) {
      next = openItems.filter((entry) => entry !== itemValue);
    } else {
      next = type === 'single' ? [itemValue] : [...openItems, itemValue];
    }

    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  }

  return (
    <AccordionContext.Provider value={{ openItems, toggle }}>
      <div
        className={[
          'divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Unique id for the panel. Falls back to the title. */
  value?: string;
  title: React.ReactNode;
  /** Small muted line under the title in the trigger. */
  subtitle?: string;
  disabled?: boolean;
}

export function AccordionItem({
  value,
  title,
  subtitle,
  disabled = false,
  className = '',
  children,
  ...props
}: AccordionItemProps) {
  const context = React.useContext(AccordionContext);
  const panelId = React.useId();
  const itemValue = value ?? panelId;
  const isOpen = context?.openItems.includes(itemValue) ?? false;

  return (
    <div className={className} {...props}>
      <button
        type="button"
        disabled={disabled}
        aria-expanded={isOpen}
        aria-controls={\`panel-\${panelId}\`}
        onClick={() => context?.toggle(itemValue)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary)]/50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span className="space-y-1">
          <span className="block font-semibold text-[var(--foreground)]">
            {title}
          </span>
          {subtitle ? (
            <span className="block text-sm text-[var(--muted)]">{subtitle}</span>
          ) : null}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={[
            'size-5 shrink-0 text-[var(--muted)] transition-transform duration-200',
            isOpen ? 'rotate-180' : '',
          ].join(' ')}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <div
        id={\`panel-\${panelId}\`}
        role="region"
        hidden={!isOpen}
        className="border-t border-[var(--border)]/60 bg-[var(--surface-muted)]/30 px-6 py-5 text-sm leading-relaxed text-[var(--muted)]"
      >
        {children}
      </div>
    </div>
  );
}

export default Accordion;
`,jsx:`/**
 * accordion \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
const AccordionContext = React.createContext(null);
function Accordion({
  type = "single",
  defaultValue,
  value,
  onValueChange,
  className = "",
  children,
  ...props
}) {
  const toArray = (input) => input === void 0 ? [] : Array.isArray(input) ? input : [input];
  const [internal, setInternal] = React.useState(toArray(defaultValue));
  const isControlled = value !== void 0;
  const openItems = isControlled ? toArray(value) : internal;
  function toggle(itemValue) {
    const isOpen = openItems.includes(itemValue);
    let next;
    if (isOpen) {
      next = openItems.filter((entry) => entry !== itemValue);
    } else {
      next = type === "single" ? [itemValue] : [...openItems, itemValue];
    }
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  }
  return <AccordionContext.Provider value={{ openItems, toggle }}>
      <div
    className={[
      "divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]",
      className
    ].filter(Boolean).join(" ")}
    {...props}
  >
        {children}
      </div>
    </AccordionContext.Provider>;
}
function AccordionItem({
  value,
  title,
  subtitle,
  disabled = false,
  className = "",
  children,
  ...props
}) {
  const context = React.useContext(AccordionContext);
  const panelId = React.useId();
  const itemValue = value ?? panelId;
  const isOpen = context?.openItems.includes(itemValue) ?? false;
  return <div className={className} {...props}>
      <button
    type="button"
    disabled={disabled}
    aria-expanded={isOpen}
    aria-controls={\`panel-\${panelId}\`}
    onClick={() => context?.toggle(itemValue)}
    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary)]/50 disabled:cursor-not-allowed disabled:opacity-50"
  >
        <span className="space-y-1">
          <span className="block font-semibold text-[var(--foreground)]">
            {title}
          </span>
          {subtitle ? <span className="block text-sm text-[var(--muted)]">{subtitle}</span> : null}
        </span>
        <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={[
      "size-5 shrink-0 text-[var(--muted)] transition-transform duration-200",
      isOpen ? "rotate-180" : ""
    ].join(" ")}
  >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <div
    id={\`panel-\${panelId}\`}
    role="region"
    hidden={!isOpen}
    className="border-t border-[var(--border)]/60 bg-[var(--surface-muted)]/30 px-6 py-5 text-sm leading-relaxed text-[var(--muted)]"
  >
        {children}
      </div>
    </div>;
}
var stdin_default = Accordion;
export {
  Accordion,
  AccordionItem,
  stdin_default as default
};
`,angular:`import { Component, computed, input, model } from '@angular/core';

export interface AccordionItem {
  title: string;
  subtitle?: string;
  content: string;
  disabled?: boolean;
}

@Component({
  selector: 'uif-accordion',
  standalone: true,
  template: \`
    <div class="divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      @for (item of items(); track item.title; let index = $index) {
        <div>
          <button
            type="button"
            class="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary)]/50 disabled:cursor-not-allowed disabled:opacity-50"
            [disabled]="!!item.disabled"
            [attr.aria-expanded]="isOpen(index)"
            [attr.aria-controls]="'panel-' + index"
            (click)="toggle(index)"
          >
            <span class="space-y-1">
              <span class="block font-semibold text-[var(--foreground)]">{{ item.title }}</span>
              @if (item.subtitle) {
                <span class="block text-sm text-[var(--muted)]">{{ item.subtitle }}</span>
              }
            </span>
            <svg
              class="size-5 shrink-0 text-[var(--muted)] transition-transform duration-200"
              [class.rotate-180]="isOpen(index)"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          @if (isOpen(index)) {
            <div
              [id]="'panel-' + index"
              role="region"
              class="border-t border-[var(--border)]/60 bg-[var(--surface-muted)]/30 px-6 py-5 text-sm leading-relaxed text-[var(--muted)]"
            >
              {{ item.content }}
            </div>
          }
        </div>
      }
    </div>
  \`,
})
export class AccordionComponent {
  readonly items = input<AccordionItem[]>([]);
  /** "single" closes the open panel when another opens. */
  readonly type = input<'single' | 'multiple'>('single');
  /** Indices that are open. Two-way bindable: [(openIndices)]="open". */
  readonly openIndices = model<number[]>([]);

  isOpen(index: number): boolean {
    return this.openIndices().includes(index);
  }

  toggle(index: number): void {
    const open = this.openIndices();
    if (open.includes(index)) {
      this.openIndices.set(open.filter((entry) => entry !== index));
      return;
    }
    this.openIndices.set(this.type() === 'single' ? [index] : [...open, index]);
  }
}
`,tsxFile:"components/ui/accordion.tsx",jsxFile:"lib/generated/js/accordion.jsx",angularFile:"registry/angular/accordion.component.ts"},alert:{tsx:`import * as React from 'react';

export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';

const base =
  'relative flex gap-3 rounded-xl border p-4 text-sm leading-relaxed';

const variants: Record<AlertVariant, string> = {
  info: 'border-[var(--primary)]/25 bg-[var(--primary)]/10 text-[var(--muted-foreground)]',
  success:
    'border-[var(--success)]/25 bg-[var(--success)]/10 text-[var(--muted-foreground)]',
  warning:
    'border-[var(--warning)]/25 bg-[var(--warning)]/10 text-[var(--muted-foreground)]',
  danger:
    'border-[var(--danger)]/25 bg-[var(--danger)]/10 text-[var(--muted-foreground)]',
};

const titleTone: Record<AlertVariant, string> = {
  info: 'text-[var(--primary)]',
  success: 'text-[var(--success)]',
  warning: 'text-[var(--warning)]',
  danger: 'text-[var(--danger)]',
};

const icons: Record<AlertVariant, React.ReactNode> = {
  info: (
    <path d="M12 16v-4M12 8h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />
  ),
  success: <path d="M20 6 9 17l-5-5" />,
  warning: (
    <path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
  ),
  danger: (
    <path d="M12 9v4M12 17h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />
  ),
};

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  /** Set to false to hide the leading status icon. */
  icon?: boolean;
}

export function Alert({
  variant = 'info',
  icon = true,
  className = '',
  children,
  ...props
}: AlertProps) {
  return (
    <div
      role={variant === 'danger' ? 'alert' : 'status'}
      className={[base, variants[variant], className].filter(Boolean).join(' ')}
      {...props}
    >
      {icon ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={['mt-0.5 size-5 shrink-0', titleTone[variant]].join(' ')}
        >
          {icons[variant]}
        </svg>
      ) : null}
      <div className="space-y-1">{children}</div>
    </div>
  );
}

export function AlertTitle({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={['font-semibold text-[var(--foreground)]', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function AlertDescription({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={['text-[var(--muted)]', className].filter(Boolean).join(' ')}
      {...props}
    />
  );
}

export default Alert;
`,jsx:`/**
 * alert \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
const base = "relative flex gap-3 rounded-xl border p-4 text-sm leading-relaxed";
const variants = {
  info: "border-[var(--primary)]/25 bg-[var(--primary)]/10 text-[var(--muted-foreground)]",
  success: "border-[var(--success)]/25 bg-[var(--success)]/10 text-[var(--muted-foreground)]",
  warning: "border-[var(--warning)]/25 bg-[var(--warning)]/10 text-[var(--muted-foreground)]",
  danger: "border-[var(--danger)]/25 bg-[var(--danger)]/10 text-[var(--muted-foreground)]"
};
const titleTone = {
  info: "text-[var(--primary)]",
  success: "text-[var(--success)]",
  warning: "text-[var(--warning)]",
  danger: "text-[var(--danger)]"
};
const icons = {
  info: <path d="M12 16v-4M12 8h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />,
  success: <path d="M20 6 9 17l-5-5" />,
  warning: <path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />,
  danger: <path d="M12 9v4M12 17h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />
};
function Alert({
  variant = "info",
  icon = true,
  className = "",
  children,
  ...props
}) {
  return <div
    role={variant === "danger" ? "alert" : "status"}
    className={[base, variants[variant], className].filter(Boolean).join(" ")}
    {...props}
  >
      {icon ? <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={["mt-0.5 size-5 shrink-0", titleTone[variant]].join(" ")}
  >
          {icons[variant]}
        </svg> : null}
      <div className="space-y-1">{children}</div>
    </div>;
}
function AlertTitle({
  className = "",
  ...props
}) {
  return <p
    className={["font-semibold text-[var(--foreground)]", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
function AlertDescription({
  className = "",
  ...props
}) {
  return <p
    className={["text-[var(--muted)]", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
var stdin_default = Alert;
export {
  Alert,
  AlertDescription,
  AlertTitle,
  stdin_default as default
};
`,angular:`import { Component, computed, input } from '@angular/core';

type AlertVariant = 'info' | 'success' | 'warning' | 'danger';

@Component({
  selector: 'uif-alert',
  standalone: true,
  template: \`
    <div [class]="classes()" [attr.role]="variant() === 'danger' ? 'alert' : 'status'">
      @if (showIcon()) {
        <svg
          [class]="iconClasses()"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          @switch (variant()) {
            @case ('success') { <path d="M20 6 9 17l-5-5" /> }
            @case ('warning') { <path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /> }
            @default { <path d="M12 16v-4M12 8h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" /> }
          }
        </svg>
      }
      <div class="space-y-1"><ng-content /></div>
    </div>
  \`,
})
export class AlertComponent {
  readonly variant = input<AlertVariant>('info');
  readonly showIcon = input(true);

  private readonly variants: Record<AlertVariant, string> = {
    info: 'border-[var(--primary)]/25 bg-[var(--primary)]/10 text-[var(--muted-foreground)]',
    success: 'border-[var(--success)]/25 bg-[var(--success)]/10 text-[var(--muted-foreground)]',
    warning: 'border-[var(--warning)]/25 bg-[var(--warning)]/10 text-[var(--muted-foreground)]',
    danger: 'border-[var(--danger)]/25 bg-[var(--danger)]/10 text-[var(--muted-foreground)]',
  };

  private readonly titleTone: Record<AlertVariant, string> = {
    info: 'text-[var(--primary)]',
    success: 'text-[var(--success)]',
    warning: 'text-[var(--warning)]',
    danger: 'text-[var(--danger)]',
  };

  readonly classes = computed(() =>
    ['relative flex gap-3 rounded-xl border p-4 text-sm leading-relaxed', this.variants[this.variant()]].join(' '),
  );

  readonly iconClasses = computed(() =>
    ['mt-0.5 size-5 shrink-0', this.titleTone[this.variant()]].join(' '),
  );
}

@Component({
  selector: 'uif-alert-title',
  standalone: true,
  template: \`<p class="font-semibold text-[var(--foreground)]"><ng-content /></p>\`,
})
export class AlertTitleComponent {}

@Component({
  selector: 'uif-alert-description',
  standalone: true,
  template: \`<p class="text-[var(--muted)]"><ng-content /></p>\`,
})
export class AlertDescriptionComponent {}
`,tsxFile:"components/ui/alert.tsx",jsxFile:"lib/generated/js/alert.jsx",angularFile:"registry/angular/alert.component.ts"},avatar:{tsx:`'use client';

import * as React from 'react';

const sizes = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-14 text-base',
} as const;

const tones = {
  primary: 'bg-[var(--primary)]/15 text-[var(--primary)]',
  accent: 'bg-[var(--accent)]/15 text-[var(--accent)]',
  muted: 'bg-[var(--surface-muted)] text-[var(--muted-foreground)]',
} as const;

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  src?: string;
  alt?: string;
  /** Used for the initials fallback when the image is missing or fails. */
  name?: string;
  size?: keyof typeof sizes;
  tone?: keyof typeof tones;
  /** Shows a status ring around the avatar. */
  status?: 'online' | 'away' | 'offline';
}

function initials(name = '') {
  return name
    .trim()
    .split(/\\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

const statusTone = {
  online: 'bg-[var(--success)]',
  away: 'bg-[var(--warning)]',
  offline: 'bg-[var(--muted)]',
};

export function Avatar({
  src,
  alt,
  name = '',
  size = 'md',
  tone = 'primary',
  status,
  className = '',
  ...props
}: AvatarProps) {
  const [failed, setFailed] = React.useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <span
      className={[
        'relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full border border-[var(--border)] font-semibold',
        sizes[size],
        showImage ? 'bg-[var(--surface-muted)]' : tones[tone],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt ?? name}
          className="size-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <span aria-hidden={name ? undefined : true}>{initials(name)}</span>
      )}

      {status ? (
        <span
          aria-label={\`Status: \${status}\`}
          className={[
            'absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-[var(--surface)]',
            statusTone[status],
          ].join(' ')}
        />
      ) : null}
    </span>
  );
}

export default Avatar;
`,jsx:`/**
 * avatar \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
const sizes = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-14 text-base"
};
const tones = {
  primary: "bg-[var(--primary)]/15 text-[var(--primary)]",
  accent: "bg-[var(--accent)]/15 text-[var(--accent)]",
  muted: "bg-[var(--surface-muted)] text-[var(--muted-foreground)]"
};
function initials(name = "") {
  return name.trim().split(/\\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");
}
const statusTone = {
  online: "bg-[var(--success)]",
  away: "bg-[var(--warning)]",
  offline: "bg-[var(--muted)]"
};
function Avatar({
  src,
  alt,
  name = "",
  size = "md",
  tone = "primary",
  status,
  className = "",
  ...props
}) {
  const [failed, setFailed] = React.useState(false);
  const showImage = Boolean(src) && !failed;
  return <span
    className={[
      "relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full border border-[var(--border)] font-semibold",
      sizes[size],
      showImage ? "bg-[var(--surface-muted)]" : tones[tone],
      className
    ].filter(Boolean).join(" ")}
    {...props}
  >
      {showImage ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt ?? name}
      className="size-full object-cover"
      onError={() => setFailed(true)}
    />
  ) : <span aria-hidden={name ? void 0 : true}>{initials(name)}</span>}

      {status ? <span
    aria-label={\`Status: \${status}\`}
    className={[
      "absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-[var(--surface)]",
      statusTone[status]
    ].join(" ")}
  /> : null}
    </span>;
}
var stdin_default = Avatar;
export {
  Avatar,
  stdin_default as default
};
`,angular:`import { Component, computed, input, signal } from '@angular/core';

type Size = 'sm' | 'md' | 'lg';
type Tone = 'primary' | 'accent' | 'muted';

@Component({
  selector: 'uif-avatar',
  standalone: true,
  template: \`
    <span [class]="classes()">
      @if (src() && !failed()) {
        <img
          [src]="src()"
          [alt]="alt() || name()"
          class="size-full object-cover"
          (error)="failed.set(true)"
        />
      } @else {
        <span aria-hidden="true">{{ initials() }}</span>
      }

      @if (status()) {
        <span
          [class]="statusClasses()"
          [attr.aria-label]="'Status: ' + status()"
        ></span>
      }
    </span>
  \`,
})
export class AvatarComponent {
  readonly src = input<string>();
  readonly alt = input('');
  readonly name = input('');
  readonly size = input<Size>('md');
  readonly tone = input<Tone>('primary');
  readonly status = input<'online' | 'away' | 'offline'>();

  readonly failed = signal(false);

  private readonly sizes: Record<Size, string> = {
    sm: 'size-8 text-xs',
    md: 'size-10 text-sm',
    lg: 'size-14 text-base',
  };

  private readonly tones: Record<Tone, string> = {
    primary: 'bg-[var(--primary)]/15 text-[var(--primary)]',
    accent: 'bg-[var(--accent)]/15 text-[var(--accent)]',
    muted: 'bg-[var(--surface-muted)] text-[var(--muted-foreground)]',
  };

  private readonly statusTones: Record<string, string> = {
    online: 'bg-[var(--success)]',
    away: 'bg-[var(--warning)]',
    offline: 'bg-[var(--muted)]',
  };

  readonly initials = computed(() =>
    this.name()
      .trim()
      .split(/\\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join(''),
  );

  readonly classes = computed(() =>
    [
      'relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full border border-[var(--border)] font-semibold',
      this.sizes[this.size()],
      this.src() && !this.failed() ? 'bg-[var(--surface-muted)]' : this.tones[this.tone()],
    ].join(' '),
  );

  readonly statusClasses = computed(() =>
    [
      'absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-[var(--surface)]',
      this.statusTones[this.status() ?? 'offline'],
    ].join(' '),
  );
}
`,tsxFile:"components/ui/avatar.tsx",jsxFile:"lib/generated/js/avatar.jsx",angularFile:"registry/angular/avatar.component.ts"},badge:{tsx:`import * as React from 'react';

export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'outline';

const base =
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5';

const variants: Record<BadgeVariant, string> = {
  default:
    'border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)]',
  primary:
    'border-[var(--primary)]/25 bg-[var(--primary)]/12 text-[var(--primary)]',
  accent:
    'border-[var(--accent)]/25 bg-[var(--accent)]/12 text-[var(--accent)]',
  success: 'border-[var(--success)]/25 bg-[var(--success)]/12 text-[var(--success)]',
  warning: 'border-[var(--warning)]/25 bg-[var(--warning)]/12 text-[var(--warning)]',
  danger: 'border-[var(--danger)]/25 bg-[var(--danger)]/12 text-[var(--danger)]',
  outline: 'border-[var(--border)] bg-transparent text-[var(--muted-foreground)]',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  /** Renders a small dot before the label. */
  dot?: boolean;
}

export function Badge({
  variant = 'default',
  dot = false,
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={[base, variants[variant], className].filter(Boolean).join(' ')}
      {...props}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-current"
        />
      ) : null}
      {children}
    </span>
  );
}

export default Badge;
`,jsx:`/**
 * badge \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
const base = "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5";
const variants = {
  default: "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)]",
  primary: "border-[var(--primary)]/25 bg-[var(--primary)]/12 text-[var(--primary)]",
  accent: "border-[var(--accent)]/25 bg-[var(--accent)]/12 text-[var(--accent)]",
  success: "border-[var(--success)]/25 bg-[var(--success)]/12 text-[var(--success)]",
  warning: "border-[var(--warning)]/25 bg-[var(--warning)]/12 text-[var(--warning)]",
  danger: "border-[var(--danger)]/25 bg-[var(--danger)]/12 text-[var(--danger)]",
  outline: "border-[var(--border)] bg-transparent text-[var(--muted-foreground)]"
};
function Badge({
  variant = "default",
  dot = false,
  className = "",
  children,
  ...props
}) {
  return <span
    className={[base, variants[variant], className].filter(Boolean).join(" ")}
    {...props}
  >
      {dot ? <span
    aria-hidden="true"
    className="size-1.5 rounded-full bg-current"
  /> : null}
      {children}
    </span>;
}
var stdin_default = Badge;
export {
  Badge,
  stdin_default as default
};
`,angular:`import { Component, computed, input } from '@angular/core';

type BadgeVariant =
  | 'default'
  | 'primary'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'outline';

@Component({
  selector: 'uif-badge',
  standalone: true,
  template: \`
    <span [class]="classes()">
      @if (dot()) {
        <span class="size-1.5 rounded-full bg-current" aria-hidden="true"></span>
      }
      <ng-content />
    </span>
  \`,
})
export class BadgeComponent {
  readonly variant = input<BadgeVariant>('default');
  readonly dot = input(false);

  private readonly base =
    'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5';

  private readonly variants: Record<BadgeVariant, string> = {
    default: 'border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)]',
    primary: 'border-[var(--primary)]/25 bg-[var(--primary)]/12 text-[var(--primary)]',
    accent: 'border-[var(--accent)]/25 bg-[var(--accent)]/12 text-[var(--accent)]',
    success: 'border-[var(--success)]/25 bg-[var(--success)]/12 text-[var(--success)]',
    warning: 'border-[var(--warning)]/25 bg-[var(--warning)]/12 text-[var(--warning)]',
    danger: 'border-[var(--danger)]/25 bg-[var(--danger)]/12 text-[var(--danger)]',
    outline: 'border-[var(--border)] bg-transparent text-[var(--muted-foreground)]',
  };

  readonly classes = computed(() =>
    [this.base, this.variants[this.variant()]].join(' '),
  );
}
`,tsxFile:"components/ui/badge.tsx",jsxFile:"lib/generated/js/badge.jsx",angularFile:"registry/angular/badge.component.ts"},breadcrumbs:{tsx:`'use client';

import * as React from 'react';

import { cx } from '@/lib/ui/props';

export type BreadcrumbItem = {
  label: string;
  /** Omit on the last item: it is the current page. */
  href?: string;
};

export type BreadcrumbsSeparator = 'chevron' | 'slash' | 'dot';

export type BreadcrumbsSize = 'sm' | 'md';

export type BreadcrumbsProps = React.HTMLAttributes<HTMLElement> & {
  /** Trail, root first. */
  items?: BreadcrumbItem[];
  /** Beyond this the middle collapses to an ellipsis. */
  maxItems?: number;
  /** Glyph between items. */
  separator?: BreadcrumbsSeparator;
  /** Text size. */
  size?: BreadcrumbsSize;
};

const itemLink =
  'max-w-[16rem] truncate rounded-sm transition-colors duration-150 motion-reduce:transition-none hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]';

export function Breadcrumbs({
  items = [],
  maxItems = 4,
  separator = 'chevron',
  size = 'sm',
  className = '',
  ...props
}: BreadcrumbsProps) {
  const [expanded, setExpanded] = React.useState(false);

  React.useEffect(() => {
    setExpanded(false);
  }, [items.length, maxItems]);

  if (items.length === 0) return null;

  const collapsed = !expanded && items.length > maxItems;
  const tailCount = Math.max(1, maxItems - 2);
  const tailStart = Math.max(1, items.length - tailCount);
  const visible: number[] = collapsed
    ? [0, ...items.slice(tailStart).map((_, offset) => tailStart + offset)]
    : items.map((_, index) => index);
  const hiddenCount = items.length - visible.length;

  const separatorNode = (
    <span aria-hidden="true" className="flex shrink-0 items-center text-[var(--border-strong)]">
      {separator === 'slash' ? (
        '/'
      ) : separator === 'dot' ? (
        '\\u00b7'
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="size-3"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M9 6l6 6-6 6" />
        </svg>
      )}
    </span>
  );

  return (
    <nav aria-label="Breadcrumb" className={className} {...props}>
      <ol
        className={cx(
          'flex flex-wrap items-center gap-1.5',
          size === 'sm' ? 'text-xs' : 'text-sm',
          'text-[var(--muted)]',
        )}
      >
        {visible.map((index, position) => {
          const item = items[index];
          const isLast = index === items.length - 1;
          return (
            <li key={\`\${item.label}-\${index}\`} className="flex min-w-0 items-center gap-1.5">
              {position > 0 ? separatorNode : null}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="max-w-[16rem] truncate font-medium text-[var(--foreground)]"
                >
                  {item.label}
                </span>
              ) : (
                <a href={item.href} className={itemLink}>
                  {item.label}
                </a>
              )}
              {collapsed && position === 0 ? (
                <button
                  type="button"
                  onClick={() => setExpanded(true)}
                  aria-label={\`Show \${hiddenCount} hidden breadcrumbs\`}
                  className={cx(
                    'rounded-sm px-1 leading-none text-[var(--muted)]',
                    'transition-colors duration-150 motion-reduce:transition-none hover:text-[var(--foreground)]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
                  )}
                >
                  <span aria-hidden="true">&hellip;</span>
                </button>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
`,jsx:`/**
 * breadcrumbs \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { cx } from "@/lib/ui/props";
const itemLink = "max-w-[16rem] truncate rounded-sm transition-colors duration-150 motion-reduce:transition-none hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]";
function Breadcrumbs({
  items = [],
  maxItems = 4,
  separator = "chevron",
  size = "sm",
  className = "",
  ...props
}) {
  const [expanded, setExpanded] = React.useState(false);
  React.useEffect(() => {
    setExpanded(false);
  }, [items.length, maxItems]);
  if (items.length === 0) return null;
  const collapsed = !expanded && items.length > maxItems;
  const tailCount = Math.max(1, maxItems - 2);
  const tailStart = Math.max(1, items.length - tailCount);
  const visible = collapsed ? [0, ...items.slice(tailStart).map((_, offset) => tailStart + offset)] : items.map((_, index) => index);
  const hiddenCount = items.length - visible.length;
  const separatorNode = <span aria-hidden="true" className="flex shrink-0 items-center text-[var(--border-strong)]">
      {separator === "slash" ? "/" : separator === "dot" ? "\\xB7" : <svg
    viewBox="0 0 24 24"
    className="size-3"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
          <path d="M9 6l6 6-6 6" />
        </svg>}
    </span>;
  return <nav aria-label="Breadcrumb" className={className} {...props}>
      <ol
    className={cx(
      "flex flex-wrap items-center gap-1.5",
      size === "sm" ? "text-xs" : "text-sm",
      "text-[var(--muted)]"
    )}
  >
        {visible.map((index, position) => {
    const item = items[index];
    const isLast = index === items.length - 1;
    return <li key={\`\${item.label}-\${index}\`} className="flex min-w-0 items-center gap-1.5">
              {position > 0 ? separatorNode : null}
              {isLast || !item.href ? <span
      aria-current={isLast ? "page" : void 0}
      className="max-w-[16rem] truncate font-medium text-[var(--foreground)]"
    >
                  {item.label}
                </span> : <a href={item.href} className={itemLink}>
                  {item.label}
                </a>}
              {collapsed && position === 0 ? <button
      type="button"
      onClick={() => setExpanded(true)}
      aria-label={\`Show \${hiddenCount} hidden breadcrumbs\`}
      className={cx(
        "rounded-sm px-1 leading-none text-[var(--muted)]",
        "transition-colors duration-150 motion-reduce:transition-none hover:text-[var(--foreground)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
      )}
    >
                  <span aria-hidden="true">&hellip;</span>
                </button> : null}
            </li>;
  })}
      </ol>
    </nav>;
}
var stdin_default = Breadcrumbs;
export {
  Breadcrumbs,
  stdin_default as default
};
`,angular:`import { Component, input, signal } from '@angular/core';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

const SEPARATOR: Record<string, string> = { chevron: '\\u203a', slash: '/', dot: '\\u00b7' };

/**
 * Hierarchy trail. The last item is the current page; when the trail is
 * longer than maxItems the middle collapses to an ellipsis button.
 */
@Component({
  selector: 'uif-breadcrumbs',
  standalone: true,
  template: \`
    <nav aria-label="Breadcrumb" [class]="extraClass()">
      <ol [class]="'flex flex-wrap items-center gap-1.5 text-[var(--muted)] ' + sizeClass()">
        @for (item of visible(); track $index; let i = $index) {
          <li class="flex min-w-0 items-center gap-1.5">
            @if (i > 0) {
              <span aria-hidden="true" class="flex shrink-0 items-center text-[var(--border-strong)]">
                {{ separatorGlyph() }}
              </span>
            }
            @if (isLast(i)) {
              <span aria-current="page" class="max-w-[16rem] truncate font-medium text-[var(--foreground)]">
                {{ item.label }}
              </span>
            } @else if (item.href) {
              <a [href]="item.href" class="max-w-[16rem] truncate rounded-sm hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]">
                {{ item.label }}
              </a>
            } @else {
              <span class="max-w-[16rem] truncate font-medium text-[var(--foreground)]">{{ item.label }}</span>
            }
            @if (isCollapsed() && i === 0) {
              <button
                type="button"
                (click)="expanded.set(true)"
                [attr.aria-label]="'Show ' + hiddenCount() + ' hidden breadcrumbs'"
                class="rounded-sm px-1 leading-none text-[var(--muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
              >
                <span aria-hidden="true">\u2026</span>
              </button>
            }
          </li>
        }
      </ol>
    </nav>
  \`,
})
export class BreadcrumbsComponent {
  readonly items = input<BreadcrumbItem[]>([]);
  readonly maxItems = input(4);
  readonly separator = input<'chevron' | 'slash' | 'dot'>('chevron');
  readonly size = input<'sm' | 'md'>('sm');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly expanded = signal(false);

  isCollapsed(): boolean {
    return !this.expanded() && this.items().length > this.maxItems();
  }

  visible(): BreadcrumbItem[] {
    const items = this.items();
    if (!this.isCollapsed()) return items;
    const tail = Math.max(1, this.maxItems() - 2);
    return [items[0], ...items.slice(Math.max(1, items.length - tail))];
  }

  hiddenCount(): number {
    return this.items().length - this.visible().length;
  }

  isLast(index: number): boolean {
    return index === this.visible().length - 1;
  }

  sizeClass(): string {
    return this.size() === 'sm' ? 'text-xs' : 'text-sm';
  }

  separatorGlyph(): string {
    return SEPARATOR[this.separator()] ?? SEPARATOR['chevron'];
  }
}
`,tsxFile:"components/ui/breadcrumbs.tsx",jsxFile:"lib/generated/js/breadcrumbs.jsx",angularFile:"registry/angular/breadcrumbs.component.ts"},button:{tsx:`import * as React from 'react';

import { cx, vars, radiusOf, type Radius } from '@/lib/ui/props';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'accent'
  | 'danger';

export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonTone =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'danger'
  | 'success'
  | 'warning';

/** The colour a tone resolves to, as the two CSS variables the button reads. */
const toneColors: Record<ButtonTone, { bg: string; fg: string }> = {
  primary: { bg: 'var(--primary)', fg: 'var(--primary-foreground)' },
  secondary: { bg: 'var(--secondary)', fg: 'var(--secondary-foreground)' },
  accent: { bg: 'var(--accent)', fg: 'var(--accent-foreground)' },
  danger: { bg: 'var(--danger)', fg: 'var(--primary-foreground)' },
  success: { bg: 'var(--success)', fg: 'var(--primary-foreground)' },
  warning: { bg: 'var(--warning)', fg: 'var(--primary-foreground)' },
};

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--btn-radius)] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50';

/* The colour utilities read --btn-bg / --btn-fg, with the variant's own colour
   as the fallback, so the same class string works with and without a tone. */
const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--btn-bg,var(--primary))] text-[var(--btn-fg,var(--primary-foreground))] shadow-md shadow-[var(--primary)]/25 hover:brightness-110',
  secondary:
    'bg-[var(--btn-bg,var(--secondary))] text-[var(--btn-fg,var(--secondary-foreground))] shadow-md hover:brightness-110',
  outline:
    'border-2 border-[var(--border-strong)] text-[var(--foreground)] hover:bg-[var(--surface-muted)] hover:border-[var(--primary)]/40',
  ghost: 'text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
  accent:
    'bg-[var(--btn-bg,var(--accent))] text-[var(--btn-fg,var(--accent-foreground))] shadow-md hover:brightness-110',
  danger:
    'bg-[var(--btn-bg,var(--danger))] text-[var(--btn-fg,var(--primary-foreground))] shadow-md hover:brightness-110',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-8 px-4 text-sm',
  md: 'h-10 px-6 text-base',
  lg: 'h-12 px-8 text-lg font-bold',
};

export type ButtonStyleOptions = {
  /** Corner rounding. A number is pixels. */
  radius?: Radius | number;
  /** Colour family; overrides the one the variant implies. */
  tone?: ButtonTone;
};

/**
 * Class string for the button look, so links can share it:
 * \`<Link href="/demo" className={buttonStyles('primary', 'sm')}>\`
 */
export function buttonStyles(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className = '',
  options: ButtonStyleOptions = {},
): string {
  const tone = options.tone;
  return cx(
    base,
    variants[variant],
    sizes[size],
    tone ? 'bg-[var(--btn-bg)] text-[var(--btn-fg)]' : '',
    className,
  );
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Colour family; overrides the one the variant implies. */
  tone?: ButtonTone;
  /** Shows a spinner and blocks interaction. */
  loading?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  radius = 'full',
  tone,
  loading = false,
  className = '',
  style,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonStyles(variant, size, className, { tone })}
      style={vars({
        '--btn-radius': radiusOf(radius),
        ...(tone ? { '--btn-bg': toneColors[tone].bg, '--btn-fg': toneColors[tone].fg } : {}),
        ...(style as Record<string, string>),
      })}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      ) : null}
      {children}
    </button>
  );
}

export default Button;
`,jsx:`/**
 * button \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, vars, radiusOf } from "@/lib/ui/props";
const toneColors = {
  primary: { bg: "var(--primary)", fg: "var(--primary-foreground)" },
  secondary: { bg: "var(--secondary)", fg: "var(--secondary-foreground)" },
  accent: { bg: "var(--accent)", fg: "var(--accent-foreground)" },
  danger: { bg: "var(--danger)", fg: "var(--primary-foreground)" },
  success: { bg: "var(--success)", fg: "var(--primary-foreground)" },
  warning: { bg: "var(--warning)", fg: "var(--primary-foreground)" }
};
const base = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--btn-radius)] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50";
const variants = {
  primary: "bg-[var(--btn-bg,var(--primary))] text-[var(--btn-fg,var(--primary-foreground))] shadow-md shadow-[var(--primary)]/25 hover:brightness-110",
  secondary: "bg-[var(--btn-bg,var(--secondary))] text-[var(--btn-fg,var(--secondary-foreground))] shadow-md hover:brightness-110",
  outline: "border-2 border-[var(--border-strong)] text-[var(--foreground)] hover:bg-[var(--surface-muted)] hover:border-[var(--primary)]/40",
  ghost: "text-[var(--foreground)] hover:bg-[var(--surface-muted)]",
  accent: "bg-[var(--btn-bg,var(--accent))] text-[var(--btn-fg,var(--accent-foreground))] shadow-md hover:brightness-110",
  danger: "bg-[var(--btn-bg,var(--danger))] text-[var(--btn-fg,var(--primary-foreground))] shadow-md hover:brightness-110"
};
const sizes = {
  sm: "h-8 px-4 text-sm",
  md: "h-10 px-6 text-base",
  lg: "h-12 px-8 text-lg font-bold"
};
function buttonStyles(variant = "primary", size = "md", className = "", options = {}) {
  const tone = options.tone;
  return cx(
    base,
    variants[variant],
    sizes[size],
    tone ? "bg-[var(--btn-bg)] text-[var(--btn-fg)]" : "",
    className
  );
}
function Button({
  variant = "primary",
  size = "md",
  radius = "full",
  tone,
  loading = false,
  className = "",
  style,
  children,
  disabled,
  ...props
}) {
  return <button
    className={buttonStyles(variant, size, className, { tone })}
    style={vars({
      "--btn-radius": radiusOf(radius),
      ...tone ? { "--btn-bg": toneColors[tone].bg, "--btn-fg": toneColors[tone].fg } : {},
      ...style
    })}
    disabled={disabled || loading}
    aria-busy={loading || void 0}
    {...props}
  >
      {loading ? <span
    aria-hidden="true"
    className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
  /> : null}
      {children}
    </button>;
}
var stdin_default = Button;
export {
  Button,
  buttonStyles,
  stdin_default as default
};
`,angular:`import { Component, computed, input, output } from '@angular/core';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent' | 'danger';
type Size = 'sm' | 'md' | 'lg';

@Component({
  selector: 'uif-button',
  standalone: true,
  template: \`
    <button
      type="button"
      [class]="classes()"
      [disabled]="disabled() || loading()"
      [attr.aria-busy]="loading() || null"
      (click)="pressed.emit($event)"
    >
      @if (loading()) {
        <span
          class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        ></span>
      }
      <ng-content />
    </button>
  \`,
})
export class ButtonComponent {
  readonly variant = input<Variant>('primary');
  readonly size = input<Size>('md');
  readonly loading = input(false);
  readonly disabled = input(false);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');
  readonly pressed = output<MouseEvent>();

  private readonly base =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50';

  private readonly variants: Record<Variant, string> = {
    primary:
      'bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-blue-600 shadow-md shadow-[var(--primary)]/25',
    secondary:
      'bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:bg-sky-600 shadow-md',
    outline:
      'border-2 border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--surface-muted)] hover:border-[var(--primary)]/40',
    ghost: 'text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
    accent:
      'bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-teal-600 shadow-md',
    danger: 'bg-[var(--danger)] text-white hover:opacity-90 shadow-md',
  };

  private readonly sizes: Record<Size, string> = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg font-bold',
  };

  readonly classes = computed(() =>
    [this.base, this.variants[this.variant()], this.sizes[this.size()], this.extraClass()]
      .filter(Boolean)
      .join(' '),
  );
}
`,tsxFile:"components/ui/button.tsx",jsxFile:"lib/generated/js/button.jsx",angularFile:"registry/angular/button.component.ts"},card:{tsx:`import * as React from 'react';

import {
  cx,
  vars,
  radiusOf,
  padOf,
  elevationOf,
  type Radius,
  type Padding,
  type Elevation,
} from '@/lib/ui/props';

export type CardTone = 'surface' | 'surface-muted' | 'surface-raised' | 'background';

const surface =
  'rounded-[var(--card-radius)] border border-[var(--border)] bg-[var(--card-bg)] p-[var(--card-pad)] shadow-[var(--card-shadow)]';

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Adds a hover lift \u2014 use for cards that link somewhere. */
  interactive?: boolean;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Inner spacing: a token name or a number of pixels. */
  padding?: Padding | number;
  /** Shadow depth. */
  elevation?: Elevation;
  /** Background from the token set. */
  tone?: CardTone;
};

export function Card({
  interactive = false,
  radius = 'lg',
  padding = 'lg',
  elevation = 'sm',
  tone = 'surface',
  className = '',
  style,
  ...props
}: CardProps) {
  return (
    <div
      className={cx(
        surface,
        interactive
          ? 'transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-[var(--shadow-md)]'
          : '',
        className,
      )}
      style={vars({
        '--card-radius': radiusOf(radius),
        '--card-pad': padOf(padding),
        '--card-bg': \`var(--\${tone})\`,
        '--card-shadow': elevationOf(elevation),
        ...(style as Record<string, string>),
      })}
      {...props}
    />
  );
}

export function CardHeader({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={['mb-4 space-y-1.5', className].join(' ')} {...props} />;
}

export function CardTitle({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={['text-xl font-bold tracking-tight text-[var(--foreground)]', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function CardDescription({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={['text-sm leading-relaxed text-[var(--muted)]', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function CardContent({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={className} {...props} />;
}

export function CardFooter({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={[
        'mt-6 flex items-center gap-3 border-t border-[var(--border)] pt-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export default Card;
`,jsx:`/**
 * card \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import {
  cx,
  vars,
  radiusOf,
  padOf,
  elevationOf
} from "@/lib/ui/props";
const surface = "rounded-[var(--card-radius)] border border-[var(--border)] bg-[var(--card-bg)] p-[var(--card-pad)] shadow-[var(--card-shadow)]";
function Card({
  interactive = false,
  radius = "lg",
  padding = "lg",
  elevation = "sm",
  tone = "surface",
  className = "",
  style,
  ...props
}) {
  return <div
    className={cx(
      surface,
      interactive ? "transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-[var(--shadow-md)]" : "",
      className
    )}
    style={vars({
      "--card-radius": radiusOf(radius),
      "--card-pad": padOf(padding),
      "--card-bg": \`var(--\${tone})\`,
      "--card-shadow": elevationOf(elevation),
      ...style
    })}
    {...props}
  />;
}
function CardHeader({
  className = "",
  ...props
}) {
  return <div className={["mb-4 space-y-1.5", className].join(" ")} {...props} />;
}
function CardTitle({
  className = "",
  ...props
}) {
  return <h3
    className={["text-xl font-bold tracking-tight text-[var(--foreground)]", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
function CardDescription({
  className = "",
  ...props
}) {
  return <p
    className={["text-sm leading-relaxed text-[var(--muted)]", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
function CardContent({
  className = "",
  ...props
}) {
  return <div className={className} {...props} />;
}
function CardFooter({
  className = "",
  ...props
}) {
  return <div
    className={[
      "mt-6 flex items-center gap-3 border-t border-[var(--border)] pt-4",
      className
    ].filter(Boolean).join(" ")}
    {...props}
  />;
}
var stdin_default = Card;
export {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  stdin_default as default
};
`,angular:`import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'uif-card',
  standalone: true,
  template: \`<div [class]="classes()"><ng-content /></div>\`,
})
export class CardComponent {
  /** Adds a hover lift \u2014 use for cards that link somewhere. */
  readonly interactive = input(false);

  readonly classes = computed(() =>
    [
      'rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm p-6',
      this.interactive()
        ? 'transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-md'
        : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}

@Component({
  selector: 'uif-card-header',
  standalone: true,
  template: \`<div class="mb-4 space-y-1.5"><ng-content /></div>\`,
})
export class CardHeaderComponent {}

@Component({
  selector: 'uif-card-title',
  standalone: true,
  template: \`<h3 class="text-xl font-bold tracking-tight text-[var(--foreground)]"><ng-content /></h3>\`,
})
export class CardTitleComponent {}

@Component({
  selector: 'uif-card-description',
  standalone: true,
  template: \`<p class="text-sm leading-relaxed text-[var(--muted)]"><ng-content /></p>\`,
})
export class CardDescriptionComponent {}

@Component({
  selector: 'uif-card-footer',
  standalone: true,
  template: \`<div class="mt-6 flex items-center gap-3 border-t border-[var(--border)] pt-4"><ng-content /></div>\`,
})
export class CardFooterComponent {}
`,tsxFile:"components/ui/card.tsx",jsxFile:"lib/generated/js/card.jsx",angularFile:"registry/angular/card.component.ts"},checkbox:{tsx:`'use client';

import * as React from 'react';

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  description?: string;
  /** Renders an indeterminate dash instead of a tick. */
  indeterminate?: boolean;
}

export function Checkbox({
  label,
  description,
  indeterminate = false,
  className = '',
  id,
  ...props
}: CheckboxProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const ref = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <div className={['flex items-start gap-3', className].filter(Boolean).join(' ')}>
      <span className="relative mt-0.5 inline-flex">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className="peer size-4.5 cursor-pointer appearance-none rounded-md border border-[var(--border)] bg-[var(--surface)] transition-colors checked:border-[var(--primary)] checked:bg-[var(--primary)] indeterminate:border-[var(--primary)] indeterminate:bg-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50"
          {...props}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-0"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-0.5 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 peer-indeterminate:opacity-100"
        />
      </span>

      {label || description ? (
        <label htmlFor={inputId} className="cursor-pointer space-y-0.5">
          {label ? (
            <span className="block text-sm font-medium text-[var(--foreground)]">
              {label}
            </span>
          ) : null}
          {description ? (
            <span className="block text-xs leading-relaxed text-[var(--muted)]">
              {description}
            </span>
          ) : null}
        </label>
      ) : null}
    </div>
  );
}

export default Checkbox;
`,jsx:`/**
 * checkbox \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
function Checkbox({
  label,
  description,
  indeterminate = false,
  className = "",
  id,
  ...props
}) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return <div className={["flex items-start gap-3", className].filter(Boolean).join(" ")}>
      <span className="relative mt-0.5 inline-flex">
        <input
    ref={ref}
    id={inputId}
    type="checkbox"
    className="peer size-4.5 cursor-pointer appearance-none rounded-md border border-[var(--border)] bg-[var(--surface)] transition-colors checked:border-[var(--primary)] checked:bg-[var(--primary)] indeterminate:border-[var(--primary)] indeterminate:bg-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50"
    {...props}
  />
        <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="white"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="pointer-events-none absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-0"
  >
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <span
    aria-hidden="true"
    className="pointer-events-none absolute left-1/2 top-1/2 h-0.5 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 peer-indeterminate:opacity-100"
  />
      </span>

      {label || description ? <label htmlFor={inputId} className="cursor-pointer space-y-0.5">
          {label ? <span className="block text-sm font-medium text-[var(--foreground)]">
              {label}
            </span> : null}
          {description ? <span className="block text-xs leading-relaxed text-[var(--muted)]">
              {description}
            </span> : null}
        </label> : null}
    </div>;
}
var stdin_default = Checkbox;
export {
  Checkbox,
  stdin_default as default
};
`,angular:`import { Component, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'uif-checkbox',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CheckboxComponent),
      multi: true,
    },
  ],
  template: \`
    <div class="flex items-start gap-3">
      <span class="relative mt-0.5 inline-flex">
        <input
          type="checkbox"
          [id]="inputId"
          [checked]="checked()"
          [disabled]="isDisabled()"
          (change)="onChangeEvent($event)"
          class="size-4.5 cursor-pointer appearance-none rounded-md border border-[var(--border)] bg-[var(--surface)] transition-colors checked:border-[var(--primary)] checked:bg-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50 disabled:cursor-not-allowed disabled:opacity-50"
        />
        <svg
          class="pointer-events-none absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 opacity-0"
          [style.opacity]="checked() ? 1 : 0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>

      @if (label() || description()) {
        <label [for]="inputId" class="cursor-pointer space-y-0.5">
          @if (label()) {
            <span class="block text-sm font-medium text-[var(--foreground)]">{{ label() }}</span>
          }
          @if (description()) {
            <span class="block text-xs leading-relaxed text-[var(--muted)]">{{ description() }}</span>
          }
        </label>
      }
    </div>
  \`,
})
export class CheckboxComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly description = input('');
  readonly checked = model(false);

  readonly isDisabled = signal(false);
  readonly inputId = \`uif-checkbox-\${Math.random().toString(36).slice(2, 9)}\`;

  private onChange: (value: boolean) => void = () => {};
  onTouched: () => void = () => {};

  onChangeEvent(event: Event): void {
    const next = (event.target as HTMLInputElement).checked;
    this.checked.set(next);
    this.onChange(next);
  }

  writeValue(value: boolean | null): void {
    this.checked.set(Boolean(value));
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }
}
`,tsxFile:"components/ui/checkbox.tsx",jsxFile:"lib/generated/js/checkbox.jsx",angularFile:"registry/angular/checkbox.component.ts"},container:{tsx:`import * as React from 'react';

import { cx, toPx } from '@/lib/ui/props';

export type ContainerSize = 'prose' | 'content' | 'page' | 'wide' | 'full';

export type ContainerGutter = 'none' | 'sm' | 'md' | 'lg';

export type ContainerPaddingY = 'none' | 'sm' | 'md' | 'lg' | 'xl';

export type ContainerProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Max width from the scale. */
  size?: ContainerSize;
  /** Escape hatch: an exact max width. A number is pixels. */
  maxWidth?: number | string;
  /** Horizontal padding: 0, 16, 24, 40 px. */
  gutter?: ContainerGutter;
  /** Vertical padding. */
  paddingY?: ContainerPaddingY;
  /** Centres the column with mx-auto. */
  center?: boolean;
  /** Render as main, section, article, \u2026 */
  as?: React.ElementType;
};

const sizeMap: Record<ContainerSize, string> = {
  prose: 'max-w-2xl',
  content: 'max-w-4xl',
  page: 'max-w-6xl',
  wide: 'max-w-screen-2xl',
  full: 'max-w-none',
};

const gutterMap: Record<ContainerGutter, string> = {
  none: 'px-0',
  sm: 'px-4',
  md: 'px-6',
  lg: 'px-10',
};

const padYMap: Record<ContainerPaddingY, string> = {
  none: 'py-0',
  sm: 'py-4',
  md: 'py-8',
  lg: 'py-12',
  xl: 'py-20',
};

export function Container({
  size = 'page',
  maxWidth,
  gutter = 'md',
  paddingY = 'none',
  center = true,
  as: Tag = 'div',
  className = '',
  style,
  ...props
}: ContainerProps) {
  return (
    <Tag
      className={cx(
        'w-full',
        sizeMap[size],
        gutterMap[gutter],
        padYMap[paddingY],
        center && 'mx-auto',
        className,
      )}
      style={maxWidth === undefined ? style : { maxWidth: toPx(maxWidth), ...style }}
      {...props}
    />
  );
}

export default Container;
`,jsx:`/**
 * container \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, toPx } from "@/lib/ui/props";
const sizeMap = {
  prose: "max-w-2xl",
  content: "max-w-4xl",
  page: "max-w-6xl",
  wide: "max-w-screen-2xl",
  full: "max-w-none"
};
const gutterMap = {
  none: "px-0",
  sm: "px-4",
  md: "px-6",
  lg: "px-10"
};
const padYMap = {
  none: "py-0",
  sm: "py-4",
  md: "py-8",
  lg: "py-12",
  xl: "py-20"
};
function Container({
  size = "page",
  maxWidth,
  gutter = "md",
  paddingY = "none",
  center = true,
  as: Tag = "div",
  className = "",
  style,
  ...props
}) {
  return <Tag
    className={cx(
      "w-full",
      sizeMap[size],
      gutterMap[gutter],
      padYMap[paddingY],
      center && "mx-auto",
      className
    )}
    style={maxWidth === void 0 ? style : { maxWidth: toPx(maxWidth), ...style }}
    {...props}
  />;
}
var stdin_default = Container;
export {
  Container,
  stdin_default as default
};
`,angular:`import { Component, input } from '@angular/core';

const SIZE: Record<string, string> = {
  prose: 'max-w-2xl',
  content: 'max-w-4xl',
  page: 'max-w-6xl',
  wide: 'max-w-screen-2xl',
  full: 'max-w-none',
};
const GUTTER: Record<string, string> = { none: 'px-0', sm: 'px-4', md: 'px-6', lg: 'px-10' };
const PAD_Y: Record<string, string> = {
  none: 'py-0',
  sm: 'py-4',
  md: 'py-8',
  lg: 'py-12',
  xl: 'py-20',
};

/**
 * Width-constrained page column. Use \`as\` for the element: pass 'main',
 * 'section' or 'article'. The class string is computed from the scale props.
 */
@Component({
  selector: 'uif-container',
  standalone: true,
  template: \`
    <div [class]="classes()" [style.max-width]="maxWidthValue()">
      <ng-content />
    </div>
  \`,
})
export class ContainerComponent {
  readonly size = input<'prose' | 'content' | 'page' | 'wide' | 'full'>('page');
  /** Escape hatch: an exact max width. A number is pixels. */
  readonly maxWidth = input<number | string | undefined>(undefined);
  readonly gutter = input<'none' | 'sm' | 'md' | 'lg'>('md');
  readonly paddingY = input<'none' | 'sm' | 'md' | 'lg' | 'xl'>('none');
  readonly center = input(true);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  maxWidthValue(): string | null {
    const value = this.maxWidth();
    if (value === undefined) return null;
    return typeof value === 'number' ? \`\${value}px\` : value;
  }

  classes(): string {
    return [
      'w-full',
      SIZE[this.size()],
      GUTTER[this.gutter()],
      PAD_Y[this.paddingY()],
      this.center() ? 'mx-auto' : '',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' ');
  }
}
`,tsxFile:"components/ui/container.tsx",jsxFile:"lib/generated/js/container.jsx",angularFile:"registry/angular/container.component.ts"},"currency-input":{tsx:`'use client';

import * as React from 'react';

import { NumberInput, type NumberInputProps } from './number-input';

export interface CurrencyInputProps
  extends Omit<NumberInputProps, 'decimals' | 'prefix' | 'thousandSeparator' | 'step' | 'allowNegative'> {
  /** Symbol shown inside the field. */
  symbol?: string;
  /** Digits after the decimal point. */
  decimals?: number;
  /** Allow a leading minus for refunds and adjustments. */
  allowNegative?: boolean;
}

/**
 * Money field. A NumberInput with the settings that are almost always right
 * for currency: two decimals, grouped thousands, no negatives, \u20B9 prefix.
 */
export function CurrencyInput({
  symbol = '\u20B9',
  decimals = 2,
  allowNegative = false,
  ...props
}: CurrencyInputProps) {
  return (
    <NumberInput
      {...props}
      decimals={decimals}
      allowNegative={allowNegative}
      thousandSeparator
      indianGrouping
      prefix={symbol}
      step={1}
    />
  );
}

export default CurrencyInput;
`,jsx:`/**
 * currency-input \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import { NumberInput } from "./number-input";
function CurrencyInput({
  symbol = "\\u20B9",
  decimals = 2,
  allowNegative = false,
  ...props
}) {
  return <NumberInput
    {...props}
    decimals={decimals}
    allowNegative={allowNegative}
    thousandSeparator
    indianGrouping
    prefix={symbol}
    step={1}
  />;
}
var stdin_default = CurrencyInput;
export {
  CurrencyInput,
  stdin_default as default
};
`,angular:`import { Component, forwardRef, input } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { NumberInputComponent } from './number-input.component';

@Component({
  selector: 'uif-currency-input',
  standalone: true,
  imports: [NumberInputComponent],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => CurrencyInputComponent), multi: true },
  ],
  template: \`
    <uif-number-input
      [label]="label()"
      [hint]="hint()"
      [error]="error()"
      [placeholder]="placeholder()"
      [prefix]="symbol()"
      [decimals]="2"
      [step]="1"
      [thousandSeparator]="true"
      [stepper]="stepper()"
    />
  \`,
})
export class CurrencyInputComponent {
  readonly label = input('');
  readonly hint = input('');
  readonly error = input('');
  readonly placeholder = input('');
  readonly symbol = input('\u20B9');
  readonly stepper = input(false);
}
`,tsxFile:"components/ui/currency-input.tsx",jsxFile:"lib/generated/js/currency-input.jsx",angularFile:"registry/angular/currency-input.component.ts"},"data-table":{tsx:`'use client';

import * as React from 'react';

import { Badge, type BadgeVariant } from './badge';
import { DropdownMenu, type DropdownItem } from './dropdown-menu';
import { Skeleton } from './skeleton';
import { formatCurrency, formatIndianNumber } from './input-utils';

export type ColumnType = 'text' | 'number' | 'currency' | 'date' | 'badge';

export type DataTableColumn<T> = {
  /** Property name on the row object. */
  key: Extract<keyof T, string> | string;
  header: string;
  align?: 'left' | 'center' | 'right';
  /** CSS width, e.g. "180px" or "20%". */
  width?: string;
  sortable?: boolean;
  /** Formats the raw value before display. Ignored when \`render\` is set. */
  type?: ColumnType;
  /** Full control over the cell. */
  render?: (row: T, index: number) => React.ReactNode;
  /** Maps a badge value to a tone, e.g. { Paid: 'success' }. */
  badgeTones?: Record<string, BadgeVariant>;
  /** Hides the column below this breakpoint. */
  hideBelow?: 'sm' | 'md' | 'lg';
  className?: string;
};

export type DataTableAction<T> = {
  label: string;
  onClick: (row: T) => void;
  icon?: React.ReactNode;
  danger?: boolean;
  disabled?: (row: T) => boolean;
  hidden?: (row: T) => boolean;
};

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  /** Property name or function that returns a stable key per row. */
  rowKey?: Extract<keyof T, string> | ((row: T) => string | number);

  /** Row actions \u2014 rendered as buttons, or in a menu when there are more than two. */
  actions?: DataTableAction<T>[];
  actionsHeader?: string;
  /** "auto" shows buttons for 1\u20132 actions and a menu beyond that. */
  actionsVariant?: 'auto' | 'inline' | 'menu';
  /** Replaces the whole actions cell. */
  renderActions?: (row: T) => React.ReactNode;

  caption?: string;
  loading?: boolean;
  loadingRows?: number;
  empty?: React.ReactNode;
  striped?: boolean;
  dense?: boolean;
  hoverable?: boolean;
  stickyHeader?: boolean;

  /** Enables click-to-sort on sortable columns. */
  sortable?: boolean;
  defaultSort?: { key: string; direction: 'asc' | 'desc' };
  /** Client-side pagination. Omit to render every row. */
  pageSize?: number;
  onRowClick?: (row: T) => void;
  footer?: React.ReactNode;
  className?: string;
}

const alignClass = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
} as const;

const hideClass = {
  sm: 'hidden sm:table-cell',
  md: 'hidden md:table-cell',
  lg: 'hidden lg:table-cell',
} as const;

function valueOf<T>(row: T, key: string): unknown {
  return (row as Record<string, unknown>)[key];
}

function cellText<T>(row: T, column: DataTableColumn<T>): React.ReactNode {
  const value = valueOf(row, column.key);
  if (value === null || value === undefined || value === '') return '\u2014';

  switch (column.type) {
    case 'number':
      // Grouped the Indian way, matching the currency columns beside it.
      return formatIndianNumber(value as number);
    case 'currency':
      return formatCurrency(value as number | string);
    case 'date':
      return new Date(value as string).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
    case 'badge': {
      const label = String(value);
      const tone = column.badgeTones?.[label] ?? 'default';
      return (
        <Badge variant={tone} dot>
          {label}
        </Badge>
      );
    }
    default:
      return String(value);
  }
}

/**
 * Data-driven table. Pass \`columns\` and \`data\`, and optionally \`actions\` for
 * the last column; sorting, pagination, loading rows, empty states and the
 * actions menu are handled for you. For fully custom markup, use the Table
 * primitives instead.
 */
export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  rowKey,
  actions = [],
  actionsHeader = 'Actions',
  actionsVariant = 'auto',
  renderActions,
  caption,
  loading = false,
  loadingRows = 5,
  empty = 'No records yet.',
  striped = false,
  dense = false,
  hoverable = true,
  stickyHeader = false,
  sortable = false,
  defaultSort,
  pageSize,
  onRowClick,
  footer,
  className = '',
}: DataTableProps<T>) {
  const [sort, setSort] = React.useState(defaultSort ?? null);
  const [page, setPage] = React.useState(0);

  const sorted = React.useMemo(() => {
    if (!sort) return data;
    const copy = [...data];
    copy.sort((a, b) => {
      const left = valueOf(a, sort.key);
      const right = valueOf(b, sort.key);

      if (left === right) return 0;
      // Empty cells stay at the bottom in both directions.
      if (left === null || left === undefined || left === '') return 1;
      if (right === null || right === undefined || right === '') return -1;

      const result =
        typeof left === 'number' && typeof right === 'number'
          ? left - right
          : String(left).localeCompare(String(right), 'en-IN', {
              numeric: true,
              sensitivity: 'base',
            });

      return sort.direction === 'asc' ? result : -result;
    });
    return copy;
  }, [data, sort]);

  const pageCount = pageSize ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1;
  const currentPage = Math.min(page, pageCount - 1);
  const rows = pageSize
    ? sorted.slice(currentPage * pageSize, currentPage * pageSize + pageSize)
    : sorted;

  function toggleSort(column: DataTableColumn<T>) {
    if (!sortable || !column.sortable) return;
    setPage(0);
    setSort((current) => {
      if (current?.key !== column.key) return { key: column.key as string, direction: 'asc' };
      return { key: column.key as string, direction: current.direction === 'asc' ? 'desc' : 'asc' };
    });
  }

  function keyFor(row: T, index: number): string | number {
    if (typeof rowKey === 'function') return rowKey(row);
    if (typeof rowKey === 'string') return String(valueOf(row, rowKey));
    return index;
  }

  const hasActions = Boolean(renderActions) || actions.length > 0;
  const showMenu = actionsVariant === 'menu' || (actionsVariant === 'auto' && actions.length > 2);

  const rowPadding = dense ? 'px-4 py-2' : 'px-4 py-3.5';
  const headPadding = dense ? 'px-4 py-2' : 'px-4 py-3';

  return (
    <div className={['w-full', className].filter(Boolean).join(' ')}>
      <div className="w-full overflow-x-auto rounded-2xl border border-[var(--border)]">
        <table className="w-full border-collapse text-left text-sm">
          {caption ? (
            <caption className="border-b border-[var(--border)] px-4 py-2.5 text-left text-xs text-[var(--muted)]">
              {caption}
            </caption>
          ) : null}

          <thead className={stickyHeader ? 'sticky top-0 z-10' : undefined}>
            <tr className="bg-[var(--surface-muted)]/60">
              {columns.map((column) => {
                const isSorted = sort?.key === column.key;
                const canSort = sortable && column.sortable;

                return (
                  <th
                    key={column.key as string}
                    scope="col"
                    style={column.width ? { width: column.width } : undefined}
                    aria-sort={
                      isSorted ? (sort?.direction === 'asc' ? 'ascending' : 'descending') : undefined
                    }
                    className={[
                      headPadding,
                      'whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-[var(--muted)]',
                      alignClass[column.align ?? 'left'],
                      column.hideBelow ? hideClass[column.hideBelow] : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {canSort ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(column)}
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--foreground)]"
                      >
                        {column.header}
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.4}
                          strokeLinecap="round"
                          className={[
                            'size-3 transition-transform',
                            isSorted ? 'text-[var(--primary)]' : 'opacity-40',
                            isSorted && sort?.direction === 'desc' ? 'rotate-180' : '',
                          ].join(' ')}
                          aria-hidden="true"
                        >
                          <path d="m6 15 6-6 6 6" />
                        </svg>
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}

              {hasActions ? (
                <th
                  scope="col"
                  className={[
                    headPadding,
                    'whitespace-nowrap text-right text-xs font-semibold uppercase tracking-wider text-[var(--muted)]',
                  ].join(' ')}
                >
                  {actionsHeader}
                </th>
              ) : null}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border)]">
            {loading
              ? Array.from({ length: loadingRows }).map((_, rowIndex) => (
                  <tr key={\`skeleton-\${rowIndex}\`}>
                    {columns.map((column) => (
                      <td
                        key={column.key as string}
                        className={[rowPadding, column.hideBelow ? hideClass[column.hideBelow] : '']
                          .filter(Boolean)
                          .join(' ')}
                      >
                        <Skeleton className="h-3.5 w-3/4" />
                      </td>
                    ))}
                    {hasActions ? (
                      <td className={rowPadding}>
                        <Skeleton className="ml-auto h-3.5 w-10" />
                      </td>
                    ) : null}
                  </tr>
                ))
              : null}

            {!loading && rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (hasActions ? 1 : 0)}
                  className="px-4 py-12 text-center text-sm text-[var(--muted)]"
                >
                  {empty}
                </td>
              </tr>
            ) : null}

            {!loading
              ? rows.map((row, rowIndex) => {
                  const visibleActions = actions.filter((action) => !action.hidden?.(row));
                  const menuItems: DropdownItem[] = visibleActions.map((action, index) => ({
                    label: action.label,
                    icon: action.icon,
                    danger: action.danger,
                    disabled: action.disabled?.(row),
                    separatorBefore: action.danger && index > 0,
                    onClick: () => action.onClick(row),
                  }));

                  return (
                    <tr
                      key={keyFor(row, rowIndex)}
                      onClick={onRowClick ? () => onRowClick(row) : undefined}
                      onKeyDown={
                        onRowClick
                          ? (event) => {
                              // Only the row itself: Enter on an inner button
                              // belongs to that button.
                              if (event.target !== event.currentTarget) return;
                              if (event.key !== 'Enter' && event.key !== ' ') return;
                              event.preventDefault();
                              onRowClick(row);
                            }
                          : undefined
                      }
                      tabIndex={onRowClick ? 0 : undefined}
                      className={[
                        hoverable ? 'transition-colors hover:bg-[var(--surface-muted)]/50' : '',
                        striped && rowIndex % 2 === 1 ? 'bg-[var(--surface-muted)]/25' : '',
                        onRowClick
                          ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary)]/50'
                          : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    >
                      {columns.map((column) => (
                        <td
                          key={column.key as string}
                          className={[
                            rowPadding,
                            'text-[var(--muted-foreground)]',
                            alignClass[column.align ?? 'left'],
                            column.type === 'number' || column.type === 'currency'
                              ? 'tabular-nums'
                              : '',
                            column.type === 'text' && column.align !== 'right'
                              ? 'text-[var(--foreground)]'
                              : '',
                            column.hideBelow ? hideClass[column.hideBelow] : '',
                            column.className ?? '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                        >
                          {column.render ? column.render(row, rowIndex) : cellText(row, column)}
                        </td>
                      ))}

                      {hasActions ? (
                        <td
                          className={[rowPadding, 'text-right'].join(' ')}
                          // Row actions are their own targets: clicking one must
                          // not also fire onRowClick on the row.
                          onClick={(event) => event.stopPropagation()}
                          onKeyDown={(event) => event.stopPropagation()}
                        >
                          {renderActions ? (
                            renderActions(row)
                          ) : showMenu ? (
                            <DropdownMenu
                              align="end"
                              width="w-44"
                              items={menuItems}
                              trigger={
                                <button
                                  type="button"
                                  aria-label="Row actions"
                                  className="inline-flex size-8 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
                                >
                                  <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
                                    <circle cx="12" cy="5" r="1.7" />
                                    <circle cx="12" cy="12" r="1.7" />
                                    <circle cx="12" cy="19" r="1.7" />
                                  </svg>
                                </button>
                              }
                            />
                          ) : (
                            <span className="inline-flex items-center gap-1">
                              {visibleActions.map((action) => (
                                <button
                                  key={action.label}
                                  type="button"
                                  disabled={action.disabled?.(row)}
                                  onClick={() => action.onClick(row)}
                                  className={[
                                    'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-40',
                                    action.danger
                                      ? 'text-[var(--danger)] hover:bg-[var(--danger)]/10'
                                      : 'text-[var(--primary)] hover:bg-[var(--primary)]/10',
                                  ].join(' ')}
                                >
                                  {action.icon}
                                  {action.label}
                                </button>
                              ))}
                            </span>
                          )}
                        </td>
                      ) : null}
                    </tr>
                  );
                })
              : null}
          </tbody>
        </table>
      </div>

      {pageSize && !loading && sorted.length > pageSize ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--muted)]">
          <span>
            Showing {currentPage * pageSize + 1}\u2013
            {Math.min((currentPage + 1) * pageSize, sorted.length)} of {sorted.length}
          </span>
          <span className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((value) => Math.max(0, value - 1))}
              disabled={currentPage === 0}
              className="rounded-lg border border-[var(--border)] px-3 py-1.5 font-medium transition-colors hover:border-[var(--primary)]/40 disabled:opacity-40"
            >
              Previous
            </button>
            <span className="tabular-nums">
              {currentPage + 1} / {pageCount}
            </span>
            <button
              type="button"
              onClick={() => setPage((value) => Math.min(pageCount - 1, value + 1))}
              disabled={currentPage >= pageCount - 1}
              className="rounded-lg border border-[var(--border)] px-3 py-1.5 font-medium transition-colors hover:border-[var(--primary)]/40 disabled:opacity-40"
            >
              Next
            </button>
          </span>
        </div>
      ) : null}

      {footer ? <div className="mt-3 text-xs text-[var(--muted)]">{footer}</div> : null}
    </div>
  );
}

export default DataTable;
`,jsx:`/**
 * data-table \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { Badge } from "./badge";
import { DropdownMenu } from "./dropdown-menu";
import { Skeleton } from "./skeleton";
import { formatCurrency, formatIndianNumber } from "./input-utils";
const alignClass = {
  left: "text-left",
  center: "text-center",
  right: "text-right"
};
const hideClass = {
  sm: "hidden sm:table-cell",
  md: "hidden md:table-cell",
  lg: "hidden lg:table-cell"
};
function valueOf(row, key) {
  return row[key];
}
function cellText(row, column) {
  const value = valueOf(row, column.key);
  if (value === null || value === void 0 || value === "") return "\\u2014";
  switch (column.type) {
    case "number":
      return formatIndianNumber(value);
    case "currency":
      return formatCurrency(value);
    case "date":
      return new Date(value).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });
    case "badge": {
      const label = String(value);
      const tone = column.badgeTones?.[label] ?? "default";
      return <Badge variant={tone} dot>
          {label}
        </Badge>;
    }
    default:
      return String(value);
  }
}
function DataTable({
  columns,
  data,
  rowKey,
  actions = [],
  actionsHeader = "Actions",
  actionsVariant = "auto",
  renderActions,
  caption,
  loading = false,
  loadingRows = 5,
  empty = "No records yet.",
  striped = false,
  dense = false,
  hoverable = true,
  stickyHeader = false,
  sortable = false,
  defaultSort,
  pageSize,
  onRowClick,
  footer,
  className = ""
}) {
  const [sort, setSort] = React.useState(defaultSort ?? null);
  const [page, setPage] = React.useState(0);
  const sorted = React.useMemo(() => {
    if (!sort) return data;
    const copy = [...data];
    copy.sort((a, b) => {
      const left = valueOf(a, sort.key);
      const right = valueOf(b, sort.key);
      if (left === right) return 0;
      if (left === null || left === void 0 || left === "") return 1;
      if (right === null || right === void 0 || right === "") return -1;
      const result = typeof left === "number" && typeof right === "number" ? left - right : String(left).localeCompare(String(right), "en-IN", {
        numeric: true,
        sensitivity: "base"
      });
      return sort.direction === "asc" ? result : -result;
    });
    return copy;
  }, [data, sort]);
  const pageCount = pageSize ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1;
  const currentPage = Math.min(page, pageCount - 1);
  const rows = pageSize ? sorted.slice(currentPage * pageSize, currentPage * pageSize + pageSize) : sorted;
  function toggleSort(column) {
    if (!sortable || !column.sortable) return;
    setPage(0);
    setSort((current) => {
      if (current?.key !== column.key) return { key: column.key, direction: "asc" };
      return { key: column.key, direction: current.direction === "asc" ? "desc" : "asc" };
    });
  }
  function keyFor(row, index) {
    if (typeof rowKey === "function") return rowKey(row);
    if (typeof rowKey === "string") return String(valueOf(row, rowKey));
    return index;
  }
  const hasActions = Boolean(renderActions) || actions.length > 0;
  const showMenu = actionsVariant === "menu" || actionsVariant === "auto" && actions.length > 2;
  const rowPadding = dense ? "px-4 py-2" : "px-4 py-3.5";
  const headPadding = dense ? "px-4 py-2" : "px-4 py-3";
  return <div className={["w-full", className].filter(Boolean).join(" ")}>
      <div className="w-full overflow-x-auto rounded-2xl border border-[var(--border)]">
        <table className="w-full border-collapse text-left text-sm">
          {caption ? <caption className="border-b border-[var(--border)] px-4 py-2.5 text-left text-xs text-[var(--muted)]">
              {caption}
            </caption> : null}

          <thead className={stickyHeader ? "sticky top-0 z-10" : void 0}>
            <tr className="bg-[var(--surface-muted)]/60">
              {columns.map((column) => {
    const isSorted = sort?.key === column.key;
    const canSort = sortable && column.sortable;
    return <th
      key={column.key}
      scope="col"
      style={column.width ? { width: column.width } : void 0}
      aria-sort={isSorted ? sort?.direction === "asc" ? "ascending" : "descending" : void 0}
      className={[
        headPadding,
        "whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",
        alignClass[column.align ?? "left"],
        column.hideBelow ? hideClass[column.hideBelow] : ""
      ].filter(Boolean).join(" ")}
    >
                    {canSort ? <button
      type="button"
      onClick={() => toggleSort(column)}
      className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--foreground)]"
    >
                        {column.header}
                        <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      className={[
        "size-3 transition-transform",
        isSorted ? "text-[var(--primary)]" : "opacity-40",
        isSorted && sort?.direction === "desc" ? "rotate-180" : ""
      ].join(" ")}
      aria-hidden="true"
    >
                          <path d="m6 15 6-6 6 6" />
                        </svg>
                      </button> : column.header}
                  </th>;
  })}

              {hasActions ? <th
    scope="col"
    className={[
      headPadding,
      "whitespace-nowrap text-right text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
    ].join(" ")}
  >
                  {actionsHeader}
                </th> : null}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border)]">
            {loading ? Array.from({ length: loadingRows }).map((_, rowIndex) => <tr key={\`skeleton-\${rowIndex}\`}>
                    {columns.map((column) => <td
    key={column.key}
    className={[rowPadding, column.hideBelow ? hideClass[column.hideBelow] : ""].filter(Boolean).join(" ")}
  >
                        <Skeleton className="h-3.5 w-3/4" />
                      </td>)}
                    {hasActions ? <td className={rowPadding}>
                        <Skeleton className="ml-auto h-3.5 w-10" />
                      </td> : null}
                  </tr>) : null}

            {!loading && rows.length === 0 ? <tr>
                <td
    colSpan={columns.length + (hasActions ? 1 : 0)}
    className="px-4 py-12 text-center text-sm text-[var(--muted)]"
  >
                  {empty}
                </td>
              </tr> : null}

            {!loading ? rows.map((row, rowIndex) => {
    const visibleActions = actions.filter((action) => !action.hidden?.(row));
    const menuItems = visibleActions.map((action, index) => ({
      label: action.label,
      icon: action.icon,
      danger: action.danger,
      disabled: action.disabled?.(row),
      separatorBefore: action.danger && index > 0,
      onClick: () => action.onClick(row)
    }));
    return <tr
      key={keyFor(row, rowIndex)}
      onClick={onRowClick ? () => onRowClick(row) : void 0}
      onKeyDown={onRowClick ? (event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onRowClick(row);
      } : void 0}
      tabIndex={onRowClick ? 0 : void 0}
      className={[
        hoverable ? "transition-colors hover:bg-[var(--surface-muted)]/50" : "",
        striped && rowIndex % 2 === 1 ? "bg-[var(--surface-muted)]/25" : "",
        onRowClick ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary)]/50" : ""
      ].filter(Boolean).join(" ")}
    >
                      {columns.map((column) => <td
      key={column.key}
      className={[
        rowPadding,
        "text-[var(--muted-foreground)]",
        alignClass[column.align ?? "left"],
        column.type === "number" || column.type === "currency" ? "tabular-nums" : "",
        column.type === "text" && column.align !== "right" ? "text-[var(--foreground)]" : "",
        column.hideBelow ? hideClass[column.hideBelow] : "",
        column.className ?? ""
      ].filter(Boolean).join(" ")}
    >
                          {column.render ? column.render(row, rowIndex) : cellText(row, column)}
                        </td>)}

                      {hasActions ? <td
      className={[rowPadding, "text-right"].join(" ")}
      onClick={(event) => event.stopPropagation()}
      onKeyDown={(event) => event.stopPropagation()}
    >
                          {renderActions ? renderActions(row) : showMenu ? <DropdownMenu
      align="end"
      width="w-44"
      items={menuItems}
      trigger={<button
        type="button"
        aria-label="Row actions"
        className="inline-flex size-8 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
      >
                                  <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
                                    <circle cx="12" cy="5" r="1.7" />
                                    <circle cx="12" cy="12" r="1.7" />
                                    <circle cx="12" cy="19" r="1.7" />
                                  </svg>
                                </button>}
    /> : <span className="inline-flex items-center gap-1">
                              {visibleActions.map((action) => <button
      key={action.label}
      type="button"
      disabled={action.disabled?.(row)}
      onClick={() => action.onClick(row)}
      className={[
        "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-40",
        action.danger ? "text-[var(--danger)] hover:bg-[var(--danger)]/10" : "text-[var(--primary)] hover:bg-[var(--primary)]/10"
      ].join(" ")}
    >
                                  {action.icon}
                                  {action.label}
                                </button>)}
                            </span>}
                        </td> : null}
                    </tr>;
  }) : null}
          </tbody>
        </table>
      </div>

      {pageSize && !loading && sorted.length > pageSize ? <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--muted)]">
          <span>
            Showing {currentPage * pageSize + 1}\u2013
            {Math.min((currentPage + 1) * pageSize, sorted.length)} of {sorted.length}
          </span>
          <span className="flex items-center gap-2">
            <button
    type="button"
    onClick={() => setPage((value) => Math.max(0, value - 1))}
    disabled={currentPage === 0}
    className="rounded-lg border border-[var(--border)] px-3 py-1.5 font-medium transition-colors hover:border-[var(--primary)]/40 disabled:opacity-40"
  >
              Previous
            </button>
            <span className="tabular-nums">
              {currentPage + 1} / {pageCount}
            </span>
            <button
    type="button"
    onClick={() => setPage((value) => Math.min(pageCount - 1, value + 1))}
    disabled={currentPage >= pageCount - 1}
    className="rounded-lg border border-[var(--border)] px-3 py-1.5 font-medium transition-colors hover:border-[var(--primary)]/40 disabled:opacity-40"
  >
              Next
            </button>
          </span>
        </div> : null}

      {footer ? <div className="mt-3 text-xs text-[var(--muted)]">{footer}</div> : null}
    </div>;
}
var stdin_default = DataTable;
export {
  DataTable,
  stdin_default as default
};
`,angular:`import { Component, computed, input, output, signal } from '@angular/core';
import { DropdownItem, DropdownMenuComponent } from './dropdown-menu.component';

export type ColumnType = 'text' | 'number' | 'currency' | 'date' | 'badge';

export interface DataTableColumn {
  key: string;
  header: string;
  align?: 'left' | 'center' | 'right';
  width?: string;
  sortable?: boolean;
  type?: ColumnType;
  badgeTones?: Record<string, string>;
  hideBelow?: 'sm' | 'md' | 'lg';
}

export interface DataTableAction {
  label: string;
  danger?: boolean;
  id?: string;
}

const formatIndian = (value: number, decimals: number) => {
  const fixed = Math.abs(value).toFixed(decimals);
  const [whole, fraction] = fixed.split('.');
  let grouped = whole;
  if (whole.length > 3) {
    grouped = \`\${whole.slice(0, -3).replace(/\\B(?=(\\d{2})+(?!\\d))/g, ',')},\${whole.slice(-3)}\`;
  }
  return fraction ? \`\${grouped}.\${fraction}\` : grouped;
};

const TONES: Record<string, string> = {
  success: 'border-[var(--success)]/25 bg-[var(--success)]/12 text-[var(--success)]',
  warning: 'border-[var(--warning)]/25 bg-[var(--warning)]/12 text-[var(--warning)]',
  danger: 'border-[var(--danger)]/25 bg-[var(--danger)]/12 text-[var(--danger)]',
  primary: 'border-[var(--primary)]/25 bg-[var(--primary)]/12 text-[var(--primary)]',
  default: 'border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)]',
};

@Component({
  selector: 'uif-data-table',
  standalone: true,
  imports: [DropdownMenuComponent],
  template: \`
    <div class="w-full overflow-x-auto rounded-2xl border border-[var(--border)]">
      <table class="w-full border-collapse text-left text-sm">
        @if (caption()) {
          <caption class="border-b border-[var(--border)] px-4 py-2.5 text-left text-xs text-[var(--muted)]">{{ caption() }}</caption>
        }

        <thead>
          <tr class="bg-[var(--surface-muted)]/60">
            @for (column of columns(); track column.key) {
              <th
                scope="col"
                [style.width]="column.width || null"
                [attr.aria-sort]="ariaSort(column)"
                [class]="headClasses(column)"
              >
                @if (sortable() && column.sortable) {
                  <button type="button" class="inline-flex items-center gap-1.5 hover:text-[var(--foreground)]" (click)="toggleSort(column)">
                    {{ column.header }}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"
                      [class]="'size-3 ' + (sort()?.key === column.key ? 'text-[var(--primary)]' : 'opacity-40') + (sort()?.key === column.key && sort()?.direction === 'desc' ? ' rotate-180' : '')"
                      aria-hidden="true"><path d="m6 15 6-6 6 6" /></svg>
                  </button>
                } @else {
                  {{ column.header }}
                }
              </th>
            }
            @if (actions().length) {
              <th scope="col" class="whitespace-nowrap px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                {{ actionsHeader() }}
              </th>
            }
          </tr>
        </thead>

        <tbody class="divide-y divide-[var(--border)]">
          @if (loading()) {
            @for (row of skeletonRows(); track $index) {
              <tr>
                @for (column of columns(); track column.key) {
                  <td [class]="cellPadding()"><div class="h-3.5 w-3/4 animate-pulse rounded bg-[var(--surface-muted)]"></div></td>
                }
                @if (actions().length) { <td [class]="cellPadding()"></td> }
              </tr>
            }
          } @else if (sortedRows().length === 0) {
            <tr>
              <td [attr.colspan]="columns().length + (actions().length ? 1 : 0)" class="px-4 py-12 text-center text-sm text-[var(--muted)]">
                {{ empty() }}
              </td>
            </tr>
          } @else {
            @for (row of pagedRows(); track $index) {
              <tr class="transition-colors hover:bg-[var(--surface-muted)]/50">
                @for (column of columns(); track column.key) {
                  <td [class]="cellClasses(column)">
                    @switch (column.type) {
                      @case ('currency') { {{ asCurrency(row[column.key]) }} }
                      @case ('number') { {{ asNumber(row[column.key]) }} }
                      @case ('date') { {{ asDate(row[column.key]) }} }
                      @case ('badge') {
                        <span [class]="'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ' + badgeClass(column, row[column.key])">
                          <span class="size-1.5 rounded-full bg-current" aria-hidden="true"></span>
                          {{ row[column.key] }}
                        </span>
                      }
                      @default { {{ row[column.key] }} }
                    }
                  </td>
                }
                @if (actions().length) {
                  <td class="px-4 py-3.5 text-right">
                    @if (actions().length > 2) {
                      <uif-dropdown-menu [items]="menuItems()" (click)="$event.stopPropagation()" />
                    } @else {
                      @for (action of actions(); track action.label) {
                        <button
                          type="button"
                          [class]="'rounded-lg px-2.5 py-1.5 text-xs font-medium ' + (action.danger ? 'text-[var(--danger)] hover:bg-[var(--danger)]/10' : 'text-[var(--primary)] hover:bg-[var(--primary)]/10')"
                          (click)="actionClicked.emit({ action: action.label, row })"
                        >{{ action.label }}</button>
                      }
                    }
                  </td>
                }
              </tr>
            }
          }
        </tbody>
      </table>
    </div>

    @if (pageSize() && sortedRows().length > pageSize()) {
      <div class="mt-3 flex items-center justify-between text-xs text-[var(--muted)]">
        <span>Showing {{ page() * pageSize() + 1 }}\u2013{{ min((page() + 1) * pageSize(), sortedRows().length) }} of {{ sortedRows().length }}</span>
        <span class="flex items-center gap-2">
          <button type="button" class="rounded-lg border border-[var(--border)] px-3 py-1.5 disabled:opacity-40" [disabled]="page() === 0" (click)="page.set(page() - 1)">Previous</button>
          <button type="button" class="rounded-lg border border-[var(--border)] px-3 py-1.5 disabled:opacity-40" [disabled]="(page() + 1) * pageSize() >= sortedRows().length" (click)="page.set(page() + 1)">Next</button>
        </span>
      </div>
    }
  \`,
})
export class DataTableComponent {
  readonly columns = input<DataTableColumn[]>([]);
  readonly data = input<Record<string, unknown>[]>([]);
  readonly actions = input<DataTableAction[]>([]);
  readonly actionsHeader = input('Actions');
  readonly caption = input('');
  readonly loading = input(false);
  readonly empty = input('No records yet.');
  readonly sortable = input(false);
  readonly pageSize = input(0);
  readonly dense = input(false);

  readonly actionClicked = output<{ action: string; row: Record<string, unknown> }>();

  readonly sort = signal<{ key: string; direction: 'asc' | 'desc' } | null>(null);
  readonly page = signal(0);

  readonly skeletonRows = computed(() => Array.from({ length: 4 }));

  readonly cellPadding = computed(() => (this.dense() ? 'px-4 py-2' : 'px-4 py-3.5'));

  readonly sortedRows = computed(() => {
    const current = this.sort();
    if (!current) return this.data();
    return [...this.data()].sort((a, b) => {
      const left = a[current.key] as never;
      const right = b[current.key] as never;
      if (left === right) return 0;
      const result = left > right ? 1 : -1;
      return current.direction === 'asc' ? result : -result;
    });
  });

  readonly pagedRows = computed(() => {
    const size = this.pageSize();
    if (!size) return this.sortedRows();
    const start = this.page() * size;
    return this.sortedRows().slice(start, start + size);
  });

  readonly menuItems = computed<DropdownItem[]>(() =>
    this.actions().map((action, index) => ({
      label: action.label,
      danger: action.danger,
      separatorBefore: action.danger && index > 0,
    })),
  );

  toggleSort(column: DataTableColumn): void {
    const current = this.sort();
    this.page.set(0);
    if (current?.key !== column.key) {
      this.sort.set({ key: column.key, direction: 'asc' });
      return;
    }
    this.sort.set({ key: column.key, direction: current.direction === 'asc' ? 'desc' : 'asc' });
  }

  ariaSort(column: DataTableColumn): string | null {
    if (this.sort()?.key !== column.key) return null;
    return this.sort()?.direction === 'asc' ? 'ascending' : 'descending';
  }

  headClasses(column: DataTableColumn): string {
    return [
      'whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]',
      column.align === 'right' ? 'text-right' : column.align === 'center' ? 'text-center' : 'text-left',
      column.hideBelow === 'sm' ? 'hidden sm:table-cell' : column.hideBelow === 'md' ? 'hidden md:table-cell' : '',
    ].join(' ');
  }

  cellClasses(column: DataTableColumn): string {
    return [
      this.cellPadding(),
      'text-[var(--muted-foreground)]',
      column.align === 'right' ? 'text-right' : column.align === 'center' ? 'text-center' : 'text-left',
      column.type === 'number' || column.type === 'currency' ? 'tabular-nums' : '',
      column.type === 'text' ? 'text-[var(--foreground)]' : '',
    ].join(' ');
  }

  badgeClass(column: DataTableColumn, value: unknown): string {
    const tone = column.badgeTones?.[String(value)] ?? 'default';
    return TONES[tone] ?? TONES.default;
  }

  asCurrency(value: unknown): string {
    const numeric = Number(value);
    return Number.isNaN(numeric) ? '\u2014' : \`\u20B9\${formatIndian(numeric, 2)}\`;
  }

  asNumber(value: unknown): string {
    const numeric = Number(value);
    return Number.isNaN(numeric) ? '\u2014' : formatIndian(numeric, 0);
  }

  asDate(value: unknown): string {
    const date = new Date(String(value));
    return Number.isNaN(date.getTime())
      ? '\u2014'
      : date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  min(a: number, b: number): number {
    return Math.min(a, b);
  }
}
`,tsxFile:"components/ui/data-table.tsx",jsxFile:"lib/generated/js/data-table.jsx",angularFile:"registry/angular/data-table.component.ts"},dialog:{tsx:`'use client';

import * as React from 'react';

export interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

type DialogContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  titleId: string;
};

const DialogContext = React.createContext<DialogContextValue | null>(null);

export function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  children,
}: DialogProps) {
  const [internal, setInternal] = React.useState(defaultOpen);
  const titleId = React.useId();
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internal;

  // Stable identity: consumers put setOpen in effect dependencies, and a new
  // function on every render would re-run their effects (and steal focus).
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setInternal(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const contextValue = React.useMemo(
    () => ({ open: isOpen, setOpen, titleId }),
    [isOpen, setOpen, titleId],
  );

  React.useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  return (
    <DialogContext.Provider value={contextValue}>
      {children}
    </DialogContext.Provider>
  );
}

export function DialogTrigger({
  className = '',
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const context = React.useContext(DialogContext);
  return (
    <button
      type="button"
      onClick={() => context?.setOpen(true)}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}

export interface DialogContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Clicking the backdrop closes the dialog (default true). */
  dismissOnBackdrop?: boolean;
}

export function DialogContent({
  dismissOnBackdrop = true,
  className = '',
  children,
  ...props
}: DialogContentProps) {
  const context = React.useContext(DialogContext);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const open = context?.open ?? false;
  const setOpen = context?.setOpen;

  // Escape closes, and Tab cycles inside the panel so focus cannot leave it.
  React.useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen?.(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null || element === panel);

      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && (activeElement === first || activeElement === panel)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, setOpen]);

  // Focus moves into the panel once, on open, and returns to the trigger on
  // close. It must not run on every render, or typing in a dialog field would
  // pull focus back to the panel after a single keystroke.
  React.useEffect(() => {
    if (!open) return;

    const previous = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();

    return () => {
      if (previous && typeof previous.focus === 'function') previous.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        aria-hidden="true"
        onClick={() => dismissOnBackdrop && context?.setOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={context?.titleId}
        tabIndex={-1}
        className={[
          'relative z-10 w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-lg focus:outline-none',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        <button
          type="button"
          onClick={() => context?.setOpen(false)}
          aria-label="Close dialog"
          className="absolute right-4 top-4 rounded-full p-1.5 text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            className="size-4"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
        {children}
      </div>
    </div>
  );
}

export function DialogHeader({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={['mb-4 space-y-1.5 pr-8', className].join(' ')} {...props} />;
}

export function DialogTitle({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  const context = React.useContext(DialogContext);
  return (
    <h2
      id={context?.titleId}
      className={['text-xl font-bold tracking-tight', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function DialogDescription({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={['text-sm leading-relaxed text-[var(--muted)]', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function DialogFooter({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={['mt-6 flex flex-wrap justify-end gap-3', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function DialogClose({
  className = '',
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const context = React.useContext(DialogContext);
  return (
    <button
      type="button"
      onClick={() => context?.setOpen(false)}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}

export default Dialog;
`,jsx:`/**
 * dialog \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
const DialogContext = React.createContext(null);
function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  children
}) {
  const [internal, setInternal] = React.useState(defaultOpen);
  const titleId = React.useId();
  const isControlled = open !== void 0;
  const isOpen = isControlled ? open : internal;
  const setOpen = React.useCallback(
    (next) => {
      if (!isControlled) setInternal(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );
  const contextValue = React.useMemo(
    () => ({ open: isOpen, setOpen, titleId }),
    [isOpen, setOpen, titleId]
  );
  React.useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);
  return <DialogContext.Provider value={contextValue}>
      {children}
    </DialogContext.Provider>;
}
function DialogTrigger({
  className = "",
  children,
  ...props
}) {
  const context = React.useContext(DialogContext);
  return <button
    type="button"
    onClick={() => context?.setOpen(true)}
    className={className}
    {...props}
  >
      {children}
    </button>;
}
function DialogContent({
  dismissOnBackdrop = true,
  className = "",
  children,
  ...props
}) {
  const context = React.useContext(DialogContext);
  const panelRef = React.useRef(null);
  const open = context?.open ?? false;
  const setOpen = context?.setOpen;
  React.useEffect(() => {
    if (!open) return;
    function onKeyDown(event) {
      if (event.key === "Escape") {
        setOpen?.(false);
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null || element === panel);
      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;
      if (event.shiftKey && (activeElement === first || activeElement === panel)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);
  React.useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    panelRef.current?.focus();
    return () => {
      if (previous && typeof previous.focus === "function") previous.focus();
    };
  }, [open]);
  if (!open) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
    aria-hidden="true"
    onClick={() => dismissOnBackdrop && context?.setOpen(false)}
    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
  />
      <div
    ref={panelRef}
    role="dialog"
    aria-modal="true"
    aria-labelledby={context?.titleId}
    tabIndex={-1}
    className={[
      "relative z-10 w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-lg focus:outline-none",
      className
    ].filter(Boolean).join(" ")}
    {...props}
  >
        <button
    type="button"
    onClick={() => context?.setOpen(false)}
    aria-label="Close dialog"
    className="absolute right-4 top-4 rounded-full p-1.5 text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50"
  >
          <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    className="size-4"
  >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
        {children}
      </div>
    </div>;
}
function DialogHeader({
  className = "",
  ...props
}) {
  return <div className={["mb-4 space-y-1.5 pr-8", className].join(" ")} {...props} />;
}
function DialogTitle({
  className = "",
  ...props
}) {
  const context = React.useContext(DialogContext);
  return <h2
    id={context?.titleId}
    className={["text-xl font-bold tracking-tight", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
function DialogDescription({
  className = "",
  ...props
}) {
  return <p
    className={["text-sm leading-relaxed text-[var(--muted)]", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
function DialogFooter({
  className = "",
  ...props
}) {
  return <div
    className={["mt-6 flex flex-wrap justify-end gap-3", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
function DialogClose({
  className = "",
  children,
  ...props
}) {
  const context = React.useContext(DialogContext);
  return <button
    type="button"
    onClick={() => context?.setOpen(false)}
    className={className}
    {...props}
  >
      {children}
    </button>;
}
var stdin_default = Dialog;
export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  stdin_default as default
};
`,angular:`import { Component, HostListener, input, model } from '@angular/core';

@Component({
  selector: 'uif-dialog',
  standalone: true,
  template: \`
    @if (open()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          aria-hidden="true"
          (click)="close()"
        ></div>

        <div
          role="dialog"
          aria-modal="true"
          [attr.aria-labelledby]="title() ? 'uif-dialog-title' : null"
          class="relative z-10 w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-lg"
        >
          <button
            type="button"
            aria-label="Close dialog"
            class="absolute right-4 top-4 rounded-full p-1.5 text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
            (click)="close()"
          >
            <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          @if (title()) {
            <h2 id="uif-dialog-title" class="mb-1.5 pr-8 text-xl font-bold tracking-tight">{{ title() }}</h2>
          }
          @if (description()) {
            <p class="mb-4 text-sm leading-relaxed text-[var(--muted)]">{{ description() }}</p>
          }

          <ng-content />

          <div class="mt-6 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              class="inline-flex items-center justify-center rounded-full border-2 border-[var(--border)] px-6 py-3 text-base font-medium text-[var(--foreground)] transition-all hover:bg-[var(--surface-muted)]"
              (click)="close()"
            >
              Cancel
            </button>
            <button
              type="button"
              class="inline-flex items-center justify-center rounded-full bg-[var(--primary)] px-6 py-3 text-base font-medium text-[var(--primary-foreground)] shadow-md transition-all hover:bg-blue-600"
              (click)="confirmed.emit(); close()"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    }
  \`,
})
export class DialogComponent {
  /** Two-way bindable: [(open)]="isOpen". */
  readonly open = model(false);
  readonly title = input('');
  readonly description = input('');
  readonly confirmed = input<unknown>();

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.close();
  }

  close(): void {
    this.open.set(false);
  }
}
`,tsxFile:"components/ui/dialog.tsx",jsxFile:"lib/generated/js/dialog.jsx",angularFile:"registry/angular/dialog.component.ts"},"dropdown-menu":{tsx:`'use client';

import * as React from 'react';

export type DropdownItem = {
  label: string;
  onClick?: () => void;
  href?: string;
  icon?: React.ReactNode;
  /** Red text, for delete and other irreversible actions. */
  danger?: boolean;
  disabled?: boolean;
  /** Renders a divider above this item. */
  separatorBefore?: boolean;
  /** Shortcut hint on the right, e.g. "\u2318K". */
  shortcut?: string;
};

export type DropdownSection = {
  heading?: string;
  items: DropdownItem[];
};

export interface DropdownMenuProps {
  /** The element that opens the menu. Receives the click handler and ARIA. */
  trigger: React.ReactElement<{
    onClick?: React.MouseEventHandler;
    'aria-haspopup'?: string;
    'aria-expanded'?: boolean;
  }>;
  /** A flat list, or grouped sections with headings. */
  items?: DropdownItem[];
  sections?: DropdownSection[];
  align?: 'start' | 'end';
  /** Menu width, e.g. "w-56". */
  width?: string;
  className?: string;
}

/**
 * Action menu with keyboard support: Escape closes, arrow keys move between
 * items, and a click outside closes it. Items can be links, plain actions or
 * destructive actions.
 */
export function DropdownMenu({
  trigger,
  items = [],
  sections,
  align = 'end',
  width = 'w-52',
  className = '',
}: DropdownMenuProps) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);

  const groups: DropdownSection[] = sections ?? [{ items }];

  React.useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        // Give focus back to the trigger instead of dropping it on <body>.
        rootRef.current?.querySelector<HTMLElement>('[aria-haspopup="menu"]')?.focus();
        return;
      }
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      const focusable = Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])') ?? [],
      );
      if (focusable.length === 0) return;

      // Focus can still be on the trigger (a mouse click opens the menu), where
      // indexOf returns -1: ArrowDown then starts at the top and ArrowUp at the
      // bottom. Treating -1 as 0 made ArrowUp skip the last item.
      const index = focusable.indexOf(document.activeElement as HTMLElement);
      const next =
        event.key === 'ArrowDown'
          ? focusable[index < 0 ? 0 : (index + 1) % focusable.length]
          : focusable[index < 0 ? focusable.length - 1 : (index - 1 + focusable.length) % focusable.length];
      next.focus();
    }

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const first = menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]');
    first?.focus();
  }, [open]);

  const triggerNode = React.cloneElement(trigger, {
    onClick: (event: React.MouseEvent) => {
      trigger.props.onClick?.(event);
      setOpen((state) => !state);
    },
    'aria-haspopup': 'menu',
    'aria-expanded': open,
  });

  const itemClass = (item: DropdownItem) =>
    [
      'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors',
      item.disabled
        ? 'cursor-not-allowed text-[var(--muted)]/50'
        : item.danger
          ? 'text-[var(--danger)] hover:bg-[var(--danger)]/10'
          : 'text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
    ].join(' ');

  return (
    <div ref={rootRef} className={['relative inline-flex', className].filter(Boolean).join(' ')}>
      {triggerNode}

      {open ? (
        <div
          ref={menuRef}
          role="menu"
          className={[
            'absolute top-full z-40 mt-2 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg',
            width,
            align === 'end' ? 'right-0' : 'left-0',
          ].join(' ')}
        >
          {groups.map((group, groupIndex) => (
            <div key={group.heading ?? groupIndex}>
              {group.heading ? (
                <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {group.heading}
                </p>
              ) : null}

              {group.items.map((item, index) => {
                const content = (
                  <>
                    {item.icon ? <span className="flex shrink-0">{item.icon}</span> : null}
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.shortcut ? (
                      <span className="font-mono text-[11px] text-[var(--muted)]">{item.shortcut}</span>
                    ) : null}
                  </>
                );

                const key = \`\${group.heading ?? groupIndex}-\${item.label}-\${index}\`;

                return (
                  <React.Fragment key={key}>
                    {item.separatorBefore ? (
                      <div className="my-1 h-px bg-[var(--border)]" role="separator" />
                    ) : null}

                    {item.href && !item.disabled ? (
                      <a
                        role="menuitem"
                        href={item.href}
                        className={itemClass(item)}
                        onClick={() => setOpen(false)}
                      >
                        {content}
                      </a>
                    ) : (
                      <button
                        type="button"
                        role="menuitem"
                        disabled={item.disabled}
                        aria-disabled={item.disabled || undefined}
                        className={itemClass(item)}
                        onClick={() => {
                          if (item.disabled) return;
                          item.onClick?.();
                          setOpen(false);
                        }}
                      >
                        {content}
                      </button>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default DropdownMenu;
`,jsx:`/**
 * dropdown-menu \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
function DropdownMenu({
  trigger,
  items = [],
  sections,
  align = "end",
  width = "w-52",
  className = ""
}) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef(null);
  const menuRef = React.useRef(null);
  const groups = sections ?? [{ items }];
  React.useEffect(() => {
    if (!open) return;
    function onPointerDown(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        rootRef.current?.querySelector('[aria-haspopup="menu"]')?.focus();
        return;
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      const focusable = Array.from(
        menuRef.current?.querySelectorAll('[role="menuitem"]:not([aria-disabled="true"])') ?? []
      );
      if (focusable.length === 0) return;
      const index = focusable.indexOf(document.activeElement);
      const next = event.key === "ArrowDown" ? focusable[index < 0 ? 0 : (index + 1) % focusable.length] : focusable[index < 0 ? focusable.length - 1 : (index - 1 + focusable.length) % focusable.length];
      next.focus();
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);
  React.useEffect(() => {
    if (!open) return;
    const first = menuRef.current?.querySelector('[role="menuitem"]');
    first?.focus();
  }, [open]);
  const triggerNode = React.cloneElement(trigger, {
    onClick: (event) => {
      trigger.props.onClick?.(event);
      setOpen((state) => !state);
    },
    "aria-haspopup": "menu",
    "aria-expanded": open
  });
  const itemClass = (item) => [
    "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors",
    item.disabled ? "cursor-not-allowed text-[var(--muted)]/50" : item.danger ? "text-[var(--danger)] hover:bg-[var(--danger)]/10" : "text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
  ].join(" ");
  return <div ref={rootRef} className={["relative inline-flex", className].filter(Boolean).join(" ")}>
      {triggerNode}

      {open ? <div
    ref={menuRef}
    role="menu"
    className={[
      "absolute top-full z-40 mt-2 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg",
      width,
      align === "end" ? "right-0" : "left-0"
    ].join(" ")}
  >
          {groups.map((group, groupIndex) => <div key={group.heading ?? groupIndex}>
              {group.heading ? <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {group.heading}
                </p> : null}

              {group.items.map((item, index) => {
    const content = <>
                    {item.icon ? <span className="flex shrink-0">{item.icon}</span> : null}
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.shortcut ? <span className="font-mono text-[11px] text-[var(--muted)]">{item.shortcut}</span> : null}
                  </>;
    const key = \`\${group.heading ?? groupIndex}-\${item.label}-\${index}\`;
    return <React.Fragment key={key}>
                    {item.separatorBefore ? <div className="my-1 h-px bg-[var(--border)]" role="separator" /> : null}

                    {item.href && !item.disabled ? <a
      role="menuitem"
      href={item.href}
      className={itemClass(item)}
      onClick={() => setOpen(false)}
    >
                        {content}
                      </a> : <button
      type="button"
      role="menuitem"
      disabled={item.disabled}
      aria-disabled={item.disabled || void 0}
      className={itemClass(item)}
      onClick={() => {
        if (item.disabled) return;
        item.onClick?.();
        setOpen(false);
      }}
    >
                        {content}
                      </button>}
                  </React.Fragment>;
  })}
            </div>)}
        </div> : null}
    </div>;
}
var stdin_default = DropdownMenu;
export {
  DropdownMenu,
  stdin_default as default
};
`,angular:`import { Component, ElementRef, HostListener, computed, input, signal, viewChild } from '@angular/core';

export interface DropdownItem {
  label: string;
  href?: string;
  danger?: boolean;
  disabled?: boolean;
  separatorBefore?: boolean;
}

@Component({
  selector: 'uif-dropdown-menu',
  standalone: true,
  template: \`
    <div class="relative inline-flex">
      <button
        type="button"
        aria-haspopup="menu"
        [attr.aria-expanded]="open()"
        class="inline-flex size-8 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
        (click)="toggle()"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" class="size-4" aria-hidden="true">
          <circle cx="12" cy="5" r="1.7" />
          <circle cx="12" cy="12" r="1.7" />
          <circle cx="12" cy="19" r="1.7" />
        </svg>
      </button>

      @if (open()) {
        <div
          #menu
          role="menu"
          [class]="'absolute top-full z-40 mt-2 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg ' + width() + (align() === 'end' ? ' right-0' : ' left-0')"
        >
          @for (item of items(); track item.label) {
            @if (item.separatorBefore) {
              <div class="my-1 h-px bg-[var(--border)]" role="separator"></div>
            }
            @if (item.href && !item.disabled) {
              <a
                role="menuitem"
                [href]="item.href"
                [class]="itemClasses(item)"
                (click)="open.set(false)"
              >{{ item.label }}</a>
            } @else {
              <button
                type="button"
                role="menuitem"
                [disabled]="!!item.disabled"
                [class]="itemClasses(item)"
                (click)="choose(item)"
              >{{ item.label }}</button>
            }
          }
        </div>
      }
    </div>
  \`,
})
export class DropdownMenuComponent {
  readonly items = input<DropdownItem[]>([]);
  readonly align = input<'start' | 'end'>('end');
  readonly width = input('w-44');
  readonly open = signal(false);

  readonly menu = viewChild<ElementRef<HTMLDivElement>>('menu');

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('uif-dropdown-menu')) this.open.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.open.set(false);
  }

  toggle(): void {
    this.open.set(!this.open());
    if (this.open()) {
      setTimeout(() => this.menu()?.nativeElement.querySelector<HTMLElement>('[role="menuitem"]')?.focus());
    }
  }

  choose(item: DropdownItem): void {
    if (item.disabled) return;
    this.open.set(false);
  }

  itemClasses(item: DropdownItem): string {
    return [
      'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors',
      item.disabled
        ? 'cursor-not-allowed text-[var(--muted)]/50'
        : item.danger
          ? 'text-[var(--danger)] hover:bg-[var(--danger)]/10'
          : 'text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
    ].join(' ');
  }
}
`,tsxFile:"components/ui/dropdown-menu.tsx",jsxFile:"lib/generated/js/dropdown-menu.jsx",angularFile:"registry/angular/dropdown-menu.component.ts"},"feature-grid":{tsx:`import * as React from 'react';

import { cx, vars } from '@/lib/ui/props';

export type FeatureGridColumns = 2 | 3 | 4;
export type FeatureGridVariant = 'default' | 'inline' | 'bordered';
export type FeatureGridGap = 'sm' | 'md' | 'lg';
export type FeatureGridAlign = 'left' | 'center';

export type FeatureBlock = {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  href?: string;
};

export type FeatureGridProps = React.HTMLAttributes<HTMLElement> & {
  /** Section title. */
  heading?: string;
  /** Line under the heading. */
  subheading?: string;
  /** The blocks. */
  features?: FeatureBlock[];
  /** Columns on desktop. */
  columns?: FeatureGridColumns;
  /** Block layout. */
  variant?: FeatureGridVariant;
  /** Space between blocks. */
  gap?: FeatureGridGap;
  /** Text alignment inside a block. */
  align?: FeatureGridAlign;
};

/* Written out, never built from a template string \u2014 Tailwind has to see the class. */
const colsMap: Record<FeatureGridColumns, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
};

const gapMap: Record<FeatureGridGap, string> = { sm: '1rem', md: '1.5rem', lg: '2rem' };

export function FeatureGrid({
  heading,
  subheading,
  features = [],
  columns = 3,
  variant = 'default',
  gap = 'md',
  align = 'left',
  className = '',
  style,
  ...props
}: FeatureGridProps) {
  const centered = align === 'center';

  return (
    <section
      className={cx('w-full', className)}
      style={vars({
        '--fg-gap': gapMap[gap],
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {heading ? (
        <div className={cx('mb-8 max-w-2xl space-y-2', centered && 'mx-auto text-center')}>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
            {heading}
          </h2>
          {subheading ? (
            <p className="text-sm text-[var(--muted)] sm:text-base">{subheading}</p>
          ) : null}
        </div>
      ) : null}

      {features.length ? (
        <ul className={cx('grid grid-cols-1', colsMap[columns], 'gap-[var(--fg-gap)]')}>
          {features.map((f, i) => {
            const inner = (
              <>
                {f.icon ? (
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-[var(--radius-md)] bg-[var(--primary)]/10 text-[var(--primary)] [&_svg]:size-5"
                  >
                    {f.icon}
                  </span>
                ) : null}
                <div className="min-w-0 space-y-1">
                  <h3 className="text-sm font-semibold text-[var(--foreground)]">{f.title}</h3>
                  {f.description ? (
                    <p className="line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
                      {f.description}
                    </p>
                  ) : null}
                </div>
              </>
            );

            const shell = cx(
              'flex min-w-0 gap-3',
              variant === 'inline' ? 'flex-row' : 'flex-col',
              centered ? 'items-center text-center' : variant === 'inline' ? 'items-start' : '',
              variant === 'bordered' &&
                'rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5',
              f.href && 'transition-colors hover:border-[var(--primary)]/40',
            );

            return (
              <li key={\`\${f.title}-\${i}\`} className="min-w-0">
                {f.href ? (
                  <a
                    href={f.href}
                    className={cx(
                      shell,
                      'block rounded-[var(--radius-md)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
                    )}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={shell}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] bg-[var(--surface-muted)] px-4 py-10 text-center text-sm text-[var(--muted)]">
          No features yet \u2014 pass a features array to fill this grid.
        </p>
      )}
    </section>
  );
}

export default FeatureGrid;
`,jsx:`/**
 * feature-grid \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, vars } from "@/lib/ui/props";
const colsMap = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4"
};
const gapMap = { sm: "1rem", md: "1.5rem", lg: "2rem" };
function FeatureGrid({
  heading,
  subheading,
  features = [],
  columns = 3,
  variant = "default",
  gap = "md",
  align = "left",
  className = "",
  style,
  ...props
}) {
  const centered = align === "center";
  return <section
    className={cx("w-full", className)}
    style={vars({
      "--fg-gap": gapMap[gap],
      ...style
    })}
    {...props}
  >
      {heading ? <div className={cx("mb-8 max-w-2xl space-y-2", centered && "mx-auto text-center")}>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
            {heading}
          </h2>
          {subheading ? <p className="text-sm text-[var(--muted)] sm:text-base">{subheading}</p> : null}
        </div> : null}

      {features.length ? <ul className={cx("grid grid-cols-1", colsMap[columns], "gap-[var(--fg-gap)]")}>
          {features.map((f, i) => {
    const inner = <>
                {f.icon ? <span
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center rounded-[var(--radius-md)] bg-[var(--primary)]/10 text-[var(--primary)] [&_svg]:size-5"
    >
                    {f.icon}
                  </span> : null}
                <div className="min-w-0 space-y-1">
                  <h3 className="text-sm font-semibold text-[var(--foreground)]">{f.title}</h3>
                  {f.description ? <p className="line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
                      {f.description}
                    </p> : null}
                </div>
              </>;
    const shell = cx(
      "flex min-w-0 gap-3",
      variant === "inline" ? "flex-row" : "flex-col",
      centered ? "items-center text-center" : variant === "inline" ? "items-start" : "",
      variant === "bordered" && "rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5",
      f.href && "transition-colors hover:border-[var(--primary)]/40"
    );
    return <li key={\`\${f.title}-\${i}\`} className="min-w-0">
                {f.href ? <a
      href={f.href}
      className={cx(
        shell,
        "block rounded-[var(--radius-md)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
      )}
    >
                    {inner}
                  </a> : <div className={shell}>{inner}</div>}
              </li>;
  })}
        </ul> : <p className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] bg-[var(--surface-muted)] px-4 py-10 text-center text-sm text-[var(--muted)]">
          No features yet \u2014 pass a features array to fill this grid.
        </p>}
    </section>;
}
var stdin_default = FeatureGrid;
export {
  FeatureGrid,
  stdin_default as default
};
`,angular:`import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';

export type FeatureBlock = {
  icon?: string;
  title: string;
  description?: string;
  href?: string;
};

type Columns = 2 | 3 | 4;
type Variant = 'default' | 'inline' | 'bordered';
type Gap = 'sm' | 'md' | 'lg';
type Align = 'left' | 'center';

const COLS: Record<Columns, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
};

const GAP: Record<Gap, string> = { sm: '1rem', md: '1.5rem', lg: '2rem' };

@Component({
  selector: 'uif-feature-grid',
  standalone: true,
  imports: [NgTemplateOutlet],
  template: \`
    <section [class]="classes()" [style.--fg-gap]="gapValue()">
      @if (heading()) {
        <div [class]="headClass()">
          <h2 class="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
            {{ heading() }}
          </h2>
          @if (subheading()) {
            <p class="text-sm text-[var(--muted)] sm:text-base">{{ subheading() }}</p>
          }
        </div>
      }

      @if (features().length) {
        <ul [class]="listClass()">
          @for (f of features(); track $index) {
            <li class="min-w-0">
              @if (f.href) {
                <a [href]="f.href" [class]="shellClass(f)">
                  <ng-container *ngTemplateOutlet="body; context: { $implicit: f }" />
                </a>
              } @else {
                <div [class]="shellClass(f)">
                  <ng-container *ngTemplateOutlet="body; context: { $implicit: f }" />
                </div>
              }
            </li>
          }
        </ul>
      } @else {
        <p
          class="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] bg-[var(--surface-muted)] px-4 py-10 text-center text-sm text-[var(--muted)]"
        >
          No features yet \u2014 pass a features array to fill this grid.
        </p>
      }

      <ng-template #body let-f>
        @if (f.icon) {
          <span
            aria-hidden="true"
            class="grid size-10 shrink-0 place-items-center rounded-[var(--radius-md)] bg-[var(--primary)]/10 text-[var(--primary)]"
          >
            {{ f.icon }}
          </span>
        }
        <div class="min-w-0 space-y-1">
          <h3 class="text-sm font-semibold text-[var(--foreground)]">{{ f.title }}</h3>
          @if (f.description) {
            <p class="line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
              {{ f.description }}
            </p>
          }
        </div>
      </ng-template>
    </section>
  \`,
})
export class FeatureGridComponent {
  readonly heading = input('');
  readonly subheading = input('');
  readonly features = input<FeatureBlock[]>([]);
  readonly columns = input<Columns>(3);
  readonly variant = input<Variant>('default');
  readonly gap = input<Gap>('md');
  readonly align = input<Align>('left');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly centered = computed(() => this.align() === 'center');
  readonly gapValue = computed(() => GAP[this.gap()]);
  readonly classes = computed(() => ['w-full', this.extraClass()].filter(Boolean).join(' '));
  readonly headClass = computed(() =>
    ['mb-8 max-w-2xl space-y-2', this.centered() ? 'mx-auto text-center' : '']
      .filter(Boolean)
      .join(' '),
  );
  readonly listClass = computed(() =>
    ['grid grid-cols-1', COLS[this.columns()], 'gap-[var(--fg-gap)]'].join(' '),
  );

  shellClass(f: FeatureBlock): string {
    return [
      'flex min-w-0 gap-3',
      this.variant() === 'inline' ? 'flex-row' : 'flex-col',
      this.centered()
        ? 'items-center text-center'
        : this.variant() === 'inline'
          ? 'items-start'
          : '',
      this.variant() === 'bordered'
        ? 'rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5'
        : '',
      f.href
        ? 'block rounded-[var(--radius-md)] transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]'
        : '',
    ]
      .filter(Boolean)
      .join(' ');
  }
}
`,tsxFile:"components/ui/feature-grid.tsx",jsxFile:"lib/generated/js/feature-grid.jsx",angularFile:"registry/angular/feature-grid.component.ts"},hero:{tsx:`import * as React from 'react';

import { cx, vars } from '@/lib/ui/props';

export type HeroAlign = 'left' | 'center';
export type HeroMediaPosition = 'right' | 'bottom' | 'none';
export type HeroTone = 'background' | 'surface' | 'gradient';
export type HeroSize = 'sm' | 'md' | 'lg';

export type HeroProps = React.HTMLAttributes<HTMLElement> & {
  /** Small label above the headline. */
  eyebrow?: string;
  /** The headline. Rendered as the page's only h1. */
  title: string;
  /** Subline under the headline, two lines maximum. */
  description?: string;
  /** Main call to action, usually a Button. */
  primaryAction?: React.ReactNode;
  /** Quiet second action. */
  secondaryAction?: React.ReactNode;
  /** Screenshot, video or illustration. */
  media?: React.ReactNode;
  /** Logos, avatars or a rating line. */
  proof?: React.ReactNode;
  /** Text alignment. */
  align?: HeroAlign;
  /** Where the media sits. 'none' hides the slot even when media is passed. */
  mediaPosition?: HeroMediaPosition;
  /** Background treatment. */
  tone?: HeroTone;
  /** Vertical padding and headline scale. */
  size?: HeroSize;
};

const sizeMap: Record<HeroSize, { pad: string; title: string; gap: string }> = {
  sm: { pad: 'clamp(2.5rem, 6vw, 3.5rem)', title: 'clamp(1.75rem, 3.5vw, 2.25rem)', gap: '1.25rem' },
  md: { pad: 'clamp(3.5rem, 8vw, 5rem)', title: 'clamp(2.25rem, 5vw, 3rem)', gap: '1.25rem' },
  lg: { pad: 'clamp(5rem, 11vw, 8rem)', title: 'clamp(2.75rem, 7vw, 4rem)', gap: '1.5rem' },
};

/* Static class strings, one per tone \u2014 never assembled from a prop value. */
const toneClass: Record<HeroTone, string> = {
  background: 'bg-[var(--background)]',
  surface: 'bg-[var(--surface)]',
  gradient:
    'bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent)]',
};

export function Hero({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  media,
  proof,
  align = 'left',
  mediaPosition = 'right',
  tone = 'background',
  size = 'md',
  className = '',
  style,
  ...props
}: HeroProps) {
  const s = sizeMap[size];
  const centered = align === 'center';
  const showMedia = Boolean(media) && mediaPosition !== 'none';
  const split = showMedia && mediaPosition === 'right';

  return (
    <section
      className={cx('relative w-full overflow-hidden py-[var(--hero-pad)]', toneClass[tone], className)}
      style={vars({
        '--hero-pad': s.pad,
        '--hero-title': s.title,
        '--hero-gap': s.gap,
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      <div
        className={cx(
          'mx-auto grid w-full max-w-6xl items-center gap-10 px-6',
          split ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1',
          centered && 'text-center',
        )}
      >
        <div className={cx('min-w-0 space-y-[var(--hero-gap)]', centered && 'mx-auto max-w-2xl')}>
          {eyebrow ? (
            <p className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)]">
              {eyebrow}
            </p>
          ) : null}

          <h1 className="text-[length:var(--hero-title)] font-bold leading-[1.05] tracking-tight text-balance text-[var(--foreground)]">
            {title}
          </h1>

          {description ? (
            <p
              className={cx(
                'max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg',
                centered && 'mx-auto',
              )}
            >
              {description}
            </p>
          ) : null}

          {primaryAction || secondaryAction ? (
            <div
              className={cx(
                'flex flex-wrap items-center gap-3 pt-1',
                centered && 'justify-center',
              )}
            >
              {primaryAction}
              {secondaryAction}
            </div>
          ) : null}

          {proof ? <div className="pt-4">{proof}</div> : null}
        </div>

        {showMedia ? (
          <div className={cx('relative min-w-0', !split && 'mt-2')}>{media}</div>
        ) : null}
      </div>
    </section>
  );
}

export default Hero;
`,jsx:`/**
 * hero \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, vars } from "@/lib/ui/props";
const sizeMap = {
  sm: { pad: "clamp(2.5rem, 6vw, 3.5rem)", title: "clamp(1.75rem, 3.5vw, 2.25rem)", gap: "1.25rem" },
  md: { pad: "clamp(3.5rem, 8vw, 5rem)", title: "clamp(2.25rem, 5vw, 3rem)", gap: "1.25rem" },
  lg: { pad: "clamp(5rem, 11vw, 8rem)", title: "clamp(2.75rem, 7vw, 4rem)", gap: "1.5rem" }
};
const toneClass = {
  background: "bg-[var(--background)]",
  surface: "bg-[var(--surface)]",
  gradient: "bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent)]"
};
function Hero({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  media,
  proof,
  align = "left",
  mediaPosition = "right",
  tone = "background",
  size = "md",
  className = "",
  style,
  ...props
}) {
  const s = sizeMap[size];
  const centered = align === "center";
  const showMedia = Boolean(media) && mediaPosition !== "none";
  const split = showMedia && mediaPosition === "right";
  return <section
    className={cx("relative w-full overflow-hidden py-[var(--hero-pad)]", toneClass[tone], className)}
    style={vars({
      "--hero-pad": s.pad,
      "--hero-title": s.title,
      "--hero-gap": s.gap,
      ...style
    })}
    {...props}
  >
      <div
    className={cx(
      "mx-auto grid w-full max-w-6xl items-center gap-10 px-6",
      split ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1",
      centered && "text-center"
    )}
  >
        <div className={cx("min-w-0 space-y-[var(--hero-gap)]", centered && "mx-auto max-w-2xl")}>
          {eyebrow ? <p className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)]">
              {eyebrow}
            </p> : null}

          <h1 className="text-[length:var(--hero-title)] font-bold leading-[1.05] tracking-tight text-balance text-[var(--foreground)]">
            {title}
          </h1>

          {description ? <p
    className={cx(
      "max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg",
      centered && "mx-auto"
    )}
  >
              {description}
            </p> : null}

          {primaryAction || secondaryAction ? <div
    className={cx(
      "flex flex-wrap items-center gap-3 pt-1",
      centered && "justify-center"
    )}
  >
              {primaryAction}
              {secondaryAction}
            </div> : null}

          {proof ? <div className="pt-4">{proof}</div> : null}
        </div>

        {showMedia ? <div className={cx("relative min-w-0", !split && "mt-2")}>{media}</div> : null}
      </div>
    </section>;
}
var stdin_default = Hero;
export {
  Hero,
  stdin_default as default
};
`,angular:`import { Component, computed, input } from '@angular/core';

type Align = 'left' | 'center';
type MediaPosition = 'right' | 'bottom' | 'none';
type Tone = 'background' | 'surface' | 'gradient';
type Size = 'sm' | 'md' | 'lg';

const SIZE: Record<Size, { pad: string; title: string; gap: string }> = {
  sm: { pad: 'clamp(2.5rem, 6vw, 3.5rem)', title: 'clamp(1.75rem, 3.5vw, 2.25rem)', gap: '1.25rem' },
  md: { pad: 'clamp(3.5rem, 8vw, 5rem)', title: 'clamp(2.25rem, 5vw, 3rem)', gap: '1.25rem' },
  lg: { pad: 'clamp(5rem, 11vw, 8rem)', title: 'clamp(2.75rem, 7vw, 4rem)', gap: '1.5rem' },
};

const TONE: Record<Tone, string> = {
  background: 'bg-[var(--background)]',
  surface: 'bg-[var(--surface)]',
  gradient:
    'bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent)]',
};

@Component({
  selector: 'uif-hero',
  standalone: true,
  template: \`
    <section
      [class]="classes()"
      [style.--hero-pad]="s().pad"
      [style.--hero-title]="s().title"
      [style.--hero-gap]="s().gap"
    >
      <div [class]="gridClass()">
        <div [class]="bodyClass()">
          @if (eyebrow()) {
            <p
              class="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)]"
            >
              {{ eyebrow() }}
            </p>
          }
          <h1
            class="text-[length:var(--hero-title)] font-bold leading-[1.05] tracking-tight text-balance text-[var(--foreground)]"
          >
            {{ title() }}
          </h1>
          @if (description()) {
            <p [class]="descClass()">{{ description() }}</p>
          }
          <div class="flex flex-wrap items-center gap-3 pt-1" [class.justify-center]="centered()">
            <ng-content select="[hero-actions]" />
          </div>
          <div class="pt-4"><ng-content select="[hero-proof]" /></div>
        </div>
        @if (showMedia()) {
          <div class="relative min-w-0"><ng-content select="[hero-media]" /></div>
        }
      </div>
    </section>
  \`,
})
export class HeroComponent {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly description = input('');
  readonly align = input<Align>('left');
  readonly mediaPosition = input<MediaPosition>('right');
  readonly tone = input<Tone>('background');
  readonly size = input<Size>('md');
  /** True when the consumer projected a [hero-media] element. */
  readonly hasMedia = input(false);
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly s = computed(() => SIZE[this.size()]);
  readonly centered = computed(() => this.align() === 'center');
  readonly showMedia = computed(() => this.hasMedia() && this.mediaPosition() !== 'none');

  readonly classes = computed(() =>
    [
      'relative w-full overflow-hidden py-[var(--hero-pad)]',
      TONE[this.tone()],
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly gridClass = computed(() =>
    [
      'mx-auto grid w-full max-w-6xl items-center gap-10 px-6',
      this.showMedia() && this.mediaPosition() === 'right' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1',
      this.centered() ? 'text-center' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly bodyClass = computed(() =>
    ['min-w-0 space-y-[var(--hero-gap)]', this.centered() ? 'mx-auto max-w-2xl' : '']
      .filter(Boolean)
      .join(' '),
  );

  readonly descClass = computed(() =>
    [
      'max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg',
      this.centered() ? 'mx-auto' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
`,tsxFile:"components/ui/hero.tsx",jsxFile:"lib/generated/js/hero.jsx",angularFile:"registry/angular/hero.component.ts"},input:{tsx:`import * as React from 'react';

import { cx, vars, radiusOf, type Radius } from '@/lib/ui/props';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Paints the field in the error state and sets aria-invalid. */
  invalid?: boolean;
  /** Control height and text size. */
  size?: InputSize;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: Radius | number;
  /** Icon or text rendered inside the field, before the text. */
  startIcon?: React.ReactNode;
  /** Icon or text rendered inside the field, after the text. */
  endIcon?: React.ReactNode;
}

const field =
  'w-full rounded-[var(--input-radius)] border bg-[var(--surface)] text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-60';

const sizes: Record<InputSize, string> = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-base',
};

export function Input({
  invalid = false,
  size = 'md',
  radius = 'md',
  startIcon,
  endIcon,
  className = '',
  style,
  ...props
}: InputProps) {
  /* The focus ring is --ring so a danger field can ring in red. */
  const tone = invalid
    ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
    : 'border-[var(--border-strong)] focus:border-[var(--ring)] focus:ring-[var(--ring)]/30';

  const input = (
    <input
      aria-invalid={invalid || undefined}
      className={cx(
        field,
        sizes[size],
        tone,
        startIcon ? 'pl-10' : '',
        endIcon ? 'pr-10' : '',
        className,
      )}
      style={vars({ '--input-radius': radiusOf(radius), ...(style as Record<string, string>) })}
      {...props}
    />
  );

  if (!startIcon && !endIcon) return input;

  return (
    <div className="relative flex items-center">
      {startIcon ? (
        <span className="pointer-events-none absolute left-3 flex text-[var(--muted)]">
          {startIcon}
        </span>
      ) : null}
      {input}
      {endIcon ? (
        <span className="absolute right-3 flex text-[var(--muted)]">
          {endIcon}
        </span>
      ) : null}
    </div>
  );
}

export default Input;
`,jsx:`/**
 * input \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, vars, radiusOf } from "@/lib/ui/props";
const field = "w-full rounded-[var(--input-radius)] border bg-[var(--surface)] text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-60";
const sizes = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-5 text-base"
};
function Input({
  invalid = false,
  size = "md",
  radius = "md",
  startIcon,
  endIcon,
  className = "",
  style,
  ...props
}) {
  const tone = invalid ? "border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30" : "border-[var(--border-strong)] focus:border-[var(--ring)] focus:ring-[var(--ring)]/30";
  const input = <input
    aria-invalid={invalid || void 0}
    className={cx(
      field,
      sizes[size],
      tone,
      startIcon ? "pl-10" : "",
      endIcon ? "pr-10" : "",
      className
    )}
    style={vars({ "--input-radius": radiusOf(radius), ...style })}
    {...props}
  />;
  if (!startIcon && !endIcon) return input;
  return <div className="relative flex items-center">
      {startIcon ? <span className="pointer-events-none absolute left-3 flex text-[var(--muted)]">
          {startIcon}
        </span> : null}
      {input}
      {endIcon ? <span className="absolute right-3 flex text-[var(--muted)]">
          {endIcon}
        </span> : null}
    </div>;
}
var stdin_default = Input;
export {
  Input,
  stdin_default as default
};
`,angular:`import { Component, computed, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'uif-input',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
  template: \`
    <div class="relative flex items-center">
      <ng-content select="[uifPrefix]" />
      <input
        [class]="classes()"
        [value]="value()"
        [disabled]="isDisabled()"
        [attr.placeholder]="placeholder()"
        [attr.type]="type()"
        [attr.aria-invalid]="invalid() || null"
        (input)="onInput($event)"
        (blur)="onTouched()"
      />
      <ng-content select="[uifSuffix]" />
    </div>
  \`,
})
export class InputComponent implements ControlValueAccessor {
  readonly placeholder = input('');
  readonly type = input<'text' | 'email' | 'password' | 'search' | 'tel' | 'url'>('text');
  readonly invalid = input(false);

  readonly value = signal('');
  readonly isDisabled = signal(false);

  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  readonly classes = computed(() =>
    [
      'w-full rounded-xl border bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60',
      this.invalid()
        ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
        : 'border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30',
    ].join(' '),
  );

  onInput(event: Event): void {
    const next = (event.target as HTMLInputElement).value;
    this.value.set(next);
    this.onChange(next);
  }

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }
}
`,tsxFile:"components/ui/input.tsx",jsxFile:"lib/generated/js/input.jsx",angularFile:"registry/angular/input.component.ts"},label:{tsx:`import * as React from 'react';

export interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement> {
  /** Appends a red asterisk for required fields. */
  required?: boolean;
  /** Muted hint shown to the right of the label. */
  hint?: string;
}

export function Label({
  required = false,
  hint,
  className = '',
  children,
  ...props
}: LabelProps) {
  return (
    <label
      className={[
        'flex items-center justify-between gap-3 text-sm font-medium text-[var(--foreground)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      <span>
        {children}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-[var(--danger)]">
            *
          </span>
        ) : null}
      </span>
      {hint ? (
        <span className="text-xs font-normal text-[var(--muted)]">{hint}</span>
      ) : null}
    </label>
  );
}

export default Label;
`,jsx:`/**
 * label \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
function Label({
  required = false,
  hint,
  className = "",
  children,
  ...props
}) {
  return <label
    className={[
      "flex items-center justify-between gap-3 text-sm font-medium text-[var(--foreground)]",
      className
    ].filter(Boolean).join(" ")}
    {...props}
  >
      <span>
        {children}
        {required ? <span aria-hidden="true" className="ml-1 text-[var(--danger)]">
            *
          </span> : null}
      </span>
      {hint ? <span className="text-xs font-normal text-[var(--muted)]">{hint}</span> : null}
    </label>;
}
var stdin_default = Label;
export {
  Label,
  stdin_default as default
};
`,angular:`import { Component, input } from '@angular/core';

@Component({
  selector: 'uif-label',
  standalone: true,
  template: \`
    <label
      [attr.for]="for() || null"
      class="flex items-center justify-between gap-3 text-sm font-medium text-[var(--foreground)]"
    >
      <span>
        <ng-content />
        @if (required()) {
          <span class="ml-1 text-[var(--danger)]" aria-hidden="true">*</span>
        }
      </span>
      @if (hint()) {
        <span class="text-xs font-normal text-[var(--muted)]">{{ hint() }}</span>
      }
    </label>
  \`,
})
export class LabelComponent {
  readonly for = input('');
  readonly required = input(false);
  readonly hint = input('');
}
`,tsxFile:"components/ui/label.tsx",jsxFile:"lib/generated/js/label.jsx",angularFile:"registry/angular/label.component.ts"},"number-input":{tsx:`'use client';

import * as React from 'react';

import { Field, fieldClasses, type FieldSize } from './field';
import { clampNumber, formatIndianNumber, formatNumber, sanitizeNumber, toNumber } from './input-utils';

export interface NumberInputProps {
  label?: string;
  hint?: string;
  error?: string;
  invalid?: boolean;

  value?: number | null;
  defaultValue?: number | null;
  /** Fires with a number (or null when the field is empty). */
  onValueChange?: (value: number | null) => void;

  min?: number;
  max?: number;
  /** Amount added or removed by the stepper buttons and arrow keys. */
  step?: number;
  /** Digits after the decimal point. 0 makes it an integer field. */
  decimals?: number;
  allowNegative?: boolean;
  /** Groups thousands while the field is not focused: 1,24,000. */
  thousandSeparator?: boolean;
  /** Indian grouping (1,24,000) instead of Western (124,000). */
  indianGrouping?: boolean;
  /** Shows \u2212 and + buttons. */
  stepper?: boolean;

  prefix?: string;
  suffix?: string;
  placeholder?: string;
  size?: FieldSize;
  disabled?: boolean;
  id?: string;
  className?: string;
  name?: string;
  required?: boolean;
  onBlur?: () => void;
}

/**
 * Numeric field that keeps the raw string while the user types (so "12." and
 * "-" are typeable) and normalises on blur: clamping to min/max, rounding to
 * \`decimals\`, and re-grouping thousands. \`decimals={0}\` gives an integer
 * field, \`decimals={2}\` a float field.
 */
export function NumberInput({
  label,
  hint,
  error,
  invalid = false,
  value,
  defaultValue = null,
  onValueChange,
  min,
  max,
  step = 1,
  decimals = 0,
  allowNegative = false,
  thousandSeparator = false,
  indianGrouping = true,
  stepper = false,
  prefix,
  suffix,
  placeholder,
  size = 'md',
  disabled = false,
  id,
  className = '',
  name,
  required,
  onBlur,
}: NumberInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  const [text, setText] = React.useState(() =>
    defaultValue === null || defaultValue === undefined ? '' : String(defaultValue),
  );
  const [focused, setFocused] = React.useState(false);
  const isControlled = value !== undefined;

  // Keep the display in step when a parent changes the value from outside.
  React.useEffect(() => {
    if (!isControlled || focused) return;
    setText(value === null || value === undefined ? '' : String(value));
  }, [value, isControlled, focused]);

  const numeric = toNumber(text, decimals);
  const hasError = Boolean(error) || invalid;

  function commit(next: string) {
    setText(next);
    onValueChange?.(toNumber(next, decimals));
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    commit(sanitizeNumber(event.target.value, decimals, allowNegative));
  }

  function handleBlur() {
    setFocused(false);
    if (text === '' || text === '-') {
      setText('');
      onValueChange?.(null);
      onBlur?.();
      return;
    }

    const parsed = toNumber(text, decimals) ?? 0;
    const clamped = clampNumber(parsed, min, max);
    const rounded = decimals > 0 ? clamped.toFixed(decimals) : String(Math.round(clamped));
    setText(rounded);
    onValueChange?.(toNumber(rounded, decimals));
    onBlur?.();
  }

  function bump(direction: 1 | -1) {
    if (disabled) return;
    const base = numeric ?? min ?? 0;
    const next = clampNumber(base + direction * step, min, max);
    const rounded = decimals > 0 ? next.toFixed(decimals) : String(Math.round(next));
    setText(rounded);
    onValueChange?.(toNumber(rounded, decimals));
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      bump(1);
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      bump(-1);
    }
  }

  const display = (() => {
    if (text === '') return '';
    if (focused || !thousandSeparator) return text;
    return indianGrouping ? formatIndianNumber(text, decimals) : formatNumber(text, decimals);
  })();

  const stepperButton =
    'flex size-7 items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] disabled:pointer-events-none disabled:opacity-40';

  return (
    <Field
      label={label}
      hint={hint}
      error={error}
      htmlFor={inputId}
      required={required}
      messageId={\`\${inputId}-message\`}
    >
      {/* The visible field may show "12,34,000"; a native form submit should
          still post the plain number, so it travels in a hidden input. */}
      {name ? (
        <input type="hidden" name={name} value={numeric === null ? '' : String(numeric)} />
      ) : null}

      <div className="relative flex items-center">
        {prefix ? (
          <span className="pointer-events-none absolute left-3 text-sm text-[var(--muted)]">
            {prefix}
          </span>
        ) : null}

        <input
          id={inputId}
          required={required}
          inputMode={decimals > 0 ? 'decimal' : 'numeric'}
          autoComplete="off"
          value={display}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={hasError || undefined}
          aria-describedby={error || (!label && hint) ? \`\${inputId}-message\` : undefined}
          className={fieldClasses(hasError, size, [
            prefix ? 'pl-8' : '',
            suffix || stepper ? 'pr-20' : '',
            'tabular-nums',
            className,
          ].join(' '))}
        />

        <div className="absolute right-2 flex items-center gap-1">
          {suffix ? <span className="text-sm text-[var(--muted)]">{suffix}</span> : null}

          {stepper ? (
            <span className="flex flex-col gap-0.5">
              <button
                type="button"
                tabIndex={-1}
                aria-label="Increase"
                className={stepperButton}
                disabled={disabled || (typeof max === 'number' && (numeric ?? 0) >= max)}
                onClick={() => bump(1)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" className="size-3.5" aria-hidden="true">
                  <path d="m6 15 6-6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                tabIndex={-1}
                aria-label="Decrease"
                className={stepperButton}
                disabled={disabled || (typeof min === 'number' && (numeric ?? 0) <= min)}
                onClick={() => bump(-1)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" className="size-3.5" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </span>
          ) : null}
        </div>
      </div>
    </Field>
  );
}

export default NumberInput;
`,jsx:`/**
 * number-input \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { Field, fieldClasses } from "./field";
import { clampNumber, formatIndianNumber, formatNumber, sanitizeNumber, toNumber } from "./input-utils";
function NumberInput({
  label,
  hint,
  error,
  invalid = false,
  value,
  defaultValue = null,
  onValueChange,
  min,
  max,
  step = 1,
  decimals = 0,
  allowNegative = false,
  thousandSeparator = false,
  indianGrouping = true,
  stepper = false,
  prefix,
  suffix,
  placeholder,
  size = "md",
  disabled = false,
  id,
  className = "",
  name,
  required,
  onBlur
}) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const [text, setText] = React.useState(
    () => defaultValue === null || defaultValue === void 0 ? "" : String(defaultValue)
  );
  const [focused, setFocused] = React.useState(false);
  const isControlled = value !== void 0;
  React.useEffect(() => {
    if (!isControlled || focused) return;
    setText(value === null || value === void 0 ? "" : String(value));
  }, [value, isControlled, focused]);
  const numeric = toNumber(text, decimals);
  const hasError = Boolean(error) || invalid;
  function commit(next) {
    setText(next);
    onValueChange?.(toNumber(next, decimals));
  }
  function handleChange(event) {
    commit(sanitizeNumber(event.target.value, decimals, allowNegative));
  }
  function handleBlur() {
    setFocused(false);
    if (text === "" || text === "-") {
      setText("");
      onValueChange?.(null);
      onBlur?.();
      return;
    }
    const parsed = toNumber(text, decimals) ?? 0;
    const clamped = clampNumber(parsed, min, max);
    const rounded = decimals > 0 ? clamped.toFixed(decimals) : String(Math.round(clamped));
    setText(rounded);
    onValueChange?.(toNumber(rounded, decimals));
    onBlur?.();
  }
  function bump(direction) {
    if (disabled) return;
    const base = numeric ?? min ?? 0;
    const next = clampNumber(base + direction * step, min, max);
    const rounded = decimals > 0 ? next.toFixed(decimals) : String(Math.round(next));
    setText(rounded);
    onValueChange?.(toNumber(rounded, decimals));
  }
  function handleKeyDown(event) {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      bump(1);
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      bump(-1);
    }
  }
  const display = (() => {
    if (text === "") return "";
    if (focused || !thousandSeparator) return text;
    return indianGrouping ? formatIndianNumber(text, decimals) : formatNumber(text, decimals);
  })();
  const stepperButton = "flex size-7 items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] disabled:pointer-events-none disabled:opacity-40";
  return <Field
    label={label}
    hint={hint}
    error={error}
    htmlFor={inputId}
    required={required}
    messageId={\`\${inputId}-message\`}
  >
      {
    /* The visible field may show "12,34,000"; a native form submit should
       still post the plain number, so it travels in a hidden input. */
  }
      {name ? <input type="hidden" name={name} value={numeric === null ? "" : String(numeric)} /> : null}

      <div className="relative flex items-center">
        {prefix ? <span className="pointer-events-none absolute left-3 text-sm text-[var(--muted)]">
            {prefix}
          </span> : null}

        <input
    id={inputId}
    required={required}
    inputMode={decimals > 0 ? "decimal" : "numeric"}
    autoComplete="off"
    value={display}
    onChange={handleChange}
    onFocus={() => setFocused(true)}
    onBlur={handleBlur}
    onKeyDown={handleKeyDown}
    disabled={disabled}
    placeholder={placeholder}
    aria-invalid={hasError || void 0}
    aria-describedby={error || !label && hint ? \`\${inputId}-message\` : void 0}
    className={fieldClasses(hasError, size, [
      prefix ? "pl-8" : "",
      suffix || stepper ? "pr-20" : "",
      "tabular-nums",
      className
    ].join(" "))}
  />

        <div className="absolute right-2 flex items-center gap-1">
          {suffix ? <span className="text-sm text-[var(--muted)]">{suffix}</span> : null}

          {stepper ? <span className="flex flex-col gap-0.5">
              <button
    type="button"
    tabIndex={-1}
    aria-label="Increase"
    className={stepperButton}
    disabled={disabled || typeof max === "number" && (numeric ?? 0) >= max}
    onClick={() => bump(1)}
  >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" className="size-3.5" aria-hidden="true">
                  <path d="m6 15 6-6 6 6" />
                </svg>
              </button>
              <button
    type="button"
    tabIndex={-1}
    aria-label="Decrease"
    className={stepperButton}
    disabled={disabled || typeof min === "number" && (numeric ?? 0) <= min}
    onClick={() => bump(-1)}
  >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" className="size-3.5" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </span> : null}
        </div>
      </div>
    </Field>;
}
var stdin_default = NumberInput;
export {
  NumberInput,
  stdin_default as default
};
`,angular:`import { Component, computed, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

const clamp = (value: number, min?: number, max?: number) => {
  let next = value;
  if (typeof min === 'number') next = Math.max(min, next);
  if (typeof max === 'number') next = Math.min(max, next);
  return next;
};

const formatIndian = (value: number, decimals: number) => {
  const fixed = Math.abs(value).toFixed(decimals);
  const [whole, fraction] = fixed.split('.');
  let grouped = whole;
  if (whole.length > 3) {
    const last3 = whole.slice(-3);
    const rest = whole.slice(0, -3);
    grouped = \`\${rest.replace(/\\B(?=(\\d{2})+(?!\\d))/g, ',')},\${last3}\`;
  }
  const sign = value < 0 ? '-' : '';
  return fraction ? \`\${sign}\${grouped}.\${fraction}\` : \`\${sign}\${grouped}\`;
};

const sanitize = (value: string, decimals: number, allowNegative: boolean) => {
  let cleaned = value.replace(decimals > 0 ? /[^\\d.-]/g : /[^\\d-]/g, '');
  if (allowNegative) {
    const negative = cleaned.startsWith('-');
    cleaned = (negative ? '-' : '') + cleaned.replace(/-/g, '');
  } else {
    cleaned = cleaned.replace(/-/g, '');
  }
  if (decimals > 0) {
    const [whole, ...rest] = cleaned.split('.');
    if (rest.length === 0) return whole;
    return \`\${whole}.\${rest.join('').slice(0, decimals)}\`;
  }
  return cleaned;
};

@Component({
  selector: 'uif-number-input',
  standalone: true,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => NumberInputComponent), multi: true },
  ],
  template: \`
    <div class="space-y-2">
      @if (label()) {
        <label [attr.for]="inputId" class="text-sm font-medium text-[var(--foreground)]">{{ label() }}</label>
      }

      <div class="relative flex items-center">
        @if (prefix()) {
          <span class="pointer-events-none absolute left-3 text-sm text-[var(--muted)]">{{ prefix() }}</span>
        }

        <input
          [id]="inputId"
          [class]="classes()"
          [value]="display()"
          [attr.placeholder]="placeholder()"
          [disabled]="isDisabled()"
          inputmode="decimal"
          (focus)="focused.set(true)"
          (input)="onInput($event)"
          (blur)="onBlur()"
          (keydown)="onKeyDown($event)"
        />

        <div class="absolute right-2 flex items-center gap-1">
          @if (suffix()) { <span class="text-sm text-[var(--muted)]">{{ suffix() }}</span> }
          @if (stepper()) {
            <span class="flex flex-col gap-0.5">
              <button type="button" tabindex="-1" aria-label="Increase" class="flex size-7 items-center justify-center rounded-md text-[var(--muted)] hover:bg-[var(--surface-muted)]" (click)="bump(1)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" class="size-3.5" aria-hidden="true"><path d="m6 15 6-6 6 6" /></svg>
              </button>
              <button type="button" tabindex="-1" aria-label="Decrease" class="flex size-7 items-center justify-center rounded-md text-[var(--muted)] hover:bg-[var(--surface-muted)]" (click)="bump(-1)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" class="size-3.5" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              </button>
            </span>
          }
        </div>
      </div>

      @if (error()) {
        <p class="text-xs text-[var(--danger)]" role="alert">{{ error() }}</p>
      } @else if (hint()) {
        <p class="text-xs text-[var(--muted)]">{{ hint() }}</p>
      }
    </div>
  \`,
})
export class NumberInputComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly hint = input('');
  readonly error = input('');
  readonly placeholder = input('');
  readonly prefix = input('');
  readonly suffix = input('');
  readonly min = input<number>();
  readonly max = input<number>();
  readonly step = input(1);
  readonly decimals = input(0);
  readonly allowNegative = input(false);
  readonly thousandSeparator = input(false);
  readonly stepper = input(false);

  readonly text = signal('');
  readonly focused = signal(false);
  readonly isDisabled = signal(false);
  readonly inputId = \`uif-number-\${Math.random().toString(36).slice(2, 9)}\`;

  private onChange: (value: number | null) => void = () => {};
  onTouched: () => void = () => {};

  readonly display = computed(() => {
    const value = this.text();
    if (!value) return '';
    if (this.focused() || !this.thousandSeparator()) return value;
    const parsed = Number.parseFloat(value);
    return Number.isNaN(parsed) ? value : formatIndian(parsed, this.decimals());
  });

  readonly classes = computed(() =>
    [
      'w-full rounded-xl border bg-[var(--surface)] px-4 py-2.5 text-sm tabular-nums text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60',
      this.error()
        ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
        : 'border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30',
      this.prefix() ? 'pl-8' : '',
      this.suffix() || this.stepper() ? 'pr-20' : '',
    ].join(' '),
  );

  onInput(event: Event): void {
    const next = sanitize((event.target as HTMLInputElement).value, this.decimals(), this.allowNegative());
    this.text.set(next);
    this.emit();
  }

  onBlur(): void {
    this.focused.set(false);
    if (!this.text() || this.text() === '-') {
      this.text.set('');
      this.onChange(null);
      this.onTouched();
      return;
    }

    const parsed = Number.parseFloat(this.text()) || 0;
    const clamped = clamp(parsed, this.min(), this.max());
    const rounded = this.decimals() > 0 ? clamped.toFixed(this.decimals()) : String(Math.round(clamped));
    this.text.set(rounded);
    this.emit();
    this.onTouched();
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'ArrowUp') { event.preventDefault(); this.bump(1); }
    if (event.key === 'ArrowDown') { event.preventDefault(); this.bump(-1); }
  }

  bump(direction: 1 | -1): void {
    const base = Number.parseFloat(this.text()) || this.min() || 0;
    const next = clamp(base + direction * this.step(), this.min(), this.max());
    this.text.set(this.decimals() > 0 ? next.toFixed(this.decimals()) : String(Math.round(next)));
    this.emit();
  }

  private emit(): void {
    const value = this.text();
    const parsed = value === '' || value === '-' ? null : Number.parseFloat(value);
    this.onChange(parsed === null || Number.isNaN(parsed) ? null : parsed);
  }

  writeValue(value: number | null): void {
    this.text.set(value === null || value === undefined ? '' : String(value));
  }

  registerOnChange(fn: (value: number | null) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.isDisabled.set(isDisabled); }
}
`,tsxFile:"components/ui/number-input.tsx",jsxFile:"lib/generated/js/number-input.jsx",angularFile:"registry/angular/number-input.component.ts"},"password-input":{tsx:`'use client';

import * as React from 'react';

import { Field, fieldClasses, type FieldSize } from './field';

export interface PasswordInputProps {
  label?: string;
  hint?: string;
  error?: string;
  invalid?: boolean;

  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;

  /** Shows the strength meter under the field. */
  showStrength?: boolean;
  placeholder?: string;
  size?: FieldSize;
  disabled?: boolean;
  id?: string;
  className?: string;
  name?: string;
  required?: boolean;
  autoComplete?: string;
}

const levels = [
  { label: 'Too short', tone: 'bg-[var(--danger)]', width: 'w-1/4' },
  { label: 'Weak', tone: 'bg-[var(--danger)]', width: 'w-1/3' },
  { label: 'Fair', tone: 'bg-[var(--warning)]', width: 'w-2/4' },
  { label: 'Good', tone: 'bg-[var(--primary)]', width: 'w-3/4' },
  { label: 'Strong', tone: 'bg-[var(--success)]', width: 'w-full' },
] as const;

function score(value: string): number {
  if (!value) return 0;
  let points = 0;
  if (value.length >= 8) points += 1;
  if (value.length >= 12) points += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) points += 1;
  if (/\\d/.test(value)) points += 1;
  if (/[^A-Za-z0-9]/.test(value)) points += 1;
  return Math.min(points, 4);
}

/**
 * Password field with a show/hide toggle and an optional strength meter.
 * The meter is a hint, not a rule \u2014 enforce the real policy on the server.
 */
export function PasswordInput({
  label,
  hint,
  error,
  invalid = false,
  value,
  defaultValue = '',
  onValueChange,
  showStrength = false,
  placeholder = '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022',
  size = 'md',
  disabled = false,
  id,
  className = '',
  name,
  required,
  autoComplete = 'current-password',
}: PasswordInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  const [visible, setVisible] = React.useState(false);
  const [internal, setInternal] = React.useState(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;
  const hasError = Boolean(error) || invalid;

  const strength = levels[score(current)];

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (!isControlled) setInternal(event.target.value);
    onValueChange?.(event.target.value);
  }

  return (
    <Field
      label={label}
      hint={hint}
      error={error}
      htmlFor={inputId}
      required={required}
      messageId={\`\${inputId}-message\`}
    >
      <div className="relative flex items-center">
        <input
          id={inputId}
          name={name}
          required={required}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          value={current}
          onChange={handleChange}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={hasError || undefined}
          aria-describedby={error || (!label && hint) ? \`\${inputId}-message\` : undefined}
          className={fieldClasses(hasError, size, ['pr-11', className].join(' '))}
        />
        <button
          type="button"
          onClick={() => setVisible((state) => !state)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          disabled={disabled}
          className="absolute right-3 flex size-6 items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
        >
          {visible ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
              <path d="M3 3l18 18M10.6 10.6a3 3 0 0 0 4.2 4.2M9.4 5.3A9.9 9.9 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-2.4 3.4M6.3 6.9A17 17 0 0 0 2 12s3.6 7 10 7a9.6 9.6 0 0 0 3.7-.7" />
            </svg>
          )}
        </button>
      </div>

      {showStrength && current ? (
        <div className="space-y-1.5">
          <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
            <div className={\`h-full rounded-full transition-all \${strength.tone} \${strength.width}\`} />
          </div>
          <p className="text-[11px] text-[var(--muted)]">{strength.label}</p>
        </div>
      ) : null}
    </Field>
  );
}

export default PasswordInput;
`,jsx:`/**
 * password-input \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { Field, fieldClasses } from "./field";
const levels = [
  { label: "Too short", tone: "bg-[var(--danger)]", width: "w-1/4" },
  { label: "Weak", tone: "bg-[var(--danger)]", width: "w-1/3" },
  { label: "Fair", tone: "bg-[var(--warning)]", width: "w-2/4" },
  { label: "Good", tone: "bg-[var(--primary)]", width: "w-3/4" },
  { label: "Strong", tone: "bg-[var(--success)]", width: "w-full" }
];
function score(value) {
  if (!value) return 0;
  let points = 0;
  if (value.length >= 8) points += 1;
  if (value.length >= 12) points += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) points += 1;
  if (/\\d/.test(value)) points += 1;
  if (/[^A-Za-z0-9]/.test(value)) points += 1;
  return Math.min(points, 4);
}
function PasswordInput({
  label,
  hint,
  error,
  invalid = false,
  value,
  defaultValue = "",
  onValueChange,
  showStrength = false,
  placeholder = "\\u2022\\u2022\\u2022\\u2022\\u2022\\u2022\\u2022\\u2022",
  size = "md",
  disabled = false,
  id,
  className = "",
  name,
  required,
  autoComplete = "current-password"
}) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const [visible, setVisible] = React.useState(false);
  const [internal, setInternal] = React.useState(defaultValue);
  const isControlled = value !== void 0;
  const current = isControlled ? value : internal;
  const hasError = Boolean(error) || invalid;
  const strength = levels[score(current)];
  function handleChange(event) {
    if (!isControlled) setInternal(event.target.value);
    onValueChange?.(event.target.value);
  }
  return <Field
    label={label}
    hint={hint}
    error={error}
    htmlFor={inputId}
    required={required}
    messageId={\`\${inputId}-message\`}
  >
      <div className="relative flex items-center">
        <input
    id={inputId}
    name={name}
    required={required}
    type={visible ? "text" : "password"}
    autoComplete={autoComplete}
    value={current}
    onChange={handleChange}
    disabled={disabled}
    placeholder={placeholder}
    aria-invalid={hasError || void 0}
    aria-describedby={error || !label && hint ? \`\${inputId}-message\` : void 0}
    className={fieldClasses(hasError, size, ["pr-11", className].join(" "))}
  />
        <button
    type="button"
    onClick={() => setVisible((state) => !state)}
    aria-label={visible ? "Hide password" : "Show password"}
    aria-pressed={visible}
    disabled={disabled}
    className="absolute right-3 flex size-6 items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
  >
          {visible ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
              <path d="M3 3l18 18M10.6 10.6a3 3 0 0 0 4.2 4.2M9.4 5.3A9.9 9.9 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-2.4 3.4M6.3 6.9A17 17 0 0 0 2 12s3.6 7 10 7a9.6 9.6 0 0 0 3.7-.7" />
            </svg>}
        </button>
      </div>

      {showStrength && current ? <div className="space-y-1.5">
          <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
            <div className={\`h-full rounded-full transition-all \${strength.tone} \${strength.width}\`} />
          </div>
          <p className="text-[11px] text-[var(--muted)]">{strength.label}</p>
        </div> : null}
    </Field>;
}
var stdin_default = PasswordInput;
export {
  PasswordInput,
  stdin_default as default
};
`,angular:`import { Component, computed, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

const score = (value: string) => {
  if (!value) return 0;
  let points = 0;
  if (value.length >= 8) points += 1;
  if (value.length >= 12) points += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) points += 1;
  if (/\\d/.test(value)) points += 1;
  if (/[^A-Za-z0-9]/.test(value)) points += 1;
  return Math.min(points, 4);
};

const LEVELS = [
  { label: 'Too short', tone: 'bg-[var(--danger)]', width: 'w-1/4' },
  { label: 'Weak', tone: 'bg-[var(--danger)]', width: 'w-1/3' },
  { label: 'Fair', tone: 'bg-[var(--warning)]', width: 'w-2/4' },
  { label: 'Good', tone: 'bg-[var(--primary)]', width: 'w-3/4' },
  { label: 'Strong', tone: 'bg-[var(--success)]', width: 'w-full' },
];

@Component({
  selector: 'uif-password-input',
  standalone: true,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => PasswordInputComponent), multi: true },
  ],
  template: \`
    <div class="space-y-2">
      @if (label()) {
        <label [attr.for]="inputId" class="text-sm font-medium text-[var(--foreground)]">{{ label() }}</label>
      }

      <div class="relative flex items-center">
        <input
          [id]="inputId"
          [type]="visible() ? 'text' : 'password'"
          [value]="value()"
          [attr.placeholder]="placeholder()"
          [disabled]="isDisabled()"
          autocomplete="current-password"
          class="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 pr-11 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/70 focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 disabled:opacity-60"
          (input)="onInput($event)"
          (blur)="onTouched()"
        />
        <button
          type="button"
          [attr.aria-label]="visible() ? 'Hide password' : 'Show password'"
          [attr.aria-pressed]="visible()"
          class="absolute right-3 flex size-6 items-center justify-center rounded-md text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
          (click)="visible.set(!visible())"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      </div>

      @if (showStrength() && value()) {
        <div class="space-y-1.5">
          <div class="h-1 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
            <div [class]="strength().tone + ' h-full rounded-full transition-all ' + strength().width"></div>
          </div>
          <p class="text-[11px] text-[var(--muted)]">{{ strength().label }}</p>
        </div>
      }

      @if (error()) {
        <p class="text-xs text-[var(--danger)]" role="alert">{{ error() }}</p>
      } @else if (hint()) {
        <p class="text-xs text-[var(--muted)]">{{ hint() }}</p>
      }
    </div>
  \`,
})
export class PasswordInputComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly hint = input('');
  readonly error = input('');
  readonly placeholder = input('\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022');
  readonly showStrength = input(false);

  readonly value = signal('');
  readonly visible = signal(false);
  readonly isDisabled = signal(false);
  readonly inputId = \`uif-password-\${Math.random().toString(36).slice(2, 9)}\`;
  readonly strength = computed(() => LEVELS[score(this.value())]);

  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  onInput(event: Event): void {
    const next = (event.target as HTMLInputElement).value;
    this.value.set(next);
    this.onChange(next);
  }

  writeValue(value: string | null): void { this.value.set(value ?? ''); }
  registerOnChange(fn: (value: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.isDisabled.set(isDisabled); }
}
`,tsxFile:"components/ui/password-input.tsx",jsxFile:"lib/generated/js/password-input.jsx",angularFile:"registry/angular/password-input.component.ts"},"phone-input":{tsx:`'use client';

import * as React from 'react';

import { Field, fieldClasses, type FieldSize } from './field';
import { formatPhoneIN, onlyDigits } from './input-utils';

export interface PhoneInputProps {
  label?: string;
  hint?: string;
  error?: string;
  invalid?: boolean;

  value?: string;
  defaultValue?: string;
  /** Receives the ten digits without spaces or the country code. */
  onValueChange?: (digits: string) => void;

  /** Country code shown as a fixed prefix. */
  countryCode?: string;
  /** Digits allowed after the country code. */
  length?: number;
  placeholder?: string;
  size?: FieldSize;
  disabled?: boolean;
  id?: string;
  className?: string;
  name?: string;
  required?: boolean;
}

/**
 * Indian mobile field: digits only, capped at ten, grouped as 98765 43210
 * while typing. The value handed back is the raw ten digits, which is what a
 * backend usually wants to store.
 */
export function PhoneInput({
  label,
  hint,
  error,
  invalid = false,
  value,
  defaultValue = '',
  onValueChange,
  countryCode = '+91',
  length = 10,
  placeholder = '98765 43210',
  size = 'md',
  disabled = false,
  id,
  className = '',
  name,
  required,
}: PhoneInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const inputRef = React.useRef<HTMLInputElement>(null);
  // Digits to the left of the caret. The value is re-formatted on every
  // keystroke, so the caret has to be put back afterwards or it jumps to the
  // end of the field.
  const caretDigits = React.useRef<number | null>(null);

  const [internal, setInternal] = React.useState(defaultValue);
  const isControlled = value !== undefined;
  const digits = onlyDigits(isControlled ? value : internal).slice(0, length);
  const hasError = Boolean(error) || invalid;
  const formatted = formatPhoneIN(digits);

  function commit(next: string, digitsBeforeCaret: number) {
    caretDigits.current = Math.min(digitsBeforeCaret, next.length);
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value: raw, selectionStart } = event.target;
    const caret = selectionStart ?? raw.length;
    const next = onlyDigits(raw).slice(0, length);
    commit(next, onlyDigits(raw.slice(0, caret)).length);
  }

  // Backspace over a formatting space deletes the space, which the formatter
  // puts straight back \u2014 the keystroke looks swallowed. Delete the digit next
  // to it instead, which is what the user meant.
  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Backspace' && event.key !== 'Delete') return;

    const element = event.currentTarget;
    const start = element.selectionStart ?? 0;
    const end = element.selectionEnd ?? 0;
    if (start !== end) return;

    const target = event.key === 'Backspace' ? start - 1 : start;
    if (formatted[target] !== ' ') return;

    const digitsBeforeSpace = onlyDigits(formatted.slice(0, target)).length;
    const removeAt = event.key === 'Backspace' ? digitsBeforeSpace - 1 : digitsBeforeSpace;
    if (removeAt < 0 || removeAt >= digits.length) return;

    event.preventDefault();
    commit(digits.slice(0, removeAt) + digits.slice(removeAt + 1), removeAt);
  }

  React.useLayoutEffect(() => {
    const element = inputRef.current;
    const target = caretDigits.current;
    if (!element || target === null) return;

    caretDigits.current = null;
    if (document.activeElement !== element) return;

    let seen = 0;
    let position = formatted.length;
    for (let index = 0; index < formatted.length; index += 1) {
      if (/\\d/.test(formatted[index])) seen += 1;
      if (seen === target) {
        position = index + 1;
        break;
      }
    }
    element.setSelectionRange(position, position);
  }, [formatted, digits]);

  return (
    <Field
      label={label}
      hint={hint}
      error={error}
      htmlFor={inputId}
      required={required}
      messageId={\`\${inputId}-message\`}
    >
      {/* The visible field shows "98765 43210"; a native form submit should
          still post the ten raw digits, so they travel in a hidden input. */}
      {name ? <input type="hidden" name={name} value={digits} /> : null}

      <div className="flex items-stretch">
        <span className="flex select-none items-center rounded-l-xl border border-r-0 border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm text-[var(--muted)]">
          {countryCode}
        </span>
        <input
          ref={inputRef}
          id={inputId}
          required={required}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          value={formatted}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={hasError || undefined}
          aria-describedby={error || (!label && hint) ? \`\${inputId}-message\` : undefined}
          className={fieldClasses(hasError, size, ['rounded-l-none tabular-nums', className].join(' '))}
        />
      </div>
    </Field>
  );
}

export default PhoneInput;
`,jsx:`/**
 * phone-input \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { Field, fieldClasses } from "./field";
import { formatPhoneIN, onlyDigits } from "./input-utils";
function PhoneInput({
  label,
  hint,
  error,
  invalid = false,
  value,
  defaultValue = "",
  onValueChange,
  countryCode = "+91",
  length = 10,
  placeholder = "98765 43210",
  size = "md",
  disabled = false,
  id,
  className = "",
  name,
  required
}) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const inputRef = React.useRef(null);
  const caretDigits = React.useRef(null);
  const [internal, setInternal] = React.useState(defaultValue);
  const isControlled = value !== void 0;
  const digits = onlyDigits(isControlled ? value : internal).slice(0, length);
  const hasError = Boolean(error) || invalid;
  const formatted = formatPhoneIN(digits);
  function commit(next, digitsBeforeCaret) {
    caretDigits.current = Math.min(digitsBeforeCaret, next.length);
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  }
  function handleChange(event) {
    const { value: raw, selectionStart } = event.target;
    const caret = selectionStart ?? raw.length;
    const next = onlyDigits(raw).slice(0, length);
    commit(next, onlyDigits(raw.slice(0, caret)).length);
  }
  function handleKeyDown(event) {
    if (event.key !== "Backspace" && event.key !== "Delete") return;
    const element = event.currentTarget;
    const start = element.selectionStart ?? 0;
    const end = element.selectionEnd ?? 0;
    if (start !== end) return;
    const target = event.key === "Backspace" ? start - 1 : start;
    if (formatted[target] !== " ") return;
    const digitsBeforeSpace = onlyDigits(formatted.slice(0, target)).length;
    const removeAt = event.key === "Backspace" ? digitsBeforeSpace - 1 : digitsBeforeSpace;
    if (removeAt < 0 || removeAt >= digits.length) return;
    event.preventDefault();
    commit(digits.slice(0, removeAt) + digits.slice(removeAt + 1), removeAt);
  }
  React.useLayoutEffect(() => {
    const element = inputRef.current;
    const target = caretDigits.current;
    if (!element || target === null) return;
    caretDigits.current = null;
    if (document.activeElement !== element) return;
    let seen = 0;
    let position = formatted.length;
    for (let index = 0; index < formatted.length; index += 1) {
      if (/\\d/.test(formatted[index])) seen += 1;
      if (seen === target) {
        position = index + 1;
        break;
      }
    }
    element.setSelectionRange(position, position);
  }, [formatted, digits]);
  return <Field
    label={label}
    hint={hint}
    error={error}
    htmlFor={inputId}
    required={required}
    messageId={\`\${inputId}-message\`}
  >
      {
    /* The visible field shows "98765 43210"; a native form submit should
       still post the ten raw digits, so they travel in a hidden input. */
  }
      {name ? <input type="hidden" name={name} value={digits} /> : null}

      <div className="flex items-stretch">
        <span className="flex select-none items-center rounded-l-xl border border-r-0 border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm text-[var(--muted)]">
          {countryCode}
        </span>
        <input
    ref={inputRef}
    id={inputId}
    required={required}
    type="tel"
    inputMode="numeric"
    autoComplete="tel-national"
    value={formatted}
    onChange={handleChange}
    onKeyDown={handleKeyDown}
    disabled={disabled}
    placeholder={placeholder}
    aria-invalid={hasError || void 0}
    aria-describedby={error || !label && hint ? \`\${inputId}-message\` : void 0}
    className={fieldClasses(hasError, size, ["rounded-l-none tabular-nums", className].join(" "))}
  />
      </div>
    </Field>;
}
var stdin_default = PhoneInput;
export {
  PhoneInput,
  stdin_default as default
};
`,angular:`import { Component, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

const onlyDigits = (value: string) => value.replace(/\\D+/g, '');

const formatPhoneIN = (value: string) => {
  const digits = onlyDigits(value).slice(0, 10);
  return digits.length <= 5 ? digits : \`\${digits.slice(0, 5)} \${digits.slice(5)}\`;
};

@Component({
  selector: 'uif-phone-input',
  standalone: true,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => PhoneInputComponent), multi: true },
  ],
  template: \`
    <div class="space-y-2">
      @if (label()) {
        <label [attr.for]="inputId" class="text-sm font-medium text-[var(--foreground)]">{{ label() }}</label>
      }

      <div class="flex items-stretch">
        <span class="flex select-none items-center rounded-l-xl border border-r-0 border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm text-[var(--muted)]">
          {{ countryCode() }}
        </span>
        <input
          [id]="inputId"
          type="tel"
          inputmode="numeric"
          [value]="formatted()"
          [attr.placeholder]="placeholder()"
          [disabled]="isDisabled()"
          class="w-full rounded-r-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm tabular-nums text-[var(--foreground)] placeholder:text-[var(--muted)]/70 focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 disabled:opacity-60"
          (input)="onInput($event)"
          (blur)="onTouched()"
        />
      </div>

      @if (error()) {
        <p class="text-xs text-[var(--danger)]" role="alert">{{ error() }}</p>
      } @else if (hint()) {
        <p class="text-xs text-[var(--muted)]">{{ hint() }}</p>
      }
    </div>
  \`,
})
export class PhoneInputComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly hint = input('');
  readonly error = input('');
  readonly placeholder = input('98765 43210');
  readonly countryCode = input('+91');

  readonly digits = signal('');
  readonly isDisabled = signal(false);
  readonly inputId = \`uif-phone-\${Math.random().toString(36).slice(2, 9)}\`;

  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  formatted(): string {
    return formatPhoneIN(this.digits());
  }

  onInput(event: Event): void {
    const next = onlyDigits((event.target as HTMLInputElement).value).slice(0, 10);
    this.digits.set(next);
    this.onChange(next);
  }

  writeValue(value: string | null): void { this.digits.set(onlyDigits(value ?? '').slice(0, 10)); }
  registerOnChange(fn: (value: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.isDisabled.set(isDisabled); }
}
`,tsxFile:"components/ui/phone-input.tsx",jsxFile:"lib/generated/js/phone-input.jsx",angularFile:"registry/angular/phone-input.component.ts"},"pricing-card":{tsx:`import * as React from 'react';

import { cx, vars, radiusOf, type Radius } from '@/lib/ui/props';

export type PricingFeature = {
  label: string;
  /** false renders a muted cross instead of a check. */
  included?: boolean;
  /** Secondary line, e.g. 'up to 5 seats'. */
  note?: string;
};

/** Alias kept for the name the plan gives the feature shape. */
export type Feature = PricingFeature;

export type PricingCardRadius = Extract<Radius, 'none' | 'md' | 'lg' | 'xl'>;

export type PricingCardProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Plan name. */
  name: string;
  /** Amount, pre-formatted or numeric. */
  price: string | number;
  /** Billing period suffix. */
  period?: string;
  /** Strike-through price for a discount. */
  originalPrice?: string;
  /** One line under the name. */
  description?: string;
  /** Feature rows. */
  features?: PricingFeature[];
  /** The action, usually a Button. */
  cta?: React.ReactNode;
  /** Small line under the CTA. */
  footnote?: string;
  /** Ring, badge and a raised shadow. */
  featured?: boolean;
  /** Text of the featured badge. */
  badge?: string;
  /** Marks the plan the user is on. */
  current?: boolean;
  /** Corner rounding: a token name or a number of pixels. */
  radius?: PricingCardRadius | number;
};

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-2.5"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-2.5"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function PricingCard({
  name,
  price,
  period = '/month',
  originalPrice,
  description,
  features = [],
  cta,
  footnote,
  featured = false,
  badge = 'Popular',
  current = false,
  radius = 'xl',
  className = '',
  style,
  ...props
}: PricingCardProps) {
  return (
    <div
      className={cx(
        'relative flex min-w-0 flex-col gap-4 border bg-[var(--surface)] p-6',
        'rounded-[var(--pc-radius)] shadow-[var(--pc-shadow)]',
        featured
          ? 'border-[var(--primary)] ring-1 ring-[var(--primary)]'
          : 'border-[var(--border)]',
        className,
      )}
      style={vars({
        '--pc-radius': radiusOf(radius),
        '--pc-shadow': featured ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        ...(style as Record<string, string>),
      })}
      {...props}
    >
      {featured ? (
        <span className="absolute -top-3 start-6 rounded-full bg-[var(--primary)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary-foreground)]">
          {badge}
        </span>
      ) : null}

      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold text-[var(--foreground)]">{name}</h3>
          {current ? (
            <span className="rounded-full bg-[var(--success)]/12 px-2 py-0.5 text-[10px] font-medium text-[var(--success)]">
              Current plan
            </span>
          ) : null}
        </div>
        {description ? (
          <p className="text-sm leading-relaxed text-[var(--muted)]">{description}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-baseline gap-1.5">
        <span className="text-3xl font-bold tabular-nums text-[var(--foreground)]">{price}</span>
        {period ? <span className="text-sm text-[var(--muted)]">{period}</span> : null}
        {originalPrice ? (
          <span className="text-sm text-[var(--muted)] line-through">{originalPrice}</span>
        ) : null}
      </div>

      {features.length ? (
        <ul className="space-y-2 border-t border-[var(--border)] pt-4">
          {features.map((f, i) => {
            const missing = f.included === false;
            return (
              <li
                key={\`\${f.label}-\${i}\`}
                className={cx(
                  'flex items-start gap-2 text-sm',
                  missing ? 'text-[var(--muted)]' : 'text-[var(--foreground)]',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cx(
                    'mt-0.5 grid size-4 shrink-0 place-items-center rounded-full',
                    missing
                      ? 'bg-[var(--surface-muted)] text-[var(--muted)]'
                      : 'bg-[var(--success)]/15 text-[var(--success)]',
                  )}
                >
                  {missing ? <CrossIcon /> : <CheckIcon />}
                </span>
                <span className="min-w-0">
                  {f.label}
                  {f.note ? (
                    <span className="block text-xs text-[var(--muted)]">{f.note}</span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ul>
      ) : null}

      <div className="mt-auto space-y-2 pt-2">
        {cta}
        {footnote ? (
          <p className="text-center text-xs text-[var(--muted)]">{footnote}</p>
        ) : null}
      </div>
    </div>
  );
}

export default PricingCard;
`,jsx:`/**
 * pricing-card \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx, vars, radiusOf } from "@/lib/ui/props";
function CheckIcon() {
  return <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-2.5"
  >
      <path d="M20 6 9 17l-5-5" />
    </svg>;
}
function CrossIcon() {
  return <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-2.5"
  >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>;
}
function PricingCard({
  name,
  price,
  period = "/month",
  originalPrice,
  description,
  features = [],
  cta,
  footnote,
  featured = false,
  badge = "Popular",
  current = false,
  radius = "xl",
  className = "",
  style,
  ...props
}) {
  return <div
    className={cx(
      "relative flex min-w-0 flex-col gap-4 border bg-[var(--surface)] p-6",
      "rounded-[var(--pc-radius)] shadow-[var(--pc-shadow)]",
      featured ? "border-[var(--primary)] ring-1 ring-[var(--primary)]" : "border-[var(--border)]",
      className
    )}
    style={vars({
      "--pc-radius": radiusOf(radius),
      "--pc-shadow": featured ? "var(--shadow-lg)" : "var(--shadow-sm)",
      ...style
    })}
    {...props}
  >
      {featured ? <span className="absolute -top-3 start-6 rounded-full bg-[var(--primary)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary-foreground)]">
          {badge}
        </span> : null}

      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold text-[var(--foreground)]">{name}</h3>
          {current ? <span className="rounded-full bg-[var(--success)]/12 px-2 py-0.5 text-[10px] font-medium text-[var(--success)]">
              Current plan
            </span> : null}
        </div>
        {description ? <p className="text-sm leading-relaxed text-[var(--muted)]">{description}</p> : null}
      </div>

      <div className="flex flex-wrap items-baseline gap-1.5">
        <span className="text-3xl font-bold tabular-nums text-[var(--foreground)]">{price}</span>
        {period ? <span className="text-sm text-[var(--muted)]">{period}</span> : null}
        {originalPrice ? <span className="text-sm text-[var(--muted)] line-through">{originalPrice}</span> : null}
      </div>

      {features.length ? <ul className="space-y-2 border-t border-[var(--border)] pt-4">
          {features.map((f, i) => {
    const missing = f.included === false;
    return <li
      key={\`\${f.label}-\${i}\`}
      className={cx(
        "flex items-start gap-2 text-sm",
        missing ? "text-[var(--muted)]" : "text-[var(--foreground)]"
      )}
    >
                <span
      aria-hidden="true"
      className={cx(
        "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full",
        missing ? "bg-[var(--surface-muted)] text-[var(--muted)]" : "bg-[var(--success)]/15 text-[var(--success)]"
      )}
    >
                  {missing ? <CrossIcon /> : <CheckIcon />}
                </span>
                <span className="min-w-0">
                  {f.label}
                  {f.note ? <span className="block text-xs text-[var(--muted)]">{f.note}</span> : null}
                </span>
              </li>;
  })}
        </ul> : null}

      <div className="mt-auto space-y-2 pt-2">
        {cta}
        {footnote ? <p className="text-center text-xs text-[var(--muted)]">{footnote}</p> : null}
      </div>
    </div>;
}
var stdin_default = PricingCard;
export {
  PricingCard,
  stdin_default as default
};
`,angular:`import { Component, computed, input } from '@angular/core';

export type PricingFeature = { label: string; included?: boolean; note?: string };
type Radius = 'none' | 'md' | 'lg' | 'xl';

const RADIUS: Record<Radius, string> = {
  none: '0px',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
};

@Component({
  selector: 'uif-pricing-card',
  standalone: true,
  template: \`
    <div [class]="classes()" [style.--pc-radius]="radiusValue()" [style.--pc-shadow]="shadow()">
      @if (featured()) {
        <span
          class="absolute -top-3 start-6 rounded-full bg-[var(--primary)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary-foreground)]"
        >
          {{ badge() }}
        </span>
      }

      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <h3 class="text-base font-semibold text-[var(--foreground)]">{{ name() }}</h3>
          @if (current()) {
            <span
              class="rounded-full bg-[var(--success)]/12 px-2 py-0.5 text-[10px] font-medium text-[var(--success)]"
            >
              Current plan
            </span>
          }
        </div>
        @if (description()) {
          <p class="text-sm leading-relaxed text-[var(--muted)]">{{ description() }}</p>
        }
      </div>

      <div class="flex flex-wrap items-baseline gap-1.5">
        <span class="text-3xl font-bold tabular-nums text-[var(--foreground)]">{{ price() }}</span>
        @if (period()) {
          <span class="text-sm text-[var(--muted)]">{{ period() }}</span>
        }
        @if (originalPrice()) {
          <span class="text-sm text-[var(--muted)] line-through">{{ originalPrice() }}</span>
        }
      </div>

      @if (features().length) {
        <ul class="space-y-2 border-t border-[var(--border)] pt-4">
          @for (f of features(); track $index) {
            <li [class]="rowClass(f)">
              <span aria-hidden="true" [class]="markClass(f)">
                {{ f.included === false ? '\xD7' : '\u2713' }}
              </span>
              <span class="min-w-0">
                {{ f.label }}
                @if (f.note) {
                  <span class="block text-xs text-[var(--muted)]">{{ f.note }}</span>
                }
              </span>
            </li>
          }
        </ul>
      }

      <div class="mt-auto space-y-2 pt-2">
        <ng-content select="[card-cta]" />
        @if (footnote()) {
          <p class="text-center text-xs text-[var(--muted)]">{{ footnote() }}</p>
        }
      </div>
    </div>
  \`,
})
export class PricingCardComponent {
  readonly name = input.required<string>();
  readonly price = input.required<string | number>();
  readonly period = input('/month');
  readonly originalPrice = input('');
  readonly description = input('');
  readonly features = input<PricingFeature[]>([]);
  readonly footnote = input('');
  readonly featured = input(false);
  readonly badge = input('Popular');
  readonly current = input(false);
  readonly radius = input<Radius>('xl');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly radiusValue = computed(() => RADIUS[this.radius()]);
  readonly shadow = computed(() => (this.featured() ? 'var(--shadow-lg)' : 'var(--shadow-sm)'));

  readonly classes = computed(() =>
    [
      'relative flex min-w-0 flex-col gap-4 border bg-[var(--surface)] p-6',
      'rounded-[var(--pc-radius)] shadow-[var(--pc-shadow)]',
      this.featured()
        ? 'border-[var(--primary)] ring-1 ring-[var(--primary)]'
        : 'border-[var(--border)]',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  rowClass(f: PricingFeature): string {
    return [
      'flex items-start gap-2 text-sm',
      f.included === false ? 'text-[var(--muted)]' : 'text-[var(--foreground)]',
    ].join(' ');
  }

  markClass(f: PricingFeature): string {
    return [
      'mt-0.5 grid size-4 shrink-0 place-items-center rounded-full',
      f.included === false
        ? 'bg-[var(--surface-muted)] text-[var(--muted)]'
        : 'bg-[var(--success)]/15 text-[var(--success)]',
    ].join(' ');
  }
}
`,tsxFile:"components/ui/pricing-card.tsx",jsxFile:"lib/generated/js/pricing-card.jsx",angularFile:"registry/angular/pricing-card.component.ts"},progress:{tsx:`import * as React from 'react';

export type ProgressTone = 'primary' | 'accent' | 'success' | 'warning' | 'danger';

const tones: Record<ProgressTone, string> = {
  primary: 'bg-[var(--primary)]',
  accent: 'bg-[var(--accent)]',
  success: 'bg-[var(--success)]',
  warning: 'bg-[var(--warning)]',
  danger: 'bg-[var(--danger)]',
};

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current value, clamped between 0 and max. */
  value: number;
  max?: number;
  tone?: ProgressTone;
  /** Shows "value%" on the right. */
  showValue?: boolean;
  /** Accessible label; falls back to the value. */
  label?: string;
  size?: 'sm' | 'md';
}

export function Progress({
  value,
  max = 100,
  tone = 'primary',
  showValue = false,
  label,
  size = 'md',
  className = '',
  ...props
}: ProgressProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={className} {...props}>
      {showValue || label ? (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--muted)]">
          <span>{label}</span>
          {showValue ? <span>{Math.round(percent)}%</span> : null}
        </div>
      ) : null}

      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label ?? 'Progress'}
        className={[
          'w-full overflow-hidden rounded-full bg-[var(--surface-muted)]',
          size === 'sm' ? 'h-1.5' : 'h-2.5',
        ].join(' ')}
      >
        <div
          className={['h-full rounded-full transition-[width] duration-500 ease-out', tones[tone]].join(' ')}
          style={{ width: \`\${percent}%\` }}
        />
      </div>
    </div>
  );
}

export default Progress;
`,jsx:`/**
 * progress \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
const tones = {
  primary: "bg-[var(--primary)]",
  accent: "bg-[var(--accent)]",
  success: "bg-[var(--success)]",
  warning: "bg-[var(--warning)]",
  danger: "bg-[var(--danger)]"
};
function Progress({
  value,
  max = 100,
  tone = "primary",
  showValue = false,
  label,
  size = "md",
  className = "",
  ...props
}) {
  const percent = Math.min(100, Math.max(0, value / max * 100));
  return <div className={className} {...props}>
      {showValue || label ? <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--muted)]">
          <span>{label}</span>
          {showValue ? <span>{Math.round(percent)}%</span> : null}
        </div> : null}

      <div
    role="progressbar"
    aria-valuenow={value}
    aria-valuemin={0}
    aria-valuemax={max}
    aria-label={label ?? "Progress"}
    className={[
      "w-full overflow-hidden rounded-full bg-[var(--surface-muted)]",
      size === "sm" ? "h-1.5" : "h-2.5"
    ].join(" ")}
  >
        <div
    className={["h-full rounded-full transition-[width] duration-500 ease-out", tones[tone]].join(" ")}
    style={{ width: \`\${percent}%\` }}
  />
      </div>
    </div>;
}
var stdin_default = Progress;
export {
  Progress,
  stdin_default as default
};
`,angular:`import { Component, computed, input } from '@angular/core';

type Tone = 'primary' | 'accent' | 'success' | 'warning' | 'danger';

@Component({
  selector: 'uif-progress',
  standalone: true,
  template: \`
    @if (showValue() || label()) {
      <div class="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--muted)]">
        <span>{{ label() }}</span>
        @if (showValue()) {
          <span>{{ percent() }}%</span>
        }
      </div>
    }

    <div
      role="progressbar"
      [attr.aria-valuenow]="value()"
      [attr.aria-valuemin]="0"
      [attr.aria-valuemax]="max()"
      [attr.aria-label]="label() || 'Progress'"
      [class]="trackClasses()"
    >
      <div [class]="barClasses()" [style.width.%]="percent()"></div>
    </div>
  \`,
})
export class ProgressComponent {
  readonly value = input.required<number>();
  readonly max = input(100);
  readonly tone = input<Tone>('primary');
  readonly showValue = input(false);
  readonly label = input('');
  readonly size = input<'sm' | 'md'>('md');

  private readonly tones: Record<Tone, string> = {
    primary: 'bg-[var(--primary)]',
    accent: 'bg-[var(--accent)]',
    success: 'bg-[var(--success)]',
    warning: 'bg-[var(--warning)]',
    danger: 'bg-[var(--danger)]',
  };

  readonly percent = computed(() =>
    Math.round(Math.min(100, Math.max(0, (this.value() / this.max()) * 100))),
  );

  readonly trackClasses = computed(
    () =>
      \`w-full overflow-hidden rounded-full bg-[var(--surface-muted)] \${this.size() === 'sm' ? 'h-1.5' : 'h-2.5'}\`,
  );

  readonly barClasses = computed(
    () => \`h-full rounded-full transition-[width] duration-500 ease-out \${this.tones[this.tone()]}\`,
  );
}
`,tsxFile:"components/ui/progress.tsx",jsxFile:"lib/generated/js/progress.jsx",angularFile:"registry/angular/progress.component.ts"},select:{tsx:`import * as React from 'react';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options?: SelectOption[];
  invalid?: boolean;
  /** Text shown for an empty value, e.g. "Choose a plan". */
  placeholder?: string;
}

/**
 * Native <select>, styled to match the design system. Keyboard support,
 * mobile pickers and form submission come free from the browser \u2014 no
 * custom listbox to maintain.
 */
export function Select({
  options = [],
  invalid = false,
  placeholder,
  className = '',
  children,
  ...props
}: SelectProps) {
  const tone = invalid
    ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
    : 'border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30';

  return (
    <div className="relative">
      <select
        aria-invalid={invalid || undefined}
        className={[
          'w-full appearance-none rounded-xl border bg-[var(--surface)] px-4 py-2.5 pr-10 text-sm text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60',
          tone,
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        {placeholder ? (
          <option value="">{placeholder}</option>
        ) : null}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
        {children}
      </select>

      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

export default Select;
`,jsx:`/**
 * select \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
function Select({
  options = [],
  invalid = false,
  placeholder,
  className = "",
  children,
  ...props
}) {
  const tone = invalid ? "border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30" : "border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30";
  return <div className="relative">
      <select
    aria-invalid={invalid || void 0}
    className={[
      "w-full appearance-none rounded-xl border bg-[var(--surface)] px-4 py-2.5 pr-10 text-sm text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",
      tone,
      className
    ].filter(Boolean).join(" ")}
    {...props}
  >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((option) => <option
    key={option.value}
    value={option.value}
    disabled={option.disabled}
  >
            {option.label}
          </option>)}
        {children}
      </select>

      <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]"
  >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>;
}
var stdin_default = Select;
export {
  Select,
  stdin_default as default
};
`,angular:`import { Component, computed, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

@Component({
  selector: 'uif-select',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true,
    },
  ],
  template: \`
    <div class="relative">
      <select
        [class]="classes()"
        [value]="value()"
        [disabled]="isDisabled()"
        [attr.aria-invalid]="invalid() || null"
        (change)="onSelect($event)"
        (blur)="onTouched()"
      >
        @if (placeholder()) {
          <option value="">{{ placeholder() }}</option>
        }
        @for (option of options(); track option.value) {
          <option [value]="option.value" [disabled]="!!option.disabled">
            {{ option.label }}
          </option>
        }
      </select>

      <svg
        class="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  \`,
})
export class SelectComponent implements ControlValueAccessor {
  readonly options = input<SelectOption[]>([]);
  readonly placeholder = input('');
  readonly invalid = input(false);

  readonly value = signal('');
  readonly isDisabled = signal(false);

  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  readonly classes = computed(() =>
    [
      'w-full appearance-none rounded-xl border bg-[var(--surface)] px-4 py-2.5 pr-10 text-sm text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60',
      this.invalid()
        ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
        : 'border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30',
    ].join(' '),
  );

  onSelect(event: Event): void {
    const next = (event.target as HTMLSelectElement).value;
    this.value.set(next);
    this.onChange(next);
  }

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }
}
`,tsxFile:"components/ui/select.tsx",jsxFile:"lib/generated/js/select.jsx",angularFile:"registry/angular/select.component.ts"},separator:{tsx:`import * as React from 'react';

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  /** Optional centred label, e.g. "or". */
  label?: string;
}

export function Separator({
  orientation = 'horizontal',
  label,
  className = '',
  ...props
}: SeparatorProps) {
  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={['h-full w-px shrink-0 bg-[var(--border)]', className]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
    );
  }

  if (label) {
    return (
      <div
        role="separator"
        className={['flex items-center gap-3 text-xs uppercase tracking-wider text-[var(--muted)]', className]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        <span className="h-px flex-1 bg-[var(--border)]" />
        {label}
        <span className="h-px flex-1 bg-[var(--border)]" />
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={['h-px w-full bg-[var(--border)]', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export default Separator;
`,jsx:`/**
 * separator \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
function Separator({
  orientation = "horizontal",
  label,
  className = "",
  ...props
}) {
  if (orientation === "vertical") {
    return <div
      role="separator"
      aria-orientation="vertical"
      className={["h-full w-px shrink-0 bg-[var(--border)]", className].filter(Boolean).join(" ")}
      {...props}
    />;
  }
  if (label) {
    return <div
      role="separator"
      className={["flex items-center gap-3 text-xs uppercase tracking-wider text-[var(--muted)]", className].filter(Boolean).join(" ")}
      {...props}
    >
        <span className="h-px flex-1 bg-[var(--border)]" />
        {label}
        <span className="h-px flex-1 bg-[var(--border)]" />
      </div>;
  }
  return <div
    role="separator"
    aria-orientation="horizontal"
    className={["h-px w-full bg-[var(--border)]", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
var stdin_default = Separator;
export {
  Separator,
  stdin_default as default
};
`,angular:`import { Component, input } from '@angular/core';

@Component({
  selector: 'uif-separator',
  standalone: true,
  template: \`
    @if (orientation() === 'vertical') {
      <div role="separator" aria-orientation="vertical" class="h-full w-px shrink-0 bg-[var(--border)]"></div>
    } @else if (label()) {
      <div role="separator" class="flex items-center gap-3 text-xs uppercase tracking-wider text-[var(--muted)]">
        <span class="h-px flex-1 bg-[var(--border)]"></span>
        {{ label() }}
        <span class="h-px flex-1 bg-[var(--border)]"></span>
      </div>
    } @else {
      <div role="separator" aria-orientation="horizontal" class="h-px w-full bg-[var(--border)]"></div>
    }
  \`,
})
export class SeparatorComponent {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  /** Centred label, e.g. "or". */
  readonly label = input('');
}
`,tsxFile:"components/ui/separator.tsx",jsxFile:"lib/generated/js/separator.jsx",angularFile:"registry/angular/separator.component.ts"},skeleton:{tsx:`import * as React from 'react';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Prebuilt shapes for common layouts. */
  variant?: 'block' | 'text' | 'circle' | 'card';
}

const variants = {
  block: 'h-4 w-full rounded-md',
  text: 'h-3.5 w-3/4 rounded-md',
  circle: 'size-10 rounded-full',
  card: 'h-40 w-full rounded-2xl',
} as const;

export function Skeleton({
  variant = 'block',
  className = '',
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={[
        'animate-pulse bg-[var(--surface-muted)]',
        variants[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

/** Convenience composition: avatar + two lines of text. */
export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2.5" aria-hidden="true">
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          variant="text"
          className={index === lines - 1 ? 'w-1/2' : undefined}
        />
      ))}
    </div>
  );
}

export default Skeleton;
`,jsx:`/**
 * skeleton \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
const variants = {
  block: "h-4 w-full rounded-md",
  text: "h-3.5 w-3/4 rounded-md",
  circle: "size-10 rounded-full",
  card: "h-40 w-full rounded-2xl"
};
function Skeleton({
  variant = "block",
  className = "",
  ...props
}) {
  return <div
    aria-hidden="true"
    className={[
      "animate-pulse bg-[var(--surface-muted)]",
      variants[variant],
      className
    ].filter(Boolean).join(" ")}
    {...props}
  />;
}
function SkeletonText({ lines = 3 }) {
  return <div className="space-y-2.5" aria-hidden="true">
      {Array.from({ length: lines }).map((_, index) => <Skeleton
    key={index}
    variant="text"
    className={index === lines - 1 ? "w-1/2" : void 0}
  />)}
    </div>;
}
var stdin_default = Skeleton;
export {
  Skeleton,
  SkeletonText,
  stdin_default as default
};
`,angular:`import { Component, computed, input } from '@angular/core';

type Variant = 'block' | 'text' | 'circle' | 'card';

@Component({
  selector: 'uif-skeleton',
  standalone: true,
  template: \`<div [class]="classes()" aria-hidden="true"></div>\`,
})
export class SkeletonComponent {
  readonly variant = input<Variant>('block');

  private readonly variants: Record<Variant, string> = {
    block: 'h-4 w-full rounded-md',
    text: 'h-3.5 w-3/4 rounded-md',
    circle: 'size-10 rounded-full',
    card: 'h-40 w-full rounded-2xl',
  };

  readonly classes = computed(() =>
    ['animate-pulse bg-[var(--surface-muted)]', this.variants[this.variant()]].join(' '),
  );
}
`,tsxFile:"components/ui/skeleton.tsx",jsxFile:"lib/generated/js/skeleton.jsx",angularFile:"registry/angular/skeleton.component.ts"},switch:{tsx:`'use client';

import * as React from 'react';

export interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Visible text next to the control; also becomes its accessible name. */
  label?: string;
  description?: string;
  size?: 'sm' | 'md';
}

export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  label,
  description,
  size = 'md',
  disabled = false,
  className = '',
  ...props
}: SwitchProps) {
  const [internal, setInternal] = React.useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isOn = isControlled ? checked : internal;

  // The visible text is the switch's accessible name, so it needs an id the
  // button can point at with aria-labelledby.
  const labelId = \`\${React.useId()}-label\`;

  function toggle() {
    const next = !isOn;
    if (!isControlled) setInternal(next);
    onCheckedChange?.(next);
  }

  const track = size === 'sm' ? 'h-5 w-9' : 'h-6 w-11';
  const knob = size === 'sm' ? 'size-3.5' : 'size-4.5';
  const travel = size === 'sm' ? 'translate-x-4' : 'translate-x-5';

  return (
    <div className={['flex items-start gap-3', className].filter(Boolean).join(' ')}>
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        aria-labelledby={label ? labelId : undefined}
        aria-label={label ? undefined : props['aria-label']}
        disabled={disabled}
        onClick={toggle}
        className={[
          'relative inline-flex shrink-0 items-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50',
          track,
          isOn
            ? 'border-[var(--primary)] bg-[var(--primary)]'
            : 'border-[var(--border)] bg-[var(--surface-muted)]',
        ].join(' ')}
        {...props}
      >
        <span
          aria-hidden="true"
          className={[
            'pointer-events-none ml-0.5 block rounded-full bg-white shadow-sm transition-transform duration-200',
            knob,
            isOn ? travel : 'translate-x-0',
          ].join(' ')}
        />
      </button>

      {label || description ? (
        <div className="space-y-0.5">
          {label ? (
            <p id={labelId} className="text-sm font-medium text-[var(--foreground)]">
              {label}
            </p>
          ) : null}
          {description ? (
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              {description}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default Switch;
`,jsx:`/**
 * switch \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  label,
  description,
  size = "md",
  disabled = false,
  className = "",
  ...props
}) {
  const [internal, setInternal] = React.useState(defaultChecked);
  const isControlled = checked !== void 0;
  const isOn = isControlled ? checked : internal;
  const labelId = \`\${React.useId()}-label\`;
  function toggle() {
    const next = !isOn;
    if (!isControlled) setInternal(next);
    onCheckedChange?.(next);
  }
  const track = size === "sm" ? "h-5 w-9" : "h-6 w-11";
  const knob = size === "sm" ? "size-3.5" : "size-4.5";
  const travel = size === "sm" ? "translate-x-4" : "translate-x-5";
  return <div className={["flex items-start gap-3", className].filter(Boolean).join(" ")}>
      <button
    type="button"
    role="switch"
    aria-checked={isOn}
    aria-labelledby={label ? labelId : void 0}
    aria-label={label ? void 0 : props["aria-label"]}
    disabled={disabled}
    onClick={toggle}
    className={[
      "relative inline-flex shrink-0 items-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50",
      track,
      isOn ? "border-[var(--primary)] bg-[var(--primary)]" : "border-[var(--border)] bg-[var(--surface-muted)]"
    ].join(" ")}
    {...props}
  >
        <span
    aria-hidden="true"
    className={[
      "pointer-events-none ml-0.5 block rounded-full bg-white shadow-sm transition-transform duration-200",
      knob,
      isOn ? travel : "translate-x-0"
    ].join(" ")}
  />
      </button>

      {label || description ? <div className="space-y-0.5">
          {label ? <p id={labelId} className="text-sm font-medium text-[var(--foreground)]">
              {label}
            </p> : null}
          {description ? <p className="text-xs leading-relaxed text-[var(--muted)]">
              {description}
            </p> : null}
        </div> : null}
    </div>;
}
var stdin_default = Switch;
export {
  Switch,
  stdin_default as default
};
`,angular:`import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'uif-switch',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SwitchComponent),
      multi: true,
    },
  ],
  template: \`
    <div class="flex items-start gap-3">
      <button
        type="button"
        role="switch"
        [attr.aria-checked]="checked()"
        [attr.aria-label]="label() || null"
        [disabled]="isDisabled()"
        (click)="toggle()"
        [class]="trackClasses()"
      >
        <span aria-hidden="true" [class]="knobClasses()"></span>
      </button>

      @if (label() || description()) {
        <div class="space-y-0.5">
          @if (label()) {
            <p class="text-sm font-medium text-[var(--foreground)]">{{ label() }}</p>
          }
          @if (description()) {
            <p class="text-xs leading-relaxed text-[var(--muted)]">{{ description() }}</p>
          }
        </div>
      }
    </div>
  \`,
})
export class SwitchComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly description = input('');
  readonly size = input<'sm' | 'md'>('md');
  readonly checked = model(false);

  readonly isDisabled = signal(false);

  private onChange: (value: boolean) => void = () => {};
  onTouched: () => void = () => {};

  readonly trackClasses = computed(() =>
    [
      'relative inline-flex shrink-0 items-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50',
      this.size() === 'sm' ? 'h-5 w-9' : 'h-6 w-11',
      this.checked()
        ? 'border-[var(--primary)] bg-[var(--primary)]'
        : 'border-[var(--border)] bg-[var(--surface-muted)]',
    ].join(' '),
  );

  readonly knobClasses = computed(() =>
    [
      'pointer-events-none ml-0.5 block rounded-full bg-white shadow-sm transition-transform duration-200',
      this.size() === 'sm' ? 'size-3.5' : 'size-4.5',
      this.checked() ? (this.size() === 'sm' ? 'translate-x-4' : 'translate-x-5') : 'translate-x-0',
    ].join(' '),
  );

  toggle(): void {
    const next = !this.checked();
    this.checked.set(next);
    this.onChange(next);
    this.onTouched();
  }

  writeValue(value: boolean | null): void {
    this.checked.set(Boolean(value));
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }
}
`,tsxFile:"components/ui/switch.tsx",jsxFile:"lib/generated/js/switch.jsx",angularFile:"registry/angular/switch.component.ts"},table:{tsx:`import * as React from 'react';

export function Table({
  className = '',
  ...props
}: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-[var(--border)]">
      <table
        className={['w-full border-collapse text-left text-sm', className]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
    </div>
  );
}

export function TableHeader({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={['bg-[var(--surface-muted)]/60', className].filter(Boolean).join(' ')}
      {...props}
    />
  );
}

export function TableBody({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tbody
      className={['divide-y divide-[var(--border)]', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function TableRow({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={['transition-colors hover:bg-[var(--surface-muted)]/50', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function TableHead({
  className = '',
  ...props
}: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={[
        'whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function TableCell({
  className = '',
  ...props
}: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td
      className={['px-4 py-3.5 text-[var(--muted-foreground)]', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function TableCaption({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLTableCaptionElement>) {
  return (
    <caption
      className={['px-4 py-3 text-left text-xs text-[var(--muted)]', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export default Table;
`,jsx:`/**
 * table \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
function Table({
  className = "",
  ...props
}) {
  return <div className="w-full overflow-x-auto rounded-2xl border border-[var(--border)]">
      <table
    className={["w-full border-collapse text-left text-sm", className].filter(Boolean).join(" ")}
    {...props}
  />
    </div>;
}
function TableHeader({
  className = "",
  ...props
}) {
  return <thead
    className={["bg-[var(--surface-muted)]/60", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
function TableBody({
  className = "",
  ...props
}) {
  return <tbody
    className={["divide-y divide-[var(--border)]", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
function TableRow({
  className = "",
  ...props
}) {
  return <tr
    className={["transition-colors hover:bg-[var(--surface-muted)]/50", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
function TableHead({
  className = "",
  ...props
}) {
  return <th
    className={[
      "whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",
      className
    ].filter(Boolean).join(" ")}
    {...props}
  />;
}
function TableCell({
  className = "",
  ...props
}) {
  return <td
    className={["px-4 py-3.5 text-[var(--muted-foreground)]", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
function TableCaption({
  className = "",
  ...props
}) {
  return <caption
    className={["px-4 py-3 text-left text-xs text-[var(--muted)]", className].filter(Boolean).join(" ")}
    {...props}
  />;
}
var stdin_default = Table;
export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  stdin_default as default
};
`,angular:`import { Component } from '@angular/core';

@Component({
  selector: 'uif-table',
  standalone: true,
  template: \`
    <div class="w-full overflow-x-auto rounded-2xl border border-[var(--border)]">
      <table class="w-full border-collapse text-left text-sm">
        <ng-content />
      </table>
    </div>
  \`,
})
export class TableComponent {}

@Component({
  selector: 'uif-th',
  standalone: true,
  template: \`
    <th class="whitespace-nowrap bg-[var(--surface-muted)]/60 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
      <ng-content />
    </th>
  \`,
})
export class TableHeadComponent {}

@Component({
  selector: 'uif-td',
  standalone: true,
  template: \`
    <td class="border-t border-[var(--border)] px-4 py-3.5 text-[var(--muted-foreground)]">
      <ng-content />
    </td>
  \`,
})
export class TableCellComponent {}
`,tsxFile:"components/ui/table.tsx",jsxFile:"lib/generated/js/table.jsx",angularFile:"registry/angular/table.component.ts"},tabs:{tsx:`'use client';

import * as React from 'react';

type TabsContextValue = {
  value: string;
  setValue: (value: string) => void;
  baseId: string;
};

const TabsContext = React.createContext<TabsContextValue | null>(null);

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
}

export function Tabs({
  defaultValue,
  value,
  onValueChange,
  className = '',
  children,
  ...props
}: TabsProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const baseId = React.useId();
  const isControlled = value !== undefined;
  const active = isControlled ? value : internal;

  function setValue(next: string) {
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  }

  return (
    <TabsContext.Provider value={{ value: active, setValue, baseId }}>
      <div className={className} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export function TabsList({
  className = '',
  onKeyDown,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const listRef = React.useRef<HTMLDivElement>(null);

  // Triggers use a roving tabindex, so arrow keys are the only way to reach
  // the inactive tabs. Without this they were unreachable by keyboard.
  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;

    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(event.key)) return;

    const tabs = Array.from(
      listRef.current?.querySelectorAll<HTMLElement>('[role="tab"]:not([disabled])') ?? [],
    );
    if (tabs.length === 0) return;

    const index = tabs.indexOf(document.activeElement as HTMLElement);
    const from = index < 0 ? 0 : index;
    let next = from;

    if (event.key === 'ArrowRight') next = (from + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (from - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;

    event.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-orientation="horizontal"
      onKeyDown={handleKeyDown}
      className={[
        'inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export interface TabsTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export function TabsTrigger({
  value,
  className = '',
  children,
  ...props
}: TabsTriggerProps) {
  const context = React.useContext(TabsContext);
  const isActive = context?.value === value;

  return (
    <button
      type="button"
      role="tab"
      id={\`tab-\${context?.baseId}-\${value}\`}
      aria-selected={isActive}
      aria-controls={\`panel-\${context?.baseId}-\${value}\`}
      tabIndex={isActive ? 0 : -1}
      onClick={() => context?.setValue(value)}
      className={[
        'rounded-full px-4 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50',
        isActive
          ? 'bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm'
          : 'text-[var(--muted)] hover:text-[var(--foreground)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </button>
  );
}

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export function TabsContent({
  value,
  className = '',
  children,
  ...props
}: TabsContentProps) {
  const context = React.useContext(TabsContext);
  if (context?.value !== value) return null;

  return (
    <div
      role="tabpanel"
      id={\`panel-\${context?.baseId}-\${value}\`}
      aria-labelledby={\`tab-\${context?.baseId}-\${value}\`}
      tabIndex={0}
      className={['focus-visible:outline-none', className].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </div>
  );
}

export default Tabs;
`,jsx:`/**
 * tabs \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
const TabsContext = React.createContext(null);
function Tabs({
  defaultValue,
  value,
  onValueChange,
  className = "",
  children,
  ...props
}) {
  const [internal, setInternal] = React.useState(defaultValue);
  const baseId = React.useId();
  const isControlled = value !== void 0;
  const active = isControlled ? value : internal;
  function setValue(next) {
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  }
  return <TabsContext.Provider value={{ value: active, setValue, baseId }}>
      <div className={className} {...props}>
        {children}
      </div>
    </TabsContext.Provider>;
}
function TabsList({
  className = "",
  onKeyDown,
  ...props
}) {
  const listRef = React.useRef(null);
  function handleKeyDown(event) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    const tabs = Array.from(
      listRef.current?.querySelectorAll('[role="tab"]:not([disabled])') ?? []
    );
    if (tabs.length === 0) return;
    const index = tabs.indexOf(document.activeElement);
    const from = index < 0 ? 0 : index;
    let next = from;
    if (event.key === "ArrowRight") next = (from + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (from - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    event.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  }
  return <div
    ref={listRef}
    role="tablist"
    aria-orientation="horizontal"
    onKeyDown={handleKeyDown}
    className={[
      "inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1",
      className
    ].filter(Boolean).join(" ")}
    {...props}
  />;
}
function TabsTrigger({
  value,
  className = "",
  children,
  ...props
}) {
  const context = React.useContext(TabsContext);
  const isActive = context?.value === value;
  return <button
    type="button"
    role="tab"
    id={\`tab-\${context?.baseId}-\${value}\`}
    aria-selected={isActive}
    aria-controls={\`panel-\${context?.baseId}-\${value}\`}
    tabIndex={isActive ? 0 : -1}
    onClick={() => context?.setValue(value)}
    className={[
      "rounded-full px-4 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50",
      isActive ? "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm" : "text-[var(--muted)] hover:text-[var(--foreground)]",
      className
    ].filter(Boolean).join(" ")}
    {...props}
  >
      {children}
    </button>;
}
function TabsContent({
  value,
  className = "",
  children,
  ...props
}) {
  const context = React.useContext(TabsContext);
  if (context?.value !== value) return null;
  return <div
    role="tabpanel"
    id={\`panel-\${context?.baseId}-\${value}\`}
    aria-labelledby={\`tab-\${context?.baseId}-\${value}\`}
    tabIndex={0}
    className={["focus-visible:outline-none", className].filter(Boolean).join(" ")}
    {...props}
  >
      {children}
    </div>;
}
var stdin_default = Tabs;
export {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  stdin_default as default
};
`,angular:`import { Component, input, model } from '@angular/core';

export interface TabItem {
  label: string;
  value: string;
}

@Component({
  selector: 'uif-tabs',
  standalone: true,
  template: \`
    <div role="tablist" class="inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1">
      @for (tab of tabs(); track tab.value) {
        <button
          type="button"
          role="tab"
          [id]="'tab-' + tab.value"
          [attr.aria-selected]="active() === tab.value"
          [attr.aria-controls]="'panel-' + tab.value"
          [attr.tabindex]="active() === tab.value ? 0 : -1"
          (click)="active.set(tab.value)"
          [class]="triggerClasses(tab.value)"
        >
          {{ tab.label }}
        </button>
      }
    </div>

    <div
      role="tabpanel"
      [id]="'panel-' + active()"
      [attr.aria-labelledby]="'tab-' + active()"
      class="mt-4"
    >
      <ng-content />
    </div>
  \`,
})
export class TabsComponent {
  readonly tabs = input<TabItem[]>([]);
  /** Two-way bindable: [(active)]="selectedTab". */
  readonly active = model('');

  triggerClasses(value: string): string {
    return [
      'rounded-full px-4 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50',
      this.active() === value
        ? 'bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm'
        : 'text-[var(--muted)] hover:text-[var(--foreground)]',
    ].join(' ');
  }
}
`,tsxFile:"components/ui/tabs.tsx",jsxFile:"lib/generated/js/tabs.jsx",angularFile:"registry/angular/tabs.component.ts"},testimonial:{tsx:`import * as React from 'react';

import { cx } from '@/lib/ui/props';

export type TestimonialVariant = 'card' | 'quote' | 'compact';

export type TestimonialProps = React.HTMLAttributes<HTMLElement> & {
  /** The quote text. */
  quote: string;
  /** Person's name. */
  author: string;
  /** Job title. */
  role?: string;
  /** Company name. */
  company?: string;
  /** Avatar image URL. Initials are shown when it is missing. */
  avatar?: string;
  /** 0 to 5; renders a star row. */
  rating?: number;
  /** Company logo slot. */
  logo?: React.ReactNode;
  /** Link to the full case study. */
  href?: string;
  /** Layout. */
  variant?: TestimonialVariant;
};

function initials(name = '') {
  return name
    .trim()
    .split(/\\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function Stars({ rating }: { rating: number }) {
  const value = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span
      role="img"
      aria-label={\`Rated \${value} out of 5\`}
      className="inline-flex items-center gap-0.5"
    >
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          aria-hidden="true"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinejoin="round"
          className={cx(
            'size-4',
            i < value ? 'fill-[var(--warning)] text-[var(--warning)]' : 'fill-none text-[var(--border-strong)]',
          )}
        >
          <path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.8 6.2 20.8l1.1-6.4L2.6 9.8l6.5-.9L12 3Z" />
        </svg>
      ))}
    </span>
  );
}

function QuoteMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="currentColor"
      className={cx('size-5 text-[var(--primary)]', className)}
    >
      <path d="M9.5 5C6.5 6.6 5 9.3 5 13v6h6v-6H8c0-2.2.8-3.9 2.4-5L9.5 5Zm9 0C15.5 6.6 14 9.3 14 13v6h6v-6h-3c0-2.2.8-3.9 2.4-5L18.5 5Z" />
    </svg>
  );
}

function Avatar({
  src,
  name,
  size,
}: {
  src?: string;
  name: string;
  size: 'sm' | 'md' | 'lg';
}) {
  const box =
    size === 'sm' ? 'size-8 text-xs' : size === 'md' ? 'size-10 text-sm' : 'size-12 text-base';

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className={cx(
          'shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] object-cover',
          box,
        )}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--primary)]/15 font-semibold text-[var(--primary)]',
        box,
      )}
    >
      {initials(name)}
    </span>
  );
}

export function Testimonial({
  quote,
  author,
  role,
  company,
  avatar,
  rating,
  logo,
  href,
  variant = 'card',
  className = '',
  ...props
}: TestimonialProps) {
  const byline = [role, company].filter(Boolean).join(', ');
  const quoteBody = href ? (
    <a
      href={href}
      className="rounded-[var(--radius-sm)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
    >
      {quote}
    </a>
  ) : (
    quote
  );

  if (variant === 'compact') {
    return (
      <figure className={cx('flex min-w-0 items-center gap-3', className)} {...props}>
        <Avatar src={avatar} name={author} size="sm" />
        <div className="min-w-0 flex-1">
          <blockquote className="line-clamp-1 text-sm leading-snug text-[var(--foreground)]">
            {quoteBody}
          </blockquote>
          <figcaption className="truncate text-xs text-[var(--muted)]">
            {author}
            {byline ? \` \u2014 \${byline}\` : ''}
          </figcaption>
        </div>
        {logo ? <span className="shrink-0 [&_svg]:h-5">{logo}</span> : null}
      </figure>
    );
  }

  if (variant === 'quote') {
    return (
      <figure
        className={cx('mx-auto flex max-w-2xl flex-col items-center gap-4 text-center', className)}
        {...props}
      >
        {rating ? <Stars rating={rating} /> : <QuoteMark className="size-8" />}
        <blockquote className="text-xl font-medium leading-snug text-balance text-[var(--foreground)] sm:text-2xl">
          {quoteBody}
        </blockquote>
        <figcaption className="flex flex-wrap items-center justify-center gap-3">
          <Avatar src={avatar} name={author} size="md" />
          <span className="min-w-0 text-start">
            <span className="block text-sm font-semibold text-[var(--foreground)]">{author}</span>
            {byline ? (
              <span className="block text-xs text-[var(--muted)]">{byline}</span>
            ) : null}
          </span>
          {logo ? <span className="ms-2 shrink-0 [&_svg]:h-6">{logo}</span> : null}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure
      className={cx(
        'relative flex min-w-0 flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)]',
        className,
      )}
      {...props}
    >
      {rating ? <Stars rating={rating} /> : <QuoteMark />}

      <blockquote className="text-sm leading-relaxed text-[var(--foreground)] sm:text-base">
        {quoteBody}
      </blockquote>

      <figcaption className="mt-auto flex items-center gap-3">
        <Avatar src={avatar} name={author} size="md" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[var(--foreground)]">{author}</p>
          {byline ? <p className="truncate text-xs text-[var(--muted)]">{byline}</p> : null}
        </div>
        {logo ? <span className="ms-auto shrink-0 [&_svg]:h-6">{logo}</span> : null}
      </figcaption>
    </figure>
  );
}

export default Testimonial;
`,jsx:`/**
 * testimonial \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
import { cx } from "@/lib/ui/props";
function initials(name = "") {
  return name.trim().split(/\\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");
}
function Stars({ rating }) {
  const value = Math.max(0, Math.min(5, Math.round(rating)));
  return <span
    role="img"
    aria-label={\`Rated \${value} out of 5\`}
    className="inline-flex items-center gap-0.5"
  >
      {Array.from({ length: 5 }, (_, i) => <svg
    key={i}
    viewBox="0 0 24 24"
    aria-hidden="true"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinejoin="round"
    className={cx(
      "size-4",
      i < value ? "fill-[var(--warning)] text-[var(--warning)]" : "fill-none text-[var(--border-strong)]"
    )}
  >
          <path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.8 6.2 20.8l1.1-6.4L2.6 9.8l6.5-.9L12 3Z" />
        </svg>)}
    </span>;
}
function QuoteMark({ className = "" }) {
  return <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="currentColor"
    className={cx("size-5 text-[var(--primary)]", className)}
  >
      <path d="M9.5 5C6.5 6.6 5 9.3 5 13v6h6v-6H8c0-2.2.8-3.9 2.4-5L9.5 5Zm9 0C15.5 6.6 14 9.3 14 13v6h6v-6h-3c0-2.2.8-3.9 2.4-5L18.5 5Z" />
    </svg>;
}
function Avatar({
  src,
  name,
  size
}) {
  const box = size === "sm" ? "size-8 text-xs" : size === "md" ? "size-10 text-sm" : "size-12 text-base";
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className={cx(
          "shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] object-cover",
          box
        )}
      />
    );
  }
  return <span
    aria-hidden="true"
    className={cx(
      "inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--primary)]/15 font-semibold text-[var(--primary)]",
      box
    )}
  >
      {initials(name)}
    </span>;
}
function Testimonial({
  quote,
  author,
  role,
  company,
  avatar,
  rating,
  logo,
  href,
  variant = "card",
  className = "",
  ...props
}) {
  const byline = [role, company].filter(Boolean).join(", ");
  const quoteBody = href ? <a
    href={href}
    className="rounded-[var(--radius-sm)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
  >
      {quote}
    </a> : quote;
  if (variant === "compact") {
    return <figure className={cx("flex min-w-0 items-center gap-3", className)} {...props}>
        <Avatar src={avatar} name={author} size="sm" />
        <div className="min-w-0 flex-1">
          <blockquote className="line-clamp-1 text-sm leading-snug text-[var(--foreground)]">
            {quoteBody}
          </blockquote>
          <figcaption className="truncate text-xs text-[var(--muted)]">
            {author}
            {byline ? \` \\u2014 \${byline}\` : ""}
          </figcaption>
        </div>
        {logo ? <span className="shrink-0 [&_svg]:h-5">{logo}</span> : null}
      </figure>;
  }
  if (variant === "quote") {
    return <figure
      className={cx("mx-auto flex max-w-2xl flex-col items-center gap-4 text-center", className)}
      {...props}
    >
        {rating ? <Stars rating={rating} /> : <QuoteMark className="size-8" />}
        <blockquote className="text-xl font-medium leading-snug text-balance text-[var(--foreground)] sm:text-2xl">
          {quoteBody}
        </blockquote>
        <figcaption className="flex flex-wrap items-center justify-center gap-3">
          <Avatar src={avatar} name={author} size="md" />
          <span className="min-w-0 text-start">
            <span className="block text-sm font-semibold text-[var(--foreground)]">{author}</span>
            {byline ? <span className="block text-xs text-[var(--muted)]">{byline}</span> : null}
          </span>
          {logo ? <span className="ms-2 shrink-0 [&_svg]:h-6">{logo}</span> : null}
        </figcaption>
      </figure>;
  }
  return <figure
    className={cx(
      "relative flex min-w-0 flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)]",
      className
    )}
    {...props}
  >
      {rating ? <Stars rating={rating} /> : <QuoteMark />}

      <blockquote className="text-sm leading-relaxed text-[var(--foreground)] sm:text-base">
        {quoteBody}
      </blockquote>

      <figcaption className="mt-auto flex items-center gap-3">
        <Avatar src={avatar} name={author} size="md" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[var(--foreground)]">{author}</p>
          {byline ? <p className="truncate text-xs text-[var(--muted)]">{byline}</p> : null}
        </div>
        {logo ? <span className="ms-auto shrink-0 [&_svg]:h-6">{logo}</span> : null}
      </figcaption>
    </figure>;
}
var stdin_default = Testimonial;
export {
  Testimonial,
  stdin_default as default
};
`,angular:`import { Component, computed, input } from '@angular/core';

type Variant = 'card' | 'quote' | 'compact';

@Component({
  selector: 'uif-testimonial',
  standalone: true,
  template: \`
    <figure [class]="classes()">
      @if (rating() && variant() !== 'compact') {
        <span
          role="img"
          [attr.aria-label]="'Rated ' + stars() + ' out of 5'"
          class="order-1 inline-flex items-center gap-0.5"
        >
          @for (i of starRange; track i) {
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linejoin="round"
              [class]="starClass(i)"
            >
              <path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.8 6.2 20.8l1.1-6.4L2.6 9.8l6.5-.9L12 3Z" />
            </svg>
          }
        </span>
      }

      <blockquote [class]="quoteClass()">
        @if (href()) {
          <a
            [href]="href()"
            class="rounded-[var(--radius-sm)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
          >
            {{ quote() }}
          </a>
        } @else {
          {{ quote() }}
        }
      </blockquote>

      <figcaption [class]="captionClass()">
        <span
          aria-hidden="true"
          class="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--primary)]/15 text-sm font-semibold text-[var(--primary)]"
        >
          {{ initials() }}
        </span>
        <span class="min-w-0">
          <span class="block truncate text-sm font-semibold text-[var(--foreground)]">{{ author() }}</span>
          @if (byline()) {
            <span class="block truncate text-xs text-[var(--muted)]">{{ byline() }}</span>
          }
        </span>
        <span class="ms-auto shrink-0"><ng-content select="[testimonial-logo]" /></span>
      </figcaption>
    </figure>
  \`,
})
export class TestimonialComponent {
  readonly quote = input.required<string>();
  readonly author = input.required<string>();
  readonly role = input('');
  readonly company = input('');
  readonly rating = input(0);
  readonly href = input('');
  readonly variant = input<Variant>('card');
  /** Extra utility classes appended last, so they win. */
  readonly extraClass = input('');

  readonly starRange = [0, 1, 2, 3, 4];
  readonly stars = computed(() => Math.max(0, Math.min(5, Math.round(this.rating()))));
  readonly byline = computed(() => [this.role(), this.company()].filter(Boolean).join(', '));
  readonly initials = computed(() =>
    this.author()
      .trim()
      .split(/\\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join(''),
  );

  readonly classes = computed(() =>
    [
      this.variant() === 'card'
        ? 'relative flex min-w-0 flex-col gap-4 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)]'
        : this.variant() === 'quote'
          ? 'mx-auto flex max-w-2xl flex-col items-center gap-4 text-center'
          : 'flex min-w-0 items-center gap-3',
      this.extraClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );

  readonly quoteClass = computed(() =>
    this.variant() === 'quote'
      ? 'order-2 text-xl font-medium leading-snug text-balance text-[var(--foreground)] sm:text-2xl'
      : this.variant() === 'compact'
        ? 'order-2 line-clamp-1 min-w-0 flex-1 text-sm leading-snug text-[var(--foreground)]'
        : 'order-2 text-sm leading-relaxed text-[var(--foreground)] sm:text-base',
  );

  readonly captionClass = computed(() =>
    this.variant() === 'compact'
      ? 'order-1 flex shrink-0 items-center gap-3'
      : this.variant() === 'quote'
        ? 'order-3 flex flex-wrap items-center justify-center gap-3'
        : 'order-3 mt-auto flex items-center gap-3',
  );

  starClass(i: number): string {
    return i < this.stars()
      ? 'size-4 fill-[var(--warning)] text-[var(--warning)]'
      : 'size-4 fill-none text-[var(--border-strong)]';
  }
}
`,tsxFile:"components/ui/testimonial.tsx",jsxFile:"lib/generated/js/testimonial.jsx",angularFile:"registry/angular/testimonial.component.ts"},"text-input":{tsx:`'use client';

import * as React from 'react';

import { Field, fieldClasses, type FieldSize } from './field';
import {
  applyTransform,
  onlyAlpha,
  onlyAlphaNumeric,
  onlyDigits,
  type InputTransform,
} from './input-utils';

export type AllowedCharacters = 'any' | 'alpha' | 'alphanumeric' | 'digits';

export interface TextInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'onChange' | 'value' | 'defaultValue' | 'size'
  > {
  label?: string;
  hint?: string;
  error?: string;
  /** Shows the error styling and sets aria-invalid without a message. */
  invalid?: boolean;

  value?: string;
  defaultValue?: string;
  /** Receives the cleaned, transformed value on every keystroke. */
  onValueChange?: (value: string) => void;

  /** Drops characters that are not allowed as the user types. */
  allowed?: AllowedCharacters;
  /** Keeps spaces when \`allowed\` is "alpha" or "alphanumeric". */
  allowSpaces?: boolean;
  /** Casing applied on every keystroke, e.g. "capitalize-words" for names. */
  transform?: InputTransform;

  maxLength?: number;
  /** Shows "12 / 60" under the field when \`maxLength\` is set. */
  showCount?: boolean;
  /** Adds a clear button once there is a value. */
  clearable?: boolean;

  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  size?: FieldSize;
}

/**
 * Text field with character filtering, casing transforms, a counter and a
 * clear button. Filtering happens on input, so the value a consumer receives
 * is always clean \u2014 no separate validation step for the obvious cases.
 */
export function TextInput({
  label,
  hint,
  error,
  invalid = false,
  value,
  defaultValue = '',
  onValueChange,
  allowed = 'any',
  allowSpaces = true,
  transform = 'none',
  maxLength,
  showCount = false,
  clearable = false,
  startIcon,
  endIcon,
  size = 'md',
  className = '',
  id,
  disabled,
  required,
  ...props
}: TextInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  function clean(raw: string): string {
    let next = raw;

    switch (allowed) {
      case 'alpha':
        next = onlyAlpha(next, allowSpaces);
        break;
      case 'alphanumeric':
        next = onlyAlphaNumeric(next);
        break;
      case 'digits':
        next = onlyDigits(next);
        break;
      default:
        break;
    }

    next = applyTransform(next, transform);
    if (typeof maxLength === 'number') next = next.slice(0, maxLength);
    return next;
  }

  // A defaultValue is cleaned once on mount, so a prefilled "vivek chaudhary"
  // shows as "Vivek Chaudhary" instead of contradicting the transform.
  const [internal, setInternal] = React.useState(() => clean(defaultValue));
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const next = clean(event.target.value);
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  }

  const hasError = Boolean(error) || invalid;
  const isDisabled = Boolean(disabled);

  return (
    <Field
      label={label}
      hint={hint}
      error={error}
      htmlFor={inputId}
      required={required}
      messageId={\`\${inputId}-message\`}
    >
      <div className="relative flex items-center">
        {startIcon ? (
          <span className="pointer-events-none absolute left-3 flex text-[var(--muted)]">
            {startIcon}
          </span>
        ) : null}

        <input
          id={inputId}
          value={current}
          onChange={handleChange}
          disabled={isDisabled}
          aria-invalid={hasError || undefined}
          aria-describedby={error || (!label && hint) ? \`\${inputId}-message\` : undefined}
          required={required}
          maxLength={maxLength}
          className={fieldClasses(hasError, size, [
            startIcon ? 'pl-10' : '',
            endIcon || clearable ? 'pr-10' : '',
            className,
          ].join(' '))}
          {...props}
        />

        {clearable && current && !isDisabled ? (
          <button
            type="button"
            aria-label="Clear"
            onClick={() => {
              if (!isControlled) setInternal('');
              onValueChange?.('');
            }}
            className="absolute right-3 flex size-5 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-3.5" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        ) : endIcon ? (
          <span className="absolute right-3 flex text-[var(--muted)]">{endIcon}</span>
        ) : null}
      </div>

      {showCount && typeof maxLength === 'number' ? (
        <p className="text-right text-[11px] tabular-nums text-[var(--muted)]">
          {current.length} / {maxLength}
        </p>
      ) : null}
    </Field>
  );
}

export default TextInput;
`,jsx:`/**
 * text-input \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import * as React from "react";
import { Field, fieldClasses } from "./field";
import {
  applyTransform,
  onlyAlpha,
  onlyAlphaNumeric,
  onlyDigits
} from "./input-utils";
function TextInput({
  label,
  hint,
  error,
  invalid = false,
  value,
  defaultValue = "",
  onValueChange,
  allowed = "any",
  allowSpaces = true,
  transform = "none",
  maxLength,
  showCount = false,
  clearable = false,
  startIcon,
  endIcon,
  size = "md",
  className = "",
  id,
  disabled,
  required,
  ...props
}) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  function clean(raw) {
    let next = raw;
    switch (allowed) {
      case "alpha":
        next = onlyAlpha(next, allowSpaces);
        break;
      case "alphanumeric":
        next = onlyAlphaNumeric(next);
        break;
      case "digits":
        next = onlyDigits(next);
        break;
      default:
        break;
    }
    next = applyTransform(next, transform);
    if (typeof maxLength === "number") next = next.slice(0, maxLength);
    return next;
  }
  const [internal, setInternal] = React.useState(() => clean(defaultValue));
  const isControlled = value !== void 0;
  const current = isControlled ? value : internal;
  function handleChange(event) {
    const next = clean(event.target.value);
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  }
  const hasError = Boolean(error) || invalid;
  const isDisabled = Boolean(disabled);
  return <Field
    label={label}
    hint={hint}
    error={error}
    htmlFor={inputId}
    required={required}
    messageId={\`\${inputId}-message\`}
  >
      <div className="relative flex items-center">
        {startIcon ? <span className="pointer-events-none absolute left-3 flex text-[var(--muted)]">
            {startIcon}
          </span> : null}

        <input
    id={inputId}
    value={current}
    onChange={handleChange}
    disabled={isDisabled}
    aria-invalid={hasError || void 0}
    aria-describedby={error || !label && hint ? \`\${inputId}-message\` : void 0}
    required={required}
    maxLength={maxLength}
    className={fieldClasses(hasError, size, [
      startIcon ? "pl-10" : "",
      endIcon || clearable ? "pr-10" : "",
      className
    ].join(" "))}
    {...props}
  />

        {clearable && current && !isDisabled ? <button
    type="button"
    aria-label="Clear"
    onClick={() => {
      if (!isControlled) setInternal("");
      onValueChange?.("");
    }}
    className="absolute right-3 flex size-5 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
  >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-3.5" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button> : endIcon ? <span className="absolute right-3 flex text-[var(--muted)]">{endIcon}</span> : null}
      </div>

      {showCount && typeof maxLength === "number" ? <p className="text-right text-[11px] tabular-nums text-[var(--muted)]">
          {current.length} / {maxLength}
        </p> : null}
    </Field>;
}
var stdin_default = TextInput;
export {
  TextInput,
  stdin_default as default
};
`,angular:`import { Component, computed, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

type Allowed = 'any' | 'alpha' | 'alphanumeric' | 'digits';
type Transform = 'none' | 'upper' | 'lower' | 'capitalize-words' | 'trim';

const onlyDigits = (v: string) => v.replace(/\\D+/g, '');
const onlyAlpha = (v: string, spaces: boolean) =>
  (spaces ? v.replace(/[^A-Za-z\\s]+/g, '') : v.replace(/[^A-Za-z]+/g, '')).replace(/\\s{2,}/g, ' ');
const onlyAlphaNumeric = (v: string) => v.replace(/[^A-Za-z0-9\\s]+/g, '').replace(/\\s{2,}/g, ' ');
const capitalizeWords = (v: string) =>
  v
    .toLowerCase()
    .replace(/\\s+/g, ' ')
    .replace(/(^|\\s)([a-z])/g, (_m, s: string, l: string) => s + l.toUpperCase());

const applyTransform = (v: string, transform: Transform) => {
  switch (transform) {
    case 'upper': return v.toUpperCase();
    case 'lower': return v.toLowerCase();
    case 'capitalize-words': return capitalizeWords(v);
    case 'trim': return v.trimStart();
    default: return v;
  }
};

@Component({
  selector: 'uif-text-input',
  standalone: true,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => TextInputComponent), multi: true },
  ],
  template: \`
    <div class="space-y-2">
      @if (label()) {
        <label [attr.for]="inputId" class="flex items-center justify-between gap-3 text-sm font-medium text-[var(--foreground)]">
          <span>
            {{ label() }}
            @if (required()) { <span class="ml-1 text-[var(--danger)]" aria-hidden="true">*</span> }
          </span>
          @if (hint()) { <span class="text-xs font-normal text-[var(--muted)]">{{ hint() }}</span> }
        </label>
      }

      <div class="relative flex items-center">
        <input
          [id]="inputId"
          [class]="classes()"
          [value]="value()"
          [attr.placeholder]="placeholder()"
          [attr.maxlength]="maxLength() || null"
          [disabled]="isDisabled()"
          [attr.aria-invalid]="error() ? true : null"
          (input)="onInput($event)"
          (blur)="onTouched()"
        />
        @if (clearable() && value() && !isDisabled()) {
          <button
            type="button"
            aria-label="Clear"
            class="absolute right-3 flex size-5 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
            (click)="clear()"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="size-3.5" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        }
      </div>

      @if (error()) {
        <p class="text-xs text-[var(--danger)]" role="alert">{{ error() }}</p>
      } @else if (!label() && hint()) {
        <p class="text-xs text-[var(--muted)]">{{ hint() }}</p>
      }

      @if (showCount() && maxLength()) {
        <p class="text-right text-[11px] tabular-nums text-[var(--muted)]">{{ value().length }} / {{ maxLength() }}</p>
      }
    </div>
  \`,
})
export class TextInputComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly hint = input('');
  readonly error = input('');
  readonly placeholder = input('');
  readonly allowed = input<Allowed>('any');
  readonly allowSpaces = input(true);
  readonly transform = input<Transform>('none');
  readonly maxLength = input(0);
  readonly showCount = input(false);
  readonly clearable = input(false);
  readonly required = input(false);

  readonly value = signal('');
  readonly isDisabled = signal(false);
  readonly inputId = \`uif-text-\${Math.random().toString(36).slice(2, 9)}\`;

  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  readonly classes = computed(() =>
    [
      'w-full rounded-xl border bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60',
      this.error()
        ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
        : 'border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30',
      this.clearable() ? 'pr-10' : '',
    ].join(' '),
  );

  onInput(event: Event): void {
    let next = (event.target as HTMLInputElement).value;

    switch (this.allowed()) {
      case 'alpha': next = onlyAlpha(next, this.allowSpaces()); break;
      case 'alphanumeric': next = onlyAlphaNumeric(next); break;
      case 'digits': next = onlyDigits(next); break;
      default: break;
    }

    next = applyTransform(next, this.transform());
    if (this.maxLength()) next = next.slice(0, this.maxLength());

    (event.target as HTMLInputElement).value = next;
    this.value.set(next);
    this.onChange(next);
  }

  clear(): void {
    this.value.set('');
    this.onChange('');
  }

  writeValue(value: string | null): void { this.value.set(value ?? ''); }
  registerOnChange(fn: (value: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.isDisabled.set(isDisabled); }
}
`,tsxFile:"components/ui/text-input.tsx",jsxFile:"lib/generated/js/text-input.jsx",angularFile:"registry/angular/text-input.component.ts"},textarea:{tsx:`import * as React from 'react';

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export function Textarea({
  invalid = false,
  className = '',
  rows = 4,
  ...props
}: TextareaProps) {
  const tone = invalid
    ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
    : 'border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30';

  return (
    <textarea
      rows={rows}
      aria-invalid={invalid || undefined}
      className={[
        'w-full resize-y rounded-xl border bg-[var(--surface)] px-4 py-3 text-sm leading-relaxed text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60',
        tone,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export default Textarea;
`,jsx:`/**
 * textarea \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
function Textarea({
  invalid = false,
  className = "",
  rows = 4,
  ...props
}) {
  const tone = invalid ? "border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30" : "border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30";
  return <textarea
    rows={rows}
    aria-invalid={invalid || void 0}
    className={[
      "w-full resize-y rounded-xl border bg-[var(--surface)] px-4 py-3 text-sm leading-relaxed text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",
      tone,
      className
    ].filter(Boolean).join(" ")}
    {...props}
  />;
}
var stdin_default = Textarea;
export {
  Textarea,
  stdin_default as default
};
`,angular:`import { Component, computed, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'uif-textarea',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextareaComponent),
      multi: true,
    },
  ],
  template: \`
    <textarea
      [class]="classes()"
      [rows]="rows()"
      [value]="value()"
      [disabled]="isDisabled()"
      [attr.placeholder]="placeholder()"
      [attr.aria-invalid]="invalid() || null"
      (input)="onInput($event)"
      (blur)="onTouched()"
    ></textarea>
  \`,
})
export class TextareaComponent implements ControlValueAccessor {
  readonly placeholder = input('');
  readonly rows = input(4);
  readonly invalid = input(false);

  readonly value = signal('');
  readonly isDisabled = signal(false);

  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  readonly classes = computed(() =>
    [
      'w-full resize-y rounded-xl border bg-[var(--surface)] px-4 py-3 text-sm leading-relaxed text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60',
      this.invalid()
        ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
        : 'border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30',
    ].join(' '),
  );

  onInput(event: Event): void {
    const next = (event.target as HTMLTextAreaElement).value;
    this.value.set(next);
    this.onChange(next);
  }

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }
}
`,tsxFile:"components/ui/textarea.tsx",jsxFile:"lib/generated/js/textarea.jsx",angularFile:"registry/angular/textarea.component.ts"},tooltip:{tsx:`import * as React from 'react';

export type TooltipSide = 'top' | 'bottom' | 'left' | 'right';

const positions: Record<TooltipSide, string> = {
  top: 'bottom-full left-1/2 mb-2 -translate-x-1/2',
  bottom: 'top-full left-1/2 mt-2 -translate-x-1/2',
  left: 'right-full top-1/2 mr-2 -translate-y-1/2',
  right: 'left-full top-1/2 ml-2 -translate-y-1/2',
};

export interface TooltipProps {
  /** Tooltip text. Keep it short \u2014 one line. */
  label: string;
  side?: TooltipSide;
  children: React.ReactElement;
  className?: string;
}

/**
 * CSS-only tooltip: shows on hover and on keyboard focus, no JavaScript
 * state and no portal. Wrap any focusable element.
 */
export function Tooltip({ label, side = 'top', children, className = '' }: TooltipProps) {
  return (
    <span className={['group relative inline-flex', className].filter(Boolean).join(' ')}>
      {children}
      <span
        role="tooltip"
        className={[
          'pointer-events-none absolute z-40 w-max max-w-64 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1.5 text-xs font-medium text-[var(--foreground)] opacity-0 shadow-md transition-opacity duration-150',
          'group-hover:opacity-100 group-focus-within:opacity-100',
          positions[side],
        ].join(' ')}
      >
        {label}
      </span>
    </span>
  );
}

export default Tooltip;
`,jsx:`/**
 * tooltip \u2014 JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
const positions = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2"
};
function Tooltip({ label, side = "top", children, className = "" }) {
  return <span className={["group relative inline-flex", className].filter(Boolean).join(" ")}>
      {children}
      <span
    role="tooltip"
    className={[
      "pointer-events-none absolute z-40 w-max max-w-64 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1.5 text-xs font-medium text-[var(--foreground)] opacity-0 shadow-md transition-opacity duration-150",
      "group-hover:opacity-100 group-focus-within:opacity-100",
      positions[side]
    ].join(" ")}
  >
        {label}
      </span>
    </span>;
}
var stdin_default = Tooltip;
export {
  Tooltip,
  stdin_default as default
};
`,angular:`import { Directive, HostBinding, Input } from '@angular/core';

/**
 * CSS-only tooltip: shows on hover and on keyboard focus.
 * Usage: \`<button [uifTooltip]="'Delete project'" uifTooltipSide="bottom">\u2026</button>\`
 */
@Directive({
  selector: '[uifTooltip]',
  standalone: true,
  host: {
    class: 'group relative inline-flex',
  },
})
export class TooltipDirective {
  @Input({ required: true }) uifTooltip = '';
  @Input() uifTooltipSide: 'top' | 'bottom' | 'left' | 'right' = 'top';

  @HostBinding('attr.aria-label')
  get ariaLabel(): string {
    return this.uifTooltip;
  }
}
`,tsxFile:"components/ui/tooltip.tsx",jsxFile:"lib/generated/js/tooltip.jsx",angularFile:"registry/angular/tooltip.directive.ts"}};var Ya={readme:`# UI Farm

A component library you own: source files for React, Next.js and Angular that you add to
your project instead of installing as a package.

UI Farm is not a package you install. It is a set of single-file components and a
documentation site: you open a component, take its source file, and add it to your own
project. From that moment the code is yours \u2014 edit it, extend it, delete the parts you
do not use. There is no runtime dependency, no version to keep in sync, and no breaking
release that can break your layout.

**63 components \xB7 189 source files \xB7 0 dependencies \xB7 a Studio that configures every one of them.**

**Live site:** <https://chaudharyvivek1.github.io/ui-farm/> \u2014 the landing page, a live showcase of all
63 components and the documentation, as one static site. It is built from this repository by \`docs/\`
(see [The static site](#the-static-site)).

The Next.js docs site runs locally with \`npm run dev\` and
[http://localhost:3000](http://localhost:3000).

---

## What is in the box

Every component ships in three variants, shown as tabs on its documentation page:

| Variant | File | Notes |
| --- | --- | --- |
| React + TypeScript | \`components/ui/<name>.tsx\` | Source of truth. Typed props, no \`any\`. |
| React + JavaScript | \`lib/generated/js/<name>.jsx\` | Generated from the TS source by esbuild, so the two cannot drift. |
| Angular + TypeScript | \`registry/angular/<name>.component.ts\` | Standalone component, signals, \`input()\` / \`model()\`, \`ControlValueAccessor\` for form controls. |

Styling is Tailwind utility classes that reference CSS variables
(\`--primary\`, \`--surface\`, \`--border\`, \u2026). That is what lets the same markup work in
React and in Angular, and what makes dark and light mode switch without a re-render.

---

## Four styling systems

| System | Use it with | Copy |
| --- | --- | --- |
| Tailwind CSS | React, Next.js, Angular components | nothing beyond \`theme.css\` |
| Plain CSS | EJS templates, plain HTML, any server-rendered app | \`registry/css/ui-farm.css\` |
| Bootstrap 5 | existing Bootstrap apps | \`registry/bootstrap/ui-farm-bootstrap.css\` |
| Material UI | React apps already on MUI | \`registry/mui/theme.ts\` |

All four read the same token names, so the colours match across a page that mixes them.
Each component page has a switch for the four systems: choose one and it lists the exact
class (or MUI component) for every element of that component, with a copy button per row.

## Server-rendered templates (EJS)

\`registry/ejs/\` holds sixteen partials for Express: layout, nav, footer, page header,
breadcrumbs, button, badge, card, alert, field (text/number/currency/phone/password/
select/textarea), table, pagination, menu, modal, stats and empty state. Each takes
locals with defaults, so you include one partial instead of rewriting markup. They use
the plain-CSS build and need no client JavaScript \u2014 the menu is a \`<details>\` element
and the modal is a native \`<dialog>\`. See \`registry/ejs/README.md\` for the locals
reference and \`registry/ejs/example/\` for a runnable Express app.

## Components

| Category | Components |
| --- | --- |
| Foundation | Button, Badge, Card, Avatar, Separator |
| Layout | Sidebar, Navbar, Footer, Container, Page Header, Breadcrumbs |
| Forms | Input, Text Input, Number Input, Currency Input, Phone Input, Password Input, Textarea, Select, Switch, Checkbox, Label, Slider, Range Slider, Combobox, Radio Group, File Upload, OTP Input, Date Picker, Tag Input, Rating |
| Feedback | Alert, Dialog, Tooltip, Progress, Skeleton, Toast, Popover, Drawer, Empty State, Spinner |
| Navigation | Accordion, Tabs, Dropdown Menu, Pagination, Stepper, Timeline, Command Palette |
| Data | Table, Data Table, Stat Card, List, Description List, Tree View |
| Media | Carousel, Lightbox |
| Chat | Chat Box, Message Bubble, Chat Widget |
| Marketing | Hero, Pricing Card, Feature Grid, Testimonial |

Each documentation page contains a live preview, the three code variants with a copy
button, a props table, "when to use it" guidance and the accessibility behaviour.

## The Studio

Every component is also configurable from a control panel: \`/studio\` lists them all,
\`/studio/<slug>\` shows the props as sliders, switches, selects and JSON boxes beside a
live preview. Copy the usage snippet, or copy the whole source file with your values
baked into its defaults; the configuration travels in the URL hash and named presets are
saved in localStorage. The controls are derived from each component's props type by
\`scripts/gen-controls.mjs\`. See [\`docs/STUDIO.md\`](docs/STUDIO.md).

---

## Quick start

\`\`\`bash
# 1. install the docs site dependencies
npm install

# 2. generate the JavaScript variants from the TypeScript source
npm run sync

# 3. run the documentation site
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000), pick a component, and copy the
variant you need into your project.

To use a component in your own app you need two things:

1. **The theme tokens** \u2014 copy \`registry/theme.css\` into your project and import it
   after Tailwind.
2. **The component file** \u2014 save it at \`components/ui/<name>.tsx\` (or the Angular
   equivalent under your \`src/app/ui/\` folder).

Interactive components (Avatar, Switch, Checkbox, Accordion, Tabs, Dialog) carry a
\`'use client'\` directive in their own file. Everything else is a pure function of its
props and works in Server Components.

---

## Requirements

- Node.js 18.18+ (Node 20+ recommended)
- React 19 or Next.js 15+ for the React variants
- Angular 18+ for the Angular variants
- Tailwind CSS v4, or v3.4+ \u2014 every class used is supported by both

---

## Repository structure

\`\`\`
app/
  layout.tsx                     root layout, metadata, pre-paint theme script
  page.tsx                       landing page
  globals.css                    Tailwind import + design tokens + code-block themes
  docs/
    layout.tsx                   sidebar + content shell
    page.tsx                     introduction
    installation/page.tsx        install guide (React, Next.js, Angular)
    theming/page.tsx             token reference and dark-mode wiring
    components/page.tsx          component index
    components/[slug]/page.tsx   one page per component
components/
  ui/                            the library \u2014 TypeScript source of truth
  site/                          documentation chrome (header, sidebar, demos, code tabs)
lib/
  registry.ts                    GENERATED from registry/components/*.json \u2014 do not edit
  snippets.ts                    loads and highlights the three code variants
  highlight.ts                   Shiki, dual light/dark theme
  usage.ts                       short usage example per component
  generated/js/                  JavaScript variants (generated \u2014 do not edit)
  ui/
    tokens.ts                    the shared scales (radius, height, padding, gap, elevation, tone)
    props.ts                     cx(), vars() and the tokens \u2014 the props contract helpers
  studio/
    schema.ts                    Control and StudioSchema types
    controls.generated.ts        one Control[] per component (generated \u2014 do not edit)
    overrides.ts                 corrections to the generated controls, keyed slug.prop
    codegen.ts                   serializeProps, buildUsage, bakeDefaults
    presets.ts                   URL hash codec + localStorage presets
    samples.ts                   starting data for every json control
components/
  studio/                        the Studio shell: panel, canvas, code output, previews
registry/
  components/<slug>.json         the registry entry for one component (props, a11y, presets)
  angular/                       Angular standalone components
  ejs/                           Express + EJS partials, layout and example app
  css/ui-farm.css                plain-CSS build (semantic uif-* classes)
  bootstrap/ui-farm-bootstrap.css  maps the tokens onto Bootstrap 5 variables
  mui/theme.ts                   Material UI theme built from the same palette
  theme.css                      the token file consumers copy
scripts/
  build-snippets.mjs             TSX \u2192 JSX via esbuild
  build-registry.mjs             registry/components/*.json \u2192 lib/registry.ts
  gen-controls.mjs               props types \u2192 lib/studio/controls.generated.ts
  check.mjs                      contrast, raw hex, registry completeness
tests/                           unit tests for the Studio codegen and presets
docs/
  index.html, assets/            the static site (GitHub Pages) \u2014 see "The static site"
  site-src/, scripts/, package.json   its source and build
\`\`\`

---

## How the JavaScript variants stay in sync

\`components/ui/*.tsx\` is the only source. \`npm run sync\` runs esbuild over each file
with the \`tsx\` loader and \`jsx: preserve\`, strips the types and writes the result to
\`lib/generated/js/\`. The docs site reads both files at build time, so what you see in
the JavaScript tab is exactly the TypeScript file minus its types.

\`npm run build\` runs \`sync\` first, so a stale JS snippet cannot be deployed.

**Do not edit files in \`lib/generated/js/\` by hand** \u2014 they are overwritten.

---

## Theming

Dark is the default; light is opt-in via \`data-theme="light"\` on \`<html>\`. All tokens
live in one block in \`registry/theme.css\`:

\`\`\`css
:root {
  --background: #020817;
  --foreground: #f8fafc;
  --surface: #0f172a;
  --surface-muted: #1e293b;
  --border: rgba(148, 163, 184, 0.15);
  --primary: #3b82f6;
  --accent: #14b8a6;
  /* \u2026 */
}
\`\`\`

Override \`--primary\` and \`--primary-foreground\` in your own stylesheet and every
button, link, focus ring, badge and progress bar follows \u2014 no component edits.

Because colours come from variables rather than \`dark:\` variants, you do **not** need
\`darkMode: 'class'\` in \`tailwind.config\`, and a component behaves the same in both
themes.

See [\`docs/THEMING.md\`](docs/THEMING.md) for the full token table.

---

## Adding a component

1. Create \`components/ui/<name>.tsx\` \u2014 plain function components, Tailwind classes,
   \`...props\` spread onto the root element, the CSS-variable bridge for style/scale/shape props.
2. Add \`registry/components/<name>.json\` (summary, props, accessibility notes, Angular
   file name) and run \`npm run registry\`.
3. Add the Angular version at \`registry/angular/<name>.component.ts\`.
4. Add \`components/site/demos/<name>.tsx\` (a default \`Demo\` and a named \`Preview\` for the
   Studio) and a short example to \`lib/usage.ts\`.
5. Run \`npm run studio:controls\`, then \`npm run sync && npm run check && npm run dev\`.

See [\`docs/ADDING-A-COMPONENT.md\`](docs/ADDING-A-COMPONENT.md) for the conventions
these files follow.

---

## Accessibility

The components are built on native elements wherever possible \u2014 real \`<button>\`,
\`<input>\`, \`<select>\`, \`<table>\` \u2014 so keyboard behaviour, form submission and screen
reader semantics come from the browser rather than from hand-written ARIA.

Concretely: visible \`focus-visible\` rings on every interactive element,
\`aria-expanded\` on accordions, \`role="switch"\` with \`aria-checked\` on switches,
\`role="progressbar"\` with the value range on progress bars, \`role="dialog"\` with
\`aria-modal\` and a labelled title on dialogs, and \`prefers-reduced-motion\` respected
globally. Each component page lists its own accessibility notes, including the known
limitations.

---

## Scripts

| Script | What it does |
| --- | --- |
| \`npm run dev\` | Start the documentation site on port 3000 |
| \`npm run sync\` | Regenerate the JavaScript variants from the TypeScript source |
| \`npm run build\` | \`sync\`, then a production build of the docs site |
| \`npm start\` | Serve the production build |
| \`npm run registry\` | Rebuild \`lib/registry.ts\` from \`registry/components/*.json\` |
| \`npm run studio:controls\` | Rebuild the Studio's control schema from the props types |
| \`npm run check\` | Contrast pairs, raw hex values, registry completeness |
| \`npm test\` | Unit tests for the Studio codegen and preset codec |

---

## The static site

\`docs/\` holds a second, static front door to the same library \u2014 what
<https://chaudharyvivek1.github.io/ui-farm/> serves.

| | |
|---|---|
| ![Landing](docs/screenshots/landing.png) | ![Components](docs/screenshots/components.png) |
| ![Component page](docs/screenshots/component.png) | ![Docs](docs/screenshots/docs.png) |
 It is not a copy of the components: the build reads
\`components/ui/*.tsx\`, \`lib/generated/js/*.jsx\`, \`registry/angular/*.ts\`, \`lib/registry.ts\`,
\`components/site/demos.tsx\` and the markdown in \`docs/\`, and bundles them into \`docs/assets/app.js\` +
\`docs/assets/app.css\` (React 19 + esbuild + Tailwind v4 from \`app/globals.css\`).

| Page | What it is |
| --- | --- |
| \`#/\` | landing: live previews, the numbers, why copy-paste, a live gallery, how it works |
| \`#/components\` | all 63 components, each card a live preview of the real component, with search and category filters |
| \`#/component/<slug>\` | live demo, the three code variants with copy buttons, props table, when-to-use, accessibility notes |
| \`#/docs/<slug>\` | getting started, styling systems, design tokens (parsed from \`globals.css\`), EJS partials, and \`THEMING.md\` / \`ARCHITECTURE.md\` / \`ADDING-A-COMPONENT.md\` / \`README.md\` / \`CHANGELOG.md\` rendered as pages |

Dark and light themes, hash routing (no server needed), no dependencies at runtime.

\`\`\`bash
cd docs
npm install
npm run build     # reads ../components, ../lib, ../registry, ../app/globals.css \u2192 docs/assets/
npm run serve     # http://localhost:4173
\`\`\`

\`\`\`
docs/
  index.html          the shell (theme bootstrap, #root, loads assets/)
  assets/app.js       the bundle: React 19 + the components + the demos + the site pages
  assets/app.css      Tailwind build of app/globals.css
  site-src/           main.tsx (router, header, footer), pages.tsx, ui.tsx, extra.css
  scripts/build.mjs   the build described above
  scripts/serve.mjs   static preview server
\`\`\`

\`.github/workflows/pages.yml\` rebuilds the site and deploys it on every push that touches \`docs/\`,
\`components/ui/\`, \`lib/registry.ts\`, \`lib/generated/js/\`, \`registry/angular/\` or \`app/globals.css\`.
GitHub Pages must be enabled once in **Settings \u2192 Pages \u2192 Source: GitHub Actions** \u2014 or use
**Deploy from a branch \u2192 main / \`docs\`**, since \`docs/index.html\` and \`docs/assets/\` are committed.

---

## Deployment

The docs site is a standard Next.js App Router project and builds to static pages.
Vercel needs no configuration: import the repository and keep the default build
command (\`npm run build\`). Any Node host works the same way.

---

## License

MIT \u2014 see [LICENSE](LICENSE). Use the components in commercial work, modify them, ship
them. Attribution is appreciated but not required.

## Author

Vivek Chaudhary \u2014 [github.com/chaudharyvivek1](https://github.com/chaudharyvivek1)
`,architecture:"# Architecture\n\nThe repository is two things at once: the component library and the site that\ndocuments it. This note explains how the two are connected.\n\n## One source of truth\n\n`components/ui/*.tsx` is the only place a component is written. Three artifacts are\nderived from it:\n\n1. **The live preview** \u2014 imported directly by `components/site/demos.tsx`.\n2. **The TypeScript snippet** \u2014 the file is read from disk and highlighted at build\n   time.\n3. **The JavaScript snippet** \u2014 generated by `scripts/build-snippets.mjs`.\n\nThe Angular variants in `registry/angular/` are written by hand; they cannot be\ngenerated from React, but they reuse the exact same Tailwind class strings so the\nrendered result is identical.\n\n## Snippet pipeline\n\n```\ncomponents/ui/button.tsx\n        \u2502\n        \u251C\u2500\u2500 esbuild transform (loader: tsx, jsx: preserve)  \u2192  lib/generated/js/button.jsx\n        \u2502\n        \u2514\u2500\u2500 readFile + Shiki                                 \u2192  highlighted HTML\n```\n\n`lib/snippets.ts` resolves the three variants for a slug:\n\n| Variant | Source path | Shiki language |\n| --- | --- | --- |\n| React + TypeScript | `components/ui/<slug>.tsx` | `tsx` |\n| React + JavaScript | `lib/generated/js/<slug>.jsx` | `jsx` |\n| Angular | `registry/angular/<angularFile>` | `ts` |\n\nEverything happens on the server at build time. The pages are static; the only client\nJavaScript on a component page is the code tab switcher and the copy button.\n\n## Highlighting\n\n`lib/highlight.ts` creates one Shiki highlighter for the whole build and emits **both**\nthemes into the markup (`--shiki-light` and `--shiki-dark` CSS variables). Switching\ntheme is a CSS attribute change \u2014 no re-highlight, no hydration cost.\n\nTwo settings matter here. `defaultColor: false` stops Shiki from writing inline\n`color` and `background-color`, which would otherwise pin every block to the light\ntheme and beat the stylesheet. The JavaScript regex engine replaces the default\nWebAssembly one, so `next build` stays inside roughly 1 GB of memory.\n\n## Registry\n\nEach component has one JSON file, `registry/components/<slug>.json`. `npm run registry`\n(`scripts/build-registry.mjs`) turns them into `lib/registry.ts` \u2014 a typed array of\n`ComponentMeta` in catalog order. It is the single input for:\n\n- the sidebar groups (`getComponentsByCategory`)\n- the component index page\n- `generateStaticParams` for `/docs/components/[slug]` and `/studio/[slug]`\n- the props table, accessibility list and previous/next navigation\n- the Studio's presets and the static site's category filters\n\nAdding a component to the library without adding its JSON file means it will not be\nreachable from the docs.\n\n## The props contract\n\n`lib/ui/tokens.ts` holds the shared scales (`radiusMap`, `heightMap`, `padMap`, `gapMap`,\n`elevationMap`, `toneMap`). `lib/ui/props.ts` re-exports them beside `cx()` and `vars()`.\n\nA style, scale or shape prop writes a CSS custom property onto the root element and the\nclass string reads it (`rounded-[var(--x-radius)]`), so the class string is the same for\nevery combination of props. Numeric props become pixels, string props become token names.\nNested instances do not collide because the variables are prefixed per component.\n\n## The Studio\n\n`lib/studio/schema.ts` defines `Control`. `scripts/gen-controls.mjs` reads each\ncomponent's props type with the TypeScript compiler API, applies `lib/studio/overrides.ts`\nand writes `lib/studio/controls.generated.ts`. `lib/studio/codegen.ts` turns the\neffective props into a usage snippet, a source file with baked defaults, or a preset\nJSON. `components/studio/*` is the client shell; `components/studio/previews.tsx` maps a\nslug to the render function the canvas uses. See `docs/STUDIO.md`.\n\n## Checks\n\n`npm run check` (`scripts/check.mjs`) runs three gates: the token contrast pairs are at\nleast 4.5:1 in both themes, no component file contains a raw hex colour, and every\nregistry entry has its source file, Angular file, demo, usage snippet, Studio controls\nand Studio preview. `npm test` covers the Studio's pure functions.\n\n## Rendering model\n\n- Pages under `app/docs/**` and `app/studio/**` are Server Components.\n- `components/site/demos.tsx` and `components/site/demos/<slug>.tsx` are Client\n  Components \u2014 they hold interactive demos and the Studio previews.\n- `components/studio/**` is client-side: prop state, the canvas, the code output.\n- `components/site/code-tabs.tsx` is a Client Component \u2014 tab state and clipboard.\n- `components/ui/**` is mostly framework-agnostic function components; the six\n  interactive ones declare `'use client'` themselves.\n\n## Styling\n\nTailwind v4 via `@tailwindcss/postcss`. The tokens are declared in `app/globals.css`\nand exposed as utilities with `@theme inline`, but the components themselves use\narbitrary values (`bg-[var(--surface)]`) so they need no Tailwind configuration when\ncopied into another project.\n",adding:`# Adding a component

The library follows the same five steps for every component. Keeping them in order
means the docs page, the props table, the Studio and the Angular variant stay consistent.

## 1. Write the React source

Create \`components/ui/<name>.tsx\`. Conventions:

- Plain function components. No classes, no \`forwardRef\` \u2014 React 19 passes \`ref\`
  through props, so \`{...props}\` on the root element is enough.
- Named exports for the component and any sub-parts; a default export as well.
- Export a props type named \`<PascalName>Props\` \u2014 the Studio derives its controls from it.
- Spread \`...props\` onto the root element so \`id\`, \`aria-*\` and data attributes work.
- Join class strings with \`cx()\` from \`@/lib/ui/props\` \u2014 no \`clsx\` or \`tailwind-merge\`
  dependency.
- Read colours from tokens: \`bg-[var(--surface)]\`, \`text-[var(--muted)]\`. Never a raw hex
  value (the check fails on one).
- Style, scale and shape props go through the **CSS-variable bridge**: write \`--<prefix>-*\`
  custom properties with \`vars({...})\` on the root and read them in the class string.

  \`\`\`tsx
  const radius = radiusOf(props.radius);          // 'lg' \u2192 var(--radius-lg), 12 \u2192 12px

  <div
    className={cx('rounded-[var(--x-radius)] p-[var(--x-pad)]', className)}
    style={vars({ '--x-radius': radius, '--x-pad': padOf(padding), ...style })}
    {...props}
  />
  \`\`\`

- Add \`'use client'\` only if the component uses state, effects or event handlers.
- Keep the file self-contained: imports from \`react\`, sibling UI files and \`@/lib/ui/props\` only.

## 2. Register it

Add \`registry/components/<name>.json\`:

\`\`\`json
{
  "slug": "toast",
  "name": "Toast",
  "category": "Feedback",
  "status": "new",
  "since": "0.2.0",
  "summary": "One line shown in the corner after an action.",
  "overview": "Two or three sentences on the component and its trade-offs.",
  "whenToUse": ["After a save or delete.", "When the result matters but the page should not move."],
  "client": true,
  "angularFile": "toast.component.ts",
  "exports": ["Toast"],
  "props": [
    { "name": "tone", "type": "'info' | 'danger'", "defaultValue": "'info'", "description": "Colour of the toast." }
  ],
  "accessibility": ["role=\\"status\\" so it is announced politely."],
  "presets": { "danger": { "tone": "danger" } }
}
\`\`\`

Then run:

\`\`\`bash
npm run registry     # registry/components/*.json \u2192 lib/registry.ts
\`\`\`

The entry drives the sidebar, the component index, the props table, the \`'use client'\`
badge, the Studio presets and the previous/next links.

## 3. Add the Angular variant

Create \`registry/angular/<name>.component.ts\`:

- \`standalone: true\`, \`selector: 'uif-<name>'\`.
- Signals: \`input()\` for props, \`model()\` for two-way bindings.
- \`@if\` / \`@for\` control flow, not \`*ngIf\` / \`*ngFor\`.
- Form controls implement \`ControlValueAccessor\` and provide \`NG_VALUE_ACCESSOR\`
  with \`forwardRef\`.
- Same Tailwind classes as the React version, so the two look identical.

## 4. Add the demo, the Studio preview and the example

- \`components/site/demos/<name>.tsx\` \u2014 a default \`Demo<Name>\` for the docs page and a named
  \`Preview(props)\` the Studio canvas renders with the panel's props:

  \`\`\`tsx
  export default function DemoToast() { /* a realistic example */ }

  export function Preview(props: Record<string, unknown>) {
    return <Toast {...(props as unknown as ToastProps)} />;
  }
  \`\`\`

- \`lib/usage.ts\` \u2014 a short, realistic example (10\u201315 lines) shown under **Usage**.
- \`lib/studio/samples.ts\` \u2014 starting data for any \`json\` control the component has.

## 5. Regenerate and check

\`\`\`bash
npm run studio:controls   # props types \u2192 lib/studio/controls.generated.ts
npm run sync              # TypeScript \u2192 JavaScript snippets
npm run check             # contrast, raw hex, registry completeness
npm test                  # Studio codegen + preset unit tests
npm run dev               # check the page and /studio/<name> in both themes
npm run build             # catches type errors and broken imports
\`\`\`

Anything the generated controls get wrong (a label, a group, a \`showIf\`) is fixed in
\`lib/studio/overrides.ts\`, keyed \`slug.prop\`.

## Definition of done

- [ ] Component page renders with a live preview
- [ ] \`/studio/<name>\` renders and both copy buttons produce working code
- [ ] All three tabs show code and copy works
- [ ] Props table matches the implementation
- [ ] Accessibility notes are true \u2014 verify with keyboard only
- [ ] Works in dark and light, at 360 px, and with RTL
- [ ] \`npm run check\`, \`npm test\` and \`npm run build\` pass
`,theming:"# Theming\n\nUI Farm reads every colour, radius and shadow from CSS variables. Nothing is\nhard-coded inside a component, which is why the same markup works in React and in\nAngular and why both themes work without duplicating classes.\n\n## Setup\n\nCopy `registry/theme.css` into your project and import it **after** Tailwind:\n\n```css\n/* globals.css */\n@import \"tailwindcss\";   /* Tailwind v4 */\n@import \"./theme.css\";   /* UI Farm tokens */\n```\n\nWith Tailwind v3, add the same import to your existing entry stylesheet, after\n`@tailwind base`.\n\n## Token reference\n\n| Token | Dark | Light | Used for |\n| --- | --- | --- | --- |\n| `--background` | `#020817` | `#ffffff` | Page background |\n| `--foreground` | `#f8fafc` | `#0f172a` | Primary text |\n| `--surface` | `#0f172a` | `#f8fafc` | Cards, panels, fields |\n| `--surface-muted` | `#1e293b` | `#f1f5f9` | Hover states, chips, table headers |\n| `--surface-raised` | `#1e293b` | `#ffffff` | Popovers, menus, dropdowns \u2014 the third surface |\n| `--border` | `rgba(148,163,184,.15)` | `rgba(15,23,42,.1)` | Every hairline |\n| `--border-strong` | `rgba(148,163,184,.3)` | `rgba(15,23,42,.2)` | Input borders at rest |\n| `--primary` | `#3b82f6` | `#2563eb` | Primary actions, links |\n| `--primary-foreground` | `#020817` | `#ffffff` | Text on primary |\n| `--secondary` | `#0ea5e9` | `#0369a1` | Secondary actions |\n| `--accent` | `#14b8a6` | `#0f766e` | Highlights, confirmations |\n| `--muted` | `#94a3b8` | `#64748b` | Secondary text, icons |\n| `--muted-foreground` | `#cbd5e1` | `#475569` | Body copy on a surface |\n| `--danger` | `#ef4444` | `#dc2626` | Errors, destructive actions |\n| `--success` | `#22c55e` | `#15803d` | Success states |\n| `--warning` | `#f59e0b` | `#b45309` | Cautions |\n| `--ring` | `#3b82f6` | `#2563eb` | Focus rings \u2014 separate from `--primary`, so a danger button rings in red |\n| `--overlay` | `rgba(2,8,23,.7)` | `rgba(15,23,42,.4)` | Modal and drawer scrim |\n| `--chart-1` \u2026 `--chart-5` | blue, teal, amber, violet, rose | same family, darker | Data-series colours |\n| `--density` | `1` | `1` | Multiplies padding and row height; set it to `0.875` for a compact table |\n| `--motion-fast` / `--motion-base` | `120ms` / `200ms` | same | Transition durations; reduced-motion overrides them in one place |\n\nRadii: `--radius-xs` 0.375rem, `--radius-sm` 0.5rem, `--radius-md` 0.75rem,\n`--radius-lg` 1rem, `--radius-xl` 1.5rem. Shadows: `--shadow-sm`, `--shadow-md`,\n`--shadow-lg`, `--shadow-glow`.\n\nContrast is checked per pair, not per token: `npm run check` fails if any text/background\npair drops below 4.5:1 in either theme. Opacity modifiers are allowed on tokens\n(`bg-[var(--primary)]/10`), never on raw colours.\n\n## Dark and light\n\nDark is the default (`:root`). Light is applied with `data-theme=\"light\"` on the\n`<html>` element. Set it before the first paint so there is no flash:\n\n```tsx\n// app/layout.tsx\nconst themeScript = `(function(){try{\n  var t = localStorage.getItem('ui-farm-theme');\n  if (t === 'light' || (!t && window.matchMedia('(prefers-color-scheme: light)').matches)) {\n    document.documentElement.dataset.theme = 'light';\n  } else {\n    document.documentElement.dataset.theme = 'dark';\n  }\n}catch(e){document.documentElement.dataset.theme='dark';}})();`;\n\n<html lang=\"en\" data-theme=\"dark\" suppressHydrationWarning>\n  <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>\n  <body>{children}</body>\n</html>\n```\n\nToggling at runtime:\n\n```ts\nconst next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';\ndocument.documentElement.dataset.theme = next;\nlocalStorage.setItem('ui-farm-theme', next);\n```\n\n## Changing the brand colour\n\nOverride the variables after the token import \u2014 no component edits:\n\n```css\n:root {\n  --primary: #7c3aed;\n  --primary-foreground: #ffffff;\n}\n\n[data-theme=\"light\"] {\n  --primary: #6d28d9;\n}\n```\n\n## Tailwind notes\n\n- **Tailwind v4** \u2014 expose the tokens as utilities with `@theme inline` if you want\n  `bg-surface` / `text-muted` shorthand. Optional: the components use arbitrary\n  values (`bg-[var(--surface)]`) and need no config.\n- **Tailwind v3.4+** \u2014 works unchanged, no `tailwind.config` changes.\n- Do **not** add `darkMode: 'class'` expecting the components to need it; they switch\n  through variables, not `dark:` variants.\n",studio:"# The Studio\n\nThe Studio is the page where a component's props become a control panel. You move a slider, pick a\ncolour, drop in JSON, watch the preview change, then copy code that already carries your choices.\n\nOpen `/studio` for the index (every component, grouped by category, with a search box), or\n`/studio/<slug>` for one component.\n\n## The loop\n\n1. Open `/studio/sidebar`. The component renders with its documented defaults.\n2. Move the controls: width 280, radius `lg`, tone surface, elevation `md`, collapsible on.\n3. The preview updates as you drag \u2014 no save, no reload, no code edit.\n4. Press **Copy** on the **Usage (JSX)** tab and paste the snippet into your page, or switch to\n   **Source (TSX)** and get the whole component file with your values baked into its defaults.\n5. The URL hash holds the configuration, so the link you share opens the same look. Named presets\n   are saved to `localStorage` under `uifarm.presets` (capped at 20, oldest dropped first).\n\n## Files\n\n| Path | Job |\n| --- | --- |\n| `app/studio/page.tsx` | The index: every component by category, with search. |\n| `app/studio/[slug]/page.tsx` | Loads the meta, the controls, the sample data and the source, then renders the shell. |\n| `components/studio/studio.tsx` | Holds the prop state; wires the panel, the canvas and the code output. |\n| `components/studio/control-panel.tsx` | Renders the controls from the schema, one row per prop. |\n| `components/studio/canvas.tsx` | The preview frame: width, theme, RTL, background, error boundary. |\n| `components/studio/code-out.tsx` | Usage, source and preset output, with copy and download. |\n| `components/studio/previews.tsx` | Maps a slug to the render function the canvas uses. |\n| `lib/studio/schema.ts` | The `Control` and `StudioSchema` types. |\n| `lib/studio/controls.generated.ts` | One `Control[]` per component \u2014 generated, do not edit. |\n| `lib/studio/overrides.ts` | Corrections to the generated controls, keyed `slug.prop`. |\n| `lib/studio/codegen.ts` | `serializeProps`, `buildUsage`, `bakeDefaults` \u2014 pure functions, unit tested. |\n| `lib/studio/presets.ts` | URL-hash encode/decode and the localStorage preset list. |\n| `lib/studio/samples.ts` | Starting data for every `json` control. |\n\n## The control schema\n\n`scripts/gen-controls.mjs` reads each component's props type with the TypeScript compiler API and\nderives a control per public prop:\n\n| Prop type | Control |\n| --- | --- |\n| union of 2\u20134 string literals | `segmented` |\n| union of 5+ string literals | `select` |\n| boolean | `switch` |\n| number | `number` (or `range` when a min and max are declared) |\n| string | `text` |\n| array or object | `json` |\n| callback / `ReactNode` | skipped \u2014 not configurable |\n\nIt then applies `lib/studio/overrides.ts` and writes `lib/studio/controls.generated.ts`:\n\n```bash\nnpm run studio:controls\n```\n\nAn override can change a label, a group (`Style`, `Shape`, `Layout`, `Content`, `State`), the\ncontrol kind, the options, or add a `showIf` so a control only appears when another prop has the\nright value:\n\n```ts\nexport const overrides = {\n  'sidebar.collapsed': {\n    label: 'Collapsed',\n    group: 'State',\n    showIf: { prop: 'collapsible', equals: true },\n  },\n};\n```\n\n## Code generation\n\nThree outputs, one source of truth \u2014 all pure functions of the effective props:\n\n- **Usage (JSX)** \u2014 the import line plus the component with your props (`buildUsage`).\n- **Source (TSX)** \u2014 the whole component file with your values rewritten into its destructuring\n  defaults (`bakeDefaults`). Only props that have a default in the source are baked; anything else\n  is passed as a prop in the usage snippet, and the panel says so.\n- **Preset (JSON)** \u2014 the prop object, for saving or sharing (`buildPresetJson`).\n\n`npm test` covers all three plus the preset codec.\n\n## Adding a component to the Studio\n\n1. Write the component with a typed props type (`<Pascal>Props`).\n2. Add `registry/components/<slug>.json` (the registry entry).\n3. Add the demo file `components/site/demos/<slug>.tsx` with a named `Preview` export.\n4. Add sample data to `lib/studio/samples.ts` if the component has collection props.\n5. Run `npm run studio:controls`, then `npm run check`.\n",ejs:"# EJS templates\n\nServer-rendered partials for Express + EJS. Every template takes locals (props)\nwith sensible defaults, so you can include one with a single value or with a\nfull set.\n\n## Setup\n\n```js\n// app.js\nimport express from 'express';\nimport path from 'node:path';\n\nconst app = express();\napp.set('view engine', 'ejs');\napp.set('views', path.join(process.cwd(), 'views'));\napp.use(express.static('public'));\napp.use(express.urlencoded({ extended: true }));\n\napp.get('/invoices', (req, res) => {\n  res.render('invoices', {\n    title: 'Invoices',\n    rows: invoices,\n  });\n});\n```\n\nCopy `registry/css/ui-farm.css` to `public/css/ui-farm.css`, then copy the\npartials you need into `views/partials/`.\n\n## Layout\n\n```ejs\n<%- include('layout', {\n  title: 'Invoices',\n  content: '<h1>Invoices</h1>',\n  nav: include('partials/nav', { brand: 'Acme', links: [\n    { label: 'Invoices', href: '/invoices', active: true },\n    { label: 'Clients', href: '/clients' },\n  ]}),\n}) %>\n```\n\nBecause `content` is a string, the common pattern is to build the body in a\nseparate partial and pass it in, or to use the layout as a wrapper with\n`<%- include('partials/page-header', {...}) %>` inside your own `views/page.ejs`.\n\n## Partials and their locals\n\n| Partial | Locals |\n| --- | --- |\n| `layout.ejs` | `title`, `description`, `theme` (dark/light), `stylesheet`, `nav`, `content`, `footer` |\n| `partials/nav.ejs` | `brand`, `home`, `links[{label,href,active}]`, `actions` (html) |\n| `partials/footer.ejs` | `brand`, `year` |\n| `partials/page-header.ejs` | `title`, `subtitle`, `actions` (html) |\n| `partials/breadcrumbs.ejs` | `items[{label,href}]` |\n| `partials/button.ejs` | `label`, `href`, `variant`, `size`, `type`, `name`, `value`, `disabled`, `icon` |\n| `partials/badge.ejs` | `label`, `tone`, `dot` |\n| `partials/card.ejs` | `title`, `description`, `body` (html), `footer` (html), `interactive` |\n| `partials/alert.ejs` | `tone` (info/success/warning/danger), `title`, `message` (html) |\n| `partials/field.ejs` | `name`, `label`, `type`, `value`, `placeholder`, `hint`, `error`, `required`, `prefix`, `suffix`, `options`, `rows`, `step`, `min`, `max`, `maxlength`, `showCounter` |\n| `partials/table.ejs` | `columns[{key,label,align,type}]`, `rows`, `caption`, `empty`, `actions[{label,href,danger}]`, `striped`, `dense` |\n| `partials/pagination.ejs` | `page`, `pageCount`, `total`, `pageSize`, `baseUrl` |\n| `partials/menu.ejs` | `label`, `items[{label,href,danger,disabled}]` |\n| `partials/modal.ejs` | `id`, `title`, `body` (html), `confirmLabel`, `cancelLabel` |\n| `partials/stats.ejs` | `items[{label,value}]` |\n| `partials/empty-state.ejs` | `title`, `text`, `actionLabel`, `actionHref` |\n\n## Example: a table page\n\n```ejs\n<%- include('partials/page-header', {\n  title: 'Invoices',\n  subtitle: 'October 2026',\n  actions: include('partials/button', { label: 'New invoice', href: '/invoices/new' }),\n}) %>\n\n<%- include('partials/table', {\n  caption: 'Invoices raised in October 2026.',\n  columns: [\n    { key: 'id', label: 'Invoice', type: 'text' },\n    { key: 'client', label: 'Client', type: 'text' },\n    { key: 'amount', label: 'Amount', type: 'currency', align: 'right' },\n    { key: 'due', label: 'Due', type: 'date' },\n    { key: 'status', label: 'Status', type: 'badge' },\n  ],\n  rows: invoices,\n  actions: [\n    { label: 'View', href: '/invoices/:id' },\n    { label: 'Delete', href: '/invoices/:id/delete', danger: true },\n  ],\n}) %>\n```\n\n`type` controls formatting: `currency` renders \u20B9 with Indian grouping, `date`\nrenders `12 Oct 2026`, `badge` renders a status pill. `:id` in an action href is\nreplaced with `row.id`.\n\n## Notes\n\n- No client JavaScript is required. The menu uses `<details>`, the modal uses\n  native `<dialog>`, and the table is plain markup.\n- Number and currency fields are plain inputs with `inputmode` set. For live\n  formatting, add a small script using the same helpers as the React build\n  (`components/ui/input-utils.ts` is dependency-free and can be imported by a\n  bundler, or copied into `public/js`).\n- Every partial escapes output with `<%= %>`; use `<%- %>` only for the locals\n  documented as HTML.\n",changelog:`# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[semantic versioning](https://semver.org/).

## [Unreleased]

### Added

- **63 components** (26 existing + 37 new): Layout (Sidebar, Navbar, Footer, Container,
  Page Header, Breadcrumbs), Forms (Slider, Range Slider, Combobox, Radio Group, File Upload,
  OTP Input, Date Picker, Tag Input, Rating), Feedback (Toast, Popover, Drawer, Empty State,
  Spinner), Navigation (Pagination, Stepper, Timeline, Command Palette), Data (Stat Card, List,
  Description List, Tree View), Media (Carousel, Lightbox), Chat (Chat Box, Message Bubble,
  Chat Widget) and Marketing (Hero, Pricing Card, Feature Grid, Testimonial).
- **The Studio** \u2014 \`/studio\` and \`/studio/<slug>\`: every prop as a control, a live preview with
  width, theme, RTL and background switches, and three outputs \u2014 usage JSX, source TSX with
  your values baked into the defaults, and a preset JSON. Configuration lives in the URL hash;
  named presets are saved to localStorage. See \`docs/STUDIO.md\`.
- **The props contract** \u2014 \`lib/ui/tokens.ts\` (radius, height, padding, gap, elevation and tone
  scales) and \`lib/ui/props.ts\` (\`cx\`, \`vars\`). Style, scale and shape props are bridged through
  CSS variables (\`--<prefix>-*\`), so the class string does not grow with the number of props.
- **New tokens** in \`app/globals.css\` and \`registry/theme.css\`: \`--ring\`, \`--overlay\`,
  \`--surface-raised\`, \`--border-strong\`, \`--chart-1..5\`, \`--radius-xs\`, \`--density\`,
  \`--motion-fast\`, \`--motion-base\`.
- **Registry entries as JSON** \u2014 \`registry/components/<slug>.json\`, built into \`lib/registry.ts\`
  by \`npm run registry\`. New fields: \`status\`, \`since\`, \`dataShape\`, \`presets\`, \`childrenLabel\`.
- **Studio control schema** \u2014 \`scripts/gen-controls.mjs\` derives a control per prop from the
  component's props type; corrections live in \`lib/studio/overrides.ts\`.
- **Checks** \u2014 \`npm run check\` (token contrast pairs, raw hex values, registry completeness)
  and \`npm test\` (Studio codegen and preset unit tests).
- Components added by the plan: the phase-1 props on the existing 26 (radius, size, tone,
  elevation, padding, density \u2026), plus \`docs/STUDIO.md\` and the Studio guide page.

### Fixed

- Dialog: the panel no longer re-grabs focus on every parent render, which made a
  controlled input inside a dialog lose focus after one keystroke. Tab is now kept
  inside the panel, and focus returns to the trigger on close.
- Command palette: the \`ui-farm:search\` listener was added on every render and never
  removed; it is now registered once and cleaned up. Focus also returns to whatever
  opened the palette.
- TextInput, NumberInput, CurrencyInput, PhoneInput and PasswordInput: the error line
  has an id and \`aria-describedby\` points at it. TextInput used to reference an id that
  did not exist.
- Switch: a visible \`label\` is now the switch's accessible name via \`aria-labelledby\`;
  before, it was dropped and the control announced as an unnamed switch.
- PhoneInput: the caret stays where you type instead of jumping to the end, and
  backspace over the formatting space deletes the digit next to it instead of appearing
  to do nothing.
- PhoneInput and NumberInput: \`name\` now travels on a hidden input holding the raw digits
  or number, so a native form submit no longer posts \`98765 43210\` or \`12,34,000\`.
- Field components: \`required\` is passed to the label, so the asterisk appears.
- DataTable: row actions no longer also fire \`onRowClick\`; a clickable row is reachable
  by keyboard and activates on Enter or Space; number columns use Indian grouping like
  currency columns; sorting compares numbers numerically and strings case-insensitively,
  and keeps empty cells at the bottom.
- Tabs, CodeTabs and StylePanel: arrow keys (plus Home and End) move between tabs, so
  the inactive tabs are reachable by keyboard.
- DropdownMenu: ArrowUp from the trigger opens at the last item instead of the
  second-to-last, and Escape returns focus to the trigger.
- \`onlyAlpha\`, \`onlyAlphaNumeric\` and \`addressSafe\` keep letters and digits in any
  script, so names typed in Devanagari, Tamil or Bengali are no longer stripped.

## [0.2.0] \u2014 2026-11-09

### Added

- Field components: TextInput (character filtering, casing transforms, counter,
  clear button), NumberInput (integer and float, min/max, decimals, steppers,
  grouped thousands), CurrencyInput, PhoneInput and PasswordInput, all sharing a
  Field wrapper for label, hint and error.
- \`input-utils.ts\`: onlyDigits, onlyAlpha, onlyAlphaNumeric, capitalizeWords,
  capitalizeFirst, sanitizeNumber, toNumber, toInt, toFloat, clampNumber,
  formatIndianNumber, formatNumber, formatCurrency, parseCurrency, formatPhoneIN
  and validators for email, GSTIN, PAN and Indian mobile numbers.
- DropdownMenu: sections, shortcuts, destructive items, keyboard navigation.
- DataTable: columns and data as props, per-column formatting, click-to-sort,
  client-side paging, skeleton rows, empty state, and an actions column that
  switches between inline buttons and a menu.
- Angular versions of all seven new components.
- Sixteen EJS partials for Express with a locals reference and a runnable example.
- Plain-CSS build (\`registry/css/ui-farm.css\`), a Bootstrap 5 bridge and a Material UI
  theme, all on the same tokens.
- Command palette (\u2318K) for the docs site, and guides for templates and styling.
- Per-component styling switch: Tailwind, plain CSS, Bootstrap 5 and Material UI, with
  the exact class or component for each element and a copy button per row.

## [0.1.0] \u2014 2026-11-09

### Added

- 19 components across five categories: Button, Badge, Card, Avatar, Separator,
  Input, Textarea, Select, Switch, Checkbox, Label, Alert, Dialog, Tooltip,
  Progress, Skeleton, Accordion, Tabs, Table.
- Three source variants per component: React + TypeScript, React + JavaScript
  and Angular + TypeScript.
- Documentation site built with Next.js App Router and Tailwind CSS v4, with a live
  preview, code tabs, copy buttons, props tables and accessibility notes per
  component.
- Design token file (\`registry/theme.css\`) with dark and light themes.
- Guides for installation, theming, architecture and adding a component.
- \`npm run sync\` \u2014 generates the JavaScript variants from the TypeScript source with
  esbuild, so the two can never drift.

[0.1.0]: https://github.com/chaudharyvivek1/ui-farm/releases/tag/v0.1.0
`};var ym={dark:[{name:"--background",value:"#020817"},{name:"--foreground",value:"#f8fafc"},{name:"--surface",value:"#0f172a"},{name:"--surface-muted",value:"#1e293b"},{name:"--surface-raised",value:"#1e293b"},{name:"--border",value:"rgba(148, 163, 184, 0.15)"},{name:"--border-strong",value:"rgba(148, 163, 184, 0.3)"},{name:"--primary",value:"#3b82f6"},{name:"--primary-foreground",value:"#020817"},{name:"--secondary",value:"#0ea5e9"},{name:"--secondary-foreground",value:"#020817"},{name:"--accent",value:"#14b8a6"},{name:"--accent-foreground",value:"#020817"},{name:"--muted",value:"#94a3b8"},{name:"--muted-foreground",value:"#cbd5e1"},{name:"--danger",value:"#ef4444"},{name:"--success",value:"#22c55e"},{name:"--warning",value:"#f59e0b"},{name:"--ring",value:"#3b82f6"},{name:"--overlay",value:"rgba(2, 8, 23, 0.7)"},{name:"--chart-1",value:"#3b82f6"},{name:"--chart-2",value:"#14b8a6"},{name:"--chart-3",value:"#f59e0b"},{name:"--chart-4",value:"#a855f7"},{name:"--chart-5",value:"#f43f5e"},{name:"--radius-xs",value:"0.375rem"},{name:"--radius-sm",value:"0.5rem"},{name:"--radius-md",value:"0.75rem"},{name:"--radius-lg",value:"1rem"},{name:"--radius-xl",value:"1.5rem"},{name:"--shadow-sm",value:"0 1px 2px 0 rgb(0 0 0 / 0.05)"},{name:"--shadow-md",value:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)"},{name:"--shadow-lg",value:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)"},{name:"--shadow-glow",value:"0 4px 14px 0 rgb(59 130 246 / 0.39)"},{name:"--density",value:"1"},{name:"--motion-fast",value:"120ms"},{name:"--motion-base",value:"200ms"}],light:[{name:"--background",value:"#ffffff"},{name:"--foreground",value:"#0f172a"},{name:"--surface",value:"#f8fafc"},{name:"--surface-muted",value:"#f1f5f9"},{name:"--surface-raised",value:"#ffffff"},{name:"--border",value:"rgba(15, 23, 42, 0.1)"},{name:"--border-strong",value:"rgba(15, 23, 42, 0.2)"},{name:"--primary",value:"#2563eb"},{name:"--primary-foreground",value:"#ffffff"},{name:"--secondary",value:"#0369a1"},{name:"--secondary-foreground",value:"#ffffff"},{name:"--accent",value:"#0f766e"},{name:"--accent-foreground",value:"#ffffff"},{name:"--muted",value:"#64748b"},{name:"--muted-foreground",value:"#475569"},{name:"--danger",value:"#dc2626"},{name:"--success",value:"#15803d"},{name:"--warning",value:"#b45309"},{name:"--ring",value:"#2563eb"},{name:"--overlay",value:"rgba(15, 23, 42, 0.4)"},{name:"--chart-1",value:"#2563eb"},{name:"--chart-2",value:"#0d9488"},{name:"--chart-3",value:"#d97706"},{name:"--chart-4",value:"#9333ea"},{name:"--chart-5",value:"#e11d48"},{name:"--shadow-glow",value:"0 4px 14px 0 rgb(37 99 235 / 0.28)"}]};var Ie={commit:"121e73d",builtAt:"2026-12-26T06:11:32.355Z",components:32,files:{tsx:32,jsx:32,angular:32,total:96},ejs:16,categories:32};var Dr=N(jr(),1);function Cm(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var zr=Cm();function Ty(e){zr=e}var Nl={exec:()=>null};function ee(e,n=""){let t=typeof e=="string"?e:e.source,a={replace:(r,i)=>{let o=typeof i=="string"?i:i.source;return o=o.replace(xn.caret,"$1"),t=t.replace(r,o),a},getRegex:()=>new RegExp(t,n)};return a}var xn={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceTabs:/^\t+/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] /,listReplaceTask:/^\[[ xX]\] +/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,unescapeTest:/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>new RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}#`),htmlBeginRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}<(?:[a-z].*>|!--)`,"i")},AT=/^(?:[ \t]*(?:\n|$))+/,ET=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,zT=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,Tl=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,MT=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,Sm=/(?:[*+-]|\d{1,9}[.)])/,Cy=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,Sy=ee(Cy).replace(/bull/g,Sm).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),DT=ee(Cy).replace(/bull/g,Sm).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),km=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,BT=/^[^\n]+/,Rm=/(?!\s*\])(?:\\.|[^\[\]\\])+/,OT=ee(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",Rm).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),LT=ee(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,Sm).getRegex(),zu="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Am=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,jT=ee("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",Am).replace("tag",zu).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),ky=ee(km).replace("hr",Tl).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",zu).getRegex(),_T=ee(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",ky).getRegex(),Em={blockquote:_T,code:ET,def:OT,fences:zT,heading:MT,hr:Tl,html:jT,lheading:Sy,list:LT,newline:AT,paragraph:ky,table:Nl,text:BT},by=ee("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",Tl).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",zu).getRegex(),HT={...Em,lheading:DT,table:by,paragraph:ee(km).replace("hr",Tl).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",by).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",zu).getRegex()},IT={...Em,html:ee(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",Am).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:Nl,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:ee(km).replace("hr",Tl).replace("heading",` *#{1,6} *[^
]`).replace("lheading",Sy).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},VT=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,UT=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Ry=/^( {2,}|\\)\n(?!\s*$)/,qT=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Mu=/[\p{P}\p{S}]/u,zm=/[\s\p{P}\p{S}]/u,Ay=/[^\s\p{P}\p{S}]/u,GT=ee(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,zm).getRegex(),Ey=/(?!~)[\p{P}\p{S}]/u,FT=/(?!~)[\s\p{P}\p{S}]/u,YT=/(?:[^\s\p{P}\p{S}]|~)/u,PT=/\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g,zy=/^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/,ZT=ee(zy,"u").replace(/punct/g,Mu).getRegex(),QT=ee(zy,"u").replace(/punct/g,Ey).getRegex(),My="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",XT=ee(My,"gu").replace(/notPunctSpace/g,Ay).replace(/punctSpace/g,zm).replace(/punct/g,Mu).getRegex(),KT=ee(My,"gu").replace(/notPunctSpace/g,YT).replace(/punctSpace/g,FT).replace(/punct/g,Ey).getRegex(),JT=ee("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,Ay).replace(/punctSpace/g,zm).replace(/punct/g,Mu).getRegex(),$T=ee(/\\(punct)/,"gu").replace(/punct/g,Mu).getRegex(),WT=ee(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),eC=ee(Am).replace("(?:-->|$)","-->").getRegex(),nC=ee("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",eC).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Ru=/(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,tC=ee(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label",Ru).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),Dy=ee(/^!?\[(label)\]\[(ref)\]/).replace("label",Ru).replace("ref",Rm).getRegex(),By=ee(/^!?\[(ref)\](?:\[\])?/).replace("ref",Rm).getRegex(),aC=ee("reflink|nolink(?!\\()","g").replace("reflink",Dy).replace("nolink",By).getRegex(),Mm={_backpedal:Nl,anyPunctuation:$T,autolink:WT,blockSkip:PT,br:Ry,code:UT,del:Nl,emStrongLDelim:ZT,emStrongRDelimAst:XT,emStrongRDelimUnd:JT,escape:VT,link:tC,nolink:By,punctuation:GT,reflink:Dy,reflinkSearch:aC,tag:nC,text:qT,url:Nl},rC={...Mm,link:ee(/^!?\[(label)\]\((.*?)\)/).replace("label",Ru).getRegex(),reflink:ee(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",Ru).getRegex()},wm={...Mm,emStrongRDelimAst:KT,emStrongLDelim:QT,url:ee(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,"i").replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,text:/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/},iC={...wm,br:ee(Ry).replace("{2,}","*").getRegex(),text:ee(wm.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},Su={normal:Em,gfm:HT,pedantic:IT},yl={normal:Mm,gfm:wm,breaks:iC,pedantic:rC},oC={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},xy=e=>oC[e];function Ot(e,n){if(n){if(xn.escapeTest.test(e))return e.replace(xn.escapeReplace,xy)}else if(xn.escapeTestNoEncode.test(e))return e.replace(xn.escapeReplaceNoEncode,xy);return e}function yy(e){try{e=encodeURI(e).replace(xn.percentDecode,"%")}catch{return null}return e}function wy(e,n){let t=e.replace(xn.findPipe,(i,o,l)=>{let s=!1,u=o;for(;--u>=0&&l[u]==="\\";)s=!s;return s?"|":" |"}),a=t.split(xn.splitPipe),r=0;if(a[0].trim()||a.shift(),a.length>0&&!a.at(-1)?.trim()&&a.pop(),n)if(a.length>n)a.splice(n);else for(;a.length<n;)a.push("");for(;r<a.length;r++)a[r]=a[r].trim().replace(xn.slashPipe,"|");return a}function wl(e,n,t){let a=e.length;if(a===0)return"";let r=0;for(;r<a;){let i=e.charAt(a-r-1);if(i===n&&!t)r++;else if(i!==n&&t)r++;else break}return e.slice(0,a-r)}function lC(e,n){if(e.indexOf(n[1])===-1)return-1;let t=0;for(let a=0;a<e.length;a++)if(e[a]==="\\")a++;else if(e[a]===n[0])t++;else if(e[a]===n[1]&&(t--,t<0))return a;return t>0?-2:-1}function Ny(e,n,t,a,r){let i=n.href,o=n.title||null,l=e[1].replace(r.other.outputLinkReplace,"$1");a.state.inLink=!0;let s={type:e[0].charAt(0)==="!"?"image":"link",raw:t,href:i,title:o,text:l,tokens:a.inlineTokens(l)};return a.state.inLink=!1,s}function sC(e,n,t){let a=e.match(t.other.indentCodeCompensation);if(a===null)return n;let r=a[1];return n.split(`
`).map(i=>{let o=i.match(t.other.beginningSpace);if(o===null)return i;let[l]=o;return l.length>=r.length?i.slice(r.length):i}).join(`
`)}var Au=class{options;rules;lexer;constructor(e){this.options=e||zr}space(e){let n=this.rules.block.newline.exec(e);if(n&&n[0].length>0)return{type:"space",raw:n[0]}}code(e){let n=this.rules.block.code.exec(e);if(n){let t=n[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:n[0],codeBlockStyle:"indented",text:this.options.pedantic?t:wl(t,`
`)}}}fences(e){let n=this.rules.block.fences.exec(e);if(n){let t=n[0],a=sC(t,n[3]||"",this.rules);return{type:"code",raw:t,lang:n[2]?n[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):n[2],text:a}}}heading(e){let n=this.rules.block.heading.exec(e);if(n){let t=n[2].trim();if(this.rules.other.endingHash.test(t)){let a=wl(t,"#");(this.options.pedantic||!a||this.rules.other.endingSpaceChar.test(a))&&(t=a.trim())}return{type:"heading",raw:n[0],depth:n[1].length,text:t,tokens:this.lexer.inline(t)}}}hr(e){let n=this.rules.block.hr.exec(e);if(n)return{type:"hr",raw:wl(n[0],`
`)}}blockquote(e){let n=this.rules.block.blockquote.exec(e);if(n){let t=wl(n[0],`
`).split(`
`),a="",r="",i=[];for(;t.length>0;){let o=!1,l=[],s;for(s=0;s<t.length;s++)if(this.rules.other.blockquoteStart.test(t[s]))l.push(t[s]),o=!0;else if(!o)l.push(t[s]);else break;t=t.slice(s);let u=l.join(`
`),d=u.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");a=a?`${a}
${u}`:u,r=r?`${r}
${d}`:d;let v=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(d,i,!0),this.lexer.state.top=v,t.length===0)break;let p=i.at(-1);if(p?.type==="code")break;if(p?.type==="blockquote"){let f=p,x=f.raw+`
`+t.join(`
`),y=this.blockquote(x);i[i.length-1]=y,a=a.substring(0,a.length-f.raw.length)+y.raw,r=r.substring(0,r.length-f.text.length)+y.text;break}else if(p?.type==="list"){let f=p,x=f.raw+`
`+t.join(`
`),y=this.list(x);i[i.length-1]=y,a=a.substring(0,a.length-p.raw.length)+y.raw,r=r.substring(0,r.length-f.raw.length)+y.raw,t=x.substring(i.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:a,tokens:i,text:r}}}list(e){let n=this.rules.block.list.exec(e);if(n){let t=n[1].trim(),a=t.length>1,r={type:"list",raw:"",ordered:a,start:a?+t.slice(0,-1):"",loose:!1,items:[]};t=a?`\\d{1,9}\\${t.slice(-1)}`:`\\${t}`,this.options.pedantic&&(t=a?t:"[*+-]");let i=this.rules.other.listItemRegex(t),o=!1;for(;e;){let s=!1,u="",d="";if(!(n=i.exec(e))||this.rules.block.hr.test(e))break;u=n[0],e=e.substring(u.length);let v=n[2].split(`
`,1)[0].replace(this.rules.other.listReplaceTabs,h=>" ".repeat(3*h.length)),p=e.split(`
`,1)[0],f=!v.trim(),x=0;if(this.options.pedantic?(x=2,d=v.trimStart()):f?x=n[1].length+1:(x=n[2].search(this.rules.other.nonSpaceChar),x=x>4?1:x,d=v.slice(x),x+=n[1].length),f&&this.rules.other.blankLine.test(p)&&(u+=p+`
`,e=e.substring(p.length+1),s=!0),!s){let h=this.rules.other.nextBulletRegex(x),m=this.rules.other.hrRegex(x),b=this.rules.other.fencesBeginRegex(x),w=this.rules.other.headingBeginRegex(x),k=this.rules.other.htmlBeginRegex(x);for(;e;){let M=e.split(`
`,1)[0],R;if(p=M,this.options.pedantic?(p=p.replace(this.rules.other.listReplaceNesting,"  "),R=p):R=p.replace(this.rules.other.tabCharGlobal,"    "),b.test(p)||w.test(p)||k.test(p)||h.test(p)||m.test(p))break;if(R.search(this.rules.other.nonSpaceChar)>=x||!p.trim())d+=`
`+R.slice(x);else{if(f||v.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||b.test(v)||w.test(v)||m.test(v))break;d+=`
`+p}!f&&!p.trim()&&(f=!0),u+=M+`
`,e=e.substring(M.length+1),v=R.slice(x)}}r.loose||(o?r.loose=!0:this.rules.other.doubleBlankLine.test(u)&&(o=!0));let y=null,A;this.options.gfm&&(y=this.rules.other.listIsTask.exec(d),y&&(A=y[0]!=="[ ] ",d=d.replace(this.rules.other.listReplaceTask,""))),r.items.push({type:"list_item",raw:u,task:!!y,checked:A,loose:!1,text:d,tokens:[]}),r.raw+=u}let l=r.items.at(-1);if(l)l.raw=l.raw.trimEnd(),l.text=l.text.trimEnd();else return;r.raw=r.raw.trimEnd();for(let s=0;s<r.items.length;s++)if(this.lexer.state.top=!1,r.items[s].tokens=this.lexer.blockTokens(r.items[s].text,[]),!r.loose){let u=r.items[s].tokens.filter(v=>v.type==="space"),d=u.length>0&&u.some(v=>this.rules.other.anyLine.test(v.raw));r.loose=d}if(r.loose)for(let s=0;s<r.items.length;s++)r.items[s].loose=!0;return r}}html(e){let n=this.rules.block.html.exec(e);if(n)return{type:"html",block:!0,raw:n[0],pre:n[1]==="pre"||n[1]==="script"||n[1]==="style",text:n[0]}}def(e){let n=this.rules.block.def.exec(e);if(n){let t=n[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),a=n[2]?n[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",r=n[3]?n[3].substring(1,n[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):n[3];return{type:"def",tag:t,raw:n[0],href:a,title:r}}}table(e){let n=this.rules.block.table.exec(e);if(!n||!this.rules.other.tableDelimiter.test(n[2]))return;let t=wy(n[1]),a=n[2].replace(this.rules.other.tableAlignChars,"").split("|"),r=n[3]?.trim()?n[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],i={type:"table",raw:n[0],header:[],align:[],rows:[]};if(t.length===a.length){for(let o of a)this.rules.other.tableAlignRight.test(o)?i.align.push("right"):this.rules.other.tableAlignCenter.test(o)?i.align.push("center"):this.rules.other.tableAlignLeft.test(o)?i.align.push("left"):i.align.push(null);for(let o=0;o<t.length;o++)i.header.push({text:t[o],tokens:this.lexer.inline(t[o]),header:!0,align:i.align[o]});for(let o of r)i.rows.push(wy(o,i.header.length).map((l,s)=>({text:l,tokens:this.lexer.inline(l),header:!1,align:i.align[s]})));return i}}lheading(e){let n=this.rules.block.lheading.exec(e);if(n)return{type:"heading",raw:n[0],depth:n[2].charAt(0)==="="?1:2,text:n[1],tokens:this.lexer.inline(n[1])}}paragraph(e){let n=this.rules.block.paragraph.exec(e);if(n){let t=n[1].charAt(n[1].length-1)===`
`?n[1].slice(0,-1):n[1];return{type:"paragraph",raw:n[0],text:t,tokens:this.lexer.inline(t)}}}text(e){let n=this.rules.block.text.exec(e);if(n)return{type:"text",raw:n[0],text:n[0],tokens:this.lexer.inline(n[0])}}escape(e){let n=this.rules.inline.escape.exec(e);if(n)return{type:"escape",raw:n[0],text:n[1]}}tag(e){let n=this.rules.inline.tag.exec(e);if(n)return!this.lexer.state.inLink&&this.rules.other.startATag.test(n[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(n[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(n[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(n[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:n[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:n[0]}}link(e){let n=this.rules.inline.link.exec(e);if(n){let t=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(t)){if(!this.rules.other.endAngleBracket.test(t))return;let i=wl(t.slice(0,-1),"\\");if((t.length-i.length)%2===0)return}else{let i=lC(n[2],"()");if(i===-2)return;if(i>-1){let l=(n[0].indexOf("!")===0?5:4)+n[1].length+i;n[2]=n[2].substring(0,i),n[0]=n[0].substring(0,l).trim(),n[3]=""}}let a=n[2],r="";if(this.options.pedantic){let i=this.rules.other.pedanticHrefTitle.exec(a);i&&(a=i[1],r=i[3])}else r=n[3]?n[3].slice(1,-1):"";return a=a.trim(),this.rules.other.startAngleBracket.test(a)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(t)?a=a.slice(1):a=a.slice(1,-1)),Ny(n,{href:a&&a.replace(this.rules.inline.anyPunctuation,"$1"),title:r&&r.replace(this.rules.inline.anyPunctuation,"$1")},n[0],this.lexer,this.rules)}}reflink(e,n){let t;if((t=this.rules.inline.reflink.exec(e))||(t=this.rules.inline.nolink.exec(e))){let a=(t[2]||t[1]).replace(this.rules.other.multipleSpaceGlobal," "),r=n[a.toLowerCase()];if(!r){let i=t[0].charAt(0);return{type:"text",raw:i,text:i}}return Ny(t,r,t[0],this.lexer,this.rules)}}emStrong(e,n,t=""){let a=this.rules.inline.emStrongLDelim.exec(e);if(!a||a[3]&&t.match(this.rules.other.unicodeAlphaNumeric))return;if(!(a[1]||a[2]||"")||!t||this.rules.inline.punctuation.exec(t)){let i=[...a[0]].length-1,o,l,s=i,u=0,d=a[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(d.lastIndex=0,n=n.slice(-1*e.length+i);(a=d.exec(n))!=null;){if(o=a[1]||a[2]||a[3]||a[4]||a[5]||a[6],!o)continue;if(l=[...o].length,a[3]||a[4]){s+=l;continue}else if((a[5]||a[6])&&i%3&&!((i+l)%3)){u+=l;continue}if(s-=l,s>0)continue;l=Math.min(l,l+s+u);let v=[...a[0]][0].length,p=e.slice(0,i+a.index+v+l);if(Math.min(i,l)%2){let x=p.slice(1,-1);return{type:"em",raw:p,text:x,tokens:this.lexer.inlineTokens(x)}}let f=p.slice(2,-2);return{type:"strong",raw:p,text:f,tokens:this.lexer.inlineTokens(f)}}}}codespan(e){let n=this.rules.inline.code.exec(e);if(n){let t=n[2].replace(this.rules.other.newLineCharGlobal," "),a=this.rules.other.nonSpaceChar.test(t),r=this.rules.other.startingSpaceChar.test(t)&&this.rules.other.endingSpaceChar.test(t);return a&&r&&(t=t.substring(1,t.length-1)),{type:"codespan",raw:n[0],text:t}}}br(e){let n=this.rules.inline.br.exec(e);if(n)return{type:"br",raw:n[0]}}del(e){let n=this.rules.inline.del.exec(e);if(n)return{type:"del",raw:n[0],text:n[2],tokens:this.lexer.inlineTokens(n[2])}}autolink(e){let n=this.rules.inline.autolink.exec(e);if(n){let t,a;return n[2]==="@"?(t=n[1],a="mailto:"+t):(t=n[1],a=t),{type:"link",raw:n[0],text:t,href:a,tokens:[{type:"text",raw:t,text:t}]}}}url(e){let n;if(n=this.rules.inline.url.exec(e)){let t,a;if(n[2]==="@")t=n[0],a="mailto:"+t;else{let r;do r=n[0],n[0]=this.rules.inline._backpedal.exec(n[0])?.[0]??"";while(r!==n[0]);t=n[0],n[1]==="www."?a="http://"+n[0]:a=n[0]}return{type:"link",raw:n[0],text:t,href:a,tokens:[{type:"text",raw:t,text:t}]}}}inlineText(e){let n=this.rules.inline.text.exec(e);if(n){let t=this.lexer.state.inRawBlock;return{type:"text",raw:n[0],text:n[0],escaped:t}}}},ra=class Nm{tokens;options;state;tokenizer;inlineQueue;constructor(n){this.tokens=[],this.tokens.links=Object.create(null),this.options=n||zr,this.options.tokenizer=this.options.tokenizer||new Au,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};let t={other:xn,block:Su.normal,inline:yl.normal};this.options.pedantic?(t.block=Su.pedantic,t.inline=yl.pedantic):this.options.gfm&&(t.block=Su.gfm,this.options.breaks?t.inline=yl.breaks:t.inline=yl.gfm),this.tokenizer.rules=t}static get rules(){return{block:Su,inline:yl}}static lex(n,t){return new Nm(t).lex(n)}static lexInline(n,t){return new Nm(t).inlineTokens(n)}lex(n){n=n.replace(xn.carriageReturn,`
`),this.blockTokens(n,this.tokens);for(let t=0;t<this.inlineQueue.length;t++){let a=this.inlineQueue[t];this.inlineTokens(a.src,a.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(n,t=[],a=!1){for(this.options.pedantic&&(n=n.replace(xn.tabCharGlobal,"    ").replace(xn.spaceLine,""));n;){let r;if(this.options.extensions?.block?.some(o=>(r=o.call({lexer:this},n,t))?(n=n.substring(r.raw.length),t.push(r),!0):!1))continue;if(r=this.tokenizer.space(n)){n=n.substring(r.raw.length);let o=t.at(-1);r.raw.length===1&&o!==void 0?o.raw+=`
`:t.push(r);continue}if(r=this.tokenizer.code(n)){n=n.substring(r.raw.length);let o=t.at(-1);o?.type==="paragraph"||o?.type==="text"?(o.raw+=`
`+r.raw,o.text+=`
`+r.text,this.inlineQueue.at(-1).src=o.text):t.push(r);continue}if(r=this.tokenizer.fences(n)){n=n.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.heading(n)){n=n.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.hr(n)){n=n.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.blockquote(n)){n=n.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.list(n)){n=n.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.html(n)){n=n.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.def(n)){n=n.substring(r.raw.length);let o=t.at(-1);o?.type==="paragraph"||o?.type==="text"?(o.raw+=`
`+r.raw,o.text+=`
`+r.raw,this.inlineQueue.at(-1).src=o.text):this.tokens.links[r.tag]||(this.tokens.links[r.tag]={href:r.href,title:r.title});continue}if(r=this.tokenizer.table(n)){n=n.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.lheading(n)){n=n.substring(r.raw.length),t.push(r);continue}let i=n;if(this.options.extensions?.startBlock){let o=1/0,l=n.slice(1),s;this.options.extensions.startBlock.forEach(u=>{s=u.call({lexer:this},l),typeof s=="number"&&s>=0&&(o=Math.min(o,s))}),o<1/0&&o>=0&&(i=n.substring(0,o+1))}if(this.state.top&&(r=this.tokenizer.paragraph(i))){let o=t.at(-1);a&&o?.type==="paragraph"?(o.raw+=`
`+r.raw,o.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=o.text):t.push(r),a=i.length!==n.length,n=n.substring(r.raw.length);continue}if(r=this.tokenizer.text(n)){n=n.substring(r.raw.length);let o=t.at(-1);o?.type==="text"?(o.raw+=`
`+r.raw,o.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=o.text):t.push(r);continue}if(n){let o="Infinite loop on byte: "+n.charCodeAt(0);if(this.options.silent){console.error(o);break}else throw new Error(o)}}return this.state.top=!0,t}inline(n,t=[]){return this.inlineQueue.push({src:n,tokens:t}),t}inlineTokens(n,t=[]){let a=n,r=null;if(this.tokens.links){let l=Object.keys(this.tokens.links);if(l.length>0)for(;(r=this.tokenizer.rules.inline.reflinkSearch.exec(a))!=null;)l.includes(r[0].slice(r[0].lastIndexOf("[")+1,-1))&&(a=a.slice(0,r.index)+"["+"a".repeat(r[0].length-2)+"]"+a.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(r=this.tokenizer.rules.inline.anyPunctuation.exec(a))!=null;)a=a.slice(0,r.index)+"++"+a.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;(r=this.tokenizer.rules.inline.blockSkip.exec(a))!=null;)a=a.slice(0,r.index)+"["+"a".repeat(r[0].length-2)+"]"+a.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);let i=!1,o="";for(;n;){i||(o=""),i=!1;let l;if(this.options.extensions?.inline?.some(u=>(l=u.call({lexer:this},n,t))?(n=n.substring(l.raw.length),t.push(l),!0):!1))continue;if(l=this.tokenizer.escape(n)){n=n.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.tag(n)){n=n.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.link(n)){n=n.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.reflink(n,this.tokens.links)){n=n.substring(l.raw.length);let u=t.at(-1);l.type==="text"&&u?.type==="text"?(u.raw+=l.raw,u.text+=l.text):t.push(l);continue}if(l=this.tokenizer.emStrong(n,a,o)){n=n.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.codespan(n)){n=n.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.br(n)){n=n.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.del(n)){n=n.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.autolink(n)){n=n.substring(l.raw.length),t.push(l);continue}if(!this.state.inLink&&(l=this.tokenizer.url(n))){n=n.substring(l.raw.length),t.push(l);continue}let s=n;if(this.options.extensions?.startInline){let u=1/0,d=n.slice(1),v;this.options.extensions.startInline.forEach(p=>{v=p.call({lexer:this},d),typeof v=="number"&&v>=0&&(u=Math.min(u,v))}),u<1/0&&u>=0&&(s=n.substring(0,u+1))}if(l=this.tokenizer.inlineText(s)){n=n.substring(l.raw.length),l.raw.slice(-1)!=="_"&&(o=l.raw.slice(-1)),i=!0;let u=t.at(-1);u?.type==="text"?(u.raw+=l.raw,u.text+=l.text):t.push(l);continue}if(n){let u="Infinite loop on byte: "+n.charCodeAt(0);if(this.options.silent){console.error(u);break}else throw new Error(u)}}return t}},Eu=class{options;parser;constructor(e){this.options=e||zr}space(e){return""}code({text:e,lang:n,escaped:t}){let a=(n||"").match(xn.notSpaceStart)?.[0],r=e.replace(xn.endingNewline,"")+`
`;return a?'<pre><code class="language-'+Ot(a)+'">'+(t?r:Ot(r,!0))+`</code></pre>
`:"<pre><code>"+(t?r:Ot(r,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}heading({tokens:e,depth:n}){return`<h${n}>${this.parser.parseInline(e)}</h${n}>
`}hr(e){return`<hr>
`}list(e){let n=e.ordered,t=e.start,a="";for(let o=0;o<e.items.length;o++){let l=e.items[o];a+=this.listitem(l)}let r=n?"ol":"ul",i=n&&t!==1?' start="'+t+'"':"";return"<"+r+i+`>
`+a+"</"+r+`>
`}listitem(e){let n="";if(e.task){let t=this.checkbox({checked:!!e.checked});e.loose?e.tokens[0]?.type==="paragraph"?(e.tokens[0].text=t+" "+e.tokens[0].text,e.tokens[0].tokens&&e.tokens[0].tokens.length>0&&e.tokens[0].tokens[0].type==="text"&&(e.tokens[0].tokens[0].text=t+" "+Ot(e.tokens[0].tokens[0].text),e.tokens[0].tokens[0].escaped=!0)):e.tokens.unshift({type:"text",raw:t+" ",text:t+" ",escaped:!0}):n+=t+" "}return n+=this.parser.parse(e.tokens,!!e.loose),`<li>${n}</li>
`}checkbox({checked:e}){return"<input "+(e?'checked="" ':"")+'disabled="" type="checkbox">'}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let n="",t="";for(let r=0;r<e.header.length;r++)t+=this.tablecell(e.header[r]);n+=this.tablerow({text:t});let a="";for(let r=0;r<e.rows.length;r++){let i=e.rows[r];t="";for(let o=0;o<i.length;o++)t+=this.tablecell(i[o]);a+=this.tablerow({text:t})}return a&&(a=`<tbody>${a}</tbody>`),`<table>
<thead>
`+n+`</thead>
`+a+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let n=this.parser.parseInline(e.tokens),t=e.header?"th":"td";return(e.align?`<${t} align="${e.align}">`:`<${t}>`)+n+`</${t}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${Ot(e,!0)}</code>`}br(e){return"<br>"}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:n,tokens:t}){let a=this.parser.parseInline(t),r=yy(e);if(r===null)return a;e=r;let i='<a href="'+e+'"';return n&&(i+=' title="'+Ot(n)+'"'),i+=">"+a+"</a>",i}image({href:e,title:n,text:t,tokens:a}){a&&(t=this.parser.parseInline(a,this.parser.textRenderer));let r=yy(e);if(r===null)return Ot(t);e=r;let i=`<img src="${e}" alt="${t}"`;return n&&(i+=` title="${Ot(n)}"`),i+=">",i}text(e){return"tokens"in e&&e.tokens?this.parser.parseInline(e.tokens):"escaped"in e&&e.escaped?e.text:Ot(e.text)}},Dm=class{strong({text:e}){return e}em({text:e}){return e}codespan({text:e}){return e}del({text:e}){return e}html({text:e}){return e}text({text:e}){return e}link({text:e}){return""+e}image({text:e}){return""+e}br(){return""}},ia=class Tm{options;renderer;textRenderer;constructor(n){this.options=n||zr,this.options.renderer=this.options.renderer||new Eu,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Dm}static parse(n,t){return new Tm(t).parse(n)}static parseInline(n,t){return new Tm(t).parseInline(n)}parse(n,t=!0){let a="";for(let r=0;r<n.length;r++){let i=n[r];if(this.options.extensions?.renderers?.[i.type]){let l=i,s=this.options.extensions.renderers[l.type].call({parser:this},l);if(s!==!1||!["space","hr","heading","code","table","blockquote","list","html","paragraph","text"].includes(l.type)){a+=s||"";continue}}let o=i;switch(o.type){case"space":{a+=this.renderer.space(o);continue}case"hr":{a+=this.renderer.hr(o);continue}case"heading":{a+=this.renderer.heading(o);continue}case"code":{a+=this.renderer.code(o);continue}case"table":{a+=this.renderer.table(o);continue}case"blockquote":{a+=this.renderer.blockquote(o);continue}case"list":{a+=this.renderer.list(o);continue}case"html":{a+=this.renderer.html(o);continue}case"paragraph":{a+=this.renderer.paragraph(o);continue}case"text":{let l=o,s=this.renderer.text(l);for(;r+1<n.length&&n[r+1].type==="text";)l=n[++r],s+=`
`+this.renderer.text(l);t?a+=this.renderer.paragraph({type:"paragraph",raw:s,text:s,tokens:[{type:"text",raw:s,text:s,escaped:!0}]}):a+=s;continue}default:{let l='Token with "'+o.type+'" type was not found.';if(this.options.silent)return console.error(l),"";throw new Error(l)}}}return a}parseInline(n,t=this.renderer){let a="";for(let r=0;r<n.length;r++){let i=n[r];if(this.options.extensions?.renderers?.[i.type]){let l=this.options.extensions.renderers[i.type].call({parser:this},i);if(l!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(i.type)){a+=l||"";continue}}let o=i;switch(o.type){case"escape":{a+=t.text(o);break}case"html":{a+=t.html(o);break}case"link":{a+=t.link(o);break}case"image":{a+=t.image(o);break}case"strong":{a+=t.strong(o);break}case"em":{a+=t.em(o);break}case"codespan":{a+=t.codespan(o);break}case"br":{a+=t.br(o);break}case"del":{a+=t.del(o);break}case"text":{a+=t.text(o);break}default:{let l='Token with "'+o.type+'" type was not found.';if(this.options.silent)return console.error(l),"";throw new Error(l)}}}return a}},ku=class{options;block;constructor(e){this.options=e||zr}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}provideLexer(){return this.block?ra.lex:ra.lexInline}provideParser(){return this.block?ia.parse:ia.parseInline}},uC=class{defaults=Cm();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=ia;Renderer=Eu;TextRenderer=Dm;Lexer=ra;Tokenizer=Au;Hooks=ku;constructor(...e){this.use(...e)}walkTokens(e,n){let t=[];for(let a of e)switch(t=t.concat(n.call(this,a)),a.type){case"table":{let r=a;for(let i of r.header)t=t.concat(this.walkTokens(i.tokens,n));for(let i of r.rows)for(let o of i)t=t.concat(this.walkTokens(o.tokens,n));break}case"list":{let r=a;t=t.concat(this.walkTokens(r.items,n));break}default:{let r=a;this.defaults.extensions?.childTokens?.[r.type]?this.defaults.extensions.childTokens[r.type].forEach(i=>{let o=r[i].flat(1/0);t=t.concat(this.walkTokens(o,n))}):r.tokens&&(t=t.concat(this.walkTokens(r.tokens,n)))}}return t}use(...e){let n=this.defaults.extensions||{renderers:{},childTokens:{}};return e.forEach(t=>{let a={...t};if(a.async=this.defaults.async||a.async||!1,t.extensions&&(t.extensions.forEach(r=>{if(!r.name)throw new Error("extension name required");if("renderer"in r){let i=n.renderers[r.name];i?n.renderers[r.name]=function(...o){let l=r.renderer.apply(this,o);return l===!1&&(l=i.apply(this,o)),l}:n.renderers[r.name]=r.renderer}if("tokenizer"in r){if(!r.level||r.level!=="block"&&r.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let i=n[r.level];i?i.unshift(r.tokenizer):n[r.level]=[r.tokenizer],r.start&&(r.level==="block"?n.startBlock?n.startBlock.push(r.start):n.startBlock=[r.start]:r.level==="inline"&&(n.startInline?n.startInline.push(r.start):n.startInline=[r.start]))}"childTokens"in r&&r.childTokens&&(n.childTokens[r.name]=r.childTokens)}),a.extensions=n),t.renderer){let r=this.defaults.renderer||new Eu(this.defaults);for(let i in t.renderer){if(!(i in r))throw new Error(`renderer '${i}' does not exist`);if(["options","parser"].includes(i))continue;let o=i,l=t.renderer[o],s=r[o];r[o]=(...u)=>{let d=l.apply(r,u);return d===!1&&(d=s.apply(r,u)),d||""}}a.renderer=r}if(t.tokenizer){let r=this.defaults.tokenizer||new Au(this.defaults);for(let i in t.tokenizer){if(!(i in r))throw new Error(`tokenizer '${i}' does not exist`);if(["options","rules","lexer"].includes(i))continue;let o=i,l=t.tokenizer[o],s=r[o];r[o]=(...u)=>{let d=l.apply(r,u);return d===!1&&(d=s.apply(r,u)),d}}a.tokenizer=r}if(t.hooks){let r=this.defaults.hooks||new ku;for(let i in t.hooks){if(!(i in r))throw new Error(`hook '${i}' does not exist`);if(["options","block"].includes(i))continue;let o=i,l=t.hooks[o],s=r[o];ku.passThroughHooks.has(i)?r[o]=u=>{if(this.defaults.async)return Promise.resolve(l.call(r,u)).then(v=>s.call(r,v));let d=l.call(r,u);return s.call(r,d)}:r[o]=(...u)=>{let d=l.apply(r,u);return d===!1&&(d=s.apply(r,u)),d}}a.hooks=r}if(t.walkTokens){let r=this.defaults.walkTokens,i=t.walkTokens;a.walkTokens=function(o){let l=[];return l.push(i.call(this,o)),r&&(l=l.concat(r.call(this,o))),l}}this.defaults={...this.defaults,...a}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,n){return ra.lex(e,n??this.defaults)}parser(e,n){return ia.parse(e,n??this.defaults)}parseMarkdown(e){return(t,a)=>{let r={...a},i={...this.defaults,...r},o=this.onError(!!i.silent,!!i.async);if(this.defaults.async===!0&&r.async===!1)return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof t>"u"||t===null)return o(new Error("marked(): input parameter is undefined or null"));if(typeof t!="string")return o(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(t)+", string expected"));i.hooks&&(i.hooks.options=i,i.hooks.block=e);let l=i.hooks?i.hooks.provideLexer():e?ra.lex:ra.lexInline,s=i.hooks?i.hooks.provideParser():e?ia.parse:ia.parseInline;if(i.async)return Promise.resolve(i.hooks?i.hooks.preprocess(t):t).then(u=>l(u,i)).then(u=>i.hooks?i.hooks.processAllTokens(u):u).then(u=>i.walkTokens?Promise.all(this.walkTokens(u,i.walkTokens)).then(()=>u):u).then(u=>s(u,i)).then(u=>i.hooks?i.hooks.postprocess(u):u).catch(o);try{i.hooks&&(t=i.hooks.preprocess(t));let u=l(t,i);i.hooks&&(u=i.hooks.processAllTokens(u)),i.walkTokens&&this.walkTokens(u,i.walkTokens);let d=s(u,i);return i.hooks&&(d=i.hooks.postprocess(d)),d}catch(u){return o(u)}}}onError(e,n){return t=>{if(t.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let a="<p>An error occurred:</p><pre>"+Ot(t.message+"",!0)+"</pre>";return n?Promise.resolve(a):a}if(n)return Promise.reject(t);throw t}}},Er=new uC;function W(e,n){return Er.parse(e,n)}W.options=W.setOptions=function(e){return Er.setOptions(e),W.defaults=Er.defaults,Ty(W.defaults),W};W.getDefaults=Cm;W.defaults=zr;W.use=function(...e){return Er.use(...e),W.defaults=Er.defaults,Ty(W.defaults),W};W.walkTokens=function(e,n){return Er.walkTokens(e,n)};W.parseInline=Er.parseInline;W.Parser=ia;W.parser=ia.parse;W.Renderer=Eu;W.TextRenderer=Dm;W.Lexer=ra;W.lexer=ra.lex;W.Tokenizer=Au;W.Hooks=ku;W.parse=W;var dR=W.options,pR=W.setOptions,mR=W.use,fR=W.walkTokens,gR=W.parseInline;var hR=ia.parse,vR=ra.lex;var dn=N(Mr(),1);function pC({text:e,label:n="Copy"}){let[t,a]=Dr.useState(!1);return(0,dn.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard?.writeText(e).then(()=>{a(!0),window.setTimeout(()=>a(!1),1400)},()=>{})},className:"rounded-md border border-[var(--border)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)] transition hover:border-[var(--primary)]/50 hover:text-[var(--foreground)]",children:t?"Copied":n})}function Zi({code:e,filename:n,maxHeight:t=420}){return(0,dn.jsxs)("div",{className:"overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]",children:[(0,dn.jsxs)("div",{className:"flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-2",children:[(0,dn.jsx)("span",{className:"truncate font-mono text-[11px] text-[var(--muted)]",children:n??"code"}),(0,dn.jsx)(pC,{text:e})]}),(0,dn.jsx)("pre",{className:"overflow-auto p-4 font-mono text-[12.5px] leading-relaxed text-[var(--foreground)]",style:{maxHeight:t},children:(0,dn.jsx)("code",{children:e})})]})}function _y({tabs:e,active:n,onChange:t}){return(0,dn.jsx)("div",{role:"tablist",className:"flex flex-wrap gap-1.5",children:e.map(a=>{let r=a.id===n;return(0,dn.jsx)("button",{role:"tab","aria-selected":r,type:"button",onClick:()=>t(a.id),className:["rounded-lg border px-3 py-1.5 text-xs font-medium transition",r?"border-[var(--primary)]/50 bg-[var(--primary)]/10 text-[var(--foreground)]":"border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]"].join(" "),children:a.label},a.id)})})}function Qi({eyebrow:e,title:n,lead:t,id:a}){return(0,dn.jsxs)("div",{id:a,className:"mb-8 max-w-2xl scroll-mt-24",children:[e?(0,dn.jsx)("p",{className:"mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--primary)]",children:e}):null,(0,dn.jsx)("h2",{className:"text-2xl font-bold tracking-tight sm:text-3xl",children:n}),t?(0,dn.jsx)("p",{className:"mt-3 text-[15px] leading-relaxed text-[var(--muted-foreground)]",children:t}):null]})}function Pa({source:e}){let n=Dr.useMemo(()=>{let t=W.parse(e??"",{gfm:!0,breaks:!1,async:!1});return typeof t=="string"?t.replace(/(src|href)="docs\//g,'$1="./'):""},[e]);return(0,dn.jsx)("div",{className:"md",dangerouslySetInnerHTML:{__html:n}})}function Hy(){let[e,n]=Dr.useState(()=>typeof document>"u"?"dark":document.documentElement.dataset.theme==="light"?"light":"dark");return Dr.useEffect(()=>{document.documentElement.dataset.theme=e;try{window.localStorage.setItem("ui-farm-theme",e)}catch{}},[e]),{theme:e,toggle:()=>n(t=>t==="dark"?"light":"dark")}}var c=N(Mr(),1),mC=["Foundation","Layout","Forms","Feedback","Navigation","Data","Media","Chat","Marketing"],fC={Foundation:"primary",Layout:"outline",Forms:"accent",Feedback:"warning",Navigation:"success",Data:"primary",Media:"accent",Chat:"success",Marketing:"warning"};function Iy(e){return ln.find(n=>n.slug===e)}function gC({category:e}){return(0,c.jsx)(Ce,{variant:fC[e]??"default",dot:!0,children:e})}function Vy({c:e}){return(0,c.jsxs)("a",{href:`#/component/${e.slug}`,className:"group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-md",children:[(0,c.jsx)("div",{className:"bg-dot-pattern flex h-44 items-center justify-center overflow-hidden p-4",children:(0,c.jsx)("div",{className:"pointer-events-none max-h-full w-full origin-center scale-[0.82] overflow-hidden",children:(0,c.jsx)(Pi,{slug:e.slug})})}),(0,c.jsxs)("div",{className:"flex flex-1 flex-col gap-1.5 border-t border-[var(--border)] p-4",children:[(0,c.jsxs)("div",{className:"flex items-center justify-between gap-2",children:[(0,c.jsx)("h3",{className:"text-[15px] font-bold tracking-tight",children:e.name}),(0,c.jsx)("span",{className:"text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]",children:e.category})]}),(0,c.jsx)("p",{className:"text-[13px] leading-relaxed text-[var(--muted)]",children:e.summary})]})]})}function Uy(){let e=["button","badge","card","alert","input","tabs"].map(Iy).filter(Boolean),n=[{title:"Copy, do not install",body:"Every component is one file. Open it, copy it into your project, and it is yours \u2014 no runtime dependency, no version to keep in sync, no breaking release that can break your layout."},{title:"Three variants, one source",body:"React + TypeScript is the source of truth. The JavaScript build is generated from it by esbuild, and the Angular build is a standalone component with signals \u2014 so the three cannot drift."},{title:"Four styling systems",body:"Tailwind utilities, a plain-CSS build, Bootstrap 5 classes and a Material UI theme. All four read the same token names, so colours match across a page that mixes them."},{title:"A Studio for every component",body:"Every component also has a Studio page: its props as sliders, switches, selects and JSON boxes beside a live preview, with the usage snippet, the source file with your values baked into the defaults, and a shareable URL."},{title:"Docs with live previews",body:`Each of the ${ln.length} pages has a live preview, the three code variants with a copy button, a props table, when-to-use guidance and the accessibility behaviour.`},{title:"Server-rendered templates",body:`${Ie.ejs} EJS partials for Express \u2014 layout, nav, footer, forms, table, modal \u2014 that need no client JavaScript: the menu is a <details> element and the modal is a native <dialog>.`},{title:"Accessible by default",body:"Real <button> elements, focus-visible rings on both themes, aria-busy while loading, labelled form fields, keyboard-driven dialog, menu, tabs and accordion."}];return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("section",{className:"relative overflow-hidden border-b border-[var(--border)]",children:[(0,c.jsx)("div",{className:"bg-grid-pattern pointer-events-none absolute inset-0 opacity-60","aria-hidden":"true"}),(0,c.jsxs)("div",{className:"relative mx-auto grid max-w-7xl items-start gap-12 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_1fr]",children:[(0,c.jsxs)("div",{children:[(0,c.jsxs)("div",{className:"mb-5 flex flex-wrap gap-2",children:[(0,c.jsx)(Ce,{variant:"primary",dot:!0,children:"v0.1"}),(0,c.jsxs)(Ce,{children:[Ie.components," components"]}),(0,c.jsxs)(Ce,{variant:"accent",children:[Ie.files.total," source files"]}),(0,c.jsx)(Ce,{variant:"outline",children:"0 dependencies"})]}),(0,c.jsxs)("h1",{className:"text-4xl font-bold tracking-tight sm:text-6xl",children:["Components you ",(0,c.jsx)("span",{className:"text-[var(--primary)]",children:"own"}),"."]}),(0,c.jsx)("p",{className:"mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted-foreground)]",children:"UI Farm is not a package you install. It is a set of single-file components and a documentation site: open a component, take its source file, and add it to your own project. From that moment the code is yours \u2014 edit it, extend it, delete the parts you do not use."}),(0,c.jsxs)("div",{className:"mt-8 flex flex-wrap gap-3",children:[(0,c.jsxs)("a",{href:"#/components",className:Jt("primary","lg"),children:["Browse ",Ie.components," components"]}),(0,c.jsx)("a",{href:"#/docs",className:Jt("outline","lg"),children:"Read the docs"})]}),(0,c.jsx)("p",{className:"mt-6 font-mono text-xs text-[var(--muted)]",children:"npm run dev \xB7 localhost:3000 in the repo \xB7 this page is the static showcase"})]}),(0,c.jsxs)("div",{className:"space-y-4",children:[(0,c.jsx)(xl,{label:"live \xB7 button",children:(0,c.jsx)(Pi,{slug:"button"})}),(0,c.jsxs)("div",{className:"grid gap-4 sm:grid-cols-2",children:[(0,c.jsx)(xl,{label:"live \xB7 badge",children:(0,c.jsx)(Pi,{slug:"badge"})}),(0,c.jsx)(xl,{label:"live \xB7 alert",children:(0,c.jsx)(Pi,{slug:"alert"})})]})]})]})]}),(0,c.jsx)("section",{className:"border-b border-[var(--border)] bg-[var(--surface)]/40",children:(0,c.jsx)("div",{className:"mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-10 sm:px-6 md:grid-cols-5",children:[[Ie.components,"components"],[Ie.files.total,"source files"],["3","variants \u2014 TSX, JSX, Angular"],["4","styling systems"],["0","runtime dependencies"]].map(([t,a])=>(0,c.jsxs)("div",{children:[(0,c.jsx)("div",{className:"text-3xl font-bold tracking-tight",children:t}),(0,c.jsx)("div",{className:"mt-1 text-[12px] leading-snug text-[var(--muted)]",children:a})]},String(a)))})}),(0,c.jsxs)("section",{className:"mx-auto max-w-7xl px-5 py-16 sm:px-6",children:[(0,c.jsx)(Qi,{eyebrow:"Why copy-paste",title:"A library you own, not a dependency you rent",lead:"No package, no version to keep in sync, no breaking release. The trade is that the code lives in your repo \u2014 which is the point."}),(0,c.jsx)("div",{className:"grid gap-4 md:grid-cols-2 lg:grid-cols-3",children:n.map(t=>(0,c.jsx)(_i,{children:(0,c.jsxs)(tl,{children:[(0,c.jsx)(al,{className:"text-[17px]",children:t.title}),(0,c.jsx)(rl,{children:t.body})]})},t.title))})]}),(0,c.jsx)("section",{className:"border-y border-[var(--border)] bg-[var(--surface)]/30",children:(0,c.jsxs)("div",{className:"mx-auto max-w-7xl px-5 py-16 sm:px-6",children:[(0,c.jsx)(Qi,{eyebrow:"Live, not screenshots",title:"Every component on this page is the real component",lead:"These are the same files you copy into your project, bundled from the ui-farm repository at build time."}),(0,c.jsx)("div",{className:"grid gap-4 sm:grid-cols-2 lg:grid-cols-3",children:e.map(t=>(0,c.jsx)(Vy,{c:t},t.slug))}),(0,c.jsx)("div",{className:"mt-8",children:(0,c.jsxs)("a",{href:"#/components",className:Jt("outline","md"),children:["See all ",Ie.components," components \u2192"]})})]})}),(0,c.jsxs)("section",{className:"mx-auto max-w-7xl px-5 py-16 sm:px-6",children:[(0,c.jsx)(Qi,{eyebrow:"How it works",title:"Three steps, no install step",lead:"Pick a component, copy its file, import it. The token file is the only shared piece."}),(0,c.jsxs)("div",{className:"grid gap-6 lg:grid-cols-2",children:[(0,c.jsx)("ol",{className:"space-y-5",children:[["Pick a component","Open the component page and look at the live preview. Every variant and size is rendered, not described."],["Copy the file","Take the React + TypeScript source, the generated JavaScript, or the Angular standalone component. The copy button is on every code block."],["Own it","The file is now in your repo. Edit the classes, delete the branches you do not use, rename the props. Nothing else imports it."]].map(([t,a],r)=>(0,c.jsxs)("li",{className:"flex gap-4",children:[(0,c.jsx)("span",{className:"grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--primary)]/15 text-sm font-bold text-[var(--primary)]",children:r+1}),(0,c.jsxs)("div",{children:[(0,c.jsx)("h3",{className:"text-[15px] font-bold",children:t}),(0,c.jsx)("p",{className:"mt-1 text-sm leading-relaxed text-[var(--muted)]",children:a})]})]},t))}),(0,c.jsx)(Zi,{filename:"your-app/page.tsx",code:`import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Page() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="primary" size="md">Save changes</Button>
      <Button variant="outline">Cancel</Button>
      <Badge variant="success" dot>Live</Badge>
    </div>
  );
}`})]})]}),(0,c.jsx)("section",{className:"border-t border-[var(--border)] bg-[var(--surface)]/30",children:(0,c.jsxs)("div",{className:"mx-auto max-w-7xl px-5 py-16 sm:px-6",children:[(0,c.jsx)(Qi,{eyebrow:"Documentation",title:"Everything is written down"}),(0,c.jsx)("div",{className:"grid gap-4 sm:grid-cols-2 lg:grid-cols-4",children:[["Getting started","The copy-paste model, the token file, the first component.","#/docs/start"],["Styling systems","Tailwind, plain CSS, Bootstrap 5, Material UI \u2014 and how they agree.","#/docs/styling"],["Theming","Tokens, dark and light, and how to change the palette.","#/docs/theming"],["Architecture","How the three variants stay in sync.","#/docs/architecture"]].map(([t,a,r])=>(0,c.jsxs)("a",{href:r,className:"rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--primary)]/40",children:[(0,c.jsx)("h3",{className:"text-[15px] font-bold",children:t}),(0,c.jsx)("p",{className:"mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]",children:a})]},t))})]})})]})}function qy(){let[e,n]=Xi.useState(""),[t,a]=Xi.useState("All"),r=ln.filter(i=>{let o=t==="All"||i.category===t,l=e.trim().toLowerCase(),s=!l||i.name.toLowerCase().includes(l)||i.slug.includes(l)||i.summary.toLowerCase().includes(l)||i.overview.toLowerCase().includes(l);return o&&s});return(0,c.jsxs)("div",{className:"mx-auto max-w-7xl px-5 py-12 sm:px-6",children:[(0,c.jsx)(Qi,{eyebrow:`${Ie.components} components \xB7 ${Ie.files.total} source files`,title:"Components",lead:"Every card is a live preview of the real component. Click one for the preview, the three code variants, the props table and the accessibility notes."}),(0,c.jsxs)("div",{className:"mb-8 flex flex-col gap-3 sm:flex-row sm:items-center",children:[(0,c.jsx)("input",{type:"search",value:e,onChange:i=>n(i.target.value),placeholder:"Search components\u2026","aria-label":"Search components",className:"w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm outline-none transition focus:border-[var(--primary)]/60 sm:max-w-xs"}),(0,c.jsx)("div",{className:"flex flex-wrap gap-1.5",children:["All",...mC].map(i=>{let o=t===i,l=i==="All"?ln.length:ln.filter(s=>s.category===i).length;return(0,c.jsxs)("button",{type:"button",onClick:()=>a(i),className:["rounded-full border px-3 py-1.5 text-xs font-medium transition",o?"border-[var(--primary)]/50 bg-[var(--primary)]/10 text-[var(--foreground)]":"border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]"].join(" "),children:[i," ",(0,c.jsx)("span",{className:"opacity-60",children:l})]},i)})})]}),r.length===0?(0,c.jsxs)("p",{className:"text-sm text-[var(--muted)]",children:["No component matches \u201C",e,"\u201D."]}):(0,c.jsx)("div",{className:"grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",children:r.map(i=>(0,c.jsx)(Vy,{c:i},i.slug))})]})}function Gy({slug:e}){let n=Iy(e),[t,a]=Xi.useState("tsx");if(Xi.useEffect(()=>a("tsx"),[e]),!n)return(0,c.jsxs)("div",{className:"mx-auto max-w-3xl px-5 py-20 sm:px-6",children:[(0,c.jsxs)("h1",{className:"text-2xl font-bold",children:["No component called \u201C",e,"\u201D"]}),(0,c.jsxs)("p",{className:"mt-2 text-sm text-[var(--muted)]",children:["It is not in the registry. ",(0,c.jsx)("a",{className:"text-[var(--primary)]",href:"#/components",children:"Back to the index"}),"."]})]});let r=ln.findIndex(v=>v.slug===n.slug),i=ln[(r-1+ln.length)%ln.length],o=ln[(r+1)%ln.length],l=vy[n.slug],s=[{id:"tsx",label:"React \xB7 TypeScript"},{id:"jsx",label:"React \xB7 JavaScript"},{id:"angular",label:"Angular"}],u=t==="tsx"?l?.tsx:t==="jsx"?l?.jsx:l?.angular,d=t==="tsx"?l?.tsxFile:t==="jsx"?l?.jsxFile:l?.angularFile;return(0,c.jsxs)("div",{className:"mx-auto max-w-7xl px-5 py-10 sm:px-6",children:[(0,c.jsxs)("nav",{className:"mb-6 text-xs text-[var(--muted)]","aria-label":"Breadcrumb",children:[(0,c.jsx)("a",{href:"#/components",className:"hover:text-[var(--foreground)]",children:"Components"}),(0,c.jsx)("span",{className:"mx-2 opacity-50",children:"/"}),(0,c.jsx)("span",{className:"text-[var(--foreground)]",children:n.name})]}),(0,c.jsxs)("div",{className:"grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]",children:[(0,c.jsxs)("div",{className:"min-w-0",children:[(0,c.jsxs)("div",{className:"mb-4 flex flex-wrap items-center gap-3",children:[(0,c.jsx)("h1",{className:"text-3xl font-bold tracking-tight sm:text-4xl",children:n.name}),(0,c.jsx)(gC,{category:n.category}),n.client?(0,c.jsx)(Ce,{variant:"outline",children:"'use client'"}):null]}),(0,c.jsx)("p",{className:"max-w-2xl text-[15px] leading-relaxed text-[var(--muted-foreground)]",children:n.summary}),(0,c.jsx)("div",{id:"preview",className:"mt-6 scroll-mt-24",children:(0,c.jsx)(xl,{label:`live \xB7 ${n.name}`,children:(0,c.jsx)(Pi,{slug:n.slug})})}),(0,c.jsxs)("section",{id:"overview",className:"mt-10 scroll-mt-24",children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Overview"}),(0,c.jsx)("p",{className:"max-w-3xl text-[15px] leading-relaxed text-[var(--muted-foreground)]",children:n.overview})]}),(0,c.jsxs)("section",{id:"source",className:"mt-10 scroll-mt-24",children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Source"}),(0,c.jsxs)("div",{className:"mb-3 flex flex-wrap items-center justify-between gap-3",children:[(0,c.jsx)(_y,{tabs:s,active:t,onChange:v=>a(v)}),d?(0,c.jsxs)("a",{className:"text-xs text-[var(--muted)] underline decoration-dotted hover:text-[var(--foreground)]",href:`https://github.com/chaudharyvivek1/ui-farm/blob/main/${d}`,target:"_blank",rel:"noreferrer",children:[d," on GitHub \u2197"]}):null]}),u?(0,c.jsx)(Zi,{code:u,filename:d,maxHeight:520}):(0,c.jsxs)(br,{variant:"warning",children:[(0,c.jsx)(xr,{children:"No Angular build for this component"}),(0,c.jsxs)(yr,{children:["The registry lists ",(0,c.jsx)("code",{children:n.angularFile})," but the file was not found in the checkout this site was built from."]})]})]}),(0,c.jsxs)("section",{id:"props",className:"mt-10 scroll-mt-24",children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Props"}),(0,c.jsx)(hy,{rows:n.props})]}),(0,c.jsxs)("section",{id:"accessibility",className:"mt-10 grid scroll-mt-24 gap-6 md:grid-cols-2",children:[(0,c.jsxs)("div",{children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"When to use it"}),(0,c.jsx)("ul",{className:"space-y-2 text-sm leading-relaxed text-[var(--muted-foreground)]",children:n.whenToUse.map(v=>(0,c.jsxs)("li",{className:"flex gap-2",children:[(0,c.jsx)("span",{className:"mt-2 size-1.5 shrink-0 rounded-full bg-[var(--primary)]","aria-hidden":"true"}),(0,c.jsx)("span",{children:v})]},v))})]}),(0,c.jsxs)("div",{children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Accessibility"}),(0,c.jsx)("ul",{className:"space-y-2 text-sm leading-relaxed text-[var(--muted-foreground)]",children:n.accessibility.map(v=>(0,c.jsxs)("li",{className:"flex gap-2",children:[(0,c.jsx)("span",{className:"mt-2 size-1.5 shrink-0 rounded-full bg-[var(--success)]","aria-hidden":"true"}),(0,c.jsx)("span",{children:v})]},v))})]})]}),n.notes&&n.notes.length?(0,c.jsxs)("section",{className:"mt-10",children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Notes"}),(0,c.jsx)("ul",{className:"space-y-2 text-sm leading-relaxed text-[var(--muted-foreground)]",children:n.notes.map(v=>(0,c.jsxs)("li",{className:"flex gap-2",children:[(0,c.jsx)("span",{className:"mt-2 size-1.5 shrink-0 rounded-full bg-[var(--warning)]","aria-hidden":"true"}),(0,c.jsx)("span",{children:v})]},v))})]}):null,(0,c.jsxs)("div",{className:"mt-12 flex flex-wrap justify-between gap-4 border-t border-[var(--border)] pt-6 text-sm",children:[(0,c.jsxs)("a",{className:"text-[var(--muted)] hover:text-[var(--foreground)]",href:`#/component/${i.slug}`,children:["\u2190 ",i.name]}),(0,c.jsxs)("a",{className:"text-[var(--muted)] hover:text-[var(--foreground)]",href:`#/component/${o.slug}`,children:[o.name," \u2192"]})]})]}),(0,c.jsx)("aside",{className:"hidden lg:block",children:(0,c.jsxs)("div",{className:"sticky top-24 space-y-4 text-sm",children:[(0,c.jsxs)("div",{children:[(0,c.jsx)("p",{className:"mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:"On this page"}),(0,c.jsx)("ul",{className:"space-y-1.5 text-[13px] text-[var(--muted)]",children:[["preview","Preview"],["overview","Overview"],["source","Source"],["props","Props"],["accessibility","Accessibility"]].map(([v,p])=>(0,c.jsx)("li",{children:(0,c.jsx)("button",{type:"button",onClick:()=>document.getElementById(v)?.scrollIntoView({behavior:"smooth",block:"start"}),className:"text-left hover:text-[var(--foreground)]",children:p})},v))})]}),(0,c.jsxs)("div",{className:"rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4",children:[(0,c.jsx)("p",{className:"text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:"Exports"}),(0,c.jsx)("p",{className:"mt-2 font-mono text-[12px] leading-relaxed text-[var(--foreground)]",children:n.exports.join(", ")}),(0,c.jsxs)("p",{className:"mt-3 text-[12px] leading-relaxed text-[var(--muted)]",children:["Import from ",(0,c.jsxs)("code",{className:"text-[var(--foreground)]",children:["@/components/ui/",n.slug]}),"."]})]})]})})]})]})}function hC(){let e=ym.dark,n=ym.light,t=new Map(n.map(a=>[a.name,a.value]));return(0,c.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,c.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,c.jsx)("thead",{children:(0,c.jsx)("tr",{className:"bg-[var(--surface-muted)]/60",children:["Token","Dark","Light","Preview"].map(a=>(0,c.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:a},a))})}),(0,c.jsx)("tbody",{className:"divide-y divide-[var(--border)]",children:e.map(a=>(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-mono text-xs text-[var(--primary)]",children:a.name}),(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-mono text-xs text-[var(--muted)]",children:a.value}),(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-mono text-xs text-[var(--muted)]",children:t.get(a.name)??"\u2014"}),(0,c.jsx)("td",{className:"px-4 py-2.5",children:(0,c.jsx)("span",{className:"inline-block size-5 rounded border border-[var(--border)]",style:{background:a.value},"aria-hidden":"true"})})]},a.name))})]})})}function vC(){let e=[["Foundation","Button, Badge, Card, Avatar, Separator"],["Forms","Input, Text Input, Number Input, Currency Input, Phone Input, Password Input, Textarea, Select, Switch, Checkbox, Label"],["Feedback","Alert, Dialog, Tooltip, Progress, Skeleton"],["Navigation","Accordion, Tabs, Dropdown Menu"],["Data","Table, Data Table"]];return(0,c.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,c.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,c.jsx)("thead",{children:(0,c.jsx)("tr",{className:"bg-[var(--surface-muted)]/60",children:["Category","Components"].map(n=>(0,c.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:n},n))})}),(0,c.jsx)("tbody",{className:"divide-y divide-[var(--border)]",children:e.map(([n,t])=>(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:n}),(0,c.jsx)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:t})]},n))})]})})}var Bu=[{slug:"start",title:"Getting started",group:"Guides",body:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("p",{children:"UI Farm is not a package you install. It is a set of single-file components and a documentation site: you open a component, take its source file, and add it to your own project. From that moment the code is yours \u2014 edit it, extend it, delete the parts you do not use."}),(0,c.jsx)("h3",{children:"1. Copy the token file"}),(0,c.jsxs)("p",{children:["Every component reads its colours from CSS variables. Copy ",(0,c.jsx)("code",{children:"registry/theme.css"})," (or the token block in ",(0,c.jsx)("code",{children:"app/globals.css"}),") into your app's global stylesheet once."]}),(0,c.jsx)(Zi,{filename:"globals.css",code:`@import "tailwindcss";
@import "./theme.css";   /* --primary, --surface, --border, \u2026 */

@theme inline {
  --color-primary: var(--primary);
  --color-surface: var(--surface);
  --color-border: var(--border);
  /* \u2026 the rest of the tokens */
}`}),(0,c.jsx)("h3",{children:"2. Copy the component"}),(0,c.jsxs)("p",{children:["Take the React + TypeScript source from ",(0,c.jsx)("code",{children:"components/ui/<name>.tsx"}),", the generated JavaScript from ",(0,c.jsx)("code",{children:"lib/generated/js/<name>.jsx"}),", or the Angular standalone component from ",(0,c.jsx)("code",{children:"registry/angular/<name>.component.ts"}),"."]}),(0,c.jsx)("h3",{children:"3. Import it"}),(0,c.jsx)(Zi,{filename:"app/page.tsx",code:`import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Page() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="primary">Save changes</Button>
      <Badge variant="success" dot>Live</Badge>
    </div>
  );
}`}),(0,c.jsx)("h3",{children:"Running the docs site itself"}),(0,c.jsx)(Zi,{filename:"terminal",code:`npm install        # 1. docs site dependencies
npm run sync       # 2. generate the JavaScript variants from the TypeScript source
npm run dev        # 3. open http://localhost:3000`}),(0,c.jsx)("h3",{children:"What is in the box"}),(0,c.jsx)(vC,{})]})},{slug:"variants",title:"Three variants, one source",group:"Guides",body:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("p",{children:"Every component ships in three variants, shown as tabs on its documentation page:"}),(0,c.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,c.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,c.jsx)("thead",{children:(0,c.jsx)("tr",{className:"bg-[var(--surface-muted)]/60",children:["Variant","File","Notes"].map(e=>(0,c.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:e},e))})}),(0,c.jsxs)("tbody",{className:"divide-y divide-[var(--border)]",children:[(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:"React + TypeScript"}),(0,c.jsx)("td",{className:"px-4 py-2.5 font-mono text-xs",children:"components/ui/<name>.tsx"}),(0,c.jsxs)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:["Source of truth. Typed props, no ",(0,c.jsx)("code",{children:"any"}),"."]})]}),(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:"React + JavaScript"}),(0,c.jsx)("td",{className:"px-4 py-2.5 font-mono text-xs",children:"lib/generated/js/<name>.jsx"}),(0,c.jsx)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:"Generated from the TS source by esbuild, so the two cannot drift."})]}),(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:"Angular + TypeScript"}),(0,c.jsx)("td",{className:"px-4 py-2.5 font-mono text-xs",children:"registry/angular/<name>.component.ts"}),(0,c.jsxs)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:["Standalone component, signals, ",(0,c.jsx)("code",{children:"input()"})," / ",(0,c.jsx)("code",{children:"model()"}),", ",(0,c.jsx)("code",{children:"ControlValueAccessor"})," for form controls."]})]})]})]})}),(0,c.jsxs)("p",{children:["The JavaScript build is a build artefact: edit the ",(0,c.jsx)("code",{children:".tsx"})," file, run ",(0,c.jsx)("code",{children:"npm run sync"}),", and the ",(0,c.jsx)("code",{children:".jsx"})," is regenerated. The Angular component is hand-written but keeps the same prop names, so the props table on each component page applies to all three."]})]})},{slug:"styling",title:"Four styling systems",group:"Guides",body:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("p",{children:["Styling is Tailwind utility classes that reference CSS variables (",(0,c.jsx)("code",{children:"--primary"}),","," ",(0,c.jsx)("code",{children:"--surface"}),", ",(0,c.jsx)("code",{children:"--border"}),", \u2026). That is what lets the same markup work in React and in Angular, and what makes dark and light mode switch without a re-render."]}),(0,c.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,c.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,c.jsx)("thead",{children:(0,c.jsx)("tr",{className:"bg-[var(--surface-muted)]/60",children:["System","Use it with","Copy"].map(e=>(0,c.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:e},e))})}),(0,c.jsx)("tbody",{className:"divide-y divide-[var(--border)]",children:[["Tailwind CSS","React, Next.js, Angular components","nothing beyond theme.css"],["Plain CSS","EJS templates, plain HTML, any server-rendered app","registry/css/ui-farm.css"],["Bootstrap 5","existing Bootstrap apps","registry/bootstrap/ui-farm-bootstrap.css"],["Material UI","React apps already on MUI","registry/mui/theme.ts"]].map(([e,n,t])=>(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:e}),(0,c.jsx)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:n}),(0,c.jsx)("td",{className:"px-4 py-2.5 font-mono text-xs text-[var(--primary)]",children:t})]},e))})]})}),(0,c.jsx)("p",{children:"All four read the same token names, so the colours match across a page that mixes them. Each component page in the docs site has a switch for the four systems: choose one and it lists the exact class (or MUI component) for every element of that component, with a copy button per row."}),(0,c.jsx)("h3",{children:"Server-rendered templates (EJS)"}),(0,c.jsxs)("p",{children:[(0,c.jsx)("code",{children:"registry/ejs/"})," holds ",Ie.ejs," partials for Express: layout, nav, footer, page header, breadcrumbs, button, badge, card, alert, field (text / number / currency / phone / password / select / textarea), table, pagination, menu, modal, stats and empty state. Each takes locals with defaults, so you include one partial instead of rewriting markup. They use the plain-CSS build and need no client JavaScript \u2014 the menu is a ",(0,c.jsx)("code",{children:"<details>"})," element and the modal is a native"," ",(0,c.jsx)("code",{children:"<dialog>"}),"."]})]})},{slug:"tokens",title:"Design tokens",group:"Reference",body:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("p",{children:["The tokens are CSS custom properties defined in ",(0,c.jsx)("code",{children:"app/globals.css"})," and"," ",(0,c.jsx)("code",{children:"registry/theme.css"}),". Dark is the default theme; light is opt-in through"," ",(0,c.jsx)("code",{children:'[data-theme="light"]'})," on the ",(0,c.jsx)("code",{children:"<html>"})," element."]}),(0,c.jsx)(hC,{}),(0,c.jsxs)("p",{children:["The table above is generated at build time by parsing the ui-farm checkout, so it always matches the version of the tokens this site was built from (ui-farm @ ",(0,c.jsx)("code",{children:Ie.commit}),")."]})]})},{slug:"ejs",title:"EJS partials",group:"Reference",body:(0,c.jsx)(Pa,{source:Ya.ejs})},{slug:"theming",title:"Theming (docs/THEMING.md)",group:"Repository docs",body:(0,c.jsx)(Pa,{source:Ya.theming})},{slug:"architecture",title:"Architecture (docs/ARCHITECTURE.md)",group:"Repository docs",body:(0,c.jsx)(Pa,{source:Ya.architecture})},{slug:"studio",title:"Studio (docs/STUDIO.md)",group:"Repository docs",body:(0,c.jsx)(Pa,{source:Ya.studio})},{slug:"adding",title:"Adding a component (docs/ADDING-A-COMPONENT.md)",group:"Repository docs",body:(0,c.jsx)(Pa,{source:Ya.adding})},{slug:"readme",title:"README.md",group:"Repository docs",body:(0,c.jsx)(Pa,{source:Ya.readme})},{slug:"changelog",title:"Changelog",group:"Repository docs",body:(0,c.jsx)(Pa,{source:Ya.changelog})}];function Fy({doc:e}){let n=Bu.find(a=>a.slug===e)??Bu[0],t=[...new Set(Bu.map(a=>a.group))];return(0,c.jsxs)("div",{className:"mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)]",children:[(0,c.jsx)("nav",{"aria-label":"Documentation",className:"text-sm lg:sticky lg:top-24 lg:self-start",children:t.map(a=>(0,c.jsxs)("div",{className:"mb-6",children:[(0,c.jsx)("p",{className:"mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:a}),(0,c.jsx)("ul",{className:"space-y-1",children:Bu.filter(r=>r.group===a).map(r=>{let i=r.slug===n.slug;return(0,c.jsx)("li",{children:(0,c.jsx)("a",{href:`#/docs/${r.slug}`,className:["block rounded-lg px-3 py-1.5 transition",i?"bg-[var(--primary)]/10 text-[var(--foreground)]":"text-[var(--muted)] hover:text-[var(--foreground)]"].join(" "),children:r.title})},r.slug)})})]},a))}),(0,c.jsxs)("article",{className:"min-w-0",children:[(0,c.jsx)("h1",{className:"text-3xl font-bold tracking-tight sm:text-4xl",children:n.title}),(0,c.jsxs)("p",{className:"mt-2 text-xs text-[var(--muted)]",children:["ui-farm @ ",(0,c.jsx)("code",{children:Ie.commit})," \xB7 built ",Ie.builtAt.slice(0,10)]}),(0,c.jsx)("div",{className:"mt-8 space-y-5 text-[15px] leading-relaxed text-[var(--muted-foreground)]",children:n.body})]})]})}function Yy(){return(0,c.jsxs)("div",{className:"mx-auto max-w-3xl px-5 py-24 text-center sm:px-6",children:[(0,c.jsx)("h1",{className:"text-3xl font-bold",children:"Page not found"}),(0,c.jsxs)("p",{className:"mt-3 text-sm text-[var(--muted)]",children:[(0,c.jsx)("a",{className:"text-[var(--primary)]",href:"#/",children:"Back to the start"}),"."]})]})}var B=N(Mr(),1);function Py(){let e=window.location.hash.replace(/^#\/?/,"").replace(/\/$/,"");if(!e)return{name:"home"};let[n,t]=e.split("/");return n==="components"?{name:"components"}:n==="component"&&t?{name:"component",slug:decodeURIComponent(t)}:n==="docs"?{name:"docs",doc:t||void 0}:{name:"notfound"}}function bC(e){switch(e.name){case"components":return"Components \xB7 UI Farm";case"component":{let n=ln.find(t=>t.slug===e.slug);return n?`${n.name} \xB7 UI Farm`:"Not found \xB7 UI Farm"}case"docs":return"Docs \xB7 UI Farm";case"notfound":return"Not found \xB7 UI Farm";default:return"UI Farm \u2014 components you own for React, Next.js and Angular"}}var Zy=[{label:"Components",href:"#/components",match:["components","component"]},{label:"Docs",href:"#/docs",match:["docs"]},{label:"Styling",href:"#/docs/styling",match:[]},{label:"Theming",href:"#/docs/theming",match:[]}];function xC({route:e}){let{theme:n,toggle:t}=Hy(),[a,r]=Br.useState(!1);return Br.useEffect(()=>r(!1),[e]),(0,B.jsxs)("header",{className:"sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur-lg",children:[(0,B.jsxs)("div",{className:"mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-6",children:[(0,B.jsxs)("a",{href:"#/",className:"flex items-center gap-2.5",children:[(0,B.jsx)("span",{className:"grid size-8 place-items-center rounded-lg bg-[var(--primary)] text-[13px] font-bold text-white shadow-md shadow-[var(--primary)]/30",children:"V"}),(0,B.jsx)("span",{className:"text-base font-bold tracking-tight",children:"UI Farm"}),(0,B.jsx)("span",{className:"hidden rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted)] sm:inline",children:"v0.1"})]}),(0,B.jsxs)("nav",{className:"hidden items-center gap-6 text-sm md:flex",children:[Zy.map(i=>{let o=i.match.includes(e.name);return(0,B.jsx)("a",{href:i.href,className:o?"font-medium text-[var(--foreground)]":"text-[var(--muted)] hover:text-[var(--foreground)]",children:i.label},i.label)}),(0,B.jsx)("a",{href:"https://github.com/chaudharyvivek1/ui-farm",target:"_blank",rel:"noreferrer",className:"text-[var(--muted)] hover:text-[var(--foreground)]",children:"GitHub \u2197"})]}),(0,B.jsxs)("div",{className:"flex items-center gap-2",children:[(0,B.jsx)("button",{type:"button",onClick:t,"aria-label":`Switch to ${n==="dark"?"light":"dark"} mode`,title:`Switch to ${n==="dark"?"light":"dark"} mode`,className:"grid size-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)] transition hover:-translate-y-0.5 hover:border-[var(--primary)]/40",children:(0,B.jsx)("span",{"aria-hidden":"true",className:"text-sm",children:n==="dark"?"\u2600":"\u25D0"})}),(0,B.jsx)("button",{type:"button",onClick:()=>r(i=>!i),"aria-expanded":a,"aria-label":"Menu",className:"grid size-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)] md:hidden",children:(0,B.jsx)("span",{"aria-hidden":"true",children:a?"\xD7":"\u2630"})})]})]}),a?(0,B.jsx)("nav",{className:"border-t border-[var(--border)] px-5 py-3 md:hidden",children:(0,B.jsxs)("ul",{className:"space-y-1 text-sm",children:[Zy.map(i=>(0,B.jsx)("li",{children:(0,B.jsx)("a",{className:"block rounded-lg px-2 py-2 text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",href:i.href,children:i.label})},i.label)),(0,B.jsx)("li",{children:(0,B.jsx)("a",{className:"block rounded-lg px-2 py-2 text-[var(--muted)]",href:"https://github.com/chaudharyvivek1/ui-farm",target:"_blank",rel:"noreferrer",children:"GitHub \u2197"})})]})}):null]})}function yC(){return(0,B.jsxs)("footer",{className:"mt-16 border-t border-[var(--border)] bg-[var(--surface)]/40",children:[(0,B.jsxs)("div",{className:"mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-6 md:grid-cols-3",children:[(0,B.jsxs)("div",{children:[(0,B.jsxs)("div",{className:"flex items-center gap-2.5",children:[(0,B.jsx)("span",{className:"grid size-7 place-items-center rounded-lg bg-[var(--primary)] text-[12px] font-bold text-white",children:"V"}),(0,B.jsx)("span",{className:"font-bold tracking-tight",children:"UI Farm"})]}),(0,B.jsxs)("p",{className:"mt-3 max-w-xs text-[13px] leading-relaxed text-[var(--muted)]",children:["Components you own: ",Ie.components," components, ",Ie.files.total," source files, 0 dependencies \u2014 for React, Next.js and Angular."]})]}),(0,B.jsxs)("div",{children:[(0,B.jsx)("p",{className:"mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:"Explore"}),(0,B.jsxs)("ul",{className:"space-y-1.5 text-[13px] text-[var(--muted)]",children:[(0,B.jsx)("li",{children:(0,B.jsx)("a",{className:"hover:text-[var(--foreground)]",href:"#/components",children:"All components"})}),(0,B.jsx)("li",{children:(0,B.jsx)("a",{className:"hover:text-[var(--foreground)]",href:"#/docs/start",children:"Getting started"})}),(0,B.jsx)("li",{children:(0,B.jsx)("a",{className:"hover:text-[var(--foreground)]",href:"#/docs/tokens",children:"Design tokens"})}),(0,B.jsx)("li",{children:(0,B.jsx)("a",{className:"hover:text-[var(--foreground)]",href:"#/docs/architecture",children:"Architecture"})})]})]}),(0,B.jsxs)("div",{children:[(0,B.jsx)("p",{className:"mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:"This site"}),(0,B.jsxs)("p",{className:"text-[13px] leading-relaxed text-[var(--muted)]",children:["Built from"," ",(0,B.jsx)("a",{className:"text-[var(--primary)]",href:"https://github.com/chaudharyvivek1/ui-farm",target:"_blank",rel:"noreferrer",children:"this repository"})," ","at ",(0,B.jsx)("code",{className:"text-[var(--foreground)]",children:Ie.commit}),". The components, the live demos and the docs on this site are read from the checkout at build time \u2014 nothing here is a copy."]})]})]}),(0,B.jsxs)("div",{className:"border-t border-[var(--border)] px-5 py-5 text-center text-[12px] text-[var(--muted)] sm:px-6",children:["MIT licensed \xB7 built ",Ie.builtAt.slice(0,10)]})]})}function wC(){let[e,n]=Br.useState(Py);Br.useEffect(()=>{let a=()=>{n(Py()),window.scrollTo(0,0)};return window.addEventListener("hashchange",a),()=>window.removeEventListener("hashchange",a)},[]),Br.useEffect(()=>{document.title=bC(e)},[e]);let t;switch(e.name){case"components":t=(0,B.jsx)(qy,{});break;case"component":t=(0,B.jsx)(Gy,{slug:e.slug});break;case"docs":t=(0,B.jsx)(Fy,{doc:e.doc});break;case"notfound":t=(0,B.jsx)(Yy,{});break;default:t=(0,B.jsx)(Uy,{})}return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(xC,{route:e}),(0,B.jsx)("main",{children:t}),(0,B.jsx)(yC,{})]})}(0,Qy.createRoot)(document.getElementById("root")).render((0,B.jsx)(wC,{}));
