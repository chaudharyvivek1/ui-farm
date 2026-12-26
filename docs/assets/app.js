var Iy=Object.create;var Up=Object.defineProperty;var Uy=Object.getOwnPropertyDescriptor;var qy=Object.getOwnPropertyNames;var Gy=Object.getPrototypeOf,Yy=Object.prototype.hasOwnProperty;var ln=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var Zy=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of qy(n))!Yy.call(e,r)&&r!==t&&Up(e,r,{get:()=>n[r],enumerable:!(a=Uy(n,r))||a.enumerable});return e};var C=(e,n,t)=>(t=e!=null?Iy(Gy(e)):{},Zy(n||!e||!e.__esModule?Up(t,"default",{value:e,enumerable:!0}):t,e));var ef=ln(_=>{"use strict";var su=Symbol.for("react.transitional.element"),Qy=Symbol.for("react.portal"),Xy=Symbol.for("react.fragment"),Fy=Symbol.for("react.strict_mode"),Ky=Symbol.for("react.profiler"),Jy=Symbol.for("react.consumer"),Py=Symbol.for("react.context"),$y=Symbol.for("react.forward_ref"),Wy=Symbol.for("react.suspense"),ex=Symbol.for("react.memo"),Qp=Symbol.for("react.lazy"),nx=Symbol.for("react.activity"),tx=Symbol.for("react.view_transition"),qp=Symbol.iterator;function ax(e){return e===null||typeof e!="object"?null:(e=qp&&e[qp]||e["@@iterator"],typeof e=="function"?e:null)}var Xp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Fp=Object.assign,Kp={};function dr(e,n,t){this.props=e,this.context=n,this.refs=Kp,this.updater=t||Xp}dr.prototype.isReactComponent={};dr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};dr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Jp(){}Jp.prototype=dr.prototype;function uu(e,n,t){this.props=e,this.context=n,this.refs=Kp,this.updater=t||Xp}var cu=uu.prototype=new Jp;cu.constructor=uu;Fp(cu,dr.prototype);cu.isPureReactComponent=!0;var Gp=Array.isArray;function iu(){}var re={H:null,A:null,T:null,S:null},Pp=Object.prototype.hasOwnProperty;function du(e,n,t){var a=t.ref;return{$$typeof:su,type:e,key:n,ref:a!==void 0?a:null,props:t}}function rx(e,n){return du(e.type,n,e.props)}function pu(e){return typeof e=="object"&&e!==null&&e.$$typeof===su}function lx(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Yp=/\/+/g;function ou(e,n){return typeof e=="object"&&e!==null&&e.key!=null?lx(""+e.key):n.toString(36)}function ox(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(iu,iu):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function cr(e,n,t,a,r){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(l){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case su:case Qy:o=!0;break;case Qp:return o=e._init,cr(o(e._payload),n,t,a,r)}}if(o)return r=r(e),o=a===""?"."+ou(e,0):a,Gp(r)?(t="",o!=null&&(t=o.replace(Yp,"$&/")+"/"),cr(r,n,t,"",function(u){return u})):r!=null&&(pu(r)&&(r=rx(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(Yp,"$&/")+"/")+o)),n.push(r)),1;o=0;var i=a===""?".":a+":";if(Gp(e))for(var s=0;s<e.length;s++)a=e[s],l=i+ou(a,s),o+=cr(a,n,t,l,r);else if(s=ax(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,l=i+ou(a,s++),o+=cr(a,n,t,l,r);else if(l==="object"){if(typeof e.then=="function")return cr(ox(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return o}function Po(e,n,t){if(e==null)return e;var a=[],r=0;return cr(e,a,"","",function(l){return n.call(t,l,r++)}),a}function ix(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Zp=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function $p(e){var n=re.T,t={};t.types=n!==null?n.types:null,re.T=t;try{var a=e(),r=re.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(iu,Zp)}catch(l){Zp(l)}finally{n!==null&&t.types!==null&&(n.types=t.types),re.T=n}}function Wp(e){var n=re.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else $p(Wp.bind(null,e))}var sx={map:Po,forEach:function(e,n,t){Po(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Po(e,function(){n++}),n},toArray:function(e){return Po(e,function(n){return n})||[]},only:function(e){if(!pu(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};_.Activity=nx;_.Children=sx;_.Component=dr;_.Fragment=Xy;_.Profiler=Ky;_.PureComponent=uu;_.StrictMode=Fy;_.Suspense=Wy;_.ViewTransition=tx;_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=re;_.__COMPILER_RUNTIME={__proto__:null,c:function(e){return re.H.useMemoCache(e)}};_.addTransitionType=Wp;_.cache=function(e){return function(){return e.apply(null,arguments)}};_.cacheSignal=function(){return null};_.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Fp({},e.props),r=e.key;if(n!=null)for(l in n.key!==void 0&&(r=""+n.key),n)!Pp.call(n,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&n.ref===void 0||(a[l]=n[l]);var l=arguments.length-2;if(l===1)a.children=t;else if(1<l){for(var o=Array(l),i=0;i<l;i++)o[i]=arguments[i+2];a.children=o}return du(e.type,r,a)};_.createContext=function(e){return e={$$typeof:Py,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Jy,_context:e},e};_.createElement=function(e,n,t){var a,r={},l=null;if(n!=null)for(a in n.key!==void 0&&(l=""+n.key),n)Pp.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var i=Array(o),s=0;s<o;s++)i[s]=arguments[s+2];r.children=i}if(e&&e.defaultProps)for(a in o=e.defaultProps,o)r[a]===void 0&&(r[a]=o[a]);return du(e,l,r)};_.createRef=function(){return{current:null}};_.forwardRef=function(e){return{$$typeof:$y,render:e}};_.isValidElement=pu;_.lazy=function(e){return{$$typeof:Qp,_payload:{_status:-1,_result:e},_init:ix}};_.memo=function(e,n){return{$$typeof:ex,type:e,compare:n===void 0?null:n}};_.startTransition=$p;_.unstable_useCacheRefresh=function(){return re.H.useCacheRefresh()};_.use=function(e){return re.H.use(e)};_.useActionState=function(e,n,t){return re.H.useActionState(e,n,t)};_.useCallback=function(e,n){return re.H.useCallback(e,n)};_.useContext=function(e){return re.H.useContext(e)};_.useDebugValue=function(){};_.useDeferredValue=function(e,n){return re.H.useDeferredValue(e,n)};_.useEffect=function(e,n){return re.H.useEffect(e,n)};_.useEffectEvent=function(e){return re.H.useEffectEvent(e)};_.useId=function(){return re.H.useId()};_.useImperativeHandle=function(e,n,t){return re.H.useImperativeHandle(e,n,t)};_.useInsertionEffect=function(e,n){return re.H.useInsertionEffect(e,n)};_.useLayoutEffect=function(e,n){return re.H.useLayoutEffect(e,n)};_.useMemo=function(e,n){return re.H.useMemo(e,n)};_.useOptimistic=function(e,n){return re.H.useOptimistic(e,n)};_.useReducer=function(e,n,t){return re.H.useReducer(e,n,t)};_.useRef=function(e){return re.H.useRef(e)};_.useState=function(e){return re.H.useState(e)};_.useSyncExternalStore=function(e,n,t){return re.H.useSyncExternalStore(e,n,t)};_.useTransition=function(){return re.H.useTransition()};_.version="19.3.1"});var pr=ln((_2,nf)=>{"use strict";nf.exports=ef()});var pf=ln(ce=>{"use strict";function hu(e,n){var t=e.length;e.push(n);e:for(;0<t;){var a=t-1>>>1,r=e[a];if(0<$o(r,n))e[a]=n,e[t]=r,t=a;else break e}}function Pn(e){return e.length===0?null:e[0]}function ei(e){if(e.length===0)return null;var n=e[0],t=e.pop();if(t!==n){e[0]=t;e:for(var a=0,r=e.length,l=r>>>1;a<l;){var o=2*(a+1)-1,i=e[o],s=o+1,u=e[s];if(0>$o(i,t))s<r&&0>$o(u,i)?(e[a]=u,e[s]=t,a=s):(e[a]=i,e[o]=t,a=o);else if(s<r&&0>$o(u,t))e[a]=u,e[s]=t,a=s;else break e}}return n}function $o(e,n){var t=e.sortIndex-n.sortIndex;return t!==0?t:e.id-n.id}ce.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(tf=performance,ce.unstable_now=function(){return tf.now()}):(fu=Date,af=fu.now(),ce.unstable_now=function(){return fu.now()-af});var tf,fu,af,ft=[],jt=[],ux=1,En=null,qe=3,vu=!1,Rl=!1,El=!1,bu=!1,of=typeof setTimeout=="function"?setTimeout:null,sf=typeof clearTimeout=="function"?clearTimeout:null,rf=typeof setImmediate<"u"?setImmediate:null;function Wo(e){for(var n=Pn(jt);n!==null;){if(n.callback===null)ei(jt);else if(n.startTime<=e)ei(jt),n.sortIndex=n.expirationTime,hu(ft,n);else break;n=Pn(jt)}}function yu(e){if(El=!1,Wo(e),!Rl)if(Pn(ft)!==null)Rl=!0,mr||(mr=!0,fr());else{var n=Pn(jt);n!==null&&xu(yu,n.startTime-e)}}var mr=!1,Al=-1,uf=5,cf=-1;function df(){return bu?!0:!(ce.unstable_now()-cf<uf)}function mu(){if(bu=!1,mr){var e=ce.unstable_now();cf=e;var n=!0;try{e:{Rl=!1,El&&(El=!1,sf(Al),Al=-1),vu=!0;var t=qe;try{n:{for(Wo(e),En=Pn(ft);En!==null&&!(En.expirationTime>e&&df());){var a=En.callback;if(typeof a=="function"){En.callback=null,qe=En.priorityLevel;var r=a(En.expirationTime<=e);if(e=ce.unstable_now(),typeof r=="function"){En.callback=r,Wo(e),n=!0;break n}En===Pn(ft)&&ei(ft),Wo(e)}else ei(ft);En=Pn(ft)}if(En!==null)n=!0;else{var l=Pn(jt);l!==null&&xu(yu,l.startTime-e),n=!1}}break e}finally{En=null,qe=t,vu=!1}n=void 0}}finally{n?fr():mr=!1}}}var fr;typeof rf=="function"?fr=function(){rf(mu)}:typeof MessageChannel<"u"?(gu=new MessageChannel,lf=gu.port2,gu.port1.onmessage=mu,fr=function(){lf.postMessage(null)}):fr=function(){of(mu,0)};var gu,lf;function xu(e,n){Al=of(function(){e(ce.unstable_now())},n)}ce.unstable_IdlePriority=5;ce.unstable_ImmediatePriority=1;ce.unstable_LowPriority=4;ce.unstable_NormalPriority=3;ce.unstable_Profiling=null;ce.unstable_UserBlockingPriority=2;ce.unstable_cancelCallback=function(e){e.callback=null};ce.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):uf=0<e?Math.floor(1e3/e):5};ce.unstable_getCurrentPriorityLevel=function(){return qe};ce.unstable_next=function(e){switch(qe){case 1:case 2:case 3:var n=3;break;default:n=qe}var t=qe;qe=n;try{return e()}finally{qe=t}};ce.unstable_requestPaint=function(){bu=!0};ce.unstable_runWithPriority=function(e,n){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=qe;qe=e;try{return n()}finally{qe=t}};ce.unstable_scheduleCallback=function(e,n,t){var a=ce.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?a+t:a):t=a,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=t+r,e={id:ux++,callback:n,priorityLevel:e,startTime:t,expirationTime:r,sortIndex:-1},t>a?(e.sortIndex=t,hu(jt,e),Pn(ft)===null&&e===Pn(jt)&&(El?(sf(Al),Al=-1):El=!0,xu(yu,t-a))):(e.sortIndex=r,hu(ft,e),Rl||vu||(Rl=!0,mr||(mr=!0,fr()))),e};ce.unstable_shouldYield=df;ce.unstable_wrapCallback=function(e){var n=qe;return function(){var t=qe;qe=n;try{return e.apply(this,arguments)}finally{qe=t}}}});var mf=ln((H2,ff)=>{"use strict";ff.exports=pf()});var vf=ln(Ge=>{"use strict";var cx=pr();function hf(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ht(){}var Je={d:{f:Ht,r:function(){throw Error(hf(522))},D:Ht,C:Ht,L:Ht,m:Ht,X:Ht,S:Ht,M:Ht},p:0,findDOMNode:null},dx=Symbol.for("react.portal"),px=Symbol.for("react.recoverable"),gf=Symbol.for("react.optimistic_key");function fx(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:dx,key:a==null?null:a===gf?gf:""+a,children:e,containerInfo:n,implementation:t}}var Dl=cx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ni(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}Ge.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Je;Ge.browser=function(e){return{$$typeof:px,_reason:e}};Ge.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(hf(299));return fx(e,n,null,t)};Ge.flushSync=function(e){var n=Dl.T,t=Je.p;try{if(Dl.T=null,Je.p=2,e)return e()}finally{Dl.T=n,Je.p=t,Je.d.f()}};Ge.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,Je.d.C(e,n))};Ge.prefetchDNS=function(e){typeof e=="string"&&Je.d.D(e)};Ge.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=ni(t,n.crossOrigin),r=typeof n.integrity=="string"?n.integrity:void 0,l=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?Je.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:l}):t==="script"&&Je.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:l,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};Ge.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=ni(n.as,n.crossOrigin);Je.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&Je.d.M(e)};Ge.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=ni(t,n.crossOrigin);Je.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};Ge.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=ni(n.as,n.crossOrigin);Je.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else Je.d.m(e)};Ge.requestFormReset=function(e){Je.d.r(e)};Ge.unstable_batchedUpdates=function(e,n){return e(n)};Ge.useFormState=function(e,n,t){return Dl.H.useFormState(e,n,t)};Ge.useFormStatus=function(){return Dl.H.useHostTransitionStatus()};Ge.version="19.3.1"});var xf=ln((V2,yf)=>{"use strict";function bf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bf)}catch(e){console.error(e)}}bf(),yf.exports=vf()});var ob=ln(js=>{"use strict";var ke=mf(),lg=pr(),mx=xf();function T(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function og(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function bo(e){for(var n=e,t=n;t&&!t.alternate;)n=t,(n.flags&4098)!==0&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function ig(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function sg(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function wf(e){if(bo(e)!==e)throw Error(T(188))}function gx(e){var n=e.alternate;if(!n){if(n=bo(e),n===null)throw Error(T(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var l=r.alternate;if(l===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===l.child){for(l=r.child;l;){if(l===t)return wf(r),e;if(l===a)return wf(r),n;l=l.sibling}throw Error(T(188))}if(t.return!==a.return)t=r,a=l;else{for(var o=!1,i=r.child;i;){if(i===t){o=!0,t=r,a=l;break}if(i===a){o=!0,a=r,t=l;break}i=i.sibling}if(!o){for(i=l.child;i;){if(i===t){o=!0,t=l,a=r;break}if(i===a){o=!0,a=l,t=r;break}i=i.sibling}if(!o)throw Error(T(189))}}if(t.alternate!==a)throw Error(T(190))}if(t.tag!==3)throw Error(T(188));return t.stateNode.current===t?e:n}function ug(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=ug(e),n!==null)return n;e=e.sibling}return null}function pn(e,n,t,a,r,l){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,r,l)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&pn(e.child,n,t,a,r,l))return!0;e=e.sibling}return!1}function Za(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Tf(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function cg(e){var n=[null,null],t=Za(e);return t===null||dg(n,e,t.child,{foundSelf:!1}),n}function dg(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&dg(e,n,t.child,a))return!0;t=t.sibling}return!1}function Ce(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(T(559))}}var wr=null,$u=null;function hx(e,n,t){return e===t?!0:e===n?(wr=e,!0):!1}function vx(e,n,t){return e===t?($u=e,!1):e===n?($u!==null&&(wr=e),!0):!1}function Nf(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Wu(e,n,t){for(var a=0,r=e;r;r=t(r))a++;r=0;for(var l=n;l;l=t(l))r++;for(;0<a-r;)e=t(e),a--;for(;0<r-a;)n=t(n),r--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var ae=Object.assign,bx=Symbol.for("react.element"),ti=Symbol.for("react.transitional.element"),Hl=Symbol.for("react.portal"),Tr=Symbol.for("react.fragment"),pg=Symbol.for("react.strict_mode"),ec=Symbol.for("react.profiler"),fg=Symbol.for("react.consumer"),at=Symbol.for("react.context"),ud=Symbol.for("react.forward_ref"),nc=Symbol.for("react.suspense"),tc=Symbol.for("react.suspense_list"),cd=Symbol.for("react.memo"),Ut=Symbol.for("react.lazy"),ac=Symbol.for("react.activity"),yx=Symbol.for("react.legacy_hidden"),xx=Symbol.for("react.memo_cache_sentinel"),rc=Symbol.for("react.view_transition"),wx=Symbol.for("react.recoverable"),Sf=Symbol.iterator;function zl(e){return e===null||typeof e!="object"?null:(e=Sf&&e[Sf]||e["@@iterator"],typeof e=="function"?e:null)}var Tx=Symbol.for("react.client.reference");function lc(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Tx?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Tr:return"Fragment";case ec:return"Profiler";case pg:return"StrictMode";case nc:return"Suspense";case tc:return"SuspenseList";case ac:return"Activity";case rc:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Hl:return"Portal";case at:return e.displayName||"Context";case fg:return(e._context.displayName||"Context")+".Consumer";case ud:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case cd:return n=e.displayName||null,n!==null?n:lc(e.type)||"Memo";case Ut:n=e._payload,e=e._init;try{return lc(e(n))}catch{}}return null}var Ll=Array.isArray,O=lg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=mx.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ma={pending:!1,data:null,method:null,action:null},oc=[],Nr=-1;function ct(e){return{current:e}}function Le(e){0>Nr||(e.current=oc[Nr],oc[Nr]=null,Nr--)}function ie(e,n){Nr++,oc[Nr]=e.current,e.current=n}var it=ct(null),no=ct(null),Jt=ct(null),qi=ct(null);function Gi(e,n){switch(ie(Jt,n),ie(no,e),ie(it,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Lm(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Lm(n),e=_v(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Le(it),ie(it,e)}function Gr(){Le(it),Le(no),Le(Jt)}function ic(e){var n=e.memoizedState;n!==null&&(Wr._currentValue=n.memoizedState,ie(qi,e)),n=it.current;var t=_v(n,e.type);n!==t&&(ie(no,e),ie(it,t))}function Yi(e){no.current===e&&(Le(it),Le(no)),qi.current===e&&(Le(qi),Wr._currentValue=Ma)}var wu,Cf;function Vt(e){if(wu===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);wu=n&&n[1]||"",Cf=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+wu+e+Cf}var Tu=!1;function Nu(e,n){if(!e||Tu)return"";Tu=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var v=function(){throw Error()};if(Object.defineProperty(v.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(v,[])}catch(x){var p=x}Reflect.construct(e,[],v)}else{try{v.call()}catch(x){p=x}v=!1;try{var h=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),v=!0,new e}finally{v&&(h!==void 0?Object.defineProperty(e.prototype,"props",h):delete e.prototype.props)}}}else{try{throw Error()}catch(x){p=x}(v=e())&&typeof v.catch=="function"&&v.catch(function(){})}}catch(x){if(x&&p&&typeof x.stack=="string")return[x.stack,p.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=a.DetermineComponentFrameRoot(),o=l[0],i=l[1];if(o&&i){var s=o.split(`
`),u=i.split(`
`);for(r=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;r<u.length&&!u[r].includes("DetermineComponentFrameRoot");)r++;if(a===s.length||r===u.length)for(a=s.length-1,r=u.length-1;1<=a&&0<=r&&s[a]!==u[r];)r--;for(;1<=a&&0<=r;a--,r--)if(s[a]!==u[r]){if(a!==1||r!==1)do if(a--,r--,0>r||s[a]!==u[r]){var d=`
`+s[a].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=a&&0<=r);break}}}finally{Tu=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Vt(t):""}function Nx(e,n){switch(e.tag){case 26:case 27:case 5:return Vt(e.type);case 16:return Vt("Lazy");case 13:return e.child!==n&&n!==null?Vt("Suspense Fallback"):Vt("Suspense");case 19:return Vt("SuspenseList");case 0:case 15:return Nu(e.type,!1);case 11:return Nu(e.type.render,!1);case 1:return Nu(e.type,!0);case 31:return Vt("Activity");case 30:return Vt("ViewTransition");default:return""}}function kf(e){try{var n="",t=null;do n+=Nx(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var sc=Object.prototype.hasOwnProperty,dd=ke.unstable_scheduleCallback,Su=ke.unstable_cancelCallback,Sx=ke.unstable_shouldYield,Cx=ke.unstable_requestPaint,Tn=ke.unstable_now,kx=ke.unstable_getCurrentPriorityLevel,mg=ke.unstable_ImmediatePriority,gg=ke.unstable_UserBlockingPriority,Zi=ke.unstable_NormalPriority,Rx=ke.unstable_LowPriority,hg=ke.unstable_IdlePriority,Ex=ke.log,Ax=ke.unstable_setDisableYieldValue,yo=null,Nn=null;function Yt(e){if(typeof Ex=="function"&&Ax(e),Nn&&typeof Nn.setStrictMode=="function")try{Nn.setStrictMode(yo,e)}catch{}}var Sn=Math.clz32?Math.clz32:Mx,Dx=Math.log,zx=Math.LN2;function Mx(e){return e>>>=0,e===0?32:31-(Dx(e)/zx|0)|0}var ai=256,ri=262144,li=4194304;function Ra(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function vs(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,l=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var i=a&134217727;return i!==0?(a=i&~l,a!==0?r=Ra(a):(o&=i,o!==0?r=Ra(o):t||(t=i&~e,t!==0&&(r=Ra(t))))):(i=a&~l,i!==0?r=Ra(i):o!==0?r=Ra(o):t||(t=a&~e,t!==0&&(r=Ra(t)))),r===0?0:n!==0&&n!==r&&(n&l)===0&&(l=r&-r,t=n&-n,l>=t||l===32&&(t&4194048)!==0)?n:r}function xo(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function vg(e,n){(n&8)!==0&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-Sn(t),r=1<<a;n|=e[a],t&=~r}return n}function Ox(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bg(){var e=li;return li<<=1,(li&62914560)===0&&(li=4194304),e}function Cu(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function wo(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Bx(e,n,t,a,r,l){var o=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var i=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(t=o&~t;0<t;){var d=31-Sn(t),v=1<<d;i[d]=0,s[d]=-1;var p=u[d];if(p!==null)for(u[d]=null,d=0;d<p.length;d++){var h=p[d];h!==null&&(h.lane&=-536870913)}t&=~v}a!==0&&yg(e,a,0),l!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=l&~(o&~n))}function yg(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-Sn(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function xg(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-Sn(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}function wg(e,n){var t=n&-n;return t=(t&42)!==0?1:pd(t),(t&(e.suspendedLanes|n))!==0?0:t}function pd(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function fd(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Tg(){var e=X.p;return e!==0?e:(e=window.event,e===void 0?32:ab(e.type))}function Rf(e,n){var t=X.p;try{return X.p=e,n()}finally{X.p=t}}var kt=Math.random().toString(36).slice(2),je="__reactFiber$"+kt,fn="__reactProps$"+kt,tl="__reactContainer$"+kt,Ef="__reactEvents$"+kt,_x="__reactListeners$"+kt,jx="__reactHandles$"+kt,Af="__reactResources$"+kt,To="__reactMarker$"+kt,Qi="__reactLoad$"+kt;function bs(e){delete e[je],delete e[fn],delete e[_x],delete e[jx]}function Da(e){var n;if(n=e[je])return n;for(var t=e.parentNode;t;){if(n=t[tl]||t[je]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Qm(e);e!==null;){if(t=e[je])return t;e=Qm(e)}return n}e=t,t=e.parentNode}return null}function al(e){if(e=e[je]||e[tl]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Vl(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(T(33))}function Or(e){var n=e[Af];return n||(n=e[Af]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Me(e){e[To]=!0}function Ng(e){e[Qi]=void 0}var Sg=new Set,Cg={};function Qa(e,n){Yr(e,n),Yr(e+"Capture",n)}function Yr(e,n){for(Cg[e]=n,e=0;e<n.length;e++)Sg.add(n[e])}var Hx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Df={},zf={};function Lx(e){return sc.call(zf,e)?!0:sc.call(Df,e)?!1:Hx.test(e)?zf[e]=!0:(Df[e]=!0,!1)}var Z=!1;function Mf(){var e=Z;return Z=!1,e}function Ni(e,n,t){if(Lx(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function oi(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function mt(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function bn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function kg(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Vx(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,l=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(o){t=""+o,l.call(this,o)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(o){t=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function uc(e){if(!e._valueTracker){var n=kg(e)?"checked":"value";e._valueTracker=Vx(e,n,""+e[n])}}function Rg(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=kg(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var Ix=/[\n"\\]/g;function On(e){return e.replace(Ix,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function cc(e,n,t,a,r,l,o,i){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),n!=null?o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+bn(n)):e.value!==""+bn(n)&&(e.value=""+bn(n)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),n!=null?o==="number"&&e.value==n?ku(e,bn(e.value)):ku(e,bn(n)):t!=null?ku(e,bn(t)):a!=null&&e.removeAttribute("value"),r==null&&l!=null&&(e.defaultChecked=!!l),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.name=""+bn(i):e.removeAttribute("name")}function Eg(e,n,t,a,r,l,o,i){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),n!=null||t!=null){if(!(l!=="submit"&&l!=="reset"||n!=null)){uc(e);return}t=t!=null?""+bn(t):"",n=n!=null?""+bn(n):t,i||n===e.value||(e.value=n),e.defaultValue=n}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=i?e.checked:!!a,e.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),uc(e)}function ku(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Br(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+bn(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function Ag(e,n,t){if(n!=null&&(n=""+bn(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+bn(t):""}function Dg(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(T(92));if(Ll(a)){if(1<a.length)throw Error(T(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=bn(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),uc(e)}function Zr(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Ux=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Of(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||Ux.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function zg(e,n,t){if(n!=null&&typeof n!="object")throw Error(T(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Z=!0);for(var r in n)a=n[r],n.hasOwnProperty(r)&&t[r]!==a&&(Of(e,r,a),Z=!0)}else for(var l in n)n.hasOwnProperty(l)&&Of(e,l,n[l])}function md(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var qx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Gx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Si(e){return Gx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function rt(){}var dc=null;function gd(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Sr=null,_r=null;function Bf(e){var n=al(e);if(n&&(e=n.stateNode)){var t=e[fn]||null;e:switch(e=n.stateNode,n.type){case"input":if(cc(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+On(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=a[fn]||null;if(!r)throw Error(T(90));cc(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&Rg(a)}break e;case"textarea":Ag(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&Br(e,!!t.multiple,n,!1)}}}var Ru=!1;function Mg(e,n,t){if(Ru)return e(n,t);Ru=!0;try{var a=e(n);return a}finally{if(Ru=!1,(Sr!==null||_r!==null)&&(Ms(),Sr&&(n=Sr,e=_r,_r=Sr=null,Bf(n),e)))for(n=0;n<e.length;n++)Bf(e[n])}}function to(e,n){var t=e.stateNode;if(t===null)return null;var a=t[fn]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(T(231,n,typeof t));return t}var xt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),pc=!1;if(xt)try{gr={},Object.defineProperty(gr,"passive",{get:function(){pc=!0}}),window.addEventListener("test",gr,gr),window.removeEventListener("test",gr,gr)}catch{pc=!1}var gr,Zt=null,hd=null,Ci=null;function Og(){if(Ci)return Ci;var e,n=hd,t=n.length,a,r="value"in Zt?Zt.value:Zt.textContent,l=r.length;for(e=0;e<t&&n[e]===r[e];e++);var o=t-e;for(a=1;a<=o&&n[t-a]===r[l-a];a++);return Ci=r.slice(e,1<a?1-a:void 0)}function ki(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ii(){return!0}function _f(){return!1}function en(e){function n(t,a,r,l,o){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=l,this.target=o,this.currentTarget=null;for(var i in e)e.hasOwnProperty(i)&&(t=e[i],this[i]=t?t(l):l[i]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?ii:_f,this.isPropagationStopped=_f,this}return ae(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ii)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ii)},persist:function(){},isPersistent:ii}),n}var da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ys=en(da),No=ae({},da,{view:0,detail:0}),Yx=en(No),Eu,Au,Ml,xs=ae({},No,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ml&&(Ml&&e.type==="mousemove"?(Eu=e.screenX-Ml.screenX,Au=e.screenY-Ml.screenY):Au=Eu=0,Ml=e),Eu)},movementY:function(e){return"movementY"in e?e.movementY:Au}}),jf=en(xs),Zx=ae({},xs,{dataTransfer:0}),Qx=en(Zx),Xx=ae({},No,{relatedTarget:0}),Du=en(Xx),Fx=ae({},da,{animationName:0,elapsedTime:0,pseudoElement:0}),Kx=en(Fx),Jx=ae({},da,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Px=en(Jx),$x=ae({},da,{data:0}),Hf=en($x),Wx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},e0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},n0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function t0(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=n0[e])?!!n[e]:!1}function vd(){return t0}var a0=ae({},No,{key:function(e){if(e.key){var n=Wx[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=ki(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?e0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vd,charCode:function(e){return e.type==="keypress"?ki(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ki(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),r0=en(a0),l0=ae({},xs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Lf=en(l0),o0=ae({},da,{submitter:0}),i0=en(o0),s0=ae({},No,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vd}),u0=en(s0),c0=ae({},da,{propertyName:0,elapsedTime:0,pseudoElement:0}),d0=en(c0),p0=ae({},xs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),f0=en(p0),m0=ae({},da,{newState:0,oldState:0,source:0}),g0=en(m0),h0=[9,13,27,32],bd=xt&&"CompositionEvent"in window,ql=null;xt&&"documentMode"in document&&(ql=document.documentMode);var v0=xt&&"TextEvent"in window&&!ql,Bg=xt&&(!bd||ql&&8<ql&&11>=ql),Vf=" ",If=!1;function _g(e,n){switch(e){case"keyup":return h0.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Cr=!1;function b0(e,n){switch(e){case"compositionend":return jg(n);case"keypress":return n.which!==32?null:(If=!0,Vf);case"textInput":return e=n.data,e===Vf&&If?null:e;default:return null}}function y0(e,n){if(Cr)return e==="compositionend"||!bd&&_g(e,n)?(e=Og(),Ci=hd=Zt=null,Cr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Bg&&n.locale!=="ko"?null:n.data;default:return null}}var x0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Uf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!x0[e.type]:n==="textarea"}function Hg(e,n,t,a){Sr?_r?_r.push(a):_r=[a]:Sr=a,n=ms(n,"onChange"),0<n.length&&(t=new ys("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var Gl=null,ao=null;function w0(e){Mv(e,0)}function ws(e){var n=Vl(e);if(Rg(n))return e}function qf(e,n){if(e==="change")return n}var Lg=!1;xt&&(xt?(ui="oninput"in document,ui||(zu=document.createElement("div"),zu.setAttribute("oninput","return;"),ui=typeof zu.oninput=="function"),si=ui):si=!1,Lg=si&&(!document.documentMode||9<document.documentMode));var si,ui,zu;function Gf(){Gl&&(Gl.detachEvent("onpropertychange",Vg),ao=Gl=null)}function Vg(e){if(e.propertyName==="value"&&ws(ao)){var n=[];Hg(n,ao,e,gd(e)),Mg(w0,n)}}function T0(e,n,t){e==="focusin"?(Gf(),Gl=n,ao=t,Gl.attachEvent("onpropertychange",Vg)):e==="focusout"&&Gf()}function N0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ws(ao)}function S0(e,n){if(e==="click")return ws(n)}function C0(e,n){if(e==="input"||e==="change")return ws(n)}function k0(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var kn=typeof Object.is=="function"?Object.is:k0;function ro(e,n){if(kn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!sc.call(n,r)||!kn(e[r],n[r]))return!1}return!0}function fc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Yf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Zf(e,n){var t=Yf(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Yf(t)}}function Ig(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Ig(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Ug(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=fc(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=fc(e.document)}return n}function yd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var R0=xt&&"documentMode"in document&&11>=document.documentMode,kr=null,mc=null,Yl=null,gc=!1;function Qf(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;gc||kr==null||kr!==fc(a)||(a=kr,"selectionStart"in a&&yd(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Yl&&ro(Yl,a)||(Yl=a,a=ms(mc,"onSelect"),0<a.length&&(n=new ys("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=kr)))}function Ca(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Rr={animationend:Ca("Animation","AnimationEnd"),animationiteration:Ca("Animation","AnimationIteration"),animationstart:Ca("Animation","AnimationStart"),transitionrun:Ca("Transition","TransitionRun"),transitionstart:Ca("Transition","TransitionStart"),transitioncancel:Ca("Transition","TransitionCancel"),transitionend:Ca("Transition","TransitionEnd")},Mu={},qg={};xt&&(qg=document.createElement("div").style,"AnimationEvent"in window||(delete Rr.animationend.animation,delete Rr.animationiteration.animation,delete Rr.animationstart.animation),"TransitionEvent"in window||delete Rr.transitionend.transition);function Xa(e){if(Mu[e])return Mu[e];if(!Rr[e])return e;var n=Rr[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in qg)return Mu[e]=n[t];return e}var Gg=Xa("animationend"),Yg=Xa("animationiteration"),Zg=Xa("animationstart"),E0=Xa("transitionrun"),A0=Xa("transitionstart"),D0=Xa("transitioncancel"),Qg=Xa("transitionend"),Xg=new Map,hc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hc.push("scrollEnd");function Qn(e,n){Xg.set(e,n),Qa(n,[e])}var z0=0;function wt(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Zn.identifierPrefix;var t=z0++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Xf(e){if(e==null||typeof e=="string")return e;var n=null,t=qr;if(t!==null)for(var a=0;a<t.length;a++){var r=e[t[a]];if(r!=null){if(r==="none")return"none";n=n==null?r:n+(" "+r)}}return n??e.default}function Rt(e,n){return e=Xf(e),n=Xf(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Xi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Dn=[],Er=0,xd=0;function Ts(){for(var e=Er,n=xd=Er=0;n<e;){var t=Dn[n];Dn[n++]=null;var a=Dn[n];Dn[n++]=null;var r=Dn[n];Dn[n++]=null;var l=Dn[n];if(Dn[n++]=null,a!==null&&r!==null){var o=a.pending;o===null?r.next=r:(r.next=o.next,o.next=r),a.pending=r}l!==0&&Fg(t,r,l)}}function Ns(e,n,t,a){Dn[Er++]=e,Dn[Er++]=n,Dn[Er++]=t,Dn[Er++]=a,xd|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function wd(e,n,t,a){return Ns(e,n,t,a),Fi(e)}function Fa(e,n){return Ns(e,null,null,n),Fi(e)}function Fg(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var r=!1,l=e.return;l!==null;)l.childLanes|=t,a=l.alternate,a!==null&&(a.childLanes|=t),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(r=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,r&&n!==null&&(r=31-Sn(t),e=l.hiddenUpdates,a=e[r],a===null?e[r]=[n]:a.push(n),n.lane=t|536870912),l):null}function Fi(e){if(50<eo)throw eo=0,ji=null,Error(T(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Ar={};function M0(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function cn(e,n,t,a){return new M0(e,n,t,a)}function Td(e){return e=e.prototype,!(!e||!e.isReactComponent)}function bt(e,n){var t=e.alternate;return t===null?(t=cn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Kg(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Ri(e,n,t,a,r,l){var o=0;if(a=e,typeof a=="function")Td(a)&&(o=1);else if(typeof a=="string")o=rw(e,t,it.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case ac:return e=cn(31,t,n,r),e.elementType=ac,e.lanes=l,e;case Tr:return Oa(t.children,r,l,n);case pg:o=8,r|=24;break;case ec:return e=cn(12,t,n,r|2),e.elementType=ec,e.lanes=l,e;case nc:return e=cn(13,t,n,r),e.elementType=nc,e.lanes=l,e;case tc:return e=cn(19,t,n,r),e.elementType=tc,e.lanes=l,e;case yx:case rc:return e=r|32,e=cn(30,t,n,e),e.elementType=rc,e.lanes=l,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case at:o=10;break e;case fg:o=9;break e;case ud:o=11;break e;case cd:o=14;break e;case Ut:o=16,a=null;break e}o=29,t=Error(T(130,e===null?"null":typeof e,"")),a=null}return n=cn(o,t,n,r),n.elementType=e,n.type=a,n.lanes=l,n}function Oa(e,n,t,a){return e=cn(7,e,a,n),e.lanes=t,e}function Ou(e,n,t){return e=cn(6,e,null,n),e.lanes=t,e}function Jg(e){var n=cn(18,null,null,0);return n.stateNode=e,n}function Bu(e,n,t){return n=cn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Ff=new WeakMap;function Bn(e,n){if(typeof e=="object"&&e!==null){var t=Ff.get(e);return t!==void 0?t:(n={value:e,source:n,stack:kf(n)},Ff.set(e,n),n)}return{value:e,source:n,stack:kf(n)}}var Dr=[],zr=0,Ki=null,lo=0,zn=[],Mn=0,oa=null,lt=1,ot="";function ht(e,n){Dr[zr++]=lo,Dr[zr++]=Ki,Ki=e,lo=n}function Pg(e,n,t){zn[Mn++]=lt,zn[Mn++]=ot,zn[Mn++]=oa,oa=e;var a=lt;e=ot;var r=32-Sn(a)-1;a&=~(1<<r),t+=1;var l=32-Sn(n)+r;if(30<l){var o=r-r%5;l=(a&(1<<o)-1).toString(32),a>>=o,r-=o,lt=1<<32-Sn(n)+r|t<<r|a,ot=l+e}else lt=1<<l|t<<r|a,ot=e}function Ss(e){e.return!==null&&(ht(e,1),Pg(e,1,0))}function Nd(e){for(;e===Ki;)Ki=Dr[--zr],Dr[zr]=null,lo=Dr[--zr],Dr[zr]=null;for(;e===oa;)oa=zn[--Mn],zn[Mn]=null,ot=zn[--Mn],zn[Mn]=null,lt=zn[--Mn],zn[Mn]=null}function $g(e,n){zn[Mn++]=lt,zn[Mn++]=ot,zn[Mn++]=oa,lt=n.id,ot=n.overflow,oa=e}var Oe=null,oe=null,I=!1,Pt=null,_n=!1,vc=Error(T(519));function ia(e){var n=Error(T(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw oo(Bn(n,e)),vc}function Kf(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[je]=e,n[fn]=a,t){case"dialog":U("cancel",n),U("close",n);break;case"iframe":case"object":case"embed":U("load",n);break;case"video":case"audio":for(t=0;t<co.length;t++)U(co[t],n);break;case"source":U("error",n);break;case"img":case"image":case"link":U("error",n),U("load",n);break;case"details":U("toggle",n);break;case"input":U("invalid",n),Eg(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":U("invalid",n);break;case"textarea":U("invalid",n),Dg(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||Bv(n.textContent,t)?(a.popover!=null&&(U("beforetoggle",n),U("toggle",n)),a.onScroll!=null&&U("scroll",n),a.onScrollEnd!=null&&U("scrollend",n),a.onClick!=null&&(n.onclick=rt),n=!0):n=!1,n||ia(e,!0)}function Ji(e){for(Oe=e.return;Oe;)switch(Oe.tag){case 5:case 31:case 13:_n=!1;return;case 27:case 3:_n=!0;return;default:Oe=Oe.return}}function hr(e){if(e!==Oe)return!1;if(!I)return Ji(e),I=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||nd(e.type,e.memoizedProps)),t=!t),t&&oe&&ia(e),Ji(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(317));oe=Zm(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(317));oe=Zm(e)}else n===27?(n=oe,pa(e.type)?(e=ld,ld=null,oe=e):oe=n):oe=Oe?jn(e.stateNode.nextSibling):null;return!0}function Ha(){oe=Oe=null,I=!1}function _u(){var e=Pt;return e!==null&&(sn===null?sn=e:sn.push.apply(sn,e),Pt=null),e}function oo(e){Pt===null?Pt=[e]:Pt.push(e)}var bc=ct(null),Ka=null,vt=null;function Qt(e,n,t){ie(bc,n._currentValue),n._currentValue=t}function yt(e){e._currentValue=bc.current,Le(bc)}function Ei(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function yc(e,n,t,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var l=r.dependencies;if(l!==null){var o=r.child;l=l.firstContext;e:for(;l!==null;){var i=l;l=r;for(var s=0;s<n.length;s++)if(i.context===n[s]){l.lanes|=t,i=l.alternate,i!==null&&(i.lanes|=t),Ei(l.return,t,e),a||(o=null);break e}l=i.next}}else if(r.tag===18){if(o=r.return,o===null)throw Error(T(341));o.lanes|=t,l=o.alternate,l!==null&&(l.lanes|=t),Ei(o,t,e),o=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,o=r.alternate,o!==null&&(o.lanes|=t),Ei(r.return,t,e),o=r.child,o=o!==null?o.sibling:null):o=r.child;if(o!==null)o.return=r;else for(o=r;o!==null;){if(o===e){o=null;break}if(r=o.sibling,r!==null){r.return=o.return,o=r;break}o=o.return}r=o}}function La(e,n,t,a){e=null;for(var r=n,l=!1;r!==null;){if(!l){if((r.flags&524288)!==0)l=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var o=r.alternate;if(o===null)throw Error(T(387));if(o=o.memoizedProps,o!==null){var i=r.type;kn(r.pendingProps.value,o.value)||(e!==null?e.push(i):e=[i])}}else if(r===qi.current){if(o=r.alternate,o===null)throw Error(T(387));o.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Wr):e=[Wr])}r=r.return}return e!==null&&yc(n,e,t,a),n.flags|=262144,e!==null}function Pi(e){for(e=e.firstContext;e!==null;){if(!kn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Va(e){Ka=e,vt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function He(e){return Wg(Ka,e)}function ci(e,n){return Ka===null&&Va(e),Wg(e,n)}function Wg(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},vt===null){if(e===null)throw Error(T(308));vt=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else vt=vt.next=n;return t}var O0=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},B0=ke.unstable_scheduleCallback,_0=ke.unstable_NormalPriority,we={$$typeof:at,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Sd(){return{controller:new O0,data:new Map,refCount:0}}function So(e){e.refCount--,e.refCount===0&&B0(_0,function(){e.controller.abort()})}function Jf(e,n){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var Il=null;function j0(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Zl=null,xc=0,Ia=0,jr=null;function H0(e,n){if(Zl===null){var t=Zl=[];xc=0,Ia=$d(),jr={status:"pending",value:void 0,then:function(a){t.push(a)}}}return xc++,n.then(Pf,Pf),n}function Pf(){if(--xc===0&&(Il=null,Zl!==null)){jr!==null&&(jr.status="fulfilled");var e=Zl;Zl=null,Ia=0,jr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function L0(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var r=0;r<t.length;r++)(0,t[r])(n)},function(r){for(a.status="rejected",a.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),a}var $f=O.S;O.S=function(e,n){if(vv=Tn(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&H0(e,n),Il!==null)for(var t=Jr;t!==null;)Jf(t,Il),t=t.next;if(t=e.types,t!==null){for(var a=Jr;a!==null;)Jf(a,t),a=a.next;if(Ia!==0){a=Il,a===null&&(a=Il=[]);for(var r=0;r<t.length;r++){var l=t[r];a.indexOf(l)===-1&&a.push(l)}}}$f!==null&&$f(e,n)};var Ba=ct(null);function Cd(){var e=Ba.current;return e!==null?e:te.pooledCache}function Ai(e,n){n===null?ie(Ba,Ba.current):ie(Ba,n.pool)}function eh(){var e=Cd();return e===null?null:{parent:we._currentValue,pool:e}}var rl=Error(T(460)),kd=Error(T(474)),Cs=Error(T(542)),$i={then:function(){}};function Wf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function nh(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(rt,rt),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,nm(e),e===void 0&&!("reason"in n)?Error(T(600)):e;default:if(typeof n.status=="string")n.then(rt,rt);else{if(e=te,e!==null&&100<e.shellSuspendCounter)throw Error(T(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var r=n;r.status="fulfilled",r.value=a}},function(a){if(n.status==="pending"){var r=n;r.status="rejected",r.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,nm(e),e}throw _a=n,rl}}function Ea(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(_a=t,rl):t}}var _a=null;function em(){if(_a===null)throw Error(T(459));var e=_a;return _a=null,e}function nm(e){if(e===rl||e===Cs)throw Error(T(483))}var Hr=null,io=0;function di(e){var n=io;return io+=1,Hr===null&&(Hr=[]),nh(Hr,e,n)}function Lt(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function pi(e,n){throw n.$$typeof===bx?Error(T(525)):(e=Object.prototype.toString.call(n),Error(T(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function th(e){function n(g,m){if(e){var b=g.deletions;b===null?(g.deletions=[m],g.flags|=16):b.push(m)}}function t(g,m){if(!e)return null;for(;m!==null;)n(g,m),m=m.sibling;return null}function a(g){for(var m=new Map;g!==null;)g.key===null?m.set(g.index,g):m.set(g.key,g),g=g.sibling;return m}function r(g,m){return g=bt(g,m),g.index=0,g.sibling=null,g}function l(g,m,b){return g.index=b,e?(b=g.alternate,b!==null?(b=b.index,b<m?(g.flags|=2,m):b):(g.flags|=134217730,m)):(g.flags|=1048576,m)}function o(g){return e&&g.alternate===null&&(g.flags|=134217730),g}function i(g,m,b,y){return m===null||m.tag!==6?(m=Ou(b,g.mode,y),m.return=g,m):(m=r(m,b),m.return=g,m)}function s(g,m,b,y){var N=b.type;return N===Tr?(g=d(g,m,b.props.children,y,b.key),Lt(g,b),g):m!==null&&(m.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===Ut&&Ea(N)===m.type)?(m=r(m,b.props),Lt(m,b),m.return=g,m):(m=Ri(b.type,b.key,b.props,null,g.mode,y),Lt(m,b),m.return=g,m)}function u(g,m,b,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==b.containerInfo||m.stateNode.implementation!==b.implementation?(m=Bu(b,g.mode,y),m.return=g,m):(m=r(m,b.children||[]),m.return=g,m)}function d(g,m,b,y,N){return m===null||m.tag!==7?(m=Oa(b,g.mode,y,N),m.return=g,m):(m=r(m,b),m.return=g,m)}function v(g,m,b){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Ou(""+m,g.mode,b),m.return=g,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ti:return b=Ri(m.type,m.key,m.props,null,g.mode,b),Lt(b,m),b.return=g,b;case Hl:return m=Bu(m,g.mode,b),m.return=g,m;case Ut:return m=Ea(m),v(g,m,b)}if(Ll(m)||zl(m))return m=Oa(m,g.mode,b,null),m.return=g,m;if(typeof m.then=="function")return v(g,di(m),b);if(m.$$typeof===at)return v(g,ci(g,m),b);pi(g,m)}return null}function p(g,m,b,y){var N=m!==null?m.key:null;if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return N!==null?null:i(g,m,""+b,y);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case ti:return b.key===N?s(g,m,b,y):null;case Hl:return b.key===N?u(g,m,b,y):null;case Ut:return b=Ea(b),p(g,m,b,y)}if(Ll(b)||zl(b))return N!==null?null:d(g,m,b,y,null);if(typeof b.then=="function")return p(g,m,di(b),y);if(b.$$typeof===at)return p(g,m,ci(g,b),y);pi(g,b)}return null}function h(g,m,b,y,N){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return g=g.get(b)||null,i(m,g,""+y,N);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ti:return g=g.get(y.key===null?b:y.key)||null,s(m,g,y,N);case Hl:return g=g.get(y.key===null?b:y.key)||null,u(m,g,y,N);case Ut:return y=Ea(y),h(g,m,b,y,N)}if(Ll(y)||zl(y))return g=g.get(b)||null,d(m,g,y,N,null);if(typeof y.then=="function")return h(g,m,b,di(y),N);if(y.$$typeof===at)return h(g,m,b,ci(m,y),N);pi(m,y)}return null}function x(g,m,b,y){for(var N=null,D=null,S=m,R=m=0,H=null;S!==null&&R<b.length;R++){S.index>R?(H=S,S=null):H=S.sibling;var z=p(g,S,b[R],y);if(z===null){S===null&&(S=H);break}e&&S&&z.alternate===null&&n(g,S),m=l(z,m,R),D===null?N=z:D.sibling=z,D=z,S=H}if(R===b.length)return t(g,S),I&&ht(g,R),N;if(S===null){for(;R<b.length;R++)S=v(g,b[R],y),S!==null&&(m=l(S,m,R),D===null?N=S:D.sibling=S,D=S);return I&&ht(g,R),N}for(S=a(S);R<b.length;R++)H=h(S,g,R,b[R],y),H!==null&&(e&&(z=H.alternate,z!==null&&S.delete(z.key===null?R:z.key)),m=l(H,m,R),D===null?N=H:D.sibling=H,D=H);return e&&S.forEach(function(G){return n(g,G)}),I&&ht(g,R),N}function w(g,m,b,y){if(b==null)throw Error(T(151));for(var N=null,D=null,S=m,R=m=0,H=null,z=b.next();S!==null&&!z.done;R++,z=b.next()){S.index>R?(H=S,S=null):H=S.sibling;var G=p(g,S,z.value,y);if(G===null){S===null&&(S=H);break}e&&S&&G.alternate===null&&n(g,S),m=l(G,m,R),D===null?N=G:D.sibling=G,D=G,S=H}if(z.done)return t(g,S),I&&ht(g,R),N;if(S===null){for(;!z.done;R++,z=b.next())z=v(g,z.value,y),z!==null&&(m=l(z,m,R),D===null?N=z:D.sibling=z,D=z);return I&&ht(g,R),N}for(S=a(S);!z.done;R++,z=b.next())z=h(S,g,R,z.value,y),z!==null&&(e&&(H=z.alternate,H!==null&&S.delete(H.key===null?R:H.key)),m=l(z,m,R),D===null?N=z:D.sibling=z,D=z);return e&&S.forEach(function(rn){return n(g,rn)}),I&&ht(g,R),N}function k(g,m,b,y){if(typeof b=="object"&&b!==null&&b.type===Tr&&b.key===null&&b.props.ref===void 0&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case ti:e:{for(var N=b.key;m!==null;){if(m.key===N){if(N=b.type,N===Tr){if(m.tag===7){t(g,m.sibling),y=r(m,b.props.children),Lt(y,b),y.return=g,g=y;break e}}else if(m.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===Ut&&Ea(N)===m.type){t(g,m.sibling),y=r(m,b.props),Lt(y,b),y.return=g,g=y;break e}t(g,m);break}else n(g,m);m=m.sibling}b.type===Tr?(y=Oa(b.props.children,g.mode,y,b.key),Lt(y,b),y.return=g,g=y):(y=Ri(b.type,b.key,b.props,null,g.mode,y),Lt(y,b),y.return=g,g=y)}return o(g);case Hl:e:{for(N=b.key;m!==null;){if(m.key===N)if(m.tag===4&&m.stateNode.containerInfo===b.containerInfo&&m.stateNode.implementation===b.implementation){t(g,m.sibling),y=r(m,b.children||[]),y.return=g,g=y;break e}else{t(g,m);break}else n(g,m);m=m.sibling}y=Bu(b,g.mode,y),y.return=g,g=y}return o(g);case Ut:return b=Ea(b),k(g,m,b,y)}if(Ll(b))return x(g,m,b,y);if(zl(b)){if(N=zl(b),typeof N!="function")throw Error(T(150));return b=N.call(b),w(g,m,b,y)}if(typeof b.then=="function")return k(g,m,di(b),y);if(b.$$typeof===at)return k(g,m,ci(g,b),y);pi(g,b)}return typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint"?(b=""+b,m!==null&&m.tag===6?(t(g,m.sibling),y=r(m,b),y.return=g,g=y):(t(g,m),y=Ou(b,g.mode,y),y.return=g,g=y),o(g)):t(g,m)}return function(g,m,b,y){try{io=0;var N=k(g,m,b,y);return Hr=null,N}catch(S){if(S===rl||S===Cs)throw S;var D=cn(29,S,null,g.mode);return D.lanes=y,D.return=g,D}}}var Ua=th(!0),ah=th(!1),qt=!1;function Rd(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function wc(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function $t(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Wt(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Q&2)!==0){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,n=Fi(e),Fg(e,null,t),n}return Ns(e,a,n,t),Fi(e)}function Ql(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,xg(e,t)}}function ju(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,l=null;if(t=t.firstBaseUpdate,t!==null){do{var o={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};l===null?r=l=o:l=l.next=o,t=t.next}while(t!==null);l===null?r=l=n:l=l.next=n}else r=l=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:l,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var Tc=!1;function Xl(){if(Tc){var e=jr;if(e!==null)throw e}}function Fl(e,n,t,a){Tc=!1;var r=e.updateQueue;qt=!1;var l=r.firstBaseUpdate,o=r.lastBaseUpdate,i=r.shared.pending;if(i!==null){r.shared.pending=null;var s=i,u=s.next;s.next=null,o===null?l=u:o.next=u,o=s;var d=e.alternate;d!==null&&(d=d.updateQueue,i=d.lastBaseUpdate,i!==o&&(i===null?d.firstBaseUpdate=u:i.next=u,d.lastBaseUpdate=s))}if(l!==null){var v=r.baseState;o=0,d=u=s=null,i=l;do{var p=i.lane&-536870913,h=p!==i.lane;if(h?(Y&p)===p:(a&p)===p){p!==0&&p===Ia&&(Tc=!0),d!==null&&(d=d.next={lane:0,tag:i.tag,payload:i.payload,callback:null,next:null});e:{var x=e,w=i;p=n;var k=t;switch(w.tag){case 1:if(x=w.payload,typeof x=="function"){v=x.call(k,v,p);break e}v=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=w.payload,p=typeof x=="function"?x.call(k,v,p):x,p==null)break e;v=ae({},v,p);break e;case 2:qt=!0}}p=i.callback,p!==null&&(e.flags|=64,h&&(e.flags|=8192),h=r.callbacks,h===null?r.callbacks=[p]:h.push(p))}else h={lane:p,tag:i.tag,payload:i.payload,callback:i.callback,next:null},d===null?(u=d=h,s=v):d=d.next=h,o|=p;if(i=i.next,i===null){if(i=r.shared.pending,i===null)break;h=i,i=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);d===null&&(s=v),r.baseState=s,r.firstBaseUpdate=u,r.lastBaseUpdate=d,l===null&&(r.shared.lanes=0),ca|=o,e.lanes=o,e.memoizedState=v}}function rh(e,n){if(typeof e!="function")throw Error(T(191,e));e.call(n)}function lh(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)rh(t[e],n)}var sa=ct(null),Wi=ct(0);function tm(e,n){e=Ct,ie(Wi,e),ie(sa,n),Ct=e|n.baseLanes}function Nc(){ie(Wi,Ct),ie(sa,sa.current)}function Ed(){Ct=Wi.current,Le(sa),Le(Wi)}var Ue=ct(null),Ye=null;function ea(e){var n=e.alternate;ie(Ve,Ve.current&1),ie(Ue,e),Ye===null&&(n===null||sa.current!==null||n.memoizedState!==null)&&(Ye=e)}function Sc(e){ie(Ve,Ve.current),ie(Ue,e),Ye===null&&(Ye=e)}function oh(e){e.tag===22?(ie(Ve,Ve.current),ie(Ue,e),Ye===null&&(Ye=e)):na()}function na(){ie(Ve,Ve.current),ie(Ue,Ue.current)}function yn(e){Le(Ue),Ye===e&&(Ye=null),Le(Ve)}var Ve=ct(0);function so(e,n){ie(Ue,Ue.current),ie(Ve,n)}function Ad(e){Le(Ve),Le(Ue),Ye===e&&(Ye=null)}function es(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||rd(t)||tp(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Tt=0,L=null,ne=null,xe=null,ns=!1,Lr=!1,qa=!1,ts=0,uo=0,Vr=null,V0=0;function me(){throw Error(T(321))}function Dd(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!kn(e[t],n[t]))return!1;return!0}function zd(e,n,t,a,r,l){return Tt=l,L=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,O.H=e===null||e.memoizedState===null?Hh:Lh,qa=!1,l=t(a,r),qa=!1,Lr&&(l=sh(n,t,a,r)),ih(e),l}function ih(e){O.H=as;var n=ne!==null&&ne.next!==null;if(Tt=0,xe=ne=L=null,ns=!1,uo=0,Vr=null,n)throw Error(T(300));e===null||Te||(e=e.dependencies,e!==null&&Pi(e)&&(Te=!0))}function sh(e,n,t,a){L=e;var r=0;do{if(Lr&&(Vr=null),uo=0,Lr=!1,25<=r)throw Error(T(301));if(r+=1,xe=ne=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}O.H=X0,l=n(t,a)}while(Lr);return l}function I0(){var e=O.H,n=e.useState()[0];return n=typeof n.then=="function"?Co(n):n,e=e.useState()[0],(ne!==null?ne.memoizedState:null)!==e&&(L.flags|=1024),n}function Md(){var e=ts!==0;return ts=0,e}function Od(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function Bd(e){if(ns){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}ns=!1}Tt=0,xe=ne=L=null,Lr=!1,uo=ts=0,Vr=null}function We(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xe===null?L.memoizedState=xe=e:xe=xe.next=e,xe}function ve(){if(ne===null){var e=L.alternate;e=e!==null?e.memoizedState:null}else e=ne.next;var n=xe===null?L.memoizedState:xe.next;if(n!==null)xe=n,ne=e;else{if(e===null)throw L.alternate===null?Error(T(467)):Error(T(310));ne=e,e={memoizedState:ne.memoizedState,baseState:ne.baseState,baseQueue:ne.baseQueue,queue:ne.queue,next:null},xe===null?L.memoizedState=xe=e:xe=xe.next=e}return xe}function ks(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Co(e){var n=uo;return uo+=1,Vr===null&&(Vr=[]),e=nh(Vr,e,n),n=L,(xe===null?n.memoizedState:xe.next)===null&&(n=n.alternate,O.H=n===null||n.memoizedState===null?Hh:Lh),e}function Rs(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Co(e);if(e.$$typeof===wx)return;if(e.$$typeof===at)return He(e)}throw Error(T(438,String(e)))}function _d(e){var n=null,t=L.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=L.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(r){return r.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=ks(),L.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=xx;return n.index++,t}function Nt(e,n){return typeof n=="function"?n(e):n}function Di(e){var n=ve();return jd(n,ne,e)}function jd(e,n,t){var a=e.queue;if(a===null)throw Error(T(311));a.lastRenderedReducer=t;var r=e.baseQueue,l=a.pending;if(l!==null){if(r!==null){var o=r.next;r.next=l.next,l.next=o}n.baseQueue=r=l,a.pending=null}if(l=e.baseState,r===null)e.memoizedState=l;else{n=r.next;var i=o=null,s=null,u=n,d=!1;do{var v=u.lane&-536870913;if(v!==u.lane?(Y&v)===v:(Tt&v)===v){var p=u.revertLane;if(p===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),v===Ia&&(d=!0);else if((Tt&p)===p){u=u.next,p===Ia&&(d=!0);continue}else v={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(i=s=v,o=l):s=s.next=v,L.lanes|=p,ca|=p;v=u.action,qa&&t(l,v),l=u.hasEagerState?u.eagerState:t(l,v)}else p={lane:v,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(i=s=p,o=l):s=s.next=p,L.lanes|=v,ca|=v;u=u.next}while(u!==null&&u!==n);if(s===null?o=l:s.next=i,!kn(l,e.memoizedState)&&(Te=!0,d&&(t=jr,t!==null)))throw t;e.memoizedState=l,e.baseState=o,e.baseQueue=s,a.lastRenderedState=l}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Hu(e){var n=ve(),t=n.queue;if(t===null)throw Error(T(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,l=n.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do l=e(l,o.action),o=o.next;while(o!==r);kn(l,n.memoizedState)||(Te=!0),n.memoizedState=l,n.baseQueue===null&&(n.baseState=l),t.lastRenderedState=l}return[l,a]}function uh(e,n,t){var a=L,r=ve(),l=I;if(l){if(t===void 0)throw Error(T(407));t=t()}else t=n();var o=!kn((ne||r).memoizedState,t);if(o&&(r.memoizedState=t,Te=!0),r=r.queue,Hd(ph.bind(null,a,r,e),[e]),e=r.getSnapshot!==n||o||xe!==null&&(xe.memoizedState.tag&1)!==0,Qr(e?9:8,{destroy:void 0},dh.bind(null,a,r,t,n),null),e){if(a.flags|=2048,te===null)throw Error(T(349));l||(Tt&127)!==0||ch(a,n,t)}return t}function ch(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=L.updateQueue,n===null?(n=ks(),L.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function dh(e,n,t,a){n.value=t,n.getSnapshot=a,fh(n)&&mh(e)}function ph(e,n,t){return t(function(){fh(n)&&mh(e)})}function fh(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!kn(e,t)}catch{return!0}}function mh(e){var n=Fa(e,2);n!==null&&dn(n,e,2)}function Cc(e){var n=We();if(typeof e=="function"){var t=e;if(e=t(),qa){Yt(!0);try{t()}finally{Yt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Nt,lastRenderedState:e},n}function gh(e,n,t,a){return e.baseState=t,jd(e,ne,typeof a=="function"?a:Nt)}function U0(e,n,t,a,r){if(As(e))throw Error(T(485));if(e=n.action,e!==null){var l={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){l.listeners.push(o)}};O.T!==null?t(!0):l.isTransition=!1,a(l),t=n.pending,t===null?(l.next=n.pending=l,hh(n,l)):(l.next=t.next,n.pending=t.next=l)}}function hh(e,n){var t=n.action,a=n.payload,r=e.state;if(n.isTransition){var l=O.T,o={};o.types=l!==null?l.types:null,O.T=o;try{var i=t(r,a),s=O.S;s!==null&&s(o,i),am(e,n,i)}catch(u){kc(e,n,u)}finally{l!==null&&o.types!==null&&(l.types=o.types),O.T=l}}else try{l=t(r,a),am(e,n,l)}catch(u){kc(e,n,u)}}function am(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){rm(e,n,a)},function(a){return kc(e,n,a)}):rm(e,n,t)}function rm(e,n,t){n.status="fulfilled",n.value=t,vh(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,hh(e,t)))}function kc(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,vh(n),n=n.next;while(n!==a)}e.action=null}function vh(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function bh(e,n){return n}function lm(e,n){if(I){var t=te.formState;if(t!==null){e:{var a=L;if(I){if(oe){n:{for(var r=oe,l=_n;r.nodeType!==8;){if(!l){r=null;break n}if(r=jn(r.nextSibling),r===null){r=null;break n}}l=r.data,r=l==="F!"||l==="F"?r:null}if(r){oe=jn(r.nextSibling),a=r.data==="F!";break e}}ia(a)}a=!1}a&&(n=t[0])}}return t=We(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bh,lastRenderedState:n},t.queue=a,t=Bh.bind(null,L,a),a.dispatch=t,a=Cc(!1),l=Ud.bind(null,L,!1,a.queue),a=We(),r={state:n,dispatch:null,action:e,pending:null},a.queue=r,t=U0.bind(null,L,r,l,t),r.dispatch=t,a.memoizedState=e,[n,t,!1]}function om(e){var n=ve();return yh(n,ne,e)}function yh(e,n,t){if(n=jd(e,n,bh)[0],e=Di(Nt)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=Co(n)}catch(o){throw o===rl?Cs:o}else a=n;n=ve();var r=n.queue,l=r.dispatch;return t!==n.memoizedState&&(L.flags|=2048,Qr(9,{destroy:void 0},q0.bind(null,r,t),null)),[a,l,e]}function q0(e,n){e.action=n}function im(e){var n=ve(),t=ne;if(t!==null)return yh(n,t,e);ve(),n=n.memoizedState,t=ve();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function Qr(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=L.updateQueue,n===null&&(n=ks(),L.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function xh(){return ve().memoizedState}function zi(e,n,t,a){var r=We();L.flags|=e,r.memoizedState=Qr(1|n,{destroy:void 0},t,a===void 0?null:a)}function Es(e,n,t,a){var r=ve();a=a===void 0?null:a;var l=r.memoizedState.inst;ne!==null&&a!==null&&Dd(a,ne.memoizedState.deps)?r.memoizedState=Qr(n,l,t,a):(L.flags|=e,r.memoizedState=Qr(1|n,l,t,a))}function sm(e,n){zi(8390656,8,e,n)}function Hd(e,n){Es(2048,8,e,n)}function G0(e){L.flags|=4;var n=L.updateQueue;if(n===null)n=ks(),L.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function wh(e){var n=ve().memoizedState;return G0({ref:n,nextImpl:e}),function(){if((Q&2)!==0)throw Error(T(440));return n.impl.apply(void 0,arguments)}}function Th(e,n){return Es(4,2,e,n)}function Nh(e,n){return Es(4,4,e,n)}function Sh(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Ch(e,n,t){t=t!=null?t.concat([e]):null,Es(4,4,Sh.bind(null,n,e),t)}function Ld(){}function kh(e,n){var t=ve();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&Dd(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function Rh(e,n){var t=ve();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&Dd(n,a[1]))return a[0];if(a=e(),qa){Yt(!0);try{e()}finally{Yt(!1)}}return t.memoizedState=[a,n],a}function Vd(e,n,t){return t===void 0||(Tt&1073741824)!==0&&(Y&261930)===0?e.memoizedState=n:(e.memoizedState=t,e=yv(),L.lanes|=e,ca|=e,t)}function Eh(e,n,t,a){return kn(t,n)?t:sa.current!==null?(e=Vd(e,t,a),kn(e,n)||(Te=!0),e):(Tt&106)===0||(Tt&1073741824)!==0&&(Y&261930)===0?(Te=!0,e.memoizedState=t):(e=yv(),L.lanes|=e,ca|=e,n)}function Ah(e,n,t,a,r){var l=X.p;X.p=l!==0&&8>l?l:8;var o=O.T,i={};i.types=o!==null?o.types:null,O.T=i,Ud(e,!1,n,t);try{var s=r(),u=O.S;if(u!==null&&u(i,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=L0(s,a);Kl(e,n,d,Cn(e))}else Kl(e,n,a,Cn(e))}catch(v){Kl(e,n,{then:function(){},status:"rejected",reason:v},Cn())}finally{X.p=l,o!==null&&i.types!==null&&(o.types=i.types),O.T=o}}function Y0(){}function Rc(e,n,t,a){if(e.tag!==5)throw Error(T(476));var r=Dh(e).queue;Ah(e,r,n,Ma,t===null?Y0:function(){return zh(e),t(a)})}function Dh(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Ma,baseState:Ma,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Nt,lastRenderedState:Ma},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Nt,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function zh(e){var n=Dh(e);n.next===null&&(n=e.alternate.memoizedState),Kl(e,n.next.queue,{},Cn())}function Id(){return He(Wr)}function Mh(){return ve().memoizedState}function Oh(){return ve().memoizedState}function Z0(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=Cn();e=$t(t);var a=Wt(n,e,t);a!==null&&(dn(a,n,t),Ql(a,n,t)),n={cache:Sd()},e.payload=n;return}n=n.return}}function Q0(e,n,t){var a=Cn();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},As(e)?_h(n,t):(t=wd(e,n,t,a),t!==null&&(dn(t,e,a),jh(t,n,a)))}function Bh(e,n,t){var a=Cn();Kl(e,n,t,a)}function Kl(e,n,t,a){var r={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(As(e))_h(n,r);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=n.lastRenderedReducer,l!==null))try{var o=n.lastRenderedState,i=l(o,t);if(r.hasEagerState=!0,r.eagerState=i,kn(i,o))return Ns(e,n,r,0),te===null&&Ts(),!1}catch{}if(t=wd(e,n,r,a),t!==null)return dn(t,e,a),jh(t,n,a),!0}return!1}function Ud(e,n,t,a){if(a={lane:2,revertLane:$d(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},As(e)){if(n)throw Error(T(479))}else n=wd(e,t,a,2),n!==null&&dn(n,e,2)}function As(e){var n=e.alternate;return e===L||n!==null&&n===L}function _h(e,n){Lr=ns=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function jh(e,n,t){if((t&4194048)!==0){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,xg(e,t)}}var as={readContext:He,use:Rs,useCallback:me,useContext:me,useEffect:me,useImperativeHandle:me,useLayoutEffect:me,useInsertionEffect:me,useMemo:me,useReducer:me,useRef:me,useState:me,useDebugValue:me,useDeferredValue:me,useTransition:me,useSyncExternalStore:me,useId:me,useHostTransitionStatus:me,useFormState:me,useActionState:me,useOptimistic:me,useMemoCache:me,useCacheRefresh:me,useEffectEvent:me},Hh={readContext:He,use:Rs,useCallback:function(e,n){return We().memoizedState=[e,n===void 0?null:n],e},useContext:He,useEffect:sm,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,zi(4194308,4,Sh.bind(null,n,e),t)},useLayoutEffect:function(e,n){return zi(4194308,4,e,n)},useInsertionEffect:function(e,n){zi(4,2,e,n)},useMemo:function(e,n){var t=We();n=n===void 0?null:n;var a=e();if(qa){Yt(!0);try{e()}finally{Yt(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=We();if(t!==void 0){var r=t(n);if(qa){Yt(!0);try{t(n)}finally{Yt(!1)}}}else r=n;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=Q0.bind(null,L,e),[a.memoizedState,e]},useRef:function(e){var n=We();return e={current:e},n.memoizedState=e},useState:function(e){e=Cc(e);var n=e.queue,t=Bh.bind(null,L,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:Ld,useDeferredValue:function(e,n){var t=We();return Vd(t,e,n)},useTransition:function(){var e=Cc(!1);return e=Ah.bind(null,L,e.queue,!0,!1),We().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=L,r=We();if(I){if(t===void 0)throw Error(T(407));t=t()}else{if(t=n(),te===null)throw Error(T(349));(Y&127)!==0||ch(a,n,t)}r.memoizedState=t;var l={value:t,getSnapshot:n};return r.queue=l,sm(ph.bind(null,a,l,e),[e]),a.flags|=2048,Qr(9,{destroy:void 0},dh.bind(null,a,l,t,n),null),t},useId:function(){var e=We(),n=te.identifierPrefix;if(I){var t=ot,a=lt;t=(a&~(1<<32-Sn(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=ts++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=V0++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Id,useFormState:lm,useActionState:lm,useOptimistic:function(e){var n=We();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=Ud.bind(null,L,!0,t),t.dispatch=n,[e,n]},useMemoCache:_d,useCacheRefresh:function(){return We().memoizedState=Z0.bind(null,L)},useEffectEvent:function(e){var n=We(),t={impl:e};return n.memoizedState=t,function(){if((Q&2)!==0)throw Error(T(440));return t.impl.apply(void 0,arguments)}}},Lh={readContext:He,use:Rs,useCallback:kh,useContext:He,useEffect:Hd,useImperativeHandle:Ch,useInsertionEffect:Th,useLayoutEffect:Nh,useMemo:Rh,useReducer:Di,useRef:xh,useState:function(){return Di(Nt)},useDebugValue:Ld,useDeferredValue:function(e,n){var t=ve();return Eh(t,ne.memoizedState,e,n)},useTransition:function(){var e=Di(Nt)[0],n=ve().memoizedState;return[typeof e=="boolean"?e:Co(e),n]},useSyncExternalStore:uh,useId:Mh,useHostTransitionStatus:Id,useFormState:om,useActionState:om,useOptimistic:function(e,n){var t=ve();return gh(t,ne,e,n)},useMemoCache:_d,useCacheRefresh:Oh,useEffectEvent:wh},X0={readContext:He,use:Rs,useCallback:kh,useContext:He,useEffect:Hd,useImperativeHandle:Ch,useInsertionEffect:Th,useLayoutEffect:Nh,useMemo:Rh,useReducer:Hu,useRef:xh,useState:function(){return Hu(Nt)},useDebugValue:Ld,useDeferredValue:function(e,n){var t=ve();return ne===null?Vd(t,e,n):Eh(t,ne.memoizedState,e,n)},useTransition:function(){var e=Hu(Nt)[0],n=ve().memoizedState;return[typeof e=="boolean"?e:Co(e),n]},useSyncExternalStore:uh,useId:Mh,useHostTransitionStatus:Id,useFormState:im,useActionState:im,useOptimistic:function(e,n){var t=ve();return ne!==null?gh(t,ne,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:_d,useCacheRefresh:Oh,useEffectEvent:wh};function Lu(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:ae({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Ec={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=Cn(),r=$t(a);r.payload=n,t!=null&&(r.callback=t),n=Wt(e,r,a),n!==null&&(dn(n,e,a),Ql(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=Cn(),r=$t(a);r.tag=1,r.payload=n,t!=null&&(r.callback=t),n=Wt(e,r,a),n!==null&&(dn(n,e,a),Ql(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Cn(),a=$t(t);a.tag=2,n!=null&&(a.callback=n),n=Wt(e,a,t),n!==null&&(dn(n,e,t),Ql(n,e,t))}};function um(e,n,t,a,r,l,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,l,o):n.prototype&&n.prototype.isPureReactComponent?!ro(t,a)||!ro(r,l):!0}function cm(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&Ec.enqueueReplaceState(n,n.state,null)}function Ga(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=ae({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function Vh(e){Xi(e)}function Ih(e){console.error(e)}function Uh(e){Xi(e)}function rs(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function dm(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Ac(e,n,t){return t=$t(t),t.tag=3,t.payload={element:null},t.callback=function(){rs(e,n)},t}function qh(e){return e=$t(e),e.tag=3,e}function Gh(e,n,t,a){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var l=a.value;e.payload=function(){return r(l)},e.callback=function(){dm(n,t,a)}}var o=t.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){dm(n,t,a),typeof r!="function"&&(ta===null?ta=new Set([this]):ta.add(this));var i=a.stack;this.componentDidCatch(a.value,{componentStack:i!==null?i:""})})}function F0(e,n,t,a,r){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&La(n,t,r,!0),t=Ue.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Ye===null?ps():t.alternate===null&&ge===0&&(ge=3),t.flags&=-257,t.flags|=65536,t.lanes=r,a===$i?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),Zu(e,a,r)),!1;case 22:return t.flags|=65536,a===$i?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),Zu(e,a,r)),!1}throw Error(T(435,t.tag))}return Zu(e,a,r),ps(),!1}if(I)return n=Ue.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=r,a!==vc&&(e=Error(T(422),{cause:a}),oo(Bn(e,t)))):(a!==vc&&(n=Error(T(423),{cause:a}),oo(Bn(n,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=Bn(a,t),r=Ac(e.stateNode,a,r),ju(e,r),ge!==4&&(ge=2)),!1;var l=Error(T(520),{cause:a});if(l=Bn(l,t),Wl===null?Wl=[l]:Wl.push(l),ge!==4&&(ge=2),n===null)return!0;a=Bn(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=Ac(t.stateNode,a,e),ju(t,e),!1;case 1:if(n=t.type,l=t.stateNode,(t.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(ta===null||!ta.has(l))))return t.flags|=65536,r&=-r,t.lanes|=r,r=qh(r),Gh(r,e,t,a),ju(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var qd=Error(T(461)),Te=!1;function Se(e,n,t,a){n.child=e===null?ah(n,null,t,a):Ua(n,e.child,t,a)}function pm(e,n,t,a,r){t=t.render;var l=n.ref;if("ref"in a){var o={};for(var i in a)i!=="ref"&&(o[i]=a[i])}else o=a;return Va(n),a=zd(e,n,t,o,l,r),i=Md(),e!==null&&!Te?(Od(e,n,r),St(e,n,r)):(I&&i&&Ss(n),n.flags|=1,Se(e,n,a,r),n.child)}function fm(e,n,t,a,r){if(e===null){var l=t.type;return typeof l=="function"&&!Td(l)&&l.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=l,Yh(e,n,l,a,r)):(e=Ri(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(l=e.child,!Yd(e,r)){var o=l.memoizedProps;if(t=t.compare,t=t!==null?t:ro,t(o,a)&&e.ref===n.ref)return St(e,n,r)}return n.flags|=1,e=bt(l,a),e.ref=n.ref,e.return=n,n.child=e}function Yh(e,n,t,a,r){if(e!==null){var l=e.memoizedProps;if(ro(l,a)&&e.ref===n.ref)if(Te=!1,n.pendingProps=a=l,Yd(e,r))(e.flags&131072)!==0&&(Te=!0);else return n.lanes=e.lanes,St(e,n,r)}return Dc(e,n,t,a,r)}function Zh(e,n,t,a){var r=a.children,l=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((n.flags&128)!==0){if(l=l!==null?l.baseLanes|t:t,e!==null){for(a=n.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~l}else a=0,n.child=null;return mm(e,n,l,t,a)}if((t&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ai(n,l!==null?l.cachePool:null),l!==null?tm(n,l):Nc(),oh(n);else return a=n.lanes=536870912,mm(e,n,l!==null?l.baseLanes|t:t,t,a)}else l!==null?(Ai(n,l.cachePool),tm(n,l),na(),n.memoizedState=null):(e!==null&&Ai(n,null),Nc(),na());return Se(e,n,r,t),n.child}function Jl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function mm(e,n,t,a,r){var l=Cd();return l=l===null?null:{parent:we._currentValue,pool:l},n.memoizedState={baseLanes:t,cachePool:l},e!==null&&Ai(n,null),Nc(),oh(n),e!==null&&La(e,n,a,!0),n.childLanes=r,null}function Mi(e,n){return n=Ds({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function gm(e,n,t){return Ua(n,e.child,null,t),e=Mi(n,n.pendingProps),e.flags|=2,yn(n),n.memoizedState=null,e}function K0(e,n,t){var a=n.pendingProps,r=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(I){if(a.mode==="hidden")return e=Mi(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Jl(null,e);if(Sc(n),(e=oe)?(e=Zv(e,_n),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:oa!==null?{id:lt,overflow:ot}:null,retryLane:536870912,hydrationErrors:null},t=Jg(e),t.return=n,n.child=t,Oe=n,oe=null)):e=null,e===null)throw ia(n);return n.lanes=536870912,null}return Mi(n,a)}var l=e.memoizedState;if(l!==null){var o=l.dehydrated;if(Sc(n),r)if(n.flags&256)n.flags&=-257,n=gm(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(T(558));else if(Te||La(e,n,t,!1),r=(t&e.childLanes)!==0,Te||r){if(sa.current===null){if(a=te,a!==null&&(o=wg(a,t),o!==0&&o!==l.retryLane))throw l.retryLane=o,Fa(e,o),dn(a,e,o),qd;ps()}n=gm(e,n,t)}else e=l.treeContext,oe=jn(o.nextSibling),Oe=n,I=!0,Pt=null,_n=!1,e!==null&&$g(n,e),n=Mi(n,a),n.flags|=134221824;return n}return e=bt(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function br(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(T(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function Dc(e,n,t,a,r){return Va(n),t=zd(e,n,t,a,void 0,r),a=Md(),e!==null&&!Te?(Od(e,n,r),St(e,n,r)):(I&&a&&Ss(n),n.flags|=1,Se(e,n,t,r),n.child)}function hm(e,n,t,a,r,l){return Va(n),n.updateQueue=null,t=sh(n,a,t,r),ih(e),a=Md(),e!==null&&!Te?(Od(e,n,l),St(e,n,l)):(I&&a&&Ss(n),n.flags|=1,Se(e,n,t,l),n.child)}function vm(e,n,t,a,r){if(Va(n),n.stateNode===null){var l=Ar,o=t.contextType;typeof o=="object"&&o!==null&&(l=He(o)),l=new t(a,l),n.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=Ec,n.stateNode=l,l._reactInternals=n,l=n.stateNode,l.props=a,l.state=n.memoizedState,l.refs={},Rd(n),o=t.contextType,l.context=typeof o=="object"&&o!==null?He(o):Ar,l.state=n.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Lu(n,t,o,a),l.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(o=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),o!==l.state&&Ec.enqueueReplaceState(l,l.state,null),Fl(n,a,l,r),Xl(),l.state=n.memoizedState),typeof l.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){l=n.stateNode;var i=n.memoizedProps,s=Ga(t,i);l.props=s;var u=l.context,d=t.contextType;o=Ar,typeof d=="object"&&d!==null&&(o=He(d));var v=t.getDerivedStateFromProps;d=typeof v=="function"||typeof l.getSnapshotBeforeUpdate=="function",i=n.pendingProps!==i,d||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(i||u!==o)&&cm(n,l,a,o),qt=!1;var p=n.memoizedState;l.state=p,Fl(n,a,l,r),Xl(),u=n.memoizedState,i||p!==u||qt?(typeof v=="function"&&(Lu(n,t,v,a),u=n.memoizedState),(s=qt||um(n,t,s,a,p,u,o))?(d||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(n.flags|=4194308)):(typeof l.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=u),l.props=a,l.state=u,l.context=o,a=s):(typeof l.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{l=n.stateNode,wc(e,n),o=n.memoizedProps,d=Ga(t,o),l.props=d,v=n.pendingProps,p=l.context,u=t.contextType,s=Ar,typeof u=="object"&&u!==null&&(s=He(u)),i=t.getDerivedStateFromProps,(u=typeof i=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(o!==v||p!==s)&&cm(n,l,a,s),qt=!1,p=n.memoizedState,l.state=p,Fl(n,a,l,r),Xl();var h=n.memoizedState;o!==v||p!==h||qt||e!==null&&e.dependencies!==null&&Pi(e.dependencies)?(typeof i=="function"&&(Lu(n,t,i,a),h=n.memoizedState),(d=qt||um(n,t,d,a,p,h,s)||e!==null&&e.dependencies!==null&&Pi(e.dependencies))?(u||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(a,h,s),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(a,h,s)),typeof l.componentDidUpdate=="function"&&(n.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof l.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=h),l.props=a,l.state=h,l.context=s,a=d):(typeof l.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),a=!1)}return l=a,br(e,n),a=(n.flags&128)!==0,l||a?(l=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:l.render(),n.flags|=1,e!==null&&a?(n.child=Ua(n,e.child,null,r),n.child=Ua(n,null,t,r)):Se(e,n,t,r),n.memoizedState=l.state,e=n.child):e=St(e,n,r),e}function bm(e,n,t,a){return Ha(),n.flags|=256,Se(e,n,t,a),n.child}var zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Mc(e){return{baseLanes:e,cachePool:eh()}}function Oc(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=wn),e}function Qh(e,n,t){var a=n.pendingProps,r=!1,l=(n.flags&128)!==0,o;if((o=l)||(o=e!==null&&e.memoizedState===null?!1:(Ve.current&2)!==0),o&&(r=!0,n.flags&=-129),o=(n.flags&32)!==0,n.flags&=-33,e===null){if(I){if(r?ea(n):na(),(e=oe)?(e=Zv(e,_n),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:oa!==null?{id:lt,overflow:ot}:null,retryLane:536870912,hydrationErrors:null},t=Jg(e),t.return=n,n.child=t,Oe=n,oe=null)):e=null,e===null)throw ia(n);return tp(e)?n.lanes=32:n.lanes=536870912,null}return l=a.children,a=a.fallback,r?(na(),r=n.mode,l=Ds({mode:"hidden",children:l},r),a=Oa(a,r,t,null),l.return=n,a.return=n,l.sibling=a,n.child=l,a=n.child,a.memoizedState=Mc(t),a.childLanes=Oc(e,o,t),n.memoizedState=zc,Jl(null,a)):(ea(n),Gd(n,l))}var i=e.memoizedState;if(i!==null){var s=i.dehydrated;if(s!==null)return J0(e,n,l,o,a,s,i,t)}return r?(na(),r=a.fallback,l=n.mode,i=e.child,s=i.sibling,a=bt(i,{mode:"hidden",children:a.children}),a.subtreeFlags=i.subtreeFlags&1206910976,s!==null?r=bt(s,r):(r=Oa(r,l,t,null),r.flags|=2),r.return=n,a.return=n,a.sibling=r,n.child=a,Jl(null,a),a=n.child,r=e.child.memoizedState,r===null?r=Mc(t):(l=r.cachePool,l!==null?(i=we._currentValue,l=l.parent!==i?{parent:i,pool:i}:l):l=eh(),r={baseLanes:r.baseLanes|t,cachePool:l}),a.memoizedState=r,a.childLanes=Oc(e,o,t),n.memoizedState=zc,Jl(e.child,a)):(ea(n),t=e.child,e=t.sibling,t=bt(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(o=n.deletions,o===null?(n.deletions=[e],n.flags|=16):o.push(e)),n.child=t,n.memoizedState=null,t)}function Gd(e,n){return n=Ds({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Ds(e,n){return e=cn(22,e,null,n),e.lanes=0,e}function fi(e,n,t){return Ua(n,e.child,null,t),e=Gd(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function J0(e,n,t,a,r,l,o,i){if(t)return n.flags&256?(ea(n),n.flags&=-257,fi(e,n,i)):n.memoizedState!==null?(na(),n.child=e.child,n.flags|=128,null):(na(),l=r.fallback,o=n.mode,r=Ds({mode:"visible",children:r.children},o),l=Oa(l,o,i,null),l.flags|=2,r.return=n,l.return=n,r.sibling=l,n.child=r,Ua(n,e.child,null,i),r=n.child,r.memoizedState=Mc(i),r.childLanes=Oc(e,a,i),n.memoizedState=zc,Jl(null,r));if(ea(n),tp(l)){if(a=l.nextSibling&&l.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(r=Error(T(419)),r.stack="",r.digest=a,oo({value:r,source:null,stack:null})),fi(e,n,i)}if(Te||La(e,n,i,!1),a=(i&e.childLanes)!==0,Te||a){if(sa.current!==null)return fi(e,n,i);if(a=te,a!==null&&(r=wg(a,i),r!==0&&r!==o.retryLane))throw o.retryLane=r,Fa(e,r),dn(a,e,r),qd;return rd(l)||ps(),fi(e,n,i)}return rd(l)?(n.flags|=192,n.child=e.child,null):(e=o.treeContext,oe=jn(l.nextSibling),Oe=n,I=!0,Pt=null,_n=!1,e!==null&&$g(n,e),n=Gd(n,r.children),n.flags|=134221824,n)}function ym(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),Ei(e.return,n,t)}function xm(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&es(t)===null&&(n=e),e=e.sibling}return n}function mi(e,n,t,a,r,l){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r,treeForkCount:l}:(o.isBackwards=n,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=t,o.tailMode=r,o.treeForkCount=l)}function Vu(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function Bc(e,n,t){var a=n.pendingProps,r=a.revealOrder,l=a.tail;a=a.children;var o=Ve.current;if(n.flags&128)return so(n,o),null;var i=(o&2)!==0;if(i?(o=o&1|2,n.flags|=128):o&=1,so(n,o),r==="backwards"&&e!==null?(Vu(e),Se(e,n,a,t),Vu(e)):Se(e,n,a,t),a=I?lo:0,!i&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ym(e,t,n);else if(e.tag===19)ym(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=xm(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null,Vu(n)),mi(n,!0,r,null,l,a);break;case"unstable_legacy-backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&es(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}mi(n,!0,t,null,l,a);break;case"together":mi(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=xm(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),mi(n,!1,r,t,l,a)}return n.child}function wm(e,n,t){var a=n.pendingProps;return Qt(n,n.type,a.value),Se(e,n,a.children,t),n.child}function St(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),ca|=n.lanes,(t&n.childLanes)===0)if(e!==null){if(La(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(T(153));if(n.child!==null){for(e=n.child,t=bt(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=bt(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Yd(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Pi(e)))}function P0(e,n,t){switch(n.tag){case 3:Gi(n,n.stateNode.containerInfo),Qt(n,we,e.memoizedState.cache),Ha();break;case 27:case 5:ic(n);break;case 4:Gi(n,n.stateNode.containerInfo);break;case 10:Qt(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Sc(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return ea(n),n.flags|=128,null;a=La(e,n,t,!1);var r=n.child.childLanes;return a||(t&r)!==0?Qh(e,n,t):(ea(n),e=St(e,n,t),e!==null?e.sibling:null)}ea(n);break;case 19:if(n.flags&128)return Bc(e,n,t);if(r=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(La(e,n,t,!1),a=(t&n.childLanes)!==0),r){if(a)return Bc(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),so(n,Ve.current),a)break;return null;case 22:return n.lanes=0,Zh(e,n,t,n.pendingProps);case 24:Qt(n,we,e.memoizedState.cache)}return St(e,n,t)}function Xh(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)Te=!0;else{if(!Yd(e,t)&&(n.flags&128)===0)return Te=!1,P0(e,n,t);Te=(e.flags&131072)!==0}else Te=!1,I&&(n.flags&1048576)!==0&&Pg(n,lo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=Ea(n.elementType),n.type=e,typeof e=="function")Td(e)?(a=Ga(e,a),n.tag=1,n=vm(null,n,e,a,t)):(n.tag=0,n=Dc(null,n,e,a,t));else{if(e!=null){var r=e.$$typeof;if(r===ud){n.tag=11,n=pm(null,n,e,a,t);break e}else if(r===cd){n.tag=14,n=fm(null,n,e,a,t);break e}else if(r===at){n.tag=10,n.type=e,n=wm(null,n,t);break e}}throw n=lc(e)||e,Error(T(306,n,""))}}return n;case 0:return Dc(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,r=Ga(a,n.pendingProps),vm(e,n,a,r,t);case 3:e:{if(Gi(n,n.stateNode.containerInfo),e===null)throw Error(T(387));a=n.pendingProps;var l=n.memoizedState;r=l.element,wc(e,n),Fl(n,a,null,t);var o=n.memoizedState;if(a=o.cache,Qt(n,we,a),a!==l.cache&&yc(n,[we],t,!0),Xl(),a=o.element,l.isDehydrated)if(l={element:a,isDehydrated:!1,cache:o.cache},n.updateQueue.baseState=l,n.memoizedState=l,n.flags&256){n=bm(e,n,a,t);break e}else if(a!==r){r=Bn(Error(T(424)),n),oo(r),n=bm(e,n,a,t);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,oe=jn(e.firstChild),Oe=n,I=!0,Pt=null,_n=!0,t=ah(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling;else{if(Ha(),a===r){n=St(e,n,t);break e}Se(e,n,a,t)}n=n.child}return n;case 26:return br(e,n),e===null?(t=Fm(n.type,null,n.pendingProps,null))?n.memoizedState=t:I||(n.stateNode=jv(n.type,n.pendingProps,Jt.current,n)):n.memoizedState=Fm(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return ic(n),e===null&&I&&(a=n.stateNode=Qv(n.type,n.pendingProps,Jt.current),Oe=n,_n=!0,r=oe,pa(n.type)?(ld=r,oe=jn(a.firstChild)):oe=r),Se(e,n,n.pendingProps.children,t),br(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&I&&((r=a=oe)&&(a=G1(a,n.type,n.pendingProps,_n),a!==null?(n.stateNode=a,Oe=n,oe=jn(a.firstChild),_n=!1,r=!0):r=!1),r||ia(n)),ic(n),r=n.type,l=n.pendingProps,o=e!==null?e.memoizedProps:null,a=l.children,nd(r,l)?a=null:o!==null&&nd(r,o)&&(n.flags|=32),n.memoizedState!==null&&(r=zd(e,n,I0,null,null,t),Wr._currentValue=r),br(e,n),Se(e,n,a,t),n.child;case 6:return e===null&&I&&((e=t=oe)&&(t=Y1(t,n.pendingProps,_n),t!==null?(n.stateNode=t,Oe=n,oe=null,e=!0):e=!1),e||ia(n)),null;case 13:return Qh(e,n,t);case 4:return Gi(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=Ua(n,null,a,t):Se(e,n,a,t),n.child;case 11:return pm(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,br(e,n),Se(e,n,a,t),n.child;case 8:return Se(e,n,n.pendingProps.children,t),n.child;case 12:return Se(e,n,n.pendingProps.children,t),n.child;case 10:return wm(e,n,t);case 9:return r=n.type._context,a=n.pendingProps.children,Va(n),r=He(r),a=a(r),n.flags|=1,Se(e,n,a,t),n.child;case 14:return fm(e,n,n.type,n.pendingProps,t);case 15:return Yh(e,n,n.type,n.pendingProps,t);case 19:return Bc(e,n,t);case 31:return K0(e,n,t);case 22:return Zh(e,n,t,n.pendingProps);case 24:return Va(n),a=He(we),e===null?(r=Cd(),r===null&&(r=te,l=Sd(),r.pooledCache=l,l.refCount++,l!==null&&(r.pooledCacheLanes|=t),r=l),n.memoizedState={parent:a,cache:r},Rd(n),Qt(n,we,r)):((e.lanes&t)!==0&&(wc(e,n),Fl(n,null,null,t),Xl()),r=e.memoizedState,l=n.memoizedState,r.parent!==a?(r={parent:a,cache:a},n.memoizedState=r,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=r),Qt(n,we,a)):(a=l.cache,Qt(n,we,a),a!==r.cache&&yc(n,[we],t,!0))),Se(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:I&&Ss(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:br(e,n),Se(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(T(156,n.tag))}function gt(e){e.flags|=4}function Iu(e,n,t,a,r){var l;if((l=(e.mode&32)!==0)&&(l=t===null?Pm(n,a):Pm(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),l){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(Tv())e.flags|=8192;else throw _a=$i,kd}else e.flags&=-16777217}function Tm(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Jv(n))if(Tv())e.flags|=8192;else throw _a=$i,kd}function gi(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?bg():536870912,e.lanes|=n,Xr|=n)}function Ol(e,n){if(!I)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function le(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function $0(e,n,t){var a=n.pendingProps;switch(Nd(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return le(n),null;case 1:return le(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),yt(we),Gr(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(hr(n)?gt(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_u())),le(n),null;case 26:var r=n.type,l=n.memoizedState;return e===null?(gt(n),l!==null?(le(n),Tm(n,l)):(le(n),Iu(n,r,null,a,t))):l?l!==e.memoizedState?(gt(n),le(n),Tm(n,l)):(le(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&gt(n),le(n),Iu(n,r,e,a,t)),null;case 27:if(Yi(n),t=Jt.current,r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&gt(n);else{if(!a){if(n.stateNode===null)throw Error(T(166));return le(n),n.subtreeFlags&=-33554433,null}e=it.current,hr(n)?Kf(n,e):(e=Qv(r,a,t),n.stateNode=e,gt(n))}return le(n),n.subtreeFlags&=-33554433,null;case 5:if(Yi(n),r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&gt(n);else{if(!a){if(n.stateNode===null)throw Error(T(166));return le(n),n.subtreeFlags&=-33554433,null}if(l=it.current,hr(n))Kf(n,l);else{var o=fo(Jt.current);switch(l){case 1:l=o.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:l=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":l=o.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":l=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":l=o.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof a.is=="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?l.multiple=!0:a.size&&(l.size=a.size);break;default:l=typeof a.is=="string"?o.createElement(r,{is:a.is}):o.createElement(r)}}l[je]=n,l[fn]=a;e:for(o=n.child;o!==null;){if(o.tag===5||o.tag===6)l.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break e;for(;o.sibling===null;){if(o.return===null||o.return===n)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}n.stateNode=l;e:switch(Ie(l,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&gt(n)}}return le(n),n.subtreeFlags&=-33554433,Iu(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&gt(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(T(166));if(e=Jt.current,hr(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,r=Oe,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[je]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||Bv(e.nodeValue,t)),e||ia(n,!0)}else e=fo(e).createTextNode(a),e[je]=n,n.stateNode=e}return le(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=hr(n),t!==null){if(e===null){if(!a)throw Error(T(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(557));e[je]=n}else Ha(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;le(n),e=!1}else t=_u(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(yn(n),n):(yn(n),null);if((n.flags&128)!==0)throw Error(T(558))}return le(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=hr(n),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(T(318));if(r=n.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(T(317));r[je]=n}else Ha(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;le(n),r=!1}else r=_u(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return n.flags&256?(yn(n),n):(yn(n),null)}return yn(n),(n.flags&128)!==0?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==r&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),gi(n,n.updateQueue),le(n),null);case 4:return Gr(),e===null&&Wd(n.stateNode.containerInfo),n.flags|=67108864,le(n),null;case 10:return yt(n.type),le(n),null;case 19:if(Ad(n),a=n.memoizedState,a===null)return le(n),null;if(r=(n.flags&128)!==0,l=a.rendering,l===null)if(r)Ol(a,!1);else{if(ge!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(l=es(e),l!==null){for(n.flags|=128,Ol(a,!1),e=l.updateQueue,n.updateQueue=e,gi(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)Kg(t,e),t=t.sibling;return so(n,Ve.current&1|2),I&&ht(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&Tn()>cs&&(n.flags|=128,r=!0,Ol(a,!1),n.lanes=4194304)}else{if(!r)if(e=es(l),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,gi(n,e),Ol(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!l.alternate&&!I)return le(n),null}else 2*Tn()-a.renderingStartTime>cs&&t!==536870912&&(n.flags|=128,r=!0,Ol(a,!1),n.lanes=4194304);a.isBackwards?(l.sibling=n.child,n.child=l):(e=a.last,e!==null?e.sibling=l:n.child=l,a.last=l)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Tn(),e.sibling=null,l=Ve.current,l=r?l&1|2:l&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||I?so(n,l):(t=l,ie(Ue,n),ie(Ve,t),Ye===null&&(Ye=n)),I&&ht(n,a.treeForkCount),e}return le(n),null;case 22:case 23:return yn(n),Ed(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?(t&536870912)!==0&&(n.flags&128)===0&&(le(n),n.subtreeFlags&6&&(n.flags|=8192)):le(n),t=n.updateQueue,t!==null&&gi(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&Le(Ba),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),yt(we),le(n),null;case 25:return null;case 30:return n.flags|=33554432,le(n),null}throw Error(T(156,n.tag))}function W0(e,n){switch(Nd(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return yt(we),Gr(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Yi(n),null;case 31:if(n.memoizedState!==null){if(yn(n),n.alternate===null)throw Error(T(340));Ha()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(yn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(T(340));Ha()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Ad(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Gr(),null;case 10:return yt(n.type),null;case 22:case 23:return yn(n),Ed(),e!==null&&Le(Ba),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return yt(we),null;case 25:return null;default:return null}}function Fh(e,n){switch(Nd(n),n.tag){case 3:yt(we),Gr();break;case 26:case 27:case 5:Yi(n);break;case 4:Gr();break;case 31:n.memoizedState!==null&&yn(n);break;case 13:yn(n);break;case 19:Ad(n);break;case 10:yt(n.type);break;case 22:case 23:yn(n),Ed(),e!==null&&Le(Ba);break;case 24:yt(we)}}function ko(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var r=a.next;t=r;do{if((t.tag&e)===e){a=void 0;var l=t.create,o=t.inst;a=l(),o.destroy=a}t=t.next}while(t!==r)}}catch(i){ee(n,n.return,i)}}function ua(e,n,t){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var l=r.next;a=l;do{if((a.tag&e)===e){var o=a.inst,i=o.destroy;if(i!==void 0){o.destroy=void 0,r=n;var s=t,u=i;try{u()}catch(d){ee(r,s,d)}}}a=a.next}while(a!==l)}}catch(d){ee(n,n.return,d)}}function Kh(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{lh(n,t)}catch(a){ee(e,e.return,a)}}}function Jh(e,n,t){t.props=Ga(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){ee(e,n,a)}}function nt(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,l=wt(e.memoizedProps,r);(r.ref===null||r.ref.name!==l)&&(r.ref=Iv(l)),a=r.ref;break;case 7:if(e.stateNode===null){var o=new Rn(e);pn(e.child,!1,U1,o,void 0,void 0),e.stateNode=o}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(i){ee(e,n,i)}}function _e(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(r){ee(e,n,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){ee(e,n,r)}else t.current=null}function ls(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)Yv(e.stateNode,n[t])}function Nm(e){for(var n=e.return;n!==null&&(Qd(n)&&Yv(e.stateNode,n.stateNode),!Zd(n));)n=n.return}function Pl(e){for(var n=e.return;n!==null&&(Qd(n)&&q1(e.stateNode,n.stateNode),!Zd(n));)n=n.return}function Zd(e){return e.tag===5||e.tag===3||e.tag===27}function Qd(e){return e&&e.tag===7&&e.stateNode!==null}function _c(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(r){ee(e,e.return,r)}}function Uu(e,n,t){try{var a=e.stateNode;N1(a,e.type,t,n),a[fn]=n}catch(r){ee(e,e.return,r)}}function Ph(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&pa(e.type)||e.tag===4}function qu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ph(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&pa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function jc(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(r),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=rt)),ls(e,a),Z=!0;else if(r!==4&&(r===27&&(ls(e,a),a=null,pa(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(jc(e,n,t,a),e=e.sibling;e!==null;)jc(e,n,t,a),e=e.sibling}function os(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?t.insertBefore(r,n):t.appendChild(r),ls(e,a),Z=!0;else if(r!==4&&(r===27&&(ls(e,a),a=null,pa(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(os(e,n,t,a),e=e.sibling;e!==null;)os(e,n,t,a),e=e.sibling}function $h(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,r=n.attributes;r.length;)n.removeAttributeNode(r[0]);Ie(n,a,t),n[je]=e,n[fn]=t}catch(l){ee(e,e.return,l)}}var is=!1,xn=null;function Sm(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(is=!0)}var tt=null;function Cm(){var e=tt;return tt=null,e}var un=0;function ll(e,n,t,a,r){return un=0,Wh(e.child,n,t,a,r)}function Wh(e,n,t,a,r){for(var l=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(a!==null){var i=td(o);a.push(i),i.view&&(l=!0)}else l||td(o).view&&(l=!0);is=!0,Hv(o,un===0?n:n+"_"+un,t),un++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||Wh(e.child,n,t,a,r)&&(l=!0));e=e.sibling}return l}function ut(e,n){for(;e!==null;)e.tag===5?Lv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||ut(e.child,n)),e=e.sibling}function Oi(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Oi(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(T(544));var t=n.name;n=Rt(n.default,n.share),n!=="none"&&(ll(e,t,n,null,!1)||ut(e.child,!1))}e=e.sibling}}function Hc(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,r=wt(a,t),l=Rt(a.default,t.paired?a.share:a.enter);l!=="none"?ll(e,r,l,null,!1)?(Oi(e),t.paired||n||Fr(e,a.onEnter)):ut(e.child,!1):Oi(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Hc(e,n),e=e.sibling;else Oi(e)}function Lc(e){if(xn!==null&&xn.size!==0){var n=xn;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var r=n.get(a);if(r!==void 0){var l=Rt(t.default,t.share);if(l!=="none"&&(ll(e,a,l,null,!1)?(l=e.stateNode,r.paired=l,l.paired=r,Fr(e,t.onShare)):ut(e.child,!1)),n.delete(a),n.size===0)break}}}Lc(e)}e=e.sibling}}}function Vc(e){if(e.tag===30){var n=e.memoizedProps,t=wt(n,e.stateNode),a=xn!==null?xn.get(t):void 0,r=Rt(n.default,a!==void 0?n.share:n.exit);r!=="none"&&(ll(e,t,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,xn.delete(t),Fr(e,n.onShare)):Fr(e,n.onExit):ut(e.child,!1)),xn!==null&&Lc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Vc(e),e=e.sibling;else xn!==null&&Lc(e)}function ev(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=wt(n,e.stateNode);n=Rt(n.default,n.update),e.flags&=-5,n!=="none"&&ll(e,t,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&ev(e);e=e.sibling}}function Ic(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,ut(e.child,!1))}Ic(e)}e=e.sibling}}function Bi(e){if(e.tag===30)e.stateNode.paired=null,ut(e.child,!1),Ic(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Bi(e),e=e.sibling;else Ic(e)}function nv(e){for(e=e.child;e!==null;)e.tag===30?ut(e.child,!1):(e.subtreeFlags&33554432)!==0&&nv(e),e=e.sibling}function Xd(e,n,t,a,r,l,o){for(var i=!1;n!==null;){if(n.tag===5){var s=n.stateNode;if(l!==null&&un<l.length){var u=l[un],d=td(s);(u.view||d.view)&&(i=!0);var v;if(v=(e.flags&4)===0)if(d.clip)v=!0;else{v=u.rect;var p=d.rect;v=v.y!==p.y||v.x!==p.x||v.height!==p.height||v.width!==p.width}v&&(e.flags|=4),d.abs?d=!u.abs:(u=u.rect,d=d.rect,d=u.height!==d.height||u.width!==d.width),d&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Hv(s,un===0?t:t+"_"+un,r),i&&(e.flags&4)!==0||(tt===null&&(tt=[]),tt.push(s,un===0?a:a+"_"+un,n.memoizedProps)),un++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&o?e.flags|=n.flags&32:Xd(e,n.child,t,a,r,l,o)&&(i=!0));n=n.sibling}return i}function tv(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,r=wt(t,a),l=Rt(t.default,t.update);if(n){a=a.clones;var o=a===null?null:a.map(A1)}else o=e.memoizedState,e.memoizedState=null;a=e;var i=e.child;un=0,r=Xd(a,i,r,r,l,o,!1),(e.flags&4)!==0&&r&&(n||Fr(e,t.onUpdate))}else(e.subtreeFlags&33554432)!==0&&tv(e,n);e=e.sibling}}var De=!1,K=!1,$n=!1,Gu=!1,km=typeof WeakSet=="function"?WeakSet:Set,ze=null,Wn=!1,Ul=!1,ss=!1,Uc=!1;function e1(e,n,t){if(e=e.containerInfo,Wc=el,e=Ug(e),yd(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var l=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{a.nodeType,o.nodeType}catch{a=null;break e}var i=0,s=-1,u=-1,d=0,v=0,p=e,h=null;n:for(;;){for(var x;p!==a||l!==0&&p.nodeType!==3||(s=i+l),p!==o||r!==0&&p.nodeType!==3||(u=i+r),p.nodeType===3&&(i+=p.nodeValue.length),(x=p.firstChild)!==null;)h=p,p=x;for(;;){if(p===e)break n;if(h===a&&++d===l&&(s=i),h===o&&++v===r&&(u=i),(x=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=x}a=s===-1||u===-1?null:{start:s,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(ed={focusedElem:e,selectionRange:a},el=!1,t=(t&335544064)===t,ze=n,n=t?9270:1024;ze!==null;){if(e=ze,t&&(a=e.deletions,a!==null))for(l=0;l<a.length;l++)t&&Vc(a[l]);if(e.alternate===null&&(e.flags&2)!==0)t&&Sm(e),hi(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Vc(a),hi(t);continue}else if(a!==null&&a.memoizedState!==null){t&&Sm(e),hi(t);continue}}a=e.child,(e.subtreeFlags&n)!==0&&a!==null?(a.return=e,ze=a):(t&&ev(e),hi(t))}}xn=null}function hi(e){for(;ze!==null;){var n=ze,t=e,a=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&a!==null){t=void 0,r=a.memoizedProps,a=a.memoizedState;var l=n.stateNode;try{var o=Ga(n.type,r);t=l.getSnapshotBeforeUpdate(o,a),l.__reactInternalSnapshotBeforeUpdate=t}catch(i){ee(n,n.return,i)}}break;case 3:if((r&1024)!==0){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)ad(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":ad(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=wt(a.memoizedProps,a.stateNode),r=n.memoizedProps,r=Rt(r.default,r.update),r!=="none"&&ll(a,t,r,a.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(T(163))}if(a=n.sibling,a!==null){a.return=n.return,ze=a;break}ze=n.return}}function av(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:et(e,t),a&4&&ko(5,t);break;case 1:if(et(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(o){ee(t,t.return,o)}else{var r=Ga(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(r,n,e.__reactInternalSnapshotBeforeUpdate)}catch(o){ee(t,t.return,o)}}a&64&&Kh(t),a&512&&nt(t,t.return);break;case 3:if(et(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{lh(e,n)}catch(o){ee(t,t.return,o)}}break;case 27:n===null&&a&4&&$h(t);case 26:case 5:et(e,t),n===null&&a&4&&_c(t),a&512&&nt(t,t.return);break;case 12:et(e,t);break;case 31:et(e,t),a&4&&iv(e,t);break;case 13:et(e,t),a&4&&sv(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=p1.bind(null,t),Z1(e,t))));break;case 22:if(a=t.memoizedState!==null||De,!a){var l=n!==null&&n.memoizedState!==null||K;n=De,r=K,De=a,(K=l)&&!r?(a=2,(t.subtreeFlags&8772)!==0&&(a|=1),qn(e,t,a)):et(e,t),De=n,K=r}break;case 30:et(e,t),a&512&&nt(t,t.return);break;case 7:a&512&&nt(t,t.return);default:et(e,t)}}function qc(e,n){for(e=e.child;e!==null;)rv(e,n),e=e.sibling}function rv(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,l=e.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null;r.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(s){ee(e,e.return,s)}Gc(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Z=!0}catch(s){ee(e,e.return,s)}break;case 18:try{var i=e.stateNode;n?qm(i,!0):qm(e.stateNode,!1)}catch(s){ee(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&qc(e,n);break;default:qc(e,n)}}function Gc(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:rv(t,a);break e;case 22:t.memoizedState===null&&Gc(t,a);break e;default:Gc(t,a)}}e=e.sibling}}function lv(e){var n=e.alternate;n!==null&&(e.alternate=null,lv(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&bs(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var de=null,on=!1;function Un(e,n,t){for(t=t.child;t!==null;)ov(e,n,t),t=t.sibling}function ov(e,n,t){if(Nn&&typeof Nn.onCommitFiberUnmount=="function")try{Nn.onCommitFiberUnmount(yo,t)}catch{}switch(t.tag){case 26:K||_e(t,n),Un(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!K&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:K||_e(t,n),Pl(t);var a=de,r=on;pa(t.type)&&(de=t.stateNode,on=!1),Un(e,n,t),Xv(t.stateNode,t.type,t.memoizedProps),de=a,on=r;break;case 5:K||_e(t,n),Pl(t);case 6:if(t.tag===6&&Pl(t),a=de,r=on,de=null,Un(e,n,t),de=a,on=r,de!==null)if(on)try{(de.nodeType===9?de.body:de.nodeName==="HTML"?de.ownerDocument.body:de).removeChild(t.stateNode),Z=!0}catch(l){ee(t,n,l)}else try{de.removeChild(t.stateNode),Z=!0}catch(l){ee(t,n,l)}break;case 18:de!==null&&(on?(e=de,Um(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),nl(e)):Um(de,t.stateNode));break;case 4:a=de,r=on,de=t.stateNode.containerInfo,on=!0,Un(e,n,t),de=a,on=r;break;case 0:case 11:case 14:case 15:ua(2,t,n),K||ua(4,t,n),Un(e,n,t);break;case 1:K||(_e(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&Jh(t,n,a)),Un(e,n,t);break;case 21:Un(e,n,t);break;case 22:K=(a=K)||t.memoizedState!==null,Un(e,n,t),K=a;break;case 30:_e(t,n),Un(e,n,t);break;case 7:K||_e(t,n),Un(e,n,t);break;default:Un(e,n,t)}}function iv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{nl(e)}catch(t){ee(n,n.return,t)}}}function sv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{nl(e)}catch(t){ee(n,n.return,t)}}function n1(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new km),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new km),n;default:throw Error(T(435,e.tag))}}function vi(e,n){var t=n1(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var r=f1.bind(null,e,a);a.then(r,r)}})}function Pe(e,n,t){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r],o=e,i=n,s=i;e:for(;s!==null;){switch(s.tag){case 27:if(pa(s.type)){de=s.stateNode,on=!1;break e}break;case 5:de=s.stateNode,on=!1;break e;case 3:case 4:de=s.stateNode.containerInfo,on=!0;break e}s=s.return}if(de===null)throw Error(T(160));ov(o,i,l),de=null,on=!1,o=l.alternate,o!==null&&(o.return=null),l.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)uv(n,e,t),n=n.sibling}var Gn=null;function uv(e,n,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var l=0;l<a.length;l++){var o=a[l];o.ref.impl=o.nextImpl}Pe(n,e,t),$e(e),r&4&&(ua(3,e,e.return),ko(3,e),ua(5,e,e.return));break;case 1:Pe(n,e,t),$e(e),r&512&&(K||a===null||_e(a,a.return)),r&64&&De&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(l=Gn,Pe(n,e,t),$e(e),r&512&&(K||a===null||_e(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(De)e.stateNode=jv(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,r=l.ownerDocument||l;n:switch(n){case"title":a=r.getElementsByTagName("title")[0],(!a||a[To]||a[je]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(n),r.head.insertBefore(a,r.querySelector("head > title"))),Ie(a,n,t),a[je]=e,Me(a),n=a;break e;case"link":if(l=Jm("link","href",r).get(n+(t.href||""))){for(o=0;o<l.length;o++)if(a=l[o],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){l.splice(o,1);break n}}a=r.createElement(n),Ie(a,n,t),r.head.appendChild(a);break;case"meta":if(l=Jm("meta","content",r).get(n+(t.content||""))){for(o=0;o<l.length;o++)if(a=l[o],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){l.splice(o,1);break n}}a=r.createElement(n),Ie(a,n,t),r.head.appendChild(a);break;default:throw Error(T(468,n))}a[je]=e,Me(a),n=a}e.stateNode=n}else De||od(l,e.type,e.stateNode);else e.stateNode=Km(l,t,e.memoizedProps);else r!==t?(r===null?(n=a.stateNode,n===null||K||n.parentNode.removeChild(n)):r.count--,t===null?De||od(l,e.type,e.stateNode):Km(l,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Uu(e,e.memoizedProps,a.memoizedProps);break;case 27:Pe(n,e,t),$e(e),r&512&&(K||a===null||_e(a,a.return)),a!==null&&r&4&&Uu(e,e.memoizedProps,a.memoizedProps);break;case 5:if(l=$n,$n=!1,Pe(n,e,t),$n=l,$e(e),r&512&&(K||a===null||_e(a,a.return)),e.flags&32){n=e.stateNode;try{Zr(n,""),Z=!0}catch(d){ee(e,e.return,d)}}r&4&&e.stateNode!=null&&(n=e.memoizedProps,Uu(e,n,a!==null?a.memoizedProps:n)),r&1024&&(Gu=!0);break;case 6:if(Pe(n,e,t),$e(e),r&4){if(e.stateNode===null)throw Error(T(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,Z=!0}catch(d){ee(e,e.return,d)}}break;case 3:if(Z=!1,Li=null,l=Gn,Gn=mo(n.containerInfo),Pe(n,e,t),Gn=l,$e(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{nl(n.containerInfo)}catch(d){ee(e,e.return,d)}Gu&&(Gu=!1,cv(e)),Z=!1;break;case 4:r=$n,$n=De,a=Mf(),l=Gn,Gn=mo(e.stateNode.containerInfo),Pe(n,e,t),$e(e),Gn=l,Z&&Ul&&(ss=!0),Z=a,$n=r;break;case 12:Pe(n,e,t),$e(e);break;case 31:Pe(n,e,t),$e(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,vi(e,n)));break;case 13:Pe(n,e,t),$e(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(zs=Tn()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,vi(e,n)));break;case 22:l=e.memoizedState!==null,o=a!==null&&a.memoizedState!==null;var i=De,s=K,u=$n;De=i||l,$n=u||l,K=s||o,Pe(n,e,t),K=s,$n=u,De=i,$e(e),r&8192&&(n=e.stateNode,n._visibility=l?n._visibility&-2:n._visibility|1,!l||a===null||o||De||K||(n=o||K,t=De,a=K,De=l||De,K=n,It(e,2),De=t,K=a),!l&&$n||qc(e,l)),r&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,vi(e,t))));break;case 19:Pe(n,e,t),$e(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,vi(e,n)));break;case 30:r&512&&(K||a===null||_e(a,a.return)),r=Mf(),l=Ul,o=(t&335544064)===t,i=e.memoizedProps,Ul=o&&Rt(i.default,i.update)!=="none",Pe(n,e,t),$e(e),o&&a!==null&&Z&&(e.flags|=4),Ul=l,Z=r;break;case 21:break;case 7:r&512&&(K||a===null||_e(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:Pe(n,e,t),$e(e)}}function $e(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(Ph(a)){t=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(Qd(r)){var l=r.stateNode;a===null?a=[l]:a.push(l)}if(Zd(r))break;r=r.return}var o=a;if(t==null)throw Error(T(160));switch(t.tag){case 27:var i=t.stateNode,s=qu(e);os(e,s,i,o);break;case 5:var u=t.stateNode;t.flags&32&&(Zr(u,""),t.flags&=-33);var d=qu(e);os(e,d,u,o);break;case 3:case 4:var v=t.stateNode.containerInfo,p=qu(e);jc(e,p,v,o);break;default:throw Error(T(161))}}catch(h){ee(e,e.return,h)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function cv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;cv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,el=!0,n.reset(),el=!1),e=e.sibling}}function vr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)dv(n,e),n=n.sibling;else tv(n,!1)}function dv(e,n){var t=e.alternate;if(t===null)Hc(e,!1);else switch(e.tag){case 3:if(Uc=Wn=!1,Cm(),vr(n,e),!Wn&&!ss){if(e=tt,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var r=e[a+1];Lv(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Uc=!0}tt=null;break;case 5:vr(n,e);break;case 4:a=Wn,Wn=!1,vr(n,e),Wn&&(ss=!0),Wn=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?Hc(e,!1):vr(n,e));break;case 30:a=Wn,r=Cm(),Wn=!1,vr(n,e),Wn&&(e.flags|=4);var l=e.memoizedProps,o=e.stateNode;n=wt(l,o),o=wt(t.memoizedProps,o);var i=Rt(l.default,l.update);i==="none"?n=!1:(l=t.memoizedState,t.memoizedState=null,t=e.child,un=0,n=Xd(e,t,n,o,i,l,!0),un!==(l===null?0:l.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Fr(e,e.memoizedProps.onUpdate),tt=r):r!==null&&(r.push.apply(r,tt),tt=r),Wn=(e.flags&32)!==0?!0:a;break;default:vr(n,e)}}function et(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)av(e,n.alternate,n),n=n.sibling}function It(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:ua(4,t,t.return),It(t,a);break;case 1:_e(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&Jh(t,t.return,r),It(t,a);break;case 27:(a&2)!==0&&Xv(t.stateNode,t.type,t.memoizedProps);case 5:_e(t,t.return),t.tag!==5&&t.tag!==27||Pl(t),It(t,a);break;case 6:Pl(t);break;case 26:_e(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||K||r.parentNode.removeChild(r),It(t,a);break;case 22:t.memoizedState===null&&It(t,a);break;case 30:_e(t,t.return),It(t,a);break;case 7:_e(t,t.return);default:It(t,a)}e=e.sibling}}function qn(e,n,t){for(t=(n.subtreeFlags&8772)!==0?t:t&-2,n=n.child;n!==null;){var a=n.alternate,r=e,l=n,o=l.flags,i=(t&1)!==0;switch(l.tag){case 0:case 11:case 15:qn(r,l,t),ko(4,l);break;case 1:if(qn(r,l,t),a=l,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(d){ee(a,a.return,d)}if(a=l,r=a.updateQueue,r!==null){var s=a.stateNode;try{var u=r.shared.hiddenCallbacks;if(u!==null)for(r.shared.hiddenCallbacks=null,r=0;r<u.length;r++)rh(u[r],s)}catch(d){ee(a,a.return,d)}}i&&o&64&&Kh(l),nt(l,l.return);break;case 27:(t&2)!==0&&$h(l);case 5:l.tag!==5&&l.tag!==27||Nm(l),qn(r,l,t),i&&a===null&&o&4&&_c(l),nt(l,l.return);break;case 6:Nm(l);break;case 26:s=l.stateNode,l.memoizedState!==null||s===null||De||od(mo(s.ownerDocument),l.type,s),qn(r,l,t),i&&a===null&&o&4&&_c(l),nt(l,l.return);break;case 12:qn(r,l,t);break;case 31:qn(r,l,t),i&&o&4&&iv(r,l);break;case 13:qn(r,l,t),i&&o&4&&sv(r,l);break;case 22:l.memoizedState===null&&qn(r,l,t),nt(l,l.return);break;case 30:qn(r,l,t),nt(l,l.return);break;case 7:nt(l,l.return);default:qn(r,l,t)}n=n.sibling}}function Fd(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&So(t))}function Kd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&So(e))}function An(e,n,t,a){var r=(t&335544064)===t;if(n.subtreeFlags&(r?10262:10256))for(n=n.child;n!==null;)pv(e,n,t,a),n=n.sibling;else r&&nv(n)}function pv(e,n,t,a){var r=(t&335544064)===t;r&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Bi(n);var l=n.flags;switch(n.tag){case 0:case 11:case 15:An(e,n,t,a),l&2048&&ko(9,n);break;case 1:An(e,n,t,a);break;case 3:An(e,n,t,a),r&&Uc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),l&2048&&(l=null,n.alternate!==null&&(l=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==l&&(n.refCount++,l!=null&&So(l)));break;case 12:if(l&2048){An(e,n,t,a),l=n.stateNode;try{var o=n.memoizedProps,i=o.id,s=o.onPostCommit;typeof s=="function"&&s(i,n.alternate===null?"mount":"update",l.passiveEffectDuration,-0)}catch(u){ee(n,n.return,u)}}else An(e,n,t,a);break;case 31:An(e,n,t,a);break;case 13:An(e,n,t,a);break;case 23:break;case 22:o=n.stateNode,i=n.alternate,n.memoizedState!==null?(r&&i!==null&&i.memoizedState===null&&Bi(i),o._visibility&2?An(e,n,t,a):$l(e,n)):(r&&i!==null&&i.memoizedState!==null&&Bi(n),o._visibility&2?An(e,n,t,a):(o._visibility|=2,yr(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),l&2048&&Fd(i,n);break;case 24:An(e,n,t,a),l&2048&&Kd(n.alternate,n);break;case 30:r&&(l=n.alternate,l!==null&&(ut(l.child,!0),ut(n.child,!0))),An(e,n,t,a);break;default:An(e,n,t,a)}}function yr(e,n,t,a,r){for(r=r&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var l=e,o=n,i=t,s=a,u=o.flags;switch(o.tag){case 0:case 11:case 15:yr(l,o,i,s,r),ko(8,o);break;case 23:break;case 22:var d=o.stateNode;o.memoizedState!==null?d._visibility&2?yr(l,o,i,s,r):$l(l,o):(d._visibility|=2,yr(l,o,i,s,r)),r&&u&2048&&Fd(o.alternate,o);break;case 24:yr(l,o,i,s,r),r&&u&2048&&Kd(o.alternate,o);break;default:yr(l,o,i,s,r)}n=n.sibling}}function $l(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,r=a.flags;switch(a.tag){case 22:$l(t,a),r&2048&&Fd(a.alternate,a);break;case 24:$l(t,a),r&2048&&Kd(a.alternate,a);break;default:$l(t,a)}n=n.sibling}}var Aa=8192;function ka(e,n,t){if(e.subtreeFlags&Aa)for(e=e.child;e!==null;)fv(e,n,t),e=e.sibling}function fv(e,n,t){switch(e.tag){case 26:ka(e,n,t),e.flags&Aa&&(e.memoizedState!==null?lw(t,Gn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&$m(t,e)));break;case 5:ka(e,n,t),e.flags&Aa&&(e=e.stateNode,(n&335544128)===n&&$m(t,e));break;case 3:case 4:var a=Gn;Gn=mo(e.stateNode.containerInfo),ka(e,n,t),Gn=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Aa,Aa=16777216,ka(e,n,t),Aa=a):ka(e,n,t));break;case 30:if((e.flags&Aa)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,xn===null&&(xn=new Map),xn.set(a,r)}ka(e,n,t);break;default:ka(e,n,t)}}function mv(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Bl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];ze=a,hv(a,e)}mv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)gv(e),e=e.sibling}function gv(e){switch(e.tag){case 0:case 11:case 15:Bl(e),e.flags&2048&&ua(9,e,e.return);break;case 3:Bl(e);break;case 12:Bl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,_i(e)):Bl(e);break;default:Bl(e)}}function _i(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];ze=a,hv(a,e)}mv(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ua(8,n,n.return),_i(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,_i(n));break;default:_i(n)}e=e.sibling}}function hv(e,n){for(;ze!==null;){var t=ze;switch(t.tag){case 0:case 11:case 15:ua(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:So(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,ze=a;else e:for(t=e;ze!==null;){a=ze;var r=a.sibling,l=a.return;if(lv(a),a===t){ze=null;break e}if(r!==null){r.return=l,ze=r;break e}ze=l}}}var t1={getCacheForType:function(e){var n=He(we),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return He(we).controller.signal}},a1=typeof WeakMap=="function"?WeakMap:Map,Q=0,te=null,q=null,Y=0,$=0,vn=null,Xt=!1,ol=!1,Jd=!1,Ct=0,ge=0,ca=0,ja=0,us=0,wn=0,Xr=0,Wl=null,sn=null,Yc=!1,zs=0,vv=0,cs=1/0,ds=null,ta=null,fe=0,Zn=null,Ya=null,st=0,Zc=0,Qc=null,bv=null,Ir=null,Ur=null,qr=null,eo=0,ji=null;function Cn(){return(Q&2)!==0&&Y!==0?Y&-Y:O.T!==null?$d():Tg()}function yv(){if(wn===0)if((Y&536870912)===0||I){var e=ri;ri<<=1,(ri&3932160)===0&&(ri=262144),wn=e}else wn=536870912;return e=Ue.current,e!==null&&(e.flags|=32),wn}function Fr(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=Iv(wt(e.memoizedProps,t))),Ur===null&&(Ur=[]),Ur.push(n.bind(null,a))}}function dn(e,n,t){(e===te&&($===2||$===9)||e.cancelPendingCommit!==null)&&(Kr(e,0),Ft(e,Y,wn,!1)),wo(e,t),((Q&2)===0||e!==te)&&(e===te&&((Q&2)===0&&(ja|=t),ge===4&&Ft(e,Y,wn,!1)),dt(e))}function xv(e,n,t){if((Q&6)!==0)throw Error(T(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||xo(e,n),r=a?o1(e,n):Yu(e,n,!0),l=a;do{if(r===0){ol&&!a&&Ft(e,n,0,!1);break}else{if(t=e.current.alternate,l&&!r1(t)){r=Yu(e,n,!1),l=!1;continue}if(r===2){if(l=n,e.errorRecoveryDisabledLanes&l)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){n=o;e:{var i=e;r=Wl;var s=i.current.memoizedState.isDehydrated;if(s&&(Kr(i,o).flags|=256),o=Yu(i,o,!1),o!==2&&o!==6){if(Jd&&!s){i.errorRecoveryDisabledLanes|=l,ja|=l,r=4;break e}l=sn,sn=r,l!==null&&(sn===null?sn=l:sn.push.apply(sn,l))}r=o}if(l=!1,r!==2)continue}}if(r===1){Kr(e,0),Ft(e,n,0,!0);break}e:{switch(a=e,l=r,l){case 0:case 1:throw Error(T(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ft(a,n,wn,!Xt);break e;case 2:sn=null;break;case 3:case 5:break;default:throw Error(T(329))}if((n&62914560)===n&&(r=zs+300-Tn(),10<r)){if(Ft(a,n,wn,!Xt),vs(a,0,!0)!==0)break e;st=n,a.timeoutHandle=ep(Rm.bind(null,a,t,sn,ds,Yc,n,wn,ja,Xr,Xt,l,"Throttled",-0,0),r);break e}Rm(a,t,sn,ds,Yc,n,wn,ja,Xr,Xt,l,null,-0,0)}}break}while(!0);dt(e)}function Rm(e,n,t,a,r,l,o,i,s,u,d,v,p,h){e.timeoutHandle=-1;var x=n.subtreeFlags,w=(l&335544064)===l;if(v=null,(w||x&8192||(x&16785408)===16785408)&&(v={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:rt},xn=null,fv(n,l,v),w&&(x=v,w=e.containerInfo,w=(w.nodeType===9?w:w.ownerDocument).__reactViewTransition,w!=null&&(x.count++,x.waitingForViewTransition=!0,x=go.bind(x),w.finished.then(x,x))),x=(l&62914560)===l?zs-Tn():(l&4194048)===l?vv-Tn():0,x=ow(v,x),x!==null)){st=l,e.cancelPendingCommit=x(Am.bind(null,e,n,l,t,a,r,o,i,s,u,d,v,null,p,h)),Ft(e,l,o,!u);return}Am(e,n,l,t,a,r,o,i,s,u,d,v)}function r1(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var r=t[a],l=r.getSnapshot;r=r.value;try{if(!kn(l(),r))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ft(e,n,t,a){n=vg(e,n),n&=~us,n&=~ja,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var r=n;0<r;){var l=31-Sn(r),o=1<<l;a[l]=-1,r&=~o}t!==0&&yg(e,t,n)}function Ms(){return(Q&6)===0?(Ro(0,!1),!1):!0}function Pd(){if(q!==null){if($===0)var e=q.return;else e=q,vt=Ka=null,Bd(e),Hr=null,io=0,e=q;for(;e!==null;)Fh(e.alternate,e),e=e.return;q=null}}function Kr(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,k1(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),st=0,Pd(),te=e,q=t=bt(e.current,null),Y=n,$=0,vn=null,Xt=!1,ol=xo(e,n),Jd=!1,Xr=wn=us=ja=ca=ge=0,sn=Wl=null,Yc=!1,Ct=vg(e,n),Ts(),t}function wv(e,n){L=null,O.H=as,n===rl||n===Cs?(n=em(),$=3):n===kd?(n=em(),$=4):$=n===qd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,vn=n,q===null&&(ge=1,rs(e,Bn(n,e.current)))}function Tv(){var e=Ue.current;return e===null?!0:(Y&4194048)===Y?Ye===null:(Y&62914560)===Y||(Y&536870912)!==0?e===Ye:!1}function Nv(){var e=O.H;return O.H=as,e===null?as:e}function Sv(){var e=O.A;return O.A=t1,e}function ps(){ge=4,Xt||(Y&4194048)!==Y&&Ue.current!==null||(ol=!0),(ca&134217727)===0&&(ja&134217727)===0||te===null||Ft(te,Y,wn,!1)}function Yu(e,n,t){var a=Q;Q|=2;var r=Nv(),l=Sv();(te!==e||Y!==n)&&(ds=null,Kr(e,n)),n=!1;var o=ge;e:do try{if($!==0&&q!==null){var i=q,s=vn;switch($){case 8:Pd(),o=6;break e;case 3:case 2:case 9:case 6:Ue.current===null&&(n=!0);var u=$;if($=0,vn=null,Mr(e,i,s,u),t&&ol){o=0;break e}break;default:u=$,$=0,vn=null,Mr(e,i,s,u)}}l1(),o=ge;break}catch(d){wv(e,d)}while(!0);return n&&e.shellSuspendCounter++,vt=Ka=null,Q=a,O.H=r,O.A=l,q===null&&(te=null,Y=0,Ts()),o}function l1(){for(;q!==null;)Cv(q)}function o1(e,n){var t=Q;Q|=2;var a=Nv(),r=Sv();te!==e||Y!==n?(ds=null,cs=Tn()+500,Kr(e,n)):ol=xo(e,n);e:do try{if($!==0&&q!==null){n=q;var l=vn;n:switch($){case 1:$=0,vn=null,Mr(e,n,l,1);break;case 2:case 9:if(Wf(l)){$=0,vn=null,Em(n);break}n=function(){$!==2&&$!==9||te!==e||($=7),dt(e)},l.then(n,n);break e;case 3:$=7;break e;case 4:$=5;break e;case 7:Wf(l)?($=0,vn=null,Em(n)):($=0,vn=null,Mr(e,n,l,7));break;case 5:var o=null;switch(q.tag){case 26:o=q.memoizedState;case 5:case 27:var i=q;if(o?Jv(o):i.stateNode.complete){$=0,vn=null;var s=i.sibling;if(s!==null)q=s;else{var u=i.return;u!==null?(q=u,Os(u)):q=null}break n}}$=0,vn=null,Mr(e,n,l,5);break;case 6:$=0,vn=null,Mr(e,n,l,6);break;case 8:Pd(),ge=6;break e;default:throw Error(T(462))}}i1();break}catch(d){wv(e,d)}while(!0);return vt=Ka=null,O.H=a,O.A=r,Q=t,q!==null?0:(te=null,Y=0,Ts(),ge)}function i1(){for(;q!==null&&!Sx();)Cv(q)}function Cv(e){var n=Xh(e.alternate,e,Ct);e.memoizedProps=e.pendingProps,n===null?Os(e):q=n}function Em(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=hm(t,n,n.pendingProps,n.type,void 0,Y);break;case 11:n=hm(t,n,n.pendingProps,n.type.render,n.ref,Y);break;case 5:Bd(n);var a=n;a===Oe&&(I?(Ji(a),a.tag===5&&a.stateNode!=null&&(oe=a.stateNode)):(Ji(a),I=!0));default:Fh(t,n),n=q=Kg(n,Ct),n=Xh(t,n,Ct)}e.memoizedProps=e.pendingProps,n===null?Os(e):q=n}function Mr(e,n,t,a){vt=Ka=null,Bd(n),Hr=null,io=0;var r=n.return;try{if(F0(e,r,n,t,Y)){ge=1,rs(e,Bn(t,e.current)),q=null;return}}catch(l){if(r!==null)throw q=r,l;ge=1,rs(e,Bn(t,e.current)),q=null;return}n.flags&32768?(I||a===1?e=!0:ol||(Y&536870912)!==0?e=!1:(Xt=e=!0,(a===2||a===9||a===3||a===6)&&(a=Ue.current,a!==null&&a.tag===13&&(a.flags|=16384))),kv(n,e)):Os(n)}function Os(e){var n=e;do{if((n.flags&32768)!==0){kv(n,Xt);return}e=n.return;var t=$0(n.alternate,n,Ct);if(t!==null){q=t;return}if(n=n.sibling,n!==null){q=n;return}q=n=e}while(n!==null);ge===0&&(ge=5)}function kv(e,n){do{var t=W0(e.alternate,e);if(t!==null){t.flags&=32767,q=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){q=e;return}q=e=t}while(e!==null);ge=6,q=null}function Am(e,n,t,a,r,l,o,i,s,u,d,v){e.cancelPendingCommit=null;do Bs();while(fe!==0);if((Q&6)!==0)throw Error(T(327));if(n!==null){if(n===e.current)throw Error(T(177));e===te&&(q=te=null,Y=0),Ya=n,Zn=e,st=t,Qc=r,bv=a,s1(e,n,t,o,i,s,v)}}function s1(e,n,t,a,r,l,o){var i=n.lanes|n.childLanes;if(Zc=i,i|=xd,Bx(e,t,i,a,r,l),Ur=null,(t&335544064)===t?(qr=j0(e),a=10262):(qr=null,a=10256),(n.subtreeFlags&a)!==0||(n.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,m1(Zi,function(){return Jc(),null})):(e.callbackNode=null,e.callbackPriority=0),is=!1,a=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||a){a=O.T,O.T=null,r=X.p,X.p=2,l=Q,Q|=4;try{e1(e,n,t)}finally{Q=l,X.p=r,O.T=a}}fe=1,is?Ir=M1(o,e.containerInfo,qr,Xc,Fc,c1,Kc,Jc,u1,null,null):(Xc(),Fc(),Kc())}function u1(e){if(fe!==0){var n=Zn.onRecoverableError;n(e,{componentStack:null})}}function c1(){fe===3&&(fe=0,dv(Ya,Zn),fe=4)}function Xc(){if(fe===1){fe=0;var e=Zn,n=Ya,t=st,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=O.T,O.T=null;var r=X.p;X.p=2;var l=Q;Q|=4;try{Ul=ss=!1,uv(n,e,t),t=ed;var o=Ug(e.containerInfo),i=t.focusedElem,s=t.selectionRange;if(o!==i&&i&&i.ownerDocument&&Ig(i.ownerDocument.documentElement,i)){if(s!==null&&yd(i)){var u=s.start,d=s.end;if(d===void 0&&(d=u),"selectionStart"in i)i.selectionStart=u,i.selectionEnd=Math.min(d,i.value.length);else{var v=i.ownerDocument||document,p=v&&v.defaultView||window;if(p.getSelection){var h=p.getSelection(),x=i.textContent.length,w=Math.min(s.start,x),k=s.end===void 0?w:Math.min(s.end,x);!h.extend&&w>k&&(o=k,k=w,w=o);var g=Zf(i,w),m=Zf(i,k);if(g&&m&&(h.rangeCount!==1||h.anchorNode!==g.node||h.anchorOffset!==g.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var b=v.createRange();b.setStart(g.node,g.offset),h.removeAllRanges(),w>k?(h.addRange(b),h.extend(m.node,m.offset)):(b.setEnd(m.node,m.offset),h.addRange(b))}}}}for(v=[],h=i;h=h.parentNode;)h.nodeType===1&&v.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof i.focus=="function"&&i.focus(),i=0;i<v.length;i++){var y=v[i];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}el=!!Wc,ed=Wc=null}finally{Q=l,X.p=r,O.T=a}}e.current=n,fe=2}}function Fc(){if(fe===2){fe=0;var e=Zn,n=Ya,t=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||t){t=O.T,O.T=null;var a=X.p;X.p=2;var r=Q;Q|=4;try{av(e,n.alternate,n)}finally{Q=r,X.p=a,O.T=t}}fe=3}}function Kc(){if(fe===4||fe===3){fe=0;var e=Ir;Ir=null,Cx();var n=Zn,t=Ya,a=st,r=bv,l=(a&335544064)===a?10262:10256;if((t.subtreeFlags&l)!==0||(t.flags&l)!==0?fe=5:(fe=0,Ya=Zn=null,Rv(n,n.pendingLanes)),l=n.pendingLanes,l===0&&(ta=null),fd(a),t=t.stateNode,Nn&&typeof Nn.onCommitFiberRoot=="function")try{Nn.onCommitFiberRoot(yo,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=O.T,l=X.p,X.p=2,O.T=null;try{for(var o=n.onRecoverableError,i=0;i<r.length;i++){var s=r[i];o(s.value,{componentStack:s.stack})}}finally{O.T=t,X.p=l}}if(r=Ur,o=qr,qr=null,r!==null&&(Ur=null,o===null&&(o=[]),e!==null))for(s=0;s<r.length;s++)t=(0,r[s])(o),t!==void 0&&e.finished.finally(t);(st&3)!==0&&Bs(),dt(n),l=n.pendingLanes,(a&261930)!==0&&(l&42)!==0?n===ji?eo++:(eo=0,ji=n):(eo=0,ji=null),Ro(0,!1)}}function Rv(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,So(n)))}function Bs(){return Ir!==null&&(Ir.skipTransition(),Ir=null),Xc(),Fc(),Kc(),Jc()}function Jc(){if(fe!==5)return!1;var e=Zn,n=Zc;Zc=0;var t=fd(st),a=O.T,r=X.p;try{X.p=32>t?32:t,O.T=null,t=Qc,Qc=null;var l=Zn,o=st;if(fe=0,Ya=Zn=null,st=0,(Q&6)!==0)throw Error(T(331));var i=Q;if(Q|=4,gv(l.current),pv(l,l.current,o,t),Q=i,Ro(0,!1),Nn&&typeof Nn.onPostCommitFiberRoot=="function")try{Nn.onPostCommitFiberRoot(yo,l)}catch{}return!0}finally{X.p=r,O.T=a,Rv(e,n)}}function Dm(e,n,t){n=Bn(t,n),n=Ac(e.stateNode,n,2),e=Wt(e,n,2),e!==null&&(wo(e,2),dt(e))}function ee(e,n,t){if(e.tag===3)Dm(e,e,t);else for(;n!==null;){if(n.tag===3){Dm(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ta===null||!ta.has(a))){e=Bn(t,e),t=qh(2),a=Wt(n,t,2),a!==null&&(Gh(t,a,n,e),wo(a,2),dt(a));break}}n=n.return}}function Zu(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new a1;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(Jd=!0,r.add(t),e=d1.bind(null,e,n,t),n.then(e,e))}function d1(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,te===e&&(Y&t)===t&&((ge===4||ge===3&&(Y&62914560)===Y&&300>Tn()-zs)&&(Q&2)===0?Kr(e,0):us|=t,Xr===Y&&(Xr=0)),dt(e)}function Ev(e,n){n===0&&(n=bg()),e=Fa(e,n),e!==null&&(wo(e,n),dt(e))}function p1(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Ev(e,t)}function f1(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(T(314))}a!==null&&a.delete(n),Ev(e,t)}function m1(e,n){return dd(e,n)}var Jr=null,xr=null,Pc=!1,fs=!1,Qu=!1,Kt=0;function dt(e){e!==xr&&e.next===null&&(xr===null?Jr=xr=e:xr=xr.next=e),fs=!0,Pc||(Pc=!0,h1())}function Ro(e,n){if(!Qu&&fs){Qu=!0;do for(var t=!1,a=Jr;a!==null;){if(!n)if(e!==0){var r=a.pendingLanes;if(r===0)var l=0;else{var o=a.suspendedLanes,i=a.pingedLanes;l=(1<<31-Sn(42|e)+1)-1,l&=r&~(o&~i),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(t=!0,zm(a,l))}else l=Y,l=vs(a,a===te?l:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(l&3)===0||xo(a,l)||(t=!0,zm(a,l));a=a.next}while(t);Qu=!1}}function g1(){Av()}function Av(){fs=Pc=!1;var e=0;Kt!==0&&C1()&&(e=Kt);for(var n=Tn(),t=null,a=Jr;a!==null;){var r=a.next,l=Dv(a,n);l===0?(a.next=null,t===null?Jr=r:t.next=r,r===null&&(xr=t)):(t=a,(e!==0||(l&3)!==0)&&(fs=!0)),a=r}fe!==0&&fe!==5||Ro(e,!1),Kt!==0&&(Kt=0)}function Dv(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var o=31-Sn(l),i=1<<o,s=r[o];s===-1?((i&t)===0||(i&a)!==0)&&(r[o]=Ox(i,n)):s<=n&&(e.expiredLanes|=i),l&=~i}if(n=te,t=Y,t=vs(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&($===2||$===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Su(a),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||xo(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&Su(a),fd(t)){case 2:case 8:t=gg;break;case 32:t=Zi;break;case 268435456:t=hg;break;default:t=Zi}return a=zv.bind(null,e),t=dd(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&Su(a),e.callbackPriority=2,e.callbackNode=null,2}function zv(e,n){if(fe!==0&&fe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Bs()&&e.callbackNode!==t)return null;var a=Y;return a=vs(e,e===te?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(xv(e,a,n),Dv(e,Tn()),e.callbackNode!=null&&e.callbackNode===t?zv.bind(null,e):null)}function zm(e,n){if(Bs())return null;xv(e,n,!0)}function h1(){R1(function(){(Q&6)!==0?dd(mg,g1):Av()})}function $d(){if(Kt===0){var e=Ia;e===0&&(e=ai,ai<<=1,(ai&261888)===0&&(ai=256)),Kt=e}return Kt}function Mm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Si(e)}function v1(e,n,t,a,r){if(n==="submit"&&t&&t.stateNode===r){var l=Mm((r[fn]||null).action),o=a.submitter;o&&(n=(n=o[fn]||null)?Mm(n.formAction):o.getAttribute("formAction"),n!==null&&(l=n,o=null));var i=new ys("action","action",null,a,r);e.push({event:i,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Kt!==0){var s=new FormData(r,o);Rc(t,{pending:!0,data:s,method:r.method,action:l},null,s)}}else typeof l=="function"&&(i.preventDefault(),s=new FormData(r,o),Rc(t,{pending:!0,data:s,method:r.method,action:l},l,s))},currentTarget:r}]})}}for(bi=0;bi<hc.length;bi++)yi=hc[bi],Om=yi.toLowerCase(),Bm=yi[0].toUpperCase()+yi.slice(1),Qn(Om,"on"+Bm);var yi,Om,Bm,bi;Qn(Gg,"onAnimationEnd");Qn(Yg,"onAnimationIteration");Qn(Zg,"onAnimationStart");Qn("dblclick","onDoubleClick");Qn("focusin","onFocus");Qn("focusout","onBlur");Qn(E0,"onTransitionRun");Qn(A0,"onTransitionStart");Qn(D0,"onTransitionCancel");Qn(Qg,"onTransitionEnd");Yr("onMouseEnter",["mouseout","mouseover"]);Yr("onMouseLeave",["mouseout","mouseover"]);Yr("onPointerEnter",["pointerout","pointerover"]);Yr("onPointerLeave",["pointerout","pointerover"]);Qa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Qa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Qa("onBeforeInput",["compositionend","keypress","textInput","paste"]);Qa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Qa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Qa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),b1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(co));function Mv(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var l=void 0;if(n)for(var o=a.length-1;0<=o;o--){var i=a[o],s=i.instance,u=i.currentTarget;if(i=i.listener,s!==l&&r.isPropagationStopped())break e;l=i,r.currentTarget=u;try{l(r)}catch(d){Xi(d)}r.currentTarget=null,l=s}else for(o=0;o<a.length;o++){if(i=a[o],s=i.instance,u=i.currentTarget,i=i.listener,s!==l&&r.isPropagationStopped())break e;l=i,r.currentTarget=u;try{l(r)}catch(d){Xi(d)}r.currentTarget=null,l=s}}}}function U(e,n){var t=n[Ef];t===void 0&&(t=n[Ef]=new Set);var a=e+"__bubble";t.has(a)||(Ov(n,e,2,!1),t.add(a))}function Xu(e,n,t){var a=0;n&&(a|=4),Ov(t,e,a,n)}var xi="_reactListening"+Math.random().toString(36).slice(2);function Wd(e){if(!e[xi]){e[xi]=!0,Sg.forEach(function(t){t!=="selectionchange"&&(b1.has(t)||Xu(t,!1,e),Xu(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[xi]||(n[xi]=!0,Xu("selectionchange",!1,n))}}function Ov(e,n,t,a){switch(ab(n)){case 2:var r=cw;break;case 8:r=dw;break;default:r=op}t=r.bind(null,n,t,e),r=void 0,!pc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function Fu(e,n,t,a,r){var l=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var i=a.stateNode.containerInfo;if(i===r)break;if(o===4)for(o=a.return;o!==null;){var s=o.tag;if((s===3||s===4)&&o.stateNode.containerInfo===r)return;o=o.return}for(;i!==null;){if(o=Da(i),o===null)return;if(s=o.tag,s===5||s===6||s===26||s===27){a=l=o;continue e}i=i.parentNode}}a=a.return}Mg(function(){var u=l,d=gd(t),v=[];e:{var p=Xg.get(e);if(p!==void 0){var h=ys,x=e;switch(e){case"keypress":if(ki(t)===0)break e;case"keydown":case"keyup":h=r0;break;case"focusin":x="focus",h=Du;break;case"focusout":x="blur",h=Du;break;case"beforeblur":case"afterblur":h=Du;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=jf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=Qx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=u0;break;case Gg:case Yg:case Zg:h=Kx;break;case Qg:h=d0;break;case"scroll":case"scrollend":h=Yx;break;case"wheel":h=f0;break;case"copy":case"cut":case"paste":h=Px;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Lf;break;case"submit":h=i0;break;case"toggle":case"beforetoggle":h=g0}var w=(n&4)!==0,k=!w&&(e==="scroll"||e==="scrollend"),g=w?p!==null?p+"Capture":null:p;w=[];for(var m=u,b;m!==null;){var y=m;if(b=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||b===null||g===null||(y=to(m,g),y!=null&&w.push(po(m,y,b))),k)break;m=m.return}0<w.length&&(p=new h(p,x,null,t,d),v.push({event:p,listeners:w}))}}if((n&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",h&&t!==dc&&(x=t.relatedTarget||t.fromElement)&&(Da(x)||x[tl]))break e;(p||h)&&(x=d.window===d?d:(h=d.ownerDocument)?h.defaultView||h.parentWindow:window,p?(h=t.relatedTarget||t.toElement,p=u,h=h?Da(h):null,h!==null&&(k=bo(h),w=h.tag,h!==k||w!==5&&w!==27&&w!==6)&&(h=null)):(p=null,h=u),p!==h&&(w=jf,y="onMouseLeave",g="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(w=Lf,y="onPointerLeave",g="onPointerEnter",m="pointer"),k=p==null?x:Vl(p),b=h==null?x:Vl(h),x=new w(y,m+"leave",p,t,d),x.target=k,x.relatedTarget=b,y=null,Da(d)===u&&(w=new w(g,m+"enter",h,t,d),w.target=b,w.relatedTarget=k,y=w),k=y,w=p&&h?Wu(p,h,y1):null,p!==null&&_m(v,x,p,w,!1),h!==null&&k!==null&&_m(v,k,h,w,!0)))}e:{if(p=u?Vl(u):window,h=p.nodeName&&p.nodeName.toLowerCase(),h==="select"||h==="input"&&p.type==="file")var N=qf;else if(Uf(p))if(Lg)N=C0;else{N=N0;var D=T0}else h=p.nodeName,!h||h.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?u&&md(u.elementType)&&(N=qf):N=S0;if(N&&(N=N(e,u))){Hg(v,N,t,d);break e}D&&D(e,p,u)}switch(D=u?Vl(u):window,e){case"focusin":(Uf(D)||D.contentEditable==="true")&&(kr=D,mc=u,Yl=null);break;case"focusout":Yl=mc=kr=null;break;case"mousedown":gc=!0;break;case"contextmenu":case"mouseup":case"dragend":gc=!1,Qf(v,t,d);break;case"selectionchange":if(R0)break;case"keydown":case"keyup":Qf(v,t,d)}var S;if(bd)e:{switch(e){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else Cr?_g(e,t)&&(R="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(R="onCompositionStart");R&&(Bg&&t.locale!=="ko"&&(Cr||R!=="onCompositionStart"?R==="onCompositionEnd"&&Cr&&(S=Og()):(Zt=d,hd="value"in Zt?Zt.value:Zt.textContent,Cr=!0)),D=ms(u,R),0<D.length&&(R=new Hf(R,e,null,t,d),v.push({event:R,listeners:D}),S?R.data=S:(S=jg(t),S!==null&&(R.data=S)))),(S=v0?b0(e,t):y0(e,t))&&(R=ms(u,"onBeforeInput"),0<R.length&&(D=new Hf("onBeforeInput","beforeinput",null,t,d),v.push({event:D,listeners:R}),D.data=S)),v1(v,e,u,t,d)}Mv(v,n)})}function po(e,n,t){return{instance:e,listener:n,currentTarget:t}}function ms(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,l=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||l===null||(r=to(e,t),r!=null&&a.unshift(po(e,r,l)),r=to(e,n),r!=null&&a.push(po(e,r,l))),e.tag===3)return a;e=e.return}return[]}function y1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _m(e,n,t,a,r){for(var l=n._reactName,o=[];t!==null&&t!==a;){var i=t,s=i.alternate,u=i.stateNode;if(i=i.tag,s!==null&&s===a)break;i!==5&&i!==26&&i!==27||u===null||(s=u,r?(u=to(t,l),u!=null&&o.unshift(po(t,u,s))):r||(u=to(t,l),u!=null&&o.push(po(t,u,s)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var x1=/\r\n?/g,w1=/\u0000|\uFFFD/g;function jm(e){return(typeof e=="string"?e:""+e).replace(x1,`
`).replace(w1,"")}function Bv(e,n){return n=jm(n),jm(e)===n}function W(e,n,t,a,r,l){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||Zr(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&Zr(e,""+a);else return;break;case"className":oi(e,"class",a);break;case"tabIndex":oi(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":oi(e,t,a);break;case"style":zg(e,a,l);return;case"data":if(n!=="object"){oi(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Si(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(t==="formAction"?(n!=="input"&&W(e,n,"name",r.name,r,null),W(e,n,"formEncType",r.formEncType,r,null),W(e,n,"formMethod",r.formMethod,r,null),W(e,n,"formTarget",r.formTarget,r,null)):(W(e,n,"encType",r.encType,r,null),W(e,n,"method",r.method,r,null),W(e,n,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Si(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=rt);return;case"onScroll":a!=null&&U("scroll",e);return;case"onScrollEnd":a!=null&&U("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(T(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(T(60));l?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=Si(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":U("beforetoggle",e),U("toggle",e),Ni(e,"popover",a);break;case"xlinkActuate":mt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":mt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":mt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":mt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":mt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":mt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":mt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":mt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":mt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Ni(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=qx.get(t)||t,Ni(e,t,a);else return}Z=!0}function $c(e,n,t,a,r,l){switch(t){case"style":zg(e,a,l);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(T(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(T(60));l?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")Zr(e,a);else if(typeof a=="number"||typeof a=="bigint")Zr(e,""+a);else return;break;case"onScroll":a!=null&&U("scroll",e);return;case"onScrollEnd":a!=null&&U("scrollend",e);return;case"onClick":a!=null&&(e.onclick=rt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Cg.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),l=t.slice(2,r?t.length-7:void 0),n=e[fn]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(l,n,r),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(l,a,r);break e}Z=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):Ni(e,t,a)}return}Z=!0}function Ie(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":U("error",e),U("load",e);var a=!1,r=!1,l;for(l in t)if(t.hasOwnProperty(l)){var o=t[l];if(o!=null)switch(l){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(T(137,n));default:W(e,n,l,o,t,null)}}r&&W(e,n,"srcSet",t.srcSet,t,null),a&&W(e,n,"src",t.src,t,null);return;case"input":U("invalid",e);var i=l=o=r=null,s=null,u=null;for(a in t)if(t.hasOwnProperty(a)){var d=t[a];if(d!=null)switch(a){case"name":r=d;break;case"type":o=d;break;case"checked":s=d;break;case"defaultChecked":u=d;break;case"value":l=d;break;case"defaultValue":i=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(T(137,n));break;default:W(e,n,a,d,t,null)}}Eg(e,l,i,s,u,o,r,!1);return;case"select":U("invalid",e),a=o=l=null;for(r in t)if(t.hasOwnProperty(r)&&(i=t[r],i!=null))switch(r){case"value":l=i;break;case"defaultValue":o=i;break;case"multiple":a=i;default:W(e,n,r,i,t,null)}n=l,t=o,e.multiple=!!a,n!=null?Br(e,!!a,n,!1):t!=null&&Br(e,!!a,t,!0);return;case"textarea":U("invalid",e),l=r=a=null;for(o in t)if(t.hasOwnProperty(o)&&(i=t[o],i!=null))switch(o){case"value":a=i;break;case"defaultValue":r=i;break;case"children":l=i;break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(T(91));break;default:W(e,n,o,i,t,null)}Dg(e,a,r,l);return;case"option":for(s in t)t.hasOwnProperty(s)&&(a=t[s],a!=null)&&(s==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":W(e,n,s,a,t,null));return;case"dialog":U("beforetoggle",e),U("toggle",e),U("cancel",e),U("close",e);break;case"iframe":case"object":U("load",e);break;case"video":case"audio":for(a=0;a<co.length;a++)U(co[a],e);break;case"image":U("error",e),U("load",e);break;case"details":U("toggle",e);break;case"embed":case"source":case"link":U("error",e),U("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in t)if(t.hasOwnProperty(u)&&(a=t[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(T(137,n));default:W(e,n,u,a,t,null)}return;default:if(md(n)){for(d in t)t.hasOwnProperty(d)&&(a=t[d],a!==void 0&&$c(e,n,d,a,t,void 0));return}}for(i in t)t.hasOwnProperty(i)&&(a=t[i],a!=null&&W(e,n,i,a,t,null))}var T1={};function N1(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,l=null,o=null,i=null,s=null,u=null,d=null;for(h in t){var v=t[h];if(t.hasOwnProperty(h)&&v!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":s=v;default:a.hasOwnProperty(h)||W(e,n,h,null,a,v)}}for(var p in a){var h=a[p];if(v=t[p],a.hasOwnProperty(p)&&(h!=null||v!=null))switch(p){case"type":h!==v&&(Z=!0),l=h;break;case"name":h!==v&&(Z=!0),r=h;break;case"checked":h!==v&&(Z=!0),u=h;break;case"defaultChecked":h!==v&&(Z=!0),d=h;break;case"value":h!==v&&(Z=!0),o=h;break;case"defaultValue":h!==v&&(Z=!0),i=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(T(137,n));break;default:h!==v&&W(e,n,p,h,a,v)}}cc(e,o,i,s,u,d,l,r);return;case"select":h=o=i=p=null;for(l in t)if(s=t[l],t.hasOwnProperty(l)&&s!=null)switch(l){case"value":break;case"multiple":h=s;default:a.hasOwnProperty(l)||W(e,n,l,null,a,s)}for(r in a)if(l=a[r],s=t[r],a.hasOwnProperty(r)&&(l!=null||s!=null))switch(r){case"value":l!==s&&(Z=!0),p=l;break;case"defaultValue":l!==s&&(Z=!0),i=l;break;case"multiple":l!==s&&(Z=!0),o=l;default:l!==s&&W(e,n,r,l,a,s)}n=i,t=o,a=h,p!=null?Br(e,!!t,p,!1):!!a!=!!t&&(n!=null?Br(e,!!t,n,!0):Br(e,!!t,t?[]:"",!1));return;case"textarea":h=p=null;for(i in t)if(r=t[i],t.hasOwnProperty(i)&&r!=null&&!a.hasOwnProperty(i))switch(i){case"value":break;case"children":break;default:W(e,n,i,null,a,r)}for(o in a)if(r=a[o],l=t[o],a.hasOwnProperty(o)&&(r!=null||l!=null))switch(o){case"value":r!==l&&(Z=!0),p=r;break;case"defaultValue":r!==l&&(Z=!0),h=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(T(91));break;default:r!==l&&W(e,n,o,r,a,l)}Ag(e,p,h);return;case"option":for(var x in t)p=t[x],t.hasOwnProperty(x)&&p!=null&&!a.hasOwnProperty(x)&&(x==="selected"?e.selected=!1:W(e,n,x,null,a,p));for(s in a)p=a[s],h=t[s],a.hasOwnProperty(s)&&p!==h&&(p!=null||h!=null)&&(s==="selected"?(p!==h&&(Z=!0),e.selected=p&&typeof p!="function"&&typeof p!="symbol"):W(e,n,s,p,a,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var w in t)p=t[w],t.hasOwnProperty(w)&&p!=null&&!a.hasOwnProperty(w)&&W(e,n,w,null,a,p);for(u in a)if(p=a[u],h=t[u],a.hasOwnProperty(u)&&p!==h&&(p!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(T(137,n));break;default:W(e,n,u,p,a,h)}return;default:if(md(n)){for(var k in t)p=t[k],t.hasOwnProperty(k)&&p!==void 0&&!a.hasOwnProperty(k)&&$c(e,n,k,void 0,a,p);for(d in a)p=a[d],h=t[d],!a.hasOwnProperty(d)||p===h||p===void 0&&h===void 0||$c(e,n,d,p,a,h);return}}for(var g in t)p=t[g],t.hasOwnProperty(g)&&p!=null&&!a.hasOwnProperty(g)&&W(e,n,g,null,a,p);for(v in a)p=a[v],h=t[v],!a.hasOwnProperty(v)||p===h||p==null&&h==null||W(e,n,v,p,a,h)}function Hm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function S1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var r=t[a],l=r.transferSize,o=r.initiatorType,i=r.duration;if(l&&i&&Hm(o)){for(o=0,i=r.responseEnd,a+=1;a<t.length;a++){var s=t[a],u=s.startTime;if(u>i)break;var d=s.transferSize,v=s.initiatorType;d&&Hm(v)&&(s=s.responseEnd,o+=d*(s<i?1:(i-u)/(s-u)))}if(--a,n+=8*(l+o)/(r.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Wc=null,ed=null;function fo(e){return e.nodeType===9?e:e.ownerDocument}function Lm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function _v(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function jv(e,n,t,a){return t=fo(t).createElement(e),t[je]=a,t[fn]=n,Ie(t,e,n),Me(t),t}function nd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Ku=null;function C1(){var e=window.event;return e&&e.type==="popstate"?e===Ku?!1:(Ku=e,!0):(Ku=null,!1)}var ep=typeof setTimeout=="function"?setTimeout:void 0,k1=typeof clearTimeout=="function"?clearTimeout:void 0,Vm=typeof Promise=="function"?Promise:void 0,Im=typeof requestAnimationFrame=="function"?requestAnimationFrame:ep,R1=typeof queueMicrotask=="function"?queueMicrotask:typeof Vm<"u"?function(e){return Vm.resolve(null).then(e).catch(E1)}:ep;function E1(e){setTimeout(function(){throw e})}function pa(e){return e==="head"}function Um(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(r),nl(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")Pu(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Pu(t);for(var l=t.firstChild;l;){var o=l.nextSibling,i=l.nodeName;l[To]||i==="SCRIPT"||i==="STYLE"||i==="LINK"&&l.rel.toLowerCase()==="stylesheet"||t.removeChild(l),l=o}}else t==="body"&&Pu(e.ownerDocument.body);t=r}while(t);nl(n)}function qm(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function Hv(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var r=a=0;r<n.length;r++){var l=n[r];0<l.width&&0<l.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function Lv(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Vv(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function td(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return Vv(n,t,e)}function A1(e){var n=e.getBoundingClientRect();n=new DOMRect(n.x+2e4,n.y+2e4,n.width,n.height);var t=getComputedStyle(e);return Vv(n,t,e)}function D1(e){return e.documentElement.clientHeight}function z1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function M1(e,n,t,a,r,l,o,i,s){var u=n.nodeType===9?n:n.ownerDocument;try{var d=u.startViewTransition({update:function(){var p=u.defaultView,h=p.navigation&&p.navigation.transition,x=u.fonts.status;a();var w=[];if(x==="loaded"&&(D1(u),u.fonts.status==="loading"&&w.push(u.fonts.ready)),x=w.length,e!==null)for(var k=e.suspenseyImages,g=0,m=0;m<k.length;m++){var b=k[m];if(!b.complete){var y=b.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<p.innerHeight&&y.left<p.innerWidth){if(g+=Pv(b),g>Vi){w.length=x;break}b=new Promise(z1.bind(b)),w.push(b)}}}if(0<w.length)return p=Promise.race([Promise.all(w),new Promise(function(N){return setTimeout(N,500)})]).then(r,r),(h?Promise.allSettled([h.finished,p]):p).then(l,l);if(r(),h)return h.finished.then(l,l);l()},types:t});u.__reactViewTransition=d;var v=[];return d.ready.then(function(){for(var p=u.documentElement.getAnimations({subtree:!0}),h=0;h<p.length;h++){var x=p[h],w=x.effect,k=w.pseudoElement;if(k!=null&&k.startsWith("::view-transition")){v.push(x),x=w.getKeyframes();for(var g=k=void 0,m=!0,b=0;b<x.length;b++){var y=x[b],N=y.width;if(k===void 0)k=N;else if(k!==N){m=!1;break}if(N=y.height,g===void 0)g=N;else if(g!==N){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&k!==void 0&&g!==void 0&&(w.setKeyframes(x),m=getComputedStyle(w.target,w.pseudoElement),m.width!==k||m.height!==g)&&(m=x[0],m.width=k,m.height=g,m=x[x.length-1],m.width=k,m.height=g,w.setKeyframes(x))}}o()},function(p){u.__reactViewTransition===d&&(u.__reactViewTransition=null);try{typeof p=="object"&&p!==null&&p.name==="InvalidStateError"&&(p.message==="View transition was skipped because document visibility state is hidden."||p.message==="Skipping view transition because document visibility state has become hidden."||p.message==="Skipping view transition because viewport size changed."||p.message==="Transition was aborted because of invalid state")&&(p=null),p!==null&&s(p)}finally{a(),r(),o()}}),d.finished.finally(function(){for(var p=0;p<v.length;p++)v[p].cancel();u.__reactViewTransition===d&&(u.__reactViewTransition=null),i()}),d}catch{return a(),r(),o(),null}}function za(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}za.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:ae({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};za.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],r=0;r<t.length;r++){var l=t[r].effect;l!==null&&l.target===e&&l.pseudoElement===n&&a.push(t[r])}return a};za.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Iv(e){return{name:e,group:new za("group",e),imagePair:new za("image-pair",e),old:new za("old",e),new:new za("new",e)}}function Rn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Rn.prototype.addEventListener=function(e,n,t){var a=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var l=this._eventListeners;if(Uv(l,e,n,t)===-1){var o=this,i=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(i=function(s){o.removeEventListener(e,n,t),typeof n=="function"?n.call(this,s):n.handleEvent(s)}),a!==null&&(r=o.removeEventListener.bind(o,e,n,t),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=Pr(t),l.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:i,cleanup:r}),pn(this._fragmentFiber.child,!1,O1,e,i,a)}this._eventListeners=l}};function O1(e,n,t,a){return Ce(e).addEventListener(n,t,a),!1}Rn.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=Uv(a,e,n,t),n!==-1)){var r=a[n];t=r.attachedListener;var l=r.cleanup;r=Pr(r.optionsOrUseCapture),pn(this._fragmentFiber.child,!1,B1,e,t,r),a.splice(n,1),l!==null&&l()}};function B1(e,n,t,a){return Ce(e).removeEventListener(n,t,a),!1}function Pr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Gm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Uv(e,n,t,a){if(e.length===0)return-1;a=Gm(a);for(var r=0;r<e.length;r++){var l=e[r];if(l.type===n&&l.listener===t&&Gm(l.optionsOrUseCapture)===a)return r}return-1}Rn.prototype.dispatchEvent=function(e){var n=Za(this._fragmentFiber);if(n===null)return!0;n=Ce(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var l=t[r];a.addEventListener(l.type,l.attachedListener,Pr(l.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(r=0;r<t.length;r++)l=t[r],a.removeEventListener(l.type,l.attachedListener,Pr(l.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};Rn.prototype.focus=function(e){pn(this._fragmentFiber.child,!0,qv,e,void 0,void 0)};function qv(e,n){return e.tag===6?!1:(e=Ce(e),Q1(e,n))}Rn.prototype.focusLast=function(e){var n=[];pn(this._fragmentFiber.child,!0,np,n,void 0,void 0);for(var t=n.length-1;0<=t&&!qv(n[t],e);t--);};function np(e,n){return n.push(e),!1}Rn.prototype.blur=function(){var e=Za(this._fragmentFiber);e!==null&&(e=Ce(e),e=fo(e).activeElement,e!==null&&pn(this._fragmentFiber.child,!1,_1,e,void 0,void 0))};function _1(e,n){return e.tag===6?!1:(e=Ce(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Rn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),pn(this._fragmentFiber.child,!1,j1,e,void 0,void 0)};function j1(e,n){return e.tag===6||(e=Ce(e),n.observe(e)),!1}Rn.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),pn(this._fragmentFiber.child,!1,H1,e,void 0,void 0);for(var t=n=0;t<Yn.length;t++){var a=Yn[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Yn[n++]=a}Yn.length=n}};function H1(e,n){return e.tag===6||(e=Ce(e),n.unobserve(e)),!1}var Yn=[],Ju=!1;function L1(e,n,t){Yn.push({fragmentInstance:e,observer:n,instance:t}),Ju||(Ju=!0,X1(function(){Ju=!1;var a=Yn;Yn=[];for(var r=0;r<a.length;r++){var l=a[r];l.observer.unobserve(l.instance)}}))}Rn.prototype.getClientRects=function(){var e=[];return pn(this._fragmentFiber.child,!1,V1,e,void 0,void 0),e};function V1(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=Ce(e),n.push.apply(n,e.getClientRects());return!1}Rn.prototype.getRootNode=function(e){var n=Za(this._fragmentFiber);return n===null?this:Ce(n).getRootNode(e)};Rn.prototype.compareDocumentPosition=function(e){var n=Za(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];pn(this._fragmentFiber.child,!1,np,t,void 0,void 0);var a=Ce(n);if(t.length===0){if(t=a,Tf(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var r=a=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=cg(n)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=Ce(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=Ce(t[0]),r=Ce(t[t.length-1]);var l=Tf(this._fragmentFiber)?n.parentElement:a;if(l==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=l.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,l=l.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=n.compareDocumentPosition(e),i=r.compareDocumentPosition(e),s=o&Node.DOCUMENT_POSITION_CONTAINED_BY||i&Node.DOCUMENT_POSITION_CONTAINED_BY;return i=a&&l&&o&Node.DOCUMENT_POSITION_FOLLOWING&&i&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||l&&r===e||s||i?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!l&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||I1(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function I1(e,n,t,a,r){var l=Da(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!l)e:{for(;l!==null;){if(l.tag===7&&(l===n||l.alternate===n)){t=!0;break e}l=l.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(l===null)return l=r.ownerDocument,r===l||r===l.documentElement||r===l.body;e:{for(l=n,n=Za(n);l!==null;){if(!(l.tag!==5&&l.tag!==3&&l.tag!==27||l!==n&&l.alternate!==n)){l=!0;break e}l=l.return}l=!1}return l}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!l)&&!(n=l===t)&&(n=Wu(t,l,Nf),n===null?n=!1:(pn(n,!0,hx,l,t),l=wr,wr=null,n=l!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!l)&&!(n=l===a)&&(n=Wu(a,l,Nf),n===null?n=!1:(pn(n,!0,vx,l,a),l=wr,$u=wr=null,n=l!==null)),n):!1}function Ym(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Rn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(T(566));var n=[];pn(this._fragmentFiber.child,!1,np,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=cg(this._fragmentFiber);if(a=t?a[1]||a[0]||Za(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=Ce(a),Ym(e,t);return}if(a=Ce(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var r=n[a];r.tag===6?(r=Ce(r),Ym(r,t)):Ce(r).scrollIntoView(e),a+=t?-1:1}};function U1(e,n){return e=Ce(e),Gv(e,n),!1}function Gv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Yv(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.addEventListener(r.type,r.attachedListener,Pr(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(l){for(var o=0,i=0;i<Yn.length;i++){var s=Yn[i];(s.fragmentInstance!==n||s.observer!==l||s.instance!==e)&&(Yn[o++]=s)}Yn.length=o,l.observe(e)}),Gv(e,n))}function q1(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.removeEventListener(r.type,r.attachedListener,Pr(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(l){typeof l.rootMargin=="string"?L1(n,l,e):l.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function ad(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":ad(t),bs(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function G1(e,n,t,a){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[To])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var l=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=jn(e.nextSibling),e===null)break}return null}function Y1(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=jn(e.nextSibling),e===null))return null;return e}function Zv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=jn(e.nextSibling),e===null))return null;return e}function rd(e){return e.data==="$?"||e.data==="$~"}function tp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Z1(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function jn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var ld=null;function Zm(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return jn(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function Qm(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function Q1(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function X1(e){Im(function(){Im(function(n){return e(n)})})}function Qv(e,n,t){switch(n=fo(t),e){case"html":if(e=n.documentElement,!e)throw Error(T(452));return e;case"head":if(e=n.head,!e)throw Error(T(453));return e;case"body":if(e=n.body,!e)throw Error(T(454));return e;default:throw Error(T(451))}}function Xv(e,n,t){for(var a in t){var r=t[a];t.hasOwnProperty(a)&&r!=null&&W(e,n,a,null,T1,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===rt&&(e.onclick=null),bs(e)}function Pu(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);bs(e)}var Hn=new Map,Xm=new Set;function mo(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Et=X.d;X.d={f:F1,r:K1,D:J1,C:P1,L:$1,m:W1,X:nw,S:ew,M:tw};function F1(){var e=Et.f(),n=Ms();return e||n}function K1(e){var n=al(e);n!==null&&n.tag===5&&n.type==="form"?zh(n):Et.r(e)}var il=typeof document>"u"?null:document;function Fv(e,n,t){var a=il;if(a&&typeof n=="string"&&n){var r=On(n);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),Xm.has(r)||(Xm.add(r),e={rel:e,crossOrigin:t,href:n},a.querySelector(r)===null&&(n=a.createElement("link"),Ie(n,"link",e),Me(n),a.head.appendChild(n)))}}function J1(e){Et.D(e),Fv("dns-prefetch",e,null)}function P1(e,n){Et.C(e,n),Fv("preconnect",e,n)}function $1(e,n,t){Et.L(e,n,t);var a=il;if(a&&e&&n){var r='link[rel="preload"][as="'+On(n)+'"]';n==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+On(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+On(t.imageSizes)+'"]')):r+='[href="'+On(e)+'"]';var l=r;switch(n){case"style":l=$r(e);break;case"script":l=sl(e)}if(!(Hn.has(l)||(e=ae({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),Hn.set(l,e),a.querySelector(r)!==null||n==="style"&&a.querySelector(Eo(l))||n==="script"&&a.querySelector(Ao(l))))){var o=a.createElement("link");Ie(o,"link",e),n==="style"&&(o[Qi]=!0,o.onload=o.onerror=function(){Ng(o)}),Me(o),a.head.appendChild(o)}}}function W1(e,n){Et.m(e,n);var t=il;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",r='link[rel="modulepreload"][as="'+On(a)+'"][href="'+On(e)+'"]',l=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=sl(e)}if(!Hn.has(l)&&(e=ae({rel:"modulepreload",href:e},n),Hn.set(l,e),t.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Ao(l)))return}a=t.createElement("link"),Ie(a,"link",e),Me(a),t.head.appendChild(a)}}}function ew(e,n,t){Et.S(e,n,t);var a=il;if(a&&e){var r=Or(a).hoistableStyles,l=$r(e);n=n||"default";var o=r.get(l);if(!o){var i={loading:0,preload:null};if(o=a.querySelector(Eo(l)))i.loading=5;else{e=ae({rel:"stylesheet",href:e,"data-precedence":n},t),(t=Hn.get(l))&&ap(e,t);var s=o=a.createElement("link");Me(s),Ie(s,"link",e),s._p=new Promise(function(u,d){s.onload=u,s.onerror=d}),s.addEventListener("load",function(){i.loading|=1}),s.addEventListener("error",function(){i.loading|=2}),i.loading|=4,Hi(o,n,a)}o={type:"stylesheet",instance:o,count:1,state:i},r.set(l,o)}}}function nw(e,n){Et.X(e,n);var t=il;if(t&&e){var a=Or(t).hoistableScripts,r=sl(e),l=a.get(r);l||(l=t.querySelector(Ao(r)),l||(e=ae({src:e,async:!0},n),(n=Hn.get(r))&&rp(e,n),l=t.createElement("script"),Me(l),Ie(l,"link",e),t.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},a.set(r,l))}}function tw(e,n){Et.M(e,n);var t=il;if(t&&e){var a=Or(t).hoistableScripts,r=sl(e),l=a.get(r);l||(l=t.querySelector(Ao(r)),l||(e=ae({src:e,async:!0,type:"module"},n),(n=Hn.get(r))&&rp(e,n),l=t.createElement("script"),Me(l),Ie(l,"link",e),t.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},a.set(r,l))}}function Fm(e,n,t,a){var r=(r=Jt.current)?mo(r):null;if(!r)throw Error(T(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=$r(t.href),n=Or(r).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=$r(t.href);var l=Or(r).hoistableStyles,o=l.get(e);if(o||(r=r.ownerDocument||r,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,o),(l=r.querySelector(Eo(e)))?l._p||(o.instance=l,o.state.loading=5):(l=Hn.get(e),l||(l={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Hn.set(e,l)),aw(r,e,l,o.state))),n&&a===null)throw Error(T(528,""));return o}if(n&&a!==null)throw Error(T(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=sl(t),n=Or(r).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(T(444,e))}}function $r(e){return'href="'+On(e)+'"'}function Eo(e){return'link[rel="stylesheet"]['+e+"]"}function Kv(e){return ae({},e,{"data-precedence":e.precedence,precedence:null})}function aw(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Qi]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[Qi]=!0,n.onload=n.onerror=Ng.bind(null,n),Ie(n,"link",t),Me(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function sl(e){return'[src="'+On(e)+'"]'}function Ao(e){return"script[async]"+e}function Km(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+On(t.href)+'"]');if(a)return n.instance=a,Me(a),a;var r=ae({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Me(a),Ie(a,"style",r),Hi(a,t.precedence,e),n.instance=a;case"stylesheet":r=$r(t.href);var l=e.querySelector(Eo(r));if(l)return n.state.loading|=4,n.instance=l,Me(l),l;a=Kv(t),(r=Hn.get(r))&&ap(a,r),l=(e.ownerDocument||e).createElement("link"),Me(l);var o=l;return o._p=new Promise(function(i,s){o.onload=i,o.onerror=s}),Ie(l,"link",a),n.state.loading|=4,Hi(l,t.precedence,e),n.instance=l;case"script":return l=sl(t.src),(r=e.querySelector(Ao(l)))?(n.instance=r,Me(r),r):(a=t,(r=Hn.get(l))&&(a=ae({},t),rp(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),Me(r),Ie(r,"link",a),e.head.appendChild(r),n.instance=r);case"void":return null;default:throw Error(T(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(a=n.instance,n.state.loading|=4,Hi(a,t.precedence,e));return n.instance}function Hi(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,l=r,o=0;o<a.length;o++){var i=a[o];if(i.dataset.precedence===n)l=i;else if(l!==r)break}l?l.parentNode.insertBefore(e,l.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function ap(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function rp(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Li=null;function Jm(e,n,t){if(Li===null){var a=new Map,r=Li=new Map;r.set(t,a)}else r=Li,a=r.get(t),a||(a=new Map,r.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var l=t[r];if(!(l[To]||l[je]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var o=l.getAttribute(n)||"";o=e+o;var i=a.get(o);i?i.push(l):a.set(o,[l])}}return a}function od(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function rw(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Pm(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Jv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Pv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function $m(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Pv(n),e.suspenseyImages.push(n)),e=iw.bind(e),n.decode().then(e,e))}function lw(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var r=$r(a.href),l=n.querySelector(Eo(r));if(l){n=l._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=go.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=l,Me(l);return}l=n.ownerDocument||n,a=Kv(a),(r=Hn.get(r))&&ap(a,r),l=l.createElement("link"),Me(l);var o=l;o._p=new Promise(function(i,s){o.onload=i,o.onerror=s}),Ie(l,"link",a),t.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=go.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var Vi=0;function ow(e,n){return e.stylesheets&&e.count===0&&Ii(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&Ii(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+n);0<e.imgBytes&&Vi===0&&(Vi=62500*S1());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Ii(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>Vi?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function $v(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Ii(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function go(){this.count--,$v(this)}function iw(){this.imgCount--,$v(this)}var gs=null;function Ii(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,gs=new Map,n.forEach(sw,e),gs=null,go.call(e))}function sw(e,n){if(!(n.state.loading&4)){var t=gs.get(e);if(t)var a=t.get(null);else{t=new Map,gs.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<r.length;l++){var o=r[l];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(t.set(o.dataset.precedence,o),a=o)}a&&t.set(null,a)}r=n.instance,o=r.getAttribute("data-precedence"),l=t.get(o)||a,l===a&&t.set(null,r),t.set(o,r),this.count++,a=go.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),l?l.parentNode.insertBefore(r,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),n.state.loading|=4}}var Wr={$$typeof:at,Provider:null,Consumer:null,_currentValue:Ma,_currentValue2:Ma,_threadCount:0};function uw(e,n,t,a,r,l,o,i,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Cu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Cu(0),this.hiddenUpdates=Cu(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=l,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Wv(e,n,t,a,r,l,o,i,s,u,d,v){return e=new uw(e,n,t,o,s,u,d,v,i),n=1,l===!0&&(n|=24),l=cn(3,null,null,n),e.current=l,l.stateNode=e,n=Sd(),n.refCount++,e.pooledCache=n,n.refCount++,l.memoizedState={element:a,isDehydrated:t,cache:n},Rd(l),e}function eb(e){return e?(e=Ar,e):Ar}function nb(e,n,t,a,r,l){r=eb(r),a.context===null?a.context=r:a.pendingContext=r,a=$t(n),a.payload={element:t},l=l===void 0?null:l,l!==null&&(a.callback=l),t=Wt(e,a,n),t!==null&&(dn(t,e,n),Ql(t,e,n))}function Wm(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function lp(e,n){Wm(e,n),(e=e.alternate)&&Wm(e,n)}function tb(e){if(e.tag===13||e.tag===31){var n=Fa(e,67108864);n!==null&&dn(n,e,67108864),lp(e,67108864)}}function eg(e){if(e.tag===13||e.tag===31){var n=Cn();n=pd(n);var t=Fa(e,n);t!==null&&dn(t,e,n),lp(e,n)}}var el=!0;function cw(e,n,t,a){var r=O.T;O.T=null;var l=X.p;try{X.p=2,op(e,n,t,a)}finally{X.p=l,O.T=r}}function dw(e,n,t,a){var r=O.T;O.T=null;var l=X.p;try{X.p=8,op(e,n,t,a)}finally{X.p=l,O.T=r}}function op(e,n,t,a){if(el){var r=id(a);if(r===null)Fu(e,n,a,hs,t),ng(e,a);else if(fw(r,e,n,t,a))a.stopPropagation();else if(ng(e,a),n&4&&-1<pw.indexOf(e)){for(;r!==null;){var l=al(r);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var o=Ra(l.pendingLanes);if(o!==0){var i=l;for(i.pendingLanes|=2,i.entangledLanes|=2;o;){var s=1<<31-Sn(o);i.entanglements[1]|=s,o&=~s}dt(l),(Q&6)===0&&(cs=Tn()+500,Ro(0,!1))}}break;case 31:case 13:i=Fa(l,2),i!==null&&dn(i,l,2),Ms(),lp(l,2)}if(l=id(a),l===null&&Fu(e,n,a,hs,t),l===r)break;r=l}r!==null&&a.stopPropagation()}else Fu(e,n,a,null,t)}}function id(e){return e=gd(e),ip(e)}var hs=null;function ip(e){if(hs=null,e=Da(e),e!==null){var n=bo(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=ig(n),e!==null)return e;e=null}else if(t===31){if(e=sg(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return hs=e,null}function ab(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(kx()){case mg:return 2;case gg:return 8;case Zi:case Rx:return 32;case hg:return 268435456;default:return 32}default:return 32}}var sd=!1,aa=null,ra=null,la=null,ho=new Map,vo=new Map,Gt=[],pw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ng(e,n){switch(e){case"focusin":case"focusout":aa=null;break;case"dragenter":case"dragleave":ra=null;break;case"mouseover":case"mouseout":la=null;break;case"pointerover":case"pointerout":ho.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":vo.delete(n.pointerId)}}function _l(e,n,t,a,r,l){return e===null||e.nativeEvent!==l?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:l,targetContainers:[r]},n!==null&&(n=al(n),n!==null&&tb(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function fw(e,n,t,a,r){switch(n){case"focusin":return aa=_l(aa,e,n,t,a,r),!0;case"dragenter":return ra=_l(ra,e,n,t,a,r),!0;case"mouseover":return la=_l(la,e,n,t,a,r),!0;case"pointerover":var l=r.pointerId;return ho.set(l,_l(ho.get(l)||null,e,n,t,a,r)),!0;case"gotpointercapture":return l=r.pointerId,vo.set(l,_l(vo.get(l)||null,e,n,t,a,r)),!0}return!1}function rb(e){var n=Da(e.target);if(n!==null){var t=bo(n);if(t!==null){if(n=t.tag,n===13){if(n=ig(t),n!==null){e.blockedOn=n,Rf(e.priority,function(){eg(t)});return}}else if(n===31){if(n=sg(t),n!==null){e.blockedOn=n,Rf(e.priority,function(){eg(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ui(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=id(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);dc=a,t.target.dispatchEvent(a),dc=null}else return n=al(t),n!==null&&tb(n),e.blockedOn=t,!1;n.shift()}return!0}function tg(e,n,t){Ui(e)&&t.delete(n)}function mw(){sd=!1,aa!==null&&Ui(aa)&&(aa=null),ra!==null&&Ui(ra)&&(ra=null),la!==null&&Ui(la)&&(la=null),ho.forEach(tg),vo.forEach(tg)}function wi(e,n){e.blockedOn===n&&(e.blockedOn=null,sd||(sd=!0,ke.unstable_scheduleCallback(ke.unstable_NormalPriority,mw)))}var Ti=null;function ag(e){Ti!==e&&(Ti=e,ke.unstable_scheduleCallback(ke.unstable_NormalPriority,function(){Ti===e&&(Ti=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],r=e[n+2];if(typeof a!="function"){if(ip(a||t)===null)continue;break}var l=al(t);l!==null&&(e.splice(n,3),n-=3,Rc(l,{pending:!0,data:r,method:t.method,action:a},a,r))}}))}function nl(e){function n(s){return wi(s,e)}aa!==null&&wi(aa,e),ra!==null&&wi(ra,e),la!==null&&wi(la,e),ho.forEach(n),vo.forEach(n);for(var t=0;t<Gt.length;t++){var a=Gt[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Gt.length&&(t=Gt[0],t.blockedOn===null);)rb(t),t.blockedOn===null&&Gt.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var r=t[a],l=t[a+1],o=r[fn]||null;if(typeof l=="function")o||ag(t);else if(o){var i=null;if(l&&l.hasAttribute("formAction")){if(r=l,o=l[fn]||null)i=o.formAction;else if(ip(r)!==null)continue}else i=o.action;typeof i=="function"?t[a+1]=i:(t.splice(a,3),a-=3),ag(t)}}}function lb(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(o){return r=o})},focusReset:"manual",scroll:"manual"})}function n(){r!==null&&(r(),r=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),r!==null&&(r(),r=null)}}}function sp(e){this._internalRoot=e}_s.prototype.render=sp.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(T(409));var t=n.current,a=Cn();nb(t,a,e,n,null,null)};_s.prototype.unmount=sp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;nb(e.current,2,null,e,null,null),Ms(),n[tl]=null}};function _s(e){this._internalRoot=e}_s.prototype.unstable_scheduleHydration=function(e){if(e){var n=Tg();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Gt.length&&n!==0&&n<Gt[t].priority;t++);Gt.splice(t,0,e),t===0&&rb(e)}};var rg=lg.version;if(rg!=="19.3.1")throw Error(T(527,rg,"19.3.1"));X.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(T(188)):(e=Object.keys(e).join(","),Error(T(268,e)));return e=gx(n),e=e!==null?ug(e):null,e=e===null?null:e.stateNode,e};var gw={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(jl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!jl.isDisabled&&jl.supportsFiber))try{yo=jl.inject(gw),Nn=jl}catch{}var jl;js.createRoot=function(e,n){if(!og(e))throw Error(T(299));var t=!1,a="",r=Vh,l=Ih,o=Uh;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(l=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),n=Wv(e,1,!1,null,null,t,a,null,r,l,o,lb),e[tl]=n.current,Wd(e),new sp(n)};js.hydrateRoot=function(e,n,t){if(!og(e))throw Error(T(299));var a=!1,r="",l=Vh,o=Ih,i=Uh,s=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError),t.formState!==void 0&&(s=t.formState)),n=Wv(e,1,!0,n,t??null,a,r,s,l,o,i,lb),n.context=eb(null),t=n.current,a=Cn(),a=pd(a),r=$t(a),r.callback=null,Wt(t,r,a),t=a,n.current.lanes=t,wo(n,t),dt(n),e[tl]=n.current,Wd(e),new _s(n)};js.version="19.3.1"});var ub=ln((U2,sb)=>{"use strict";function ib(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ib)}catch(e){console.error(e)}}ib(),sb.exports=ob()});var Tb=ln(j=>{"use strict";var dp=Symbol.for("react.transitional.element"),hw=Symbol.for("react.portal"),vw=Symbol.for("react.fragment"),bw=Symbol.for("react.strict_mode"),yw=Symbol.for("react.profiler"),xw=Symbol.for("react.consumer"),ww=Symbol.for("react.context"),Tw=Symbol.for("react.forward_ref"),Nw=Symbol.for("react.suspense"),Sw=Symbol.for("react.memo"),mb=Symbol.for("react.lazy"),Cw=Symbol.for("react.activity"),kw=Symbol.for("react.view_transition"),cb=Symbol.iterator;function Rw(e){return e===null||typeof e!="object"?null:(e=cb&&e[cb]||e["@@iterator"],typeof e=="function"?e:null)}var gb={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},hb=Object.assign,vb={};function cl(e,n,t){this.props=e,this.context=n,this.refs=vb,this.updater=t||gb}cl.prototype.isReactComponent={};cl.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};cl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function bb(){}bb.prototype=cl.prototype;function pp(e,n,t){this.props=e,this.context=n,this.refs=vb,this.updater=t||gb}var fp=pp.prototype=new bb;fp.constructor=pp;hb(fp,cl.prototype);fp.isPureReactComponent=!0;var db=Array.isArray;function cp(){}var se={H:null,A:null,T:null,S:null},yb=Object.prototype.hasOwnProperty;function mp(e,n,t){var a=t.ref;return{$$typeof:dp,type:e,key:n,ref:a!==void 0?a:null,props:t}}function Ew(e,n){return mp(e.type,n,e.props)}function gp(e){return typeof e=="object"&&e!==null&&e.$$typeof===dp}function Aw(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var pb=/\/+/g;function up(e,n){return typeof e=="object"&&e!==null&&e.key!=null?Aw(""+e.key):n.toString(36)}function Dw(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(cp,cp):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function ul(e,n,t,a,r){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(l){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case dp:case hw:o=!0;break;case mb:return o=e._init,ul(o(e._payload),n,t,a,r)}}if(o)return r=r(e),o=a===""?"."+up(e,0):a,db(r)?(t="",o!=null&&(t=o.replace(pb,"$&/")+"/"),ul(r,n,t,"",function(u){return u})):r!=null&&(gp(r)&&(r=Ew(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(pb,"$&/")+"/")+o)),n.push(r)),1;o=0;var i=a===""?".":a+":";if(db(e))for(var s=0;s<e.length;s++)a=e[s],l=i+up(a,s),o+=ul(a,n,t,l,r);else if(s=Rw(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,l=i+up(a,s++),o+=ul(a,n,t,l,r);else if(l==="object"){if(typeof e.then=="function")return ul(Dw(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return o}function Hs(e,n,t){if(e==null)return e;var a=[],r=0;return ul(e,a,"","",function(l){return n.call(t,l,r++)}),a}function zw(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var fb=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function xb(e){var n=se.T,t={};t.types=n!==null?n.types:null,se.T=t;try{var a=e(),r=se.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(cp,fb)}catch(l){fb(l)}finally{n!==null&&t.types!==null&&(n.types=t.types),se.T=n}}function wb(e){var n=se.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else xb(wb.bind(null,e))}var Mw={map:Hs,forEach:function(e,n,t){Hs(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Hs(e,function(){n++}),n},toArray:function(e){return Hs(e,function(n){return n})||[]},only:function(e){if(!gp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};j.Activity=Cw;j.Children=Mw;j.Component=cl;j.Fragment=vw;j.Profiler=yw;j.PureComponent=pp;j.StrictMode=bw;j.Suspense=Nw;j.ViewTransition=kw;j.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=se;j.__COMPILER_RUNTIME={__proto__:null,c:function(e){return se.H.useMemoCache(e)}};j.addTransitionType=wb;j.cache=function(e){return function(){return e.apply(null,arguments)}};j.cacheSignal=function(){return null};j.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=hb({},e.props),r=e.key;if(n!=null)for(l in n.key!==void 0&&(r=""+n.key),n)!yb.call(n,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&n.ref===void 0||(a[l]=n[l]);var l=arguments.length-2;if(l===1)a.children=t;else if(1<l){for(var o=Array(l),i=0;i<l;i++)o[i]=arguments[i+2];a.children=o}return mp(e.type,r,a)};j.createContext=function(e){return e={$$typeof:ww,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:xw,_context:e},e};j.createElement=function(e,n,t){var a,r={},l=null;if(n!=null)for(a in n.key!==void 0&&(l=""+n.key),n)yb.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var i=Array(o),s=0;s<o;s++)i[s]=arguments[s+2];r.children=i}if(e&&e.defaultProps)for(a in o=e.defaultProps,o)r[a]===void 0&&(r[a]=o[a]);return mp(e,l,r)};j.createRef=function(){return{current:null}};j.forwardRef=function(e){return{$$typeof:Tw,render:e}};j.isValidElement=gp;j.lazy=function(e){return{$$typeof:mb,_payload:{_status:-1,_result:e},_init:zw}};j.memo=function(e,n){return{$$typeof:Sw,type:e,compare:n===void 0?null:n}};j.startTransition=xb;j.unstable_useCacheRefresh=function(){return se.H.useCacheRefresh()};j.use=function(e){return se.H.use(e)};j.useActionState=function(e,n,t){return se.H.useActionState(e,n,t)};j.useCallback=function(e,n){return se.H.useCallback(e,n)};j.useContext=function(e){return se.H.useContext(e)};j.useDebugValue=function(){};j.useDeferredValue=function(e,n){return se.H.useDeferredValue(e,n)};j.useEffect=function(e,n){return se.H.useEffect(e,n)};j.useEffectEvent=function(e){return se.H.useEffectEvent(e)};j.useId=function(){return se.H.useId()};j.useImperativeHandle=function(e,n,t){return se.H.useImperativeHandle(e,n,t)};j.useInsertionEffect=function(e,n){return se.H.useInsertionEffect(e,n)};j.useLayoutEffect=function(e,n){return se.H.useLayoutEffect(e,n)};j.useMemo=function(e,n){return se.H.useMemo(e,n)};j.useOptimistic=function(e,n){return se.H.useOptimistic(e,n)};j.useReducer=function(e,n,t){return se.H.useReducer(e,n,t)};j.useRef=function(e){return se.H.useRef(e)};j.useState=function(e){return se.H.useState(e)};j.useSyncExternalStore=function(e,n,t){return se.H.useSyncExternalStore(e,n,t)};j.useTransition=function(){return se.H.useTransition()};j.version="19.3.1"});var mn=ln((Z2,Nb)=>{"use strict";Nb.exports=Tb()});var Cb=ln(Ls=>{"use strict";var Ow=Symbol.for("react.transitional.element"),Bw=Symbol.for("react.fragment");function Sb(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:Ow,type:e,key:a,ref:n!==void 0?n:null,props:t}}Ls.Fragment=Bw;Ls.jsx=Sb;Ls.jsxs=Sb});var E=ln((X2,kb)=>{"use strict";kb.exports=Cb()});var ky=ln(au=>{"use strict";var w2=Symbol.for("react.transitional.element"),T2=Symbol.for("react.fragment");function Cy(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:w2,type:e,key:a,ref:n!==void 0?n:null,props:t}}au.Fragment=T2;au.jsx=Cy;au.jsxs=Cy});var ir=ln((US,Ry)=>{"use strict";Ry.exports=ky()});var ur=C(pr(),1),Vy=C(ub(),1);var Ze=[{slug:"button",name:"Button",category:"Foundation",status:"existing",summary:"Six variants, three sizes, a loading state and a link-safe class helper.",overview:"The primary action element. Every variant is built from the design tokens, so it follows the theme without extra work. Use `buttonStyles()` when the action is a link and you want the same look on an <a> or Next.js <Link>.",whenToUse:["One primary action per view; everything else is outline or ghost.","Form submits, dialog confirmations and navigation that must look like a button."],angularFile:"button.component.ts",exports:["Button","buttonStyles"],props:[{name:"variant",type:"'primary' | 'secondary' | 'outline' | 'ghost' | 'accent' | 'danger'",defaultValue:"'primary'",description:"Visual style."},{name:"size",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Padding and text size."},{name:"loading",type:"boolean",defaultValue:"false",description:"Shows a spinner and blocks clicks."},{name:"disabled",type:"boolean",defaultValue:"false",description:"Native disabled state, dimmed to 50%."},{name:"...props",type:"ButtonHTMLAttributes",description:"Everything else goes to the underlying <button> \u2014 onClick, type, aria-*."}],accessibility:["Renders a real <button>, so Enter and Space work by default.","focus-visible ring is 2px with an offset, visible on both themes.","aria-busy is set while loading; the spinner is aria-hidden so it is not announced."]},{slug:"badge",name:"Badge",category:"Foundation",status:"existing",summary:"Small status label with seven tones and an optional dot.",overview:"Use a badge for state that belongs to an item \u2014 plan, status, category, count. It is not a button and should never be the only way to see important information.",whenToUse:['Status next to a heading: "Active", "Draft", "Paid".',"Category or plan labels on cards and table rows."],angularFile:"badge.component.ts",exports:["Badge"],props:[{name:"variant",type:"'default' | 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'outline'",defaultValue:"'default'",description:"Tone of the badge."},{name:"dot",type:"boolean",defaultValue:"false",description:"Adds a leading status dot in the current colour."}],accessibility:["Text carries the meaning; colour is decorative reinforcement only.","Do not rely on the dot alone \u2014 pair it with a word."]},{slug:"card",name:"Card",category:"Foundation",status:"existing",summary:"Surface with header, title, description, content and footer parts.",overview:"The container used across the site for features, pricing and project tiles. `interactive` adds the hover lift for cards that link somewhere; leave it off for static content so the page does not suggest a click that does nothing.",whenToUse:["Grouping related content that can be scanned as one unit.","Grids of features, plans, products or projects."],angularFile:"card.component.ts",exports:["Card","CardHeader","CardTitle","CardDescription","CardContent","CardFooter"],props:[{name:"interactive",type:"boolean",defaultValue:"false",description:"Hover lift and border highlight."},{name:"...props",type:"HTMLAttributes<HTMLDivElement>",description:"Passed to the outer div."}],accessibility:["Card is a plain div \u2014 keep the heading inside it a real heading (h2/h3) to preserve the outline.","If the whole card is a link, wrap the title in the anchor rather than making the div clickable."]},{slug:"avatar",name:"Avatar",category:"Foundation",status:"existing",summary:"Image with an initials fallback and an optional status dot.",overview:"Falls back to initials when no image is set or the image fails to load, so a broken URL never leaves a hole in the layout. Sizes are fixed so rows of avatars stay aligned.",whenToUse:["Account menus, comments, assignee columns, team lists.","Anything where a person is identified repeatedly."],client:!0,angularFile:"avatar.component.ts",exports:["Avatar"],props:[{name:"src",type:"string",description:"Image URL. Falls back to initials when empty or on error."},{name:"name",type:"string",description:"Full name; the first two words become the initials."},{name:"alt",type:"string",description:"Alt text. Defaults to the name."},{name:"size",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"32px, 40px or 56px."},{name:"tone",type:"'primary' | 'accent' | 'muted'",defaultValue:"'primary'",description:"Background tone of the initials fallback."},{name:"status",type:"'online' | 'away' | 'offline'",description:"Adds a status dot with a surface ring."}],accessibility:["The image gets an alt attribute from `alt` or `name`.","The initials are hidden from screen readers when a name is provided, so the name is not read twice.","The status dot carries an aria-label \u2014 do not use it as the only status indicator."]},{slug:"separator",name:"Separator",category:"Foundation",status:"existing",summary:"Horizontal or vertical rule, optionally with a centred label.",overview:'A hairline in the border colour. The labelled form is for splitting two groups of actions or two sign-in options ("or").',whenToUse:["Between groups of fields in a long form.",'Between "continue with email" and OAuth buttons.'],angularFile:"separator.component.ts",exports:["Separator"],props:[{name:"orientation",type:"'horizontal' | 'vertical'",defaultValue:"'horizontal'",description:"Direction of the rule."},{name:"label",type:"string",description:"Centred label; only used for horizontal separators."}],accessibility:['Renders role="separator" with the matching aria-orientation.']},{slug:"input",name:"Input",category:"Forms",status:"existing",summary:"Text field with focus ring, error state and optional inline icons.",overview:"A styled native input \u2014 no wrapper state, no custom keyboard handling. Pair it with Label and a helper line, and use `invalid` to paint the error state and set aria-invalid together.",whenToUse:["Single-line text, email, password, search and tel fields.","Anywhere a native input is enough \u2014 which is most of the time."],angularFile:"input.component.ts",exports:["Input"],props:[{name:"invalid",type:"boolean",defaultValue:"false",description:"Error border and ring; sets aria-invalid."},{name:"startIcon",type:"ReactNode",description:"Rendered inside the field, left of the text."},{name:"endIcon",type:"ReactNode",description:"Rendered inside the field, right of the text."},{name:"...props",type:"InputHTMLAttributes",description:"type, placeholder, value, onChange and so on."}],accessibility:["Always connect a <Label htmlFor> and, for errors, a line with aria-describedby.","aria-invalid is set automatically when `invalid` is true.","The focus ring is 2px and never removed."]},{slug:"textarea",name:"Textarea",category:"Forms",status:"existing",summary:"Multi-line field that resizes vertically but not horizontally.",overview:"Same visual language as Input, with `resize-y` so a long message cannot break the layout by dragging sideways.",whenToUse:["Messages, notes, descriptions, anything longer than one line."],angularFile:"textarea.component.ts",exports:["Textarea"],props:[{name:"rows",type:"number",defaultValue:"4",description:"Initial visible height."},{name:"invalid",type:"boolean",defaultValue:"false",description:"Error border and ring."},{name:"...props",type:"TextareaHTMLAttributes",description:"Passed to the textarea."}],accessibility:["Pair with a Label and describe limits in visible text, not only in maxlength.","aria-invalid is set when `invalid` is true."]},{slug:"select",name:"Select",category:"Forms",status:"existing",summary:"Styled native select \u2014 mobile pickers and keyboard support included.",overview:"Deliberately a native <select>. It submits with forms, opens the OS picker on mobile and needs no focus trap. For filtering with search, use a command palette pattern instead.",whenToUse:["Five or more mutually exclusive options.","Country, plan, category, sort order."],angularFile:"select.component.ts",exports:["Select"],props:[{name:"options",type:"SelectOption[]",description:"label / value / disabled objects."},{name:"placeholder",type:"string",description:"Rendered as an empty first option."},{name:"invalid",type:"boolean",defaultValue:"false",description:"Error border and ring."},{name:"...props",type:"SelectHTMLAttributes",description:"value, onChange, name, required."}],accessibility:["Native select: arrow keys, type-ahead and screen reader support come from the browser.","The chevron is aria-hidden and pointer-events-none so it never blocks the click."]},{slug:"switch",name:"Switch",category:"Forms",status:"existing",summary:"On/off toggle that applies immediately, with label and description.",overview:"Use a switch for settings that take effect as soon as they are flipped. If the change needs a Save button, use a checkbox instead \u2014 the control should match the behaviour.",whenToUse:["Preferences: notifications, dark mode, auto-renew.","Admin toggles where the change is applied instantly."],client:!0,angularFile:"switch.component.ts",exports:["Switch"],props:[{name:"checked",type:"boolean",description:"Controlled value."},{name:"defaultChecked",type:"boolean",defaultValue:"false",description:"Uncontrolled initial value."},{name:"onCheckedChange",type:"(checked: boolean) => void",description:"Fires with the next value."},{name:"label",type:"string",description:"Visible label next to the control."},{name:"description",type:"string",description:"Muted second line."},{name:"size",type:"'sm' | 'md'",defaultValue:"'md'",description:"Track and knob size."}],accessibility:['role="switch" with aria-checked, so screen readers announce on/off rather than pressed.',"Reachable and operable with Space and Enter; the focus ring is visible.","The label is rendered outside the button \u2014 pass aria-label if you use the control without a visible label."]},{slug:"checkbox",name:"Checkbox",category:"Forms",status:"existing",summary:"Custom-painted checkbox with label, description and indeterminate state.",overview:'A real <input type="checkbox"> with `appearance-none` and a painted tick, so forms, labels and keyboard behaviour keep working while the look matches the theme. `indeterminate` is for "select all" headers.',whenToUse:["Multi-select lists and filters.",'Consent and "remember me" rows where nothing happens until submit.'],client:!0,angularFile:"checkbox.component.ts",exports:["Checkbox"],props:[{name:"label",type:"string",description:"Clickable label text."},{name:"description",type:"string",description:"Muted second line."},{name:"indeterminate",type:"boolean",defaultValue:"false",description:"Shows a dash instead of a tick."},{name:"...props",type:"InputHTMLAttributes",description:"checked, defaultChecked, onChange, name, value."}],accessibility:["Native checkbox semantics are preserved \u2014 no ARIA to get wrong.","The label is tied to the input with htmlFor/id generated by useId.","The tick SVG is aria-hidden; state is exposed by the input itself."]},{slug:"label",name:"Label",category:"Forms",status:"existing",summary:"Form label with a required marker and an optional right-side hint.",overview:"A small component that keeps every field label consistent: same size, same weight, required asterisk in the danger colour, and a muted hint aligned to the right.",whenToUse:["Every form field.","Section labels inside long forms."],angularFile:"label.component.ts",exports:["Label"],props:[{name:"required",type:"boolean",defaultValue:"false",description:"Appends a red asterisk."},{name:"hint",type:"string",description:"Muted text aligned to the right."},{name:"htmlFor",type:"string",description:"Id of the field it labels."}],accessibility:["Always point htmlFor at the field id.","The asterisk is aria-hidden \u2014 also set `required` on the input so assistive tech knows."]},{slug:"text-input",name:"Text Input",category:"Forms",status:"existing",summary:"Text field with character filtering, casing transforms, a counter and a clear button.",overview:'The field you reach for most often. `allowed` drops characters that should never reach your state (letters only for a name, digits only for a PIN), and `transform` fixes casing as the user types \u2014 so "vivek chaudhary" becomes "Vivek Chaudhary" without a separate cleanup pass. Everything else is the same visual language as Input, with label, hint and error built in.',whenToUse:['Names and places: allowed="alpha" with transform="capitalize-words".','Codes, PINs and OTPs: allowed="digits" with maxLength and showCount.',"Any text field that also needs a label, a helper line and an error message in one component."],client:!0,angularFile:"text-input.component.ts",exports:["TextInput"],props:[{name:"label / hint / error",type:"string",description:"Built-in field chrome. Error also switches the control to its invalid style."},{name:"allowed",type:"'any' | 'alpha' | 'alphanumeric' | 'digits'",defaultValue:"'any'",description:"Characters kept while typing."},{name:"transform",type:"'none' | 'upper' | 'lower' | 'capitalize-words' | 'trim'",defaultValue:"'none'",description:"Casing applied on every keystroke."},{name:"value / defaultValue / onValueChange",type:"string / string / (value: string) => void",description:"Controlled or uncontrolled. The callback always receives the cleaned value."},{name:"maxLength / showCount",type:"number / boolean",description:'Hard limit, and an optional "12 / 60" counter.'},{name:"clearable",type:"boolean",defaultValue:"false",description:"Adds a clear button once there is a value."},{name:"size",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Control height and text size."}],accessibility:['The label is tied to the input with a generated id; the error line is announced with role="alert".',"aria-invalid is set from `error` or `invalid` \u2014 no need to remember it separately.","Filtering happens on input, so the value never briefly contains characters you would have to reject later."]},{slug:"number-input",name:"Number Input",category:"Forms",status:"existing",summary:"Integer or float field with min/max clamping, decimals, steppers and grouped thousands.",overview:'Keeps the raw string while you type \u2014 so "12.", "-" and "0.5" are all typeable \u2014 then normalises on blur: clamps to min/max, rounds to the number of decimals you asked for, and re-groups thousands. `decimals={0}` is an integer field, `decimals={2}` a float field. Arrow keys and the optional stepper buttons move by `step`.',whenToUse:["Quantities and counts: decimals={0}, min={0}, stepper.","Rates, weights and measurements: decimals={2} or {3}.","Large figures where grouping helps: thousandSeparator with Indian grouping."],client:!0,angularFile:"number-input.component.ts",exports:["NumberInput"],props:[{name:"decimals",type:"number",defaultValue:"0",description:"Digits after the point. 0 makes it an integer field."},{name:"min / max",type:"number",description:"Bounds applied on blur and to the stepper."},{name:"step",type:"number",defaultValue:"1",description:"Amount added by the stepper buttons and arrow keys."},{name:"allowNegative",type:"boolean",defaultValue:"false",description:"Allows a leading minus."},{name:"thousandSeparator / indianGrouping",type:"boolean / boolean",defaultValue:"false / true",description:"Groups digits while the field is not focused."},{name:"stepper",type:"boolean",defaultValue:"false",description:"Shows \u2212 and + buttons."},{name:"prefix / suffix",type:"string",description:'Unit shown inside the field, e.g. "kg" or "%".'},{name:"onValueChange",type:"(value: number | null) => void",description:"Receives a number, or null when the field is empty."}],accessibility:['inputMode="numeric" or "decimal" opens the right keypad on mobile.',"Arrow Up and Arrow Down step the value, matching native number inputs.",'Stepper buttons are tabindex="-1" so they do not add two stops to the tab order.'],notes:['The value is only clamped on blur, so typing "150" into a max-100 field is not fought keystroke by keystroke.']},{slug:"currency-input",name:"Currency Input",category:"Forms",status:"existing",summary:"Money field \u2014 two decimals, grouped thousands and a currency symbol.",overview:"A NumberInput with the settings that are almost always right for money: two decimals, Indian grouping, no negatives, and the symbol rendered inside the field. Pass `symbol` for a different currency and `allowNegative` for refunds or adjustments.",whenToUse:["Invoice amounts, salaries, budgets and expense lines.","Anywhere a plain number field would let someone type three decimals or a stray letter."],client:!0,angularFile:"currency-input.component.ts",exports:["CurrencyInput"],props:[{name:"symbol",type:"string",defaultValue:"'\u20B9'",description:"Currency symbol shown inside the field."},{name:"decimals",type:"number",defaultValue:"2",description:"Digits after the decimal point."},{name:"allowNegative",type:"boolean",defaultValue:"false",description:"Allows a minus for refunds and adjustments."},{name:"label / hint / error",type:"string",description:"Inherited from NumberInput."},{name:"onValueChange",type:"(value: number | null) => void",description:"Receives the parsed amount."}],accessibility:["The symbol is decorative; the accessible name comes from the label.","Grouped thousands are only shown while the field is blurred, so the caret never jumps mid-typing."]},{slug:"phone-input",name:"Phone Input",category:"Forms",status:"existing",summary:"Ten-digit mobile field with a country code and live grouping.",overview:"Digits only, capped at ten, shown as 98765 43210 while typing, with the country code as a fixed prefix. The value handed back is the raw ten digits \u2014 what a backend usually stores \u2014 while the display stays readable.",whenToUse:["Sign-up, OTP and enquiry forms for Indian numbers.","Anywhere a phone number is captured and later used for SMS."],client:!0,angularFile:"phone-input.component.ts",exports:["PhoneInput"],props:[{name:"countryCode",type:"string",defaultValue:"'+91'",description:"Prefix shown on the left."},{name:"length",type:"number",defaultValue:"10",description:"Digits accepted after the prefix."},{name:"value / defaultValue / onValueChange",type:"string / string / (digits: string) => void",description:"The callback receives ten raw digits."},{name:"label / hint / error",type:"string",description:"Built-in field chrome."}],accessibility:['type="tel" and inputMode="numeric" give the phone keypad and the right autofill.',"The country code is plain text next to the field, so screen readers read it once."]},{slug:"password-input",name:"Password Input",category:"Forms",status:"existing",summary:"Password field with a show/hide toggle and an optional strength meter.",overview:"A password field that lets people check what they typed, which is the single biggest cause of failed sign-ups. The strength meter is a hint computed from length and character variety \u2014 it is not a policy, and the real rules belong on the server.",whenToUse:["Sign-in and sign-up forms.","Password reset, where a visible toggle matters most."],client:!0,angularFile:"password-input.component.ts",exports:["PasswordInput"],props:[{name:"showStrength",type:"boolean",defaultValue:"false",description:"Shows a five-step strength meter under the field."},{name:"autoComplete",type:"string",defaultValue:"'current-password'",description:'Use "new-password" on sign-up so managers offer a generated password.'},{name:"value / defaultValue / onValueChange",type:"string / string / (value: string) => void",description:"Controlled or uncontrolled."},{name:"label / hint / error",type:"string",description:"Built-in field chrome."}],accessibility:["The toggle is a button with aria-pressed and a label that changes between Show and Hide.","The strength meter is decorative; the text label carries the meaning."],notes:["The meter is a heuristic. Enforce length, breach checks and reuse rules on the server."]},{slug:"alert",name:"Alert",category:"Feedback",status:"existing",summary:"Inline message with info, success, warning and danger tones.",overview:"For messages that belong in the flow of the page: form-level errors, billing warnings, empty-state explanations. For anything that interrupts, use Dialog instead.",whenToUse:["Validation summary at the top of a form.","A short, persistent note next to the thing it is about."],angularFile:"alert.component.ts",exports:["Alert","AlertTitle","AlertDescription"],props:[{name:"variant",type:"'info' | 'success' | 'warning' | 'danger'",defaultValue:"'info'",description:"Tone and icon."},{name:"icon",type:"boolean",defaultValue:"true",description:"Set to false to hide the leading icon."}],accessibility:['Danger alerts get role="alert" and are announced immediately; the other tones use role="status" (polite).',"The icon is aria-hidden \u2014 the title text must say what happened."]},{slug:"dialog",name:"Dialog",category:"Feedback",status:"existing",summary:"Modal with backdrop, Escape to close and scroll lock.",overview:"A focused interruption: confirmations, short forms, destructive actions. It locks body scroll while open, closes on Escape or backdrop click, and moves focus into the panel. For side panels use a Sheet pattern instead.",whenToUse:["Destructive confirmations.","Short forms that should not lose the page context."],client:!0,angularFile:"dialog.component.ts",exports:["Dialog","DialogTrigger","DialogContent","DialogHeader","DialogTitle","DialogDescription","DialogFooter","DialogClose"],props:[{name:"open / defaultOpen / onOpenChange",type:"boolean / boolean / (open: boolean) => void",description:"Controlled or uncontrolled visibility."},{name:"dismissOnBackdrop",type:"boolean",defaultValue:"true",description:"DialogContent: close when the backdrop is clicked."},{name:"className",type:"string",description:"Width and padding of the panel."}],notes:["This implementation focuses the panel but does not trap Tab inside it. If your dialog has many focusable elements, add a focus trap (or use <dialog> with showModal) before shipping."],accessibility:['role="dialog" and aria-modal="true", labelled by DialogTitle through a generated id.',"Escape closes it; the close button has an aria-label.","Body scroll is restored on unmount."]},{slug:"tooltip",name:"Tooltip",category:"Feedback",status:"existing",summary:"CSS-only hint on hover and keyboard focus \u2014 no JavaScript state.",overview:"A span with a group-hover and group-focus-within reveal. Because it is CSS only, it costs nothing at runtime and works inside server components. It is a hint, never the only place information exists.",whenToUse:["Naming an icon-only button.","Explaining a truncated value or a disabled action."],angularFile:"tooltip.directive.ts",exports:["Tooltip"],props:[{name:"label",type:"string",description:"Tooltip text. Keep it to one line."},{name:"side",type:"'top' | 'bottom' | 'left' | 'right'",defaultValue:"'top'",description:"Placement relative to the child."},{name:"children",type:"ReactElement",description:"A single focusable element."}],accessibility:["Shows on :focus-within, so keyboard users get it too.",'role="tooltip" on the bubble.',"Never put essential information only in a tooltip \u2014 touch devices cannot hover."]},{slug:"progress",name:"Progress",category:"Feedback",status:"existing",summary:"Determinate bar with five tones and an optional value label.",overview:"Shows how far along a known-length task is: uploads, onboarding, quota usage. For unknown duration, use Skeleton or a spinner instead.",whenToUse:["File uploads and multi-step wizards.","Quota and usage meters."],angularFile:"progress.component.ts",exports:["Progress"],props:[{name:"value",type:"number",description:"Current value, clamped to 0\u2026max."},{name:"max",type:"number",defaultValue:"100",description:"Upper bound."},{name:"tone",type:"'primary' | 'accent' | 'success' | 'warning' | 'danger'",defaultValue:"'primary'",description:"Bar colour."},{name:"showValue",type:"boolean",defaultValue:"false",description:"Shows the percentage on the right."},{name:"label",type:"string",description:"Visible label and accessible name."},{name:"size",type:"'sm' | 'md'",defaultValue:"'md'",description:"Bar height."}],accessibility:['role="progressbar" with aria-valuenow / valuemin / valuemax.',"Give it a label \u2014 a bare bar tells a screen reader user nothing."]},{slug:"skeleton",name:"Skeleton",category:"Feedback",status:"existing",summary:"Loading placeholder with block, text, circle and card shapes.",overview:"Match the skeleton to the shape of the content that is coming, so the layout does not jump when data arrives. Prefer a skeleton over a spinner when the final layout is known.",whenToUse:["First load of a card, table or profile block.","Anywhere layout shift would be visible."],angularFile:"skeleton.component.ts",exports:["Skeleton","SkeletonText"],props:[{name:"variant",type:"'block' | 'text' | 'circle' | 'card'",defaultValue:"'block'",description:"Preset shape."},{name:"lines",type:"number",description:"SkeletonText: number of text lines."},{name:"className",type:"string",description:"Override width and height."}],accessibility:["aria-hidden on every placeholder, so screen readers skip the noise.",'Announce loading state in text once per region, e.g. aria-live="polite" "Loading invoices\u2026".']},{slug:"accordion",name:"Accordion",category:"Navigation",status:"existing",summary:"Collapsible panels, single or multiple open, with proper ARIA wiring.",overview:"Each trigger is a real button with aria-expanded and aria-controls pointing at the panel. Panels use the `hidden` attribute rather than max-height animation, so collapsed content is genuinely removed from the accessibility tree and from find-in-page.",whenToUse:["FAQ sections and long policy pages.","Progressive disclosure of secondary detail inside a form."],client:!0,angularFile:"accordion.component.ts",exports:["Accordion","AccordionItem"],props:[{name:"type",type:"'single' | 'multiple'",defaultValue:"'single'",description:"Whether several panels can stay open."},{name:"defaultValue",type:"string | string[]",description:"Panel value(s) open on first render."},{name:"value / onValueChange",type:"string | string[] / (value: string[]) => void",description:"Controlled mode."},{name:"title",type:"ReactNode",description:"AccordionItem: trigger text."},{name:"subtitle",type:"string",description:"AccordionItem: muted second line in the trigger."},{name:"disabled",type:"boolean",defaultValue:"false",description:"AccordionItem: blocks the trigger."}],accessibility:['Trigger is a <button> with aria-expanded; panel has role="region" and a generated id.',"Collapsed panels are hidden, so they are skipped by screen readers and page search.","The chevron rotates but is decorative \u2014 state is conveyed by aria-expanded."]},{slug:"tabs",name:"Tabs",category:"Navigation",status:"existing",summary:"Segmented control that swaps one panel of content for another.",overview:"Built on the tablist / tab / tabpanel pattern with roving tabindex: only the active tab is in the tab order, and inactive panels are not rendered at all.",whenToUse:["Two to five views of the same object (Overview, Billing, Team).","Switching code samples by language."],client:!0,angularFile:"tabs.component.ts",exports:["Tabs","TabsList","TabsTrigger","TabsContent"],props:[{name:"defaultValue",type:"string",description:"Active tab on first render."},{name:"value / onValueChange",type:"string / (value: string) => void",description:"Controlled mode."},{name:"value",type:"string",description:"TabsTrigger / TabsContent: the tab this element belongs to."}],accessibility:['role="tablist" / "tab" / "tabpanel" with aria-selected and aria-controls.',"Roving tabindex keeps Tab moving between groups, not between tabs.","Add arrow-key handling if your tabs are the main navigation of a page."]},{slug:"dropdown-menu",name:"Dropdown Menu",category:"Navigation",status:"existing",summary:"Action menu with sections, shortcuts, destructive items and keyboard support.",overview:'A small menu anchored to a trigger: row actions in a table, an account menu, a "more" button. Items can be plain actions, links or destructive actions, and can be grouped under headings with dividers. Escape closes it, arrow keys move between items, and a click outside dismisses it.',whenToUse:["Row actions in a table when there are more than two.","Account and settings menus in a header.",'Any "More" button that would otherwise become a row of links.'],client:!0,angularFile:"dropdown-menu.component.ts",exports:["DropdownMenu"],props:[{name:"trigger",type:"ReactElement",description:"The element that opens the menu. Receives the click handler and ARIA attributes."},{name:"items",type:"DropdownItem[]",description:"Flat list: label, onClick, href, icon, danger, disabled, separatorBefore, shortcut."},{name:"sections",type:"DropdownSection[]",description:"Grouped items with an optional heading."},{name:"align",type:"'start' | 'end'",defaultValue:"'end'",description:"Which edge of the trigger the menu lines up with."},{name:"width",type:"string",defaultValue:"'w-52'",description:"Tailwind width class for the panel."}],accessibility:['role="menu" / role="menuitem" with aria-haspopup and aria-expanded on the trigger.',"Escape closes the menu; Arrow Up and Arrow Down cycle through the enabled items.","Disabled items stay in the DOM with aria-disabled so the menu does not reflow."]},{slug:"table",name:"Table",category:"Data",status:"existing",summary:"Semantic table with sticky-looking header, row hover and horizontal scroll.",overview:"Thin wrappers over the real table elements so headers, captions and row semantics survive. The outer div scrolls horizontally on small screens instead of squashing the columns.",whenToUse:["Comparable records: invoices, users, plans, runs.","Anything with more than three columns of the same type."],angularFile:"table.component.ts",exports:["Table","TableHeader","TableBody","TableRow","TableHead","TableCell","TableCaption"],props:[{name:"className",type:"string",description:"Merged onto the element for column widths and alignment."},{name:"...props",type:"HTMLAttributes",description:"Standard table attributes."}],accessibility:["Real <table>/<thead>/<th> structure \u2014 use TableHead for header cells, never styled divs.","Add TableCaption or an aria-label so the table has a name.","Horizontal scrolling keeps the DOM order intact for screen readers."]},{slug:"data-table",name:"Data Table",category:"Data",status:"existing",summary:"Table driven by columns and rows, with sorting, paging, loading rows and a row-action menu.",overview:"Pass `columns` and `data` and you get a table: headers, alignment, currency and date formatting, badges, click-to-sort, client-side paging, skeleton rows while loading and an empty state. Add `actions` and the last column is built for you \u2014 inline buttons for one or two actions, a dropdown menu for more. When you need markup the props cannot express, `render` per column or the plain Table primitives are still there.",whenToUse:["Any list of records with more than three comparable fields.","Admin screens where rows need edit, view and delete actions.","Screens that load data, where skeleton rows avoid a layout jump."],client:!0,angularFile:"data-table.component.ts",exports:["DataTable"],props:[{name:"columns",type:"DataTableColumn[]",description:"key, header, align, width, sortable, type (text | number | currency | date | badge), render, badgeTones, hideBelow."},{name:"data",type:"T[]",description:"Row objects. Keys in `columns` are read from these."},{name:"rowKey",type:"string | (row: T) => string | number",description:"Stable key per row; falls back to the index."},{name:"actions",type:"DataTableAction[]",description:"label, onClick(row), icon, danger, disabled(row), hidden(row)."},{name:"actionsVariant",type:"'auto' | 'inline' | 'menu'",defaultValue:"'auto'",description:"Buttons for 1\u20132 actions, a menu beyond that."},{name:"renderActions",type:"(row: T) => ReactNode",description:"Replaces the whole actions cell."},{name:"sortable / defaultSort",type:"boolean / { key, direction }",description:"Enables click-to-sort on columns marked sortable."},{name:"pageSize",type:"number",description:'Client-side paging with a "showing x\u2013y of n" footer.'},{name:"loading / loadingRows / empty",type:"boolean / number / ReactNode",description:"Skeleton rows, and what to show when there are no records."},{name:"striped / dense / hoverable / stickyHeader",type:"boolean",description:"Density and emphasis options."},{name:"onRowClick",type:"(row: T) => void",description:"Makes the whole row clickable."},{name:"caption / footer",type:"string / ReactNode",description:"Table caption and a line under the table."}],accessibility:['Real table semantics: <th scope="col">, aria-sort on the sorted column, and a caption.',"Sorting is a real button inside the header cell, so it is keyboard operable.","Loading rows are skeletons marked aria-hidden, so a screen reader is not read a table of empty cells."],notes:["Paging and sorting are client-side \u2014 correct for a few thousand rows. For larger datasets, sort and page on the server and pass the page of rows in."]}];var q2={components:Ze.length,variants:Ze.length*3,frameworks:2,dependencies:0};var Cl=C(pr(),1);var oy=C(mn());var fa=C(mn()),Ln=C(E()),Rb=fa.createContext(null);function Eb({type:e="single",defaultValue:n,value:t,onValueChange:a,className:r="",children:l,...o}){let i=h=>h===void 0?[]:Array.isArray(h)?h:[h],[s,u]=fa.useState(i(n)),d=t!==void 0,v=d?i(t):s;function p(h){let x=v.includes(h),w;x?w=v.filter(k=>k!==h):w=e==="single"?[h]:[...v,h],d||u(w),a?.(w)}return(0,Ln.jsx)(Rb.Provider,{value:{openItems:v,toggle:p},children:(0,Ln.jsx)("div",{className:["divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]",r].filter(Boolean).join(" "),...o,children:l})})}function Do({value:e,title:n,subtitle:t,disabled:a=!1,className:r="",children:l,...o}){let i=fa.useContext(Rb),s=fa.useId(),u=e??s,d=i?.openItems.includes(u)??!1;return(0,Ln.jsxs)("div",{className:r,...o,children:[(0,Ln.jsxs)("button",{type:"button",disabled:a,"aria-expanded":d,"aria-controls":`panel-${s}`,onClick:()=>i?.toggle(u),className:"flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary)]/50 disabled:cursor-not-allowed disabled:opacity-50",children:[(0,Ln.jsxs)("span",{className:"space-y-1",children:[(0,Ln.jsx)("span",{className:"block font-semibold text-[var(--foreground)]",children:n}),t?(0,Ln.jsx)("span",{className:"block text-sm text-[var(--muted)]",children:t}):null]}),(0,Ln.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:["size-5 shrink-0 text-[var(--muted)] transition-transform duration-200",d?"rotate-180":""].join(" "),children:(0,Ln.jsx)("path",{d:"m6 9 6 6 6-6"})})]}),(0,Ln.jsx)("div",{id:`panel-${s}`,role:"region",hidden:!d,className:"border-t border-[var(--border)]/60 bg-[var(--surface-muted)]/30 px-6 py-5 text-sm leading-relaxed text-[var(--muted)]",children:l})]})}var Xn=C(E()),_w="relative flex gap-3 rounded-xl border p-4 text-sm leading-relaxed",jw={info:"border-[var(--primary)]/25 bg-[var(--primary)]/10 text-[var(--muted-foreground)]",success:"border-[var(--success)]/25 bg-[var(--success)]/10 text-[var(--muted-foreground)]",warning:"border-[var(--warning)]/25 bg-[var(--warning)]/10 text-[var(--muted-foreground)]",danger:"border-[var(--danger)]/25 bg-[var(--danger)]/10 text-[var(--muted-foreground)]"},Hw={info:"text-[var(--primary)]",success:"text-[var(--success)]",warning:"text-[var(--warning)]",danger:"text-[var(--danger)]"},Lw={info:(0,Xn.jsx)("path",{d:"M12 16v-4M12 8h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"}),success:(0,Xn.jsx)("path",{d:"M20 6 9 17l-5-5"}),warning:(0,Xn.jsx)("path",{d:"M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"}),danger:(0,Xn.jsx)("path",{d:"M12 9v4M12 17h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"})};function Ja({variant:e="info",icon:n=!0,className:t="",children:a,...r}){return(0,Xn.jsxs)("div",{role:e==="danger"?"alert":"status",className:[_w,jw[e],t].filter(Boolean).join(" "),...r,children:[n?(0,Xn.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:["mt-0.5 size-5 shrink-0",Hw[e]].join(" "),children:Lw[e]}):null,(0,Xn.jsx)("div",{className:"space-y-1",children:a})]})}function Pa({className:e="",...n}){return(0,Xn.jsx)("p",{className:["font-semibold text-[var(--foreground)]",e].filter(Boolean).join(" "),...n})}function $a({className:e="",...n}){return(0,Xn.jsx)("p",{className:["text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}var Ab=C(mn()),dl=C(E()),Vw={sm:"size-8 text-xs",md:"size-10 text-sm",lg:"size-14 text-base"},Iw={primary:"bg-[var(--primary)]/15 text-[var(--primary)]",accent:"bg-[var(--accent)]/15 text-[var(--accent)]",muted:"bg-[var(--surface-muted)] text-[var(--muted-foreground)]"};function Uw(e=""){return e.trim().split(/\s+/).slice(0,2).map(n=>n[0]?.toUpperCase()??"").join("")}var qw={online:"bg-[var(--success)]",away:"bg-[var(--warning)]",offline:"bg-[var(--muted)]"};function pl({src:e,alt:n,name:t="",size:a="md",tone:r="primary",status:l,className:o="",...i}){let[s,u]=Ab.useState(!1),d=!!e&&!s;return(0,dl.jsxs)("span",{className:["relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full border border-[var(--border)] font-semibold",Vw[a],d?"bg-[var(--surface-muted)]":Iw[r],o].filter(Boolean).join(" "),...i,children:[d?(0,dl.jsx)("img",{src:e,alt:n??t,className:"size-full object-cover",onError:()=>u(!0)}):(0,dl.jsx)("span",{"aria-hidden":t?void 0:!0,children:Uw(t)}),l?(0,dl.jsx)("span",{"aria-label":`Status: ${l}`,className:["absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-[var(--surface)]",qw[l]].join(" ")}):null]})}var Vs=C(E()),Gw="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5",Yw={default:"border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)]",primary:"border-[var(--primary)]/25 bg-[var(--primary)]/12 text-[var(--primary)]",accent:"border-[var(--accent)]/25 bg-[var(--accent)]/12 text-[var(--accent)]",success:"border-[var(--success)]/25 bg-[var(--success)]/12 text-[var(--success)]",warning:"border-[var(--warning)]/25 bg-[var(--warning)]/12 text-[var(--warning)]",danger:"border-[var(--danger)]/25 bg-[var(--danger)]/12 text-[var(--danger)]",outline:"border-[var(--border)] bg-transparent text-[var(--muted-foreground)]"};function he({variant:e="default",dot:n=!1,className:t="",children:a,...r}){return(0,Vs.jsxs)("span",{className:[Gw,Yw[e],t].filter(Boolean).join(" "),...r,children:[n?(0,Vs.jsx)("span",{"aria-hidden":"true",className:"size-1.5 rounded-full bg-current"}):null,a]})}var Db={none:"0px",xs:"var(--radius-xs)",sm:"var(--radius-sm)",md:"var(--radius-md)",lg:"var(--radius-lg)",xl:"var(--radius-xl)",full:"9999px"};var zb={none:"0",sm:"0.75rem",md:"1rem",lg:"1.5rem",xl:"2rem"};var Mb={none:"none",sm:"var(--shadow-sm)",md:"var(--shadow-md)",lg:"var(--shadow-lg)",glow:"var(--shadow-glow)"};var Wa=(e="md")=>typeof e=="number"?`${e}px`:Db[e]??e,hp=(e="md")=>typeof e=="number"?`${e}px`:zb[e]??e;var vp=(e="sm")=>Mb[e]??e;var fl=(...e)=>e.filter(Boolean).join(" "),ml=e=>e;var Is=C(E()),Ob={primary:{bg:"var(--primary)",fg:"var(--primary-foreground)"},secondary:{bg:"var(--secondary)",fg:"var(--secondary-foreground)"},accent:{bg:"var(--accent)",fg:"var(--accent-foreground)"},danger:{bg:"var(--danger)",fg:"var(--primary-foreground)"},success:{bg:"var(--success)",fg:"var(--primary-foreground)"},warning:{bg:"var(--warning)",fg:"var(--primary-foreground)"}},Zw="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--btn-radius)] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50",Qw={primary:"bg-[var(--btn-bg,var(--primary))] text-[var(--btn-fg,var(--primary-foreground))] shadow-md shadow-[var(--primary)]/25 hover:brightness-110",secondary:"bg-[var(--btn-bg,var(--secondary))] text-[var(--btn-fg,var(--secondary-foreground))] shadow-md hover:brightness-110",outline:"border-2 border-[var(--border-strong)] text-[var(--foreground)] hover:bg-[var(--surface-muted)] hover:border-[var(--primary)]/40",ghost:"text-[var(--foreground)] hover:bg-[var(--surface-muted)]",accent:"bg-[var(--btn-bg,var(--accent))] text-[var(--btn-fg,var(--accent-foreground))] shadow-md hover:brightness-110",danger:"bg-[var(--btn-bg,var(--danger))] text-[var(--btn-fg,var(--primary-foreground))] shadow-md hover:brightness-110"},Xw={sm:"h-8 px-4 text-sm",md:"h-10 px-6 text-base",lg:"h-12 px-8 text-lg font-bold"};function At(e="primary",n="md",t="",a={}){let r=a.tone;return fl(Zw,Qw[e],Xw[n],r?"bg-[var(--btn-bg)] text-[var(--btn-fg)]":"",t)}function Re({variant:e="primary",size:n="md",radius:t="full",tone:a,loading:r=!1,className:l="",style:o,children:i,disabled:s,...u}){return(0,Is.jsxs)("button",{className:At(e,n,l,{tone:a}),style:ml({"--btn-radius":Wa(t),...a?{"--btn-bg":Ob[a].bg,"--btn-fg":Ob[a].fg}:{},...o}),disabled:s||r,"aria-busy":r||void 0,...u,children:[r?(0,Is.jsx)("span",{"aria-hidden":"true",className:"size-4 animate-spin rounded-full border-2 border-current border-t-transparent"}):null,i]})}var er=C(E()),Fw="rounded-[var(--card-radius)] border border-[var(--border)] bg-[var(--card-bg)] p-[var(--card-pad)] shadow-[var(--card-shadow)]";function gl({interactive:e=!1,radius:n="lg",padding:t="lg",elevation:a="sm",tone:r="surface",className:l="",style:o,...i}){return(0,er.jsx)("div",{className:fl(Fw,e?"transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-[var(--shadow-md)]":"",l),style:ml({"--card-radius":Wa(n),"--card-pad":hp(t),"--card-bg":`var(--${r})`,"--card-shadow":vp(a),...o}),...i})}function zo({className:e="",...n}){return(0,er.jsx)("div",{className:["mb-4 space-y-1.5",e].join(" "),...n})}function Mo({className:e="",...n}){return(0,er.jsx)("h3",{className:["text-xl font-bold tracking-tight text-[var(--foreground)]",e].filter(Boolean).join(" "),...n})}function Oo({className:e="",...n}){return(0,er.jsx)("p",{className:["text-sm leading-relaxed text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}function bp({className:e="",...n}){return(0,er.jsx)("div",{className:e,...n})}function Bb({className:e="",...n}){return(0,er.jsx)("div",{className:["mt-6 flex items-center gap-3 border-t border-[var(--border)] pt-4",e].filter(Boolean).join(" "),...n})}var hl=C(mn()),Fn=C(E());function Bo({label:e,description:n,indeterminate:t=!1,className:a="",id:r,...l}){let o=hl.useId(),i=r??o,s=hl.useRef(null);return hl.useEffect(()=>{s.current&&(s.current.indeterminate=t)},[t]),(0,Fn.jsxs)("div",{className:["flex items-start gap-3",a].filter(Boolean).join(" "),children:[(0,Fn.jsxs)("span",{className:"relative mt-0.5 inline-flex",children:[(0,Fn.jsx)("input",{ref:s,id:i,type:"checkbox",className:"peer size-4.5 cursor-pointer appearance-none rounded-md border border-[var(--border)] bg-[var(--surface)] transition-colors checked:border-[var(--primary)] checked:bg-[var(--primary)] indeterminate:border-[var(--primary)] indeterminate:bg-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50",...l}),(0,Fn.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"white",strokeWidth:3,strokeLinecap:"round",strokeLinejoin:"round",className:"pointer-events-none absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-0",children:(0,Fn.jsx)("path",{d:"M20 6 9 17l-5-5"})}),(0,Fn.jsx)("span",{"aria-hidden":"true",className:"pointer-events-none absolute left-1/2 top-1/2 h-0.5 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 peer-indeterminate:opacity-100"})]}),e||n?(0,Fn.jsxs)("label",{htmlFor:i,className:"cursor-pointer space-y-0.5",children:[e?(0,Fn.jsx)("span",{className:"block text-sm font-medium text-[var(--foreground)]",children:e}):null,n?(0,Fn.jsx)("span",{className:"block text-xs leading-relaxed text-[var(--muted)]",children:n}):null]}):null]})}var nr=C(mn());var vl=C(E());function gn({required:e=!1,hint:n,className:t="",children:a,...r}){return(0,vl.jsxs)("label",{className:["flex items-center justify-between gap-3 text-sm font-medium text-[var(--foreground)]",t].filter(Boolean).join(" "),...r,children:[(0,vl.jsxs)("span",{children:[a,e?(0,vl.jsx)("span",{"aria-hidden":"true",className:"ml-1 text-[var(--danger)]",children:"*"}):null]}),n?(0,vl.jsx)("span",{className:"text-xs font-normal text-[var(--muted)]",children:n}):null]})}var _o=C(E()),Kw={sm:"px-3 py-1.5 text-[13px]",md:"px-4 py-2.5 text-sm",lg:"px-5 py-3 text-base"};function ma(e=!1,n="md",t=""){return["w-full rounded-xl border bg-[var(--surface)] text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",Kw[n],e?"border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30":"border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30",t].filter(Boolean).join(" ")}function ga({label:e,hint:n,error:t,required:a=!1,htmlFor:r,messageId:l,className:o="",children:i}){let s=!!e,u=t??(s?void 0:n);return(0,_o.jsxs)("div",{className:["space-y-2",o].filter(Boolean).join(" "),children:[e?(0,_o.jsx)(gn,{htmlFor:r,required:a,hint:s?n:void 0,children:e}):null,i,u?(0,_o.jsx)("p",{id:l,className:["text-xs leading-relaxed",t?"text-[var(--danger)]":"text-[var(--muted)]"].join(" "),role:t?"alert":void 0,children:u}):null]})}function ha(e){return e.replace(/\D+/g,"")}function _b(e,n=!0){let t=n?/[^\p{L}\s]+/gu:/[^\p{L}]+/gu,a=e.replace(t,"");return n?a.replace(/\s{2,}/g," "):a}function jb(e){return e.replace(/[^\p{L}\p{N}\s]+/gu,"").replace(/\s{2,}/g," ")}function Jw(e){return e.toLowerCase().replace(/\s+/g," ").replace(/(^|\s)([a-z])/g,(n,t,a)=>t+a.toUpperCase())}function Hb(e,n="none"){switch(n){case"upper":return e.toUpperCase();case"lower":return e.toLowerCase();case"capitalize-words":return Jw(e);case"trim":return e.trimStart();default:return e}}function Lb(e,n=0,t=!1){let a=e.replace(n>0?/[^\d.-]/g:/[^\d-]/g,"");if(t){let r=a.startsWith("-");a=a.replace(/-/g,""),a=r?`-${a}`:a}else a=a.replace(/-/g,"");if(n>0){let[r,...l]=a.split(".");return l.length===0?r:`${r}.${l.join("").slice(0,n)}`}return a}function bl(e,n=0){if(e===""||e==="-"||e===".")return null;let t=Number.parseFloat(e);if(Number.isNaN(t))return null;let a=10**n;return Math.round(t*a)/a}function yp(e,n,t){let a=e;return typeof n=="number"&&(a=Math.max(n,a)),typeof t=="number"&&(a=Math.min(t,a)),a}function jo(e,n=0){let t=typeof e=="string"?Number.parseFloat(e):e;if(Number.isNaN(t))return"";let a=t<0,r=Math.abs(t).toFixed(n),[l,o]=r.split("."),i=l;if(l.length>3){let u=l.slice(-3);i=`${l.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${u}`}let s=a?"-":"";return o?`${s}${i}.${o}`:`${s}${i}`}function xp(e,n=0){let t=typeof e=="string"?Number.parseFloat(e):e;return Number.isNaN(t)?"":t.toLocaleString("en-US",{minimumFractionDigits:n,maximumFractionDigits:n})}function Vb(e,n={}){let{symbol:t="\u20B9",decimals:a=2,indian:r=!0,space:l=!1}=n,o=typeof e=="string"?Number.parseFloat(e):e;if(Number.isNaN(o))return"";let i=r?jo(o,a):xp(o,a);return`${t}${l?" ":""}${i}`}function Ib(e){let n=ha(e).slice(0,10);return n.length<=5?n:`${n.slice(0,5)} ${n.slice(5)}`}var Qe=C(E());function va({label:e,hint:n,error:t,invalid:a=!1,value:r,defaultValue:l=null,onValueChange:o,min:i,max:s,step:u=1,decimals:d=0,allowNegative:v=!1,thousandSeparator:p=!1,indianGrouping:h=!0,stepper:x=!1,prefix:w,suffix:k,placeholder:g,size:m="md",disabled:b=!1,id:y,className:N="",name:D,required:S,onBlur:R}){let H=nr.useId(),z=y??H,[G,rn]=nr.useState(()=>l==null?"":String(l)),[ue,Ne]=nr.useState(!1),ye=r!==void 0;nr.useEffect(()=>{!ye||ue||rn(r==null?"":String(r))},[r,ye,ue]);let F=bl(G,d),Be=!!t||a;function Na(hn){rn(hn),o?.(bl(hn,d))}function B(hn){Na(Lb(hn.target.value,d,v))}function Ae(){if(Ne(!1),G===""||G==="-"){rn(""),o?.(null),R?.();return}let hn=bl(G,d)??0,lu=yp(hn,i,s),kl=d>0?lu.toFixed(d):String(Math.round(lu));rn(kl),o?.(bl(kl,d)),R?.()}function Ke(hn){if(b)return;let kl=yp((F??i??0)+hn*u,i,s),Ip=d>0?kl.toFixed(d):String(Math.round(kl));rn(Ip),o?.(bl(Ip,d))}function In(hn){hn.key==="ArrowUp"&&(hn.preventDefault(),Ke(1)),hn.key==="ArrowDown"&&(hn.preventDefault(),Ke(-1))}let M=G===""?"":ue||!p?G:h?jo(G,d):xp(G,d),Sa="flex size-7 items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] disabled:pointer-events-none disabled:opacity-40";return(0,Qe.jsxs)(ga,{label:e,hint:n,error:t,htmlFor:z,required:S,messageId:`${z}-message`,children:[D?(0,Qe.jsx)("input",{type:"hidden",name:D,value:F===null?"":String(F)}):null,(0,Qe.jsxs)("div",{className:"relative flex items-center",children:[w?(0,Qe.jsx)("span",{className:"pointer-events-none absolute left-3 text-sm text-[var(--muted)]",children:w}):null,(0,Qe.jsx)("input",{id:z,required:S,inputMode:d>0?"decimal":"numeric",autoComplete:"off",value:M,onChange:B,onFocus:()=>Ne(!0),onBlur:Ae,onKeyDown:In,disabled:b,placeholder:g,"aria-invalid":Be||void 0,"aria-describedby":t||!e&&n?`${z}-message`:void 0,className:ma(Be,m,[w?"pl-8":"",k||x?"pr-20":"","tabular-nums",N].join(" "))}),(0,Qe.jsxs)("div",{className:"absolute right-2 flex items-center gap-1",children:[k?(0,Qe.jsx)("span",{className:"text-sm text-[var(--muted)]",children:k}):null,x?(0,Qe.jsxs)("span",{className:"flex flex-col gap-0.5",children:[(0,Qe.jsx)("button",{type:"button",tabIndex:-1,"aria-label":"Increase",className:Sa,disabled:b||typeof s=="number"&&(F??0)>=s,onClick:()=>Ke(1),children:(0,Qe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,strokeLinecap:"round",className:"size-3.5","aria-hidden":"true",children:(0,Qe.jsx)("path",{d:"m6 15 6-6 6 6"})})}),(0,Qe.jsx)("button",{type:"button",tabIndex:-1,"aria-label":"Decrease",className:Sa,disabled:b||typeof i=="number"&&(F??0)<=i,onClick:()=>Ke(-1),children:(0,Qe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,strokeLinecap:"round",className:"size-3.5","aria-hidden":"true",children:(0,Qe.jsx)("path",{d:"m6 9 6 6 6-6"})})})]}):null]})]})]})}var Ub=C(E());function Ho({symbol:e="\u20B9",decimals:n=2,allowNegative:t=!1,...a}){return(0,Ub.jsx)(va,{...a,decimals:n,allowNegative:t,thousandSeparator:!0,indianGrouping:!0,prefix:e,step:1})}var Vo=C(mn());var Vn=C(mn()),Xe=C(E());function Lo({trigger:e,items:n=[],sections:t,align:a="end",width:r="w-52",className:l=""}){let[o,i]=Vn.useState(!1),s=Vn.useRef(null),u=Vn.useRef(null),d=t??[{items:n}];Vn.useEffect(()=>{if(!o)return;function h(w){s.current?.contains(w.target)||i(!1)}function x(w){if(w.key==="Escape"){i(!1),s.current?.querySelector('[aria-haspopup="menu"]')?.focus();return}if(w.key!=="ArrowDown"&&w.key!=="ArrowUp")return;w.preventDefault();let k=Array.from(u.current?.querySelectorAll('[role="menuitem"]:not([aria-disabled="true"])')??[]);if(k.length===0)return;let g=k.indexOf(document.activeElement);(w.key==="ArrowDown"?k[g<0?0:(g+1)%k.length]:k[g<0?k.length-1:(g-1+k.length)%k.length]).focus()}return document.addEventListener("mousedown",h),document.addEventListener("keydown",x),()=>{document.removeEventListener("mousedown",h),document.removeEventListener("keydown",x)}},[o]),Vn.useEffect(()=>{if(!o)return;u.current?.querySelector('[role="menuitem"]')?.focus()},[o]);let v=Vn.cloneElement(e,{onClick:h=>{e.props.onClick?.(h),i(x=>!x)},"aria-haspopup":"menu","aria-expanded":o}),p=h=>["flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors",h.disabled?"cursor-not-allowed text-[var(--muted)]/50":h.danger?"text-[var(--danger)] hover:bg-[var(--danger)]/10":"text-[var(--foreground)] hover:bg-[var(--surface-muted)]"].join(" ");return(0,Xe.jsxs)("div",{ref:s,className:["relative inline-flex",l].filter(Boolean).join(" "),children:[v,o?(0,Xe.jsx)("div",{ref:u,role:"menu",className:["absolute top-full z-40 mt-2 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg",r,a==="end"?"right-0":"left-0"].join(" "),children:d.map((h,x)=>(0,Xe.jsxs)("div",{children:[h.heading?(0,Xe.jsx)("p",{className:"px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]",children:h.heading}):null,h.items.map((w,k)=>{let g=(0,Xe.jsxs)(Xe.Fragment,{children:[w.icon?(0,Xe.jsx)("span",{className:"flex shrink-0",children:w.icon}):null,(0,Xe.jsx)("span",{className:"flex-1 truncate",children:w.label}),w.shortcut?(0,Xe.jsx)("span",{className:"font-mono text-[11px] text-[var(--muted)]",children:w.shortcut}):null]}),m=`${h.heading??x}-${w.label}-${k}`;return(0,Xe.jsxs)(Vn.Fragment,{children:[w.separatorBefore?(0,Xe.jsx)("div",{className:"my-1 h-px bg-[var(--border)]",role:"separator"}):null,w.href&&!w.disabled?(0,Xe.jsx)("a",{role:"menuitem",href:w.href,className:p(w),onClick:()=>i(!1),children:g}):(0,Xe.jsx)("button",{type:"button",role:"menuitem",disabled:w.disabled,"aria-disabled":w.disabled||void 0,className:p(w),onClick:()=>{w.disabled||(w.onClick?.(),i(!1))},children:g})]},m)})]},h.heading??x))}):null]})}var Us=C(E()),Pw={block:"h-4 w-full rounded-md",text:"h-3.5 w-3/4 rounded-md",circle:"size-10 rounded-full",card:"h-40 w-full rounded-2xl"};function Dt({variant:e="block",className:n="",...t}){return(0,Us.jsx)("div",{"aria-hidden":"true",className:["animate-pulse bg-[var(--surface-muted)]",Pw[e],n].filter(Boolean).join(" "),...t})}function qb({lines:e=3}){return(0,Us.jsx)("div",{className:"space-y-2.5","aria-hidden":"true",children:Array.from({length:e}).map((n,t)=>(0,Us.jsx)(Dt,{variant:"text",className:t===e-1?"w-1/2":void 0},t))})}var V=C(E()),Gb={left:"text-left",center:"text-center",right:"text-right"},wp={sm:"hidden sm:table-cell",md:"hidden md:table-cell",lg:"hidden lg:table-cell"};function qs(e,n){return e[n]}function $w(e,n){let t=qs(e,n.key);if(t==null||t==="")return"\u2014";switch(n.type){case"number":return jo(t);case"currency":return Vb(t);case"date":return new Date(t).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});case"badge":{let a=String(t),r=n.badgeTones?.[a]??"default";return(0,V.jsx)(he,{variant:r,dot:!0,children:a})}default:return String(t)}}function Yb({columns:e,data:n,rowKey:t,actions:a=[],actionsHeader:r="Actions",actionsVariant:l="auto",renderActions:o,caption:i,loading:s=!1,loadingRows:u=5,empty:d="No records yet.",striped:v=!1,dense:p=!1,hoverable:h=!0,stickyHeader:x=!1,sortable:w=!1,defaultSort:k,pageSize:g,onRowClick:m,footer:b,className:y=""}){let[N,D]=Vo.useState(k??null),[S,R]=Vo.useState(0),H=Vo.useMemo(()=>{if(!N)return n;let B=[...n];return B.sort((Ae,Ke)=>{let In=qs(Ae,N.key),M=qs(Ke,N.key);if(In===M)return 0;if(In==null||In==="")return 1;if(M==null||M==="")return-1;let Sa=typeof In=="number"&&typeof M=="number"?In-M:String(In).localeCompare(String(M),"en-IN",{numeric:!0,sensitivity:"base"});return N.direction==="asc"?Sa:-Sa}),B},[n,N]),z=g?Math.max(1,Math.ceil(H.length/g)):1,G=Math.min(S,z-1),rn=g?H.slice(G*g,G*g+g):H;function ue(B){!w||!B.sortable||(R(0),D(Ae=>Ae?.key!==B.key?{key:B.key,direction:"asc"}:{key:B.key,direction:Ae.direction==="asc"?"desc":"asc"}))}function Ne(B,Ae){return typeof t=="function"?t(B):typeof t=="string"?String(qs(B,t)):Ae}let ye=!!o||a.length>0,F=l==="menu"||l==="auto"&&a.length>2,Be=p?"px-4 py-2":"px-4 py-3.5",Na=p?"px-4 py-2":"px-4 py-3";return(0,V.jsxs)("div",{className:["w-full",y].filter(Boolean).join(" "),children:[(0,V.jsx)("div",{className:"w-full overflow-x-auto rounded-2xl border border-[var(--border)]",children:(0,V.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[i?(0,V.jsx)("caption",{className:"border-b border-[var(--border)] px-4 py-2.5 text-left text-xs text-[var(--muted)]",children:i}):null,(0,V.jsx)("thead",{className:x?"sticky top-0 z-10":void 0,children:(0,V.jsxs)("tr",{className:"bg-[var(--surface-muted)]/60",children:[e.map(B=>{let Ae=N?.key===B.key,Ke=w&&B.sortable;return(0,V.jsx)("th",{scope:"col",style:B.width?{width:B.width}:void 0,"aria-sort":Ae?N?.direction==="asc"?"ascending":"descending":void 0,className:[Na,"whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",Gb[B.align??"left"],B.hideBelow?wp[B.hideBelow]:""].filter(Boolean).join(" "),children:Ke?(0,V.jsxs)("button",{type:"button",onClick:()=>ue(B),className:"inline-flex items-center gap-1.5 transition-colors hover:text-[var(--foreground)]",children:[B.header,(0,V.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.4,strokeLinecap:"round",className:["size-3 transition-transform",Ae?"text-[var(--primary)]":"opacity-40",Ae&&N?.direction==="desc"?"rotate-180":""].join(" "),"aria-hidden":"true",children:(0,V.jsx)("path",{d:"m6 15 6-6 6 6"})})]}):B.header},B.key)}),ye?(0,V.jsx)("th",{scope:"col",className:[Na,"whitespace-nowrap text-right text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"].join(" "),children:r}):null]})}),(0,V.jsxs)("tbody",{className:"divide-y divide-[var(--border)]",children:[s?Array.from({length:u}).map((B,Ae)=>(0,V.jsxs)("tr",{children:[e.map(Ke=>(0,V.jsx)("td",{className:[Be,Ke.hideBelow?wp[Ke.hideBelow]:""].filter(Boolean).join(" "),children:(0,V.jsx)(Dt,{className:"h-3.5 w-3/4"})},Ke.key)),ye?(0,V.jsx)("td",{className:Be,children:(0,V.jsx)(Dt,{className:"ml-auto h-3.5 w-10"})}):null]},`skeleton-${Ae}`)):null,!s&&rn.length===0?(0,V.jsx)("tr",{children:(0,V.jsx)("td",{colSpan:e.length+(ye?1:0),className:"px-4 py-12 text-center text-sm text-[var(--muted)]",children:d})}):null,s?null:rn.map((B,Ae)=>{let Ke=a.filter(M=>!M.hidden?.(B)),In=Ke.map((M,Sa)=>({label:M.label,icon:M.icon,danger:M.danger,disabled:M.disabled?.(B),separatorBefore:M.danger&&Sa>0,onClick:()=>M.onClick(B)}));return(0,V.jsxs)("tr",{onClick:m?()=>m(B):void 0,onKeyDown:m?M=>{M.target===M.currentTarget&&(M.key!=="Enter"&&M.key!==" "||(M.preventDefault(),m(B)))}:void 0,tabIndex:m?0:void 0,className:[h?"transition-colors hover:bg-[var(--surface-muted)]/50":"",v&&Ae%2===1?"bg-[var(--surface-muted)]/25":"",m?"cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary)]/50":""].filter(Boolean).join(" "),children:[e.map(M=>(0,V.jsx)("td",{className:[Be,"text-[var(--muted-foreground)]",Gb[M.align??"left"],M.type==="number"||M.type==="currency"?"tabular-nums":"",M.type==="text"&&M.align!=="right"?"text-[var(--foreground)]":"",M.hideBelow?wp[M.hideBelow]:"",M.className??""].filter(Boolean).join(" "),children:M.render?M.render(B,Ae):$w(B,M)},M.key)),ye?(0,V.jsx)("td",{className:[Be,"text-right"].join(" "),onClick:M=>M.stopPropagation(),onKeyDown:M=>M.stopPropagation(),children:o?o(B):F?(0,V.jsx)(Lo,{align:"end",width:"w-44",items:In,trigger:(0,V.jsx)("button",{type:"button","aria-label":"Row actions",className:"inline-flex size-8 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",children:(0,V.jsxs)("svg",{viewBox:"0 0 24 24",fill:"currentColor",className:"size-4","aria-hidden":"true",children:[(0,V.jsx)("circle",{cx:"12",cy:"5",r:"1.7"}),(0,V.jsx)("circle",{cx:"12",cy:"12",r:"1.7"}),(0,V.jsx)("circle",{cx:"12",cy:"19",r:"1.7"})]})})}):(0,V.jsx)("span",{className:"inline-flex items-center gap-1",children:Ke.map(M=>(0,V.jsxs)("button",{type:"button",disabled:M.disabled?.(B),onClick:()=>M.onClick(B),className:["inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-40",M.danger?"text-[var(--danger)] hover:bg-[var(--danger)]/10":"text-[var(--primary)] hover:bg-[var(--primary)]/10"].join(" "),children:[M.icon,M.label]},M.label))})}):null]},Ne(B,Ae))})]})]})}),g&&!s&&H.length>g?(0,V.jsxs)("div",{className:"mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--muted)]",children:[(0,V.jsxs)("span",{children:["Showing ",G*g+1,"\u2013",Math.min((G+1)*g,H.length)," of ",H.length]}),(0,V.jsxs)("span",{className:"flex items-center gap-2",children:[(0,V.jsx)("button",{type:"button",onClick:()=>R(B=>Math.max(0,B-1)),disabled:G===0,className:"rounded-lg border border-[var(--border)] px-3 py-1.5 font-medium transition-colors hover:border-[var(--primary)]/40 disabled:opacity-40",children:"Previous"}),(0,V.jsxs)("span",{className:"tabular-nums",children:[G+1," / ",z]}),(0,V.jsx)("button",{type:"button",onClick:()=>R(B=>Math.min(z-1,B+1)),disabled:G>=z-1,className:"rounded-lg border border-[var(--border)] px-3 py-1.5 font-medium transition-colors hover:border-[var(--primary)]/40 disabled:opacity-40",children:"Next"})]})]}):null,b?(0,V.jsx)("div",{className:"mt-3 text-xs text-[var(--muted)]",children:b}):null]})}var Io=C(mn());var nn=C(E()),Ww=[{label:"Too short",tone:"bg-[var(--danger)]",width:"w-1/4"},{label:"Weak",tone:"bg-[var(--danger)]",width:"w-1/3"},{label:"Fair",tone:"bg-[var(--warning)]",width:"w-2/4"},{label:"Good",tone:"bg-[var(--primary)]",width:"w-3/4"},{label:"Strong",tone:"bg-[var(--success)]",width:"w-full"}];function eT(e){if(!e)return 0;let n=0;return e.length>=8&&(n+=1),e.length>=12&&(n+=1),/[a-z]/.test(e)&&/[A-Z]/.test(e)&&(n+=1),/\d/.test(e)&&(n+=1),/[^A-Za-z0-9]/.test(e)&&(n+=1),Math.min(n,4)}function Tp({label:e,hint:n,error:t,invalid:a=!1,value:r,defaultValue:l="",onValueChange:o,showStrength:i=!1,placeholder:s="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",size:u="md",disabled:d=!1,id:v,className:p="",name:h,required:x,autoComplete:w="current-password"}){let k=Io.useId(),g=v??k,[m,b]=Io.useState(!1),[y,N]=Io.useState(l),D=r!==void 0,S=D?r:y,R=!!t||a,H=Ww[eT(S)];function z(G){D||N(G.target.value),o?.(G.target.value)}return(0,nn.jsxs)(ga,{label:e,hint:n,error:t,htmlFor:g,required:x,messageId:`${g}-message`,children:[(0,nn.jsxs)("div",{className:"relative flex items-center",children:[(0,nn.jsx)("input",{id:g,name:h,required:x,type:m?"text":"password",autoComplete:w,value:S,onChange:z,disabled:d,placeholder:s,"aria-invalid":R||void 0,"aria-describedby":t||!e&&n?`${g}-message`:void 0,className:ma(R,u,["pr-11",p].join(" "))}),(0,nn.jsx)("button",{type:"button",onClick:()=>b(G=>!G),"aria-label":m?"Hide password":"Show password","aria-pressed":m,disabled:d,className:"absolute right-3 flex size-6 items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",children:m?(0,nn.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:"size-4","aria-hidden":"true",children:[(0,nn.jsx)("path",{d:"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"}),(0,nn.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}):(0,nn.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:"size-4","aria-hidden":"true",children:(0,nn.jsx)("path",{d:"M3 3l18 18M10.6 10.6a3 3 0 0 0 4.2 4.2M9.4 5.3A9.9 9.9 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-2.4 3.4M6.3 6.9A17 17 0 0 0 2 12s3.6 7 10 7a9.6 9.6 0 0 0 3.7-.7"})})})]}),i&&S?(0,nn.jsxs)("div",{className:"space-y-1.5",children:[(0,nn.jsx)("div",{className:"h-1 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]",children:(0,nn.jsx)("div",{className:`h-full rounded-full transition-all ${H.tone} ${H.width}`})}),(0,nn.jsx)("p",{className:"text-[11px] text-[var(--muted)]",children:H.label})]}):null]})}var zt=C(mn());var tr=C(E());function Gs({label:e,hint:n,error:t,invalid:a=!1,value:r,defaultValue:l="",onValueChange:o,countryCode:i="+91",length:s=10,placeholder:u="98765 43210",size:d="md",disabled:v=!1,id:p,className:h="",name:x,required:w}){let k=zt.useId(),g=p??k,m=zt.useRef(null),b=zt.useRef(null),[y,N]=zt.useState(l),D=r!==void 0,S=ha(D?r:y).slice(0,s),R=!!t||a,H=Ib(S);function z(ue,Ne){b.current=Math.min(Ne,ue.length),D||N(ue),o?.(ue)}function G(ue){let{value:Ne,selectionStart:ye}=ue.target,F=ye??Ne.length,Be=ha(Ne).slice(0,s);z(Be,ha(Ne.slice(0,F)).length)}function rn(ue){if(ue.key!=="Backspace"&&ue.key!=="Delete")return;let Ne=ue.currentTarget,ye=Ne.selectionStart??0,F=Ne.selectionEnd??0;if(ye!==F)return;let Be=ue.key==="Backspace"?ye-1:ye;if(H[Be]!==" ")return;let Na=ha(H.slice(0,Be)).length,B=ue.key==="Backspace"?Na-1:Na;B<0||B>=S.length||(ue.preventDefault(),z(S.slice(0,B)+S.slice(B+1),B))}return zt.useLayoutEffect(()=>{let ue=m.current,Ne=b.current;if(!ue||Ne===null||(b.current=null,document.activeElement!==ue))return;let ye=0,F=H.length;for(let Be=0;Be<H.length;Be+=1)if(/\d/.test(H[Be])&&(ye+=1),ye===Ne){F=Be+1;break}ue.setSelectionRange(F,F)},[H,S]),(0,tr.jsxs)(ga,{label:e,hint:n,error:t,htmlFor:g,required:w,messageId:`${g}-message`,children:[x?(0,tr.jsx)("input",{type:"hidden",name:x,value:S}):null,(0,tr.jsxs)("div",{className:"flex items-stretch",children:[(0,tr.jsx)("span",{className:"flex select-none items-center rounded-l-xl border border-r-0 border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm text-[var(--muted)]",children:i}),(0,tr.jsx)("input",{ref:m,id:g,required:w,type:"tel",inputMode:"numeric",autoComplete:"tel-national",value:H,onChange:G,onKeyDown:rn,disabled:v,placeholder:u,"aria-invalid":R||void 0,"aria-describedby":t||!e&&n?`${g}-message`:void 0,className:ma(R,d,["rounded-l-none tabular-nums",h].join(" "))})]})]})}var Ys=C(mn());var Kn=C(E());function yl({label:e,hint:n,error:t,invalid:a=!1,value:r,defaultValue:l="",onValueChange:o,allowed:i="any",allowSpaces:s=!0,transform:u="none",maxLength:d,showCount:v=!1,clearable:p=!1,startIcon:h,endIcon:x,size:w="md",className:k="",id:g,disabled:m,required:b,...y}){let N=Ys.useId(),D=g??N;function S(ye){let F=ye;switch(i){case"alpha":F=_b(F,s);break;case"alphanumeric":F=jb(F);break;case"digits":F=ha(F);break;default:break}return F=Hb(F,u),typeof d=="number"&&(F=F.slice(0,d)),F}let[R,H]=Ys.useState(()=>S(l)),z=r!==void 0,G=z?r:R;function rn(ye){let F=S(ye.target.value);z||H(F),o?.(F)}let ue=!!t||a,Ne=!!m;return(0,Kn.jsxs)(ga,{label:e,hint:n,error:t,htmlFor:D,required:b,messageId:`${D}-message`,children:[(0,Kn.jsxs)("div",{className:"relative flex items-center",children:[h?(0,Kn.jsx)("span",{className:"pointer-events-none absolute left-3 flex text-[var(--muted)]",children:h}):null,(0,Kn.jsx)("input",{id:D,value:G,onChange:rn,disabled:Ne,"aria-invalid":ue||void 0,"aria-describedby":t||!e&&n?`${D}-message`:void 0,required:b,maxLength:d,className:ma(ue,w,[h?"pl-10":"",x||p?"pr-10":"",k].join(" ")),...y}),p&&G&&!Ne?(0,Kn.jsx)("button",{type:"button","aria-label":"Clear",onClick:()=>{z||H(""),o?.("")},className:"absolute right-3 flex size-5 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",children:(0,Kn.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-3.5","aria-hidden":"true",children:(0,Kn.jsx)("path",{d:"M18 6 6 18M6 6l12 12"})})}):x?(0,Kn.jsx)("span",{className:"absolute right-3 flex text-[var(--muted)]",children:x}):null]}),v&&typeof d=="number"?(0,Kn.jsxs)("p",{className:"text-right text-[11px] tabular-nums text-[var(--muted)]",children:[G.length," / ",d]}):null]})}var be=C(mn()),tn=C(E()),Uo=be.createContext(null);function Zb({open:e,defaultOpen:n=!1,onOpenChange:t,children:a}){let[r,l]=be.useState(n),o=be.useId(),i=e!==void 0,s=i?e:r,u=be.useCallback(v=>{i||l(v),t?.(v)},[i,t]),d=be.useMemo(()=>({open:s,setOpen:u,titleId:o}),[s,u,o]);return be.useEffect(()=>{if(!s)return;let v=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=v}},[s]),(0,tn.jsx)(Uo.Provider,{value:d,children:a})}function Qb({className:e="",children:n,...t}){let a=be.useContext(Uo);return(0,tn.jsx)("button",{type:"button",onClick:()=>a?.setOpen(!0),className:e,...t,children:n})}function Xb({dismissOnBackdrop:e=!0,className:n="",children:t,...a}){let r=be.useContext(Uo),l=be.useRef(null),o=r?.open??!1,i=r?.setOpen;return be.useEffect(()=>{if(!o)return;function s(u){if(u.key==="Escape"){i?.(!1);return}if(u.key!=="Tab")return;let d=l.current;if(!d)return;let v=Array.from(d.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(w=>w.offsetParent!==null||w===d);if(v.length===0){u.preventDefault(),d.focus();return}let p=v[0],h=v[v.length-1],x=document.activeElement;u.shiftKey&&(x===p||x===d)?(u.preventDefault(),h.focus()):!u.shiftKey&&x===h&&(u.preventDefault(),p.focus())}return document.addEventListener("keydown",s),()=>document.removeEventListener("keydown",s)},[o,i]),be.useEffect(()=>{if(!o)return;let s=document.activeElement;return l.current?.focus(),()=>{s&&typeof s.focus=="function"&&s.focus()}},[o]),o?(0,tn.jsxs)("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4",children:[(0,tn.jsx)("div",{"aria-hidden":"true",onClick:()=>e&&r?.setOpen(!1),className:"absolute inset-0 bg-black/60 backdrop-blur-sm"}),(0,tn.jsxs)("div",{ref:l,role:"dialog","aria-modal":"true","aria-labelledby":r?.titleId,tabIndex:-1,className:["relative z-10 w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-lg focus:outline-none",n].filter(Boolean).join(" "),...a,children:[(0,tn.jsx)("button",{type:"button",onClick:()=>r?.setOpen(!1),"aria-label":"Close dialog",className:"absolute right-4 top-4 rounded-full p-1.5 text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50",children:(0,tn.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-4",children:(0,tn.jsx)("path",{d:"M18 6 6 18M6 6l12 12"})})}),t]})]}):null}function Fb({className:e="",...n}){return(0,tn.jsx)("div",{className:["mb-4 space-y-1.5 pr-8",e].join(" "),...n})}function Kb({className:e="",...n}){let t=be.useContext(Uo);return(0,tn.jsx)("h2",{id:t?.titleId,className:["text-xl font-bold tracking-tight",e].filter(Boolean).join(" "),...n})}function Jb({className:e="",...n}){return(0,tn.jsx)("p",{className:["text-sm leading-relaxed text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}function Pb({className:e="",...n}){return(0,tn.jsx)("div",{className:["mt-6 flex flex-wrap justify-end gap-3",e].filter(Boolean).join(" "),...n})}function Np({className:e="",children:n,...t}){let a=be.useContext(Uo);return(0,tn.jsx)("button",{type:"button",onClick:()=>a?.setOpen(!1),className:e,...t,children:n})}var xl=C(E()),nT="w-full rounded-[var(--input-radius)] border bg-[var(--surface)] text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-60",tT={sm:"h-8 px-3 text-xs",md:"h-10 px-4 text-sm",lg:"h-12 px-5 text-base"};function Mt({invalid:e=!1,size:n="md",radius:t="md",startIcon:a,endIcon:r,className:l="",style:o,...i}){let s=e?"border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30":"border-[var(--border-strong)] focus:border-[var(--ring)] focus:ring-[var(--ring)]/30",u=(0,xl.jsx)("input",{"aria-invalid":e||void 0,className:fl(nT,tT[n],s,a?"pl-10":"",r?"pr-10":"",l),style:ml({"--input-radius":Wa(t),...o}),...i});return!a&&!r?u:(0,xl.jsxs)("div",{className:"relative flex items-center",children:[a?(0,xl.jsx)("span",{className:"pointer-events-none absolute left-3 flex text-[var(--muted)]",children:a}):null,u,r?(0,xl.jsx)("span",{className:"absolute right-3 flex text-[var(--muted)]",children:r}):null]})}var ba=C(E()),aT={primary:"bg-[var(--primary)]",accent:"bg-[var(--accent)]",success:"bg-[var(--success)]",warning:"bg-[var(--warning)]",danger:"bg-[var(--danger)]"};function ar({value:e,max:n=100,tone:t="primary",showValue:a=!1,label:r,size:l="md",className:o="",...i}){let s=Math.min(100,Math.max(0,e/n*100));return(0,ba.jsxs)("div",{className:o,...i,children:[a||r?(0,ba.jsxs)("div",{className:"mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--muted)]",children:[(0,ba.jsx)("span",{children:r}),a?(0,ba.jsxs)("span",{children:[Math.round(s),"%"]}):null]}):null,(0,ba.jsx)("div",{role:"progressbar","aria-valuenow":e,"aria-valuemin":0,"aria-valuemax":n,"aria-label":r??"Progress",className:["w-full overflow-hidden rounded-full bg-[var(--surface-muted)]",l==="sm"?"h-1.5":"h-2.5"].join(" "),children:(0,ba.jsx)("div",{className:["h-full rounded-full transition-[width] duration-500 ease-out",aT[t]].join(" "),style:{width:`${s}%`}})})]})}var ya=C(E());function Sp({options:e=[],invalid:n=!1,placeholder:t,className:a="",children:r,...l}){return(0,ya.jsxs)("div",{className:"relative",children:[(0,ya.jsxs)("select",{"aria-invalid":n||void 0,className:["w-full appearance-none rounded-xl border bg-[var(--surface)] px-4 py-2.5 pr-10 text-sm text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",n?"border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30":"border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30",a].filter(Boolean).join(" "),...l,children:[t?(0,ya.jsx)("option",{value:"",children:t}):null,e.map(i=>(0,ya.jsx)("option",{value:i.value,disabled:i.disabled,children:i.label},i.value)),r]}),(0,ya.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:"pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]",children:(0,ya.jsx)("path",{d:"m6 9 6 6 6-6"})})]})}var rr=C(E());function qo({orientation:e="horizontal",label:n,className:t="",...a}){return e==="vertical"?(0,rr.jsx)("div",{role:"separator","aria-orientation":"vertical",className:["h-full w-px shrink-0 bg-[var(--border)]",t].filter(Boolean).join(" "),...a}):n?(0,rr.jsxs)("div",{role:"separator",className:["flex items-center gap-3 text-xs uppercase tracking-wider text-[var(--muted)]",t].filter(Boolean).join(" "),...a,children:[(0,rr.jsx)("span",{className:"h-px flex-1 bg-[var(--border)]"}),n,(0,rr.jsx)("span",{className:"h-px flex-1 bg-[var(--border)]"})]}):(0,rr.jsx)("div",{role:"separator","aria-orientation":"horizontal",className:["h-px w-full bg-[var(--border)]",t].filter(Boolean).join(" "),...a})}var Zs=C(mn()),xa=C(E());function Go({checked:e,defaultChecked:n=!1,onCheckedChange:t,label:a,description:r,size:l="md",disabled:o=!1,className:i="",...s}){let[u,d]=Zs.useState(n),v=e!==void 0,p=v?e:u,h=`${Zs.useId()}-label`;function x(){let m=!p;v||d(m),t?.(m)}let w=l==="sm"?"h-5 w-9":"h-6 w-11",k=l==="sm"?"size-3.5":"size-4.5",g=l==="sm"?"translate-x-4":"translate-x-5";return(0,xa.jsxs)("div",{className:["flex items-start gap-3",i].filter(Boolean).join(" "),children:[(0,xa.jsx)("button",{type:"button",role:"switch","aria-checked":p,"aria-labelledby":a?h:void 0,"aria-label":a?void 0:s["aria-label"],disabled:o,onClick:x,className:["relative inline-flex shrink-0 items-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50",w,p?"border-[var(--primary)] bg-[var(--primary)]":"border-[var(--border)] bg-[var(--surface-muted)]"].join(" "),...s,children:(0,xa.jsx)("span",{"aria-hidden":"true",className:["pointer-events-none ml-0.5 block rounded-full bg-white shadow-sm transition-transform duration-200",k,p?g:"translate-x-0"].join(" ")})}),a||r?(0,xa.jsxs)("div",{className:"space-y-0.5",children:[a?(0,xa.jsx)("p",{id:h,className:"text-sm font-medium text-[var(--foreground)]",children:a}):null,r?(0,xa.jsx)("p",{className:"text-xs leading-relaxed text-[var(--muted)]",children:r}):null]}):null]})}var Ot=C(E());function $b({className:e="",...n}){return(0,Ot.jsx)("div",{className:"w-full overflow-x-auto rounded-2xl border border-[var(--border)]",children:(0,Ot.jsx)("table",{className:["w-full border-collapse text-left text-sm",e].filter(Boolean).join(" "),...n})})}function Wb({className:e="",...n}){return(0,Ot.jsx)("thead",{className:["bg-[var(--surface-muted)]/60",e].filter(Boolean).join(" "),...n})}function ey({className:e="",...n}){return(0,Ot.jsx)("tbody",{className:["divide-y divide-[var(--border)]",e].filter(Boolean).join(" "),...n})}function Cp({className:e="",...n}){return(0,Ot.jsx)("tr",{className:["transition-colors hover:bg-[var(--surface-muted)]/50",e].filter(Boolean).join(" "),...n})}function Yo({className:e="",...n}){return(0,Ot.jsx)("th",{className:["whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}function Zo({className:e="",...n}){return(0,Ot.jsx)("td",{className:["px-4 py-3.5 text-[var(--muted-foreground)]",e].filter(Boolean).join(" "),...n})}function ny({className:e="",...n}){return(0,Ot.jsx)("caption",{className:["px-4 py-3 text-left text-xs text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}var Jn=C(mn()),wl=C(E()),kp=Jn.createContext(null);function ty({defaultValue:e,value:n,onValueChange:t,className:a="",children:r,...l}){let[o,i]=Jn.useState(e),s=Jn.useId(),u=n!==void 0,d=u?n:o;function v(p){u||i(p),t?.(p)}return(0,wl.jsx)(kp.Provider,{value:{value:d,setValue:v,baseId:s},children:(0,wl.jsx)("div",{className:a,...l,children:r})})}function ay({className:e="",onKeyDown:n,...t}){let a=Jn.useRef(null);function r(l){if(n?.(l),l.defaultPrevented||!["ArrowRight","ArrowLeft","Home","End"].includes(l.key))return;let i=Array.from(a.current?.querySelectorAll('[role="tab"]:not([disabled])')??[]);if(i.length===0)return;let s=i.indexOf(document.activeElement),u=s<0?0:s,d=u;l.key==="ArrowRight"&&(d=(u+1)%i.length),l.key==="ArrowLeft"&&(d=(u-1+i.length)%i.length),l.key==="Home"&&(d=0),l.key==="End"&&(d=i.length-1),l.preventDefault(),i[d].focus(),i[d].click()}return(0,wl.jsx)("div",{ref:a,role:"tablist","aria-orientation":"horizontal",onKeyDown:r,className:["inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1",e].filter(Boolean).join(" "),...t})}function Qs({value:e,className:n="",children:t,...a}){let r=Jn.useContext(kp),l=r?.value===e;return(0,wl.jsx)("button",{type:"button",role:"tab",id:`tab-${r?.baseId}-${e}`,"aria-selected":l,"aria-controls":`panel-${r?.baseId}-${e}`,tabIndex:l?0:-1,onClick:()=>r?.setValue(e),className:["rounded-full px-4 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50",l?"bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm":"text-[var(--muted)] hover:text-[var(--foreground)]",n].filter(Boolean).join(" "),...a,children:t})}function Xs({value:e,className:n="",children:t,...a}){let r=Jn.useContext(kp);return r?.value!==e?null:(0,wl.jsx)("div",{role:"tabpanel",id:`panel-${r?.baseId}-${e}`,"aria-labelledby":`tab-${r?.baseId}-${e}`,tabIndex:0,className:["focus-visible:outline-none",n].filter(Boolean).join(" "),...a,children:t})}var ly=C(E());function ry({invalid:e=!1,className:n="",rows:t=4,...a}){return(0,ly.jsx)("textarea",{rows:t,"aria-invalid":e||void 0,className:["w-full resize-y rounded-xl border bg-[var(--surface)] px-4 py-3 text-sm leading-relaxed text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",e?"border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30":"border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30",n].filter(Boolean).join(" "),...a})}var Ks=C(E()),rT={top:"bottom-full left-1/2 mb-2 -translate-x-1/2",bottom:"top-full left-1/2 mt-2 -translate-x-1/2",left:"right-full top-1/2 mr-2 -translate-y-1/2",right:"left-full top-1/2 ml-2 -translate-y-1/2"};function Fs({label:e,side:n="top",children:t,className:a=""}){return(0,Ks.jsxs)("span",{className:["group relative inline-flex",a].filter(Boolean).join(" "),children:[t,(0,Ks.jsx)("span",{role:"tooltip",className:["pointer-events-none absolute z-40 w-max max-w-64 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1.5 text-xs font-medium text-[var(--foreground)] opacity-0 shadow-md transition-opacity duration-150","group-hover:opacity-100 group-focus-within:opacity-100",rT[n]].join(" "),children:e})]})}var f=C(E()),lT=[{label:"Starter",value:"starter"},{label:"Growth",value:"growth"},{label:"Enterprise",value:"enterprise"}];function oT(){return(0,f.jsxs)("div",{className:"space-y-6",children:[(0,f.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,f.jsx)(Re,{children:"Start a project"}),(0,f.jsx)(Re,{variant:"secondary",children:"Book a demo"}),(0,f.jsx)(Re,{variant:"accent",children:"Upgrade"}),(0,f.jsx)(Re,{variant:"outline",children:"Compare plans"}),(0,f.jsx)(Re,{variant:"ghost",children:"Cancel"}),(0,f.jsx)(Re,{variant:"danger",children:"Delete"})]}),(0,f.jsx)(qo,{}),(0,f.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,f.jsx)(Re,{size:"sm",children:"Small"}),(0,f.jsx)(Re,{size:"md",children:"Medium"}),(0,f.jsx)(Re,{size:"lg",children:"Large"}),(0,f.jsx)(Re,{loading:!0,children:"Deploying"}),(0,f.jsx)(Re,{disabled:!0,children:"Disabled"})]})]})}function iT(){return(0,f.jsxs)("div",{className:"space-y-4",children:[(0,f.jsxs)("div",{className:"flex flex-wrap items-center gap-2",children:[(0,f.jsx)(he,{children:"Default"}),(0,f.jsx)(he,{variant:"primary",children:"Primary"}),(0,f.jsx)(he,{variant:"accent",children:"Accent"}),(0,f.jsx)(he,{variant:"success",dot:!0,children:"Active"}),(0,f.jsx)(he,{variant:"warning",children:"Pending"}),(0,f.jsx)(he,{variant:"danger",children:"Failed"}),(0,f.jsx)(he,{variant:"outline",children:"Draft"})]}),(0,f.jsxs)("div",{className:"flex items-center gap-3",children:[(0,f.jsx)("h3",{className:"text-lg font-semibold",children:"Orbit Desk"}),(0,f.jsx)(he,{variant:"success",dot:!0,children:"Live"})]})]})}function sT(){return(0,f.jsxs)("div",{className:"grid gap-4 sm:grid-cols-2",children:[(0,f.jsxs)(gl,{interactive:!0,children:[(0,f.jsxs)(zo,{children:[(0,f.jsx)(he,{variant:"primary",children:"ERP"}),(0,f.jsx)(Mo,{children:"Orbit ERP"}),(0,f.jsx)(Oo,{children:"Inventory, payroll and reporting in one workspace for growing teams."})]}),(0,f.jsx)(bp,{children:(0,f.jsxs)("ul",{className:"space-y-2 text-sm text-[var(--muted)]",children:[(0,f.jsx)("li",{children:"Multi-branch stock control"}),(0,f.jsx)("li",{children:"Attendance to payroll in one run"})]})}),(0,f.jsxs)(Bb,{children:[(0,f.jsx)(Re,{size:"sm",children:"Open module"}),(0,f.jsx)(Re,{size:"sm",variant:"ghost",children:"Docs"})]})]}),(0,f.jsxs)(gl,{children:[(0,f.jsxs)(zo,{children:[(0,f.jsx)(he,{variant:"accent",children:"Sync"}),(0,f.jsx)(Mo,{children:"Orbit Sync"}),(0,f.jsx)(Oo,{children:"Two-way sync between your ERP, CRM and accounting stack."})]}),(0,f.jsxs)(bp,{className:"space-y-3",children:[(0,f.jsx)(ar,{value:72,label:"Records synced",showValue:!0,size:"sm"}),(0,f.jsx)("p",{className:"text-xs text-[var(--muted)]",children:"Last run 4 minutes ago \xB7 0 conflicts"})]})]})]})}function uT(){return(0,f.jsxs)("div",{className:"space-y-3",children:[(0,f.jsxs)(Ja,{children:[(0,f.jsx)(Pa,{children:"Scheduled maintenance"}),(0,f.jsx)($a,{children:"The payroll module will be read-only on Sunday from 02:00 to 03:00 IST."})]}),(0,f.jsxs)(Ja,{variant:"success",children:[(0,f.jsx)(Pa,{children:"Payment received"}),(0,f.jsx)($a,{children:"Invoice #INV-2041 was paid in full."})]}),(0,f.jsxs)(Ja,{variant:"warning",children:[(0,f.jsx)(Pa,{children:"Trial ends in 3 days"}),(0,f.jsx)($a,{children:"Add a payment method to keep your workspace active."})]}),(0,f.jsxs)(Ja,{variant:"danger",children:[(0,f.jsx)(Pa,{children:"Could not save changes"}),(0,f.jsx)($a,{children:"Check the highlighted fields and try again."})]})]})}function cT(){return(0,f.jsxs)("div",{className:"space-y-5",children:[(0,f.jsxs)("div",{className:"flex items-end gap-3",children:[(0,f.jsx)(pl,{name:"Vivek Chaudhary",size:"sm"}),(0,f.jsx)(pl,{name:"Priya Nair",tone:"accent",size:"md",status:"online"}),(0,f.jsx)(pl,{name:"Rahul Mehta",tone:"muted",size:"lg",status:"away"}),(0,f.jsx)(pl,{name:"Ananya Rao",size:"md",status:"offline"})]}),(0,f.jsxs)("div",{className:"flex items-center gap-3 rounded-xl border border-[var(--border)] p-3",children:[(0,f.jsx)(pl,{name:"Vivek Chaudhary",status:"online"}),(0,f.jsxs)("div",{className:"min-w-0",children:[(0,f.jsx)("p",{className:"truncate text-sm font-medium",children:"Vivek Chaudhary"}),(0,f.jsx)("p",{className:"truncate text-xs text-[var(--muted)]",children:"Frontend developer \xB7 Ahmedabad"})]}),(0,f.jsx)(he,{variant:"primary",className:"ml-auto",children:"Admin"})]})]})}function dT(){return(0,f.jsxs)("div",{className:"space-y-6",children:[(0,f.jsxs)("div",{children:[(0,f.jsx)("p",{className:"text-sm text-[var(--muted-foreground)]",children:"Account details"}),(0,f.jsx)(qo,{className:"my-4"}),(0,f.jsx)("p",{className:"text-sm text-[var(--muted-foreground)]",children:"Billing preferences"})]}),(0,f.jsx)(qo,{label:"or"}),(0,f.jsxs)("div",{className:"flex h-10 items-center gap-4 text-sm text-[var(--muted-foreground)]",children:[(0,f.jsx)("span",{children:"Monthly"}),(0,f.jsx)(qo,{orientation:"vertical"}),(0,f.jsx)("span",{children:"Yearly"})]})]})}function pT(){return(0,f.jsxs)("div",{className:"grid max-w-md gap-4",children:[(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(gn,{htmlFor:"demo-email",required:!0,hint:"We reply within a day",children:"Work email"}),(0,f.jsx)(Mt,{id:"demo-email",type:"email",placeholder:"you@company.com"})]}),(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(gn,{htmlFor:"demo-search",children:"Search"}),(0,f.jsx)(Mt,{id:"demo-search",placeholder:"Search invoices",startIcon:(0,f.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-4","aria-hidden":"true",children:[(0,f.jsx)("circle",{cx:"11",cy:"11",r:"7"}),(0,f.jsx)("path",{d:"m20 20-3.5-3.5"})]})})]}),(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(gn,{htmlFor:"demo-invalid",children:"GSTIN"}),(0,f.jsx)(Mt,{id:"demo-invalid",invalid:!0,defaultValue:"24ABCDE"}),(0,f.jsx)("p",{className:"text-xs text-[var(--danger)]",children:"Enter a valid 15-character GSTIN."})]}),(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(gn,{htmlFor:"demo-disabled",children:"Workspace ID"}),(0,f.jsx)(Mt,{id:"demo-disabled",disabled:!0,defaultValue:"acme-9f2c"})]})]})}function fT(){return(0,f.jsxs)("div",{className:"max-w-md space-y-2",children:[(0,f.jsx)(gn,{htmlFor:"demo-message",hint:"Max 500 characters",children:"Message"}),(0,f.jsx)(ry,{id:"demo-message",placeholder:"Tell us about the project\u2026"})]})}function mT(){return(0,f.jsxs)("div",{className:"grid max-w-md gap-4",children:[(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(gn,{htmlFor:"demo-plan",children:"Plan"}),(0,f.jsx)(Sp,{id:"demo-plan",options:lT,placeholder:"Choose a plan",defaultValue:"growth"})]}),(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(gn,{htmlFor:"demo-team",children:"Team size"}),(0,f.jsx)(Sp,{id:"demo-team",defaultValue:"11-50",options:[{label:"1-10 people",value:"1-10"},{label:"11-50 people",value:"11-50"},{label:"51-200 people",value:"51-200"},{label:"200+ people",value:"200+",disabled:!0}]})]})]})}function gT(){return(0,f.jsxs)("div",{className:"max-w-md space-y-5",children:[(0,f.jsx)(Go,{defaultChecked:!0,label:"Email notifications",description:"Daily digest at 09:00 IST."}),(0,f.jsx)(Go,{label:"Two-factor authentication",description:"Require a code from your phone at sign-in."}),(0,f.jsx)(Go,{size:"sm",defaultChecked:!0,label:"Compact rows"}),(0,f.jsx)(Go,{disabled:!0,label:"Audit log export",description:"Available on the Enterprise plan."})]})}function hT(){return(0,f.jsxs)("div",{className:"grid max-w-md gap-5",children:[(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(gn,{htmlFor:"label-plain",children:"Workspace name"}),(0,f.jsx)(Mt,{id:"label-plain",placeholder:"Acme Retail"})]}),(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(gn,{htmlFor:"label-required",required:!0,children:"Billing email"}),(0,f.jsx)(Mt,{id:"label-required",type:"email",placeholder:"billing@acme.com"})]}),(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(gn,{htmlFor:"label-hint",hint:"Optional",children:"Internal note"}),(0,f.jsx)(Mt,{id:"label-hint",placeholder:"Shown only to your team"})]})]})}function vT(){return(0,f.jsxs)("div",{className:"max-w-md space-y-4",children:[(0,f.jsx)(Bo,{defaultChecked:!0,label:"Include archived records",description:"Adds rows that were hidden more than 90 days ago."}),(0,f.jsx)(Bo,{label:"Email me a copy"}),(0,f.jsx)(Bo,{indeterminate:!0,label:"Select all invoices",description:"12 of 40 selected."}),(0,f.jsx)(Bo,{disabled:!0,label:"Auto-approve refunds"})]})}function bT(){return(0,f.jsxs)(Eb,{defaultValue:"pricing",type:"single",children:[(0,f.jsx)(Do,{value:"pricing",title:"How is pricing calculated?",subtitle:"Per workspace, per month",children:"Plans are billed per active user, with volume pricing above 50 seats. Annual billing takes 20% off the monthly rate."}),(0,f.jsx)(Do,{value:"migration",title:"Can we migrate from spreadsheets?",children:"Yes \u2014 import Excel or CSV files and map columns once. Historical payroll runs are preserved with their original approval trail."}),(0,f.jsx)(Do,{value:"security",title:"Where is data stored?",children:"Data stays in the region you choose at sign-up, encrypted at rest with per-tenant keys."}),(0,f.jsx)(Do,{value:"support",title:"Do you offer onboarding?",disabled:!0,children:"Enterprise plans include a dedicated onboarding engineer."})]})}function yT(){return(0,f.jsxs)(ty,{defaultValue:"overview",children:[(0,f.jsxs)(ay,{children:[(0,f.jsx)(Qs,{value:"overview",children:"Overview"}),(0,f.jsx)(Qs,{value:"billing",children:"Billing"}),(0,f.jsx)(Qs,{value:"team",children:"Team"})]}),(0,f.jsx)(Xs,{value:"overview",className:"pt-4",children:(0,f.jsx)("p",{className:"text-sm leading-relaxed text-[var(--muted)]",children:"4 modules active \xB7 128 employees synced \xB7 last export 2 hours ago."})}),(0,f.jsx)(Xs,{value:"billing",className:"pt-4",children:(0,f.jsx)("p",{className:"text-sm leading-relaxed text-[var(--muted)]",children:"Growth plan, billed annually. Next invoice \u20B91,84,000 on 1 Jan 2027."})}),(0,f.jsx)(Xs,{value:"team",className:"pt-4",children:(0,f.jsx)("p",{className:"text-sm leading-relaxed text-[var(--muted)]",children:"12 members \xB7 3 admins \xB7 2 pending invites."})})]})}function xT(){return(0,f.jsxs)(Zb,{children:[(0,f.jsx)(Qb,{className:At("danger","md"),children:"Delete workspace"}),(0,f.jsxs)(Xb,{children:[(0,f.jsxs)(Fb,{children:[(0,f.jsx)(Kb,{children:"Delete this workspace?"}),(0,f.jsx)(Jb,{children:"Every project, invoice and audit record will be removed. This cannot be undone."})]}),(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsxs)(gn,{htmlFor:"demo-confirm",children:["Type ",(0,f.jsx)("span",{className:"font-mono text-[var(--foreground)]",children:"acme-9f2c"})," to confirm"]}),(0,f.jsx)(Mt,{id:"demo-confirm",placeholder:"acme-9f2c"})]}),(0,f.jsxs)(Pb,{children:[(0,f.jsx)(Np,{className:At("outline","sm"),children:"Cancel"}),(0,f.jsx)(Np,{className:At("danger","sm"),children:"Delete workspace"})]})]})]})}function wT(){return(0,f.jsxs)("div",{className:"flex flex-wrap items-center gap-6",children:[(0,f.jsx)(Fs,{label:"Delete project",children:(0,f.jsx)(Re,{variant:"outline",size:"sm","aria-label":"Delete project",children:"Hover me"})}),(0,f.jsx)(Fs,{label:"Shows below",side:"bottom",children:(0,f.jsx)(Re,{variant:"ghost",size:"sm",children:"Bottom"})}),(0,f.jsx)(Fs,{label:"Focus also reveals this",children:(0,f.jsx)("a",{href:"#top",className:"text-sm text-[var(--primary)] underline underline-offset-4",children:"Keyboard users"})})]})}function TT(){let e=[{id:"INV-2041",client:"Meridian Retail",amount:"\u20B91,24,000",status:"Paid"},{id:"INV-2042",client:"Kavya Textiles",amount:"\u20B986,500",status:"Pending"},{id:"INV-2043",client:"Orbit Logistics",amount:"\u20B92,10,000",status:"Paid"},{id:"INV-2044",client:"Sunrise Foods",amount:"\u20B942,000",status:"Overdue"}],n={Paid:"success",Pending:"warning",Overdue:"danger"};return(0,f.jsxs)($b,{children:[(0,f.jsx)(ny,{children:"Invoices raised in October 2026."}),(0,f.jsx)(Wb,{children:(0,f.jsxs)(Cp,{children:[(0,f.jsx)(Yo,{children:"Invoice"}),(0,f.jsx)(Yo,{children:"Client"}),(0,f.jsx)(Yo,{className:"text-right",children:"Amount"}),(0,f.jsx)(Yo,{children:"Status"})]})}),(0,f.jsx)(ey,{children:e.map(t=>(0,f.jsxs)(Cp,{children:[(0,f.jsx)(Zo,{className:"font-mono text-xs text-[var(--foreground)]",children:t.id}),(0,f.jsx)(Zo,{className:"text-[var(--foreground)]",children:t.client}),(0,f.jsx)(Zo,{className:"text-right tabular-nums",children:t.amount}),(0,f.jsx)(Zo,{children:(0,f.jsx)(he,{variant:n[t.status],dot:!0,children:t.status})})]},t.id))})]})}function NT(){return(0,f.jsxs)("div",{className:"max-w-md space-y-5",children:[(0,f.jsx)(ar,{value:32,label:"Importing records",showValue:!0}),(0,f.jsx)(ar,{value:68,label:"Storage used",showValue:!0,tone:"accent"}),(0,f.jsx)(ar,{value:92,label:"Quota",showValue:!0,tone:"warning"}),(0,f.jsx)(ar,{value:45,size:"sm"}),(0,f.jsx)(ar,{value:100,label:"Deploy",showValue:!0,tone:"success"})]})}function ST(){return(0,f.jsxs)("div",{className:"grid gap-4 sm:grid-cols-2",children:[(0,f.jsxs)(gl,{children:[(0,f.jsxs)("div",{className:"flex items-center gap-3",children:[(0,f.jsx)(Dt,{variant:"circle"}),(0,f.jsxs)("div",{className:"flex-1 space-y-2",children:[(0,f.jsx)(Dt,{className:"h-3.5 w-1/2"}),(0,f.jsx)(Dt,{className:"h-3 w-1/3"})]})]}),(0,f.jsx)("div",{className:"mt-5",children:(0,f.jsx)(qb,{lines:3})})]}),(0,f.jsx)(Dt,{variant:"card"})]})}function CT(){return(0,f.jsxs)("div",{className:"grid max-w-2xl gap-5 sm:grid-cols-2",children:[(0,f.jsx)(yl,{label:"Full name",allowed:"alpha",transform:"capitalize-words",placeholder:"vivek chaudhary",hint:"Letters only, capitalised as you type",defaultValue:"vivek chaudhary"}),(0,f.jsx)(yl,{label:"Username",allowed:"alphanumeric",allowSpaces:!1,maxLength:16,showCount:!0,placeholder:"vivek_chaudhary"}),(0,f.jsx)(yl,{label:"OTP",allowed:"digits",maxLength:6,showCount:!0,placeholder:"123456",startIcon:(0,f.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-4","aria-hidden":"true",children:[(0,f.jsx)("rect",{x:"4",y:"10",width:"16",height:"10",rx:"2"}),(0,f.jsx)("path",{d:"M8 10V7a4 4 0 0 1 8 0v3"})]})}),(0,f.jsx)(yl,{label:"Search invoices",clearable:!0,placeholder:"INV-2041",defaultValue:"INV-2041"}),(0,f.jsx)(yl,{label:"GSTIN",error:"Enter a valid 15-character GSTIN",defaultValue:"24ABCDE",className:"sm:col-span-2"})]})}function kT(){return(0,f.jsxs)("div",{className:"grid max-w-2xl gap-5 sm:grid-cols-2",children:[(0,f.jsx)(va,{label:"Quantity",min:1,max:99,stepper:!0,defaultValue:4,hint:"Integers only, 1 to 99"}),(0,f.jsx)(va,{label:"Weight",decimals:2,suffix:"kg",thousandSeparator:!0,defaultValue:1250.5}),(0,f.jsx)(va,{label:"Discount",decimals:1,max:100,suffix:"%",defaultValue:12.5}),(0,f.jsx)(va,{label:"Adjustment",allowNegative:!0,defaultValue:-250,hint:"Negatives allowed"}),(0,f.jsx)(va,{label:"Units sold",thousandSeparator:!0,defaultValue:1245678,className:"sm:col-span-2",hint:"Grouped while blurred: 12,45,678"})]})}function RT(){return(0,f.jsxs)("div",{className:"grid max-w-2xl gap-5 sm:grid-cols-2",children:[(0,f.jsx)(Ho,{label:"Invoice amount",defaultValue:124e3}),(0,f.jsx)(Ho,{label:"Advance received",defaultValue:42500.5}),(0,f.jsx)(Ho,{label:"Adjustment",allowNegative:!0,defaultValue:-1500,hint:"Refunds can be negative"}),(0,f.jsx)(Ho,{label:"Budget",symbol:"$",decimals:2,defaultValue:9800,hint:"Any symbol"})]})}function ET(){return(0,f.jsxs)("div",{className:"grid max-w-2xl gap-5 sm:grid-cols-2",children:[(0,f.jsx)(Gs,{label:"Mobile number",defaultValue:"9876543210",hint:"Digits only, grouped as you type"}),(0,f.jsx)(Gs,{label:"Alternate number",countryCode:"+971",placeholder:"50 123 4567"}),(0,f.jsx)(Gs,{label:"Invalid example",error:"Enter a 10-digit mobile number",defaultValue:"98765",className:"sm:col-span-2"})]})}function AT(){return(0,f.jsxs)("div",{className:"grid max-w-2xl gap-6 sm:grid-cols-2",children:[(0,f.jsx)(Tp,{label:"Password",showStrength:!0,defaultValue:"Vrusha2026!",autoComplete:"new-password"}),(0,f.jsx)(Tp,{label:"Confirm password",error:"Passwords do not match",defaultValue:"vrusha2026"})]})}function DT(){return(0,f.jsxs)("div",{className:"flex flex-wrap items-center gap-4",children:[(0,f.jsx)(Lo,{trigger:(0,f.jsxs)(Re,{variant:"outline",size:"sm",children:["Row actions",(0,f.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-3.5","aria-hidden":"true",children:(0,f.jsx)("path",{d:"m6 9 6 6 6-6"})})]}),sections:[{heading:"Document",items:[{label:"View",onClick:()=>{}},{label:"Edit",onClick:()=>{},shortcut:"\u2318E"},{label:"Duplicate",onClick:()=>{},disabled:!0}]},{items:[{label:"Archive",onClick:()=>{}},{label:"Delete",onClick:()=>{},danger:!0,separatorBefore:!0}]}]}),(0,f.jsx)(Lo,{align:"start",items:[{label:"Export CSV",onClick:()=>{}},{label:"Export PDF",onClick:()=>{}},{label:"Print",onClick:()=>{},separatorBefore:!0}],trigger:(0,f.jsx)(Re,{variant:"ghost",size:"sm",children:"Export"})})]})}var zT=[{id:"INV-2041",client:"Meridian Retail",amount:124e3,due:"2026-10-12",status:"Paid"},{id:"INV-2042",client:"Kavya Textiles",amount:86500,due:"2026-10-18",status:"Pending"},{id:"INV-2043",client:"Orbit Logistics",amount:21e4,due:"2026-10-21",status:"Paid"},{id:"INV-2044",client:"Sunrise Foods",amount:42e3,due:"2026-09-30",status:"Overdue"},{id:"INV-2045",client:"Anand Motors",amount:318500,due:"2026-11-02",status:"Pending"},{id:"INV-2046",client:"Prakash Pharma",amount:74500,due:"2026-10-28",status:"Paid"},{id:"INV-2047",client:"Nair Interiors",amount:156e3,due:"2026-10-05",status:"Overdue"}],MT=[{key:"id",header:"Invoice",sortable:!0,className:"font-mono text-xs"},{key:"client",header:"Client",sortable:!0},{key:"amount",header:"Amount",type:"currency",align:"right",sortable:!0},{key:"due",header:"Due",type:"date",hideBelow:"md",sortable:!0},{key:"status",header:"Status",type:"badge",badgeTones:{Paid:"success",Pending:"warning",Overdue:"danger"}}];function OT(){let[e,n]=oy.useState(!1);return(0,f.jsxs)("div",{className:"space-y-4",children:[(0,f.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,f.jsx)(Re,{size:"sm",variant:"outline",onClick:()=>n(t=>!t),children:e?"Show rows":"Show loading state"}),(0,f.jsx)("span",{className:"text-xs text-[var(--muted)]",children:"Columns, rows and row actions all come from props."})]}),(0,f.jsx)(Yb,{columns:MT,data:zT,rowKey:"id",caption:"Invoices raised in October 2026.",sortable:!0,pageSize:5,loading:e,empty:"No invoices match this filter.",actions:[{label:"View",onClick:()=>{}},{label:"Edit",onClick:()=>{}},{label:"Delete",onClick:()=>{},danger:!0}]})]})}var BT={button:oT,badge:iT,card:sT,alert:uT,avatar:cT,separator:dT,input:pT,textarea:fT,select:mT,switch:gT,checkbox:vT,label:hT,accordion:bT,tabs:yT,dialog:xT,tooltip:wT,table:TT,progress:NT,skeleton:ST,"text-input":CT,"number-input":kT,"currency-input":RT,"phone-input":ET,"password-input":AT,"dropdown-menu":DT,"data-table":OT};function Tl({slug:e}){let n=BT[e];return n?(0,f.jsx)(n,{}):(0,f.jsx)("p",{className:"text-sm text-[var(--muted)]",children:"No preview for this component yet \u2014 read the code tab for the full API."})}var pe=C(E());function Qo({children:e,className:n="",label:t="Preview"}){return(0,pe.jsxs)("div",{className:"overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]",children:[(0,pe.jsxs)("div",{className:"flex items-center justify-between border-b border-[var(--border)] px-4 py-2",children:[(0,pe.jsx)("span",{className:"text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:t}),(0,pe.jsxs)("span",{className:"flex items-center gap-1.5","aria-hidden":"true",children:[(0,pe.jsx)("span",{className:"size-2 rounded-full bg-[var(--danger)]/50"}),(0,pe.jsx)("span",{className:"size-2 rounded-full bg-[var(--warning)]/50"}),(0,pe.jsx)("span",{className:"size-2 rounded-full bg-[var(--success)]/50"})]})]}),(0,pe.jsx)("div",{className:["bg-dot-pattern relative p-6 sm:p-8",n].filter(Boolean).join(" "),children:e})]})}function iy({rows:e}){return(0,pe.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,pe.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,pe.jsx)("thead",{children:(0,pe.jsxs)("tr",{className:"bg-[var(--surface-muted)]/60",children:[(0,pe.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:"Prop"}),(0,pe.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:"Type"}),(0,pe.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:"Default"}),(0,pe.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:"Description"})]})}),(0,pe.jsx)("tbody",{className:"divide-y divide-[var(--border)]",children:e.map(n=>(0,pe.jsxs)("tr",{children:[(0,pe.jsx)("td",{className:"whitespace-nowrap px-4 py-3 font-mono text-xs text-[var(--foreground)]",children:n.name}),(0,pe.jsx)("td",{className:"px-4 py-3 font-mono text-xs text-[var(--primary)]",children:n.type}),(0,pe.jsx)("td",{className:"whitespace-nowrap px-4 py-3 font-mono text-xs text-[var(--muted)]",children:n.defaultValue??"\u2014"}),(0,pe.jsx)("td",{className:"px-4 py-3 text-[var(--muted-foreground)]",children:n.description})]},n.name))})]})})}var sy={accordion:{tsx:`'use client';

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
`,tsxFile:"components/ui/badge.tsx",jsxFile:"lib/generated/js/badge.jsx",angularFile:"registry/angular/badge.component.ts"},button:{tsx:`import * as React from 'react';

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
const base = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50";
const variants = {
  primary: "bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-blue-600 shadow-md shadow-[var(--primary)]/25",
  secondary: "bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:bg-sky-600 shadow-md",
  outline: "border-2 border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--surface-muted)] hover:border-[var(--primary)]/40",
  ghost: "text-[var(--foreground)] hover:bg-[var(--surface-muted)]",
  accent: "bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-teal-600 shadow-md",
  danger: "bg-[var(--danger)] text-white hover:opacity-90 shadow-md"
};
const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg font-bold"
};
function buttonStyles(variant = "primary", size = "md", className = "") {
  return [base, variants[variant], sizes[size], className].filter(Boolean).join(" ");
}
function Button({
  variant = "primary",
  size = "md",
  loading = false,
  className = "",
  children,
  disabled,
  ...props
}) {
  return <button
    className={buttonStyles(variant, size, className)}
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
const surface = "rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm";
function Card({ interactive = false, className = "", ...props }) {
  return <div
    className={[
      surface,
      interactive ? "transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-md" : "",
      className
    ].filter(Boolean).join(" ")}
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
`,tsxFile:"components/ui/checkbox.tsx",jsxFile:"lib/generated/js/checkbox.jsx",angularFile:"registry/angular/checkbox.component.ts"},"currency-input":{tsx:`'use client';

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
`,tsxFile:"components/ui/dropdown-menu.tsx",jsxFile:"lib/generated/js/dropdown-menu.jsx",angularFile:"registry/angular/dropdown-menu.component.ts"},input:{tsx:`import * as React from 'react';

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
const field = "w-full rounded-xl border bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-60";
function Input({
  invalid = false,
  startIcon,
  endIcon,
  className = "",
  ...props
}) {
  const tone = invalid ? "border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30" : "border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30";
  const input = <input
    aria-invalid={invalid || void 0}
    className={[
      field,
      tone,
      startIcon ? "pl-10" : "",
      endIcon ? "pr-10" : "",
      className
    ].filter(Boolean).join(" ")}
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
`,tsxFile:"components/ui/phone-input.tsx",jsxFile:"lib/generated/js/phone-input.jsx",angularFile:"registry/angular/phone-input.component.ts"},progress:{tsx:`import * as React from 'react';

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
`,tsxFile:"components/ui/tabs.tsx",jsxFile:"lib/generated/js/tabs.jsx",angularFile:"registry/angular/tabs.component.ts"},"text-input":{tsx:`'use client';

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
`,tsxFile:"components/ui/tooltip.tsx",jsxFile:"lib/generated/js/tooltip.jsx",angularFile:"registry/angular/tooltip.directive.ts"}};var wa={readme:`# UI Farm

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
`};var Rp={dark:[{name:"--background",value:"#020817"},{name:"--foreground",value:"#f8fafc"},{name:"--surface",value:"#0f172a"},{name:"--surface-muted",value:"#1e293b"},{name:"--surface-raised",value:"#1e293b"},{name:"--border",value:"rgba(148, 163, 184, 0.15)"},{name:"--border-strong",value:"rgba(148, 163, 184, 0.3)"},{name:"--primary",value:"#3b82f6"},{name:"--primary-foreground",value:"#020817"},{name:"--secondary",value:"#0ea5e9"},{name:"--secondary-foreground",value:"#020817"},{name:"--accent",value:"#14b8a6"},{name:"--accent-foreground",value:"#020817"},{name:"--muted",value:"#94a3b8"},{name:"--muted-foreground",value:"#cbd5e1"},{name:"--danger",value:"#ef4444"},{name:"--success",value:"#22c55e"},{name:"--warning",value:"#f59e0b"},{name:"--ring",value:"#3b82f6"},{name:"--overlay",value:"rgba(2, 8, 23, 0.7)"},{name:"--chart-1",value:"#3b82f6"},{name:"--chart-2",value:"#14b8a6"},{name:"--chart-3",value:"#f59e0b"},{name:"--chart-4",value:"#a855f7"},{name:"--chart-5",value:"#f43f5e"},{name:"--radius-xs",value:"0.375rem"},{name:"--radius-sm",value:"0.5rem"},{name:"--radius-md",value:"0.75rem"},{name:"--radius-lg",value:"1rem"},{name:"--radius-xl",value:"1.5rem"},{name:"--shadow-sm",value:"0 1px 2px 0 rgb(0 0 0 / 0.05)"},{name:"--shadow-md",value:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)"},{name:"--shadow-lg",value:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)"},{name:"--shadow-glow",value:"0 4px 14px 0 rgb(59 130 246 / 0.39)"},{name:"--density",value:"1"},{name:"--motion-fast",value:"120ms"},{name:"--motion-base",value:"200ms"}],light:[{name:"--background",value:"#ffffff"},{name:"--foreground",value:"#0f172a"},{name:"--surface",value:"#f8fafc"},{name:"--surface-muted",value:"#f1f5f9"},{name:"--surface-raised",value:"#ffffff"},{name:"--border",value:"rgba(15, 23, 42, 0.1)"},{name:"--border-strong",value:"rgba(15, 23, 42, 0.2)"},{name:"--primary",value:"#2563eb"},{name:"--primary-foreground",value:"#ffffff"},{name:"--secondary",value:"#0369a1"},{name:"--secondary-foreground",value:"#ffffff"},{name:"--accent",value:"#0f766e"},{name:"--accent-foreground",value:"#ffffff"},{name:"--muted",value:"#64748b"},{name:"--muted-foreground",value:"#475569"},{name:"--danger",value:"#dc2626"},{name:"--success",value:"#15803d"},{name:"--warning",value:"#b45309"},{name:"--ring",value:"#2563eb"},{name:"--overlay",value:"rgba(15, 23, 42, 0.4)"},{name:"--chart-1",value:"#2563eb"},{name:"--chart-2",value:"#0d9488"},{name:"--chart-3",value:"#d97706"},{name:"--chart-4",value:"#9333ea"},{name:"--chart-5",value:"#e11d48"},{name:"--shadow-glow",value:"0 4px 14px 0 rgb(37 99 235 / 0.28)"}]};var Ee={commit:"ff0ceca",builtAt:"2026-12-26T06:08:19.216Z",components:26,files:{tsx:26,jsx:26,angular:26,total:78},ejs:16,categories:26};var sr=C(pr(),1);function zp(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var or=zp();function my(e){or=e}var Ko={exec:()=>null};function P(e,n=""){let t=typeof e=="string"?e:e.source,a={replace:(r,l)=>{let o=typeof l=="string"?l:l.source;return o=o.replace(an.caret,"$1"),t=t.replace(r,o),a},getRegex:()=>new RegExp(t,n)};return a}var an={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceTabs:/^\t+/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] /,listReplaceTask:/^\[[ xX]\] +/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,unescapeTest:/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>new RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}#`),htmlBeginRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}<(?:[a-z].*>|!--)`,"i")},VT=/^(?:[ \t]*(?:\n|$))+/,IT=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,UT=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,Jo=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,qT=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,Mp=/(?:[*+-]|\d{1,9}[.)])/,gy=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,hy=P(gy).replace(/bull/g,Mp).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),GT=P(gy).replace(/bull/g,Mp).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),Op=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,YT=/^[^\n]+/,Bp=/(?!\s*\])(?:\\.|[^\[\]\\])+/,ZT=P(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",Bp).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),QT=P(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,Mp).getRegex(),nu="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",_p=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,XT=P("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",_p).replace("tag",nu).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),vy=P(Op).replace("hr",Jo).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",nu).getRegex(),FT=P(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",vy).getRegex(),jp={blockquote:FT,code:IT,def:ZT,fences:UT,heading:qT,hr:Jo,html:XT,lheading:hy,list:QT,newline:VT,paragraph:vy,table:Ko,text:YT},uy=P("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",Jo).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",nu).getRegex(),KT={...jp,lheading:GT,table:uy,paragraph:P(Op).replace("hr",Jo).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",uy).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",nu).getRegex()},JT={...jp,html:P(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",_p).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:Ko,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:P(Op).replace("hr",Jo).replace("heading",` *#{1,6} *[^
]`).replace("lheading",hy).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},PT=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,$T=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,by=/^( {2,}|\\)\n(?!\s*$)/,WT=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,tu=/[\p{P}\p{S}]/u,Hp=/[\s\p{P}\p{S}]/u,yy=/[^\s\p{P}\p{S}]/u,e2=P(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,Hp).getRegex(),xy=/(?!~)[\p{P}\p{S}]/u,n2=/(?!~)[\s\p{P}\p{S}]/u,t2=/(?:[^\s\p{P}\p{S}]|~)/u,a2=/\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g,wy=/^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/,r2=P(wy,"u").replace(/punct/g,tu).getRegex(),l2=P(wy,"u").replace(/punct/g,xy).getRegex(),Ty="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",o2=P(Ty,"gu").replace(/notPunctSpace/g,yy).replace(/punctSpace/g,Hp).replace(/punct/g,tu).getRegex(),i2=P(Ty,"gu").replace(/notPunctSpace/g,t2).replace(/punctSpace/g,n2).replace(/punct/g,xy).getRegex(),s2=P("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,yy).replace(/punctSpace/g,Hp).replace(/punct/g,tu).getRegex(),u2=P(/\\(punct)/,"gu").replace(/punct/g,tu).getRegex(),c2=P(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),d2=P(_p).replace("(?:-->|$)","-->").getRegex(),p2=P("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",d2).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),$s=/(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,f2=P(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label",$s).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),Ny=P(/^!?\[(label)\]\[(ref)\]/).replace("label",$s).replace("ref",Bp).getRegex(),Sy=P(/^!?\[(ref)\](?:\[\])?/).replace("ref",Bp).getRegex(),m2=P("reflink|nolink(?!\\()","g").replace("reflink",Ny).replace("nolink",Sy).getRegex(),Lp={_backpedal:Ko,anyPunctuation:u2,autolink:c2,blockSkip:a2,br:by,code:$T,del:Ko,emStrongLDelim:r2,emStrongRDelimAst:o2,emStrongRDelimUnd:s2,escape:PT,link:f2,nolink:Sy,punctuation:e2,reflink:Ny,reflinkSearch:m2,tag:p2,text:WT,url:Ko},g2={...Lp,link:P(/^!?\[(label)\]\((.*?)\)/).replace("label",$s).getRegex(),reflink:P(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",$s).getRegex()},Ep={...Lp,emStrongRDelimAst:i2,emStrongLDelim:l2,url:P(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,"i").replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,text:/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/},h2={...Ep,br:P(by).replace("{2,}","*").getRegex(),text:P(Ep.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},Js={normal:jp,gfm:KT,pedantic:JT},Xo={normal:Lp,gfm:Ep,breaks:h2,pedantic:g2},v2={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},cy=e=>v2[e];function pt(e,n){if(n){if(an.escapeTest.test(e))return e.replace(an.escapeReplace,cy)}else if(an.escapeTestNoEncode.test(e))return e.replace(an.escapeReplaceNoEncode,cy);return e}function dy(e){try{e=encodeURI(e).replace(an.percentDecode,"%")}catch{return null}return e}function py(e,n){let t=e.replace(an.findPipe,(l,o,i)=>{let s=!1,u=o;for(;--u>=0&&i[u]==="\\";)s=!s;return s?"|":" |"}),a=t.split(an.splitPipe),r=0;if(a[0].trim()||a.shift(),a.length>0&&!a.at(-1)?.trim()&&a.pop(),n)if(a.length>n)a.splice(n);else for(;a.length<n;)a.push("");for(;r<a.length;r++)a[r]=a[r].trim().replace(an.slashPipe,"|");return a}function Fo(e,n,t){let a=e.length;if(a===0)return"";let r=0;for(;r<a;){let l=e.charAt(a-r-1);if(l===n&&!t)r++;else if(l!==n&&t)r++;else break}return e.slice(0,a-r)}function b2(e,n){if(e.indexOf(n[1])===-1)return-1;let t=0;for(let a=0;a<e.length;a++)if(e[a]==="\\")a++;else if(e[a]===n[0])t++;else if(e[a]===n[1]&&(t--,t<0))return a;return t>0?-2:-1}function fy(e,n,t,a,r){let l=n.href,o=n.title||null,i=e[1].replace(r.other.outputLinkReplace,"$1");a.state.inLink=!0;let s={type:e[0].charAt(0)==="!"?"image":"link",raw:t,href:l,title:o,text:i,tokens:a.inlineTokens(i)};return a.state.inLink=!1,s}function y2(e,n,t){let a=e.match(t.other.indentCodeCompensation);if(a===null)return n;let r=a[1];return n.split(`
`).map(l=>{let o=l.match(t.other.beginningSpace);if(o===null)return l;let[i]=o;return i.length>=r.length?l.slice(r.length):l}).join(`
`)}var Ws=class{options;rules;lexer;constructor(e){this.options=e||or}space(e){let n=this.rules.block.newline.exec(e);if(n&&n[0].length>0)return{type:"space",raw:n[0]}}code(e){let n=this.rules.block.code.exec(e);if(n){let t=n[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:n[0],codeBlockStyle:"indented",text:this.options.pedantic?t:Fo(t,`
`)}}}fences(e){let n=this.rules.block.fences.exec(e);if(n){let t=n[0],a=y2(t,n[3]||"",this.rules);return{type:"code",raw:t,lang:n[2]?n[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):n[2],text:a}}}heading(e){let n=this.rules.block.heading.exec(e);if(n){let t=n[2].trim();if(this.rules.other.endingHash.test(t)){let a=Fo(t,"#");(this.options.pedantic||!a||this.rules.other.endingSpaceChar.test(a))&&(t=a.trim())}return{type:"heading",raw:n[0],depth:n[1].length,text:t,tokens:this.lexer.inline(t)}}}hr(e){let n=this.rules.block.hr.exec(e);if(n)return{type:"hr",raw:Fo(n[0],`
`)}}blockquote(e){let n=this.rules.block.blockquote.exec(e);if(n){let t=Fo(n[0],`
`).split(`
`),a="",r="",l=[];for(;t.length>0;){let o=!1,i=[],s;for(s=0;s<t.length;s++)if(this.rules.other.blockquoteStart.test(t[s]))i.push(t[s]),o=!0;else if(!o)i.push(t[s]);else break;t=t.slice(s);let u=i.join(`
`),d=u.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");a=a?`${a}
${u}`:u,r=r?`${r}
${d}`:d;let v=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(d,l,!0),this.lexer.state.top=v,t.length===0)break;let p=l.at(-1);if(p?.type==="code")break;if(p?.type==="blockquote"){let h=p,x=h.raw+`
`+t.join(`
`),w=this.blockquote(x);l[l.length-1]=w,a=a.substring(0,a.length-h.raw.length)+w.raw,r=r.substring(0,r.length-h.text.length)+w.text;break}else if(p?.type==="list"){let h=p,x=h.raw+`
`+t.join(`
`),w=this.list(x);l[l.length-1]=w,a=a.substring(0,a.length-p.raw.length)+w.raw,r=r.substring(0,r.length-h.raw.length)+w.raw,t=x.substring(l.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:a,tokens:l,text:r}}}list(e){let n=this.rules.block.list.exec(e);if(n){let t=n[1].trim(),a=t.length>1,r={type:"list",raw:"",ordered:a,start:a?+t.slice(0,-1):"",loose:!1,items:[]};t=a?`\\d{1,9}\\${t.slice(-1)}`:`\\${t}`,this.options.pedantic&&(t=a?t:"[*+-]");let l=this.rules.other.listItemRegex(t),o=!1;for(;e;){let s=!1,u="",d="";if(!(n=l.exec(e))||this.rules.block.hr.test(e))break;u=n[0],e=e.substring(u.length);let v=n[2].split(`
`,1)[0].replace(this.rules.other.listReplaceTabs,g=>" ".repeat(3*g.length)),p=e.split(`
`,1)[0],h=!v.trim(),x=0;if(this.options.pedantic?(x=2,d=v.trimStart()):h?x=n[1].length+1:(x=n[2].search(this.rules.other.nonSpaceChar),x=x>4?1:x,d=v.slice(x),x+=n[1].length),h&&this.rules.other.blankLine.test(p)&&(u+=p+`
`,e=e.substring(p.length+1),s=!0),!s){let g=this.rules.other.nextBulletRegex(x),m=this.rules.other.hrRegex(x),b=this.rules.other.fencesBeginRegex(x),y=this.rules.other.headingBeginRegex(x),N=this.rules.other.htmlBeginRegex(x);for(;e;){let D=e.split(`
`,1)[0],S;if(p=D,this.options.pedantic?(p=p.replace(this.rules.other.listReplaceNesting,"  "),S=p):S=p.replace(this.rules.other.tabCharGlobal,"    "),b.test(p)||y.test(p)||N.test(p)||g.test(p)||m.test(p))break;if(S.search(this.rules.other.nonSpaceChar)>=x||!p.trim())d+=`
`+S.slice(x);else{if(h||v.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||b.test(v)||y.test(v)||m.test(v))break;d+=`
`+p}!h&&!p.trim()&&(h=!0),u+=D+`
`,e=e.substring(D.length+1),v=S.slice(x)}}r.loose||(o?r.loose=!0:this.rules.other.doubleBlankLine.test(u)&&(o=!0));let w=null,k;this.options.gfm&&(w=this.rules.other.listIsTask.exec(d),w&&(k=w[0]!=="[ ] ",d=d.replace(this.rules.other.listReplaceTask,""))),r.items.push({type:"list_item",raw:u,task:!!w,checked:k,loose:!1,text:d,tokens:[]}),r.raw+=u}let i=r.items.at(-1);if(i)i.raw=i.raw.trimEnd(),i.text=i.text.trimEnd();else return;r.raw=r.raw.trimEnd();for(let s=0;s<r.items.length;s++)if(this.lexer.state.top=!1,r.items[s].tokens=this.lexer.blockTokens(r.items[s].text,[]),!r.loose){let u=r.items[s].tokens.filter(v=>v.type==="space"),d=u.length>0&&u.some(v=>this.rules.other.anyLine.test(v.raw));r.loose=d}if(r.loose)for(let s=0;s<r.items.length;s++)r.items[s].loose=!0;return r}}html(e){let n=this.rules.block.html.exec(e);if(n)return{type:"html",block:!0,raw:n[0],pre:n[1]==="pre"||n[1]==="script"||n[1]==="style",text:n[0]}}def(e){let n=this.rules.block.def.exec(e);if(n){let t=n[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),a=n[2]?n[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",r=n[3]?n[3].substring(1,n[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):n[3];return{type:"def",tag:t,raw:n[0],href:a,title:r}}}table(e){let n=this.rules.block.table.exec(e);if(!n||!this.rules.other.tableDelimiter.test(n[2]))return;let t=py(n[1]),a=n[2].replace(this.rules.other.tableAlignChars,"").split("|"),r=n[3]?.trim()?n[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],l={type:"table",raw:n[0],header:[],align:[],rows:[]};if(t.length===a.length){for(let o of a)this.rules.other.tableAlignRight.test(o)?l.align.push("right"):this.rules.other.tableAlignCenter.test(o)?l.align.push("center"):this.rules.other.tableAlignLeft.test(o)?l.align.push("left"):l.align.push(null);for(let o=0;o<t.length;o++)l.header.push({text:t[o],tokens:this.lexer.inline(t[o]),header:!0,align:l.align[o]});for(let o of r)l.rows.push(py(o,l.header.length).map((i,s)=>({text:i,tokens:this.lexer.inline(i),header:!1,align:l.align[s]})));return l}}lheading(e){let n=this.rules.block.lheading.exec(e);if(n)return{type:"heading",raw:n[0],depth:n[2].charAt(0)==="="?1:2,text:n[1],tokens:this.lexer.inline(n[1])}}paragraph(e){let n=this.rules.block.paragraph.exec(e);if(n){let t=n[1].charAt(n[1].length-1)===`
`?n[1].slice(0,-1):n[1];return{type:"paragraph",raw:n[0],text:t,tokens:this.lexer.inline(t)}}}text(e){let n=this.rules.block.text.exec(e);if(n)return{type:"text",raw:n[0],text:n[0],tokens:this.lexer.inline(n[0])}}escape(e){let n=this.rules.inline.escape.exec(e);if(n)return{type:"escape",raw:n[0],text:n[1]}}tag(e){let n=this.rules.inline.tag.exec(e);if(n)return!this.lexer.state.inLink&&this.rules.other.startATag.test(n[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(n[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(n[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(n[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:n[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:n[0]}}link(e){let n=this.rules.inline.link.exec(e);if(n){let t=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(t)){if(!this.rules.other.endAngleBracket.test(t))return;let l=Fo(t.slice(0,-1),"\\");if((t.length-l.length)%2===0)return}else{let l=b2(n[2],"()");if(l===-2)return;if(l>-1){let i=(n[0].indexOf("!")===0?5:4)+n[1].length+l;n[2]=n[2].substring(0,l),n[0]=n[0].substring(0,i).trim(),n[3]=""}}let a=n[2],r="";if(this.options.pedantic){let l=this.rules.other.pedanticHrefTitle.exec(a);l&&(a=l[1],r=l[3])}else r=n[3]?n[3].slice(1,-1):"";return a=a.trim(),this.rules.other.startAngleBracket.test(a)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(t)?a=a.slice(1):a=a.slice(1,-1)),fy(n,{href:a&&a.replace(this.rules.inline.anyPunctuation,"$1"),title:r&&r.replace(this.rules.inline.anyPunctuation,"$1")},n[0],this.lexer,this.rules)}}reflink(e,n){let t;if((t=this.rules.inline.reflink.exec(e))||(t=this.rules.inline.nolink.exec(e))){let a=(t[2]||t[1]).replace(this.rules.other.multipleSpaceGlobal," "),r=n[a.toLowerCase()];if(!r){let l=t[0].charAt(0);return{type:"text",raw:l,text:l}}return fy(t,r,t[0],this.lexer,this.rules)}}emStrong(e,n,t=""){let a=this.rules.inline.emStrongLDelim.exec(e);if(!a||a[3]&&t.match(this.rules.other.unicodeAlphaNumeric))return;if(!(a[1]||a[2]||"")||!t||this.rules.inline.punctuation.exec(t)){let l=[...a[0]].length-1,o,i,s=l,u=0,d=a[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(d.lastIndex=0,n=n.slice(-1*e.length+l);(a=d.exec(n))!=null;){if(o=a[1]||a[2]||a[3]||a[4]||a[5]||a[6],!o)continue;if(i=[...o].length,a[3]||a[4]){s+=i;continue}else if((a[5]||a[6])&&l%3&&!((l+i)%3)){u+=i;continue}if(s-=i,s>0)continue;i=Math.min(i,i+s+u);let v=[...a[0]][0].length,p=e.slice(0,l+a.index+v+i);if(Math.min(l,i)%2){let x=p.slice(1,-1);return{type:"em",raw:p,text:x,tokens:this.lexer.inlineTokens(x)}}let h=p.slice(2,-2);return{type:"strong",raw:p,text:h,tokens:this.lexer.inlineTokens(h)}}}}codespan(e){let n=this.rules.inline.code.exec(e);if(n){let t=n[2].replace(this.rules.other.newLineCharGlobal," "),a=this.rules.other.nonSpaceChar.test(t),r=this.rules.other.startingSpaceChar.test(t)&&this.rules.other.endingSpaceChar.test(t);return a&&r&&(t=t.substring(1,t.length-1)),{type:"codespan",raw:n[0],text:t}}}br(e){let n=this.rules.inline.br.exec(e);if(n)return{type:"br",raw:n[0]}}del(e){let n=this.rules.inline.del.exec(e);if(n)return{type:"del",raw:n[0],text:n[2],tokens:this.lexer.inlineTokens(n[2])}}autolink(e){let n=this.rules.inline.autolink.exec(e);if(n){let t,a;return n[2]==="@"?(t=n[1],a="mailto:"+t):(t=n[1],a=t),{type:"link",raw:n[0],text:t,href:a,tokens:[{type:"text",raw:t,text:t}]}}}url(e){let n;if(n=this.rules.inline.url.exec(e)){let t,a;if(n[2]==="@")t=n[0],a="mailto:"+t;else{let r;do r=n[0],n[0]=this.rules.inline._backpedal.exec(n[0])?.[0]??"";while(r!==n[0]);t=n[0],n[1]==="www."?a="http://"+n[0]:a=n[0]}return{type:"link",raw:n[0],text:t,href:a,tokens:[{type:"text",raw:t,text:t}]}}}inlineText(e){let n=this.rules.inline.text.exec(e);if(n){let t=this.lexer.state.inRawBlock;return{type:"text",raw:n[0],text:n[0],escaped:t}}}},Bt=class Ap{tokens;options;state;tokenizer;inlineQueue;constructor(n){this.tokens=[],this.tokens.links=Object.create(null),this.options=n||or,this.options.tokenizer=this.options.tokenizer||new Ws,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};let t={other:an,block:Js.normal,inline:Xo.normal};this.options.pedantic?(t.block=Js.pedantic,t.inline=Xo.pedantic):this.options.gfm&&(t.block=Js.gfm,this.options.breaks?t.inline=Xo.breaks:t.inline=Xo.gfm),this.tokenizer.rules=t}static get rules(){return{block:Js,inline:Xo}}static lex(n,t){return new Ap(t).lex(n)}static lexInline(n,t){return new Ap(t).inlineTokens(n)}lex(n){n=n.replace(an.carriageReturn,`
`),this.blockTokens(n,this.tokens);for(let t=0;t<this.inlineQueue.length;t++){let a=this.inlineQueue[t];this.inlineTokens(a.src,a.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(n,t=[],a=!1){for(this.options.pedantic&&(n=n.replace(an.tabCharGlobal,"    ").replace(an.spaceLine,""));n;){let r;if(this.options.extensions?.block?.some(o=>(r=o.call({lexer:this},n,t))?(n=n.substring(r.raw.length),t.push(r),!0):!1))continue;if(r=this.tokenizer.space(n)){n=n.substring(r.raw.length);let o=t.at(-1);r.raw.length===1&&o!==void 0?o.raw+=`
`:t.push(r);continue}if(r=this.tokenizer.code(n)){n=n.substring(r.raw.length);let o=t.at(-1);o?.type==="paragraph"||o?.type==="text"?(o.raw+=`
`+r.raw,o.text+=`
`+r.text,this.inlineQueue.at(-1).src=o.text):t.push(r);continue}if(r=this.tokenizer.fences(n)){n=n.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.heading(n)){n=n.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.hr(n)){n=n.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.blockquote(n)){n=n.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.list(n)){n=n.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.html(n)){n=n.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.def(n)){n=n.substring(r.raw.length);let o=t.at(-1);o?.type==="paragraph"||o?.type==="text"?(o.raw+=`
`+r.raw,o.text+=`
`+r.raw,this.inlineQueue.at(-1).src=o.text):this.tokens.links[r.tag]||(this.tokens.links[r.tag]={href:r.href,title:r.title});continue}if(r=this.tokenizer.table(n)){n=n.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.lheading(n)){n=n.substring(r.raw.length),t.push(r);continue}let l=n;if(this.options.extensions?.startBlock){let o=1/0,i=n.slice(1),s;this.options.extensions.startBlock.forEach(u=>{s=u.call({lexer:this},i),typeof s=="number"&&s>=0&&(o=Math.min(o,s))}),o<1/0&&o>=0&&(l=n.substring(0,o+1))}if(this.state.top&&(r=this.tokenizer.paragraph(l))){let o=t.at(-1);a&&o?.type==="paragraph"?(o.raw+=`
`+r.raw,o.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=o.text):t.push(r),a=l.length!==n.length,n=n.substring(r.raw.length);continue}if(r=this.tokenizer.text(n)){n=n.substring(r.raw.length);let o=t.at(-1);o?.type==="text"?(o.raw+=`
`+r.raw,o.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=o.text):t.push(r);continue}if(n){let o="Infinite loop on byte: "+n.charCodeAt(0);if(this.options.silent){console.error(o);break}else throw new Error(o)}}return this.state.top=!0,t}inline(n,t=[]){return this.inlineQueue.push({src:n,tokens:t}),t}inlineTokens(n,t=[]){let a=n,r=null;if(this.tokens.links){let i=Object.keys(this.tokens.links);if(i.length>0)for(;(r=this.tokenizer.rules.inline.reflinkSearch.exec(a))!=null;)i.includes(r[0].slice(r[0].lastIndexOf("[")+1,-1))&&(a=a.slice(0,r.index)+"["+"a".repeat(r[0].length-2)+"]"+a.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(r=this.tokenizer.rules.inline.anyPunctuation.exec(a))!=null;)a=a.slice(0,r.index)+"++"+a.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;(r=this.tokenizer.rules.inline.blockSkip.exec(a))!=null;)a=a.slice(0,r.index)+"["+"a".repeat(r[0].length-2)+"]"+a.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);let l=!1,o="";for(;n;){l||(o=""),l=!1;let i;if(this.options.extensions?.inline?.some(u=>(i=u.call({lexer:this},n,t))?(n=n.substring(i.raw.length),t.push(i),!0):!1))continue;if(i=this.tokenizer.escape(n)){n=n.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.tag(n)){n=n.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.link(n)){n=n.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.reflink(n,this.tokens.links)){n=n.substring(i.raw.length);let u=t.at(-1);i.type==="text"&&u?.type==="text"?(u.raw+=i.raw,u.text+=i.text):t.push(i);continue}if(i=this.tokenizer.emStrong(n,a,o)){n=n.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.codespan(n)){n=n.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.br(n)){n=n.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.del(n)){n=n.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.autolink(n)){n=n.substring(i.raw.length),t.push(i);continue}if(!this.state.inLink&&(i=this.tokenizer.url(n))){n=n.substring(i.raw.length),t.push(i);continue}let s=n;if(this.options.extensions?.startInline){let u=1/0,d=n.slice(1),v;this.options.extensions.startInline.forEach(p=>{v=p.call({lexer:this},d),typeof v=="number"&&v>=0&&(u=Math.min(u,v))}),u<1/0&&u>=0&&(s=n.substring(0,u+1))}if(i=this.tokenizer.inlineText(s)){n=n.substring(i.raw.length),i.raw.slice(-1)!=="_"&&(o=i.raw.slice(-1)),l=!0;let u=t.at(-1);u?.type==="text"?(u.raw+=i.raw,u.text+=i.text):t.push(i);continue}if(n){let u="Infinite loop on byte: "+n.charCodeAt(0);if(this.options.silent){console.error(u);break}else throw new Error(u)}}return t}},eu=class{options;parser;constructor(e){this.options=e||or}space(e){return""}code({text:e,lang:n,escaped:t}){let a=(n||"").match(an.notSpaceStart)?.[0],r=e.replace(an.endingNewline,"")+`
`;return a?'<pre><code class="language-'+pt(a)+'">'+(t?r:pt(r,!0))+`</code></pre>
`:"<pre><code>"+(t?r:pt(r,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}heading({tokens:e,depth:n}){return`<h${n}>${this.parser.parseInline(e)}</h${n}>
`}hr(e){return`<hr>
`}list(e){let n=e.ordered,t=e.start,a="";for(let o=0;o<e.items.length;o++){let i=e.items[o];a+=this.listitem(i)}let r=n?"ol":"ul",l=n&&t!==1?' start="'+t+'"':"";return"<"+r+l+`>
`+a+"</"+r+`>
`}listitem(e){let n="";if(e.task){let t=this.checkbox({checked:!!e.checked});e.loose?e.tokens[0]?.type==="paragraph"?(e.tokens[0].text=t+" "+e.tokens[0].text,e.tokens[0].tokens&&e.tokens[0].tokens.length>0&&e.tokens[0].tokens[0].type==="text"&&(e.tokens[0].tokens[0].text=t+" "+pt(e.tokens[0].tokens[0].text),e.tokens[0].tokens[0].escaped=!0)):e.tokens.unshift({type:"text",raw:t+" ",text:t+" ",escaped:!0}):n+=t+" "}return n+=this.parser.parse(e.tokens,!!e.loose),`<li>${n}</li>
`}checkbox({checked:e}){return"<input "+(e?'checked="" ':"")+'disabled="" type="checkbox">'}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let n="",t="";for(let r=0;r<e.header.length;r++)t+=this.tablecell(e.header[r]);n+=this.tablerow({text:t});let a="";for(let r=0;r<e.rows.length;r++){let l=e.rows[r];t="";for(let o=0;o<l.length;o++)t+=this.tablecell(l[o]);a+=this.tablerow({text:t})}return a&&(a=`<tbody>${a}</tbody>`),`<table>
<thead>
`+n+`</thead>
`+a+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let n=this.parser.parseInline(e.tokens),t=e.header?"th":"td";return(e.align?`<${t} align="${e.align}">`:`<${t}>`)+n+`</${t}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${pt(e,!0)}</code>`}br(e){return"<br>"}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:n,tokens:t}){let a=this.parser.parseInline(t),r=dy(e);if(r===null)return a;e=r;let l='<a href="'+e+'"';return n&&(l+=' title="'+pt(n)+'"'),l+=">"+a+"</a>",l}image({href:e,title:n,text:t,tokens:a}){a&&(t=this.parser.parseInline(a,this.parser.textRenderer));let r=dy(e);if(r===null)return pt(t);e=r;let l=`<img src="${e}" alt="${t}"`;return n&&(l+=` title="${pt(n)}"`),l+=">",l}text(e){return"tokens"in e&&e.tokens?this.parser.parseInline(e.tokens):"escaped"in e&&e.escaped?e.text:pt(e.text)}},Vp=class{strong({text:e}){return e}em({text:e}){return e}codespan({text:e}){return e}del({text:e}){return e}html({text:e}){return e}text({text:e}){return e}link({text:e}){return""+e}image({text:e}){return""+e}br(){return""}},_t=class Dp{options;renderer;textRenderer;constructor(n){this.options=n||or,this.options.renderer=this.options.renderer||new eu,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Vp}static parse(n,t){return new Dp(t).parse(n)}static parseInline(n,t){return new Dp(t).parseInline(n)}parse(n,t=!0){let a="";for(let r=0;r<n.length;r++){let l=n[r];if(this.options.extensions?.renderers?.[l.type]){let i=l,s=this.options.extensions.renderers[i.type].call({parser:this},i);if(s!==!1||!["space","hr","heading","code","table","blockquote","list","html","paragraph","text"].includes(i.type)){a+=s||"";continue}}let o=l;switch(o.type){case"space":{a+=this.renderer.space(o);continue}case"hr":{a+=this.renderer.hr(o);continue}case"heading":{a+=this.renderer.heading(o);continue}case"code":{a+=this.renderer.code(o);continue}case"table":{a+=this.renderer.table(o);continue}case"blockquote":{a+=this.renderer.blockquote(o);continue}case"list":{a+=this.renderer.list(o);continue}case"html":{a+=this.renderer.html(o);continue}case"paragraph":{a+=this.renderer.paragraph(o);continue}case"text":{let i=o,s=this.renderer.text(i);for(;r+1<n.length&&n[r+1].type==="text";)i=n[++r],s+=`
`+this.renderer.text(i);t?a+=this.renderer.paragraph({type:"paragraph",raw:s,text:s,tokens:[{type:"text",raw:s,text:s,escaped:!0}]}):a+=s;continue}default:{let i='Token with "'+o.type+'" type was not found.';if(this.options.silent)return console.error(i),"";throw new Error(i)}}}return a}parseInline(n,t=this.renderer){let a="";for(let r=0;r<n.length;r++){let l=n[r];if(this.options.extensions?.renderers?.[l.type]){let i=this.options.extensions.renderers[l.type].call({parser:this},l);if(i!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(l.type)){a+=i||"";continue}}let o=l;switch(o.type){case"escape":{a+=t.text(o);break}case"html":{a+=t.html(o);break}case"link":{a+=t.link(o);break}case"image":{a+=t.image(o);break}case"strong":{a+=t.strong(o);break}case"em":{a+=t.em(o);break}case"codespan":{a+=t.codespan(o);break}case"br":{a+=t.br(o);break}case"del":{a+=t.del(o);break}case"text":{a+=t.text(o);break}default:{let i='Token with "'+o.type+'" type was not found.';if(this.options.silent)return console.error(i),"";throw new Error(i)}}}return a}},Ps=class{options;block;constructor(e){this.options=e||or}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}provideLexer(){return this.block?Bt.lex:Bt.lexInline}provideParser(){return this.block?_t.parse:_t.parseInline}},x2=class{defaults=zp();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=_t;Renderer=eu;TextRenderer=Vp;Lexer=Bt;Tokenizer=Ws;Hooks=Ps;constructor(...e){this.use(...e)}walkTokens(e,n){let t=[];for(let a of e)switch(t=t.concat(n.call(this,a)),a.type){case"table":{let r=a;for(let l of r.header)t=t.concat(this.walkTokens(l.tokens,n));for(let l of r.rows)for(let o of l)t=t.concat(this.walkTokens(o.tokens,n));break}case"list":{let r=a;t=t.concat(this.walkTokens(r.items,n));break}default:{let r=a;this.defaults.extensions?.childTokens?.[r.type]?this.defaults.extensions.childTokens[r.type].forEach(l=>{let o=r[l].flat(1/0);t=t.concat(this.walkTokens(o,n))}):r.tokens&&(t=t.concat(this.walkTokens(r.tokens,n)))}}return t}use(...e){let n=this.defaults.extensions||{renderers:{},childTokens:{}};return e.forEach(t=>{let a={...t};if(a.async=this.defaults.async||a.async||!1,t.extensions&&(t.extensions.forEach(r=>{if(!r.name)throw new Error("extension name required");if("renderer"in r){let l=n.renderers[r.name];l?n.renderers[r.name]=function(...o){let i=r.renderer.apply(this,o);return i===!1&&(i=l.apply(this,o)),i}:n.renderers[r.name]=r.renderer}if("tokenizer"in r){if(!r.level||r.level!=="block"&&r.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let l=n[r.level];l?l.unshift(r.tokenizer):n[r.level]=[r.tokenizer],r.start&&(r.level==="block"?n.startBlock?n.startBlock.push(r.start):n.startBlock=[r.start]:r.level==="inline"&&(n.startInline?n.startInline.push(r.start):n.startInline=[r.start]))}"childTokens"in r&&r.childTokens&&(n.childTokens[r.name]=r.childTokens)}),a.extensions=n),t.renderer){let r=this.defaults.renderer||new eu(this.defaults);for(let l in t.renderer){if(!(l in r))throw new Error(`renderer '${l}' does not exist`);if(["options","parser"].includes(l))continue;let o=l,i=t.renderer[o],s=r[o];r[o]=(...u)=>{let d=i.apply(r,u);return d===!1&&(d=s.apply(r,u)),d||""}}a.renderer=r}if(t.tokenizer){let r=this.defaults.tokenizer||new Ws(this.defaults);for(let l in t.tokenizer){if(!(l in r))throw new Error(`tokenizer '${l}' does not exist`);if(["options","rules","lexer"].includes(l))continue;let o=l,i=t.tokenizer[o],s=r[o];r[o]=(...u)=>{let d=i.apply(r,u);return d===!1&&(d=s.apply(r,u)),d}}a.tokenizer=r}if(t.hooks){let r=this.defaults.hooks||new Ps;for(let l in t.hooks){if(!(l in r))throw new Error(`hook '${l}' does not exist`);if(["options","block"].includes(l))continue;let o=l,i=t.hooks[o],s=r[o];Ps.passThroughHooks.has(l)?r[o]=u=>{if(this.defaults.async)return Promise.resolve(i.call(r,u)).then(v=>s.call(r,v));let d=i.call(r,u);return s.call(r,d)}:r[o]=(...u)=>{let d=i.apply(r,u);return d===!1&&(d=s.apply(r,u)),d}}a.hooks=r}if(t.walkTokens){let r=this.defaults.walkTokens,l=t.walkTokens;a.walkTokens=function(o){let i=[];return i.push(l.call(this,o)),r&&(i=i.concat(r.call(this,o))),i}}this.defaults={...this.defaults,...a}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,n){return Bt.lex(e,n??this.defaults)}parser(e,n){return _t.parse(e,n??this.defaults)}parseMarkdown(e){return(t,a)=>{let r={...a},l={...this.defaults,...r},o=this.onError(!!l.silent,!!l.async);if(this.defaults.async===!0&&r.async===!1)return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof t>"u"||t===null)return o(new Error("marked(): input parameter is undefined or null"));if(typeof t!="string")return o(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(t)+", string expected"));l.hooks&&(l.hooks.options=l,l.hooks.block=e);let i=l.hooks?l.hooks.provideLexer():e?Bt.lex:Bt.lexInline,s=l.hooks?l.hooks.provideParser():e?_t.parse:_t.parseInline;if(l.async)return Promise.resolve(l.hooks?l.hooks.preprocess(t):t).then(u=>i(u,l)).then(u=>l.hooks?l.hooks.processAllTokens(u):u).then(u=>l.walkTokens?Promise.all(this.walkTokens(u,l.walkTokens)).then(()=>u):u).then(u=>s(u,l)).then(u=>l.hooks?l.hooks.postprocess(u):u).catch(o);try{l.hooks&&(t=l.hooks.preprocess(t));let u=i(t,l);l.hooks&&(u=l.hooks.processAllTokens(u)),l.walkTokens&&this.walkTokens(u,l.walkTokens);let d=s(u,l);return l.hooks&&(d=l.hooks.postprocess(d)),d}catch(u){return o(u)}}}onError(e,n){return t=>{if(t.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let a="<p>An error occurred:</p><pre>"+pt(t.message+"",!0)+"</pre>";return n?Promise.resolve(a):a}if(n)return Promise.reject(t);throw t}}},lr=new x2;function J(e,n){return lr.parse(e,n)}J.options=J.setOptions=function(e){return lr.setOptions(e),J.defaults=lr.defaults,my(J.defaults),J};J.getDefaults=zp;J.defaults=or;J.use=function(...e){return lr.use(...e),J.defaults=lr.defaults,my(J.defaults),J};J.walkTokens=function(e,n){return lr.walkTokens(e,n)};J.parseInline=lr.parseInline;J.Parser=_t;J.parser=_t.parse;J.Renderer=eu;J.TextRenderer=Vp;J.Lexer=Bt;J.lexer=Bt.lex;J.Tokenizer=Ws;J.Hooks=Ps;J.parse=J;var RS=J.options,ES=J.setOptions,AS=J.use,DS=J.walkTokens,zS=J.parseInline;var MS=_t.parse,OS=Bt.lex;var Fe=C(ir(),1);function N2({text:e,label:n="Copy"}){let[t,a]=sr.useState(!1);return(0,Fe.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard?.writeText(e).then(()=>{a(!0),window.setTimeout(()=>a(!1),1400)},()=>{})},className:"rounded-md border border-[var(--border)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)] transition hover:border-[var(--primary)]/50 hover:text-[var(--foreground)]",children:t?"Copied":n})}function Nl({code:e,filename:n,maxHeight:t=420}){return(0,Fe.jsxs)("div",{className:"overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]",children:[(0,Fe.jsxs)("div",{className:"flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-2",children:[(0,Fe.jsx)("span",{className:"truncate font-mono text-[11px] text-[var(--muted)]",children:n??"code"}),(0,Fe.jsx)(N2,{text:e})]}),(0,Fe.jsx)("pre",{className:"overflow-auto p-4 font-mono text-[12.5px] leading-relaxed text-[var(--foreground)]",style:{maxHeight:t},children:(0,Fe.jsx)("code",{children:e})})]})}function Ey({tabs:e,active:n,onChange:t}){return(0,Fe.jsx)("div",{role:"tablist",className:"flex flex-wrap gap-1.5",children:e.map(a=>{let r=a.id===n;return(0,Fe.jsx)("button",{role:"tab","aria-selected":r,type:"button",onClick:()=>t(a.id),className:["rounded-lg border px-3 py-1.5 text-xs font-medium transition",r?"border-[var(--primary)]/50 bg-[var(--primary)]/10 text-[var(--foreground)]":"border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]"].join(" "),children:a.label},a.id)})})}function Sl({eyebrow:e,title:n,lead:t,id:a}){return(0,Fe.jsxs)("div",{id:a,className:"mb-8 max-w-2xl scroll-mt-24",children:[e?(0,Fe.jsx)("p",{className:"mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--primary)]",children:e}):null,(0,Fe.jsx)("h2",{className:"text-2xl font-bold tracking-tight sm:text-3xl",children:n}),t?(0,Fe.jsx)("p",{className:"mt-3 text-[15px] leading-relaxed text-[var(--muted-foreground)]",children:t}):null]})}function Ta({source:e}){let n=sr.useMemo(()=>{let t=J.parse(e??"",{gfm:!0,breaks:!1,async:!1});return typeof t=="string"?t.replace(/(src|href)="docs\//g,'$1="./'):""},[e]);return(0,Fe.jsx)("div",{className:"md",dangerouslySetInnerHTML:{__html:n}})}function Ay(){let[e,n]=sr.useState(()=>typeof document>"u"?"dark":document.documentElement.dataset.theme==="light"?"light":"dark");return sr.useEffect(()=>{document.documentElement.dataset.theme=e;try{window.localStorage.setItem("ui-farm-theme",e)}catch{}},[e]),{theme:e,toggle:()=>n(t=>t==="dark"?"light":"dark")}}var c=C(ir(),1),S2=["Foundation","Layout","Forms","Feedback","Navigation","Data","Media","Chat","Marketing"],C2={Foundation:"primary",Layout:"outline",Forms:"accent",Feedback:"warning",Navigation:"success",Data:"primary",Media:"accent",Chat:"success",Marketing:"warning"};function Dy(e){return Ze.find(n=>n.slug===e)}function k2({category:e}){return(0,c.jsx)(he,{variant:C2[e]??"default",dot:!0,children:e})}function zy({c:e}){return(0,c.jsxs)("a",{href:`#/component/${e.slug}`,className:"group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-md",children:[(0,c.jsx)("div",{className:"bg-dot-pattern flex h-44 items-center justify-center overflow-hidden p-4",children:(0,c.jsx)("div",{className:"pointer-events-none max-h-full w-full origin-center scale-[0.82] overflow-hidden",children:(0,c.jsx)(Tl,{slug:e.slug})})}),(0,c.jsxs)("div",{className:"flex flex-1 flex-col gap-1.5 border-t border-[var(--border)] p-4",children:[(0,c.jsxs)("div",{className:"flex items-center justify-between gap-2",children:[(0,c.jsx)("h3",{className:"text-[15px] font-bold tracking-tight",children:e.name}),(0,c.jsx)("span",{className:"text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]",children:e.category})]}),(0,c.jsx)("p",{className:"text-[13px] leading-relaxed text-[var(--muted)]",children:e.summary})]})]})}function My(){let e=["button","badge","card","alert","input","tabs"].map(Dy).filter(Boolean),n=[{title:"Copy, do not install",body:"Every component is one file. Open it, copy it into your project, and it is yours \u2014 no runtime dependency, no version to keep in sync, no breaking release that can break your layout."},{title:"Three variants, one source",body:"React + TypeScript is the source of truth. The JavaScript build is generated from it by esbuild, and the Angular build is a standalone component with signals \u2014 so the three cannot drift."},{title:"Four styling systems",body:"Tailwind utilities, a plain-CSS build, Bootstrap 5 classes and a Material UI theme. All four read the same token names, so colours match across a page that mixes them."},{title:"Docs with live previews",body:`Each of the ${Ze.length} pages has a live preview, the three code variants with a copy button, a props table, when-to-use guidance and the accessibility behaviour.`},{title:"Server-rendered templates",body:`${Ee.ejs} EJS partials for Express \u2014 layout, nav, footer, forms, table, modal \u2014 that need no client JavaScript: the menu is a <details> element and the modal is a native <dialog>.`},{title:"Accessible by default",body:"Real <button> elements, focus-visible rings on both themes, aria-busy while loading, labelled form fields, keyboard-driven dialog, menu, tabs and accordion."}];return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("section",{className:"relative overflow-hidden border-b border-[var(--border)]",children:[(0,c.jsx)("div",{className:"bg-grid-pattern pointer-events-none absolute inset-0 opacity-60","aria-hidden":"true"}),(0,c.jsxs)("div",{className:"relative mx-auto grid max-w-7xl items-start gap-12 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_1fr]",children:[(0,c.jsxs)("div",{children:[(0,c.jsxs)("div",{className:"mb-5 flex flex-wrap gap-2",children:[(0,c.jsx)(he,{variant:"primary",dot:!0,children:"v0.1"}),(0,c.jsxs)(he,{children:[Ee.components," components"]}),(0,c.jsxs)(he,{variant:"accent",children:[Ee.files.total," source files"]}),(0,c.jsx)(he,{variant:"outline",children:"0 dependencies"})]}),(0,c.jsxs)("h1",{className:"text-4xl font-bold tracking-tight sm:text-6xl",children:["Components you ",(0,c.jsx)("span",{className:"text-[var(--primary)]",children:"own"}),"."]}),(0,c.jsx)("p",{className:"mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted-foreground)]",children:"UI Farm is not a package you install. It is a set of single-file components and a documentation site: open a component, take its source file, and add it to your own project. From that moment the code is yours \u2014 edit it, extend it, delete the parts you do not use."}),(0,c.jsxs)("div",{className:"mt-8 flex flex-wrap gap-3",children:[(0,c.jsxs)("a",{href:"#/components",className:At("primary","lg"),children:["Browse ",Ee.components," components"]}),(0,c.jsx)("a",{href:"#/docs",className:At("outline","lg"),children:"Read the docs"})]}),(0,c.jsx)("p",{className:"mt-6 font-mono text-xs text-[var(--muted)]",children:"npm run dev \xB7 localhost:3000 in the repo \xB7 this page is the static showcase"})]}),(0,c.jsxs)("div",{className:"space-y-4",children:[(0,c.jsx)(Qo,{label:"live \xB7 button",children:(0,c.jsx)(Tl,{slug:"button"})}),(0,c.jsxs)("div",{className:"grid gap-4 sm:grid-cols-2",children:[(0,c.jsx)(Qo,{label:"live \xB7 badge",children:(0,c.jsx)(Tl,{slug:"badge"})}),(0,c.jsx)(Qo,{label:"live \xB7 alert",children:(0,c.jsx)(Tl,{slug:"alert"})})]})]})]})]}),(0,c.jsx)("section",{className:"border-b border-[var(--border)] bg-[var(--surface)]/40",children:(0,c.jsx)("div",{className:"mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-10 sm:px-6 md:grid-cols-5",children:[[Ee.components,"components"],[Ee.files.total,"source files"],["3","variants \u2014 TSX, JSX, Angular"],["4","styling systems"],["0","runtime dependencies"]].map(([t,a])=>(0,c.jsxs)("div",{children:[(0,c.jsx)("div",{className:"text-3xl font-bold tracking-tight",children:t}),(0,c.jsx)("div",{className:"mt-1 text-[12px] leading-snug text-[var(--muted)]",children:a})]},String(a)))})}),(0,c.jsxs)("section",{className:"mx-auto max-w-7xl px-5 py-16 sm:px-6",children:[(0,c.jsx)(Sl,{eyebrow:"Why copy-paste",title:"A library you own, not a dependency you rent",lead:"No package, no version to keep in sync, no breaking release. The trade is that the code lives in your repo \u2014 which is the point."}),(0,c.jsx)("div",{className:"grid gap-4 md:grid-cols-2 lg:grid-cols-3",children:n.map(t=>(0,c.jsx)(gl,{children:(0,c.jsxs)(zo,{children:[(0,c.jsx)(Mo,{className:"text-[17px]",children:t.title}),(0,c.jsx)(Oo,{children:t.body})]})},t.title))})]}),(0,c.jsx)("section",{className:"border-y border-[var(--border)] bg-[var(--surface)]/30",children:(0,c.jsxs)("div",{className:"mx-auto max-w-7xl px-5 py-16 sm:px-6",children:[(0,c.jsx)(Sl,{eyebrow:"Live, not screenshots",title:"Every component on this page is the real component",lead:"These are the same files you copy into your project, bundled from the ui-farm repository at build time."}),(0,c.jsx)("div",{className:"grid gap-4 sm:grid-cols-2 lg:grid-cols-3",children:e.map(t=>(0,c.jsx)(zy,{c:t},t.slug))}),(0,c.jsx)("div",{className:"mt-8",children:(0,c.jsxs)("a",{href:"#/components",className:At("outline","md"),children:["See all ",Ee.components," components \u2192"]})})]})}),(0,c.jsxs)("section",{className:"mx-auto max-w-7xl px-5 py-16 sm:px-6",children:[(0,c.jsx)(Sl,{eyebrow:"How it works",title:"Three steps, no install step",lead:"Pick a component, copy its file, import it. The token file is the only shared piece."}),(0,c.jsxs)("div",{className:"grid gap-6 lg:grid-cols-2",children:[(0,c.jsx)("ol",{className:"space-y-5",children:[["Pick a component","Open the component page and look at the live preview. Every variant and size is rendered, not described."],["Copy the file","Take the React + TypeScript source, the generated JavaScript, or the Angular standalone component. The copy button is on every code block."],["Own it","The file is now in your repo. Edit the classes, delete the branches you do not use, rename the props. Nothing else imports it."]].map(([t,a],r)=>(0,c.jsxs)("li",{className:"flex gap-4",children:[(0,c.jsx)("span",{className:"grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--primary)]/15 text-sm font-bold text-[var(--primary)]",children:r+1}),(0,c.jsxs)("div",{children:[(0,c.jsx)("h3",{className:"text-[15px] font-bold",children:t}),(0,c.jsx)("p",{className:"mt-1 text-sm leading-relaxed text-[var(--muted)]",children:a})]})]},t))}),(0,c.jsx)(Nl,{filename:"your-app/page.tsx",code:`import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Page() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="primary" size="md">Save changes</Button>
      <Button variant="outline">Cancel</Button>
      <Badge variant="success" dot>Live</Badge>
    </div>
  );
}`})]})]}),(0,c.jsx)("section",{className:"border-t border-[var(--border)] bg-[var(--surface)]/30",children:(0,c.jsxs)("div",{className:"mx-auto max-w-7xl px-5 py-16 sm:px-6",children:[(0,c.jsx)(Sl,{eyebrow:"Documentation",title:"Everything is written down"}),(0,c.jsx)("div",{className:"grid gap-4 sm:grid-cols-2 lg:grid-cols-4",children:[["Getting started","The copy-paste model, the token file, the first component.","#/docs/start"],["Styling systems","Tailwind, plain CSS, Bootstrap 5, Material UI \u2014 and how they agree.","#/docs/styling"],["Theming","Tokens, dark and light, and how to change the palette.","#/docs/theming"],["Architecture","How the three variants stay in sync.","#/docs/architecture"]].map(([t,a,r])=>(0,c.jsxs)("a",{href:r,className:"rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--primary)]/40",children:[(0,c.jsx)("h3",{className:"text-[15px] font-bold",children:t}),(0,c.jsx)("p",{className:"mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]",children:a})]},t))})]})})]})}function Oy(){let[e,n]=Cl.useState(""),[t,a]=Cl.useState("All"),r=Ze.filter(l=>{let o=t==="All"||l.category===t,i=e.trim().toLowerCase(),s=!i||l.name.toLowerCase().includes(i)||l.slug.includes(i)||l.summary.toLowerCase().includes(i)||l.overview.toLowerCase().includes(i);return o&&s});return(0,c.jsxs)("div",{className:"mx-auto max-w-7xl px-5 py-12 sm:px-6",children:[(0,c.jsx)(Sl,{eyebrow:`${Ee.components} components \xB7 ${Ee.files.total} source files`,title:"Components",lead:"Every card is a live preview of the real component. Click one for the preview, the three code variants, the props table and the accessibility notes."}),(0,c.jsxs)("div",{className:"mb-8 flex flex-col gap-3 sm:flex-row sm:items-center",children:[(0,c.jsx)("input",{type:"search",value:e,onChange:l=>n(l.target.value),placeholder:"Search components\u2026","aria-label":"Search components",className:"w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm outline-none transition focus:border-[var(--primary)]/60 sm:max-w-xs"}),(0,c.jsx)("div",{className:"flex flex-wrap gap-1.5",children:["All",...S2].map(l=>{let o=t===l,i=l==="All"?Ze.length:Ze.filter(s=>s.category===l).length;return(0,c.jsxs)("button",{type:"button",onClick:()=>a(l),className:["rounded-full border px-3 py-1.5 text-xs font-medium transition",o?"border-[var(--primary)]/50 bg-[var(--primary)]/10 text-[var(--foreground)]":"border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]"].join(" "),children:[l," ",(0,c.jsx)("span",{className:"opacity-60",children:i})]},l)})})]}),r.length===0?(0,c.jsxs)("p",{className:"text-sm text-[var(--muted)]",children:["No component matches \u201C",e,"\u201D."]}):(0,c.jsx)("div",{className:"grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",children:r.map(l=>(0,c.jsx)(zy,{c:l},l.slug))})]})}function By({slug:e}){let n=Dy(e),[t,a]=Cl.useState("tsx");if(Cl.useEffect(()=>a("tsx"),[e]),!n)return(0,c.jsxs)("div",{className:"mx-auto max-w-3xl px-5 py-20 sm:px-6",children:[(0,c.jsxs)("h1",{className:"text-2xl font-bold",children:["No component called \u201C",e,"\u201D"]}),(0,c.jsxs)("p",{className:"mt-2 text-sm text-[var(--muted)]",children:["It is not in the registry. ",(0,c.jsx)("a",{className:"text-[var(--primary)]",href:"#/components",children:"Back to the index"}),"."]})]});let r=Ze.findIndex(v=>v.slug===n.slug),l=Ze[(r-1+Ze.length)%Ze.length],o=Ze[(r+1)%Ze.length],i=sy[n.slug],s=[{id:"tsx",label:"React \xB7 TypeScript"},{id:"jsx",label:"React \xB7 JavaScript"},{id:"angular",label:"Angular"}],u=t==="tsx"?i?.tsx:t==="jsx"?i?.jsx:i?.angular,d=t==="tsx"?i?.tsxFile:t==="jsx"?i?.jsxFile:i?.angularFile;return(0,c.jsxs)("div",{className:"mx-auto max-w-7xl px-5 py-10 sm:px-6",children:[(0,c.jsxs)("nav",{className:"mb-6 text-xs text-[var(--muted)]","aria-label":"Breadcrumb",children:[(0,c.jsx)("a",{href:"#/components",className:"hover:text-[var(--foreground)]",children:"Components"}),(0,c.jsx)("span",{className:"mx-2 opacity-50",children:"/"}),(0,c.jsx)("span",{className:"text-[var(--foreground)]",children:n.name})]}),(0,c.jsxs)("div",{className:"grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]",children:[(0,c.jsxs)("div",{className:"min-w-0",children:[(0,c.jsxs)("div",{className:"mb-4 flex flex-wrap items-center gap-3",children:[(0,c.jsx)("h1",{className:"text-3xl font-bold tracking-tight sm:text-4xl",children:n.name}),(0,c.jsx)(k2,{category:n.category}),n.client?(0,c.jsx)(he,{variant:"outline",children:"'use client'"}):null]}),(0,c.jsx)("p",{className:"max-w-2xl text-[15px] leading-relaxed text-[var(--muted-foreground)]",children:n.summary}),(0,c.jsx)("div",{id:"preview",className:"mt-6 scroll-mt-24",children:(0,c.jsx)(Qo,{label:`live \xB7 ${n.name}`,children:(0,c.jsx)(Tl,{slug:n.slug})})}),(0,c.jsxs)("section",{id:"overview",className:"mt-10 scroll-mt-24",children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Overview"}),(0,c.jsx)("p",{className:"max-w-3xl text-[15px] leading-relaxed text-[var(--muted-foreground)]",children:n.overview})]}),(0,c.jsxs)("section",{id:"source",className:"mt-10 scroll-mt-24",children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Source"}),(0,c.jsxs)("div",{className:"mb-3 flex flex-wrap items-center justify-between gap-3",children:[(0,c.jsx)(Ey,{tabs:s,active:t,onChange:v=>a(v)}),d?(0,c.jsxs)("a",{className:"text-xs text-[var(--muted)] underline decoration-dotted hover:text-[var(--foreground)]",href:`https://github.com/chaudharyvivek1/ui-farm/blob/main/${d}`,target:"_blank",rel:"noreferrer",children:[d," on GitHub \u2197"]}):null]}),u?(0,c.jsx)(Nl,{code:u,filename:d,maxHeight:520}):(0,c.jsxs)(Ja,{variant:"warning",children:[(0,c.jsx)(Pa,{children:"No Angular build for this component"}),(0,c.jsxs)($a,{children:["The registry lists ",(0,c.jsx)("code",{children:n.angularFile})," but the file was not found in the checkout this site was built from."]})]})]}),(0,c.jsxs)("section",{id:"props",className:"mt-10 scroll-mt-24",children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Props"}),(0,c.jsx)(iy,{rows:n.props})]}),(0,c.jsxs)("section",{id:"accessibility",className:"mt-10 grid scroll-mt-24 gap-6 md:grid-cols-2",children:[(0,c.jsxs)("div",{children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"When to use it"}),(0,c.jsx)("ul",{className:"space-y-2 text-sm leading-relaxed text-[var(--muted-foreground)]",children:n.whenToUse.map(v=>(0,c.jsxs)("li",{className:"flex gap-2",children:[(0,c.jsx)("span",{className:"mt-2 size-1.5 shrink-0 rounded-full bg-[var(--primary)]","aria-hidden":"true"}),(0,c.jsx)("span",{children:v})]},v))})]}),(0,c.jsxs)("div",{children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Accessibility"}),(0,c.jsx)("ul",{className:"space-y-2 text-sm leading-relaxed text-[var(--muted-foreground)]",children:n.accessibility.map(v=>(0,c.jsxs)("li",{className:"flex gap-2",children:[(0,c.jsx)("span",{className:"mt-2 size-1.5 shrink-0 rounded-full bg-[var(--success)]","aria-hidden":"true"}),(0,c.jsx)("span",{children:v})]},v))})]})]}),n.notes&&n.notes.length?(0,c.jsxs)("section",{className:"mt-10",children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Notes"}),(0,c.jsx)("ul",{className:"space-y-2 text-sm leading-relaxed text-[var(--muted-foreground)]",children:n.notes.map(v=>(0,c.jsxs)("li",{className:"flex gap-2",children:[(0,c.jsx)("span",{className:"mt-2 size-1.5 shrink-0 rounded-full bg-[var(--warning)]","aria-hidden":"true"}),(0,c.jsx)("span",{children:v})]},v))})]}):null,(0,c.jsxs)("div",{className:"mt-12 flex flex-wrap justify-between gap-4 border-t border-[var(--border)] pt-6 text-sm",children:[(0,c.jsxs)("a",{className:"text-[var(--muted)] hover:text-[var(--foreground)]",href:`#/component/${l.slug}`,children:["\u2190 ",l.name]}),(0,c.jsxs)("a",{className:"text-[var(--muted)] hover:text-[var(--foreground)]",href:`#/component/${o.slug}`,children:[o.name," \u2192"]})]})]}),(0,c.jsx)("aside",{className:"hidden lg:block",children:(0,c.jsxs)("div",{className:"sticky top-24 space-y-4 text-sm",children:[(0,c.jsxs)("div",{children:[(0,c.jsx)("p",{className:"mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:"On this page"}),(0,c.jsx)("ul",{className:"space-y-1.5 text-[13px] text-[var(--muted)]",children:[["preview","Preview"],["overview","Overview"],["source","Source"],["props","Props"],["accessibility","Accessibility"]].map(([v,p])=>(0,c.jsx)("li",{children:(0,c.jsx)("button",{type:"button",onClick:()=>document.getElementById(v)?.scrollIntoView({behavior:"smooth",block:"start"}),className:"text-left hover:text-[var(--foreground)]",children:p})},v))})]}),(0,c.jsxs)("div",{className:"rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4",children:[(0,c.jsx)("p",{className:"text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:"Exports"}),(0,c.jsx)("p",{className:"mt-2 font-mono text-[12px] leading-relaxed text-[var(--foreground)]",children:n.exports.join(", ")}),(0,c.jsxs)("p",{className:"mt-3 text-[12px] leading-relaxed text-[var(--muted)]",children:["Import from ",(0,c.jsxs)("code",{className:"text-[var(--foreground)]",children:["@/components/ui/",n.slug]}),"."]})]})]})})]})]})}function R2(){let e=Rp.dark,n=Rp.light,t=new Map(n.map(a=>[a.name,a.value]));return(0,c.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,c.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,c.jsx)("thead",{children:(0,c.jsx)("tr",{className:"bg-[var(--surface-muted)]/60",children:["Token","Dark","Light","Preview"].map(a=>(0,c.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:a},a))})}),(0,c.jsx)("tbody",{className:"divide-y divide-[var(--border)]",children:e.map(a=>(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-mono text-xs text-[var(--primary)]",children:a.name}),(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-mono text-xs text-[var(--muted)]",children:a.value}),(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-mono text-xs text-[var(--muted)]",children:t.get(a.name)??"\u2014"}),(0,c.jsx)("td",{className:"px-4 py-2.5",children:(0,c.jsx)("span",{className:"inline-block size-5 rounded border border-[var(--border)]",style:{background:a.value},"aria-hidden":"true"})})]},a.name))})]})})}function E2(){let e=[["Foundation","Button, Badge, Card, Avatar, Separator"],["Forms","Input, Text Input, Number Input, Currency Input, Phone Input, Password Input, Textarea, Select, Switch, Checkbox, Label"],["Feedback","Alert, Dialog, Tooltip, Progress, Skeleton"],["Navigation","Accordion, Tabs, Dropdown Menu"],["Data","Table, Data Table"]];return(0,c.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,c.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,c.jsx)("thead",{children:(0,c.jsx)("tr",{className:"bg-[var(--surface-muted)]/60",children:["Category","Components"].map(n=>(0,c.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:n},n))})}),(0,c.jsx)("tbody",{className:"divide-y divide-[var(--border)]",children:e.map(([n,t])=>(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:n}),(0,c.jsx)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:t})]},n))})]})})}var ru=[{slug:"start",title:"Getting started",group:"Guides",body:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("p",{children:"UI Farm is not a package you install. It is a set of single-file components and a documentation site: you open a component, take its source file, and add it to your own project. From that moment the code is yours \u2014 edit it, extend it, delete the parts you do not use."}),(0,c.jsx)("h3",{children:"1. Copy the token file"}),(0,c.jsxs)("p",{children:["Every component reads its colours from CSS variables. Copy ",(0,c.jsx)("code",{children:"registry/theme.css"})," (or the token block in ",(0,c.jsx)("code",{children:"app/globals.css"}),") into your app's global stylesheet once."]}),(0,c.jsx)(Nl,{filename:"globals.css",code:`@import "tailwindcss";
@import "./theme.css";   /* --primary, --surface, --border, \u2026 */

@theme inline {
  --color-primary: var(--primary);
  --color-surface: var(--surface);
  --color-border: var(--border);
  /* \u2026 the rest of the tokens */
}`}),(0,c.jsx)("h3",{children:"2. Copy the component"}),(0,c.jsxs)("p",{children:["Take the React + TypeScript source from ",(0,c.jsx)("code",{children:"components/ui/<name>.tsx"}),", the generated JavaScript from ",(0,c.jsx)("code",{children:"lib/generated/js/<name>.jsx"}),", or the Angular standalone component from ",(0,c.jsx)("code",{children:"registry/angular/<name>.component.ts"}),"."]}),(0,c.jsx)("h3",{children:"3. Import it"}),(0,c.jsx)(Nl,{filename:"app/page.tsx",code:`import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Page() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="primary">Save changes</Button>
      <Badge variant="success" dot>Live</Badge>
    </div>
  );
}`}),(0,c.jsx)("h3",{children:"Running the docs site itself"}),(0,c.jsx)(Nl,{filename:"terminal",code:`npm install        # 1. docs site dependencies
npm run sync       # 2. generate the JavaScript variants from the TypeScript source
npm run dev        # 3. open http://localhost:3000`}),(0,c.jsx)("h3",{children:"What is in the box"}),(0,c.jsx)(E2,{})]})},{slug:"variants",title:"Three variants, one source",group:"Guides",body:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("p",{children:"Every component ships in three variants, shown as tabs on its documentation page:"}),(0,c.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,c.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,c.jsx)("thead",{children:(0,c.jsx)("tr",{className:"bg-[var(--surface-muted)]/60",children:["Variant","File","Notes"].map(e=>(0,c.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:e},e))})}),(0,c.jsxs)("tbody",{className:"divide-y divide-[var(--border)]",children:[(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:"React + TypeScript"}),(0,c.jsx)("td",{className:"px-4 py-2.5 font-mono text-xs",children:"components/ui/<name>.tsx"}),(0,c.jsxs)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:["Source of truth. Typed props, no ",(0,c.jsx)("code",{children:"any"}),"."]})]}),(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:"React + JavaScript"}),(0,c.jsx)("td",{className:"px-4 py-2.5 font-mono text-xs",children:"lib/generated/js/<name>.jsx"}),(0,c.jsx)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:"Generated from the TS source by esbuild, so the two cannot drift."})]}),(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:"Angular + TypeScript"}),(0,c.jsx)("td",{className:"px-4 py-2.5 font-mono text-xs",children:"registry/angular/<name>.component.ts"}),(0,c.jsxs)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:["Standalone component, signals, ",(0,c.jsx)("code",{children:"input()"})," / ",(0,c.jsx)("code",{children:"model()"}),", ",(0,c.jsx)("code",{children:"ControlValueAccessor"})," for form controls."]})]})]})]})}),(0,c.jsxs)("p",{children:["The JavaScript build is a build artefact: edit the ",(0,c.jsx)("code",{children:".tsx"})," file, run ",(0,c.jsx)("code",{children:"npm run sync"}),", and the ",(0,c.jsx)("code",{children:".jsx"})," is regenerated. The Angular component is hand-written but keeps the same prop names, so the props table on each component page applies to all three."]})]})},{slug:"styling",title:"Four styling systems",group:"Guides",body:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("p",{children:["Styling is Tailwind utility classes that reference CSS variables (",(0,c.jsx)("code",{children:"--primary"}),","," ",(0,c.jsx)("code",{children:"--surface"}),", ",(0,c.jsx)("code",{children:"--border"}),", \u2026). That is what lets the same markup work in React and in Angular, and what makes dark and light mode switch without a re-render."]}),(0,c.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,c.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,c.jsx)("thead",{children:(0,c.jsx)("tr",{className:"bg-[var(--surface-muted)]/60",children:["System","Use it with","Copy"].map(e=>(0,c.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:e},e))})}),(0,c.jsx)("tbody",{className:"divide-y divide-[var(--border)]",children:[["Tailwind CSS","React, Next.js, Angular components","nothing beyond theme.css"],["Plain CSS","EJS templates, plain HTML, any server-rendered app","registry/css/ui-farm.css"],["Bootstrap 5","existing Bootstrap apps","registry/bootstrap/ui-farm-bootstrap.css"],["Material UI","React apps already on MUI","registry/mui/theme.ts"]].map(([e,n,t])=>(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:e}),(0,c.jsx)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:n}),(0,c.jsx)("td",{className:"px-4 py-2.5 font-mono text-xs text-[var(--primary)]",children:t})]},e))})]})}),(0,c.jsx)("p",{children:"All four read the same token names, so the colours match across a page that mixes them. Each component page in the docs site has a switch for the four systems: choose one and it lists the exact class (or MUI component) for every element of that component, with a copy button per row."}),(0,c.jsx)("h3",{children:"Server-rendered templates (EJS)"}),(0,c.jsxs)("p",{children:[(0,c.jsx)("code",{children:"registry/ejs/"})," holds ",Ee.ejs," partials for Express: layout, nav, footer, page header, breadcrumbs, button, badge, card, alert, field (text / number / currency / phone / password / select / textarea), table, pagination, menu, modal, stats and empty state. Each takes locals with defaults, so you include one partial instead of rewriting markup. They use the plain-CSS build and need no client JavaScript \u2014 the menu is a ",(0,c.jsx)("code",{children:"<details>"})," element and the modal is a native"," ",(0,c.jsx)("code",{children:"<dialog>"}),"."]})]})},{slug:"tokens",title:"Design tokens",group:"Reference",body:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("p",{children:["The tokens are CSS custom properties defined in ",(0,c.jsx)("code",{children:"app/globals.css"})," and"," ",(0,c.jsx)("code",{children:"registry/theme.css"}),". Dark is the default theme; light is opt-in through"," ",(0,c.jsx)("code",{children:'[data-theme="light"]'})," on the ",(0,c.jsx)("code",{children:"<html>"})," element."]}),(0,c.jsx)(R2,{}),(0,c.jsxs)("p",{children:["The table above is generated at build time by parsing the ui-farm checkout, so it always matches the version of the tokens this site was built from (ui-farm @ ",(0,c.jsx)("code",{children:Ee.commit}),")."]})]})},{slug:"ejs",title:"EJS partials",group:"Reference",body:(0,c.jsx)(Ta,{source:wa.ejs})},{slug:"theming",title:"Theming (docs/THEMING.md)",group:"Repository docs",body:(0,c.jsx)(Ta,{source:wa.theming})},{slug:"architecture",title:"Architecture (docs/ARCHITECTURE.md)",group:"Repository docs",body:(0,c.jsx)(Ta,{source:wa.architecture})},{slug:"studio",title:"Studio (docs/STUDIO.md)",group:"Repository docs",body:(0,c.jsx)(Ta,{source:wa.studio})},{slug:"adding",title:"Adding a component (docs/ADDING-A-COMPONENT.md)",group:"Repository docs",body:(0,c.jsx)(Ta,{source:wa.adding})},{slug:"readme",title:"README.md",group:"Repository docs",body:(0,c.jsx)(Ta,{source:wa.readme})},{slug:"changelog",title:"Changelog",group:"Repository docs",body:(0,c.jsx)(Ta,{source:wa.changelog})}];function _y({doc:e}){let n=ru.find(a=>a.slug===e)??ru[0],t=[...new Set(ru.map(a=>a.group))];return(0,c.jsxs)("div",{className:"mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)]",children:[(0,c.jsx)("nav",{"aria-label":"Documentation",className:"text-sm lg:sticky lg:top-24 lg:self-start",children:t.map(a=>(0,c.jsxs)("div",{className:"mb-6",children:[(0,c.jsx)("p",{className:"mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:a}),(0,c.jsx)("ul",{className:"space-y-1",children:ru.filter(r=>r.group===a).map(r=>{let l=r.slug===n.slug;return(0,c.jsx)("li",{children:(0,c.jsx)("a",{href:`#/docs/${r.slug}`,className:["block rounded-lg px-3 py-1.5 transition",l?"bg-[var(--primary)]/10 text-[var(--foreground)]":"text-[var(--muted)] hover:text-[var(--foreground)]"].join(" "),children:r.title})},r.slug)})})]},a))}),(0,c.jsxs)("article",{className:"min-w-0",children:[(0,c.jsx)("h1",{className:"text-3xl font-bold tracking-tight sm:text-4xl",children:n.title}),(0,c.jsxs)("p",{className:"mt-2 text-xs text-[var(--muted)]",children:["ui-farm @ ",(0,c.jsx)("code",{children:Ee.commit})," \xB7 built ",Ee.builtAt.slice(0,10)]}),(0,c.jsx)("div",{className:"mt-8 space-y-5 text-[15px] leading-relaxed text-[var(--muted-foreground)]",children:n.body})]})]})}function jy(){return(0,c.jsxs)("div",{className:"mx-auto max-w-3xl px-5 py-24 text-center sm:px-6",children:[(0,c.jsx)("h1",{className:"text-3xl font-bold",children:"Page not found"}),(0,c.jsxs)("p",{className:"mt-3 text-sm text-[var(--muted)]",children:[(0,c.jsx)("a",{className:"text-[var(--primary)]",href:"#/",children:"Back to the start"}),"."]})]})}var A=C(ir(),1);function Hy(){let e=window.location.hash.replace(/^#\/?/,"").replace(/\/$/,"");if(!e)return{name:"home"};let[n,t]=e.split("/");return n==="components"?{name:"components"}:n==="component"&&t?{name:"component",slug:decodeURIComponent(t)}:n==="docs"?{name:"docs",doc:t||void 0}:{name:"notfound"}}function A2(e){switch(e.name){case"components":return"Components \xB7 UI Farm";case"component":{let n=Ze.find(t=>t.slug===e.slug);return n?`${n.name} \xB7 UI Farm`:"Not found \xB7 UI Farm"}case"docs":return"Docs \xB7 UI Farm";case"notfound":return"Not found \xB7 UI Farm";default:return"UI Farm \u2014 components you own for React, Next.js and Angular"}}var Ly=[{label:"Components",href:"#/components",match:["components","component"]},{label:"Docs",href:"#/docs",match:["docs"]},{label:"Styling",href:"#/docs/styling",match:[]},{label:"Theming",href:"#/docs/theming",match:[]}];function D2({route:e}){let{theme:n,toggle:t}=Ay(),[a,r]=ur.useState(!1);return ur.useEffect(()=>r(!1),[e]),(0,A.jsxs)("header",{className:"sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur-lg",children:[(0,A.jsxs)("div",{className:"mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-6",children:[(0,A.jsxs)("a",{href:"#/",className:"flex items-center gap-2.5",children:[(0,A.jsx)("span",{className:"grid size-8 place-items-center rounded-lg bg-[var(--primary)] text-[13px] font-bold text-white shadow-md shadow-[var(--primary)]/30",children:"V"}),(0,A.jsx)("span",{className:"text-base font-bold tracking-tight",children:"UI Farm"}),(0,A.jsx)("span",{className:"hidden rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted)] sm:inline",children:"v0.1"})]}),(0,A.jsxs)("nav",{className:"hidden items-center gap-6 text-sm md:flex",children:[Ly.map(l=>{let o=l.match.includes(e.name);return(0,A.jsx)("a",{href:l.href,className:o?"font-medium text-[var(--foreground)]":"text-[var(--muted)] hover:text-[var(--foreground)]",children:l.label},l.label)}),(0,A.jsx)("a",{href:"https://github.com/chaudharyvivek1/ui-farm",target:"_blank",rel:"noreferrer",className:"text-[var(--muted)] hover:text-[var(--foreground)]",children:"GitHub \u2197"})]}),(0,A.jsxs)("div",{className:"flex items-center gap-2",children:[(0,A.jsx)("button",{type:"button",onClick:t,"aria-label":`Switch to ${n==="dark"?"light":"dark"} mode`,title:`Switch to ${n==="dark"?"light":"dark"} mode`,className:"grid size-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)] transition hover:-translate-y-0.5 hover:border-[var(--primary)]/40",children:(0,A.jsx)("span",{"aria-hidden":"true",className:"text-sm",children:n==="dark"?"\u2600":"\u25D0"})}),(0,A.jsx)("button",{type:"button",onClick:()=>r(l=>!l),"aria-expanded":a,"aria-label":"Menu",className:"grid size-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)] md:hidden",children:(0,A.jsx)("span",{"aria-hidden":"true",children:a?"\xD7":"\u2630"})})]})]}),a?(0,A.jsx)("nav",{className:"border-t border-[var(--border)] px-5 py-3 md:hidden",children:(0,A.jsxs)("ul",{className:"space-y-1 text-sm",children:[Ly.map(l=>(0,A.jsx)("li",{children:(0,A.jsx)("a",{className:"block rounded-lg px-2 py-2 text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",href:l.href,children:l.label})},l.label)),(0,A.jsx)("li",{children:(0,A.jsx)("a",{className:"block rounded-lg px-2 py-2 text-[var(--muted)]",href:"https://github.com/chaudharyvivek1/ui-farm",target:"_blank",rel:"noreferrer",children:"GitHub \u2197"})})]})}):null]})}function z2(){return(0,A.jsxs)("footer",{className:"mt-16 border-t border-[var(--border)] bg-[var(--surface)]/40",children:[(0,A.jsxs)("div",{className:"mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-6 md:grid-cols-3",children:[(0,A.jsxs)("div",{children:[(0,A.jsxs)("div",{className:"flex items-center gap-2.5",children:[(0,A.jsx)("span",{className:"grid size-7 place-items-center rounded-lg bg-[var(--primary)] text-[12px] font-bold text-white",children:"V"}),(0,A.jsx)("span",{className:"font-bold tracking-tight",children:"UI Farm"})]}),(0,A.jsxs)("p",{className:"mt-3 max-w-xs text-[13px] leading-relaxed text-[var(--muted)]",children:["Components you own: ",Ee.components," components, ",Ee.files.total," source files, 0 dependencies \u2014 for React, Next.js and Angular."]})]}),(0,A.jsxs)("div",{children:[(0,A.jsx)("p",{className:"mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:"Explore"}),(0,A.jsxs)("ul",{className:"space-y-1.5 text-[13px] text-[var(--muted)]",children:[(0,A.jsx)("li",{children:(0,A.jsx)("a",{className:"hover:text-[var(--foreground)]",href:"#/components",children:"All components"})}),(0,A.jsx)("li",{children:(0,A.jsx)("a",{className:"hover:text-[var(--foreground)]",href:"#/docs/start",children:"Getting started"})}),(0,A.jsx)("li",{children:(0,A.jsx)("a",{className:"hover:text-[var(--foreground)]",href:"#/docs/tokens",children:"Design tokens"})}),(0,A.jsx)("li",{children:(0,A.jsx)("a",{className:"hover:text-[var(--foreground)]",href:"#/docs/architecture",children:"Architecture"})})]})]}),(0,A.jsxs)("div",{children:[(0,A.jsx)("p",{className:"mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:"This site"}),(0,A.jsxs)("p",{className:"text-[13px] leading-relaxed text-[var(--muted)]",children:["Built from"," ",(0,A.jsx)("a",{className:"text-[var(--primary)]",href:"https://github.com/chaudharyvivek1/ui-farm",target:"_blank",rel:"noreferrer",children:"this repository"})," ","at ",(0,A.jsx)("code",{className:"text-[var(--foreground)]",children:Ee.commit}),". The components, the live demos and the docs on this site are read from the checkout at build time \u2014 nothing here is a copy."]})]})]}),(0,A.jsxs)("div",{className:"border-t border-[var(--border)] px-5 py-5 text-center text-[12px] text-[var(--muted)] sm:px-6",children:["MIT licensed \xB7 built ",Ee.builtAt.slice(0,10)]})]})}function M2(){let[e,n]=ur.useState(Hy);ur.useEffect(()=>{let a=()=>{n(Hy()),window.scrollTo(0,0)};return window.addEventListener("hashchange",a),()=>window.removeEventListener("hashchange",a)},[]),ur.useEffect(()=>{document.title=A2(e)},[e]);let t;switch(e.name){case"components":t=(0,A.jsx)(Oy,{});break;case"component":t=(0,A.jsx)(By,{slug:e.slug});break;case"docs":t=(0,A.jsx)(_y,{doc:e.doc});break;case"notfound":t=(0,A.jsx)(jy,{});break;default:t=(0,A.jsx)(My,{})}return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(D2,{route:e}),(0,A.jsx)("main",{children:t}),(0,A.jsx)(z2,{})]})}(0,Vy.createRoot)(document.getElementById("root")).render((0,A.jsx)(M2,{}));
